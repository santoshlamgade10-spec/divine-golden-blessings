(function () {
  "use strict";

  /* ---------- Golden petals ---------- */
  function buildPetals() {
    var host = document.getElementById("petals");
    if (!host) return;
    var total = 12;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < total; i++) {
      var w = 11 + (i % 5) * 1.5;
      var h = w * 1.8;
      var left = (i * 100) / total + (i % 3) * 2;
      var dur = 24 + (i % 8);
      var delay = -(i % 16);
      var rot = (i * 47) % 60 - 30;
      var petal = document.createElement("div");
      petal.className = "golden-petal";
      petal.style.cssText =
        "top:-60px;left:" + left + "%;width:" + w + "px;height:" + h + "px;" +
        "animation:petal-fall " + dur + "s " + delay + "s linear infinite";
      petal.innerHTML =
        '<svg viewBox="0 0 32 32" style="transform:rotate(' + rot + 'deg)">' +
        '<defs><radialGradient id="pg' + i + '" cx="50%" cy="25%" r="75%">' +
        '<stop offset="0%" stop-color="#FFF8DC" stop-opacity="0.52"></stop>' +
        '<stop offset="50%" stop-color="#D4AF37" stop-opacity="0.34"></stop>' +
        '<stop offset="100%" stop-color="#8B6914" stop-opacity="0.12"></stop>' +
        "</radialGradient></defs>" +
        '<path d="M16,2 C22,8 24,22 16,30 C8,22 10,8 16,2 Z" fill="url(#pg' + i + ')"></path>' +
        "</svg>";
      frag.appendChild(petal);
    }
    host.appendChild(frag);
  }

  /* ---------- Mandala background ---------- */
  function petalPath(outer, inner, width) {
    return "M0,-" + outer + " Q" + width + ",-" + inner + " 0,-" + (inner + 22) +
      " Q-" + width + ",-" + inner + " 0,-" + outer + " Z";
  }

  function buildMandala() {
    var host = document.getElementById("mandala");
    if (!host) return;

    var glow = document.createElement("div");
    glow.className = "mandala-glow";
    host.appendChild(glow);

    var outerTicks = "";
    for (var i = 0; i < 36; i++) {
      outerTicks +=
        '<g transform="rotate(' + i * 10 + ')">' +
        '<path d="M0,-338 L6,-292 L-6,-292 Z" fill="url(#mg1)" opacity="0.9"></path>' +
        '<circle cy="-350" r="2.5" fill="#FFF2D6"></circle></g>';
    }
    var outerPetals = "";
    for (var j = 0; j < 18; j++) {
      outerPetals +=
        '<g transform="rotate(' + j * 20 + ')">' +
        '<path d="' + petalPath(283, 252, 30) + '" fill="url(#pf1)" stroke="#D4AF37" stroke-width="0.8" opacity="0.75"></path></g>';
    }
    var outer =
      '<svg viewBox="-360 -360 720 720">' +
      '<defs><linearGradient id="mg1" x1="0" y1="-1" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#FFF2D6"></stop><stop offset="50%" stop-color="#D4AF37"></stop><stop offset="100%" stop-color="#8B6914"></stop>' +
      "</linearGradient>" +
      '<radialGradient id="pf1" cx="0" cy="-0.5" r="1"><stop offset="0%" stop-color="#FFF2D6"></stop><stop offset="100%" stop-color="#8B6914" stop-opacity="0.2"></stop></radialGradient>' +
      "</defs>" +
      '<circle r="340" fill="none" stroke="url(#mg1)" stroke-width="1.2" opacity="0.8"></circle>' +
      '<circle r="322" fill="none" stroke="#D4AF37" stroke-width="0.6" stroke-dasharray="2 6" opacity="0.7"></circle>' +
      '<circle r="300" fill="none" stroke="url(#mg1)" stroke-width="1.6" opacity="0.85"></circle>' +
      outerTicks + outerPetals +
      "</svg>";

    var midTicks = "";
    for (var k = 0; k < 24; k++) {
      midTicks +=
        '<g transform="rotate(' + k * 15 + ')">' +
        '<line x1="0" y1="-190" x2="0" y2="-242" stroke="#D4AF37" stroke-width="1.4" opacity="0.8"></line>' +
        '<circle cy="-250" r="2.2" fill="#FFF2D6"></circle></g>';
    }
    var midDots = "";
    for (var m = 0; m < 48; m++) {
      midDots += '<g transform="rotate(' + m * 7.5 + ')"><circle cy="-200" r="3.2" fill="#D4AF37" opacity="0.6"></circle></g>';
    }
    var mid =
      '<svg viewBox="-260 -260 520 520">' +
      '<circle r="245" fill="none" stroke="#D4AF37" stroke-width="1.4" opacity="0.75"></circle>' +
      '<circle r="215" fill="none" stroke="#D4AF37" stroke-width="0.7" stroke-dasharray="3 4" opacity="0.7"></circle>' +
      '<circle r="190" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.65"></circle>' +
      midTicks + midDots +
      "</svg>";

    var innerPetals = "";
    for (var n = 0; n < 8; n++) {
      innerPetals +=
        '<g transform="rotate(' + n * 45 + ')"><path d="M0,-72 Q44,-110 0,-162 Q-44,-110 0,-72 Z" fill="url(#pf2)" stroke="#D4AF37" stroke-width="1.2" opacity="0.9"></path></g>';
    }
    var inner =
      '<svg viewBox="-170 -170 340 340">' +
      '<defs><radialGradient id="pf2" cx="0" cy="-0.5" r="1"><stop offset="0%" stop-color="#FFF2D6"></stop><stop offset="100%" stop-color="#8B6914" stop-opacity="0.2"></stop></radialGradient></defs>' +
      innerPetals +
      '<circle r="60" fill="none" stroke="#D4AF37" stroke-width="1.2" opacity="0.75"></circle>' +
      '<circle r="44" fill="none" stroke="#D4AF37" stroke-width="0.8" opacity="0.6"></circle>' +
      '<circle r="18" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.75"></circle>' +
      "</svg>";

    var wrapOuter = document.createElement("div");
    wrapOuter.className = "mandala outer";
    wrapOuter.innerHTML = outer;
    var wrapMid = document.createElement("div");
    wrapMid.className = "mandala mid";
    wrapMid.innerHTML = mid;
    var wrapInner = document.createElement("div");
    wrapInner.className = "mandala inner";
    wrapInner.innerHTML = inner;
    host.appendChild(wrapOuter);
    host.appendChild(wrapMid);
    host.appendChild(wrapInner);
  }

  /* ---------- Countdown (target: 11 December 2026, Nepal time) ---------- */
  var NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  function toNepali(num) {
    return String(num).replace(/\d/g, function (d) { return NEPALI_DIGITS[+d]; });
  }
  function pad2(n) { return String(n).padStart(2, "0"); }

  function initCountdown() {
    var root = document.getElementById("countdown");
    if (!root) return;
    var doneMsg = document.getElementById("countdown-done");
    var target = new Date("2026-12-11T00:00:00+05:45").getTime();

    var el = {
      days: root.querySelector('[data-unit="days"]'),
      hours: root.querySelector('[data-unit="hours"]'),
      minutes: root.querySelector('[data-unit="minutes"]'),
      seconds: root.querySelector('[data-unit="seconds"]'),
    };
    var ar = {
      days: root.querySelector('[data-unit-ar="days"]'),
      hours: root.querySelector('[data-unit-ar="hours"]'),
      minutes: root.querySelector('[data-unit-ar="minutes"]'),
      seconds: root.querySelector('[data-unit-ar="seconds"]'),
    };

    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        el.days.textContent = el.hours.textContent = el.minutes.textContent = el.seconds.textContent = "०";
        ar.days.textContent = ar.hours.textContent = ar.minutes.textContent = ar.seconds.textContent = "00";
        if (doneMsg) { root.hidden = true; doneMsg.hidden = false; }
        clearInterval(timer);
        return;
      }
      var s = Math.floor(diff / 1000);
      var days = Math.floor(s / 86400);
      var hours = Math.floor((s % 86400) / 3600);
      var minutes = Math.floor((s % 3600) / 60);
      var seconds = s % 60;

      el.days.textContent = toNepali(days);
      el.hours.textContent = toNepali(hours);
      el.minutes.textContent = toNepali(minutes);
      el.seconds.textContent = toNepali(seconds);

      ar.days.textContent = pad2(days);
      ar.hours.textContent = pad2(hours);
      ar.minutes.textContent = pad2(minutes);
      ar.seconds.textContent = pad2(seconds);
    }

    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Splash + audio ---------- */
  function initSplash() {
    var splash = document.getElementById("splash");
    var audio = document.getElementById("bg-music");
    var toggle = document.getElementById("music-toggle");
    if (!splash) return;

    function setPlaying(isPlaying) {
      if (!toggle) return;
      toggle.classList.toggle("playing", isPlaying);
      toggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
      toggle.setAttribute("title", isPlaying ? "Pause music" : "Play music");
    }

    function playMusic() {
      if (!audio) return;
      var p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(function () { setPlaying(true); }).catch(function () { setPlaying(false); });
      } else {
        setPlaying(true);
      }
    }

    var started = false;
    splash.addEventListener("click", function () {
      if (started) return;
      started = true;
      splash.classList.add("hide");
      if (toggle) toggle.classList.add("show");
      playMusic();
      setTimeout(function () {
        if (splash && splash.parentNode) splash.style.display = "none";
      }, 1300);
      initReveal();
    });

    if (toggle) {
      toggle.addEventListener("click", function () {
        if (!audio) return;
        if (audio.paused) { playMusic(); }
        else { audio.pause(); setPlaying(false); }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildPetals();
    buildMandala();
    initCountdown();
    initSplash();
  });
})();
