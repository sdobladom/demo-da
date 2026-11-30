import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Expose the logo's aspect ratio so CSS can size every logo to a similar visual area.
 * @param {HTMLImageElement} img
 */
function setRatio(img) {
  const apply = () => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const li = img.closest('li');
    if (li) li.style.setProperty('--logo-ratio', (img.naturalWidth / img.naturalHeight).toFixed(3));
  };
  if (img.complete) apply();
  else img.addEventListener('load', apply, { once: true });
}

/**
 * Cards logo grid: each row holds a logo image (alt = company name), optionally
 * wrapped in a link, or just the company name (rendered as a text wordmark).
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const pic = row.querySelector('picture');
    const text = row.textContent.trim().replace(/\s+/g, ' ');
    if (!pic && !text) return;
    const li = document.createElement('li');
    li.className = 'cards-logo-grid-item';
    if (pic) {
      const link = pic.closest('a');
      const logo = document.createElement('div');
      logo.className = 'cards-logo-grid-logo';
      logo.append(link || pic);
      li.append(logo);
      const img = pic.querySelector('img');
      if (img && !img.alt && text) img.alt = text;
      if (img) li.title = img.alt || '';
    } else {
      // no image: keep the company name as a text logo
      li.classList.add('cards-logo-grid-text');
      // single short words read as a bold wordmark, longer names as a spaced capitals lockup
      const isWordmark = !text.includes(' ') && text.length <= 10;
      li.classList.add(isWordmark ? 'cards-logo-grid-wordmark' : 'cards-logo-grid-lockup');
      li.style.setProperty('--name-length', text.length);
      const link = row.querySelector('a');
      const name = document.createElement('span');
      name.className = 'cards-logo-grid-name';
      name.textContent = text;
      if (link) {
        link.removeAttribute('class');
        link.replaceChildren(name);
        li.append(link);
      } else {
        li.append(name);
      }
    }
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '300' }]));
  });
  ul.querySelectorAll('img').forEach(setRatio);
  block.replaceChildren(ul);
}
