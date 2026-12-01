/* eslint-disable */
// Spread 15 — Graduate testimonials 1 (pages 31-32): 12 graduate profile cards (no heading).
import { profileRow } from './spread-13.js';

const SPREAD_ORDER = [0, 1, 2, 6, 7, 8, 3, 4, 5, 9, 10, 11];

export default function spread15(h) {
  // [portrait, text, "+" button]; visual order page by page, top row then bottom row, left → right.
  const cards = [
    ['_idContainer2848', '_idContainer2846', '_idContainer2859'], // Anisha Kumar — Celonis
    ['_idContainer2872', '_idContainer2871', '_idContainer2883'], // Anna Ioseliani — Barclays
    ['_idContainer2925', '_idContainer2925', '_idContainer2925'], // Thea Cathrin Hellebostad Urke — UNDP
    ['_idContainer2897', '_idContainer2897', '_idContainer2897'], // Camille Monique Lois Molinari — Minsait
    ['_idContainer2847', '_idContainer2845', '_idContainer2870'], // Carlos Diaz Galindo — World Economic Forum
    ['_idContainer2911', '_idContainer2911', '_idContainer2911'], // Antonio Morro — PwC
    ['_idContainer2938', '_idContainer2937', '_idContainer2990'], // Arianna Marrou — Arup
    ['_idContainer2954', '_idContainer2953', '_idContainer2965'], // Ida Nydelius — P&G
    ['_idContainer2939', '_idContainer2966', '_idContainer3001'], // Carlos (Charlie) Loaiza
    ['_idContainer2936', '_idContainer2935', '_idContainer2950'], // Claudia Alonso Calvo
    ['_idContainer2952', '_idContainer2951', '_idContainer3012'], // Iriana Marmol — DP World
    ['_idContainer2968', '_idContainer2967', '_idContainer2979'], // Isabel Perales — CBRE
  ];
  return [
    // read across the spread: top row of both pages, then bottom row (6 per row)
    h.block('cards-profile', SPREAD_ORDER.map((i) => cards[i]).filter(Boolean)
      .map(([img, txt, btn]) => profileRow(h, img, txt, btn))),
  ];
}
