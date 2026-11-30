/*
 * Shared video helpers for blocks that render a poster image plus a teaser
 * (autoplay, muted, loop) and/or a full video (YouTube, Vimeo or hosted mp4).
 * Used by video-poster and carousel-media.
 */

export const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const VIDEO_FILE_RE = /\.(mp4|webm|ogg|mov)(\?|#|$)/i;

export function getVideoSource(href) {
  if (!href) return null;
  if (/youtube\.com|youtu\.be/i.test(href)) return 'youtube';
  if (/vimeo\.com/i.test(href)) return 'vimeo';
  if (VIDEO_FILE_RE.test(href)) return 'file';
  return null;
}

export function isVideoLink(a) {
  return !!(a && a.href && getVideoSource(a.href));
}

/**
 * Classifies video links: the first hosted file is the teaser; a YouTube/Vimeo
 * link, or a second hosted file, is the full video.
 * @param {HTMLAnchorElement[]} links
 * @returns {{ teaser: string|null, full: string|null }}
 */
export function classifyVideoLinks(links) {
  const hrefs = links.filter(isVideoLink).map((a) => a.href);
  const embeds = hrefs.filter((h) => getVideoSource(h) !== 'file');
  const files = hrefs.filter((h) => getVideoSource(h) === 'file');
  const teaser = files[0] || null;
  const full = embeds[0] || files[1] || null;
  return { teaser, full };
}

function fileType(href) {
  const ext = new URL(href, window.location.href).pathname.split('.').pop().toLowerCase();
  return ext === 'mov' ? 'video/quicktime' : `video/${ext}`;
}

export function createVideoElement(href, { background = false, autoplay = false, poster } = {}) {
  const video = document.createElement('video');
  video.setAttribute('playsinline', '');
  video.preload = background ? 'metadata' : 'auto';
  if (poster) video.poster = poster;
  if (background) {
    video.muted = true;
    video.loop = true;
    video.setAttribute('muted', '');
    video.setAttribute('loop', '');
    video.setAttribute('aria-hidden', 'true');
    video.tabIndex = -1;
  } else {
    video.controls = true;
  }
  if (autoplay) video.autoplay = true;
  const source = document.createElement('source');
  source.src = href;
  source.type = fileType(href);
  video.append(source);
  return video;
}

function youtubeId(url) {
  if (url.hostname.includes('youtu.be')) return url.pathname.split('/')[1];
  if (url.searchParams.get('v')) return url.searchParams.get('v');
  const m = url.pathname.match(/\/(?:embed|shorts|v)\/([^/?]+)/);
  return m ? m[1] : '';
}

export function createEmbed(href, { autoplay = true } = {}) {
  const url = new URL(href, window.location.href);
  const source = getVideoSource(href);
  if (source === 'file') {
    const video = createVideoElement(href, { autoplay });
    if (autoplay) video.addEventListener('canplay', () => video.play().catch(() => {}), { once: true });
    return video;
  }
  const iframe = document.createElement('iframe');
  if (source === 'youtube') {
    const id = encodeURIComponent(youtubeId(url));
    iframe.src = `https://www.youtube.com/embed/${id}?rel=0${autoplay ? '&autoplay=1' : ''}`;
    iframe.title = 'Content from YouTube';
  } else {
    const id = url.pathname.split('/').filter(Boolean).pop();
    iframe.src = `https://player.vimeo.com/video/${id}${autoplay ? '?autoplay=1' : ''}`;
    iframe.title = 'Content from Vimeo';
  }
  iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media');
  iframe.setAttribute('allowfullscreen', '');
  iframe.loading = 'lazy';
  return iframe;
}

/**
 * Starts a muted looping teaser once the container scrolls into view and
 * pauses it when out of view. Skipped when the user prefers reduced motion.
 * @returns {{ video: HTMLVideoElement, stop: Function }|null}
 */
export function attachTeaser(container, href, poster) {
  if (!href || prefersReducedMotion.matches) return null;
  const video = createVideoElement(href, { background: true, poster });
  video.classList.add('teaser-loop');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!video.isConnected) container.append(video);
        video.play().then(() => container.classList.add('is-teaser-playing')).catch(() => {});
      } else if (video.isConnected) {
        video.pause();
      }
    });
  }, { threshold: 0.25 });
  observer.observe(container);
  const stop = () => {
    observer.disconnect();
    video.pause();
    video.remove();
    container.classList.remove('is-teaser-playing');
  };
  return { video, stop };
}
