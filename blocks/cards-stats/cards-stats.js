const VALUE_RE = /^[+\-#~<>]?\s*[\d][\d.,\s]*\s*(%|\+|[kKmM])?$/;
const LAYOUTS = ['single', 'grid', 'dense', 'ranked'];
const DENSE_MIN_CARDS = 6;
const ACCENTS = 4;

function cleanText(el) {
  return el.textContent.replace(/\u00a0/g, ' ').trim();
}

function isValue(el) {
  const text = cleanText(el);
  return text.length > 0 && text.length <= 12 && VALUE_RE.test(text);
}

/**
 * Wraps a leading "#" (rankings) in a span so it can be set in Gotham Light,
 * as in the source (#1, #6, #17). Only touches the inside of the value paragraph.
 * @param {Element} el value paragraph
 */
function decoratePrefix(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node && !node.textContent.trim()) node = walker.nextNode();
  if (!node) return;
  const match = node.textContent.match(/^(\s*)#\s*/);
  if (!match) return;
  const prefix = document.createElement('span');
  prefix.className = 'cards-stats-prefix';
  prefix.textContent = '#';
  node.textContent = node.textContent.slice(match[0].length);
  node.parentNode.insertBefore(prefix, node);
}

/**
 * Cards stats: one cell per card holding optional eyebrow, optional title,
 * a big value (95%, +2,000, #1 ...) and a label.
 * Layout is picked from the content unless the author sets a variant
 * (single, grid, dense, ranked):
 *  - single: one card, huge number
 *  - ranked: cards with eyebrow/title (rankings)
 *  - dense: many cards, compact numbers with a rule
 *  - grid: everything else
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  let maxChars = 1;
  let hasHeading = false;

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-stats-card';
    const body = document.createElement('div');
    body.className = 'cards-stats-card-body';
    [...row.children].forEach((cell) => body.append(...cell.childNodes));

    const parts = [...body.children];
    const valueIdx = parts.findIndex(isValue);
    parts.forEach((el, idx) => {
      if (idx === valueIdx) {
        el.classList.add('cards-stats-value');
        maxChars = Math.max(maxChars, cleanText(el).replace(/\s/g, '').length);
        decoratePrefix(el);
      } else if (valueIdx === -1 || idx > valueIdx) {
        el.classList.add('cards-stats-label');
      } else {
        const strong = el.querySelector('strong, b');
        if (strong && cleanText(el) === cleanText(strong)) el.classList.add('cards-stats-title');
        else el.classList.add('cards-stats-eyebrow');
        hasHeading = true;
      }
    });
    if (valueIdx === -1) li.classList.add('cards-stats-card-no-value');

    if (body.children.length || body.textContent.trim()) {
      li.classList.add(`cards-stats-card-accent-${(ul.children.length % ACCENTS) + 1}`);
      li.append(body);
      ul.append(li);
    }
  });

  let layout = LAYOUTS.find((name) => block.classList.contains(name));
  if (!layout) {
    if (hasHeading) layout = 'ranked';
    else if (ul.children.length === 1) layout = 'single';
    else if (ul.children.length >= DENSE_MIN_CARDS) layout = 'dense';
    else layout = 'grid';
  }
  block.classList.add(`cards-stats-${layout}`);
  block.style.setProperty('--cards-stats-chars', maxChars);
  block.style.setProperty('--cards-stats-rows', Math.ceil(ul.children.length / 2));
  block.replaceChildren(ul);
}
