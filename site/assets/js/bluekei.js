/* BlueKei homepage: small, dependency-free behaviours.
   In Elementor, paste each block into the HTML widget of its section, or load this file once site-wide. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

  /* Mobile menu */
  var menu = document.getElementById("bk-menu");
  var openBtn = document.querySelector(".bk-header .bk-burger");
  var closeBtn = document.querySelector(".bk-menu__close");
  /* Lift the menu out of the hero so no section's stacking context can cover it */
  if (menu && menu.parentNode !== document.body) document.body.appendChild(menu);
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    (open ? closeBtn : openBtn).focus();
  }
  if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  if (menu) {
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });
  }

  /* Hero: full-bleed photo per "How we work" step, thumbnails swap it.
     Autoplay advances when the active thumb's progress line finishes (CSS),
     pauses on hover / keyboard focus / off screen / hidden tab. */
  var steps = [
    ["Assess", "We review your process, tools and team against what your programme needs. You get a gap list and a costed roadmap."],
    ["Pilot", "We prove the approach on one live subsystem, so you see results before you scale."],
    ["Implement", "We roll the practice out across teams and programmes, with the models, templates and tool links in place."],
    ["Train", "Your engineers learn on their own work, so the practice keeps running after we step back."]
  ];
  var hero = document.querySelector(".bk-hero--photo");
  if (hero) {
    var thumbs = hero.querySelectorAll(".bk-thumb");
    var photos = hero.querySelectorAll(".bk-hero__img");
    var stepText = hero.querySelector(".bk-step-text");
    var how = hero.querySelector(".bk-hero__how");
    var current = 0;
    var pick = function (i) {
      if (i === current) return;
      current = i;
      thumbs.forEach(function (b, n) { b.setAttribute("aria-pressed", n === i ? "true" : "false"); });
      photos.forEach(function (im) { im.classList.toggle("is-on", Number(im.dataset.step) === i); });
      if (stepText) {
        stepText.innerHTML = "<strong>How we work: " + steps[i][0] + ".</strong> " + steps[i][1];
        stepText.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 200, easing: EASE_OUT });
      }
    };
    thumbs.forEach(function (b) {
      b.addEventListener("click", function () { pick(Number(b.dataset.step)); });
      /* The progress line ending is the autoplay tick */
      b.querySelector(".bk-thumb__bar").addEventListener("animationend", function () {
        if (b.getAttribute("aria-pressed") === "true") pick((current + 1) % steps.length);
      });
    });
    if (!reduce) {
      hero.classList.add("is-auto");
      var hover = false, focus = false, seen = true;
      var sync = function () { hero.classList.toggle("is-paused", hover || focus || !seen || document.hidden); };
      how.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hover = true; sync(); } });
      how.addEventListener("pointerleave", function () { hover = false; sync(); });
      how.addEventListener("focusin", function () { focus = !!how.querySelector(":focus-visible"); sync(); });
      how.addEventListener("focusout", function () { focus = false; sync(); });
      document.addEventListener("visibilitychange", sync);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { seen = en[0].isIntersecting; sync(); }, { threshold: 0.35 }).observe(hero);
      }
    }
  }

  /* What's new filter */
  var filters = document.querySelectorAll(".bk-filter");
  var cards = document.querySelectorAll(".bk-news .bk-card");
  function filter(kind) {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (kind === "all" || c.dataset.kind === kind) && shown < 3;
      c.hidden = !ok;
      if (!ok) return;
      /* Cards that come in after a filter click fade up, 50ms apart */
      c.animate(
        reduce ? [{ opacity: 0 }, { opacity: 1 }]
               : [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
        { duration: 220, delay: shown * 50, easing: EASE_OUT, fill: "backwards" }
      );
      shown++;
    });
  }
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      filters.forEach(function (x) { x.setAttribute("aria-selected", x === f ? "true" : "false"); });
      filter(f.dataset.filter);
    });
  });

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
    indx.querySelectorAll(".bk-indx__arrow").forEach(function (a) {
      a.addEventListener("click", function () {
        var dir = +a.dataset.dir, next = (active + dir + total) % total;
        go(next, dir > 0);
      });
    });
    render(0);
  }

  /* Service pages: areas stack carousel. --d is each card's place: 0 = active, 1..n-1 = waiting in the stack on the left */
  /* Flow steps: after the entrance, a highlight walks from step to step (pauses on hover, off with reduced motion) */
  document.querySelectorAll("[data-fx]").forEach(function (fx) {
    var steps = fx.querySelectorAll(".bk-fx__step"), n = steps.length, cur = -1, timer = null, hover = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || still) return;
    fx.classList.add("is-armed");
    function go() { if (hover || document.hidden) return; if (cur > -1) steps[cur].classList.remove("is-on"); cur = (cur + 1) % n; steps[cur].classList.add("is-on"); }
    fx.addEventListener("mouseenter", function () { hover = true; });
    fx.addEventListener("mouseleave", function () { hover = false; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          if (!fx.classList.contains("is-in")) { fx.classList.add("is-in"); setTimeout(function () { go(); timer = setInterval(go, 2400); }, n * 160 + 700); }
          else if (!timer) timer = setInterval(go, 2400);
        } else if (timer) { clearInterval(timer); timer = null; }
      });
    }, { threshold: 0.3 });
    io.observe(fx);
  });
  document.querySelectorAll("[data-rd]").forEach(function (rd) {
    var chips = Array.prototype.slice.call(rd.querySelectorAll("[data-rd-i]"));
    var cards = Array.prototype.slice.call(rd.querySelectorAll("[data-rd-card]"));
    var list = rd.querySelector(".bk-rd__list"), rail = rd.querySelector(".bk-rd__rail");
    var n = cards.length, cur = 0, timer = null, paused = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)");
    function place() {
      var c = chips[cur], row = getComputedStyle(list).flexDirection === "row";
      var off = row ? rail.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2) : rail.clientHeight / 2 - (c.offsetTop + c.offsetHeight / 2);
      var box = row ? rail.clientWidth : rail.clientHeight, len = row ? list.scrollWidth : list.scrollHeight, pad = row ? 20 : 64;
      off = len + 2 * pad <= box ? (box - len) / 2 : Math.min(pad, Math.max(box - len - pad, off));
      list.style.transform = row ? "translateX(" + off + "px)" : "translateY(" + off + "px)";
    }
    function go(i) {
      cur = (i + n) % n;
      chips.forEach(function (c, k) { c.setAttribute("aria-pressed", k === cur ? "true" : "false"); });
      cards.forEach(function (c, k) {
        var d = (k - cur + n) % n;
        c.classList.toggle("is-on", d === 0);
        c.classList.toggle("is-side", d === 1 || d === n - 1);
        c.classList.toggle("is-next", d === 1);
        c.classList.toggle("is-prev", d === n - 1 && n > 2);
        if (d === 0) { c.removeAttribute("aria-hidden"); c.inert = false; } else { c.setAttribute("aria-hidden", "true"); c.inert = true; }
      });
      place();
    }
    function tick() { if (!paused && !document.hidden) go(cur + 1); }
    function start() { stop(); if (!still.matches) timer = setInterval(tick, 3200); }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    chips.forEach(function (c, k) { c.addEventListener("click", function () { go(k); start(); }); });
    rd.addEventListener("mouseenter", function () { paused = true; });
    rd.addEventListener("mouseleave", function () { paused = false; });
    rd.addEventListener("focusin", function () { paused = true; });
    rd.addEventListener("focusout", function (e) { if (!rd.contains(e.relatedTarget)) paused = false; });
    rail.addEventListener("scroll", function () { rail.scrollTop = 0; rail.scrollLeft = 0; });
    window.addEventListener("resize", place);
    rd.classList.add("is-ready");
    go(0); start();
  });
  document.querySelectorAll("[data-ast]").forEach(function (ast) {
    var items = Array.prototype.slice.call(ast.querySelectorAll(".bk-ast__item"));
    var n = items.length, cur = 0, status = ast.querySelector("[data-ast-status]");
    ast.classList.add("is-ready");
    function go(k, announce) {
      cur = (k + n) % n;
      items.forEach(function (it, i) {
        var d = (i - cur + n) % n;
        it.style.setProperty("--d", d);
        it.classList.toggle("is-active", d === 0);
        it.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      });
      if (announce && status) status.textContent = "Area " + (cur + 1) + " of " + n + ": " + items[cur].querySelector(".bk-ast__title").textContent;
    }
    ast.querySelector("[data-ast-prev]").addEventListener("click", function () { go(cur - 1, true); });
    ast.querySelector("[data-ast-next]").addEventListener("click", function () { go(cur + 1, true); });
    items.forEach(function (it, i) {
      it.querySelector(".bk-ast__poster").addEventListener("click", function () { if (i !== cur) go(i, true); });
    });
    ast.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1, true); }
    });
    var x0 = null;
    ast.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") x0 = e.clientX; });
    ast.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true);
    });
    go(0, false);
  });

  /* About: cards that open a dialog (recognition, partners). Esc closes natively. */
  document.querySelectorAll("[data-dialog]").forEach(function (btn) {
    var dlg = document.getElementById(btn.dataset.dialog);
    if (!dlg || !dlg.showModal) return;
    btn.addEventListener("click", function () {
      dlg._opener = btn;
      var sel = dlg.querySelector("[data-topic-select]");
      if (sel && btn.dataset.topic) sel.value = btn.dataset.topic;
      dlg.showModal();
    });
    if (dlg._wired) return;
    dlg._wired = true;
    dlg.querySelector(".bk-dialog__close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); }); /* click on the backdrop */
    dlg.addEventListener("close", function () { if (dlg._opener) dlg._opener.focus(); });
  });

  /* "Book a discussion" and Contact links open the shared form in place,
     pre-filled with the service or industry of the page they came from.
     Without JavaScript the link still goes to the home page form. */
  var ct = document.getElementById("dlg-contact");
  if (ct && ct.showModal) {
    var path = location.pathname;
    var SVC = { "systems-engineering-consulting": "Consulting", "/implementation/": "Implementation", "/training/": "Training", "readiness-assessment": "Readiness Assessment", "/hyperkube/": "HyperKube" };
    var IND = { "aerospace-defence": "Aerospace and Defence", "/automotive/": "Automotive", "/space/": "Space", "rail-metro": "Rail and Metro", "/medtech/": "MedTech" };
    var pick = function (map) { for (var k in map) if (path.indexOf(k) > -1) return map[k]; return ""; };
    var ctOpener = null;
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href$="index.html#contact"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      ctOpener = a;
      var f = ct.querySelector("form");
      if (f.classList.contains("is-sent")) { f.reset(); f.classList.remove("is-sent"); f.querySelector("button[type=submit]").disabled = false; }
      ct.querySelector("[data-ct-service]").value = a.dataset.service || pick(SVC);
      ct.querySelector("[data-ct-industry]").value = pick(IND);
      ct.querySelector("[data-ct-page]").value = document.title;
      ct.showModal();
      ct.querySelector("input[name=name]").focus();
    });
    ct.querySelector(".bk-dialog__close").addEventListener("click", function () { ct.close(); });
    ct.addEventListener("click", function (e) { if (e.target === ct) ct.close(); });
    ct.addEventListener("close", function () { if (ctOpener) ctOpener.focus(); });
  }

  /* About: arc timeline. Setting --i turns the ring (CSS animates it). */
  var arc = document.querySelector(".bk-arc");
  if (arc) {
    var years = JSON.parse(arc.dataset.years), alts = JSON.parse(arc.dataset.alts);
    var pts = arc.querySelectorAll(".bk-arc__pt");
    var tpanels = arc.querySelectorAll(".bk-arc__panel");
    var nowB = arc.querySelector(".bk-arc__now b"), nowS = arc.querySelector(".bk-arc__now small");
    var ph = { prev: arc.querySelector(".bk-arc__ph--prev"), now: arc.querySelector(".bk-arc__ph--now"), next: arc.querySelector(".bk-arc__ph--next") };
    var arrows = arc.querySelectorAll(".bk-arc__arrow[data-dir]");
    var imgBase = ph.now.querySelector("img").getAttribute("src").replace(/tl-\d+\.jpg$/, "");
    var at = parseInt(getComputedStyle(arc).getPropertyValue("--i"), 10) || 0;

    function setPhoto(fig, k, alt) {
      var img = fig.querySelector("img");
      fig.classList.toggle("is-empty", k < 0 || k >= years.length);
      if (k < 0 || k >= years.length) return;
      var src = imgBase + "tl-" + years[k] + ".jpg";
      if (img.getAttribute("src") === src) return;
      img.setAttribute("src", src);
      img.alt = alt ? alts[k] : "";
      if (!reduce && img.animate) img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease-out" });
    }
    function show(k) {
      k = Math.max(0, Math.min(years.length - 1, k));
      at = k;
      arc.style.setProperty("--i", k);
      pts.forEach(function (p, j) {
        p.classList.toggle("is-on", j === k);
        p.classList.toggle("is-far", Math.abs(j - k) > 3);
        if (j === k) p.setAttribute("aria-current", "true"); else p.removeAttribute("aria-current");
        p.tabIndex = Math.abs(j - k) > 3 ? -1 : 0;
      });
      tpanels.forEach(function (p, j) {
        var on = j === k;
        if (on && p.hidden) {
          p.hidden = false;
          if (!reduce && p.animate) p.animate([{ opacity: 0, transform: "translate(-50%, 8px)" }, { opacity: 1, transform: "translate(-50%, 0)" }], { duration: 320, delay: 200, easing: EASE_OUT, fill: "backwards" });
        } else if (!on) p.hidden = true;
      });
      var changed = nowB.textContent !== years[k];
      nowB.textContent = years[k];
      nowS.innerHTML = pts[k].querySelector("small").innerHTML;
      if (changed && !reduce && nowB.animate) nowB.parentNode.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: 280, easing: "ease-out", fill: "backwards" });
      setPhoto(ph.prev, k - 1, false); setPhoto(ph.now, k, true); setPhoto(ph.next, k + 1, false);
      arrows[0].disabled = k === 0; arrows[1].disabled = k === years.length - 1;
    }
    pts.forEach(function (p, j) { p.addEventListener("click", function () { show(j); }); });
    arrows.forEach(function (a) { a.addEventListener("click", function () { show(at + +a.dataset.dir); }); });
    arc.addEventListener("keydown", function (e) {
      if (!e.target.closest(".bk-arc__pt")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault(); show(at + (e.key === "ArrowRight" ? 1 : -1)); pts[at].focus({ preventScroll: true });
      }
    });
    /* Swipe on touch screens */
    var sx = null, stage = arc.querySelector(".bk-arc__stage");
    stage.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") sx = e.clientX; });
    stage.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
    });
    show(at);

    /* Autoplay: next year every few seconds, looping. Pauses on hover, keyboard focus,
       when off screen or the tab is hidden, and when the visitor presses pause.
       Off for visitors who ask for reduced motion. */
    var delay = +arc.dataset.autoplay || 0;
    var playBtn = arc.querySelector(".bk-arc__play");
    var timer = null, userPaused = reduce, hovering = false, focused = false, visible = false;
    var ringC = arc.querySelector(".bk-arc__ring-prog circle");
    arc.style.setProperty("--bk-arc-delay", delay + "ms");
    function restartRing() { /* restart the progress ring animation */
      arc.classList.remove("is-running"); void ringC.getBoundingClientRect(); arc.classList.add("is-running");
    }
    function tick() { show(at + 1 < years.length ? at + 1 : 0); restartRing(); }
    function sync() {
      var run = delay && !userPaused && !hovering && !focused && visible && !document.hidden;
      arc.classList.toggle("is-paused", !run);
      if (run && !timer) {
        restartRing();
        timer = setInterval(tick, delay);
      } else if (!run && timer) { clearInterval(timer); timer = null; }
      playBtn.setAttribute("aria-label", userPaused ? "Play timeline" : "Pause timeline");
      playBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
    }
    if (delay) {
      arc.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hovering = true; sync(); } });
      arc.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hovering = false; sync(); } });
      arc.addEventListener("focusin", function (e) { if (e.target !== playBtn && e.target.matches(":focus-visible")) { focused = true; sync(); } });
      arc.addEventListener("focusout", function () { setTimeout(function () { var a = document.activeElement; focused = arc.contains(a) && a !== playBtn && a.matches(":focus-visible"); sync(); }); });
      playBtn.addEventListener("click", function () { userPaused = !userPaused; sync(); });
      /* A manual choice restarts the wait, so the arc doesn't jump right after a click */
      arc.addEventListener("click", function (e) { if (timer && !e.target.closest(".bk-arc__play")) { clearInterval(timer); timer = null; sync(); } });
      document.addEventListener("visibilitychange", sync);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; sync(); }, { threshold: 0.35 }).observe(arc);
      } else { visible = true; }
      sync();
    } else if (playBtn) { playBtn.hidden = true; }
  }

  /* About: leadership spotlight. Tabs (avatar strip) and arrows switch the profile. */
  var spot = document.querySelector(".bk-spot");
  if (spot) {
    var sTabs = spot.querySelectorAll(".bk-spot__tab"), sSlides = spot.querySelectorAll(".bk-spot__slide"), sAt = 0;
    function spotShow(k, focusTab) {
      k = (k + sTabs.length) % sTabs.length;
      if (k === sAt) return;
      var dir = k > sAt ? 1 : -1;
      sAt = k;
      sTabs.forEach(function (t, j) { t.setAttribute("aria-selected", j === k ? "true" : "false"); t.tabIndex = j === k ? 0 : -1; });
      sSlides.forEach(function (sl, j) { sl.hidden = j !== k; });
      if (focusTab) sTabs[k].focus();
      if (!reduce && sSlides[k].animate) {
        sSlides[k].querySelector(".bk-spot__copy").animate([{ opacity: 0, transform: "translateX(" + 16 * dir + "px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: EASE_OUT });
        sSlides[k].querySelector(".bk-spot__photo").animate([{ opacity: 0, transform: "scale(1.03)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: EASE_OUT });
      }
    }
    sTabs.forEach(function (t, j) { t.addEventListener("click", function () { spotShow(j); }); });
    spot.querySelectorAll(".bk-spot__arrow").forEach(function (a) { a.addEventListener("click", function () { spotShow(sAt + +a.dataset.dir); }); });
    spot.querySelector(".bk-spot__strip").addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); spotShow(sAt + (e.key === "ArrowRight" ? 1 : -1), true); }
    });
  }

  /* About: expanding cards. Hover (mouse), focus or tap opens a card; it stays open until another one opens. */
  document.querySelectorAll(".bk-xp").forEach(function (row) {
    var cards = row.querySelectorAll(".bk-xp__card");
    function open(c) {
      if (c.classList.contains("is-on")) return;
      cards.forEach(function (x) { var on = x === c; x.classList.toggle("is-on", on); x.setAttribute("aria-expanded", on ? "true" : "false"); });
    }
    cards.forEach(function (c) {
      c.addEventListener("click", function () { open(c); });
      c.addEventListener("focus", function () { open(c); });
      c.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") open(c); });
    });
  });

  /* Forms (contact, demo request, CV, course registration): client-side checks.
     Elementor Pro Form handles the real send. */
  document.querySelectorAll(".bk-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll(".bk-field, .bk-check").forEach(function (f) {
        var el = f.querySelector("input, select, textarea");
        var bad = el && !el.checkValidity();
        f.classList.toggle("is-invalid", !!bad);
        el && el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && ok) { el.focus(); ok = false; }
      });
      if (!ok) return;
      /* No backend in this static build: wire the send in Elementor (Actions After Submit: Email). */
      form.classList.add("is-sent");
      form.querySelector("button[type=submit]").disabled = true;
    });
  });

  /* Filters on listing pages: every group must match (All matches anything).
     Items carry data-<key> values; an empty-state line shows when nothing matches. */
  document.querySelectorAll("[data-filters]").forEach(function (box) {
    var scope = box.parentNode;
    var list = scope.querySelector("[data-items]");
    var empty = scope.querySelector("[data-empty]");
    if (!list) return;
    var items = Array.prototype.slice.call(list.children);
    var state = {};
    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var ok = Object.keys(state).every(function (k) { return state[k] === "all" || (it.getAttribute("data-" + k) || "") === state[k]; });
        it.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    box.querySelectorAll(".bk-fgroup").forEach(function (g) {
      var key = g.getAttribute("data-key");
      state[key] = "all";
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        state[key] = b.getAttribute("data-v");
        apply();
      });
    });
  });

  /* Course dates: the Register button opens the form with that course chosen */
  document.querySelectorAll("[data-course-name]").forEach(function (b) {
    b.addEventListener("click", function () {
      var s = document.querySelector("[data-course-select]");
      if (s) s.value = b.getAttribute("data-course-name");
    });
  });

  /* Services overview: situation selector. Buttons on the left pick the panel on the right. */
  (function () {
    var sel = document.querySelector("[data-sel]");
    if (!sel) return;
    var opts = Array.prototype.slice.call(sel.querySelectorAll(".bk-sel__opt"));
    var panels = Array.prototype.slice.call(sel.querySelectorAll(".bk-sel__panel"));
    sel.classList.add("is-ready");
    var current = -1;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    function pick(i, focus, init) {
      if (i === current && !focus) return;
      current = i;
      opts.forEach(function (o, k) { o.setAttribute("aria-pressed", k === i ? "true" : "false"); });
      panels.forEach(function (p, k) {
        p.classList.toggle("is-on", k === i);
        p.setAttribute("aria-hidden", k === i ? "false" : "true");
        if (k === i) p.removeAttribute("inert"); else p.setAttribute("inert", "");
      });
      if (focus) opts[i].focus();
    }
    /* On narrow screens the panel sits under the list: after a tap, bring it into view */
    function reveal() {
      if (window.innerWidth > 1024) return;
      var st = sel.querySelector(".bk-sel__stage"), r = st.getBoundingClientRect();
      if (r.top > window.innerHeight - 160) st.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }
    opts.forEach(function (o, i) {
      o.addEventListener("click", function () { pick(i, false); reveal(); });
      /* Desktop: hovering or tabbing to a situation shows its answer straight away */
      if (canHover) o.addEventListener("mouseenter", function () { pick(i, false, true); });
      o.addEventListener("focus", function () { pick(i, false, true); });
      o.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % opts.length;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + opts.length) % opts.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = opts.length - 1;
        if (n !== null) { e.preventDefault(); pick(n, true); }
      });
    });
    pick(0, false, true);
  })();

  /* Lists marked data-pop: items pop in one by one when they scroll into view */
  (function () {
    var lists = document.querySelectorAll("[data-pop]");
    if (!lists.length || reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.35 });
    lists.forEach(function (l) { l.classList.add("is-armed"); io.observe(l); });
  })();

  /* Industry carousel (Services overview): curved row of cards, the centre one is active */
  (function () {
    var wk = document.querySelector("[data-wk]");
    if (!wk) return;
    var items = Array.prototype.slice.call(wk.querySelectorAll(".bk-wk__item"));
    var prev = wk.querySelector("[data-wk-prev]"), next = wk.querySelector("[data-wk-next]");
    var cur = Math.floor(items.length / 2);
    wk.classList.add("is-ready");
    function go(n) {
      cur = Math.max(0, Math.min(items.length - 1, n));
      items.forEach(function (it, i) {
        var d = i - cur, ad = Math.abs(d);
        it.style.setProperty("--d", d);
        it.style.setProperty("--ad", ad);
        it.style.setProperty("--op", ad > 3 ? 0 : 1);
        it.classList.toggle("is-active", d === 0);
      });
      prev.disabled = cur === 0;
      next.disabled = cur === items.length - 1;
    }
    prev.addEventListener("click", function () { go(cur - 1); });
    next.addEventListener("click", function () { go(cur + 1); });
    items.forEach(function (it, i) {
      var a = it.querySelector("a");
      /* A side card comes to the centre first; the centre card follows its link */
      a.addEventListener("click", function (e) { if (i !== cur) { e.preventDefault(); go(i); } });
      /* Keyboard focus brings the card to the centre (mouse clicks are handled above) */
      a.addEventListener("focus", function () { if (a.matches(":focus-visible")) go(i); });
    });
    /* Swipe on touch screens */
    var x0 = null;
    wk.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") x0 = e.clientX; });
    wk.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
    });
    wk.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); items[cur].querySelector("a").focus(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); items[cur].querySelector("a").focus(); }
    });
    go(cur);
    /* Slow auto-scroll from the middle card; pauses on hover, focus or when off screen, loops back to the start */
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var hold = false, seen = false, timer = null;
      var tick = function () {
        if (hold || !seen) return;
        wk.classList.add("is-auto");
        go(cur === items.length - 1 ? 0 : cur + 1);
      };
      var restart = function () { clearInterval(timer); timer = setInterval(tick, 3600); };
      wk.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hold = true; });
      wk.addEventListener("pointerleave", function () { hold = false; });
      wk.addEventListener("focusin", function () { hold = true; });
      wk.addEventListener("focusout", function () { hold = false; });
      ["click", "pointerdown", "keydown"].forEach(function (ev) {
        wk.addEventListener(ev, function () { wk.classList.remove("is-auto"); restart(); }, true);
      });
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; }, { threshold: 0.4 }).observe(wk);
      else seen = true;
      restart();
    }
  })();

  /* Header submenus: hover opens them with a mouse (CSS); the chevron button
     toggles them for touch and keyboard. Escape or a click outside closes. */
  (function () {
    var dds = document.querySelectorAll("[data-dd]");
    if (!dds.length) return;
    function close(dd, focus) {
      dd.classList.remove("is-open");
      var b = dd.querySelector(".bk-dd__btn");
      b.setAttribute("aria-expanded", "false");
      if (focus) b.focus();
    }
    dds.forEach(function (dd) {
      var btn = dd.querySelector(".bk-dd__btn");
      btn.addEventListener("click", function () {
        var open = !dd.classList.contains("is-open");
        dds.forEach(function (o) { if (o !== dd) close(o); });
        dd.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      dd.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && dd.classList.contains("is-open")) { e.stopPropagation(); close(dd, true); }
      });
      dd.addEventListener("focusout", function (e) {
        if (!dd.contains(e.relatedTarget)) close(dd);
      });
    });
    document.addEventListener("click", function (e) {
      dds.forEach(function (dd) { if (!dd.contains(e.target)) close(dd); });
    });
  })();
  /* Article: reading progress, contents highlight, share links. Case study: diagram reveal. */
  (function () {
    var bar = document.querySelector(".bk-art-progress span");
    var body = document.querySelector(".bk-art__body");
    if (bar && body) {
      var tick = function () {
        var r = body.getBoundingClientRect();
        var total = r.height - window.innerHeight;
        var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
        bar.style.setProperty("--p", p.toFixed(3));
      };
      window.addEventListener("scroll", tick, { passive: true });
      tick();
    }
    var tocLinks = [].slice.call(document.querySelectorAll(".bk-toc a"));
    if (tocLinks.length && "IntersectionObserver" in window) {
      var byId = {};
      tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && byId[e.target.id]) {
            tocLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
            byId[e.target.id].setAttribute("aria-current", "true");
          }
        });
      }, { rootMargin: "0px 0px -70% 0px" });
      Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    }
    var li = document.querySelector('.bk-share a[aria-label="Share on LinkedIn"]');
    if (li) { li.href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(location.href); li.target = "_blank"; li.rel = "noopener"; }
    var copy = document.querySelector("[data-copy]");
    if (copy) copy.addEventListener("click", function () {
      var done = function () { copy.textContent = "Link copied"; setTimeout(function () { copy.textContent = "Copy link"; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, function () {}); 
    });
    var fig = document.querySelector(".bk-cs-diagram");
    if (fig) {
      if (!("IntersectionObserver" in window)) fig.classList.add("is-in");
      else new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { fig.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.35 }).observe(fig);
    }
  })();
  /* Animated heading words ("Our services", "in practice"): letters rise in when in view */
  (function () {
    document.querySelectorAll(".bk-ours__word, .bk-aword").forEach(function (w) {
      if (!("IntersectionObserver" in window)) { w.classList.add("is-in"); return; }
      w.classList.add("is-armed");
      new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { w.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.6 }).observe(w);
    });
  })();
  /* Training courses: track tabs, search, audience filter, phone accordions, details dialog */
  document.querySelectorAll("[data-cx]").forEach(function (box) {
    var cards = Array.prototype.slice.call(box.querySelectorAll(".bk-cx__card"));
    var groups = Array.prototype.slice.call(box.querySelectorAll(".bk-cx__group"));
    var tabs = box.querySelectorAll("[data-cx-tab]");
    var q = box.querySelector("[data-cx-q]"), aud = box.querySelector("[data-cx-aud]");
    var count = box.querySelector("[data-cx-count]"), empty = box.querySelector("[data-cx-empty]");
    var phone = window.matchMedia("(max-width: 720px)");
    var track = "all";
    function apply() {
      var words = (q.value || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
      var a = aud.value, shown = 0;
      var useTrack = !phone.matches;
      cards.forEach(function (c) {
        var ok = (!useTrack || track === "all" || c.dataset.track === track) && (a === "all" || c.dataset.aud === a)
          && words.every(function (w) { return c.dataset.find.indexOf(w) > -1; });
        c.hidden = !ok;
        if (ok) shown++;
      });
      var narrowed = words.length > 0 || a !== "all";
      groups.forEach(function (g) {
        var any = g.querySelector(".bk-cx__card:not([hidden])");
        g.hidden = !any;
        if (narrowed && any) setOpen(g, true);
      });
      empty.hidden = shown > 0;
      count.textContent = shown === cards.length ? cards.length + " courses" : shown + " of " + cards.length + " courses";
    }
    function setOpen(g, on) {
      var b = g.querySelector(".bk-cx__acc");
      b.setAttribute("aria-expanded", on ? "true" : "false");
      g.classList.toggle("is-shut", !on);
    }
    groups.forEach(function (g) {
      var b = g.querySelector(".bk-cx__acc");
      setOpen(g, b.getAttribute("aria-expanded") === "true");
      b.addEventListener("click", function () { setOpen(g, b.getAttribute("aria-expanded") !== "true"); });
    });
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        track = t.dataset.cxTab;
        tabs.forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
        apply();
      });
    });
    q.addEventListener("input", apply);
    aud.addEventListener("change", apply);
    if (phone.addEventListener) phone.addEventListener("change", apply);
    apply();

    var dlg = document.getElementById("dlg-course");
    if (!dlg || !dlg.showModal) return;
    var dh = dlg.querySelector("#dlg-course-h"), dimg = dlg.querySelector("[data-cx-dimg]"), dtext = dlg.querySelector("[data-cx-dtext]");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cx-open]");
      if (!b) return;
      var tpl = document.getElementById(b.dataset.cxOpen + "-d");
      var im = b.querySelector("img");
      dh.textContent = b.querySelector(".bk-cx__title").textContent;
      dimg.src = im.currentSrc || im.src; dimg.alt = im.alt;
      dtext.replaceChildren(tpl.content.cloneNode(true));
      dlg._opener = b;
      dlg.showModal();
    });
    dlg.querySelector(".bk-dialog__close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (dlg._opener) dlg._opener.focus(); });
  });
  /* About: swipeable client quote cards. Arrows and dots move one card; the dot follows the swipe. */
  document.querySelectorAll("[data-av-qslide]").forEach(function (box) {
    var track = box.querySelector(".bk-av-qslide__track"), cards = track.children;
    var dots = box.querySelectorAll(".bk-av-qslide__dots button");
    function cur() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) { i = (i + cards.length) % cards.length; track.scrollTo({ left: i * track.clientWidth }); }
    function mark() { var k = cur(); dots.forEach(function (d, j) { if (j === k) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); }); }
    box.querySelectorAll(".bk-av-qslide__btn").forEach(function (b) { b.addEventListener("click", function () { go(cur() + +b.getAttribute("data-dir")); }); });
    dots.forEach(function (d, j) { d.addEventListener("click", function () { go(j); }); });
    track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(cur() + (e.key === "ArrowRight" ? 1 : -1)); } });
    var tm; track.addEventListener("scroll", function () { clearTimeout(tm); tm = setTimeout(mark, 60); });
  });
  /* Case studies v2: search box plus industry tiles filter the story cards */
  document.querySelectorAll("[data-cv-find]").forEach(function (panel) {
    var list = document.querySelector("[data-cv-items]");
    if (!list) return;
    var items = Array.prototype.slice.call(list.children);
    var empty = document.querySelector("[data-cv-empty]"), count = document.querySelector("[data-cv-count]");
    var q = panel.querySelector("[data-cv-q]"), tiles = panel.querySelectorAll(".bk-cv-tile"), ind = "all";
    function apply() {
      var words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean), shown = 0;
      items.forEach(function (it) {
        var txt = it.getAttribute("data-text") || "";
        var ok = (ind === "all" || it.getAttribute("data-industry") === ind) && words.every(function (w) { return txt.indexOf(w) > -1; });
        it.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (count) count.textContent = shown === items.length ? "Showing all " + shown + " stories" : "Showing " + shown + " of " + items.length + " stories";
    }
    tiles.forEach(function (b) {
      b.addEventListener("click", function () {
        ind = b.getAttribute("data-v");
        tiles.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        apply();
      });
    });
    q.addEventListener("input", apply);
    panel.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault(); apply();
      var first = items.filter(function (it) { return !it.hidden; })[0];
      (first || empty).scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    });
  });
  /* About v2: video card opens a YouTube player in a dialog; the iframe loads only on open and is removed on close */
  document.querySelectorAll("[data-av-video]").forEach(function (btn) {
    var dlg = document.getElementById("dlg-av-video");
    if (!dlg || !dlg.showModal) return;
    var box = dlg.querySelector("[data-av-frame]");
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + btn.dataset.avVideo + "?autoplay=1&rel=0";
      f.title = dlg.querySelector("h3").textContent;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      box.replaceChildren(f);
      dlg.showModal();
    });
    dlg.querySelector(".bk-dialog__close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { box.replaceChildren(); btn.focus(); });
  });
  /* Challenge cards with a pop-up: the card shows image and heading, Read more opens the text */
  document.querySelectorAll("[data-focus-pop]").forEach(function (box) {
    var dlg = document.getElementById("dlg-focus");
    if (!dlg || !dlg.showModal) return;
    var dh = dlg.querySelector("#dlg-focus-h"), dimg = dlg.querySelector("[data-focus-dimg]"), dtext = dlg.querySelector("[data-focus-dtext]");
    box.classList.add("is-pop");
    box.querySelectorAll(".bk-focus__card").forEach(function (card) {
      var btn = card.querySelector(".bk-focus__more");
      btn.hidden = false;
      function open() {
        var im = card.querySelector("img");
        dh.textContent = card.querySelector(".bk-focus__h").textContent;
        dimg.src = im.currentSrc || im.src;
        dtext.textContent = card.querySelector("p").textContent;
        dlg._opener = btn;
        dlg.showModal();
      }
      btn.addEventListener("click", function (e) { e.stopPropagation(); open(); });
      card.addEventListener("click", open);
    });
    dlg.querySelector(".bk-dialog__close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (dlg._opener) dlg._opener.focus(); });
  });
  /* Industry widgets: reveal on scroll, count-up numbers, digital thread toggle,
     tabbed explorers (challenges, standards), lifecycle V. */
  (function () {
    var io = "IntersectionObserver" in window;
    function onView(el, fn, th) {
      if (!io) { fn(); return; }
      new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: th || 0.25 }).observe(el);
    }
    /* Reveal: each block rises in once */
    document.querySelectorAll(".bk-ix-rv").forEach(function (el) {
      if (reduce || !io) { el.classList.add("is-in"); return; }
      el.classList.add("is-pre");
      onView(el, function () { el.classList.add("is-in"); }, 0.15);
    });
    /* Count-up: numbers run once from 0 to their value */
    document.querySelectorAll("[data-ix-count]").forEach(function (el) {
      var end = +el.dataset.ixCount, suffix = el.textContent.replace(/^\d+/, "");
      if (reduce || !end) return;
      el.textContent = "0" + suffix;
      onView(el, function () {
        var t0 = performance.now(), dur = 1400;
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(end * e) + suffix;
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      }, 0.6);
    });
    /* Digital thread: switch between scattered tools and one linked model; plays once on view */
    document.querySelectorAll("[data-ix-thread]").forEach(function (box) {
      var btns = box.querySelectorAll(".bk-ix-th__switch button"), touched = false;
      function set(v) {
        box.dataset.state = v;
        btns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); });
        box.querySelector("[data-cap-a]").hidden = v !== "a";
        box.querySelector("[data-cap-b]").hidden = v !== "b";
      }
      btns.forEach(function (b) { b.addEventListener("click", function () { touched = true; set(b.dataset.v); }); });
      if (reduce) return;
      onView(box, function () { setTimeout(function () { if (!touched) set("b"); }, 1600); }, 0.5);
    });
    /* Tabs (challenge explorer, standards map): click or arrow keys */
    document.querySelectorAll("[data-ix-tabs]").forEach(function (box) {
      var tabs = [].slice.call(box.querySelectorAll('[role="tab"]'));
      function pick(i, focus) {
        tabs.forEach(function (t, k) {
          var on = k === i, panel = document.getElementById(t.getAttribute("aria-controls"));
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
          if (panel.hidden === on) {
            panel.hidden = !on;
            if (on && !reduce) { panel.classList.remove("is-swap"); void panel.offsetWidth; panel.classList.add("is-swap"); }
          }
        });
        if (focus) tabs[i].focus();
        if (tabs[i].scrollIntoView && tabs[i].parentElement.scrollWidth > tabs[i].parentElement.clientWidth) tabs[i].scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { pick(i, false); });
        t.addEventListener("keydown", function (e) {
          var n = tabs.length, j = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
          if (j === undefined) return;
          e.preventDefault(); pick((j + n) % n, true);
        });
      });
    });
    /* Lifecycle V: draw on view, pick a stage */
    document.querySelectorAll("[data-ix-vee]").forEach(function (box) {
      var nodes = box.querySelectorAll(".bk-ix-v__node"), panels = box.querySelectorAll(".bk-ix-v__panel");
      /* Auto-advance every 3 seconds once in view; stops for good when someone picks a stage, pauses on hover or focus */
      var timer = null, k = 0, stopped = reduce, paused = false;
      function tick() { if (stopped || paused) return; k = (k + 1) % nodes.length; show(nodes[k]); }
      function start() { if (stopped || timer) return; box.classList.add("is-auto"); timer = setInterval(tick, 3000); }
      function stop() { stopped = true; clearInterval(timer); timer = null; box.classList.remove("is-auto"); }
      if (reduce) box.classList.add("is-in"); else onView(box, function () { box.classList.add("is-in"); start(); }, 0.35);
      box.addEventListener("pointerenter", function () { paused = true; box.classList.remove("is-auto"); });
      box.addEventListener("pointerleave", function () { paused = false; if (timer) box.classList.add("is-auto"); });
      box.addEventListener("focusin", function () { paused = true; box.classList.remove("is-auto"); });
      box.addEventListener("focusout", function () { paused = false; if (timer) box.classList.add("is-auto"); });
      function show(n) {
        nodes.forEach(function (m) { m.setAttribute("aria-pressed", m === n ? "true" : "false"); });
        panels.forEach(function (p) {
          var on = p.dataset.k === n.dataset.k;
          p.hidden = !on;
          if (on && !reduce) { p.classList.remove("is-swap"); void p.offsetWidth; p.classList.add("is-swap"); }
        });
        /* restart the progress ring */
        if (box.classList.contains("is-auto")) { box.classList.remove("is-auto"); void box.offsetWidth; box.classList.add("is-auto"); }
      }
      nodes.forEach(function (n, i) {
        n.addEventListener("click", function (e) { if (e.isTrusted) stop(); k = i; show(n); });
      });
    });
  })();
  /* Industry people cards: tap toggles the bubble and flip on touch screens; Escape closes */
  document.querySelectorAll("[data-pp] .bk-pp__item").forEach(function (it, _, all) {
    it.addEventListener("click", function () {
      var open = !it.classList.contains("is-open");
      all.forEach(function (o) { o.classList.remove("is-open"); });
      if (open) it.classList.add("is-open");
    });
    it.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") it.classList.remove("is-open"); });
    it.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); it.click(); }
      if (e.key === "Escape") { it.classList.remove("is-open"); it.blur(); }
    });
  });
  /* Consulting people picker: one open at a time; hover opens on desktop, click or tap anywhere */
  document.querySelectorAll("[data-wp]").forEach(function (box) {
    var items = box.querySelectorAll(".bk-wp__item"), fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    function open(it, toggle) {
      var was = it.classList.contains("is-open");
      items.forEach(function (o) { o.classList.remove("is-open"); o.querySelector(".bk-wp__btn").setAttribute("aria-expanded", "false"); });
      if (toggle && was && !fine.matches) return;
      it.classList.add("is-open"); it.querySelector(".bk-wp__btn").setAttribute("aria-expanded", "true");
    }
    items.forEach(function (it) {
      it.querySelector(".bk-wp__btn").addEventListener("click", function () { open(it, true); });
      it.addEventListener("mouseenter", function () { if (fine.matches) open(it); });
    });
  });
})();

/* Swipe rows (About: journey and team): arrows move the row by one card; they switch off at the ends. */
(function () {
  document.querySelectorAll("[data-sw]").forEach(function (sw) {
    var track = sw.querySelector(".bk-sw__track");
    var btns = sw.querySelectorAll(".bk-sw__btn");
    if (!track) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function step() {
      var item = track.querySelector(".bk-sw__item");
      if (!item) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item.getBoundingClientRect().width + gap;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      btns.forEach(function (b) {
        var d = +b.getAttribute("data-dir");
        b.disabled = d < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max;
      });
      sw.classList.toggle("is-static", max <= 0);
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        track.scrollBy({ left: +b.getAttribute("data-dir") * step(), behavior: reduce ? "auto" : "smooth" });
      });
    });
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
})();
