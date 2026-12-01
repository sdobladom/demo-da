/* eslint-disable */
// Spread 16 — Graduate testimonials 2 (pages 33-34): 12 graduate profile cards (no heading).
import { profileRow } from './spread-13.js';

const SPREAD_ORDER = [0, 1, 2, 6, 7, 8, 3, 4, 5, 9, 10, 11];

export default function spread16(h) {
  // [portrait, text, "+" button]; visual order page by page, top row then bottom row, left → right.
  const cards = [
    ['_idContainer3078', '_idContainer3078', '_idContainer3078'], // Hamzah Aladwan — KPMG
    ['_idContainer3042', '_idContainer3013', '_idContainer3053'], // Iván Manuel Luque Borovsky — EPO
    ['_idContainer3029', '_idContainer3028', '_idContainer3040'], // Juan Emilio Jurado — Qualitas Funds
    ['_idContainer3041', '_idContainer3015', '_idContainer3064'], // Maria Luna Mazocchi — Brunswick Group
    ['_idContainer3016', '_idContainer3014', '_idContainer3027'], // Miguel Serrano Maroto — BBVA
    ['_idContainer3080', '_idContainer3079', '_idContainer3091'], // Saba Akroush — IPSOS
    ['_idContainer3168', '_idContainer3167', '_idContainer3179'], // Ziad Mitwally — EFG Hermes
    ['_idContainer3131', '_idContainer3129', '_idContainer3142'], // Luciano Consolini — CBRE
    ['_idContainer3116', '_idContainer3115', '_idContainer3127'], // Luis Benatuil — PwC
    ['_idContainer3155', '_idContainer3154', '_idContainer3166'], // Sara Luna Abou El Mona — Lexinter Abogados
    ['_idContainer3114', '_idContainer3114', '_idContainer3114'], // Isaura Lorente — VanEck
    ['_idContainer3130', '_idContainer3128', '_idContainer3153'], // Tancrede Thoma — Landor
  ];
  return [
    // read across the spread: top row of both pages, then bottom row (6 per row)
    h.block('cards-profile', SPREAD_ORDER.map((i) => cards[i]).filter(Boolean)
      .map(([img, txt, btn]) => profileRow(h, img, txt, btn))),
  ];
}
