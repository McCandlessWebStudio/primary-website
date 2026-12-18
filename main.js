(function () {
  "use strict";
  var EMAIL = "hello@mccandlesswebstudio.com";
  // When Trevor's booking page exists, paste its link here.
  var BOOKING_URL = "";

  // Live previews: each iframe renders the sample at full size, scaled to fit its box.
  var lives = document.querySelectorAll(".live");
  function fit() {
    lives.forEach(function (box) {
      var f = box.querySelector("iframe");
      var w = +box.getAttribute("data-w"), h = +box.getAttribute("data-h");
      var s = box.clientWidth / w;
      f.style.width = w + "px"; f.style.height = h + "px";
      f.style.transform = "scale(" + s + ")";
    });
  }
  fit();
  window.addEventListener("resize", fit);
  if ("ResizeObserver" in window) { var ro = new ResizeObserver(fit); lives.forEach(function (b) { ro.observe(b); }); }

  // Hero stage: the pill tabs bring a trade's sample to the middle.
  var stage = document.getElementById("stage");
  var tabs = document.querySelectorAll(".pill-tabs [role=tab]");
  function show(k) {
    var frames = Array.prototype.slice.call(stage.querySelectorAll(".frame"));
    var mid = frames.filter(function (f) { return f.getAttribute("data-k") === k; })[0];
    var others = frames.filter(function (f) { return f !== mid; });
    mid.className = "frame f-center"; others[0].className = "frame f-left"; others[1].className = "frame f-right";
    tabs.forEach(function (t) { var on = t.getAttribute("data-k") === k; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
    var ifr = mid.querySelector("iframe"); if (ifr.getAttribute("loading")) ifr.removeAttribute("loading");
  }
  tabs.forEach(function (t, i) {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener("click", function () { show(t.getAttribute("data-k")); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); show(n.getAttribute("data-k"));
    });
  });

  // Hero box: carry the business name into the request form.
  var ask = document.getElementById("ask");
  if (ask) ask.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = document.getElementById("ask-in").value.trim();
    var biz = document.getElementById("biz");
    if (v) biz.value = v;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(function () { (v ? document.querySelector('#preview-form [name=name]') : biz).focus({ preventScroll: true }); }, 600);
  });

  if (BOOKING_URL) {
    document.querySelectorAll('[data-placeholder="booking"]').forEach(function (a) { a.href = BOOKING_URL; a.target = "_blank"; a.rel = "noopener"; });
    var note = document.querySelector(".placeholder-note"); if (note) note.remove();
  }

  // Request form: opens the visitor's email app with answers filled in.
  var form = document.getElementById("preview-form"), err = document.getElementById("form-error");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = [];
    ["name", "business", "contact"].forEach(function (n) {
      var el = form.elements[n], miss = !el.value.trim();
      el.setAttribute("aria-invalid", miss ? "true" : "false"); if (miss) bad.push(el);
    });
    if (bad.length) { err.textContent = "Add your name, business name and a way to reach you, then send again."; err.hidden = false; bad[0].focus(); return; }
    err.hidden = true;
    var f = form.elements;
    var body = "Name: " + f.name.value.trim() + "\nBusiness: " + f.business.value.trim() + "\nEmail or phone: " + f.contact.value.trim() + "\nWebsite: " + (f.site.value.trim() || "none") + "\n";
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Free preview for " + f.business.value.trim()) + "&body=" + encodeURIComponent(body);
  });

  var yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
})();
