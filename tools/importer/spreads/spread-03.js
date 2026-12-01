/* eslint-disable */
// Spread 3 — Class of 2024 (pages 7-8): heading, radial graphic, 5 big-number stats, footnote.
// Counters are exported as Normal + Rollover copies, and the "+385" counter as one container
// per animated digit (each digit repeated): read the Normal state / collapse repeated digits.
export default function spread03(h) {
  const counter = (id) => {
    const digits = h.$$('p', h.byId(id)).map((p) => h.ws(p.textContent)).filter(Boolean);
    return digits.filter((d, i) => d !== digits[i - 1]).join('');
  };
  const firstP = (id) => h.paras(h.normal(id))[0] || '';
  const stat = (value, label) => [[h.p(value), h.p(label)]];
  // the radial graphic is layered from three containers (rays, 859 glyph dots, centre): rendered
  // once from the flipbook into the site icon graphic-class-of-2024-ring
  return [
    h.h(2, h.text('_idContainer107')),
    h.p(':graphic-class-of-2024-ring:'),
    // left page: graduates + nationalities under the graphic; right page: the other figures
    h.block('cards-stats', [
      stat(firstP('_idContainer121'), h.text('_idContainer110')),
      stat(firstP('_idContainer116'), h.text('_idContainer113')),
    ]),
    h.block('cards-stats', [
      stat(counter('_idContainer991'), h.text('_idContainer985')),
      stat(h.text('_idContainer993'), h.text('_idContainer994')),
      stat(h.paras('_idContainer998')[0], h.paras('_idContainer998').slice(1).join(' ')),
    ]),
    h.p(h.em(h.text('_idContainer984'))),
  ];
}
