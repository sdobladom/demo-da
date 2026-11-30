/* eslint-disable */
// Spread 20 — Further Education Outlook (pages 41-42): H2 + H3 | pill tabs with master
// programmes per field | H3 + list of schools (name + country) | photo.

// Tab pill labels in visual order (Normal-state buttons); panels are the MSO states in the same order.
const TAB_LABELS = ['_idContainer3706', '_idContainer3710', '_idContainer3714', '_idContainer3718',
  '_idContainer3722', '_idContainer3726', '_idContainer3730'];

/** Groups the top-level spans of a paragraph into runs of the same character style. */
function runs(h, p) {
  const out = [];
  [...p.children].filter((s) => s.tagName === 'SPAN').forEach((s) => {
    const cls = s.className;
    const t = s.textContent;
    if (out.length && out[out.length - 1].cls === cls) out[out.length - 1].text += t;
    else out.push({ cls, text: t });
  });
  return out.map((r) => ({ ...r, text: h.ws(r.text) })).filter((r) => r.text);
}

export default function spread20(h) {
  const [title, subtitle] = h.paras('_idContainer3702');
  const states = [...(h.byId('_idContainer3787')?.children || [])];
  const tabs = TAB_LABELS.map((id, i) => {
    const ps = states[i] ? h.paras(states[i]) : [];
    const [panelTitle, ...items] = ps;
    return [h.text(id), [h.h(4, panelTitle), h.ul(items)]];
  });

  const schools = ['_idContainer3793', '_idContainer3794', '_idContainer3795']
    .flatMap((id) => h.$$('p', h.byId(id)))
    .map((p) => {
      const [name, ...rest] = runs(h, p);
      if (!name) return null;
      const country = rest.map((r) => r.text).join(' ');
      return [h.strong(name.text), country ? [h.br(), country] : null];
    })
    .filter(Boolean);

  return [
    h.h(2, title),
    h.h(3, subtitle),
    h.block('tabs-pills', tabs),
    h.h(3, h.text('_idContainer3792')),
    h.ul(schools),
    h.p(h.imgFrom('_idContainer3805', 'IE University graduates on campus')),
  ];
}
