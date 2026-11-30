/* eslint-disable */
// Spread 14 — Learn what our 2024 graduates say about us (pages 29-30):
// heading, intro, "Learn more" link | 6 graduate profile cards.
import { profileRow } from './spread-13.js';

export default function spread14(h) {
  // Visual order: top row left → right, then bottom row.
  const cards = [
    ['_idContainer2791', '_idContainer2790', '_idContainer2802'], // Charlotte Wayaffe — FAO
    ['_idContainer2765', '_idContainer2764', '_idContainer2776'], // Tomas de Santa Rita — Mastercard
    ['_idContainer2816', '_idContainer2816', '_idContainer2816'], // Svietlana Serheieva — KPMG
    ['_idContainer2830', '_idContainer2830', '_idContainer2830'], // Leyan N. Almaqousi — Eversheds Sutherland
    ['_idContainer2844', '_idContainer2844', '_idContainer2844'], // Ricardo Marcano Marin — Google
    ['_idContainer2778', '_idContainer2777', '_idContainer2789'], // Araceli Pfeiffer — Salesforce
  ];
  const learnMore = h.actionUrls('_idContainer2754')[0];
  return [
    h.h(2, h.text('_idContainer2744')),
    ...h.paras('_idContainer2745').map((t) => h.p(t)),
    learnMore ? h.p(h.a(learnMore, h.text(h.normal('_idContainer2754')))) : null,
    h.block('cards-profile', cards.map(([img, txt, btn]) => profileRow(h, img, txt, btn))),
  ];
}
