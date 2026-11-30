/* eslint-disable */
// Spread 10 — Entrepreneurship at IE (pages 21-22): heading, intro, photo | 4 big-number stats, footnote.
export default function spread10(h) {
  const stats = [
    ['_idContainer2499', '_idContainer2502'], // 85% — students choose IE to study entrepreneurship
    ['_idContainer2506', '_idContainer2508'], // +2,000 — startup teams in the Venture Lab
    ['_idContainer2503', '_idContainer2505'], // 30% — alumni become entrepreneurs
    ['_idContainer2507', '_idContainer2509'], // +1,400 — startups in Venture Days
  ];
  return [
    h.h(2, h.text('_idContainer2486')),
    ...h.paras('_idContainer2487').map((t) => h.p(t)),
    h.imgFrom('_idContainer2488', 'IE University student working on a laptop'),
    h.block('cards-stats', stats.map(([value, label]) => [[h.p(h.text(value)), h.p(h.text(label))]])),
    h.p(h.em(h.text('_idContainer2510'))),
  ];
}
