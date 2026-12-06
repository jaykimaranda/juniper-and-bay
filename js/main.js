(function () {
  var nav = document.getElementById("site-nav");
  var header = document.querySelector(".site-header");
  var mq = window.matchMedia("(min-width: 1040px)");

  function syncNav() {
    if (!nav) return;
    if (mq.matches) nav.setAttribute("open", "");
    var open = nav.hasAttribute("open") && !mq.matches;
    document.body.classList.toggle("nav-open", open);
    var label = nav.querySelector(".nav-toggle .sr");
    if (label) label.textContent = open ? "Close menu" : "Menu";
  }

  if (nav) {
    syncNav();
    nav.addEventListener("toggle", syncNav);
    mq.addEventListener("change", function () {
      if (mq.matches) nav.setAttribute("open", "");
      else nav.removeAttribute("open");
      syncNav();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.hasAttribute("open") && !mq.matches) {
        nav.removeAttribute("open");
        var summary = nav.querySelector("summary");
        if (summary) summary.focus();
      }
    });
  }

  function stuck() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 24);
  }
  stuck();
  window.addEventListener("scroll", stuck, { passive: true });

  var map = document.querySelector("[data-map]");
  if (map) {
    var button = map.querySelector("[data-map-load]");
    if (button) {
      button.addEventListener("click", function () {
        var frame = document.createElement("iframe");
        frame.className = "map-frame";
        frame.src = map.getAttribute("data-map-src");
        frame.title = "Google map of Juniper and Bay at 3 Preston Street, Como";
        frame.loading = "lazy";
        frame.referrerPolicy = "no-referrer-when-downgrade";
        frame.setAttribute("allowfullscreen", "");
        var facade = map.querySelector(".map-facade");
        if (facade) facade.replaceWith(frame);
      });
    }
  }

  window.setTimeout(function () {
    document.documentElement.classList.remove("has-motion");
  }, 2800);
})();
