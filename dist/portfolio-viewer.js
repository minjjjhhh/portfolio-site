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
  function size() {
    const width = Math.min(page().width, Math.max(1, stage.clientWidth - 32));
    image.style.width = Math.round(width * zoom) + 'px';
    viewer.querySelector('.viewer-scale').textContent = Math.round(zoom * 100) + '%';
    control('out').disabled = zoom <= 1;
    control('in').disabled = zoom >= 4;
    stage.classList.toggle('is-zoomed', zoom > 1);
  }
  function update() {
    const item = page();
    image.src = item.src;
    image.alt = item.alt;
    image.width = item.width;
    image.height = item.height;
    viewer.querySelector('h2').textContent = `${slug === 'oliveyoung' ? 'OLIVE YOUNG · SKINSCAN' : 'ITHINKSO'} · ${index + 1} / ${PORTFOLIO_PAGES[slug].length}`;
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
  let scheduled = false;
  addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const button = document.querySelector('.case-back-top');
      if (button) button.hidden = scrollY < 700;
    });
  }, {passive: true});
  addEventListener('resize', () => { if (viewer.open) size(); });
})();
