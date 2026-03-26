/* ===== AF Case Studies Slider — Start ===== */

(function () {
  'use strict';

  var slider  = document.getElementById('af-cs-slider');
  if (!slider) return;

  var slides      = slider.querySelectorAll('.af-cs-slide');
  var total       = slides.length;
  var current     = 0;
  var autoTimer   = null;
  var progTimer   = null;
  var progStart   = null;
  var AUTO_MS     = 5000;

  var currentEl   = document.querySelector('.af-cs-current');
  var progressFill = document.getElementById('af-cs-progress-fill');

  /* ── Progress bar ── */
  function startProgress() {
    if (progressFill) { progressFill.style.transition = 'none'; progressFill.style.width = '0%'; }
    progStart = Date.now();
    clearInterval(progTimer);
    progTimer = setInterval(function () {
      var elapsed = Date.now() - progStart;
      var pct = Math.min(100, (elapsed / AUTO_MS) * 100);
      if (progressFill) progressFill.style.width = pct + '%';
      if (pct >= 100) clearInterval(progTimer);
    }, 40);
  }

  /* ── Go to slide ── */
  function goTo(index) {
    slides[current].classList.remove('af-cs-active');
    current = ((index % total) + total) % total;
    slides[current].classList.add('af-cs-active');
    if (currentEl) currentEl.textContent = String(current + 1).padStart(2, '0');
    startProgress();
  }

  /* ── Auto-advance ── */
  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(function () { goTo(current + 1); }, AUTO_MS);
    startProgress();
  }

  function stopAuto() {
    clearInterval(autoTimer);
    clearInterval(progTimer);
  }

  /* ── Buttons ── */
  var prevBtn = document.getElementById('af-cs-prev');
  var nextBtn = document.getElementById('af-cs-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      stopAuto();
      goTo(current - 1);
      startAuto();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      stopAuto();
      goTo(current + 1);
      startAuto();
    });
  }

  /* ── Pause on hover ── */
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  /* ── Touch / swipe ── */
  var touchStartX = 0;
  slider.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].clientX;
    stopAuto();
  }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { dx < 0 ? goTo(current + 1) : goTo(current - 1); }
    startAuto();
  }, { passive: true });

  /* ── Init ── */
  startAuto();

})();

/* ===== AF Case Studies Slider — End ===== */
