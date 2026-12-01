/* eslint-disable */
// Spread 13 — Recruiter Testimonies (pages 27-28): heading, intro | 9 recruiter profile cards.
// Also exports the profile-card helpers reused by spreads 14-17.

/** Popup id ("2425430") of a "+" button's viewer action, or null. */
export function popupParam(h, buttonRef) {
  if (!buttonRef) return null;
  const m = h.actions(buttonRef).join(' ').replace(/&quot;/g, '"').match(/"param":\s*"(\d+)\/?"/);
  return m ? m[1] : null;
}

/**
 * Quote text of a popup, when the capture added the popup page to the snapshot as
 * `<div data-cr-popup="<id>">…popup body…</div>` (the popups are separate viewer pages,
 * https://ieu-brochures.ie.edu/<id>/). Returns { quote: [p texts], extra: [p texts] }.
 */
export function popupContent(h, id, known = []) {
  if (!id) return null;
  const pop = h.document.querySelector(`[data-cr-popup="${id}"]`);
  if (!pop) return null;
  const ps = h.paras(pop);
  // compare on letters/digits only: popups repeat card lines with different spacing (" , ")
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const seen = known.map(norm);
  const quote = ps.filter((t) => t.length > 80);
  const extra = ps.filter((t) => t.length <= 80 && !seen.includes(norm(t)));
  return { quote, extra };
}

/**
 * Text of an InDesign paragraph as nodes, with the runs set in a bold font ("Gotham Bold") wrapped
 * in <strong>. Lines (spans whose top changes) are joined with a space, as helpers' paras().
 */
export function boldRuns(h, pEl) {
  const spans = h.$$('span[id^="_idTextSpan"]', pEl);
  if (!spans.length) return [h.ws(pEl.textContent)];
  const runs = [];
  let prevTop = null;
  spans.forEach((sp) => {
    let t = sp.textContent.replace(/Bridgeand/g, 'Bridge and');
    const m = (sp.getAttribute('style') || '').match(/top:\s*([-\d.]+)px/);
    const top = m ? m[1] : prevTop;
    const last = runs.length ? runs[runs.length - 1].text : '';
    if (last && prevTop !== null && top !== prevTop && !/\s$/.test(last) && !/^\s/.test(t) && !/-$/.test(last)) t = ` ${t}`;
    prevTop = top;
    const cs = sp.ownerDocument.defaultView ? sp.ownerDocument.defaultView.getComputedStyle(sp) : null;
    const bold = !!cs && (/bold/i.test(cs.fontFamily) || Number(cs.fontWeight) >= 600);
    if (runs.length && runs[runs.length - 1].bold === bold) runs[runs.length - 1].text += t;
    else runs.push({ text: t, bold });
  });
  const nodes = [];
  runs.forEach((r, i) => {
    let text = r.text.replace(/\s+/g, ' ');
    if (i === 0) text = text.trimStart();
    if (i === runs.length - 1) text = text.trimEnd();
    if (i > 0 && runs[i - 1].bold) text = text.replace(/^\s+(?=[,.;:])/, '');
    if (!r.bold || !text.trim()) { nodes.push(text); return; }
    const lead = text.match(/^\s*/)[0];
    const trail = text.match(/\s*$/)[0];
    if (lead) nodes.push(lead);
    nodes.push(h.strong(text.trim()));
    if (trail) nodes.push(trail);
  });
  return nodes;
}

/** The paragraphs of a container, each with the source's bold runs (see boldRuns). */
export function boldParas(h, ref) {
  const el = h.byId(ref);
  if (!el) return [];
  return h.$$('p', el).filter((pe) => h.ws(pe.textContent)).map((pe) => h.p(...boldRuns(h, pe)));
}

const QUOTE = (t) => (/^[“"«]/.test(t) ? t : `“${t.replace(/^[“"]|[”"]$/g, '')}”`);

/**
 * One cards-profile row: [portrait | name (bold), other lines, optional quote].
 * imgRef: element/id holding the portrait; textRef: element/id holding the text
 * (defaults to imgRef); buttonRef: the "+" popup button (optional).
 */
export function profileRow(h, imgRef, textRef = imgRef, buttonRef = null, alt = null, opts = {}) {
  // Source line breaks sometimes drop the space between two words ("Bridgeand").
  let lines = h.paras(textRef).map((t) => t.replace(/Bridgeand/g, 'Bridge and'));
  const lineEls = h.$$('p', h.byId(textRef)).filter((pe) => h.ws(pe.textContent));
  let rich = lines.length === lineEls.length;
  // Some cards merge degree and role into one paragraph; they differ by character style,
  // so split that paragraph where the first character style run ends.
  if (lines.length === 2) {
    const ps = h.$$('p', h.byId(textRef)).filter((pe) => h.ws(pe.textContent));
    const spans = ps[1] ? h.$$('span[id^="_idTextSpan"]', ps[1]) : [];
    const cut = spans.findIndex((sp) => sp.className !== spans[0].className);
    if (spans.length && cut > 0) {
      const first = h.ws(spans.slice(0, cut).map((sp) => sp.textContent).join(''));
      const second = h.ws(spans.slice(cut).map((sp) => sp.textContent).join(''));
      if (first.length > 10 && second.length > 10) {
        lines = [lines[0], first, second];
        rich = false;
      }
    }
  }
  const [name, ...rest] = lines;
  const pop = popupContent(h, popupParam(h, buttonRef), lines);
  // role lines keep the source's bold runs (company names: "at **FAO**, Italy")
  const lineNodes = rest.map((t, i) => h.p(...(rich ? boldRuns(h, lineEls[i + 1]) : [t])));
  if (opts.roleInQuote) {
    // recruiter cards show name + company; the role is in the quote popup with the quote
    const [company, ...roles] = lineNodes;
    const popup = [
      ...(pop ? pop.quote.map((t) => h.p(QUOTE(t))) : []),
      ...roles,
      ...(pop ? pop.extra.map((t) => h.p(t)) : []),
    ];
    const card = [h.p(h.strong(name || '')), company];
    if (popup.length) card.push(h.el('blockquote', null, popup));
    const srcR = h.imgSrcs(imgRef).find((u) => !/\.png(\?|$)/i.test(u)) || h.imgSrc(imgRef);
    return [srcR ? h.img(srcR, alt || (name ? `Portrait of ${name}` : '')) : null, card];
  }
  const body = [h.p(h.strong(name || '')), ...lineNodes];
  if (pop) {
    pop.extra.forEach((t) => body.push(h.p(t)));
    pop.quote.forEach((t) => body.push(h.p(QUOTE(t))));
  }
  // The portrait is the first photo (.webp/.jpg); .png images are button/frame graphics.
  const src = h.imgSrcs(imgRef).find((u) => !/\.png(\?|$)/i.test(u)) || h.imgSrc(imgRef);
  const image = src ? h.img(src, alt || (name ? `Portrait of ${name}` : '')) : null;
  return [image, body];
}

export default function spread13(h) {
  // Visual order as in the spread: the 3 cards beside the intro (top right) first, then the row of 6.
  const cards = [
    ['_idContainer2704', '_idContainer2704', '_idContainer2721'], // Rodrigo Albero — Goldman Sachs
    ['_idContainer2710', '_idContainer2710', '_idContainer2743'], // Francesca Maria Cometti — AlphaSights
    ['_idContainer2707', '_idContainer2707', '_idContainer2732'], // Silvia Munté — One Trust
    ['_idContainer2639', '_idContainer2639', '_idContainer2650'], // Laura Borja Mendoza — BNP Paribas
    ['_idContainer2625', '_idContainer2625', '_idContainer2636'], // Ahmed El Gamal — Jumeirah Hotels
    ['_idContainer2611', '_idContainer2611', '_idContainer2622'], // Gabriela Ramos — UNESCO
    ['_idContainer2662', '_idContainer2663', '_idContainer2674'], // Fernando Palomo Toledo — Holcim España
    ['_idContainer2675', '_idContainer2676', '_idContainer2687'], // Gonzalo Astolfi Espinosa — Resify
    ['_idContainer2690', '_idContainer2690', '_idContainer2701'], // María Lara Pecero — Design Bridge and Partners
  ];
  return [
    h.h(2, h.text('_idContainer2607')),
    ...h.paras('_idContainer2608').map((t) => h.p(t)),
    // the spread: title + intro beside the first 3 cards, then the row of 6 cards below
    // (two cards-profile blocks; the layout comes from the spread-13 section style)
    h.block('cards-profile', cards.slice(0, 3).map(([img, txt, btn]) => profileRow(h, img, txt, btn, null, { roleInQuote: true }))),
    h.block('cards-profile', cards.slice(3).map(([img, txt, btn]) => profileRow(h, img, txt, btn, null, { roleInQuote: true }))),
  ];
}
