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
