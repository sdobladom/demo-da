/**
 * Page navigation for long report pages: the page-turn arrows of the source flipbook viewer
 * (previous / first on the left, next / last on the right, white rounded boxes centred on the
 * sides). Each section of <main> is one spread of the report, so the arrows move section by
 * section. Left/right arrow keys do the same when the focus is not on a control.
 */

const MIN_SECTIONS = 6;

const LABELS = {
  prev: 'Página anterior',
  first: 'Primera página',
  next: 'Página siguiente',
  last: 'Última página',
};

const ICONS = {
  chevron: '<svg viewBox="0 0 29 27" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.678 21.655a1.535 1.535 0 0 0 0-2.173L12.696 13.5l5.982-5.982a1.535 1.535 0 0 0 0-2.173 1.535 1.535 0 0 0-2.174 0L9.428 12.42a1.535 1.535 0 0 0 0 2.174l7.076 7.076c.586.586 1.573.586 2.174-.016z"/></svg>',
  edge: '<svg viewBox="0 0 27 27" aria-hidden="true" focusable="false"><path fill="currentColor" d="M19.7 16.89L15.82 13l3.89-3.89A.996.996 0 1 0 18.3 7.7l-4.59 4.59a.996.996 0 0 0 0 1.41l4.59 4.59c.39.39 1.02.39 1.41 0a.993.993 0 0 0-.01-1.4zM9 7c.55 0 1 .45 1 1v10c0 .55-.45 1-1 1s-1-.45-1-1V8c0-.55.45-1 1-1z"/></svg>',
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function button(action, icon) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `page-nav-button page-nav-${action}`;
  b.dataset.action = action;
  b.setAttribute('aria-label', LABELS[action]);
  b.title = LABELS[action];
  b.innerHTML = ICONS[icon];
  return b;
}

/**
 * Adds the page navigation to the document when <main> has enough sections.
 * @param {Element} main
 */
export default function decoratePageNav(main) {
  const sections = [...main.querySelectorAll(':scope > .section')];
  if (sections.length < MIN_SECTIONS || document.querySelector('.page-nav')) return;

  let current = 0;
  const nav = document.createElement('nav');
  nav.className = 'page-nav';
  nav.setAttribute('aria-label', 'Paginación');

  const left = document.createElement('div');
  left.className = 'page-nav-group page-nav-group-left';
  left.append(button('prev', 'chevron'), button('first', 'edge'));
  const right = document.createElement('div');
  right.className = 'page-nav-group page-nav-group-right';
  right.append(button('next', 'chevron'), button('last', 'edge'));
  nav.append(left, right);
  document.body.append(nav);

  // pages: every section, plus the second page of each spread in single-page mode
  const pages = () => [...main.querySelectorAll(':scope > .section, :scope > .section > .page-snap')];

  const horizontal = () => document.documentElement.classList.contains('report-horizontal');

  const update = () => {
    const list = pages();
    const bar = document.querySelector('header .nav-wrapper')?.offsetHeight || 0;
    current = 0;
    list.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const reached = horizontal()
        ? r.left <= window.innerWidth * 0.3
        : r.top <= bar + 2 + window.innerHeight * 0.3;
      if (reached) current = i;
    });
    left.hidden = current <= 0;
    right.hidden = current >= list.length - 1;
  };

  const goTo = (index) => {
    const list = pages();
    const target = list[Math.max(0, Math.min(list.length - 1, index))];
    target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start', inline: 'start' });
  };

  const act = (action) => {
    if (action === 'prev') goTo(current - 1);
    if (action === 'next') goTo(current + 1);
    if (action === 'first') goTo(0);
    if (action === 'last') goTo(pages().length - 1);
  };

  nav.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-action]');
    if (b) act(b.dataset.action);
  });

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const el = document.activeElement;
    const onPage = !el || el === document.body || el === document.documentElement
      || el.closest('.page-nav');
    if (!onPage || document.querySelector('dialog[open]')) return;
    e.preventDefault();
    act(e.key === 'ArrowLeft' ? 'prev' : 'next');
  });

  let raf;
  const schedule = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  main.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('report:layout', schedule);
  // wheel / paging keys in the horizontal modes (scripts/page-layout.js)
  window.addEventListener('report:turn', (e) => act(e.detail > 0 ? 'next' : 'prev'));
  update();
}
