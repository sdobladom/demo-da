import { createOptimizedPicture } from '../../scripts/aem.js';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, true, [{ width: '750' }]));
  });
}

/**
 * Hero cover: serif title top-left, circular photo centred, big subtitle bottom-left.
 * Rows may come in any order; the cell holding only a picture becomes the media.
 * Text up to and including the first heading becomes the title, the rest the subtitle.
 * @param {Element} block
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'hero-cover-media';
  const title = document.createElement('div');
  title.className = 'hero-cover-title';
  const subtitle = document.createElement('div');
  subtitle.className = 'hero-cover-subtitle';

  const nodes = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const pic = cell.querySelector('picture');
      const textless = !cell.textContent.trim();
      if (pic && textless && !media.children.length) {
        media.append(...cell.childNodes);
      } else {
        nodes.push(...cell.childNodes);
      }
    });
  });

  const elements = nodes.filter((n) => n.nodeType === Node.ELEMENT_NODE);
  const headingIndex = elements.findIndex((el) => /^H[1-6]$/.test(el.tagName));
  elements.forEach((el, i) => {
    if (headingIndex === -1 || i <= headingIndex) title.append(el);
    else subtitle.append(el);
  });

  block.replaceChildren();
  if (title.children.length) block.append(title);
  if (media.children.length) block.append(media);
  else block.classList.add('hero-cover-no-media');
  if (subtitle.children.length) block.append(subtitle);
  optimizeImages(block);
}
