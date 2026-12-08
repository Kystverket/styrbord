import { useEffect, useState } from 'react';
import { Button, Divider } from '~/main';
import { version } from '../../package.json';
import classes from './TableOfContents.module.css';

export type TocEntry = { id: string; label: string; children?: TocEntry[] };

/** How far below the top of the window a section starts counting as the one being read. */
const READING_LINE = 96;

const ISSUES = 'https://github.com/Kystverket/styrbord/issues/new';

/** The address of the page as the reader sees it: Storybook's own, not the docs iframe inside it. */
const pageUrl = () => {
  try {
    return window.top?.location.href ?? window.location.href;
  } catch {
    return window.location.href;
  }
};

/**
 * A new issue with what the page already knows filled in (which page, which version, which browser), so the
 * reporter only writes what went wrong. `type` is the organisation's issue type (Task, Bug, Feature), not a label.
 */
const reportUrl = (page: string) =>
  `${ISSUES}?${new URLSearchParams({
    title: `[Rapporter en bug] ${page}`,
    type: 'Bug',
    body: [
      `**Side:** ${pageUrl()}`,
      `**Versjon:** @kystverket/styrbord ${version}`,
      `**Nettleser:** ${navigator.userAgent}`,
      '',
      '### Hva skjedde?',
      '',
      '',
      '### Hva forventet du?',
      '',
      '',
      '### Slik gjenskaper du feilen',
      '',
      '1. ',
    ].join('\n'),
  })}`;

/**
 * The column to the right of the docs page: its sections, with the one being read marked, and a link that opens
 * a GitHub issue titled after the page. Hidden when the preview is too narrow to spare the column.
 */
export const TableOfContents = ({ entries, page }: { entries: TocEntry[]; page: string }) => {
  const ids = entries.flatMap((entry) => [entry.id, ...(entry.children ?? []).map((child) => child.id)]);
  const [active, setActive] = useState<string | undefined>(ids[0]);

  const key = ids.join(' ');
  useEffect(() => {
    const order = key.split(' ');
    const update = () => {
      // The last section whose start has scrolled past the reading line; at the very bottom, the last section,
      // which may be too short to ever reach the line.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = order.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) <= READING_LINE,
      );
      setActive(atBottom ? order.at(-1) : (passed.at(-1) ?? order[0]));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [key]);

  // A plain `#id` link: `hashLinks.ts` jumps straight to it, as it does for every in-page link.
  const link = (entry: TocEntry) => (
    <a href={`#${entry.id}`} className={classes.link} aria-current={entry.id === active ? 'location' : undefined}>
      {entry.label}
    </a>
  );

  return (
    <nav className={classes.toc} aria-labelledby="docs-toc-title">
      <p id="docs-toc-title" className={classes.title}>
        Innhold på siden
      </p>
      <ul className={classes.list}>
        {entries.map((entry) => (
          <li key={entry.id}>
            {link(entry)}
            {entry.children && entry.children.length > 0 && (
              <ul className={classes.list}>
                {entry.children.map((child) => (
                  <li key={child.id} className={classes.child}>
                    {link(child)}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <Divider className={classes.divider} />
      <Button variant="outline" size="md" href={reportUrl(page)} className={classes.report}>
        <GitHubIcon />
        Rapporter bug
      </Button>
    </nav>
  );
};

/** GitHub's mark, which Styrbord's icon set doesn't have. Sized like `<Icon size="xs" />`. */
const GitHubIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);
