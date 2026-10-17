// Sample the film's edges so nearby light follows its colours without duplicating the picture.
(() => {
  const root = document.documentElement;
  const backdrop = document.querySelector('.hero-backdrop');
  const video = document.querySelector('#hero-video');
  const poster = document.querySelector('#hero-poster');
  if (!backdrop || !video) return;

  const glow = document.createElement('div');
  glow.className = 'hero-ambient';
  glow.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  canvas.width = 48;
  canvas.height = 27;
  const context = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  if (!context) return;
  document.body.prepend(glow);
  root.classList.add('has-hero-ambient');

  let visible = false;
  let frame = 0;
  let trackingIntro = false;
  let lastRect = '';
  let lastOpacity = '';
  let lastSample = 0;
  let frameWidth = 0;
  let frameHeight = 0;

  function sample(force = false) {
    if (!visible || document.hidden) return;
    const now = performance.now();
    if (!force && now - lastSample < 80) return;
    const source = video.readyState >= 2 && video.currentSrc ? video : poster?.complete ? poster : null;
    if (!source || !frameWidth || !frameHeight) return;
    try {
      // Match the visible object-fit: cover crop, especially on tall mobile frames.
      const sourceWidth = source.videoWidth || source.naturalWidth;
      const sourceHeight = source.videoHeight || source.naturalHeight;
      if (!sourceWidth || !sourceHeight) return;
      const scale = Math.max(frameWidth / sourceWidth, frameHeight / sourceHeight);
      const cropWidth = frameWidth / scale;
      const cropHeight = frameHeight / scale;
      context.drawImage(source, (sourceWidth - cropWidth) * .5, (sourceHeight - cropHeight) * .65,
        cropWidth, cropHeight, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const points = [
        ['--ambient-top-left', 4, 3], ['--ambient-top', 24, 2],
        ['--ambient-top-right', 43, 3], ['--ambient-left', 3, 12],
        ['--ambient-right', 44, 12]
      ];
      for (const [property, x, y] of points) {
        let red = 0, green = 0, blue = 0;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
          const index = ((y + dy) * canvas.width + x + dx) * 4;
          red += pixels[index]; green += pixels[index + 1]; blue += pixels[index + 2];
        }
        glow.style.setProperty(property, `rgba(${Math.round(red / 25)},${Math.round(green / 25)},${Math.round(blue / 25)},.42)`);
      }
      lastSample = now;
    } catch { /* The local media may be unavailable. */ }
  }

  function update() {
    frame = 0;
    if (document.hidden) return;
    const fade = Math.max(0, Math.min(1, 1 - scrollY / (innerHeight * .6)));
    const opacity = String(fade);
    if (opacity !== lastOpacity) {
      glow.style.opacity = opacity;
      lastOpacity = opacity;
    }
    visible = fade > 0;
    if (!visible) return;

    const rect = backdrop.getBoundingClientRect();
    visible = rect.bottom > 0 && rect.top < innerHeight;
    if (!visible) return;
    frameWidth = rect.width;
    frameHeight = rect.height;
    const nextRect = `${rect.left},${rect.top},${rect.width},${rect.height}`;
    if (nextRect !== lastRect) {
      glow.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      glow.style.width = `${rect.width}px`;
      glow.style.height = `${rect.height}px`;
      lastRect = nextRect;
    }
    if (!('requestVideoFrameCallback' in video)) sample();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function followIntro() {
    if (!root.classList.contains('intro-active')) {
      trackingIntro = false;
      schedule();
      return;
    }
    schedule();
    requestAnimationFrame(followIntro);
  }
  function syncIntro() {
    if (root.classList.contains('intro-active') && !trackingIntro) {
      trackingIntro = true;
      requestAnimationFrame(followIntro);
    } else schedule();
  }

  if ('requestVideoFrameCallback' in video) {
    const onFrame = () => { sample(); video.requestVideoFrameCallback(onFrame); };
    video.requestVideoFrameCallback(onFrame);
  }
  video.addEventListener('loadeddata', () => sample(true));
  video.addEventListener('seeked', () => sample(true));
  poster?.addEventListener('load', () => sample(true));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('waset:background-change', schedule);
  document.addEventListener('waset:intro-end', syncIntro);
  new MutationObserver(syncIntro).observe(root, { attributes: true, attributeFilter: ['class'] });
  syncIntro();
  schedule();
  // The poster is available before the first decoded film frame.
  requestAnimationFrame(() => sample(true));
})();
