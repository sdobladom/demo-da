/* eslint-disable */
// Spread 21 — IE University & IENYC (pages 43-44): eyebrow + H2 + intro, IENYC wordmark,
// photos, "Choose your path" + Learn more, accordion with the two dual-degree programmes.

const LEARN_MORE = 'https://www.ie.edu/university/studies/ie-university-and-ienyc-global-partnership/';

/** Groups the top-level spans of a paragraph into runs of the same character style. */
function runs(h, p) {
  const out = [];
  [...p.children].filter((s) => s.tagName === 'SPAN').forEach((s) => {
    if (out.length && out[out.length - 1].cls === s.className) out[out.length - 1].text += s.textContent;
    else out.push({ cls: s.className, text: s.textContent });
  });
  return out.map((r) => r.text.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

/** Panel paragraphs → sub-headings (Quote_ style) as h4 followed by a list; text before the first h4 as p. */
function panel(h, ps) {
  const out = [];
  let list = null;
  ps.filter((p) => !p.closest('._idGenButton')).forEach((p) => {
    const t = h.ws(p.textContent);
    if (!t) return;
    if (/^Quote_/.test(p.classList[0] || '')) {
      out.push(h.h(4, t));
      list = [];
      out.push(list);
    } else if (list) list.push(t);
    else out.push(h.p(t));
  });
  return out.map((x) => (Array.isArray(x) ? h.ul(x) : x));
}

export default function spread21(h) {
  const [title, intro] = h.paras('_idContainer3812');
  const choose = h.$('p', h.byId('_idContainer3862'));
  const [chooseTitle, chooseSub] = choose ? runs(h, choose) : [];

  // Accelerated programme: title shown on the closed card (2 lines), panel = MSO state 2
  const accTitle = h.paras(h.normal('_idContainer3839'));
  const accPs = h.$$('p', h.byId('_idContainer3895')).slice(1);
  const accLink = (h.actions('_idContainer3894').join(' ').match(/goToDestination\('([^']+)'/) || [])[1];
  // Combined programme: panel = MSO state 3
  const comTitle = h.paras(h.normal('_idContainer3859'));
  const comPs = h.$$('p', h.byId('_idContainer3910')).slice(1);

  return [
    h.p(h.text('_idContainer3813')),
    h.h(2, title),
    h.p(intro),
    h.p(':logo-ienyc-white:'), // IENYC wordmark (glyph composite in the source, rendered to an icon)
    h.p(h.imgFrom('_idContainer3811', 'Street in New York City')),
    // right page: flag photo, "Choose your path:" (bold sans) + bold subtitle + Learn more, then
    // the two programmes; grouped in a one-cell columns-media so they open the right column
    h.block('columns-media', [[[
      h.p(h.imgFrom('_idContainer3840', 'IENYC building with IENYC flags in New York')),
      h.h(4, chooseTitle),
      h.p(h.strong(chooseSub)),
      h.p(h.em(h.a(LEARN_MORE, 'Learn more'))),
    ]]], ['intro']),
    h.block('accordion-plus', [
      [accTitle.map((t) => h.p(t)), [...panel(h, accPs), accLink ? h.p(h.a(accLink, 'Learn more')) : null]],
      [comTitle.map((t) => h.p(t)), panel(h, comPs)],
    ]),
  ];
}
