import { createOptimizedPicture } from '../../scripts/aem.js';

const LOOKS = ['pill', 'boxed', 'rules'];
const DURATION = 320;
let blockCount = 0;

/**
 * Pick the look: an explicit variant class wins, otherwise infer it from the content.
 * - pill: a single item, shown as a "See full list" pill that expands in place
 * - rules: many items (or panels with photos), titles between thin rules, two columns on desktop
 * - boxed: a few items, each in an outlined rounded box
 */
function getLook(block, items) {
  const explicit = LOOKS.find((look) => block.classList.contains(look));
  if (explicit) return explicit;
  if (items.length === 1) return 'pill';
  if (items.length >= 4 || block.querySelector('.accordion-plus-item-body picture')) return 'rules';
  return 'boxed';
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Opens or closes an item with a height transition.
 * @param {HTMLDetailsElement} details
 * @param {boolean} open
 */
function setOpen(details, open) {
  const panel = details.querySelector('.accordion-plus-item-body');
  panel.getAnimations().forEach((a) => a.cancel());
  if (!panel.animate || prefersReducedMotion()) {
    details.open = open;
    details.classList.remove('is-closing');
    return;
  }
  const options = { duration: DURATION, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' };
  if (open) {
    details.classList.remove('is-closing');
    details.open = true;
    const height = panel.scrollHeight;
    panel.animate([
      { height: '0px', opacity: 0 },
      { height: `${height}px`, opacity: 1 },
    ], options);
  } else {
    const height = panel.offsetHeight;
    details.classList.add('is-closing');
    const anim = panel.animate([
      { height: `${height}px`, opacity: 1 },
      { height: '0px', opacity: 0 },
    ], options);
    anim.onfinish = () => {
      details.open = false;
      details.classList.remove('is-closing');
    };
  }
}

/**
 * Tags panel images: the first image paragraph is the panel photo, later ones are logo rows.
 * @param {Element} panel
 */
function tagPanelMedia(panel) {
  const picParas = [...panel.querySelectorAll('p')]
    .filter((p) => p.querySelector('picture') && !p.textContent.trim());
  picParas.forEach((p, i) => {
    const isPhoto = i === 0 && p === panel.querySelector('p, h1, h2, h3, h4, h5, h6, ul, ol');
    p.classList.add(isPhoto ? 'accordion-plus-item-photo' : 'accordion-plus-item-logos');
  });
  // short lists (countries, sectors) flow in columns
  panel.querySelectorAll('ul').forEach((ul) => {
    if (ul.children.length >= 12) ul.classList.add('accordion-plus-list-columns');
  });
}

/**
 * Accordion plus: rows of [title (+ optional subtitle) | panel]. Each item is a
 * native <details>; several items may be open at once. A "+" marker toggles.
 * @param {Element} block
 */
export default function decorate(block) {
  blockCount += 1;
  const prefix = block.id || `accordion-plus-${blockCount}`;
  const items = [];

  [...block.children].forEach((row, idx) => {
    const [label, body] = row.children;
    if (!label || !label.textContent.trim()) {
      row.remove();
      return;
    }

    const summary = document.createElement('summary');
    summary.className = 'accordion-plus-item-label';
    const title = document.createElement('div');
    title.className = 'accordion-plus-item-title';
    title.append(...label.childNodes);
    // a second paragraph/line in the title cell is a subtitle, e.g. "(3+1 years)"
    const paras = title.querySelectorAll(':scope > p');
    if (paras.length > 1) [...paras].slice(1).forEach((p) => p.classList.add('accordion-plus-item-subtitle'));
    const marker = document.createElement('span');
    marker.className = 'accordion-plus-item-marker';
    marker.setAttribute('aria-hidden', 'true');
    summary.append(title, marker);

    const panel = body || document.createElement('div');
    panel.className = 'accordion-plus-item-body';
    panel.id = `${prefix}-panel-${idx}`;
    tagPanelMedia(panel);

    const details = document.createElement('details');
    details.className = 'accordion-plus-item';
    details.append(summary, panel);
    row.replaceWith(details);
    items.push(details);
  });

  const look = getLook(block, items);
  block.classList.add(`accordion-plus-${look}`);

  // rules look: two independent columns on desktop (first half left, second half right)
  if (look === 'rules' && items.length >= 4) {
    const half = Math.ceil(items.length / 2);
    [items.slice(0, half), items.slice(half)].forEach((group) => {
      const col = document.createElement('div');
      col.className = 'accordion-plus-column';
      col.append(...group);
      block.append(col);
    });
  }

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.addEventListener('click', (e) => {
    const summary = e.target.closest('summary.accordion-plus-item-label');
    if (!summary || !block.contains(summary)) return;
    e.preventDefault();
    const details = summary.parentElement;
    setOpen(details, !details.open || details.classList.contains('is-closing'));
  });
}
