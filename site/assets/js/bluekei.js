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

  /* Hero: How we work stack */
  var steps = [
    ["Assess", "We review your process, tools and team against what your programme needs. You get a gap list and a costed roadmap."],
    ["Pilot", "We prove the approach on one live subsystem, so you see results before you scale."],
    ["Implement", "We roll the practice out across teams and programmes, with the models, templates and tool links in place."],
    ["Train", "Your engineers learn on their own work, so the practice keeps running after we step back."]
  ];
  var stepBtns = document.querySelectorAll(".bk-step");
  var layers = document.querySelectorAll(".bk-layer");
  var stepText = document.querySelector(".bk-step-text");
  var current = 0;
  function pick(i) {
    if (i === current) return;
    current = i;
    stepBtns.forEach(function (b, n) { b.setAttribute("aria-pressed", n === i ? "true" : "false"); });
    layers.forEach(function (l) { l.classList.toggle("is-on", Number(l.dataset.step) === i); });
    if (stepText) {
      stepText.innerHTML = "<strong>How we work: " + steps[i][0] + ".</strong> " + steps[i][1];
      /* Short crossfade so the line doesn't jump when the step changes */
      stepText.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 200, easing: EASE_OUT });
    }
  }
  stepBtns.forEach(function (b) {
    var i = Number(b.dataset.step);
    b.addEventListener("click", function () { pick(i); });
    b.addEventListener("mouseenter", function () { pick(i); });
  });
  layers.forEach(function (l) {
    var i = Number(l.dataset.step);
    l.addEventListener("mouseenter", function () { pick(i); });
    l.addEventListener("click", function () { pick(i); });
  });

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

  /* About: cards that open a dialog (recognition, partners). Esc closes natively. */
  document.querySelectorAll("[data-dialog]").forEach(function (btn) {
    var dlg = document.getElementById(btn.dataset.dialog);
    if (!dlg || !dlg.showModal) return;
    btn.addEventListener("click", function () { dlg.showModal(); });
    dlg.querySelector(".bk-dialog__close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); }); /* click on the backdrop */
    dlg.addEventListener("close", function () { btn.focus(); });
  });

  /* Contact form: client-side checks. Elementor Pro Form handles the real send. */
  var form = document.querySelector(".bk-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll(".bk-field").forEach(function (f) {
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
  }
})();
