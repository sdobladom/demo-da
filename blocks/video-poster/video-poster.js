import { createOptimizedPicture } from '../../scripts/aem.js';
import {
  attachTeaser, classifyVideoLinks, createEmbed, getVideoSource, isVideoLink,
} from '../../scripts/video-embed.js';

const LABELS = { youtube: 'YouTube video', vimeo: 'Vimeo video', file: 'video' };

/**
 * Video poster: poster image + mp4 teaser link (autoplay, muted, loop) and an
 * optional full video link (YouTube/Vimeo/mp4) opened by the play button.
 * Any remaining text is kept as a caption.
 * @param {Element} block
 */
export default function decorate(block) {
  const picture = block.querySelector('picture');
  const links = [...block.querySelectorAll('a')];
  const { teaser, full } = classifyVideoLinks(links);

  // remove video links (and their now-empty paragraphs) so the rest is caption
  links.filter(isVideoLink).forEach((a) => {
    const parent = a.parentElement;
    a.remove();
    if (parent && parent !== block && !parent.textContent.trim() && !parent.querySelector('picture')) parent.remove();
  });
  if (picture) {
    const parent = picture.parentElement;
    picture.remove();
    if (parent && parent.tagName === 'P' && !parent.textContent.trim() && !parent.children.length) parent.remove();
  }

  const captionNodes = [];
  [...block.children].forEach((row) => [...row.children].forEach((cell) => {
    if (cell.textContent.trim()) captionNodes.push(...cell.childNodes);
  }));

  block.replaceChildren();
  block.dataset.embedLoaded = 'false';

  const media = document.createElement('div');
  media.className = 'video-poster-media';
  block.append(media);

  let posterSrc;
  if (picture) {
    const img = picture.querySelector('img');
    posterSrc = img?.currentSrc || img?.src;
    const url = img ? new URL(img.src, window.location.href) : null;
    const usePicture = url && url.origin === window.location.origin && !/\.svg$/i.test(url.pathname)
      ? createOptimizedPicture(img.src, img.alt, false, [{ width: '1200' }])
      : picture;
    usePicture.classList.add('video-poster-image');
    media.append(usePicture);
  } else {
    block.classList.add('video-poster-no-poster');
  }

  const playHref = full || teaser;
  const teaserCtl = teaser ? attachTeaser(media, teaser, posterSrc) : null;

  if (playHref) {
    const label = `Play ${LABELS[getVideoSource(playHref)] || 'video'}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-poster-play';
    button.title = label;
    button.setAttribute('aria-label', label);
    media.append(button);
    button.addEventListener('click', () => {
      teaserCtl?.stop();
      // keep the poster's frame size once the in-flow poster image is replaced
      if (media.offsetHeight) media.style.aspectRatio = `${media.offsetWidth} / ${media.offsetHeight}`;
      const embed = createEmbed(playHref, { autoplay: true });
      embed.classList.add('video-poster-embed');
      media.replaceChildren(embed);
      block.dataset.embedLoaded = 'true';
    });
  }

  if (captionNodes.length) {
    const caption = document.createElement('div');
    caption.className = 'video-poster-caption';
    caption.append(...captionNodes);
    block.append(caption);
  }
}
