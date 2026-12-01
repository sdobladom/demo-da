import { createOptimizedPicture } from '../../scripts/aem.js';
import {
  attachTeaser, classifyVideoLinks, createEmbed, isVideoLink,
} from '../../scripts/video-embed.js';

const C = 'carousel-media';
const STAT_RE = /^[+\-~<>]?\s?[\d.,]+\s?[%+KkMm]?$/;
let instance = 0;

function updateActiveSlide(block, slideIndex) {
  block.dataset.activeSlide = slideIndex;
  block.querySelectorAll(`.${C}-slide`).forEach((slide, idx) => {
    const active = idx === slideIndex;
    slide.setAttribute('aria-hidden', !active);
    slide.querySelectorAll('a, button').forEach((el) => {
      if (active) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', '-1');
    });
    if (!active) slide.querySelectorAll('video:not(.teaser-loop)').forEach((v) => v.pause());
  });
  const counter = block.querySelector(`.${C}-counter`);
  if (counter) counter.textContent = `${slideIndex + 1} of ${block.querySelectorAll(`.${C}-slide`).length}`;
}

function showSlide(block, slideIndex) {
  const slides = block.querySelectorAll(`.${C}-slide`);
  let idx = slideIndex;
  if (idx < 0) idx = slides.length - 1;
  if (idx >= slides.length) idx = 0;
  block.querySelector(`.${C}-slides`).scrollTo({ top: 0, left: slides[idx].offsetLeft, behavior: 'smooth' });
  updateActiveSlide(block, idx);
}

/** Turns a media cell holding poster + video link(s) into a playable video. */
function decorateVideoMedia(cell) {
  const links = [...cell.querySelectorAll('a')].filter(isVideoLink);
  if (!links.length) return;
  const { teaser, full } = classifyVideoLinks(links);
  links.forEach((a) => {
    const p = a.parentElement;
    a.remove();
    if (p && p !== cell && !p.textContent.trim() && !p.querySelector('picture')) p.remove();
  });
  cell.classList.add(`${C}-slide-video`);
  const img = cell.querySelector('picture img');
  const teaserCtl = teaser ? attachTeaser(cell, teaser, img?.currentSrc || img?.src) : null;
  const playHref = full || teaser;
  if (!playHref) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `${C}-play`;
  button.setAttribute('aria-label', 'Play video');
  button.addEventListener('click', () => {
    teaserCtl?.stop();
    const embed = createEmbed(playHref, { autoplay: true });
    embed.classList.add(`${C}-embed`);
    cell.replaceChildren(embed);
  });
  cell.append(button);
}

function createSlide(row, idx, id) {
  const slide = document.createElement('li');
  slide.className = `${C}-slide`;
  slide.dataset.slideIndex = idx;
  slide.id = `${id}-slide-${idx}`;
  slide.setAttribute('role', 'group');
  slide.setAttribute('aria-roledescription', 'slide');

  [...row.children].forEach((cell) => {
    // a video cell holds video link(s) and at most a poster image: no other text
    const videoLinks = [...cell.querySelectorAll('a')].filter(isVideoLink);
    const nonLinkText = videoLinks.reduce((t, a) => t.replace(a.textContent, ''), cell.textContent).trim();
    const hasMedia = videoLinks.length > 0 && !nonLinkText && !cell.querySelector('h1, h2, h3, h4, h5, h6');
    const mediaOnly = cell.querySelector('picture') && !cell.textContent.trim();
    if (!cell.textContent.trim() && !cell.querySelector('picture, a')) return;
    if (mediaOnly || hasMedia) {
      cell.className = `${C}-slide-media`;
      if (hasMedia) decorateVideoMedia(cell);
      // several images and no text: a logo wall
      if (mediaOnly && cell.querySelectorAll('picture').length > 1) cell.classList.add(`${C}-slide-media-logos`);
    } else {
      cell.className = `${C}-slide-content`;
      // trailing logo-only paragraphs
      cell.querySelectorAll(':scope > p').forEach((p) => {
        if (p.querySelector('picture') && !p.textContent.trim()) p.classList.add(`${C}-slide-logos`);
      });
      // "**value** label" paragraphs are stats
      let first = true;
      cell.querySelectorAll(':scope > p').forEach((p) => {
        const strong = p.firstElementChild;
        const lead = p.firstChild === strong || !p.firstChild?.textContent.trim();
        if (strong?.tagName === 'STRONG' && lead && STAT_RE.test(strong.textContent.trim())) {
          p.classList.add(`${C}-stat`);
          strong.classList.add(`${C}-stat-value`);
          if (first) p.classList.add(`${C}-stat-first`);
          first = false;
        }
      });
      // plain text with no heading or stats: a caption under the media
      if (!cell.querySelector(`h1, h2, h3, h4, h5, h6, .${C}-stat`)) cell.classList.add(`${C}-slide-caption`);
    }
    slide.append(cell);
  });

  const heading = slide.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading && heading.id) slide.setAttribute('aria-labelledby', heading.id);
  return slide;
}

/**
 * Carousel media: rows of [image (or poster image + video link) | content
 * (h3, text/caption, stats, logo)]. Scroll-snap slides with prev/next arrows
 * and an "n of N" counter (content look only).
 * @param {Element} block
 */
export default function decorate(block) {
  instance += 1;
  const id = `${C}-${instance}`;
  block.id = block.id || id;
  const rows = [...block.children].filter((r) => r.textContent.trim() || r.querySelector('picture'));
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'Carousel');

  const container = document.createElement('div');
  container.className = `${C}-slides-container`;
  const slides = document.createElement('ul');
  slides.className = `${C}-slides`;
  rows.forEach((row, idx) => slides.append(createSlide(row, idx, id)));
  container.append(slides);
  block.replaceChildren(container);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '1200' }]));
  });

  // only captions (no headings/stats): photo gallery look
  const contents = [...block.querySelectorAll(`.${C}-slide-content`)];
  if (contents.length && contents.every((c) => c.classList.contains(`${C}-slide-caption`))) {
    block.classList.add(`${C}-captioned`);
  }

  if (rows.length < 2) {
    block.classList.add(`${C}-single`);
    return;
  }

  // controls row: prev, "n of N" counter, next (no slide dots in either look)
  const nav = document.createElement('div');
  nav.className = `${C}-controls`;
  nav.innerHTML = `<button type="button" class="slide-prev" aria-label="Previous slide"></button>
    <span class="${C}-counter" aria-live="polite"></span>
    <button type="button" class="slide-next" aria-label="Next slide"></button>`;
  block.append(nav);

  nav.querySelector('.slide-prev').addEventListener('click', () => showSlide(block, parseInt(block.dataset.activeSlide, 10) - 1));
  nav.querySelector('.slide-next').addEventListener('click', () => showSlide(block, parseInt(block.dataset.activeSlide, 10) + 1));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      updateActiveSlide(block, parseInt(entry.target.dataset.slideIndex, 10));
    });
  }, { root: slides, threshold: 0.5 });
  slides.querySelectorAll(`.${C}-slide`).forEach((s) => observer.observe(s));
  updateActiveSlide(block, 0);
}
