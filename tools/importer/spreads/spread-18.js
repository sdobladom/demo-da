/* eslint-disable */
// Spread 18 — Sustainability Corner, initiatives (pages 37-38):
// H2 | video (poster + teaser + YouTube) + caption | stacked accordion of 5 initiatives.

/**
 * Multi-state object (InDesign MSO) → accordion items. Each state shows one item open:
 * its title is the title paragraph NOT inside a goToState button, its body is the
 * remaining non-button paragraphs and its links are goToDestination buttons.
 */
function msoItems(h, msoId) {
  const mso = h.byId(msoId);
  if (!mso) return [];
  const inButton = (n) => !!n.closest('._idGenButton');
  return [...mso.children].map((state) => {
    // the title style is the paragraph style used by the (closed) item buttons
    const titleCls = new Set(h.$$('._idGenButton p', state).map((p) => p.classList[0]));
    const own = h.$$('p', state).filter((p) => !inButton(p) && h.ws(p.textContent));
    const titleP = own.find((p) => titleCls.has(p.classList[0])) || own[0];
    const title = titleP ? h.ws(titleP.textContent) : '';
    const body = own.filter((p) => p !== titleP).map((p) => h.ws(p.textContent)).filter((t) => t.length > 2);
    const links = h.$$('._idGenButton', state)
      .filter((b) => /goToDestination\('https?:/.test(b.getAttribute('data-releaseactions') || b.getAttribute('data-clickactions') || ''))
      .map((b) => {
        const act = b.getAttribute('data-releaseactions') || b.getAttribute('data-clickactions');
        const href = act.match(/goToDestination\('([^']+)'/)[1];
        const label = h.ws((b.querySelector('[class*="Appearance-Normal"]') || b).textContent);
        return { href, label };
      });
    return { title, body, links };
  }).filter((i) => i.title);
}

const youtubeWatch = (u) => {
  const m = (u || '').match(/youtube\.com\/embed\/([\w-]+)/);
  return m ? `https://www.youtube.com/watch?v=${m[1]}` : u;
};

export default function spread18(h) {
  const v = h.video('_idContainer3342');
  const full = youtubeWatch(h.actionUrls('_idContainer3342').concat(h.actionUrls(h.byId('_idContainer3342').nextElementSibling || '_idContainer3346'))
    .find((u) => /youtube/.test(u)));
  const items = msoItems(h, '_idContainer3508');

  return [
    h.h(2, h.text('_idContainer3348')),
    h.block('video-poster', [[[
      h.img(v.poster, 'Sustainability initiatives at IE University video'),
      h.p(h.a(v.src, v.src)),
      full ? h.p(h.a(full, full)) : null,
    ]]]),
    h.p(h.strong('Sustainability initiatives'), ' on campus that make IE a hub for sustainable growth and learning.'),
    h.block('accordion-stacked', items.map((i) => [
      i.title,
      [...i.body.map((t) => h.p(t)), ...i.links.map((l) => h.p(h.a(l.href, l.label)))],
    ])),
  ];
}
