/* eslint-disable */
import { boldRuns } from './spread-13.js';
// Spread 24 — Young Corporate Program (pages 49-50): H2 + intro | stacked accordion of
// 4 academic years (students / companies) | bar chart of 6 outcome percentages |
// closing paragraph + Learn more (PDF).
//
// Year panels: the MSO #_idContainer4297 has one state per year; every state renders
// all four year panels but only the open one (panel i in state i) holds real values,
// the others keep placeholders (390 / 50).

export default function spread24(h) {
  const yearMso = h.byId('_idContainer4297');
  const years = [...(yearMso?.children || [])].map((state, i) => {
    const ps = h.$$('p', state).map((p) => h.ws(p.textContent)).filter(Boolean);
    // each panel: year, value 1, value 2, label 1, label 2
    const [year, v1, v2, l1, l2] = ps.slice(i * 5, i * 5 + 5);
    if (!year) return null;
    return [year, [h.p(h.strong(v1), ' ', l1), h.p(h.strong(v2), ' ', l2)]];
  }).filter(Boolean);

  // Bars: one MSO state per outcome, each holding the big % and its label.
  const barMso = h.byId('_idContainer4423');
  const bars = [...(barMso?.children || [])].map((state) => {
    const value = h.$('p[class^="Quote_"]', state);
    const label = h.$('p[class^="Body_"]', state);
    if (!value) return null;
    // the label keeps its bold run ("positive impact"), as in the source
    return [h.p(h.ws(value.textContent)), label ? h.p(...boldRuns(h, label)) : h.p('')];
  }).filter(Boolean);

  const pdf = (h.actions('_idContainer4433').join(' ').match(/goToDestination\('([^']+)'/) || [])[1];

  return [
    h.h(2, h.text('_idContainer4151')),
    h.p(h.text('_idContainer4299')),
    h.block('accordion-stacked', years),
    h.block('cards-bar-chart', bars),
    h.p(h.text('_idContainer4301')),
    pdf ? h.p(h.a(pdf, 'Learn more')) : null,
  ];
}
