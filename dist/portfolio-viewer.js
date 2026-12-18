/* Full-page portfolio imagery: native modal focus, zoom, pan, and keyboard navigation. */
(() => {
  const viewer = document.createElement('dialog');
  viewer.className = 'portfolio-viewer';
  viewer.setAttribute('aria-labelledby', 'viewer-title');
  viewer.innerHTML = `<div class="viewer-toolbar">
    <h2 id="viewer-title"></h2>
    <div class="viewer-controls">
      <button type="button" data-viewer="prev" aria-label="이전 페이지">이전</button>
      <button type="button" data-viewer="next" aria-label="다음 페이지">다음</button>
      <button type="button" data-viewer="out" aria-label="이미지 축소">−</button>
      <span class="viewer-scale" aria-live="polite"></span>
      <button type="button" data-viewer="in" aria-label="이미지 확대">＋</button>
      <button type="button" data-viewer="original">원본 크기</button>
      <button type="button" data-viewer="close" aria-label="확대 이미지 닫기">닫기 ×</button>
    </div></div><div class="viewer-stage" tabindex="0" aria-label="포트폴리오 이미지. 확대 후 스크롤하거나 드래그해서 이동할 수 있습니다."><img alt="" draggable="false"></div>`;
  document.body.append(viewer);
  const stage = viewer.querySelector('.viewer-stage');
  const image = viewer.querySelector('img');
  let slug = '', index = 0, zoom = 1, opener = null, drag = null;
  const page = () => PORTFOLIO_PAGES[slug][index];
  const control = action => viewer.querySelector(`[data-viewer="${action}"]`);

  // Each segment uses its vertical position and height in the source Figma frame.
  const motionPages = {
    dadok: {4: [['p04']], 6: [['p06']], 15: [['p15']]},
    'dadok-team': {
      3: [['t03']], 4: [['t04']],
      6: [['t06a',816.333,737.992,2318.65], ['t06b',1580.658,737.992,2318.65]],
      8: [['t08']],
      9: [['t09a',822.258,737.992,3083.633], ['t09b',1586.583,711,3083.633], ['t09c',2323.916,759.717,3083.633]],
      12: [['t12']]
    }
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clips = new Map();
  const visible = new Set();
  function playback(video) {
    const active = visible.has(video) && !document.hidden && !reduced.matches &&
      viewer.open === viewer.contains(video);
    if (!active) { video.pause(); return; }
    if (!video.hasAttribute('src')) video.src = clips.get(video);
    video.play().catch(() => { if (video.paused) video.classList.remove('playing'); });
  }
  const watch = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!clips.has(target)) continue;
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      playback(target);
    }
  });
  function refreshPlayback() { clips.forEach((_, video) => playback(video)); }
  document.addEventListener('visibilitychange', refreshPlayback);
  reduced.addEventListener('change', refreshPlayback);
  function discard(container) {
    for (const video of clips.keys()) {
      if (container && !container.contains(video)) continue;
      watch.unobserve(video);
      visible.delete(video);
      clips.delete(video);
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
    }
  }
  function mount(container, segments) {
    container.classList.add('motion-slide');
    for (const [name, y=0, height=1, total=1] of segments) {
      const video = document.createElement('video');
      video.setAttribute('aria-hidden', 'true');
      video.muted = video.defaultMuted = video.loop = video.playsInline = true;
      video.preload = 'none';
      video.disablePictureInPicture = true;
      video.style.top = (y / total * 100) + '%';
      video.style.height = (height / total * 100) + '%';
      video.addEventListener('playing', () => video.classList.add('playing'));
      video.addEventListener('error', () => video.classList.remove('playing'));
      clips.set(video, 'assets/dadok-motion/' + name + '.mp4');
      container.append(video);
      watch.observe(video);
    }
  }
  const main = document.querySelector('main');
  new MutationObserver(() => {
    discard();
    for (const button of main.querySelectorAll('[data-case-image]')) {
      const segments = motionPages[button.dataset.caseImage]?.[Number(button.dataset.pageIndex)+1];
      if (segments) mount(button, segments);
    }
  }).observe(main, {childList:true});
  function clearStage() {
    discard(stage);
    if (image.parentNode !== stage) stage.replaceChildren(image);
  }
  viewer.addEventListener('close', () => {
    if (!viewer.open) { clearStage(); refreshPlayback(); }
  });
  function size() {
    const width = Math.min(page().width, Math.max(1, stage.clientWidth - 32));
    image.style.width = Math.round(width * zoom) + 'px';
    if (image.parentNode !== stage) image.parentNode.style.width = image.style.width;
    viewer.querySelector('.viewer-scale').textContent = Math.round(zoom * 100) + '%';
    control('out').disabled = zoom <= 1;
    control('in').disabled = zoom >= 4;
    stage.classList.toggle('is-zoomed', zoom > 1);
  }
  function update() {
    const item = page();
    clearStage();
    const segments = motionPages[slug]?.[index+1];
    if (segments) {
      const layer = document.createElement('div');
      stage.append(layer);
      layer.append(image);
      mount(layer, segments);
    }
    refreshPlayback();
    image.src = item.src;
    image.alt = item.alt;
    image.width = item.width;
    image.height = item.height;
    const title=slug.startsWith('dadok')?'DADOK · 다독':slug==='mova'?'MOVA':slug.startsWith('oliveyoung')?'OLIVE YOUNG · SKINSCAN':'ITHINKSO';
    const collection=slug==='dadok-team'?'팀 포트폴리오':slug==='mova'?'디자인 결과물':slug.endsWith('-team')?'팀 발표':'개인 작업';
    viewer.querySelector('h2').textContent = `${title} · ${collection} · ${index + 1} / ${PORTFOLIO_PAGES[slug].length}`;
    control('prev').disabled = index === 0;
    control('next').disabled = index === PORTFOLIO_PAGES[slug].length - 1;
    zoom = 1;
    size();
    stage.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }
  function close() {
    viewer.close();
    image.removeAttribute('src');
    if (opener?.isConnected) opener.focus({preventScroll: true});
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-case-image]');
    if (button && PORTFOLIO_PAGES[button.dataset.caseImage]) {
      slug = button.dataset.caseImage;
      index = Number(button.dataset.pageIndex);
      opener = button;
      viewer.showModal();
      update();
      control('close').focus();
    }
    if (event.target.closest('.case-back-top')) {
      window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      document.querySelector('main')?.focus({preventScroll: true});
    }
  });
  viewer.addEventListener('click', event => {
    const action = event.target.closest('[data-viewer]')?.dataset.viewer;
    if (action === 'close') close();
    if (action === 'prev' && index > 0) { index--; update(); }
    if (action === 'next' && index < PORTFOLIO_PAGES[slug].length - 1) { index++; update(); }
    if (action === 'in') { zoom = Math.min(4, zoom + .5); size(); }
    if (action === 'out') { zoom = Math.max(1, zoom - .5); size(); }
    if (action === 'original') {
      zoom = zoom > 1 ? 1 : page().width / Math.min(page().width, Math.max(1, stage.clientWidth - 32));
      size();
    }
    if (event.target === viewer) close();
  });
  document.addEventListener('keydown', event => {
    if (!viewer.open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      close();
    }
    if (zoom === 1 && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      index = Math.max(0, Math.min(PORTFOLIO_PAGES[slug].length - 1, index + (event.key === 'ArrowLeft' ? -1 : 1)));
      update();
    }
  });
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.button !== 0 || zoom <= 1) return;
    drag = {x: event.clientX, y: event.clientY, left: stage.scrollLeft, top: stage.scrollTop};
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-dragging');
    event.preventDefault();
  });
  stage.addEventListener('pointermove', event => {
    if (!drag) return;
    stage.scrollLeft = drag.left - (event.clientX - drag.x);
    stage.scrollTop = drag.top - (event.clientY - drag.y);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) stage.addEventListener(name, () => {
    drag = null;
    stage.classList.remove('is-dragging');
  });
  addEventListener('resize', () => { if (viewer.open) size(); });
})();
