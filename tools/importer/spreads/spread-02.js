/* eslint-disable */
// Spread 2 — Talent & Careers intro (pages 5-6): heading, lead text, 95% stat, footnote | video.
const ytWatch = (u) => {
  const m = u && u.match(/youtube\.com\/embed\/([\w-]+)/);
  return m ? `https://www.youtube.com/watch?v=${m[1]}` : u;
};

export default function spread02(h) {
  const v = h.video('_idContainer092');
  const yt = h.actionUrls('_idContainer097').find((u) => /youtube/.test(u));
  const nodes = [
    h.h(2, h.text('_idContainer090')),
    ...h.paras('_idContainer087').map((t) => h.p(t)),
    h.block('cards-stats', [
      [[h.p(h.text('_idContainer088')), h.p(h.text('_idContainer089'))]],
    ]),
    h.p(h.em(h.text('_idContainer091'))),
  ];
  if (v) {
    const cell = [];
    if (v.poster) cell.push(h.p(h.img(v.poster, 'IE University Talent & Careers video')));
    cell.push(h.p(h.a(v.src, v.src)));
    if (yt) cell.push(h.p(h.a(ytWatch(yt), ytWatch(yt))));
    nodes.push(h.block('video-poster', [[cell]]));
  }
  return nodes;
}
