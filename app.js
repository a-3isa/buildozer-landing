(function () {
  "use strict";

  var nav = document.getElementById("nav");
  var burger = document.getElementById("navBurger");
  var langToggle = document.getElementById("langToggle");
  var langLabel = document.getElementById("langLabel");

  // Sticky nav background on scroll.
  function onScroll() {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu.
  if (burger) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Language toggle (EN <-> AR). Swaps text + document direction.
  var lang = "en";
  var i18nNodes = document.querySelectorAll("[data-en]");
  function applyLang(next) {
    lang = next;
    var isAr = lang === "ar";
    document.documentElement.setAttribute("lang", isAr ? "ar" : "en");
    document.body.setAttribute("dir", isAr ? "rtl" : "ltr");
    i18nNodes.forEach(function (node) {
      var val = isAr ? node.getAttribute("data-ar") : node.getAttribute("data-en");
      if (val != null) node.innerHTML = val;
    });
    if (langLabel) langLabel.textContent = isAr ? "English" : "العربية";
  }
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLang(lang === "en" ? "ar" : "en");
    });
  }

  // Scroll-reveal.
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Footer year.
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Download button — no public APK yet; guide the visitor instead of 404ing.
  var dl = document.getElementById("downloadBtn");
  if (dl) {
    dl.addEventListener("click", function (e) {
      e.preventDefault();
      alert(
        lang === "ar"
          ? "إصدار جوجل بلاي قريبًا. تابِعنا للحصول على رابط التحميل."
          : "The Google Play release is coming soon. Check back for the download link."
      );
    });
  }
})();
