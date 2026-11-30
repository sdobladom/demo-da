/* eslint-disable */
// Spread 1 — Table of contents (pages 2-3): heading + photo | chapter links (in-page anchors).
// Chapter order and targets follow the visual list (top to bottom); targets are the slug of the
// first heading of the target spread (page P lives in spread floor((P - 1) / 2)).
const CHAPTERS = [
  ['_idContainer084', '#talent-careers'], // Intro -> page 6 (spread 2)
  ['_idContainer077', '#class-of-2024'], // page 8 (spread 3)
  ['_idContainer063', '#key-employability-facts'], // page 9 (spread 4)
  ['_idContainer021', '#entrepreneurship-at-ie'], // page 21 (spread 10)
  ['_idContainer056', '#ie-university-rankings'], // page 23 (spread 11)
  ['_idContainer070', '#partner-companies'], // page 25 (spread 12)
  ['_idContainer049', '#learn-what-our-2024-graduates-say-about-us'], // page 29 (spread 14)
  ['_idContainer035', '#sustainability-corner'], // page 35 (spread 17)
  ['_idContainer014', '#our-entrepreneurs'], // page 39 (spread 19)
  ['_idContainer042', '#further-education-outlook'], // page 42 (spread 20)
  ['_idContainer028', '#talent-careers-services-for-undergrads'], // page 46 (spread 22)
];

export default function spread01(h) {
  // _idContainer006 also holds the spread's solid blue background layer (5.webp): take the photo.
  const photo = h.imgSrcs('_idContainer006').find((u) => /170A9012/.test(u)) || h.imgSrc('_idContainer006');
  const links = CHAPTERS.map(([id, href]) => h.a(href, h.text(h.normal(id))));
  return [
    h.block('columns-media', [
      [
        [h.h(2, h.text('_idContainer004')), photo && h.img(photo, 'IE University students in class')],
        h.ul(links),
      ],
    ]),
  ];
}
