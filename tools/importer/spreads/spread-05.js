/* eslint-disable */
// Spread 5 — Key Employability Facts: nationalities (pages 11-12): heading, photo, two
// "Nationalities of some of the students that chose to stay in ..." lists | 45% / 50% / 44% stats.
export default function spread05(h) {
  const list = (id) => {
    const [title, ...items] = h.paras(id);
    return [h.h(3, title), h.ul(items)];
  };
  const photo = h.imgFrom('_idContainer1161', 'IE University students talking in a corridor');
  return [
    h.h(2, h.text('_idContainer1163')),
    photo && h.p(photo),
    // both nationality lists sit side by side in one bordered panel (columns-media boxed)
    h.block('columns-media', [[list('_idContainer1167'), list('_idContainer1171')]], ['boxed']),
    h.block('cards-stats', [
      [[h.p(h.text('_idContainer1174')), h.p(h.text('_idContainer1176'))]],
      [[h.p(h.text('_idContainer1191')), h.p(h.text('_idContainer1192'))]],
      [[h.p(h.text('_idContainer1177')), h.p(h.text('_idContainer1179'))]],
    ]),
    h.p(h.em(h.text('_idContainer1181'))),
  ];
}
