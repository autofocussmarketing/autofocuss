/* ===== AF Showreel Script — Start ===== */

(function () {
  'use strict';

  var section   = document.getElementById('af-sr-section');
  var scaleEl   = document.getElementById('af-sr-scale');
  var afWrap    = section.querySelector('.af-sr-wrap');
  var afOuter   = section.querySelector('.af-sr-outer');
  var unmuteBtn = document.getElementById('af-sr-unmute');
  var ppBtn     = document.getElementById('af-sr-playpause');

  /* ══════════════════════════════════════════════════════════
     1. ENTRANCE ANIMATION
     CSS transition triggered by IntersectionObserver.
     Section starts opacity:0 / translateY(48px) via CSS;
     adding .af-sr-in-view triggers the CSS transition.
  ══════════════════════════════════════════════════════════ */
  var io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      section.classList.add('af-sr-in-view');
      io.unobserve(section);
    }
  }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

  io.observe(section);

  /* ══════════════════════════════════════════════════════════
     2. EXPAND + PARALLAX — rAF lerp (Schbang-style)
     Three things lerp simultaneously on scroll:
       a) Outer wrapper side-padding: 8.3vw → 0  (card expands full-width)
       b) Outer border-radius:        1.5vw → 0  (corners flatten)
       c) Inner scale:                1.15  → 1  (parallax zoom-out)
     Expansion completes when section is ~40% scrolled through;
     scale continues across the full scroll range.
  ══════════════════════════════════════════════════════════ */

  /* Read initial values from computed style so mobile breakpoints work */
  var cs          = window.getComputedStyle(afWrap);
  var BASE_PAD    = parseFloat(cs.paddingLeft)  || 0;   /* px */
  var BASE_RADIUS = parseFloat(window.getComputedStyle(afOuter).borderRadius) || 0; /* px */

  var curScale  = 1.15, tgtScale  = 1.15;
  var curPad    = BASE_PAD,    tgtPad    = BASE_PAD;
  var curRadius = BASE_RADIUS, tgtRadius = BASE_RADIUS;
  var lerpFactor = 0.065;

  function calcTarget() {
    var rect  = section.getBoundingClientRect();
    var viewH = window.innerHeight;
    /* p: 0 = section bottom at viewport bottom → 1 = section top at viewport top */
    var p = 1 - (rect.bottom / (viewH + rect.height));
    p = Math.max(0, Math.min(1, p));

    /* Inner parallax zoom: 1.15 → 1.0 across full scroll range */
    tgtScale = 1.15 - p * 0.15;

    /* Expand effect: completes by the time section is 40% scrolled through */
    var ep    = Math.min(1, p / 0.40);
    tgtPad    = BASE_PAD    * (1 - ep);
    tgtRadius = BASE_RADIUS * (1 - ep);
  }

  function rafTick() {
    curScale  += (tgtScale  - curScale)  * lerpFactor;
    curPad    += (tgtPad    - curPad)    * lerpFactor;
    curRadius += (tgtRadius - curRadius) * lerpFactor;

    scaleEl.style.transform =
      'scale3d(' + curScale.toFixed(5) + ',' + curScale.toFixed(5) + ',1)';
    afWrap.style.padding      = '0 ' + curPad.toFixed(3) + 'px';
    afOuter.style.borderRadius = curRadius.toFixed(3) + 'px';

    requestAnimationFrame(rafTick);
  }

  window.addEventListener('scroll', calcTarget, { passive: true });
  window.addEventListener('resize', function () {
    /* Recalculate base values on resize */
    var cs2 = window.getComputedStyle(afWrap);
    /* Only reset if JS hasn't already zeroed it out */
    if (curPad > 1) {
      BASE_PAD    = parseFloat(cs2.paddingLeft)  || 0;
      BASE_RADIUS = parseFloat(window.getComputedStyle(afOuter).borderRadius) || 0;
    }
  }, { passive: true });
  calcTarget();
  rafTick();

  /* ══════════════════════════════════════════════════════════
     3. VIMEO PLAYER
  ══════════════════════════════════════════════════════════ */
  var vPlayer   = null;
  var isMuted   = true;
  var isPlaying = true;

  function tryVimeo() {
    if (typeof Vimeo === 'undefined') {
      setTimeout(tryVimeo, 200);
      return;
    }
    vPlayer = new Vimeo.Player(document.getElementById('af-vimeo-video'));
    vPlayer.setMuted(true);
    vPlayer.play().catch(function () {});
  }

  /* ══════════════════════════════════════════════════════════
     4. CONTROLS
  ══════════════════════════════════════════════════════════ */

  /* Unmute / Mute */
  unmuteBtn.addEventListener('click', function () {
    if (!vPlayer) return;
    if (isMuted) {
      vPlayer.setMuted(false);
      vPlayer.setVolume(1);
      isMuted = false;
      unmuteBtn.classList.add('af-sr-is-unmuted');
    } else {
      vPlayer.setMuted(true);
      isMuted = true;
      unmuteBtn.classList.remove('af-sr-is-unmuted');
    }
    if (window.gsap) {
      window.gsap.fromTo(
        unmuteBtn.querySelector('.af-sr-btn-inner'),
        { scale: 0.85 },
        { scale: 1, duration: 0.45, ease: 'back.out(2.5)' }
      );
    }
  });

  /* Play / Pause */
  ppBtn.addEventListener('click', function () {
    if (!vPlayer) return;
    if (isPlaying) {
      vPlayer.pause();
      isPlaying = false;
      ppBtn.classList.add('af-sr-is-paused');
    } else {
      vPlayer.play();
      isPlaying = true;
      ppBtn.classList.remove('af-sr-is-paused');
    }
    if (window.gsap) {
      window.gsap.fromTo(
        ppBtn.querySelector('.af-sr-btn-inner'),
        { scale: 0.8 },
        { scale: 1, duration: 0.45, ease: 'back.out(2.5)' }
      );
    }
  });

  /* Start */
  tryVimeo();

})();

/* ===== AF Showreel Script — End ===== */
