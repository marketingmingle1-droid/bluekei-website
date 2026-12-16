/* BlueKei homepage (Skyline layout): menu, industries stage, contact form */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Industries: cards opening. The clicked card grows into the background
     (View Transitions where supported, a plain fade elsewhere). */
  var indx = document.querySelector(".bk-indx");
  if (indx) {
    var bgs = indx.querySelectorAll(".bk-indx__bg");
    var panels = indx.querySelectorAll(".bk-indx__panel");
    var cards = indx.querySelectorAll(".bk-indx__card");
    var bar = indx.querySelector(".bk-indx__bar span");
    var big = indx.querySelector(".bk-indx__big");
    var total = cards.length, active = 0, vt = null;
    cards.forEach(function (c, i) { c.style.viewTransitionName = "bk-indx-card-" + i; c.style.viewTransitionClass = "bk-indx-card"; });

    function render(i) {
      active = i;
      indx.dataset.active = i;
      bgs.forEach(function (b, k) { b.classList.toggle("is-on", k === i); });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
      cards.forEach(function (c, k) {
        c.hidden = k === i;
        c.style.order = (k - i + total) % total; /* the next industry sits first */
      });
      bar.style.width = ((i + 1) / total * 100) + "%";
      big.textContent = (i + 1 < 10 ? "0" : "") + (i + 1);
    }
    function go(i, fromCard) {
      if (i === active) return;
      if (vt) vt.skipTransition();
      if (!document.startViewTransition || reduce) { render(i); return; }
      var card = cards[i], img = card.querySelector("img");
      /* Opening a card: its photo carries the shared name in the old state,
         the background carries it in the new state, so the card grows to fill.
         Going back: no shared name, the backgrounds simply crossfade. */
      var oldBg = bgs[active];
      if (fromCard) {
        img.style.viewTransitionName = "bk-indx-open";
        card.style.viewTransitionName = "none";
        oldBg.style.viewTransitionName = "bk-indx-prev"; /* stays put under the growing card */
      }
      indx.classList.add("is-vt");
      vt = document.startViewTransition(function () {
        img.style.viewTransitionName = "";
        oldBg.style.viewTransitionName = "";
        card.style.viewTransitionName = "bk-indx-card-" + i;
        render(i);
        if (fromCard) bgs[i].style.viewTransitionName = "bk-indx-open";
      });
      vt.finished.finally(function () {
        bgs[i].style.viewTransitionName = "";
        indx.classList.remove("is-vt");
        vt = null;
      });
    }
    cards.forEach(function (c, i) { c.addEventListener("click", function () { go(i, true); }); });
    indx.querySelectorAll(".bk-indx__arrow[data-dir]").forEach(function (a) {
      a.addEventListener("click", function () {
        var dir = +a.dataset.dir, next = (active + dir + total) % total;
        go(next, dir > 0);
      });
    });
    render(0);

    /* Autoplay: slide to the next industry every 6 s. Pauses while hovering the cards, on keyboard focus,
       when off screen or the tab is hidden, and with the pause button. Off with reduced motion. */
    var play = indx.querySelector(".bk-indx__play");
    var STEP = 6000, timer = null, hovered = false, focused = false, onscreen = false, stopped = false;
    if (reduce) { play.hidden = true; }
    else {
      var schedule = function () {
        clearTimeout(timer); timer = null;
        var run = onscreen && !hovered && !focused && !stopped && !document.hidden;
        if (!run) return;
        timer = setTimeout(function () { go((active + 1) % total, true); schedule(); }, STEP);
      };
      /* Pause only while the pointer is over the cards or the controls, not the whole stage */
      indx.querySelectorAll(".bk-indx__cards, .bk-indx__ctrl").forEach(function (el) {
        el.addEventListener("mouseenter", function () { hovered = true; schedule(); });
        el.addEventListener("mouseleave", function () { hovered = false; schedule(); });
      });
      indx.addEventListener("focusin", function (e) { focused = e.target.matches(":focus-visible"); schedule(); }); /* keyboard focus only */
      indx.addEventListener("focusout", function (e) { if (!indx.contains(e.relatedTarget)) { focused = false; schedule(); } });
      document.addEventListener("visibilitychange", schedule);
      play.addEventListener("click", function () {
        stopped = !stopped;
        play.setAttribute("aria-pressed", stopped ? "true" : "false");
        play.setAttribute("aria-label", stopped ? "Play sliding" : "Pause sliding");
        schedule();
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; schedule(); }, { threshold: 0.35 }).observe(indx);
      } else { onscreen = true; schedule(); }
    }
  }

  /* Mobile menu */
  var burger = document.querySelector(".hs-burger");
  var menu = document.getElementById("hs-menu");
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) { menu.hidden = true; burger.setAttribute("aria-expanded", "false"); }
  });

  /* Form: in WordPress the Elementor Pro Form widget sends it. Here it shows the thank-you line. */
  var form = document.querySelector(".hs-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.querySelector(".hs-form__done").hidden = false;
  });

  /* Header: darker glass once the page scrolls past the top */
  var hdr = document.querySelector('.bk-home .hs-header');
  if (hdr) {
    var stick = function () { hdr.classList.toggle('is-stuck', window.scrollY > 40); };
    stick(); window.addEventListener('scroll', stick, { passive: true });
  }

  /* Hero video: load only when motion is welcome and data is not limited; pause off screen */
  var vid = document.querySelector('.hs-hero__video');
  var saveData = navigator.connection && navigator.connection.saveData;
  if (vid && !reduce && !saveData) {
    [['webm', 'video/webm'], ['mp4', 'video/mp4']].forEach(function (s) {
      var src = document.createElement('source');
      src.src = vid.getAttribute('data-src-' + s[0]); src.type = s[1];
      vid.appendChild(src);
    });
    vid.addEventListener('playing', function () { vid.classList.add('is-playing'); });
    vid.load();
    var tryPlay = function () { var p = vid.play(); if (p && p.catch) p.catch(function () {}); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) tryPlay(); else vid.pause(); });
      }).observe(vid);
    } else { tryPlay(); }
  }

  /* Numbers: count up from 0 the first time the panel is on screen */
  var nums = document.querySelectorAll('.hs-gstats strong');
  if (nums.length && !reduce && 'IntersectionObserver' in window) {
    var parts = [].map.call(nums, function (el) {
      var m = el.textContent.trim().match(/^([\d.]+)(.*)$/);
      if (!m) return null;
      var dec = (m[1].split('.')[1] || '').length;
      el.textContent = (0).toFixed(dec) + m[2];
      return { el: el, to: parseFloat(m[1]), dec: dec, suf: m[2] };
    });
    var cio = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      cio.disconnect();
      var t0 = null, dur = 1800;
      var step = function (t) {
        if (t0 === null) t0 = t;
        var k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 4);
        parts.forEach(function (p) { if (p) p.el.textContent = (p.to * e).toFixed(p.dec) + p.suf; });
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.35 });
    cio.observe(document.querySelector('.hs-gstats'));
  }

  /* Numbers: icon line loop runs only while the panel is on screen */
  var gs = document.querySelector('.hs-gstats');
  if (gs && !reduce && 'IntersectionObserver' in window) {
    gs.classList.add('is-armed');
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { gs.classList.toggle('is-in', e.isIntersecting); });
    }, { threshold: 0.2 }).observe(gs);
  }

  /* Approach flow: draw in once on view, then loop only while on screen */
  var flow = document.querySelector('.hs-flow');
  if (flow && !reduce && 'IntersectionObserver' in window) {
    flow.classList.add('is-armed');
    /* Loop timing matches the CSS: 2 s after going live, the dot runs 8 s a lap,
       reaching the 4 steps at 0, 26.7, 53.3 and 80 % of the lap, then rests. */
    var fSteps = [].slice.call(flow.querySelectorAll('.hs-flow__step'));
    var LAP = 8000, WAIT = 2000, MARKS = [0, 0.2667, 0.5333, 0.8], HIT = 0.16;
    var fStart = 0, fRaf = 0;
    var fTick = function (now) {
      var e = now - fStart - WAIT, p = e < 0 ? -1 : (e % LAP) / LAP;
      fSteps.forEach(function (st, k) {
        var m = MARKS[k], reached = p >= m;
        st.classList.toggle('is-reached', reached);
        st.classList.toggle('is-hit', reached && p < m + HIT);
      });
      fRaf = requestAnimationFrame(fTick);
    };
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) flow.classList.add('is-in');
        flow.classList.toggle('is-live', e.isIntersecting);
        cancelAnimationFrame(fRaf);
        if (e.isIntersecting) { fStart = performance.now(); fRaf = requestAnimationFrame(fTick); }
      });
    }, { threshold: 0.25 }).observe(flow);
  }

  /* News: one card open, the others narrow. The open card's bar fills over 5 s, then the next opens.
     Hover or focus opens a card and pauses; off screen pauses too. No autoplay with reduced motion. */
  var acc = document.querySelector('.hs-acc');
  if (acc) {
    var accItems = [].slice.call(acc.querySelectorAll('.hs-acc__item'));
    var openAcc = function (i) { accItems.forEach(function (el, k) { el.classList.toggle('is-open', k === i); }); };
    var accHover = false, accFocus = false, accSeen = false;
    var accState = function () { acc.classList.toggle('is-paused', accHover || accFocus || !accSeen); };
    accItems.forEach(function (el, k) {
      el.addEventListener('mouseenter', function () { openAcc(k); accHover = true; accState(); });
      el.addEventListener('focus', function () { openAcc(k); });
      el.addEventListener('click', function (e) { if (!el.classList.contains('is-open')) { e.preventDefault(); openAcc(k); } });
    });
    acc.addEventListener('mouseleave', function () { accHover = false; accState(); });
    acc.addEventListener('focusin', function () { accFocus = true; accState(); });
    acc.addEventListener('focusout', function (e) { if (!acc.contains(e.relatedTarget)) { accFocus = false; accState(); } });
    if (!reduce && 'IntersectionObserver' in window) {
      acc.classList.add('is-auto');
      acc.addEventListener('animationend', function (e) {
        if (e.animationName !== 'hs-acc-bar') return;
        var cur = accItems.findIndex(function (el) { return el.classList.contains('is-open'); });
        openAcc((cur + 1) % accItems.length);
      });
      new IntersectionObserver(function (es) { accSeen = es[0].isIntersecting; accState(); }, { threshold: 0.3 }).observe(acc);
    }
    accState();
  }

  /* Clients: badges orbit the centre message for 6 s, break out into a two-column list for 5 s,
     then go back. Runs only on screen, pauses on hover. Reduced motion: plain list (no .is-live). */
  var orb = document.querySelector('.hs-orb');
  if (orb && !reduce) {
    var orbItems = [].slice.call(orb.querySelectorAll('.hs-orb__item'));
    var oW = 0, oH = 0, cy = 0, cw = 0, ch = 0, r1 = 0, r2 = 0, ang = 0, mode = 'orbit', oRaf = 0, oLast = 0, oTimer = 0, oSeen = false, oHover = false;
    var measure = function () {
      oW = orb.clientWidth; oH = orb.clientHeight;
      var phone = oW < 600;
      cw = phone ? Math.floor((oW - 12) / 2) : Math.min(370, Math.floor((oW - 24) / 2));
      ch = phone ? 60 : 72;
      orb.style.setProperty('--cw', cw + 'px');
      r1 = Math.min(oW, oH) * (phone ? 0.25 : 0.29);
      r2 = Math.min(oW * (phone ? 0.44 : 0.4), oH * 0.45);
      cy = phone ? oH * 0.6 : oH / 2;
      orb.style.setProperty('--r1', r1 + 'px'); orb.style.setProperty('--r2', r2 + 'px'); orb.style.setProperty('--cy', cy + 'px');
    };
    var place = function (el, x, y) { el.style.setProperty('--x', (x - ch / 2) + 'px'); el.style.setProperty('--y', (y - ch / 2) + 'px'); };
    var orbitPos = function () {
      orbItems.forEach(function (el, k) {
        var inner = k % 2 === 0, j = Math.floor(k / 2);
        var a = inner ? ang + j * Math.PI / 2 + 0.3 : -ang * 0.7 + j * Math.PI / 2 + Math.PI / 4;
        var r = inner ? r1 : r2;
        place(el, oW / 2 + Math.cos(a) * r, cy + Math.sin(a) * r);
      });
    };
    var gridPos = function () {
      var phone = oW < 600, gap = phone ? 12 : 24, rowGap = phone ? 10 : 14;
      var x0 = oW / 2 - (cw * 2 + gap) / 2, y0 = phone ? 130 : 160;
      orbItems.forEach(function (el, k) {
        var col = k < 4 ? 0 : 1, row = k % 4;
        place(el, x0 + col * (cw + gap) + ch / 2, y0 + row * (ch + rowGap) + ch / 2);
      });
    };
    var spin = function (now) {
      if (oLast) ang += (now - oLast) / 1000 * 0.18;
      oLast = now; orbitPos(); oRaf = requestAnimationFrame(spin);
    };
    var stopSpin = function () { cancelAnimationFrame(oRaf); oRaf = 0; oLast = 0; };
    var next = function () {
      clearTimeout(oTimer);
      if (!oSeen || oHover) return;
      oTimer = setTimeout(function () {
        if (mode === 'orbit') {
          stopSpin(); mode = 'grid';
          orb.classList.add('is-moving', 'is-grid'); gridPos();
        } else {
          mode = 'orbit'; orb.classList.remove('is-grid'); orbitPos();
          setTimeout(function () { orb.classList.remove('is-moving'); if (oSeen && mode === 'orbit') oRaf = requestAnimationFrame(spin); }, 1600);
        }
        next();
      }, mode === 'orbit' ? 6000 : 5000);
    };
    var run = function () {
      if (oSeen && mode === 'orbit' && !oRaf && !orb.classList.contains('is-moving')) oRaf = requestAnimationFrame(spin);
      if (!oSeen) stopSpin();
      next();
    };
    orb.classList.add('is-live');
    measure(); orbitPos();
    window.addEventListener('resize', function () { measure(); if (mode === 'grid') gridPos(); else orbitPos(); });
    orb.addEventListener('mouseenter', function () { oHover = true; clearTimeout(oTimer); });
    orb.addEventListener('mouseleave', function () { oHover = false; next(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { oSeen = es[0].isIntersecting; run(); }, { threshold: 0.3 }).observe(orb);
    } else { oSeen = true; run(); }
  }

  /* Services flip cards: hover flips on mouse; tap flips on touch screens */
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll('.hs-flip').forEach(function (f) {
    f.addEventListener('click', function (e) {
      if (canHover || e.target.closest('a')) return;
      var open = !f.classList.contains('is-flipped');
      document.querySelectorAll('.hs-flip.is-flipped').forEach(function (o) { o.classList.remove('is-flipped'); });
      f.classList.toggle('is-flipped', open);
    });
  });

  /* Challenges: one active card at a time; the central model shows its topic */
  var chx = document.querySelector('.hs-chx');
  if (chx) {
    var chCards = [].slice.call(chx.querySelectorAll('.hs-chc'));
    var dots = [].slice.call(document.querySelectorAll('.hs-chx__dots button'));
    var core = document.getElementById('ch-core');
    var label = core.querySelector('.hs-core__label b');
    var cur = 0;
    var pick = function (i) {
      if (i === cur) return;
      cur = i;
      chCards.forEach(function (c, k) { c.classList.toggle('is-active', k === i); c.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); d.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      var topic = chCards[i].getAttribute('data-topic');
      if (reduce) { label.textContent = topic; return; }
      core.classList.add('is-swapping');
      setTimeout(function () { label.textContent = topic; core.classList.remove('is-swapping'); }, 260);
    };
    var hoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    chCards.forEach(function (c, k) {
      c.addEventListener('click', function () { pick(k); });
      c.addEventListener('focus', function () { pick(k); });
      if (hoverable) c.addEventListener('mouseenter', function () { pick(k); });
    });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { pick(k); }); });
  }
})();
