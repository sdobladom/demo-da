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
  const graphic = h.imgFrom(h.normal('_idContainer118'), 'Class of 2024 graduates and nationalities');
  return [
    h.h(2, h.text('_idContainer107')),
    graphic && h.p(graphic),
    h.block('cards-stats', [
      stat(firstP('_idContainer121'), h.text('_idContainer110')),
      stat(firstP('_idContainer116'), h.text('_idContainer113')),
      stat(counter('_idContainer991'), h.text('_idContainer985')),
      stat(h.text('_idContainer993'), h.text('_idContainer994')),
      stat(h.paras('_idContainer998')[0], h.paras('_idContainer998').slice(1).join(' ')),
    ]),
    h.p(h.em(h.text('_idContainer984'))),
  ];
}
