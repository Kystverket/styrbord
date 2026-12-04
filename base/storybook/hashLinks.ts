// Storybook puts <base target="_parent"> in the preview iframe, so every link opens in the manager window.
// For a link to an element on the same page (ErrorSummary.Link with href="#field-id") that loads the bare
// iframe instead of moving to the field. Here such links do what a browser does without that <base>: scroll
// to the element and focus it if it can take focus. Other links are left to Storybook.
export const handleHashLinks = () => {
  if (typeof document === 'undefined') return;
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    const id = link ? decodeURIComponent(link.getAttribute('href')!.slice(1)) : '';
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView();
    target.focus({ preventScroll: true });
  });
};
