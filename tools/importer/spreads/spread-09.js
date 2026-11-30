/* eslint-disable */
// Spread 9 — Employment by Function (pages 19-20): heading, "Some Positions per Function" with
// 10 function pills (multi-state object _idContainer2321, one state per function: title + list
// of positions) | 11-bar chart (value + function). Pill shapes and bar images are dropped.
import { spacedParas } from './spread-07.js';

const BARS = [
  ['_idContainer2465', '_idContainer2464'], ['_idContainer2467', '_idContainer2466'],
  ['_idContainer2469', '_idContainer2468'], ['_idContainer2471', '_idContainer2470'],
  ['_idContainer2473', '_idContainer2472'], ['_idContainer2475', '_idContainer2474'],
  ['_idContainer2477', '_idContainer2476'], ['_idContainer2479', '_idContainer2478'],
  ['_idContainer2481', '_idContainer2480'], ['_idContainer2483', '_idContainer2482'],
  ['_idContainer2485', '_idContainer2484'],
];

export default function spread09(h) {
  const [title, sub] = spacedParas(h, '_idContainer2310');
  const states = h.$$(':scope > [data-idgenobjectstate]', h.byId('_idContainer2321'));
  const tabs = states.map((st) => {
    const [name, ...positions] = spacedParas(h, st);
    return [name, [h.h(4, name), h.ul(positions)]];
  });
  return [
    h.h(2, title),
    h.h(3, sub),
    h.block('tabs-pills', tabs),
    h.block('cards-bar-chart', BARS.map(([v, l]) => [[h.p(h.text(v)), h.p(spacedParas(h, l).join(' '))]])),
  ];
}
