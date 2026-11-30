/* eslint-disable */
// Spread 7 — Employment by Sector (pages 15-16): heading, 8-bar chart (value + sector), footnotes.
// Bar shapes are images (dropped; the block draws bars from the % values).
// InDesign wraps lines as separate absolutely positioned spans; a line break between two words
// leaves no space in textContent ("Employmentby"). Insert one when the span's top changes.
export function spacedParas(h, ref) {
  const e = h.byId(ref);
  if (!e) return [];
  return h.$$('p', e).map((p) => {
    const spans = h.$$('span[id^="_idTextSpan"]', p);
    if (!spans.length) return h.ws(p.textContent);
    let out = '';
    let prevTop = null;
    spans.forEach((sp) => {
      const t = sp.textContent;
      const m = (sp.getAttribute('style') || '').match(/top:\s*([-\d.]+)px/);
      const top = m ? m[1] : prevTop;
      if (out && prevTop !== null && top !== prevTop && !/\s$/.test(out) && !/^\s/.test(t) && !/-$/.test(out)) out += ' ';
      out += t;
      prevTop = top;
    });
    return h.ws(out);
  }).filter(Boolean);
}

export default function spread07(h) {
  const bar = (value, label) => [[h.p(value), h.p(label)]];
  // grouped containers hold both the sector label and the % value
  const grouped = (id) => {
    const ps = h.paras(id);
    const value = ps.find((t) => /^\d+%$/.test(t)) || '';
    return bar(value, ps.filter((t) => t !== value).join(' '));
  };
  return [
    h.h(2, spacedParas(h, '_idContainer1489').join(' ')),
    h.block('cards-bar-chart', [
      bar(h.text('_idContainer1499'), h.text('_idContainer1496')),
      bar(h.text('_idContainer1500'), h.text('_idContainer1497')),
      bar(h.text('_idContainer1501'), h.text('_idContainer1498')),
      grouped('_idContainer1511'),
      grouped('_idContainer1506'),
      grouped('_idContainer1525'),
      bar(h.text('_idContainer1527'), h.text('_idContainer1520')),
      bar(h.text('_idContainer1526'), h.text('_idContainer1519')),
    ]),
    ...h.paras('_idContainer1514').map((t) => h.p(h.em(t))),
    ...h.paras('_idContainer1538').map((t) => h.p(h.em(t))),
  ];
}
