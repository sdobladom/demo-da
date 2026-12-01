/**
 * Page layout of the report, as the source flipbook viewer renders it.
 * Every section (.spread-NN) is a fixed 1440x855 composition (the viewer's page area at
 * 1440x900; the spread = two 599px pages at x=120..719 and 719..1318), zoomed as a whole:
 * - desktop (a computer from 600px wide, any screen from 900px): both pages per screen (spread);
 *   screens slide horizontally;
 * - tablet (touch screens 600-899px wide): one page per screen; screens slide horizontally;
 * - mobile (< 600px wide): one page per screen; screens slide vertically.
 * Page scale as the viewer: min((h - bar) / 855, (w - 104) / page width), page centred.
 * In the single-page modes the elements of the right page move to the second screen (transforms
 * only: layout and block behaviour stay the same); a media element that crosses the fold shows
 * its left part on the first page and an inert visual copy shows its right part on the second.
 * The desktop rules of the stylesheets (min-width media queries) are applied to the page content
 * at every viewport, so the composition is the same as on desktop. The site footer row (bottom of
 * the back cover) is placed inside the last page. Without this script the responsive layout of
 * the blocks applies.
 */

const STAGE_W = 1440;
const PAGE_H = 855;
const SPREAD_X = 120;
const PAGE_W = 599;
const SPLIT_X = SPREAD_X + PAGE_W;
const SPREAD_W = PAGE_W * 2;
const LEFT_CENTRE = SPREAD_X + PAGE_W / 2; // centre of the left page in the composition
const MODES = ['spread', 'single-h', 'single-v'];

let current = null;
let desktopSheet = null;

const barHeight = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--nav-height');
  return parseFloat(v) || 45;
};

/** Mode and zoom of the viewer for the current viewport. */
export function pageMetrics() {
  const w = document.documentElement.clientWidth;
  const vh = window.visualViewport ? window.visualViewport.height * window.visualViewport.scale : 0;
  const h = (vh || window.innerHeight) - barHeight();
  // desktop always shows the two-page spreads: a computer (fine pointer with hover, whatever the
  // width of its window or preview pane, from 600px) or any screen from 900px; tablets one page
  // per screen sliding horizontally; phones (< 600px) one page per screen sliding vertically
  const computer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let mode = 'spread';
  if (w < 600) mode = 'single-v';
  else if (w < 900 && !computer) mode = 'single-h';
  const zoom = mode === 'spread'
    ? Math.min(h / PAGE_H, (w - 104) / SPREAD_W)
    : Math.min(h / PAGE_H, (w - 104) / PAGE_W);
  return {
    mode, zoom, w, h,
  };
}

function reportSections(main) {
  return [...main.querySelectorAll(':scope > .section[class*="spread-"]')];
}

/* ---------- desktop rules at every viewport ---------- */

/** Splits a selector list on its top-level commas. */
function splitSelectors(text) {
  const out = [];
  let depth = 0;
  let start = 0;
  [...text].forEach((c, i) => {
    if (c === '(' || c === '[') depth += 1;
    if (c === ')' || c === ']') depth -= 1;
    if (c === ',' && depth === 0) {
      out.push(text.slice(start, i).trim());
      start = i + 1;
    }
  });
  out.push(text.slice(start).trim());
  return out.filter(Boolean);
}

/** Scopes a selector to the report page content (no added specificity). */
function scopeSelector(sel) {
  if (/^(header|footer|html|body)\b/.test(sel) || /^\.(page-nav|header|footer)\b/.test(sel)) return null;
  if (sel.startsWith(':root')) return `:where(html.report-pages) main${sel.slice(5)}`;
  if (sel.startsWith('main')) return `:where(html.report-pages) ${sel}`;
  return `:where(html.report-pages) main ${sel}`;
}

function scopeRules(rules) {
  const out = [];
  [...rules].forEach((rule) => {
    if (rule instanceof CSSStyleRule) {
      const sels = splitSelectors(rule.selectorText).map(scopeSelector).filter(Boolean);
      if (sels.length) out.push(`${sels.join(', ')} { ${rule.style.cssText} }`);
    } else if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule
      || (window.CSSContainerRule && rule instanceof window.CSSContainerRule)) {
      const inner = scopeRules(rule.cssRules);
      if (inner.length) out.push(`${rule.cssText.slice(0, rule.cssText.indexOf('{'))} { ${inner.join('\n')} }`);
    }
  });
  return out;
}

/** min-width (or width >=) value of a media condition, if that is all it tests. */
function minWidth(media) {
  const m = media.mediaText.match(/^\(\s*(?:min-width:\s*|width\s*>=\s*)(\d+)px\s*\)$/);
  return m ? Number(m[1]) : null;
}

/**
 * Desktop media rules (min-width up to the 1440 composition) that the current viewport does not
 * match, scoped to the report content and added after all stylesheets (same cascade order).
 */
function applyDesktopRules() {
  const css = [];
  [...document.styleSheets].forEach((sheet) => {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch (e) {
      return;
    }
    [...rules].forEach((rule) => {
      if (!(rule instanceof CSSMediaRule)) return;
      const min = minWidth(rule.media);
      if (min === null || min > STAGE_W || window.matchMedia(rule.media.mediaText).matches) return;
      css.push(...scopeRules(rule.cssRules));
    });
  });
  if (!desktopSheet) {
    desktopSheet = new CSSStyleSheet();
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, desktopSheet];
  }
  desktopSheet.replaceSync(css.join('\n'));
}

/* ---------- single-page placement ---------- */

const MEDIA = /^(IMG|PICTURE|VIDEO|SVG|CANVAS|IFRAME)$/i;
const isMedia = (el) => MEDIA.test(el.tagName) || el.classList.contains('icon');

/** Horizontal extent of what an element shows (clipped containers: their own box). */
function extent(el, toX, cache) {
  if (cache.has(el)) return cache.get(el);
  const r = el.getBoundingClientRect();
  let left = Infinity;
  let right = -Infinity;
  if (r.width || r.height) {
    left = toX(r.left);
    right = toX(r.right);
  }
  if (!el.children.length && el.textContent.trim()) {
    // text: the extent of its glyphs, not of its (possibly wide) box
    const range = document.createRange();
    range.selectNodeContents(el);
    const t = range.getBoundingClientRect();
    if (t.width) {
      left = toX(t.left);
      right = toX(t.right);
    }
  }
  const cs = getComputedStyle(el);
  const clips = /(hidden|clip|auto|scroll)/.test(cs.overflowX) && (r.width || r.height);
  if (!clips && !isMedia(el)) {
    [...el.children].forEach((child) => {
      if (child.closest('dialog') || child.classList.contains('page-snap')) return;
      const e = extent(child, toX, cache);
      left = Math.min(left, e.left);
      right = Math.max(right, e.right);
    });
  }
  const res = { left, right };
  cache.set(el, res);
  return res;
}

function resetSection(section) {
  section.querySelectorAll('[data-page-moved]').forEach((el) => {
    el.style.removeProperty('translate');
    delete el.dataset.pageMoved;
  });
  section.querySelectorAll('[data-page-cut]').forEach((el) => {
    el.style.removeProperty('clip-path');
    delete el.dataset.pageCut;
  });
  section.querySelectorAll('.page-clone').forEach((el) => el.remove());
  section.querySelectorAll(':scope > .page-snap').forEach((el) => el.remove());
}

/**
 * Single-page modes: elements of the right page move to the second screen; media elements that
 * cross the fold are cut there and an inert copy shows their right part on the second page.
 */
function layoutSingle(section, m, move, shift) {
  const rect = section.getBoundingClientRect();
  const stageWidth = rect.width / m.zoom;
  const originX = (stageWidth - STAGE_W) / 2; // composition is centred in the section
  const toX = (x) => (x - rect.left) / m.zoom - originX - shift;
  const cache = new Map();
  const translateFor = (el) => (el.parentElement === section
    ? `calc(var(--page-shift) + ${move.x}px) calc(var(--page-top) + ${move.y}px)`
    : `${move.x}px ${move.y}px`);

  const moved = [];
  const cut = [];
  const visit = (el) => {
    [...el.children].forEach((child) => {
      if (child.closest('dialog') || child.classList.contains('page-snap')) return;
      const e = extent(child, toX, cache);
      if (e.right === -Infinity) return;
      if (e.left >= SPLIT_X - 2) {
        moved.push(child);
      } else if (e.right > SPLIT_X + 2) {
        // cut the highest visual unit that crosses the fold: media, a box without text, or a box
        // that clips its content (e.g. a circular photo frame); otherwise look at its parts
        const cs = getComputedStyle(child);
        const clipsContent = /(hidden|clip)/.test(cs.overflowX) || cs.clipPath !== 'none';
        if (isMedia(child) || clipsContent || !child.textContent.trim()) cut.push([child, e]);
        else if (child.children.length) visit(child);
      }
    });
  };
  visit(section);

  moved.forEach((el) => {
    el.dataset.pageMoved = 'true';
    el.style.translate = translateFor(el);
  });
  cut.forEach(([el, e]) => {
    const r = el.getBoundingClientRect();
    const w = r.width / m.zoom;
    const leftPart = Math.max(0, SPLIT_X - toX(r.left));
    el.dataset.pageCut = 'true';
    el.style.clipPath = `inset(0 ${Math.max(0, w - leftPart)}px 0 0)`;
    const copy = el.cloneNode(true);
    copy.classList.add('page-clone');
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.removeAttribute('id');
    copy.style.clipPath = `inset(0 0 0 ${leftPart}px)`;
    // out of the flow, exactly over the original: the copy never changes the layout
    if (getComputedStyle(el).position !== 'absolute') {
      Object.assign(copy.style, {
        position: 'absolute',
        left: `${el.offsetLeft}px`,
        top: `${el.offsetTop}px`,
        width: `${el.offsetWidth}px`,
        height: `${el.offsetHeight}px`,
        margin: '0',
      });
    }
    el.after(copy);
    copy.style.translate = translateFor(copy);
    if (e.left === e.right) copy.remove();
  });

  const marker = document.createElement('div');
  marker.className = 'page-snap';
  marker.setAttribute('aria-hidden', 'true');
  section.append(marker);
}

/* ---------- footer row of the back cover ---------- */

/** The footer row (social links, addresses) belongs to the last page, as in the source. */
function placeFooterRow(main) {
  const sections = reportSections(main);
  const last = sections[sections.length - 1];
  const block = document.querySelector('footer .footer .columns-media-wrapper');
  if (!last || !block) return;
  block.classList.add('report-footer-row');
  last.append(block);
  document.documentElement.classList.add('report-footer-placed');
}

/* ---------- apply ---------- */

/**
 * Applies the viewer layout to every report section of main.
 * @param {Element} main
 * @param {boolean} [force] re-measure even if the viewport did not change
 */
export function layoutPages(main, force = false) {
  const sections = reportSections(main);
  if (!sections.length) return;
  const m = pageMetrics();
  const key = `${m.mode}:${m.zoom.toFixed(4)}:${m.h}:${m.w}`;
  if (key === current && !force) return;
  current = key;

  const root = document.documentElement;
  root.classList.add('report-pages');
  MODES.forEach((mode) => root.classList.toggle(`report-${mode}`, m.mode === mode));
  root.classList.toggle('report-single', m.mode !== 'spread');
  root.classList.toggle('report-spread', m.mode === 'spread');
  root.classList.toggle('report-horizontal', m.mode !== 'single-v');
  applyDesktopRules();

  const screen = m.w / m.zoom; // one screen, in composition px
  const box = m.h / m.zoom; // page area height, in composition px
  // horizontal offset that centres the shown page(s) in the first screen of the section
  let shift = 0;
  if (m.mode === 'single-v') shift = STAGE_W / 2 - LEFT_CENTRE;
  if (m.mode === 'single-h') shift = STAGE_W / 2 - LEFT_CENTRE - screen / 2;
  root.style.setProperty('--page-zoom', m.zoom);
  root.style.setProperty('--page-unzoom', 1 / m.zoom);
  root.style.setProperty('--page-screen', `${screen}px`);
  root.style.setProperty('--page-box', `${box}px`);
  root.style.setProperty('--page-top', `${Math.max(0, (box - PAGE_H) / 2)}px`);
  root.style.setProperty('--page-shift', `${shift}px`);

  placeFooterRow(main);
  sections.forEach(resetSection);
  if (m.mode !== 'spread') {
    const move = m.mode === 'single-v' ? { x: -PAGE_W, y: box } : { x: screen - PAGE_W, y: 0 };
    // measure once the new mode (zoom, shift, desktop rules) is applied
    requestAnimationFrame(() => {
      sections.forEach((s) => layoutSingle(s, m, move, shift));
      window.dispatchEvent(new CustomEvent('report:layout', { detail: m }));
    });
  } else {
    window.dispatchEvent(new CustomEvent('report:layout', { detail: m }));
  }
}

/** Horizontal modes: wheel and paging keys turn the page, one per gesture. */
function setupHorizontalPaging(main) {
  let lock = 0;
  const turn = (dir) => {
    const now = Date.now();
    if (now < lock) return;
    lock = now + 650;
    window.dispatchEvent(new CustomEvent('report:turn', { detail: dir }));
  };
  main.addEventListener('wheel', (e) => {
    if (!document.documentElement.classList.contains('report-horizontal')) return;
    if (e.target.closest('dialog')) return;
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : 0;
    if (!d) return;
    e.preventDefault();
    turn(d > 0 ? 1 : -1);
  }, { passive: false });
  document.addEventListener('keydown', (e) => {
    if (!document.documentElement.classList.contains('report-horizontal') || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable], dialog')) return;
    const keys = {
      PageDown: 1, ' ': 1, ArrowDown: 1, PageUp: -1, ArrowUp: -1,
    };
    if (!(e.key in keys) || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    turn(e.shiftKey && e.key === ' ' ? -1 : keys[e.key]);
  });
}

/**
 * Sets up the viewer layout and keeps it in sync with the viewport and late content.
 * @param {Element} main
 */
export default function decoratePageLayout(main) {
  // the spread classes come from the section metadata blocks, which load after this runs:
  // layoutPages() does nothing until they are there; the listeners only act in page mode
  layoutPages(main);
  let raf;
  const relayout = (force = false) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => layoutPages(main, force));
  };
  window.addEventListener('resize', () => relayout());
  document.fonts.ready.then(() => relayout(true));
  // the footer loads after the page: move its row into the last page once it is decorated
  const footer = document.querySelector('footer');
  if (footer) {
    const watch = new MutationObserver(() => {
      if (document.querySelector('footer .footer .columns-media[data-block-status="loaded"]')) {
        watch.disconnect();
        relayout(true);
      }
    });
    watch.observe(footer, { subtree: true, childList: true, attributes: true });
  }
  setupHorizontalPaging(main);
}
