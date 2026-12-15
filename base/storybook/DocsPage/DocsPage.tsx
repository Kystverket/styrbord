import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ArgTypes, Description, DocsContext, Source, Story, Unstyled, useOf } from '@storybook/addon-docs/blocks';
import { Button, ChipRadio, Heading, Icon, IconButton, Skeleton, Surface, Tag } from '~/main';
import type { DataColor } from '~/main';
import type { CSFFile, PreparedStory } from 'storybook/internal/types';
import { storyCode, type StoryCode } from '../sourceTransform';
import { DocsMarkdown, DocsProse } from './DocsMarkdown';
import { TableOfContents, type TocEntry } from './TableOfContents';
import classes from './DocsPage.module.css';

/**
 * Tags shown next to the title. Beta matches its sidebar badge (`tagBadges` in `.storybook/manager.ts`); where the
 * component comes from is only shown here. Kystverket's own components (`kyv`) get no tag.
 */
const tagLabels: Record<string, { label: ReactNode; color: DataColor; origin?: boolean }> = {
  'ds-override': {
    label: (
      <>
        <span className={classes.designsystemetSymbol}>❖</span> Designsystemet, tilpasset
      </>
    ),
    color: 'neutral',
    origin: true,
  },
  ds: {
    label: (
      <>
        <span className={classes.designsystemetSymbol}>❖</span> Designsystemet
      </>
    ),
    color: 'neutral',
    origin: true,
  },
  beta: { label: 'Beta', color: 'sol' },
  experimental: { label: 'Eksperimentell', color: 'lyng' },
  deprecated: { label: 'Utgått', color: 'danger' },
};

type ColorScheme = 'light' | 'dark';

/**
 * The docs page for every component, in place of Storybook's autodocs page: category, name and intro, the stories
 * as pills that switch one preview with its code underneath, then the props. A table of contents runs alongside.
 */
const DocsPage = () => {
  const { preparedMeta, csfFile } = useOf('meta', ['meta']);
  const { componentStories, getStoryContext } = useContext(DocsContext);

  // Same selection as Storybook's own Stories block.
  const stories = componentStories().filter((story) => story.tags?.includes('autodocs') && !story.usesMount);
  const [selectedId, setSelectedId] = useState(stories[0]?.id);
  const story = stories.find(({ id }) => id === selectedId) ?? stories[0];

  // While the next example loads, preview and code keep the height of the last one, so the page doesn't jump
  // twice — once to empty, once to the new size. Released when its code is ready.
  const previewRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState<{ preview: number; code: number }>();
  const select = (id: string) => {
    if (previewRef.current && codeRef.current)
      setHeld({ preview: previewRef.current.offsetHeight, code: codeRef.current.offsetHeight });
    setSelectedId(id);
  };

  const globalScheme: ColorScheme = story && getStoryContext(story).globals?.colorScheme === 'dark' ? 'dark' : 'light';
  const [scheme, setScheme] = useState<ColorScheme>();
  const colorScheme = scheme ?? globalScheme;
  // Preview width in px, or `undefined` for the full box. "Mobilbredde" starts at a phone's width.
  const [width, setWidth] = useState<number>();

  const titleParts = preparedMeta.title.split('/');
  const name = titleParts.at(-1);
  const category = titleParts.slice(0, -1).join(' / ');
  const tags = (preparedMeta.tags ?? []).filter((tag) => tag in tagLabels);
  const subcomponents = Object.entries(preparedMeta.subcomponents ?? {});

  // The intro as markdown, resolved the way Storybook's `<Description />` does, so it can be laid out with
  // Styrbord components. Anything else (a description service, say) falls back to the block itself.
  const { parameters, component } = preparedMeta;
  const description: unknown =
    parameters.docs?.description?.component ||
    parameters.docs?.extractComponentDescription?.(component, { component, parameters });
  const storyDescription: unknown = story?.parameters.docs?.description?.story;

  // `docs.examplesFirst` (the form patterns): only the intro's opening paragraph sits under the title, the
  // examples follow straight after, and the rest of the intro comes below them. What the pattern looks like
  // matters most; the guidance is there for building it.
  const examplesFirst = parameters.docs?.examplesFirst === true && typeof description === 'string';
  const [lead, guide] = examplesFirst ? splitLead(description) : [description, undefined];

  // `docs.customizations` (markdown): what Styrbord has changed in a Designsystemet component, especially how it
  // looks. Its own section after the examples, so the page still opens on what the component looks like.
  const customizations: unknown = parameters.docs?.customizations;

  // The intro's own headings go in the table of contents under "Beskrivelse". Read from the page once it has
  // rendered, which also covers the fallback.
  const introRef = useRef<HTMLDivElement>(null);
  const [introHeadings, setIntroHeadings] = useState<TocEntry[]>([]);
  const guideRef = useRef<HTMLDivElement>(null);
  const [guideHeadings, setGuideHeadings] = useState<TocEntry[]>([]);
  useLayoutEffect(() => {
    const read = (element: HTMLElement | null) =>
      [...(element?.querySelectorAll<HTMLElement>('h2[id]') ?? [])].map((heading) => ({
        id: heading.id,
        label: heading.textContent ?? '',
      }));
    setIntroHeadings(read(introRef.current));
    setGuideHeadings(read(guideRef.current));
  }, [description]);

  const toc: TocEntry[] = [
    { id: 'docs-beskrivelse', label: 'Beskrivelse', children: introHeadings },
    ...(story ? [{ id: 'docs-eksempler', label: stories.length > 1 ? 'Eksempler' : 'Eksempel' }] : []),
    ...(typeof customizations === 'string' ? [{ id: 'docs-tilpasset', label: 'Tilpasset fra Designsystemet' }] : []),
    ...guideHeadings,
    ...(preparedMeta.component ? [{ id: 'docs-props', label: 'Props' }] : []),
  ];

  return (
    <Unstyled>
      <div className={classes.layout}>
        <div className={classes.page}>
          <header id="docs-beskrivelse" className={classes.header}>
            {category && <span className={classes.category}>{category}</span>}
            <div className={classes.titleRow}>
              <Heading level={1} data-size="xl" className={classes.title}>
                {name}
              </Heading>
              {tags.map((tag) => (
                <Tag
                  key={tag}
                  data-color={tagLabels[tag].color}
                  data-size="sm"
                  variant="outline"
                  className={tagLabels[tag].origin ? classes.originTag : undefined}
                >
                  {tagLabels[tag].label}
                </Tag>
              ))}
            </div>
            <div ref={introRef}>
              {typeof lead === 'string' ? (
                <DocsMarkdown>{lead}</DocsMarkdown>
              ) : (
                <DocsProse>
                  <Description />
                </DocsProse>
              )}
            </div>
          </header>

          {story && (
            <section id="docs-eksempler" className={classes.section}>
              <Heading level={2} data-size="md">
                {stories.length > 1 ? 'Eksempler' : 'Eksempel'}
              </Heading>

              {stories.length > 1 && (
                <Surface
                  horizontal
                  wrap
                  gap={2}
                  data-color="neutral"
                  data-color-variant="default"
                  radius="lg"
                  className={classes.pills}
                  role="radiogroup"
                  aria-label="Eksempler"
                >
                  {stories.map(({ id, name: storyName }) => (
                    <ChipRadio
                      key={id}
                      name="docs-example"
                      value={id}
                      checked={id === story.id}
                      onChange={() => select(id)}
                      data-color={id === story.id ? 'primary' : 'neutral'}
                      data-size="md"
                    >
                      {storyName}
                    </ChipRadio>
                  ))}
                </Surface>
              )}

              {typeof storyDescription === 'string' ? (
                <DocsMarkdown>{storyDescription}</DocsMarkdown>
              ) : (
                <DocsProse>
                  <Description of={story.moduleExport} />
                </DocsProse>
              )}

              <div className={classes.example}>
                <div
                  ref={previewRef}
                  className={classes.preview}
                  data-color-scheme={colorScheme}
                  data-resizable={width !== undefined || undefined}
                  style={held ? { minHeight: held.preview } : undefined}
                >
                  <div className={classes.frame} style={width !== undefined ? { width } : undefined}>
                    <Story key={story.id} of={story.moduleExport} />
                  </div>
                  {width !== undefined && <ResizeHandle width={width} onResize={setWidth} />}
                </div>
                <div className={classes.toolbar}>
                  {width !== undefined && <span className={classes.width}>{Math.round(width)} px</span>}
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-pressed={width !== undefined}
                    onClick={() => setWidth(width === undefined ? PHONE_WIDTH : undefined)}
                  >
                    <PhoneIcon />
                    Mobilbredde
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setScheme(colorScheme === 'dark' ? 'light' : 'dark')}
                  >
                    <Icon material={colorScheme === 'dark' ? 'light_mode' : 'dark_mode'} size="xs" />
                    {colorScheme === 'dark' ? 'Lyst tema' : 'Mørkt tema'}
                  </Button>
                  {/* The docs page renders in Storybook's preview iframe: `_top` navigates the manager, not the frame. */}
                  <IconButton
                    variant="ghost"
                    size="sm"
                    href={`./?path=/story/${story.id}`}
                    target="_top"
                    aria-label="Åpne i canvas"
                    tooltip="Åpne i canvas"
                  >
                    <Icon material="open_in_new" size="xs" />
                  </IconButton>
                </div>
              </div>

              <div ref={codeRef}>
                <StorySource
                  key={story.id}
                  story={story}
                  csfFile={csfFile}
                  heldHeight={held?.code}
                  onReady={() => requestAnimationFrame(() => setHeld(undefined))}
                />
              </div>
            </section>
          )}

          {typeof customizations === 'string' && (
            <section id="docs-tilpasset" className={classes.section}>
              <Heading level={2} data-size="md">
                Tilpasset fra Designsystemet
              </Heading>
              <DocsMarkdown>{customizations}</DocsMarkdown>
            </section>
          )}

          {guide && (
            <section ref={guideRef} className={classes.section}>
              <DocsMarkdown>{guide}</DocsMarkdown>
            </section>
          )}

          {preparedMeta.component && (
            <section id="docs-props" className={classes.section}>
              <Heading level={2} data-size="md">
                Props
              </Heading>
              {subcomponents.length > 0 && (
                <Heading level={3} data-size="xs">
                  {name}
                </Heading>
              )}
              <ArgTypes />
              {subcomponents.map(([subName, subcomponent]) => (
                <div key={subName}>
                  <Heading level={3} data-size="xs">
                    {subName}
                  </Heading>
                  <ArgTypes of={subcomponent} />
                </div>
              ))}
            </section>
          )}
        </div>
        <TableOfContents entries={toc} page={preparedMeta.title} />
      </div>
    </Unstyled>
  );
};

/** Splits markdown at its first `##` heading: the opening text, and the rest (or `undefined` if there is none). */
const splitLead = (markdown: string): [string, string | undefined] => {
  const start = markdown.search(/^## /m);
  return start === -1 ? [markdown, undefined] : [markdown.slice(0, start).trim(), markdown.slice(start)];
};

const PHONE_WIDTH = 375;
const MIN_WIDTH = 240;

/**
 * The bar to the right of a narrowed preview: drag it (or use the arrow keys) to widen or narrow the example
 * and see where its layout gives. Stops at the edge of the preview box.
 */
const ResizeHandle = ({ width, onResize }: { width: number; onResize: (width: number) => void }) => {
  const ref = useRef<HTMLDivElement>(null);

  const clamp = (next: number) => {
    const handle = ref.current;
    const frame = handle?.previousElementSibling as HTMLElement | null;
    const box = handle?.parentElement;
    if (!handle || !frame || !box) return next;
    // The widest the frame can be: the box's content width, minus the handle.
    const style = getComputedStyle(box);
    const max = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - handle.offsetWidth;
    return Math.min(Math.max(next, MIN_WIDTH), max);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const frame = ref.current?.previousElementSibling as HTMLElement | null;
    if (!frame) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const left = frame.getBoundingClientRect().left;
    const move = (moveEvent: PointerEvent) => onResize(clamp(moveEvent.clientX - left));
    const target = event.currentTarget;
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', () => target.removeEventListener('pointermove', move), { once: true });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? 50 : 10;
    if (event.key === 'ArrowRight') onResize(clamp(width + step));
    else if (event.key === 'ArrowLeft') onResize(clamp(width - step));
    else return;
    event.preventDefault();
  };

  return (
    <div
      ref={ref}
      className={classes.handle}
      role="separator"
      aria-orientation="vertical"
      aria-label="Bredde på eksempelet"
      aria-valuenow={Math.round(width)}
      aria-valuemin={MIN_WIDTH}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
    />
  );
};

/** Styrbord's icon set has no phone, so it is drawn here, sized like `<Icon size="xs" />`. */
const PhoneIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <path d="M11 18h2" strokeLinecap="round" />
  </svg>
);

/**
 * The story's code: the JSX it renders, and on request the whole function with its hooks and handlers. An
 * args-only story is written out as its component with the args as attributes; see `storyCode` for the rest. A
 * story it can't write out, or one that sets `docs.source.code`, gets Storybook's Source block as configured in
 * `preview.ts`.
 */
const StorySource = ({
  story,
  csfFile,
  ...panel
}: { story: PreparedStory; csfFile: CSFFile } & Omit<CodePanelProps, 'more' | 'children'>) => {
  const { getStoryContext, componentStories } = useContext(DocsContext);
  const source = story.parameters.docs?.source;
  // `undefined` while formatting, `null` when Storybook's Source block shows it instead.
  const [code, setCode] = useState<StoryCode | null>();

  useEffect(() => {
    if (typeof source?.originalSource !== 'string' || source.code !== undefined) {
      setCode(null);
      return;
    }
    let current = true;
    const context = getStoryContext(story);
    const defaultRender =
      story.component && !csfFile.meta.render ? { component: story.component, title: story.title } : undefined;
    // `render: Group` / `...Preview`: the story exported under that name in the same file.
    const resolve = (exportName: string) => {
      const moduleExport = csfFile.moduleExports[exportName];
      const other = componentStories().find((candidate) => candidate.moduleExport === moduleExport);
      const otherSource: unknown = other?.parameters.docs?.source?.originalSource;
      return typeof otherSource === 'string' ? otherSource : undefined;
    };
    storyCode(source.originalSource, context.unmappedArgs ?? context.args ?? {}, { defaultRender, resolve }).then(
      (result) => current && setCode(result ?? null),
      () => current && setCode(null),
    );
    return () => {
      current = false;
    };
  }, [story, source, getStoryContext, componentStories, csfFile]);

  return (
    <CodePanel {...panel} more={!!code && code.full !== code.jsx}>
      {(expanded) => {
        if (code === undefined) return null;
        if (code === null) return <Source of={story.moduleExport} dark />;
        return <Source code={expanded ? code.full : code.jsx} language="tsx" format={false} dark />;
      }}
    </CodePanel>
  );
};

/**
 * The code under the preview, cut to a few lines until the reader asks for the rest — and, with `more`, until
 * then only the JSX part.
 */
type CodePanelProps = {
  more: boolean;
  children: (expanded: boolean) => React.ReactNode;
  /** Height for the skeleton while the code loads: the previous example's, so the page keeps its place. */
  heldHeight?: number;
  /** Called once the code is showing. */
  onReady?: () => void;
};

const CodePanel = ({ more, children, heldHeight, onReady }: CodePanelProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const [pending, setPending] = useState(true);

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  useEffect(() => {
    if (!pending) onReadyRef.current?.();
  }, [pending]);

  // The code arrives after the story renders and is formatted, so keep watching rather than measure once. Until
  // then the Source block shows nothing or "Transforming...", and a skeleton holds its place.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const code = element.querySelector('pre')?.textContent?.trim() ?? '';
      setPending(code === '' || code === 'Transforming...');
      if (element.hasAttribute('data-collapsed')) setOverflowing(element.scrollHeight > element.clientHeight + 1);
    };
    const mutations = new MutationObserver(update);
    mutations.observe(element, { childList: true, subtree: true, characterData: true });
    const resizes = new ResizeObserver(update);
    resizes.observe(element);
    update();
    return () => {
      mutations.disconnect();
      resizes.disconnect();
    };
  }, []);

  return (
    <div className={classes.code}>
      {pending && (
        <Skeleton
          variant="rectangle"
          height={heldHeight ? `${heldHeight}px` : '10rem'}
          className={classes.codeSkeleton}
        />
      )}
      <div
        ref={ref}
        className={classes.codeContent}
        data-collapsed={!expanded || undefined}
        data-overflowing={overflowing || undefined}
        hidden={pending}
      >
        {children(expanded)}
      </div>
      {!pending && (overflowing || expanded || more) && (
        <Button
          variant="ghost"
          size="sm"
          className={classes.codeToggle}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Vis mindre kode' : more ? 'Vis hele koden' : 'Vis mer kode'}
          <Icon material={expanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size="xs" />
        </Button>
      )}
    </div>
  );
};

export default DocsPage;
