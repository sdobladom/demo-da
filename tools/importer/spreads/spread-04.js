/* eslint-disable */
// Spread 4 — Key Employability Facts: employment by region (pages 9-10): heading, subheading,
// world map, "Some destinations include..." country list, caption. Map pins are glyph buttons
// (dropped). The "See full list" popup (https://ieu-brochures.ie.edu/2438332/, added to the snapshot
// by the capture as [data-cr-popup="2438332"]) becomes an accordion-plus item with every country.
export default function spread04(h) {
  const [title, sub] = h.paras('_idContainer1009');
  const countries = ['_idContainer1070', '_idContainer1082', '_idContainer1083'].flatMap((id) => h.paras(id));
  const pop = h.document.querySelector('[data-cr-popup="2438332"]');
  const full = pop ? h.paras(pop).filter((t) => !/^Some destinations/i.test(t)) : [];
  return [
    h.h(2, title),
    h.h(3, sub),
    // map with its location pins (pins are glyph buttons on both pages of the spread): rendered
    // once from the flipbook into the site icon graphic-employment-map
    h.p(':graphic-employment-map:'),
    // "Some destinations include..." + country list sit in a bordered panel (columns-media boxed)
    h.block('columns-media', [[[h.h(4, h.text('_idContainer1069')), h.ul(countries)]]], ['boxed']),
    full.length > countries.length && h.block('accordion-plus', [[h.p('See full list'), h.ul(full)]]),
    h.p(h.text('_idContainer1085')),
  ];
}
