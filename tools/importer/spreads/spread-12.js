/* eslint-disable */
import { boldParas } from './spread-13.js';
// Spread 12 — Partner Companies (pages 25-26): heading, lead paragraph, photo carousel
// (12 states of a multi-state object) | Career Forum video with caption.

// In the carousel captions the company name uses the bold character style CharOverride-48.
const BOLD = 'CharOverride-48';

function richPara(h, pEl) {
  const segs = [];
  h.$$('span[id^="_idTextSpan"]', pEl).forEach((span) => {
    const bold = span.classList.contains(BOLD);
    const t = span.textContent.replace(/\s+/g, ' ');
    const last = segs[segs.length - 1];
    if (last && last.bold === bold) last.text += t;
    else segs.push({ bold, text: t });
  });
  const out = h.el('p');
  segs.forEach(({ bold, text }, i) => {
    let t = text;
    if (i === 0) t = t.trimStart();
    if (i === segs.length - 1) t = t.trimEnd();
    if (!bold) { out.append(t); return; }
    const lead = t.match(/^\s*/)[0];
    const trail = t.match(/\s*$/)[0];
    if (lead) out.append(' ');
    out.append(h.strong(t.trim()));
    if (trail) out.append(' ');
  });
  return out;
}

export default function spread12(h) {
  const states = h.$$('[data-idgenobjectstate]', h.byId('_idContainer2575'));
  const slides = states.map((state) => {
    const caption = h.$$('p', state).map((p) => richPara(h, p)).filter((p) => p.textContent.trim());
    const alt = caption.length ? h.ws(caption[0].textContent) : '';
    return [h.imgFrom(state, alt), caption];
  });

  const v = h.video('_idContainer2591');
  return [
    h.h(2, h.text('_idContainer2538')),
    ...h.paras('_idContainer2576').map((t) => h.p(h.strong(t))),
    h.block('carousel-media', slides),
    h.block('video-poster', [[[
      h.img(v.poster, 'Top employers meet top talent at IE University’s Career Forum'),
      h.p(h.a(v.src, v.src)),
      h.p(h.a('https://ieu-brochures.ie.edu/2429964.mp4', 'https://ieu-brochures.ie.edu/2429964.mp4')),
      ...boldParas(h, '_idContainer2606'), // "IE University’s Career Forum." is bold in the source
    ]]]),
  ];
}
