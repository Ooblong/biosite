const card = document.querySelector('#writing');
const slides = [...card.querySelectorAll('.story')];
if (slides.length > 1) {
  const controls = card.querySelector('.story-controls');
  const dots = controls.querySelector('.story-dots');
  const track = card.querySelector('.stories');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  function loadCover(slide) {
    const image = slide.querySelector('img[data-src]');
    if (!image) return;
    image.src = image.dataset.src;
    image.removeAttribute('data-src');
  }

  // Keep the next and previous stills ready once the first cover loads.
  function warmNeighbors() {
    loadCover(slides[(current + 1) % slides.length]);
    loadCover(slides[(current + slides.length - 1) % slides.length]);
  }
  const firstCover = slides[0].querySelector('img');
  if (firstCover.complete) warmNeighbors();
  else firstCover.addEventListener('load', warmNeighbors, { once: true });

  function slideCovers(previous, direction) {
    const outgoing = slides[previous].querySelector('img');
    const incoming = slides[current].querySelector('img');
    // Retain every visible piece of the strip when reversing mid-slide.
    const moving = track.getAnimations({ subtree: true }).filter(a => a.effect.target instanceof HTMLImageElement);
    const images = new Set([outgoing, ...moving.map(a => a.effect.target)]);
    const bounds = track.getBoundingClientRect();
    const offsets = new Map();
    for (const image of images) {
      offsets.set(image, (image.getBoundingClientRect().left - bounds.left) / bounds.width);
    }
    for (const animation of moving) animation.cancel();
    if (reducedMotion.matches) return;

    if (!offsets.has(incoming)) offsets.set(incoming, direction);
    const distance = offsets.get(incoming);
    for (const [image, start] of offsets) {
      image.animate([
        { visibility: 'visible', transform: `translateX(${start * 100}%)` },
        { visibility: 'visible', transform: `translateX(${(start - distance) * 100}%)` }
      ], { duration: 440, easing: 'cubic-bezier(.25,.72,.25,1)' });
    }
  }

  function show(index) {
    const previous = current;
    current = (index + slides.length) % slides.length;
    if (previous !== current) {
      const direction = Math.sign(index - previous);
      const moveFocus = slides[previous].matches(':focus');
      loadCover(slides[current]);
      slideCovers(previous, direction);
      slides[previous].inert = true;
      slides[previous].setAttribute('aria-hidden', 'true');
      slides[current].inert = false;
      slides[current].removeAttribute('aria-hidden');
      if (moveFocus) slides[current].focus({ preventScroll: true });
      dots.children[previous].removeAttribute('aria-current');
      warmNeighbors();
    }

    const dot = dots.children[current];
    dot.setAttribute('aria-current', 'true');
    const center = dot.offsetLeft + dot.offsetWidth / 2;
    dots.dataset.direction = current < previous ? 'left' : 'right';
    dots.style.setProperty('--dot-center', `${center}px`);
    dots.scrollLeft = center - dots.clientWidth / 2;
  }

  card.setAttribute('aria-roledescription', 'carousel');
  slides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Article ${index + 1} of ${slides.length}: ${slide.querySelector('strong').textContent}`);
    dot.addEventListener('click', () => show(index));
    dots.append(dot);
  });
  controls.hidden = false;
  show(0);
  controls.firstElementChild.addEventListener('click', () => show(current - 1));
  controls.lastElementChild.addEventListener('click', () => show(current + 1));
  card.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
    if (dots.contains(event.target)) dots.children[current].focus({ preventScroll: true });
  });

  // Leave vertical scrolling and pinch zoom to the browser.
  let start;
  let swiped = false;
  track.addEventListener('pointerdown', event => {
    swiped = false;
    start = event.isPrimary && event.button === 0 ? event : null;
    if (start) event.target.setPointerCapture(event.pointerId);
  });
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('pointercancel', () => { start = null; });
  track.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    swiped = Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.3);
    if (swiped) show(current + (dx < 0 ? 1 : -1));
  });
  track.addEventListener('click', event => {
    if (swiped && event.detail) event.preventDefault();
  });
}
