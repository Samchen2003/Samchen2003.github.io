/* 水豚噜噜 wanders along the bottom of the page.
   Click it to say hi; the × hides it for the rest of the visit.
   Turn it off with `capybara: false` in _config.yml.
   The image path comes from the data-src attribute on this script tag. */
(function () {
  "use strict";

  if (window.innerWidth <= 620) return;                       // keep phones uncluttered
  try { if (sessionStorage.getItem("capy-hidden")) return; } catch (e) {}

  var script = document.currentScript || document.querySelector("script[data-capy-src]");
  var src = (script && script.getAttribute("data-capy-src")) || "/assets/img/capybara.webp";
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var el = document.createElement("div");
  el.className = "capy";
  el.innerHTML =
    '<button class="capy-body" type="button" aria-label="Say hi to 水豚噜噜">' +
      '<span class="capy-shadow" aria-hidden="true"></span>' +
      '<span class="capy-sprite"><img src="' + src + '" alt="" draggable="false"></span>' +
    '</button>' +
    '<button class="capy-close" type="button" aria-label="Hide 水豚噜噜">&times;</button>';
  document.body.appendChild(el);

  var body = el.querySelector(".capy-body");
  var close = el.querySelector(".capy-close");
  var WIDTH = 62;
  var SPEED = 30;                     // px per second
  var x = Math.random() * Math.max(0, window.innerWidth - WIDTH);
  var dir = Math.random() < 0.5 ? -1 : 1;
  var state = "walk";
  var stateUntil = 0;
  var last = 0;

  function place() {
    el.style.transform = "translateX(" + x.toFixed(1) + "px)";
    el.classList.toggle("capy-left", dir < 0);
  }

  function setState(next, now) {
    state = next;
    el.classList.toggle("is-walking", next === "walk");
    el.classList.toggle("is-looking", next === "look");
    stateUntil = now + (next === "walk" ? 3000 + Math.random() * 6000
                                        : 1500 + Math.random() * 3000);
  }

  function tick(now) {
    if (!last) { last = now; setState("walk", now); }
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (state === "walk") {
      x += dir * SPEED * dt;
      var maxX = window.innerWidth - WIDTH - 8;
      if (x <= 8) { x = 8; dir = 1; }
      if (x >= maxX) { x = maxX; dir = -1; }
    }
    if (now > stateUntil) {
      if (state === "walk") {
        setState(Math.random() < 0.5 ? "idle" : "look", now);
      } else {
        if (Math.random() < 0.35) dir = -dir;
        setState("walk", now);
      }
    }
    place();
    window.requestAnimationFrame(tick);
  }

  body.addEventListener("click", function () {
    el.classList.remove("is-hopping");
    void el.offsetWidth;              // restart the animation
    el.classList.add("is-hopping");
    var heart = document.createElement("span");
    heart.className = "capy-heart";
    heart.textContent = "\u2665";
    heart.style.left = (14 + Math.random() * 30) + "px";
    el.appendChild(heart);
    setTimeout(function () { heart.remove(); }, 1400);
  });
  el.addEventListener("animationend", function (e) {
    if (e.animationName === "capy-hop") el.classList.remove("is-hopping");
  });

  close.addEventListener("click", function () {
    el.classList.add("is-leaving");
    try { sessionStorage.setItem("capy-hidden", "1"); } catch (e) {}
    setTimeout(function () { el.remove(); }, 400);
  });

  if (reduceMotion) {
    x = window.innerWidth - WIDTH - 24;
    place();
  } else {
    place();
    window.requestAnimationFrame(tick);
  }
  window.addEventListener("resize", function () {
    x = Math.min(x, window.innerWidth - WIDTH - 8);
    place();
  });
})();
