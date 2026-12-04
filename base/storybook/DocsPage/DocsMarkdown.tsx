import { Fragment, type ComponentProps, type ReactNode } from 'react';
import { Markdown, Source } from '@storybook/addon-docs/blocks';
import { Heading, Link, ListItem, ListOrdered, ListUnordered, Paragraph, Table } from '~/main';
import classes from './DocsMarkdown.module.css';

type HeadingProps = { id?: string; children?: ReactNode };

const heading = (level: 2 | 3 | 4, size: ComponentProps<typeof Heading>['data-size']) => {
  const DocsHeading = ({ id, children }: HeadingProps) => (
    <Heading level={level} data-size={size} id={id}>
      {children}
    </Heading>
  );
  return DocsHeading;
};

/**
 * Fenced code becomes Storybook's Source block, dark like the story code; inline code a plain `<code>`.
 * markdown-to-jsx marks fenced code with `lang-<language>`, and its `<pre>` is dropped below.
 */
const Code = ({ className, children }: { className?: string; children?: ReactNode }) => {
  const language = className?.match(/lang-(\S+)/)?.[1];
  if (language === undefined && !(typeof children === 'string' && /[\n\r]/.test(children)))
    return <code className={classes.inlineCode}>{children}</code>;
  return (
    <Source
      code={String(children)}
      language={(language ?? 'text') as ComponentProps<typeof Source>['language']}
      format={false}
      dark
    />
  );
};

/**
 * Each markdown element as the Styrbord component a page would use for it, so the docs read like the design
 * system they describe. The README's `#` title is the page title already, so headings start at level 2.
 */
/**
 * Every override is a plain function: markdown-to-jsx reads any other object, a memo or forwardRef component
 * among them, as `{ component, props }` settings.
 */
const overrides = {
  h1: heading(2, 'sm'),
  h2: heading(2, 'sm'),
  h3: heading(3, 'xs'),
  h4: heading(4, '2xs'),
  p: (props: ComponentProps<typeof Paragraph>) => <Paragraph {...props} />,
  ul: (props: ComponentProps<typeof ListUnordered>) => <ListUnordered {...props} />,
  ol: (props: ComponentProps<typeof ListOrdered>) => <ListOrdered {...props} />,
  li: (props: ComponentProps<typeof ListItem>) => <ListItem {...props} />,
  a: (props: ComponentProps<typeof Link>) => <Link {...props} />,
  table: (props: ComponentProps<typeof Table>) => <Table {...props} />,
  thead: (props: ComponentProps<typeof Table.Head>) => <Table.Head {...props} />,
  tbody: (props: ComponentProps<typeof Table.Body>) => <Table.Body {...props} />,
  tr: (props: ComponentProps<typeof Table.Row>) => <Table.Row {...props} />,
  th: (props: ComponentProps<typeof Table.HeaderCell>) => <Table.HeaderCell {...props} />,
  td: (props: ComponentProps<typeof Table.Cell>) => <Table.Cell {...props} />,
  pre: ({ children }: { children?: ReactNode }) => <>{children}</>,
  code: Code,
};

/**
 * A description written in markdown (a component's JSDoc, a pattern's README), laid out as prose: space
 * between the blocks, more above a heading, lines kept to a readable length. Its `h2`s carry ids, which the
 * page's table of contents links to.
 */
export const DocsMarkdown = ({ children }: { children: string }) => (
  <div className={classes.prose}>
    <Markdown options={{ forceBlock: true, wrapper: Fragment, forceWrapper: true, overrides }}>{children}</Markdown>
  </div>
);

/** For a description Storybook resolves itself (the `<Description />` fallback): the same spacing, no components. */
export const DocsProse = ({ children }: { children: ReactNode }) => <div className={classes.prose}>{children}</div>;
