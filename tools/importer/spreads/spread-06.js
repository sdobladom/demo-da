/* eslint-disable */
// Spread 6 — Recruiters (pages 13-14): intro heading, 30 company logos (6 x 5 grid, row by row),
// caption. Most logos are exported as many tiny glyph images positioned absolutely, which cannot
// be reused as one image: those become text logos (company name); single-image logos keep their image.
const LOGOS = [
  ['_idContainer1238', 'J.P. Morgan'], ['_idContainer1199', 'Morgan Stanley'], ['_idContainer1232', 'Citi'],
  ['_idContainer1354', 'Samsung'], ['_idContainer1372', 'Warner Music Group'], ['_idContainer1413', 'Publicis Groupe'],
  ['_idContainer1245', 'Bank of America'], ['_idContainer1237', 'CBRE'], ['_idContainer1250', 'Arup'],
  ['_idContainer1335', 'Eversheds Sutherland'], ['_idContainer1343', "L'Oréal Paris"], ['_idContainer1414', 'P&G'],
  ['_idContainer1226', 'McKinsey & Company'], ['_idContainer1200', 'BCG'], ['_idContainer1198', 'LVMH'],
  ['_idContainer1417', 'Signify'], ['_idContainer1436', 'Radisson Hotels'], ['_idContainer1443', 'Sandoz'],
  ['_idContainer1261', 'Deloitte'], ['_idContainer1287', 'World Economic Forum'], ['_idContainer1302', 'ICRC'],
  ['_idContainer1342', 'Roche'], ['_idContainer1444', 'Heidrick & Struggles'], ['_idContainer1486', 'UNFPA'],
  ['_idContainer1309', 'Google'], ['_idContainer1315', 'Salesforce'], ['_idContainer1209', 'Amazon'],
  ['_idContainer1458', 'Bain & Company'], ['_idContainer1487', 'The Walt Disney Company'], ['_idContainer1488', 'Andersen Legal'],
];

export function logoRows(h, logos) {
  return logos.map(([id, name]) => {
    const srcs = [...new Set(h.imgSrcs(id))];
    return srcs.length === 1 ? [h.img(srcs[0], name)] : [name];
  });
}

export default function spread06(h) {
  return [
    h.h(2, h.text('_idContainer1193')),
    h.block('cards-logo-grid', logoRows(h, LOGOS)),
    h.p(h.em(h.text('_idContainer1344'))),
  ];
}
