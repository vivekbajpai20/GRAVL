(() => {
  const section = document.getElementById('why');
  const setup = document.querySelector('.setup-frame');
  const stage = section.querySelector('.trust-stage');
  const grid = section.querySelector('.trust-grid');
  const content = section.querySelector('.trust-content');
  const cards = [...grid.children];
  const actions = section.querySelector('.trust-actions');
  const skip = section.querySelector('.trust-skip');
  const desktopMotion = matchMedia('(min-width: 1051px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)');
  const mobileMotion = matchMedia('(max-width: 760px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)');
  const mobileCardStart = .24;
  const mobileCardEnd = .88;
  let frame = 0;
  let renderedProgress = 0;
  let previousTime = 0;
  let offsets = [];
  let touchStart;

  const motionEnabled = () => desktopMotion.matches || mobileMotion.matches;
  const scrollDistance = () => Math.max(1, section.offsetHeight - stage.offsetHeight);

  // Each part of the sequence is derived from scroll position, including on the way back up.
  function fraction(progress, start, end) {
    return Math.max(0, Math.min(1, (progress - start) / (end - start)));
  }

  function interval(progress, start, end) {
    const t = fraction(progress, start, end);
    return t * t * (3 - 2 * t);
  }

  function scrollProgress() {
    const bounds = section.getBoundingClientRect();
    return fraction(-bounds.top, 0, scrollDistance());
  }

  function render(progress) {
    renderedProgress = progress;
    if (mobileMotion.matches) {
      const split = interval(progress, .06, .24);
      const reveal = interval(progress, .11, .25);
      stage.style.setProperty('--title-y', (1 - interval(progress, 0, .08)) * 20 + 'px');
      stage.style.setProperty('--split-x', split * stage.clientWidth * .55 + 'px');
      stage.style.setProperty('--title-opacity', 1 - interval(progress, .10, .23));
      stage.style.setProperty('--mobile-reveal', reveal);
      stage.style.setProperty('--mobile-y', (1 - reveal) * 22 + 'px');
      grid.scrollTo({left:(grid.scrollWidth - grid.clientWidth) * fraction(progress, mobileCardStart, mobileCardEnd), behavior:'instant'});
      content.inert = reveal < .9;
      const finish = interval(progress, .86, .96);
      stage.style.setProperty('--actions', finish);
      actions.inert = finish < .98;
      return;
    }
    const rise = interval(progress, 0, .15);
    const split = interval(progress, .16, .38);
    stage.style.setProperty('--title-y', (1 - rise) * 35 + 'px');
    stage.style.setProperty('--split-x', split * stage.clientWidth * .42 + 'px');
    stage.style.setProperty('--title-opacity', 1 - interval(progress, .25, .39));

    cards.forEach((card, index) => {
      const start = .25 + index * .156;
      const show = interval(progress, start, start + .085);
      const travel = fraction(progress, start + .035, start + .205);
      const remainingDistance = (1 - travel) ** 2.2;
      card.style.setProperty('--show', show);
      card.style.setProperty('--x', offsets[index] * remainingDistance + 'px');
      card.style.setProperty('--y', (1 - show) * 34 + 'px');
      card.style.setProperty('--scale', .96 + .04 * show);
    });

    const finish = interval(progress, .92, .965);
    stage.style.setProperty('--actions', finish);
    actions.inert = finish < .98;
  }

  function draw(time) {
    frame = 0;
    if (!motionEnabled()) return;
    const target = scrollProgress();
    const difference = target - renderedProgress;
    if (Math.abs(difference) < .00015 || target === 0 || target === 1) {
      render(target);
      previousTime = 0;
      return;
    }
    // Smooth wheel steps in real time, independent of display refresh rate.
    const elapsed = previousTime ? time - previousTime : 16;
    previousTime = time;
    render(target - difference * Math.exp(-elapsed / 90));
    frame = requestAnimationFrame(draw);
  }

  function queueDraw() {
    if (!frame && motionEnabled()) frame = requestAnimationFrame(draw);
  }

  function measure() {
    const wasMobile = section.classList.contains('trust--mobile-scroll');
    section.classList.toggle('trust--scroll', desktopMotion.matches);
    section.classList.toggle('trust--mobile-scroll', mobileMotion.matches);
    skip.textContent = mobileMotion.matches ? 'Skip trust animation' : 'Skip to all four features';
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    if (!mobileMotion.matches) content.inert = false;
    if (wasMobile && !mobileMotion.matches) grid.scrollLeft = 0;
    if (!motionEnabled()) {
      actions.inert = false;
      return;
    }
    if (!desktopMotion.matches) {
      render(scrollProgress());
      return;
    }
    setup.style.setProperty('--setup-height', setup.offsetHeight + 'px');
    offsets = cards.map(card => grid.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2);
    render(scrollProgress());
  }

  function stepMobile(direction) {
    const stride = cards[1].offsetLeft - cards[0].offsetLeft;
    const end = grid.scrollWidth - grid.clientWidth;
    if (stride <= 0 || end <= 0) return;
    const index = Math.max(0, Math.min(cards.length - 1, Math.round(grid.scrollLeft / stride) + direction));
    const progress = index === cards.length - 1 ? .96 : mobileCardStart + Math.min(index * stride / end, 1) * (mobileCardEnd - mobileCardStart);
    const top = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo({top:top + scrollDistance() * progress, behavior:'smooth'});
  }

  grid.addEventListener('trust-card-step', event => {
    if (!mobileMotion.matches) return;
    event.preventDefault();
    stepMobile(event.detail);
  });
  grid.addEventListener('touchstart', event => {
    touchStart = mobileMotion.matches && event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  grid.addEventListener('touchend', event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.clientX;
    const dy = touch.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) stepMobile(dx < 0 ? 1 : -1);
  }, {passive:true});
  grid.addEventListener('touchcancel', () => { touchStart = null; }, {passive:true});

  skip.addEventListener('click', () => {
    const end = window.scrollY + section.getBoundingClientRect().bottom - stage.offsetHeight;
    window.scrollTo({top: end, behavior: 'instant'});
    render(1);
    actions.querySelector('a').focus({preventScroll: true});
  });

  desktopMotion.addEventListener('change', measure);
  mobileMotion.addEventListener('change', measure);
  const sizes = new ResizeObserver(measure);
  sizes.observe(grid);
  sizes.observe(setup);
  window.addEventListener('resize', queueDraw);
  window.addEventListener('scroll', queueDraw, {passive: true});
  window.addEventListener('pageshow', measure);
  measure();
})();
