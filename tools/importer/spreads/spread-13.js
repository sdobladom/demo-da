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
  const seen = known.map((k) => k.toLowerCase());
  const quote = ps.filter((t) => t.length > 80);
  const extra = ps.filter((t) => t.length <= 80 && !seen.includes(t.toLowerCase()));
  return { quote, extra };
}

const QUOTE = (t) => (/^[“"«]/.test(t) ? t : `“${t.replace(/^[“"]|[”"]$/g, '')}”`);

/**
 * One cards-profile row: [portrait | name (bold), other lines, optional quote].
 * imgRef: element/id holding the portrait; textRef: element/id holding the text
 * (defaults to imgRef); buttonRef: the "+" popup button (optional).
 */
export function profileRow(h, imgRef, textRef = imgRef, buttonRef = null, alt = null) {
  // Source line breaks sometimes drop the space between two words ("Bridgeand").
  let lines = h.paras(textRef).map((t) => t.replace(/Bridgeand/g, 'Bridge and'));
  // Some cards merge degree and role into one paragraph; they differ by character style,
  // so split that paragraph where the first character style run ends.
  if (lines.length === 2) {
    const ps = h.$$('p', h.byId(textRef)).filter((pe) => h.ws(pe.textContent));
    const spans = ps[1] ? h.$$('span[id^="_idTextSpan"]', ps[1]) : [];
    const cut = spans.findIndex((sp) => sp.className !== spans[0].className);
    if (spans.length && cut > 0) {
      const first = h.ws(spans.slice(0, cut).map((sp) => sp.textContent).join(''));
      const second = h.ws(spans.slice(cut).map((sp) => sp.textContent).join(''));
      if (first.length > 10 && second.length > 10) lines = [lines[0], first, second];
    }
  }
  const [name, ...rest] = lines;
  const pop = popupContent(h, popupParam(h, buttonRef), lines);
  const body = [h.p(h.strong(name || '')), ...rest.map((t) => h.p(t))];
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
  // Visual order: left page bottom row (left → right), right page top row, right page bottom row.
  const cards = [
    ['_idContainer2639', '_idContainer2639', '_idContainer2650'], // Laura Borja Mendoza — BNP Paribas
    ['_idContainer2625', '_idContainer2625', '_idContainer2636'], // Ahmed El Gamal — Jumeirah Hotels
    ['_idContainer2611', '_idContainer2611', '_idContainer2622'], // Gabriela Ramos — UNESCO
    ['_idContainer2704', '_idContainer2704', '_idContainer2721'], // Rodrigo Albero — Goldman Sachs
    ['_idContainer2710', '_idContainer2710', '_idContainer2743'], // Francesca Maria Cometti — AlphaSights
    ['_idContainer2707', '_idContainer2707', '_idContainer2732'], // Silvia Munté — One Trust
    ['_idContainer2662', '_idContainer2663', '_idContainer2674'], // Fernando Palomo Toledo — Holcim España
    ['_idContainer2675', '_idContainer2676', '_idContainer2687'], // Gonzalo Astolfi Espinosa — Resify
    ['_idContainer2690', '_idContainer2690', '_idContainer2701'], // María Lara Pecero — Design Bridge and Partners
  ];
  return [
    h.h(2, h.text('_idContainer2607')),
    ...h.paras('_idContainer2608').map((t) => h.p(t)),
    h.block('cards-profile', cards.map(([img, txt, btn]) => profileRow(h, img, txt, btn))),
  ];
}
