/* BlueKei homepage style comparison: switcher, hero steps, menu, form preview */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Style switcher: data-style on <html>, kept in the URL and in localStorage */
  var picks = document.querySelectorAll(".hs-switch [data-pick]");
  function setStyle(s, push) {
    root.dataset.style = s;
    picks.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.pick === s ? "true" : "false"); });
    try { localStorage.setItem("bk-home-style", s); } catch (e) {}
    if (push) {
      var u = new URL(location.href); u.searchParams.set("style", s);
      history.replaceState(null, "", u);
    }
    restart();
  }
  picks.forEach(function (b) {
    b.addEventListener("click", function () {
      if (root.dataset.style === b.dataset.pick) return;
      /* Fade the page across the swap so the layout change doesn't jump */
      if (!reduce && document.startViewTransition) {
        document.startViewTransition(function () { setStyle(b.dataset.pick, true); });
      } else {
        setStyle(b.dataset.pick, true);
      }
    });
  });

  /* Hero: photo per "How we work" step. The active thumb's progress line
     ending (CSS animation) is the autoplay tick. */
  var steps = [
    ["Assess", "We review your process, tools and team against what your programme needs."],
    ["Pilot", "We prove the approach on one live subsystem, so you see results before you scale."],
    ["Implement", "We roll the practice out across teams and programmes, with models and templates in place."],
    ["Train", "Your engineers learn on their own work, so the practice keeps running after we step back."]
  ];
  var hero = document.querySelector(".hs-hero");
  var thumbs = hero.querySelectorAll(".hs-thumb");
  var photos = hero.querySelectorAll(".hs-hero__img");
  var stepText = hero.querySelector(".hs-step-text");
  var how = hero.querySelector(".hs-hero__how");
  var current = 0;
  function pick(i) {
    if (i === current) return;
    current = i;
    thumbs.forEach(function (b, n) { b.setAttribute("aria-pressed", n === i ? "true" : "false"); });
    photos.forEach(function (im) { im.classList.toggle("is-on", Number(im.dataset.step) === i); });
    stepText.innerHTML = "<strong>How we work: " + steps[i][0] + ".</strong> " + steps[i][1];
  }
  function restart() {
    /* Re-run the active progress line after a style swap */
    hero.classList.remove("is-auto");
    void hero.offsetWidth;
    if (!reduce) hero.classList.add("is-auto");
  }
  thumbs.forEach(function (b) {
    b.addEventListener("click", function () { pick(Number(b.dataset.step)); });
    b.querySelector(".hs-thumb__bar").addEventListener("animationend", function () {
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

  /* Form: preview only */
  var form = document.querySelector(".hs-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.querySelector(".hs-form__done").hidden = false;
  });

  setStyle(root.dataset.style || "a", false);
})();
