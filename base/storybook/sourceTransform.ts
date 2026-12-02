import { Fragment, isValidElement, type ReactElement } from 'react';
import type { StoryContext } from 'storybook/internal/types';
import type { ParserOptions } from 'prettier';

// Prettier parses and formats the snippets. Loaded on first use, so it stays out of the bundle every story loads.
const loadPrettier = () =>
  Promise.all([import('prettier/standalone'), import('prettier/plugins/babel'), import('prettier/plugins/estree')]);

/** A story's code two ways: the JSX it renders, and the whole function with its hooks and handlers. */
export type StoryCode = { jsx: string; full: string };

export type StoryCodeOptions = {
  /** The meta's `component` and title, for stories that render through the default render. */
  defaultRender?: { component: unknown; title: string };
  /** The source of another story in the same file, by export name. */
  resolve?: (exportName: string) => string | undefined;
  depth?: number;
};

/**
 * The code of a story written as a function (or with `render`), as it is written, with the args filled in:
 * `{...args}` becomes attributes, `args.x` becomes the value — or disappears with its attribute when unset — and
 * destructured parameters are filled in the same way, so the function needs no parameter. Where args are used in
 * a way that can't be written out as values (passed on whole), the code is shown with `args` as written.
 *
 * `jsx` is what the function returns — the expression body, or the argument of its one top-level `return`;
 * `full` is the whole function.
 *
 * A story without a render function of its own:
 * - `render: Other` or `...Other`, where `Other` is another story in the file (`resolve` gives its source): that
 *   story's code, with this story's args.
 * - Only `{ args }`: it renders through the default render, `<Component {...args} />`, and is written out that
 *   way from `defaultRender` — the element with its args as attributes.
 * - `render: helper`, a function defined in the stories file: in this repo these are state wrappers around the
 *   meta's component (`renderInteractive`), so it is written out like the default render too.
 *
 * Returns `undefined` when none of that applies, or without `defaultRender` (the meta has its own `render`).
 */
export const storyCode = async (
  original: string,
  args: Record<string, unknown>,
  options: StoryCodeOptions = {},
): Promise<StoryCode | undefined> => {
  const loaded = await loadPrettier();
  const format = (code: string) => formatCode(code, loaded);
  const text = `(${original})`;
  const ast = (await loaded[1].parsers['babel-ts'].parse(text, {} as ParserOptions)) as {
    program: { body: Node[] };
  };
  const story = unwrap(ast.program.body[0]?.expression);
  const fn = findRenderFunction(story);

  if (!fn) {
    if (story?.type !== 'ObjectExpression') return undefined;
    const properties = story.properties as Node[];
    const render = unwrap(
      properties.find((property) => property.type === 'ObjectProperty' && propertyName(property) === 'render')?.value,
    );
    if (render && render.type !== 'Identifier') return undefined;
    const spread = properties.find(
      (property) => property.type === 'SpreadElement' && property.argument.type === 'Identifier',
    );
    const other = render?.name ?? spread?.argument.name;

    if (other !== undefined) {
      const source = options.resolve?.(other);
      if (source !== undefined && (options.depth ?? 0) < 3)
        return storyCode(source, args, { ...options, depth: (options.depth ?? 0) + 1 });
      // A spread that can't be followed may bring its own render; a render helper is a state wrapper.
      if (!render) return undefined;
    }

    if (!options.defaultRender) return undefined;
    const name = componentName(options.defaultRender.component, options.defaultRender.title);
    const jsx = await format(serializeElementOf(name, args));
    return { jsx, full: jsx };
  }

  const returned = returnedNode(fn);
  const build = async (edits: Edit[] | undefined): Promise<StoryCode> => {
    const jsx = returned ? await format(applyEdits(text, returned, edits ?? [])) : undefined;
    if (fn.body.type !== 'BlockStatement' && jsx !== undefined && edits) return { jsx, full: jsx };
    // A `function` on its own line would be read as a declaration, which needs a name.
    const asWritten = fn.type === 'FunctionExpression' ? `(${applyEdits(text, fn, [])})` : applyEdits(text, fn, []);
    const full = await format(edits ? `() => ${applyEdits(text, fn.body, edits)}` : asWritten);
    return { jsx: jsx ?? full, full };
  };

  const edits = inlineArgs(fn, fn.body, text, args);
  // Filling in the args can still produce something that doesn't parse; show the story as written then.
  return edits ? build(edits).catch(() => build(undefined)) : build(undefined);
};

/**
 * `docs.source.transform` for every story, used where `DocsPage` falls back to Storybook's Source block (and by
 * anything else that shows a story's code). Storybook's default only gets half of this right: a story that
 * takes `args` gets a snippet generated from the rendered output — ids like `_r_u_`, `React.ForwardRef` in
 * place of component names; a story that doesn't gets its whole source, `args` and all. So:
 *
 * - A story written as a function shows the whole function, see `storyCode`.
 * - A story that is only `args` keeps Storybook's generated snippet, minus its `React.Fragment` wrappers and keys.
 *   (`DocsPage` writes those out itself, as it knows whether the meta has a `render`.)
 * - `parameters.docs.source.code` still wins over all of it.
 */
export const transformSource = async (code: string, context: StoryContext): Promise<string> => {
  const original: unknown = context.parameters.docs?.source?.originalSource;
  if (typeof original !== 'string') return code;

  try {
    // No `defaultRender`: the meta's own `render` can't be told apart here, so args-only stories keep the snippet.
    const result = await storyCode(original, context.args ?? {});
    if (result) return result.full;
    // An args-only story: until the story has rendered, Storybook passes the bare `{ args }` object, which is
    // replaced by the generated snippet a moment later. Show nothing in between (DocsPage shows a skeleton).
    if (code === original && context.parameters.__isArgsStory) return '';
    return code === original ? code : await tidySnippet(code, await loadPrettier());
  } catch {
    return code;
  }
};

/** What the function returns: the expression body, or the argument of its one top-level `return`. */
const returnedNode = (fn: Node): Node | undefined => {
  if (fn.body.type !== 'BlockStatement') return fn.body;
  const returns = (fn.body.body as Node[]).filter((statement) => statement.type === 'ReturnStatement');
  return returns.length === 1 && returns[0].argument ? returns[0].argument : undefined;
};

type Prettier = Awaited<ReturnType<typeof loadPrettier>>;

const formatCode = async (code: string, [prettier, babelPlugin, estreePlugin]: Prettier) =>
  (
    await prettier.format(code, {
      parser: 'babel-ts',
      plugins: [babelPlugin, estreePlugin],
      singleQuote: true,
      printWidth: 120,
    })
  )
    .trim()
    .replace(/;$/, '');

/**
 * The name to write a meta's `component` as. Designsystemet's components reach the browser renamed by their
 * bundler (`Checkbox2`), so a trailing digit is dropped; a `Wrapper` defined in the stories file (state for a
 * controlled component) stands in for the component the page is about, so it is written as that, from the title.
 */
const componentName = (component: unknown, title: string): string => {
  const name = elementName(component);
  return name === 'Wrapper' || name === 'Component' ? (title.split('/').at(-1) ?? name).replace(/\s+/g, '') : name;
};

/** `<Name …args />`, with `children` from the args as its content. */
const serializeElementOf = (name: string, args: Record<string, unknown>) => {
  const { children, ...props } = args;
  const attributes = Object.entries(props)
    .map(([key, value]) => serializeAttribute(key, value))
    .filter(Boolean)
    .join(' ');
  const opening = [name, attributes].filter(Boolean).join(' ');
  const content = serializeChild(children);
  return content ? `<${opening}>${content}</${name}>` : `<${opening} />`;
};

/**
 * Storybook's generated snippet writes children passed as an array as `<React.Fragment key=".0">`. Unwraps
 * fragments inside another element, writes the rest as `<>`, and drops `key`s, which say nothing about usage.
 */
const tidySnippet = async (code: string, loaded: Prettier): Promise<string> => {
  if (!/\bkey=|Fragment\b/.test(code)) return code;
  const text = `<>${code}</>`;
  const ast = (await loaded[1].parsers['babel-ts'].parse(text, {} as ParserOptions)) as {
    program: { body: Node[] };
  };
  const edits: Edit[] = [];

  const walk = (node: Node, parent: Node | undefined) => {
    if (node.type === 'JSXElement') {
      const name = text.slice(node.openingElement.name.start, node.openingElement.name.end);
      if (name === 'React.Fragment' || name === 'Fragment') {
        const nested = parent?.type === 'JSXElement' || parent?.type === 'JSXFragment';
        edits.push({ start: node.openingElement.start, end: node.openingElement.end, text: nested ? '' : '<>' });
        if (node.closingElement)
          edits.push({ start: node.closingElement.start, end: node.closingElement.end, text: nested ? '' : '</>' });
        (node.children as Node[]).forEach((child) => walk(child, node));
        return;
      }
    }
    if (node.type === 'JSXAttribute' && node.name.type === 'JSXIdentifier' && node.name.name === 'key') {
      edits.push({ start: node.start, end: node.end, text: '' });
      return;
    }
    for (const [key, child] of Object.entries(node)) {
      if (key === 'loc' || key === 'extra') continue;
      if (Array.isArray(child)) child.forEach((item) => isNode(item) && walk(item, node));
      else if (isNode(child)) walk(child, node);
    }
  };

  // Start inside the wrapper, so a fragment at the top stays one.
  const wrapper = unwrap(ast.program.body[0]?.expression);
  if (wrapper?.type !== 'JSXFragment') return code;
  (wrapper.children as Node[]).forEach((child) => walk(child, undefined));
  if (!edits.length) return code;

  const inner = { start: wrapper.openingFragment.end, end: wrapper.closingFragment.start } as Node;
  return formatCode(applyEdits(text, inner, edits), loaded);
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
  // Only `args` is filled in. Dropping the parameter list would leave a second one (`context`) undefined.
  if (fn.params.length > 1) return undefined;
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
    const inJsx = parent?.type === 'JSXExpressionContainer';
    // An arg that is there but can't be written out (a callback) would become `undefined` in code, so
    // `args.onChange(next)` turned into `undefined(next)`. In JSX the attribute or child is just left out.
    if (value.kind === 'value' && expression === undefined && !inJsx) {
      supported = false;
      return;
    }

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

    // An arg that is assigned to can't become a value.
    if (
      (parent?.type === 'AssignmentExpression' && parent.left === node) ||
      (parent?.type === 'UpdateExpression' && parent.argument === node)
    ) {
      const target = node.type === 'MemberExpression' ? node.object : node;
      if (isNamed(target, spreadName) || (target.type === 'Identifier' && bindings.has(target.name))) {
        supported = false;
        return;
      }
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

/** The text of `range`, with the edits that fall inside it applied. */
const applyEdits = (text: string, range: Node, edits: Edit[]) => {
  let result = text.slice(range.start, range.end);
  const inside = edits.filter((edit) => edit.start >= range.start && edit.end <= range.end);
  for (const edit of inside.sort((a, b) => b.start - a.start)) {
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

/** An unnamed compound root (`Breadcrumbs`), named after its parts' display names (`Breadcrumbs.List`). */
const compoundName = (component: object): string | undefined => {
  for (const part of Object.values(component)) {
    const partName = (part as { displayName?: unknown } | null)?.displayName;
    if (typeof partName === 'string' && partName.includes('.')) return partName.split('.')[0];
  }
  return undefined;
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
  const name =
    component.displayName ||
    component.render?.displayName ||
    component.render?.name ||
    component.type?.displayName ||
    component.type?.name ||
    component.name ||
    compoundName(component) ||
    'Component';
  // Bundlers rename on collision (`Checkbox` → `Checkbox2`).
  return name.replace(/(?<=[a-z])\d+$/, '');
};

const serializeElement = (element: ReactElement): string => {
  const name = elementName(element.type);
  // A fragment has no name, and `<>` can't close itself.
  if (!name) return `<>${serializeChild((element.props as { children?: unknown })?.children)}</>`;
  return serializeElementOf(name, (element.props ?? {}) as Record<string, unknown>);
};
