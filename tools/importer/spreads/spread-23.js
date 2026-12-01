/* eslint-disable */
// Spread 23 — Talent & Careers Services, pre-internship programmes (pages 47-48):
// H2 + H3 + intro | carousel of 5 programmes [media | h3, text, stats].
// Each slide is a state of the MSO; ids are listed per slide because the stat
// values and labels are separate containers paired by position.
const SLIDES = [
  { // Young Corporate Program — video slide
    text: '_idContainer3985', video: '_idContainer3986', play: '_idContainer4015',
    stats: [['_idContainer4018', '_idContainer4019'], ['_idContainer4017', '_idContainer4016']],
    logo: 'logo-ycp-white', // _idContainer4011 (glyph composite, rendered to an icon)
  },
  { // Micro-Internship Program — partner logos as media
    text: '_idContainer4050',
    logos: [['_idContainer4057', 'Asisa'], ['_idContainer4058', 'Beyond Campus'], ['_idContainer4059', 'Caldos Cooldo'],
      ['_idContainer4060', 'Deepfarm'], ['_idContainer4061', 'Eniax'], ['_idContainer4062', 'Fundación Puentes Globales'],
      ['_idContainer4063', 'Partner company'], ['_idContainer4064', 'Project Worldwide'], ['_idContainer4065', 'Quevana'],
      ['_idContainer4066', 'U4Impact']],
    stats: [['_idContainer4052', '_idContainer4053'], ['_idContainer4054', '_idContainer4055']],
    logo: 'logo-mip-white', // _idContainer4047
  },
  { // IE Shadowing
    text: '_idContainer4070', image: ['_idContainer4072', 'IE University staff member mentoring a student'],
    stats: [['_idContainer4077', '_idContainer4078'], ['_idContainer4074', '_idContainer4075']],
  },
  { // IE Projects
    text: '_idContainer4082', image: ['_idContainer4096', 'IE University students working on a project'],
    stats: [['_idContainer4100', '_idContainer4101'], ['_idContainer4097', '_idContainer4098']],
    logo: 'logo-ie-projects-white', // _idContainer4095
  },
  { // Young Volunteer Experience
    text: '_idContainer4105', image: ['_idContainer4106', 'IE University students volunteering'],
    stats: [['_idContainer4141', '_idContainer4143'], ['_idContainer4142', '_idContainer4144'], ['_idContainer4146', '_idContainer4147']],
    logo: 'logo-yve-white', // _idContainer4140
  },
];

const youtubeWatch = (u) => {
  const m = (u || '').match(/youtube\.com\/embed\/([\w-]+)/);
  return m ? `https://www.youtube.com/watch?v=${m[1]}` : u;
};

export default function spread23(h) {
  const [intro, ...introBody] = h.paras('_idContainer3958');

  const rows = SLIDES.map((s) => {
    // title, description; drop the "n of 5" counter
    const [title, ...desc] = h.paras(s.text).filter((t) => !/^\d+ of \d+$/.test(t));
    let media;
    if (s.video) {
      const v = h.video(s.video);
      const full = youtubeWatch(h.actionUrls(s.play).find((u) => /youtube/.test(u)));
      media = [h.img(v.poster, `${title} video`), h.p(h.a(v.src, v.src)), full ? h.p(h.a(full, full)) : null];
    } else if (s.logos) {
      media = s.logos.map(([id, alt]) => h.imgFrom(id, alt));
    } else {
      media = h.imgFrom(s.image[0], s.image[1]);
    }
    const stats = s.stats.map(([v, l]) => h.p(h.strong(h.text(v)), ' ', h.text(l)));
    // programme logo (bottom right of the slide in the source)
    return [media, [h.h(3, title), ...desc.map((t) => h.p(t)), ...stats, s.logo ? h.p(`:${s.logo}:`) : null]];
  });

  return [
    h.h(2, h.text('_idContainer3959')),
    h.h(3, intro),
    ...introBody.map((t) => h.p(t)),
    h.block('carousel-media', rows),
  ];
}
