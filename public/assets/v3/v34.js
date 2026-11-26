/* TravelVista V3.4 — premium polish: scroll reveal, back-to-top progress ring, magnetic buttons.
   Loaded after site.js / v2.js / v3.js. Everything here is optional: without it the page is complete. */
(function () {
  "use strict";
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. sections rise into view as you scroll ---------- */
  // Only elements that no other script animates, and only those below the first screen.
  if (!reduce && "IntersectionObserver" in window) {
    var SEL = [
      ".v-faq-i", ".v-faq-side", ".v-tabs", ".v-tp-panel.on", ".v-tp",
      ".v3-chap-text", ".v3-facts > *", ".v3-aboutt-grid > :not(.v3-fig)", ".v3-approach > *",
      ".v3-cta-in > *", ".v-foot-top", ".v-foot-grid > *", ".v-foot-legal",
      ".tv-destination-copy > *", ".tv-destination-next .v-wrap > *"
    ].join(",");
    var SKIP = ".v3-anim, .v-reveal, .rv, .v3-mask, .v3-hero, .v-hero";
    var vh = window.innerHeight;
    var els = $$(SEL).filter(function (el) {
      if (el.closest(SKIP) || el.querySelector(".v3-anim, .v-reveal, .v3-mask")) return false;
      var r = el.getBoundingClientRect();
      return r.top > vh * 0.92;
    });
    if (els.length) {
      document.documentElement.classList.add("tv4-js");
      els.forEach(function (el) {
        var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return els.indexOf(c) > -1; });
        el.style.setProperty("--tv4-d", Math.min(sibs.indexOf(el), 5) * 90 + "ms");
        el.classList.add("tv4-rise");
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("tv4-in");
          io.unobserve(en.target);
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.06 });
      els.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- 2. back-to-top: a gold ring fills as you read ---------- */
  var top = document.querySelector(".to-top");
  if (top && !top.querySelector(".tv4-ring")) {
    var NS = "http://www.w3.org/2000/svg", C = 157.08; // 2πr, r = 25
    var ring = document.createElementNS(NS, "svg");
    ring.setAttribute("class", "tv4-ring"); ring.setAttribute("viewBox", "0 0 54 54"); ring.setAttribute("aria-hidden", "true");
    ring.innerHTML = '<circle class="tv4-track" cx="27" cy="27" r="25"/><circle class="tv4-fill" cx="27" cy="27" r="25"/>';
    top.insertBefore(ring, top.firstChild);
    var fill = ring.querySelector(".tv4-fill"), ticking = false;
    var update = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(Math.max(window.scrollY / h, 0), 1) : 0;
      fill.style.strokeDashoffset = String(C * (1 - pct));
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- 3. buttons lean gently toward the cursor ---------- */
  if (finePointer && !reduce) {
    $$(".v3-btn, .v-btn, .v-nav-cta").forEach(function (b) {
      var raf = 0;
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        var y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          b.style.setProperty("--mx", (x * 5).toFixed(2) + "px");
          b.style.setProperty("--my", (y * 3).toFixed(2) + "px");
        });
      });
      b.addEventListener("pointerleave", function () {
        cancelAnimationFrame(raf);
        b.style.setProperty("--mx", "0px"); b.style.setProperty("--my", "0px");
      });
    });
  }
})();
