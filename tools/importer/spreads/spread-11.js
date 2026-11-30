/* eslint-disable */
// Spread 11 — IE University Rankings (pages 23-24): heading + 4 ranking stats
// (QS International Students / Diversity, THE Global Employability Europe / Worldwide).
export default function spread11(h) {
  const card = (eyebrow, title, value, label) => [[
    h.p(h.text(eyebrow)),
    h.p(h.strong(h.text(title))),
    h.p(h.text(value)),
    h.p(h.text(label)),
  ]];
  return [
    h.h(2, h.text('_idContainer2514')),
    h.block('cards-stats', [
      card('_idContainer2511', '_idContainer2512', '_idContainer2515', '_idContainer2519'),
      card('_idContainer2521', '_idContainer2522', '_idContainer2523', '_idContainer2527'),
      card('_idContainer2511', '_idContainer2513', '_idContainer2516', '_idContainer2520'),
      card('_idContainer2521', '_idContainer2522', '_idContainer2524', '_idContainer2528'),
    ]),
  ];
}
