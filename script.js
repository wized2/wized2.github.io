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

    var links = document.querySelectorAll("[data-dialog]");
    Array.prototype.forEach.call(links, function (a) {
      var d = document.getElementById(a.getAttribute("data-dialog"));
      if (!d || typeof d.showModal !== "function") return;
      a.addEventListener("click", function (e) { e.preventDefault(); d.showModal(); });
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    });
  });
})();
