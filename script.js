(function () {
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  function current() {
    var t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return media && media.matches ? "light" : "dark";
  }

  function paint(btn) {
    var next = current() === "dark" ? "light" : "dark";
    var use = btn.querySelector("use");
    if (use) use.setAttribute("href", next === "light" ? "#i-sun" : "#i-moon");
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  ready(function () {
    var y = document.getElementById("y");
    if (y) y.textContent = String(new Date().getFullYear());

    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      paint(btn);
      btn.addEventListener("click", function () {
        var next = current() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
        paint(btn);
      });
      if (media && media.addEventListener) media.addEventListener("change", function () { paint(btn); });
    }

    var header = document.getElementById("top-bar");
    var mt = document.querySelector(".menu-toggle");
    if (header && mt) {
      var setMenu = function (open) {
        header.classList.toggle("nav-open", open);
        mt.setAttribute("aria-expanded", open ? "true" : "false");
        mt.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        var u = mt.querySelector("use");
        if (u) u.setAttribute("href", open ? "#i-x" : "#i-menu");
      };
      mt.addEventListener("click", function () { setMenu(!header.classList.contains("nav-open")); });
      Array.prototype.forEach.call(header.querySelectorAll(".nav a"), function (a) { a.addEventListener("click", function () { setMenu(false); }); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
      window.addEventListener("resize", function () { if (window.innerWidth > 640) setMenu(false); });
    }
    var links = document.querySelectorAll("[data-dialog]");
    Array.prototype.forEach.call(links, function (a) {
      var d = document.getElementById(a.getAttribute("data-dialog"));
      if (!d || typeof d.showModal !== "function") return;
      a.addEventListener("click", function (e) { e.preventDefault(); d.showModal(); });
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    });
  });
})();
