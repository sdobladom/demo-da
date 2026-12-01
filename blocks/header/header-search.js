/**
 * Header search: full-screen search panel over the page content, as the search of the source
 * publication viewer ("Buscador"). It searches the text of every section of <main>, including
 * content that is not visible right now (closed accordions, inactive tabs, other carousel
 * slides), lists one result per section with a snippet, and on click scrolls to the match,
 * revealing it (opens its accordion item / tab) and highlighting it.
 */

// UI texts in Spanish, as in the source viewer ("Buscador...", "Búsqueda completada.").
const UI = {
  resultsTitle: 'Resultados por sección',
  done: 'Búsqueda completada.',
  count: (n) => `${n} ${n === 1 ? 'resultado' : 'resultados'}`,
  none: 'No se han encontrado resultados',
  close: 'Cerrar buscador',
  matches: (n) => `${n} coincidencias`,
};

const MIN_QUERY = 2;
const SNIPPET = 70;
const SKIP = 'script, style, noscript, svg, button, .header-search';
const HIGHLIGHT = 'header-search';

/** Lower-case, accent-free version of one character (keeps a 1:1 index mapping). */
const fold = (c) => (c.normalize('NFD')[0] || c).toLowerCase();
const foldText = (s) => [...s].map(fold).join('');

/** Title of a section: its first heading, or the previous section's title. */
function sectionTitle(section, previous, index) {
  const heading = section.querySelector('h1, h2, h3');
  if (heading && heading.textContent.trim()) return heading.textContent.trim().replace(/\s+/g, ' ');
  return previous || `Sección ${index + 1}`;
}

/**
 * Index of the page: per section, its full text plus the text nodes it is made of (so a match
 * position can be turned back into a DOM range).
 */
function buildIndex(main) {
  let previous = '';
  return [...main.querySelectorAll(':scope > .section')].map((section, i) => {
    const nodes = [];
    let text = '';
    const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest(SKIP) || !n.nodeValue.trim()
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (text && !/\s$/.test(text)) text += ' ';
      nodes.push({ node, start: text.length });
      text += node.nodeValue;
    }
    const title = sectionTitle(section, previous, i);
    previous = title;
    return {
      section, title, text, folded: foldText(text), nodes,
    };
  }).filter((entry) => entry.text.trim());
}

/** DOM range for [start, end) of an index entry's text. */
function rangeFor(entry, start, end) {
  const at = (pos) => {
    let hit = entry.nodes[0];
    entry.nodes.forEach((n) => { if (n.start <= pos) hit = n; });
    return { node: hit.node, offset: Math.min(Math.max(pos - hit.start, 0), hit.node.length) };
  };
  const a = at(start);
  const b = at(end);
  const range = document.createRange();
  range.setStart(a.node, a.offset);
  range.setEnd(b.node, b.offset);
  return range;
}

function search(index, query) {
  const q = foldText(query.trim().replace(/\s+/g, ' '));
  if (q.length < MIN_QUERY) return [];
  return index.map((entry) => {
    const positions = [];
    let pos = entry.folded.indexOf(q);
    while (pos !== -1) {
      positions.push(pos);
      pos = entry.folded.indexOf(q, pos + q.length);
    }
    return positions.length ? { entry, positions, length: q.length } : null;
  }).filter(Boolean);
}

/** Snippet element: "...text before <strong>match</strong> text after..." */
function snippet(text, pos, length) {
  const from = Math.max(0, pos - SNIPPET);
  const to = Math.min(text.length, pos + length + SNIPPET);
  const el = document.createElement('span');
  el.className = 'header-search-snippet';
  const strong = document.createElement('strong');
  strong.textContent = text.slice(pos, pos + length);
  const before = text.slice(from, pos).replace(/\s+/g, ' ');
  const after = text.slice(pos + length, to).replace(/\s+/g, ' ');
  el.append(`${from > 0 ? '…' : ''}${before}`, strong, `${after}${to < text.length ? '…' : ''}`);
  return el;
}

/**
 * Makes the node visible: opens closed <details>, activates the tab / accordion item that
 * controls a hidden ancestor, and scrolls a carousel to the slide that holds it.
 */
function reveal(node) {
  let el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
  const start = el;
  while (el && el.tagName !== 'MAIN') {
    if (el.tagName === 'DETAILS' && !el.open) el.open = true;
    const hidden = el.hidden || el.getAttribute('aria-hidden') === 'true'
      || el.getAttribute('role') === 'tabpanel';
    if (hidden && el.id) {
      const control = document.querySelector(`[aria-controls="${el.id}"]`);
      if (control && control.getAttribute('aria-selected') !== 'true'
        && control.getAttribute('aria-expanded') !== 'true') control.click();
    }
    const track = el.parentElement;
    if (track && track.scrollWidth > track.clientWidth + 4
      && getComputedStyle(track).overflowX !== 'visible') {
      track.scrollTo({ left: el.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
    el = el.parentElement;
  }
  return start;
}

function highlight(range) {
  if (window.CSS && CSS.highlights && window.Highlight) {
    CSS.highlights.set(HIGHLIGHT, new window.Highlight(range));
    return;
  }
  const el = range.startContainer.parentElement;
  el.classList.add('header-search-flash');
  setTimeout(() => el.classList.remove('header-search-flash'), 2500);
}

/**
 * Creates the search panel.
 * @param {Element} container element the <dialog> is appended to (the header block)
 * @param {{label: string, icon: Element|null}} options trigger label and search icon
 * @returns {{open: Function}}
 */
export default function createSearch(container, { label, icon }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'header-search';
  dialog.setAttribute('aria-label', label);

  const form = document.createElement('form');
  form.className = 'header-search-form';
  form.setAttribute('role', 'search');
  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'header-search-input';
  input.placeholder = `${label}...`;
  input.setAttribute('aria-label', label);
  input.autocomplete = 'off';
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'header-search-submit';
  submit.setAttribute('aria-label', label);
  if (icon) submit.append(icon);
  form.append(input, submit);

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'header-search-close';
  close.setAttribute('aria-label', UI.close);

  const results = document.createElement('div');
  results.className = 'header-search-results';
  results.setAttribute('aria-live', 'polite');

  dialog.append(close, form, results);
  container.append(dialog);

  let index = null;
  let trigger = null;
  let timer;

  const render = (query) => {
    results.textContent = '';
    if (foldText(query.trim()).length < MIN_QUERY) return;
    const found = search(index, query);
    if (found.length) {
      const title = document.createElement('p');
      title.className = 'header-search-results-title';
      title.textContent = UI.resultsTitle;
      const list = document.createElement('ul');
      list.className = 'header-search-list';
      found.forEach(({ entry, positions, length }) => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'header-search-item';
        const head = document.createElement('span');
        head.className = 'header-search-item-title';
        head.textContent = positions.length > 1
          ? `${entry.title} | ${UI.matches(positions.length)}` : entry.title;
        button.append(head, snippet(entry.text, positions[0], length));
        button.addEventListener('click', () => {
          dialog.close();
          const range = rangeFor(entry, positions[0], positions[0] + length);
          const target = reveal(range.startContainer);
          setTimeout(() => {
            const visible = target.getClientRects().length ? target : entry.section;
            visible.scrollIntoView({ block: 'center', behavior: 'smooth' });
            highlight(range);
          }, 350);
        });
        li.append(button);
        list.append(li);
      });
      results.append(title, list);
    }
    const summary = document.createElement('div');
    summary.className = 'header-search-summary';
    const done = document.createElement('p');
    done.textContent = UI.done;
    const count = document.createElement('p');
    count.className = 'header-search-count';
    count.textContent = found.length ? UI.count(found.length) : UI.none;
    summary.append(done, count);
    results.append(summary);
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => render(input.value), 250);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearTimeout(timer);
    render(input.value);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('header-search-open');
    if (trigger) trigger.focus({ preventScroll: true });
  });

  return {
    open(from) {
      trigger = from;
      // index lazily, after the blocks of the page have been decorated
      index = buildIndex(document.querySelector('main'));
      if (CSS.highlights) CSS.highlights.delete(HIGHLIGHT);
      document.body.classList.add('header-search-open');
      dialog.showModal();
      input.focus();
      input.select();
      if (input.value) render(input.value);
    },
  };
}
