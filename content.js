(function () {
  "use strict";

  const MIN_SCALE = 1;
  const MAX_SCALE = 5;
  const STEP = 0.1;

  let scale = 1;
  let originX = "center";
  let originY = "center";

  const video = () => document.querySelector("video.html5-main-video");

  function applyZoom() {
    const v = video();
    if (!v) return;
    v.style.transformOrigin = `${originX} ${originY}`;
    v.style.transform = `scale(${scale})`;
    showIndicator(Math.round(scale * 100) + "%");
  }

  let indicator;
  let hideTimer;

  function showIndicator(text) {
    if (!indicator) {
      indicator = document.createElement("div");
      indicator.className = "ytzs-indicator";
      document.body.appendChild(indicator);
    }
    indicator.textContent = text;
    indicator.classList.add("ytzs-visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      indicator.classList.remove("ytzs-visible");
    }, 1200);
  }

  function onWheel(e) {
    if (!video() || !video().contains(e.target)) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    // usa a posição do mouse como origem do zoom
    const v = video();
    const rect = v.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    originX = Math.max(0, Math.min(100, px)) + "%";
    originY = Math.max(0, Math.min(100, py)) + "%";

    if (e.deltaY < 0) {
      scale = Math.min(MAX_SCALE, scale + STEP);
    } else {
      scale = Math.max(MIN_SCALE, scale - STEP);
    }
    applyZoom();
  }

  // reseta o zoom quando troca de vídeo (SPA do YouTube)
  function resetZoom() {
    scale = 1;
    originX = "center";
    originY = "center";
    const v = video();
    if (v) {
      v.style.transform = "";
      v.style.transformOrigin = "";
    }
  }

  // botão duplo clique reseta o zoom
  function onDblClick(e) {
    if (!video() || !video().contains(e.target)) return;
    resetZoom();
    showIndicator("100%");
  }

  // observa mudanças de página no YouTube
  let lastUrl = location.href;
  const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      resetZoom();
    }
  });
  observer.observe(document.body, { subtree: true, childList: true });

  document.addEventListener("wheel", onWheel, { capture: true, passive: false });
  document.addEventListener("dblclick", onDblClick, true);

  console.log("[YouTube Zoom Scroll] carregado.");
})();
