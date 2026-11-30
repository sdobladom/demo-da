import { createOptimizedPicture } from '../../scripts/aem.js';

const C = 'carousel-quote';
let instance = 0;

function updateActiveSlide(block, slideIndex) {
  const slides = block.querySelectorAll(`.${C}-slide`);
  block.dataset.activeSlide = slideIndex;
  slides.forEach((slide, idx) => {
    const active = idx === slideIndex;
    slide.setAttribute('aria-hidden', !active);
    slide.querySelectorAll('a').forEach((a) => {
      if (active) a.removeAttribute('tabindex');
      else a.setAttribute('tabindex', '-1');
    });
  });
  const counter = block.querySelector(`.${C}-counter`);
  if (counter) counter.textContent = `${slideIndex + 1} of ${slides.length}`;
}

function showSlide(block, slideIndex) {
  const slides = block.querySelectorAll(`.${C}-slide`);
  let idx = slideIndex;
  if (idx < 0) idx = slides.length - 1;
  if (idx >= slides.length) idx = 0;
  block.querySelector(`.${C}-slides`).scrollTo({ top: 0, left: slides[idx].offsetLeft, behavior: 'smooth' });
  updateActiveSlide(block, idx);
}

/**
 * Splits the text cell into quotation and attribution. The first paragraph(s)
 * up to the first bold-only paragraph (the name) are the quotation; the bold
 * paragraph and anything after are the attribution (name, degree, role).
 */
function decorateText(cell) {
  const quote = document.createElement('blockquote');
  quote.className = `${C}-quotation`;
  const cite = document.createElement('div');
  cite.className = `${C}-attribution`;
  const parts = [...cell.children];
  let nameIdx = parts.findIndex((el) => {
    const strong = el.querySelector('strong, b');
    return strong && strong.textContent.trim() === el.textContent.trim();
  });
  if (nameIdx === -1) nameIdx = parts.length > 1 ? parts.length - 1 : parts.length;
  parts.forEach((el, idx) => {
    if (el.tagName === 'BLOCKQUOTE') quote.append(...el.childNodes);
    else if (idx < nameIdx) quote.append(el);
    else {
      if (idx === nameIdx) el.classList.add(`${C}-name`);
      cite.append(el);
    }
  });
  cell.replaceChildren();
  if (quote.textContent.trim()) cell.append(quote);
  if (cite.textContent.trim()) cell.append(cite);
}

/**
 * Carousel quote: rows of [portrait | quotation, name, degree, role]. One
 * testimonial per slide with prev/next buttons and an "n of N" counter.
 * @param {Element} block
 */
export default function decorate(block) {
  instance += 1;
  const id = `${C}-${instance}`;
  const rows = [...block.children].filter((r) => r.textContent.trim() || r.querySelector('picture'));
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'Carousel');

  const container = document.createElement('div');
  container.className = `${C}-slides-container`;
  const slides = document.createElement('ul');
  slides.className = `${C}-slides`;

  rows.forEach((row, idx) => {
    const slide = document.createElement('li');
    slide.className = `${C}-slide`;
    slide.id = `${id}-slide-${idx}`;
    slide.dataset.slideIndex = idx;
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    [...row.children].forEach((cell) => {
      if (cell.querySelector('picture') && !cell.textContent.trim()) {
        cell.className = `${C}-slide-image`;
        slide.append(cell);
      } else if (cell.textContent.trim()) {
        cell.className = `${C}-slide-content`;
        decorateText(cell);
        slide.append(cell);
      }
    });
    slides.append(slide);
  });

  container.append(slides);
  block.replaceChildren(container);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '600' }]));
  });

  if (rows.length < 2) {
    block.classList.add(`${C}-single`);
    return;
  }

  const controls = document.createElement('div');
  controls.className = `${C}-controls`;
  controls.innerHTML = `<button type="button" class="slide-prev" aria-label="Previous testimonial"></button>
    <span class="${C}-counter" aria-live="polite"></span>
    <button type="button" class="slide-next" aria-label="Next testimonial"></button>`;
  block.append(controls);
  controls.querySelector('.slide-prev').addEventListener('click', () => showSlide(block, parseInt(block.dataset.activeSlide, 10) - 1));
  controls.querySelector('.slide-next').addEventListener('click', () => showSlide(block, parseInt(block.dataset.activeSlide, 10) + 1));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      updateActiveSlide(block, parseInt(entry.target.dataset.slideIndex, 10));
    });
  }, { root: slides, threshold: 0.5 });
  slides.querySelectorAll(`.${C}-slide`).forEach((s) => observer.observe(s));
  updateActiveSlide(block, 0);
}
