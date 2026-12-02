import { Fragment, isValidElement, type ReactElement } from 'react';
import type { StoryContext } from 'storybook/internal/types';
import type { ParserOptions } from 'prettier';

// Prettier parses and formats the snippets. Loaded on first use, so it stays out of the bundle every story loads.
const loadPrettier = () =>
  Promise.all([import('prettier/standalone'), import('prettier/plugins/babel'), import('prettier/plugins/estree')]);

/**
 * `docs.source.transform` for every story: show the JSX the story renders, as it is written, with the args
 * filled in.
 *
 * Storybook's default only gets half of this right. A story that takes `args` gets a snippet generated from the
 * rendered output — ids like `_r_u_`, and `React.ForwardRef` in place of component names; a story that doesn't
 * gets its whole source, `args =>` and hooks included. Showing the source for every story (`type: 'code'`)
 * leaves `{...args}` in it and turns the many `{ args: {...} }` stories into a bare object. So:
 *
 * - A story written as a function (or with `render`) shows the JSX it returns. Setup above the `return` (hooks,
 *   refs, handlers) is left out; a function without a single top-level `return` is shown whole. `args` is
 *   replaced by the story's actual values: `{...args}` becomes attributes, `args.x` becomes the value — or
 *   disappears with its attribute when unset — and destructured parameters are filled in the same way.
 * - A story that is only `args` keeps Storybook's generated snippet, which is already the right shape.
 * - Anything this can't rewrite safely (`args` passed on whole, a `render` that is a reference) also keeps
 *   Storybook's output. `parameters.docs.source.code` still wins over all of it.
 */
export const transformSource = async (code: string, context: StoryContext): Promise<string> => {
  const original: unknown = context.parameters.docs?.source?.originalSource;
  if (typeof original !== 'string') return code;

  try {
    const [prettier, babelPlugin, estreePlugin] = await loadPrettier();
    const text = `(${original})`;
    const ast = (await babelPlugin.parsers['babel-ts'].parse(text, {} as ParserOptions)) as {
      program: { body: Node[] };
    };
    const fn = findRenderFunction(unwrap(ast.program.body[0]?.expression));
    if (!fn) return code;

    const shown = renderedNode(fn);
    const edits = inlineArgs(fn, shown, text, context.args ?? {});
    if (!edits) return code;

    const snippet = applyEdits(text, shown, edits);
    const formatted = await prettier.format(
      shown === fn.body && shown.type === 'BlockStatement' ? `() => ${snippet}` : snippet,
      { parser: 'babel-ts', plugins: [babelPlugin, estreePlugin], singleQuote: true, printWidth: 120 },
    );
    return formatted.trim().replace(/;$/, '');
  } catch {
    return code;
  }
};

/** What the story returns: the expression body, or the argument of the one top-level `return`. */
const renderedNode = (fn: Node): Node => {
  if (fn.body.type !== 'BlockStatement') return fn.body;
  const returns = (fn.body.body as Node[]).filter((statement) => statement.type === 'ReturnStatement');
  return returns.length === 1 && returns[0].argument ? returns[0].argument : fn.body;
};

// A Babel AST node, loosely typed: the parser comes from Prettier's plugin, which doesn't export node types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Node = { type: string; start: number; end: number; [key: string]: any };
type Edit = { start: number; end: number; text: string };
type Value = { kind: 'value'; value: unknown } | { kind: 'code'; code: string } | { kind: 'none' };

const isFunction = (node: Node | undefined): boolean =>
  node?.type === 'ArrowFunctionExpression' || node?.type === 'FunctionExpression';

const unwrap = (node: Node | undefined): Node | undefined =>
  node && ['TSSatisfiesExpression', 'TSAsExpression', 'ParenthesizedExpression'].includes(node.type)
    ? unwrap(node.expression)
    : node;

/** The story function itself, or the `render` of an object story. */
const findRenderFunction = (story: Node | undefined): Node | undefined => {
  if (isFunction(story)) return story;
  if (story?.type !== 'ObjectExpression') return undefined;
  const render = story.properties.find(
    (property: Node) => property.type === 'ObjectProperty' && propertyName(property) === 'render',
  );
  const value = unwrap(render?.value);
  return isFunction(value) ? value : undefined;
};

const propertyName = (property: Node): string | undefined => {
  const key = property.key;
  if (!property.computed && key.type === 'Identifier') return key.name;
  if (key.type === 'StringLiteral') return key.value;
  return undefined;
};

/**
 * Collects the edits that replace every use of the story's args with their values. Returns `undefined` when
 * the function uses its args in a way that can't be written out as values.
 */
const inlineArgs = (fn: Node, shown: Node, text: string, args: Record<string, unknown>): Edit[] | undefined => {
  let param: Node | undefined = fn.params[0];
  if (param?.type === 'AssignmentPattern') param = param.left;

  // The name `args` is bound to (or the `...rest` of a destructured parameter), and the keys it leaves out.
  let spreadName: string | undefined;
  const excluded = new Set<string>();
  // Destructured local name → the arg it reads, with its default.
  const bindings = new Map<string, { key: string; fallback?: string }>();

  if (param?.type === 'Identifier') {
    spreadName = param.name;
  } else if (param?.type === 'ObjectPattern') {
    for (const property of param.properties as Node[]) {
      if (property.type === 'RestElement' && property.argument.type === 'Identifier') {
        spreadName = property.argument.name;
        continue;
      }
      const key = property.type === 'ObjectProperty' ? propertyName(property) : undefined;
      if (key === undefined) return undefined;
      excluded.add(key);
      const value: Node = property.value;
      if (value.type === 'Identifier') bindings.set(value.name, { key });
      else if (value.type === 'AssignmentPattern' && value.left.type === 'Identifier')
        bindings.set(value.left.name, { key, fallback: text.slice(value.right.start, value.right.end) });
      else return undefined;
    }
  } else if (param) {
    return undefined;
  }

  const valueOf = (key: string, fallback?: string): Value =>
    args[key] !== undefined
      ? { kind: 'value', value: args[key] }
      : fallback !== undefined
        ? { kind: 'code', code: fallback }
        : { kind: 'none' };

  const edits: Edit[] = [];
  let supported = true;

  /** Replaces a use of one arg, along with the attribute or child it sits in. */
  const replaceUse = (node: Node, parents: Node[], value: Value, shorthandKey?: string) => {
    const [parent, grandparent] = [parents.at(-1), parents.at(-2)];
    const expression =
      value.kind === 'value' ? serializeValue(value.value) : value.kind === 'code' ? value.code : undefined;

    // `args.x ?? fallback` reads as whichever side applies.
    if (parent?.type === 'LogicalExpression' && parent.operator === '??' && parent.left === node) {
      if (expression !== undefined) replaceUse(parent, parents.slice(0, -1), value);
      else edits.push({ start: parent.start, end: parent.end, text: text.slice(parent.right.start, parent.right.end) });
      return;
    }

    if (parent?.type === 'JSXExpressionContainer' && grandparent?.type === 'JSXAttribute') {
      const name = text.slice(grandparent.name.start, grandparent.name.end);
      const attribute =
        value.kind === 'value' ? serializeAttribute(name, value.value) : expression ? `${name}={${expression}}` : '';
      edits.push({ start: grandparent.start, end: grandparent.end, text: attribute });
    } else if (parent?.type === 'JSXExpressionContainer') {
      const child = value.kind === 'value' ? serializeChild(value.value) : expression ? `{${expression}}` : '';
      edits.push({ start: parent.start, end: parent.end, text: child });
    } else if (shorthandKey !== undefined && parent) {
      edits.push({ start: parent.start, end: parent.end, text: `${shorthandKey}: ${expression ?? 'undefined'}` });
    } else {
      edits.push({ start: node.start, end: node.end, text: expression ?? 'undefined' });
    }
  };

  const spreadAttributes = (opening: Node): Edit[] => {
    const own = new Set(
      (opening.attributes as Node[])
        .filter((attribute) => attribute.type === 'JSXAttribute')
        .map((attribute) => text.slice(attribute.name.start, attribute.name.end)),
    );
    const result: Edit[] = [];
    for (const attribute of opening.attributes as Node[]) {
      if (attribute.type !== 'JSXSpreadAttribute' || !isNamed(attribute.argument, spreadName)) continue;
      const attributes = Object.entries(args)
        .filter(([key]) => key !== 'children' && !excluded.has(key) && !own.has(key))
        .map(([key, value]) => serializeAttribute(key, value))
        .filter(Boolean)
        .join(' ');
      result.push({ start: attribute.start, end: attribute.end, text: attributes });
      // `children` from args fills a self-closing element; explicit children in the source win, as in React.
      const children = excluded.has('children') ? undefined : serializeChild(args.children);
      if (opening.selfClosing && children) {
        const name = text.slice(opening.name.start, opening.name.end);
        result.push({ start: opening.end - 2, end: opening.end, text: `>${children}</${name}>` });
      }
    }
    return result;
  };

  const walk = (node: Node, parents: Node[]) => {
    if (!supported) return;
    const parent = parents.at(-1);

    if (node.type === 'JSXOpeningElement') edits.push(...spreadAttributes(node));

    if (node.type === 'JSXSpreadAttribute' && isNamed(node.argument, spreadName)) return;

    // `{ ...args }` in an object literal becomes its properties.
    if (node.type === 'SpreadElement' && parent?.type === 'ObjectExpression' && isNamed(node.argument, spreadName)) {
      const properties = Object.entries(args)
        .filter(([key]) => !excluded.has(key))
        .map(([key, value]) => [key, serializeValue(value)] as const)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => `${isIdentifierName(key) ? key : JSON.stringify(key)}: ${value}`);
      // With nothing to put in its place, take the comma after it too, or `{ ...args, a }` would become `{ , a }`.
      const end = properties.length ? node.end : node.end + (/^\s*,/.exec(text.slice(node.end))?.[0].length ?? 0);
      edits.push({ start: node.start, end, text: properties.join(', ') });
      return;
    }

    if (node.type === 'MemberExpression' && isNamed(node.object, spreadName)) {
      const key = node.computed
        ? node.property.type === 'StringLiteral'
          ? node.property.value
          : undefined
        : node.property.name;
      if (key === undefined) {
        supported = false;
        return;
      }
      replaceUse(node, parents, excluded.has(key) ? { kind: 'none' } : valueOf(key));
      return;
    }

    if (node.type === 'Identifier' && isReference(node, parent)) {
      const binding = bindings.get(node.name);
      if (binding) {
        const shorthand = parent?.type === 'ObjectProperty' && parent.shorthand ? binding.key : undefined;
        replaceUse(node, parents, valueOf(binding.key, binding.fallback), shorthand);
        return;
      }
      // `args` used on whole (passed to a function, spread into an object): can't be written out as values.
      if (node.name === spreadName) {
        supported = false;
        return;
      }
    }

    for (const [key, child] of Object.entries(node)) {
      if (key === 'loc' || key === 'extra') continue;
      if (Array.isArray(child)) child.forEach((item) => isNode(item) && walk(item, [...parents, node]));
      else if (isNode(child)) walk(child, [...parents, node]);
    }
  };

  walk(shown, [fn]);
  return supported ? edits : undefined;
};

const isNode = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && typeof (value as Node).type === 'string';

const isNamed = (node: Node, name: string | undefined) =>
  name !== undefined && node.type === 'Identifier' && node.name === name;

/** Whether an identifier reads a variable, as opposed to naming a property or declaring one. */
const isReference = (node: Node, parent: Node | undefined) => {
  if (!parent) return true;
  if (parent.type === 'MemberExpression' && parent.property === node && !parent.computed) return false;
  if (parent.type === 'ObjectProperty' && parent.key === node && !parent.computed && !parent.shorthand) return false;
  if (parent.type === 'VariableDeclarator' && parent.id === node) return false;
  if (isFunction(parent) && parent.params.includes(node)) return false;
  return true;
};

const applyEdits = (text: string, range: Node, edits: Edit[]) => {
  let result = text.slice(range.start, range.end);
  for (const edit of [...edits].sort((a, b) => b.start - a.start)) {
    result = result.slice(0, edit.start - range.start) + edit.text + result.slice(edit.end - range.start);
  }
  return result;
};

const isIdentifierName = (key: string) => /^[A-Za-z_$][\w$]*$/.test(key);

const serializeValue = (value: unknown): string | undefined => {
  if (value === undefined || typeof value === 'function' || typeof value === 'symbol') return undefined;
  if (value === null) return 'null';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') return String(value);
  if (value instanceof Date) return `new Date(${JSON.stringify(value.toISOString())})`;
  if (isValidElement(value)) return serializeElement(value);
  if (Array.isArray(value)) return `[${value.map((item) => serializeValue(item) ?? 'undefined').join(', ')}]`;
  const entries = Object.entries(value as Record<string, unknown>)
    .map(([key, item]) => [key, serializeValue(item)] as const)
    .filter(([, item]) => item !== undefined)
    .map(([key, item]) => `${isIdentifierName(key) ? key : JSON.stringify(key)}: ${item}`);
  return `{ ${entries.join(', ')} }`;
};

const serializeAttribute = (name: string, value: unknown): string => {
  if (value === true) return name;
  if (typeof value === 'string' && !/["\\\n]/.test(value)) return `${name}="${value}"`;
  const expression = serializeValue(value);
  return expression === undefined ? '' : `${name}={${expression}}`;
};

const serializeChild = (value: unknown): string => {
  if (value === undefined || value === null || typeof value === 'boolean') return '';
  if (typeof value === 'string') return /[{}<>]/.test(value) ? `{${JSON.stringify(value)}}` : value;
  if (isValidElement(value)) return serializeElement(value);
  if (Array.isArray(value)) return value.map(serializeChild).join('');
  const expression = serializeValue(value);
  return expression === undefined ? '' : `{${expression}}`;
};

const elementName = (type: unknown): string => {
  if (typeof type === 'string') return type;
  if (type === Fragment) return '';
  const component = type as {
    displayName?: string;
    name?: string;
    render?: { displayName?: string; name?: string };
    type?: { displayName?: string; name?: string };
  };
  return (
    component.displayName ||
    component.render?.displayName ||
    component.render?.name ||
    component.type?.displayName ||
    component.type?.name ||
    component.name ||
    'Component'
  );
};

const serializeElement = (element: ReactElement): string => {
  const name = elementName(element.type);
  const { children, ...props } = (element.props ?? {}) as Record<string, unknown>;
  const attributes = Object.entries(props)
    .map(([key, value]) => serializeAttribute(key, value))
    .filter(Boolean)
    .join(' ');
  const opening = [name, attributes].filter(Boolean).join(' ');
  const content = serializeChild(children);
  return content || !name ? `<${opening}>${content}</${name}>` : `<${opening} />`;
};
