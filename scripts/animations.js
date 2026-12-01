/**
 * Page animations of the report, as the source flipbook plays each page when it is shown:
 * the elements of a section enter one after another (titles slide in from the left, text and
 * items fade in, images zoom, bars grow) and the figures count up. A section plays when it
 * becomes the current page and replays when the reader comes back to it.
 * Nothing runs when the user prefers reduced motion; content is never hidden without script
 * (the hidden state only applies under html.report-motion, set here).
 */

const FIGURES = [
  '.cards-stats-value',
  '.cards-bar-chart-value',
  '.cards-bar-chart-detail-value',
  '.accordion-stacked-item-body-stats strong',
  '.carousel-media-stat-value',
].join(', ');

/** Elements that animate, in reading order, and their animation kind. */
const ITEMS = [
  ['.default-content-wrapper :is(h1, h2)', 'fly'],
  ['.default-content-wrapper :is(h3, h4, h5, h6, ul, ol)', 'rise'],
  ['.default-content-wrapper p:not(:has(picture))', 'rise'],
  ['.default-content-wrapper p:has(picture)', 'zoom'],
  [':is(.cards-stats, .cards-logo-grid, .cards-profile) li', 'rise'],
  ['.cards-bar-chart-text', 'rise'],
  ['.cards-bar-chart-fill', 'grow'],
  ['.columns-media-col', 'rise'],
  [':is(.video-poster, .carousel-media, .carousel-quote, .tabs-pills)', 'zoom'],
  ['.accordion-plus details, .accordion-stacked-item', 'rise'],
];

const MAX_STEPS = 14;
const DURATION = 1400;
const NUMBER = /(\d{1,3}(?:[.,]\d{3})+|\d+)(?:([.,])(\d+))?/;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

/** First text node of an element that holds a number. */
function numberNode(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node && !NUMBER.test(node.nodeValue)) node = walker.nextNode();
  return node;
}

function countUp(el) {
  const node = numberNode(el);
  if (!node || el.dataset.counting) return;
  const original = el.dataset.figure || node.nodeValue;
  el.dataset.figure = original;
  const match = original.match(NUMBER);
  const [whole, intPart, decSep, decPart = ''] = match;
  const groupSep = (intPart.match(/[.,]/) || [''])[0];
  const target = Number(`${intPart.replace(/[.,]/g, '')}.${decPart || 0}`);
  if (!target) return;
  const format = (v) => {
    const [i, d] = v.toFixed(decPart.length).split('.');
    const grouped = groupSep ? i.replace(/\B(?=(\d{3})+(?!\d))/g, groupSep) : i;
    return d ? `${grouped}${decSep}${d}` : grouped;
  };
  const before = original.slice(0, match.index);
  const after = original.slice(match.index + whole.length);
  el.dataset.counting = 'true';
  el.classList.add('is-counting');
  const start = performance.now();
  const frame = (now) => {
    const t = Math.min(1, (now - start) / DURATION);
    node.nodeValue = `${before}${format(target * easeOutCubic(t))}${after}`;
    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      node.nodeValue = original;
      el.classList.remove('is-counting');
      delete el.dataset.counting;
    }
  };
  requestAnimationFrame(frame);
}

/** Bars are vertical in the wide "share" chart; they grow from their base. */
function barAxis(fill) {
  const bar = fill.parentElement;
  return bar && bar.offsetHeight > bar.offsetWidth * 1.5 ? 'grow-y' : 'grow-x';
}

/** Marks the animated elements of a section with their kind and their step in the sequence. */
function prepareSection(section) {
  const items = [];
  ITEMS.forEach(([selector, kind]) => {
    section.querySelectorAll(selector).forEach((el) => {
      if (el.closest('.hero-cover, dialog, [aria-hidden="true"]') || el.dataset.anim) return;
      el.dataset.anim = kind === 'grow' ? barAxis(el) : kind;
      el.classList.add('report-anim');
      items.push(el);
    });
  });
  // reading (document) order
  const order = new Map([...section.querySelectorAll('.report-anim')].map((el, i) => [el, i]));
  items.sort((a, b) => order.get(a) - order.get(b));
  // bars run with their own labels: same step as the text of their item
  let step = -1;
  items.forEach((el) => {
    if (el.dataset.anim.startsWith('grow')) {
      el.style.setProperty('--anim-step', Math.min(Math.max(step, 0), MAX_STEPS));
      return;
    }
    step += 1;
    el.style.setProperty('--anim-step', Math.min(step, MAX_STEPS));
  });
  section.classList.add('report-section');
}

function play(section) {
  if (section.classList.contains('is-played')) return;
  section.classList.add('is-played');
  section.querySelectorAll(FIGURES).forEach((el) => {
    if (el.getClientRects().length) countUp(el);
  });
}

/**
 * Prepares the page animations of every section of main.
 * @param {Element} main
 */
export default function decorateAnimations(main) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sections = [...main.querySelectorAll(':scope > .section')]
    .filter((s) => !s.querySelector('.hero-cover'));
  if (!sections.length) return;
  sections.forEach(prepareSection);
  document.documentElement.classList.add('report-motion');

  // a section plays when it is the current page: a quarter of it, or half the screen, visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const shown = entry.intersectionRatio >= 0.25
        || entry.intersectionRect.height >= window.innerHeight * 0.5;
      if (entry.isIntersecting && shown) play(entry.target);
      else if (!entry.isIntersecting) entry.target.classList.remove('is-played');
    });
  }, { threshold: [0, 0.1, 0.25, 0.5] });
  sections.forEach((s) => observer.observe(s));

  // figures in panels that open later (accordions, tabs) count when they appear
  const figures = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.closest('.is-played')) countUp(entry.target);
    });
  }, { threshold: 0.6 });
  main.querySelectorAll(FIGURES).forEach((el) => figures.observe(el));
}
