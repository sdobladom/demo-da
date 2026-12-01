/* eslint-disable */
/* global WebImporter */

/**
 * Helpers shared by the per-spread recipes (spread-NN.js).
 *
 * The source is Webpublication.fr / InDesign fixed-layout HTML: every visual item is an
 * absolutely positioned `div#_idContainerNNN` with `p > span` text inside. The ids are
 * stable for this publication, so each recipe picks its content by container id and
 * rebuilds it as semantic HTML: default content (h1-h4, p, ul, img, a) plus block
 * placeholders created with `block()`, which the parsers in tools/importer/parsers/
 * turn into EDS block tables.
 *
 * Recipe signature: `export default function recipe(h) { return [Node, ...]; }`
 * where `h = makeHelpers(sectionElement, document)`.
 */

const ws = (s) => (s || '').replace(/[ \s]+/g, ' ').trim();

export function slug(text) {
  return ws(text).toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function makeHelpers(sec, document, payload = null) {
  const base = 'https://ieu-brochures.ie.edu/.career-report-2024/';
  const abs = (u) => {
    if (!u) return u;
    try { return new URL(u, base).href; } catch (e) { return u; }
  };

  /** Element inside this spread by id (ids are unique per publication). */
  const byId = (id) => (typeof id === 'string' ? sec.querySelector(`[id="${id}"]`) : id);
  const $ = (sel, root = sec) => root.querySelector(sel);
  const $$ = (sel, root = sec) => [...root.querySelectorAll(sel)];

  /**
   * Buttons are exported with one child per state (Normal / Rollover / Click...).
   * Returns the Normal-state element, or the element itself.
   */
  const normal = (ref) => {
    const e = byId(ref);
    return (e && e.querySelector('[class*="Appearance-Normal"]')) || e;
  };

  /**
   * Text of one <p>. InDesign puts every line (or word) in its own absolutely positioned span;
   * a line that ends without a trailing space would glue to the next one ("Employmentby"), so a
   * space is added wherever the span's `top` changes.
   */
  const paraText = (pEl) => {
    const spans = $$('span[id^="_idTextSpan"]', pEl);
    if (!spans.length) return ws(pEl.textContent);
    let out = '';
    let prevTop = null;
    spans.forEach((sp) => {
      const t = sp.textContent;
      const m = (sp.getAttribute('style') || '').match(/top:\s*([-\d.]+)px/);
      const top = m ? m[1] : prevTop;
      if (out && prevTop !== null && top !== prevTop && !/\s$/.test(out) && !/^\s/.test(t) && !/-$/.test(out)) out += ' ';
      out += t;
      prevTop = top;
    });
    return ws(out);
  };

  /**
   * Paragraph texts inside an element (or id), one entry per non-empty <p>.
   * Falls back to the whole text when there are no <p>.
   */
  const paras = (ref) => {
    const e = byId(ref);
    if (!e) return [];
    const ps = (e.tagName === 'P' ? [e] : $$('p', e)).map(paraText).filter(Boolean);
    if (ps.length) return ps;
    const t = ws(e.textContent);
    return t ? [t] : [];
  };

  /** Normalized text of an element (or container id); paragraphs joined by a space. */
  const text = (ref) => {
    const e = byId(ref);
    if (!e) return '';
    return paras(e).join(' ');
  };

  /** Build an element: el('h2', { id: 'x' }, 'text', otherNode, [nodes]). */
  const el = (tag, attrs, ...children) => {
    const node = document.createElement(tag);
    if (attrs && (typeof attrs !== 'object' || attrs.nodeType || Array.isArray(attrs))) {
      children.unshift(attrs);
    } else if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v);
      });
    }
    const add = (c) => {
      if (c === undefined || c === null || c === false) return;
      if (Array.isArray(c)) { c.forEach(add); return; }
      node.append(c.nodeType ? c : document.createTextNode(String(c)));
    };
    children.forEach(add);
    return node;
  };

  const h = (level, content, id) => el(`h${level}`, id ? { id } : null, content);
  const p = (...content) => el('p', null, ...content);
  const strong = (...content) => el('strong', null, ...content);
  const em = (...content) => el('em', null, ...content);
  const a = (href, ...content) => el('a', { href: href && !href.startsWith('#') ? abs(href) : href }, ...content);
  const ul = (items) => el('ul', null, items.map((i) => el('li', null, i)));
  const ol = (items) => el('ol', null, items.map((i) => el('li', null, i)));
  const br = () => document.createElement('br');

  /** <img> with absolute src. */
  const img = (src, alt = '') => el('img', { src: abs(src), alt });

  /** All image URLs inside an element (img src + background-image), in DOM order. */
  const imgSrcs = (ref) => {
    const e = byId(ref);
    if (!e) return [];
    const out = [];
    [e, ...$$('*', e)].forEach((n) => {
      if (n.tagName === 'IMG' && n.getAttribute('src')) out.push(abs(n.getAttribute('src')));
      const st = n.getAttribute && n.getAttribute('style');
      if (st && st.includes('url(')) {
        const m = st.match(/url\((['"]?)([^'")]+)\1\)/);
        if (m) out.push(abs(m[2]));
      }
    });
    return out;
  };
  /** First image URL inside an element. */
  const imgSrc = (ref) => imgSrcs(ref)[0] || null;
  /** <img> for the first image inside an element, or null. */
  const imgFrom = (ref, alt = '') => {
    const s = imgSrc(ref);
    return s ? img(s, alt) : null;
  };

  /** Video info inside an element: { src, poster }. */
  const video = (ref) => {
    const e = byId(ref);
    const v = e && (e.tagName === 'VIDEO' ? e : $('video', e));
    if (!v) return null;
    const src = v.getAttribute('src') || (v.querySelector('source') && v.querySelector('source').getAttribute('src'));
    return { src: abs(src), poster: abs(v.getAttribute('poster')) };
  };

  /** Raw viewer action attributes (data-clickactions / data-releaseactions) of an element and its descendants. */
  const actions = (ref) => {
    const e = byId(ref);
    if (!e) return [];
    return [e, ...$$('[data-clickactions],[data-releaseactions]', e)]
      .flatMap((n) => [n.getAttribute('data-clickactions'), n.getAttribute('data-releaseactions')])
      .filter(Boolean);
  };
  /** URLs (http/https/mailto) found in action attributes. */
  const actionUrls = (ref) => [...new Set(actions(ref).join(' ')
    .replace(/&quot;/g, '"').replace(/\\\//g, '/')
    .match(/(https?:\/\/|mailto:)[^"'\s\\)]+/g) || [])];

  /**
   * Block placeholder consumed by tools/importer/parsers/<variant>.js.
   * rows: array of rows, each an array of cells; a cell is a string, a Node or an array of them.
   * options: optional block variant classes (e.g. ['boxed'] -> "Columns Media (boxed)").
   */
  const block = (variant, rows, options = []) => el('div', {
    class: `cr-block cr-block--${variant}`,
    'data-block': variant,
    'data-options': options.length ? options.join(' ') : null,
  },
    rows.map((row) => el('div', { class: 'cr-row' }, row.map((cell) => el('div', { class: 'cr-cell' }, cell)))));

  /**
   * Separate document written by the import next to the page (e.g. '/footer'). `nodes` may hold
   * block() placeholders: they are turned into block tables here, because fragments are not part
   * of the page the parsers run on. Section breaks: pass the string '---' between sections.
   */
  const fragment = (path, nodes) => {
    const params = payload && payload.params;
    if (!params) return;
    params.fragments = params.fragments || [];
    const element = document.createElement('div');
    nodes.filter(Boolean).forEach((n) => element.append(n === '---' ? document.createElement('hr') : n));
    if (typeof WebImporter !== 'undefined') {
      element.querySelectorAll('div.cr-block').forEach((ph) => {
        const name = ph.getAttribute('data-block').split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
        const cells = [...ph.children].map((row) => [...row.children].map((cell) => [...cell.childNodes]));
        ph.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells }));
      });
    }
    params.fragments.push({ element, path });
  };

  /**
   * Splits one spread into two page sections: returns the Section Metadata table (when a style is
   * given) for the part before the break, followed by the section break (<hr>). The part after
   * the break gets the spread's style from the sections transformer.
   */
  const sectionBreak = (style) => {
    const nodes = [];
    if (style && typeof WebImporter !== 'undefined') {
      nodes.push(WebImporter.Blocks.createBlock(document, { name: 'Section Metadata', cells: { style } }));
    }
    nodes.push(document.createElement('hr'));
    return nodes;
  };

  return {
    fragment, sectionBreak, sec, document, abs, byId, normal, $, $$, text, paras, el, h, p, strong, em, a, ul, ol, br,
    img, imgSrc, imgSrcs, imgFrom, video, actions, actionUrls, block, slug, ws,
  };
}
