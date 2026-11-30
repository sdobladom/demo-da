/* eslint-disable */
// Spread 22 — Talent & Careers Services for Undergrads (pages 45-46): H2, photo,
// H3 "Our 2024 stats" and 10 stats. Value and label sit in separate containers;
// container N (value) pairs with container N + 11 (label).
const STATS = [ // [value, label] in the order the stats appear on screen
  ['_idContainer3917', '_idContainer3928'], // 185 workshops
  ['_idContainer3920', '_idContainer3931'], // +1,200 drop-in visits
  ['_idContainer3918', '_idContainer3929'], // 81% rated
  ['_idContainer3919', '_idContainer3930'], // 552 companies on campus
  ['_idContainer3921', '_idContainer3932'], // 1,490 internship agreements
  ['_idContainer3922', '_idContainer3933'], // +380 recruiters
  ['_idContainer3923', '_idContainer3934'], // 1,691 early careers students
  ['_idContainer3924', '_idContainer3935'], // 1,000 advising sessions
  ['_idContainer3925', '_idContainer3936'], // 13,296 job postings
  ['_idContainer3926', '_idContainer3937'], // 70 staff members
];

export default function spread22(h) {
  return [
    h.h(2, h.text('_idContainer3916')),
    h.p(h.imgFrom('_idContainer3915', 'IE University students working on a laptop on the campus lawn')),
    h.h(3, h.text('_idContainer3927')),
    h.block('cards-stats', STATS.map(([v, l]) => [[h.p(h.text(v)), h.p(h.text(l))]])),
  ];
}
