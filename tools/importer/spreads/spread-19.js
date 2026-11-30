/* eslint-disable */
// Spread 19 — Our Entrepreneurs (pages 39-40): H2 | quote carousel (6 founders) |
// wide photo | stacked accordion of 4 entrepreneurship programmes.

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

/** Quote MSO → carousel-quote rows [portrait | quote, **name**, degree, role]. */
function quoteSlides(h, msoId) {
  const mso = h.byId(msoId);
  if (!mso) return [];
  return [...mso.children].map((state) => {
    const quoteP = h.$('p[class^="Quote_"]', state);
    const people = h.$$('p[class^="Body_Gotham"]:not([class^="Body_Gotham_Azul"])', state).map((p) => h.ws(p.textContent)).filter(Boolean);
    const src = h.imgSrc(state);
    if (!quoteP) return null;
    const [name, ...rest] = people;
    return [
      src ? h.img(src, name ? `Portrait of ${name}` : '') : '',
      [h.p(h.ws(quoteP.textContent)), name ? h.p(h.strong(name)) : null, ...rest.map((t) => h.p(t))],
    ];
  }).filter(Boolean);
}

export default function spread19(h) {
  const items = msoItems(h, '_idContainer3701');
  return [
    h.h(2, h.text('_idContainer3575')),
    h.block('carousel-quote', quoteSlides(h, '_idContainer3574')),
    h.p(h.imgFrom('_idContainer3586', 'IE University students working together')),
    h.block('accordion-stacked', items.map((i) => [
      i.title,
      [...i.body.map((t) => h.p(t)), ...i.links.map((l) => h.p(h.a(l.href, l.label)))],
    ])),
  ];
}
