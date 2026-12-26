(function () {
  "use strict";

  var root = document.documentElement;
  var content = document.querySelector(".content");

  /* ---------- Theme toggle ---------- */
  var toggle = document.querySelector(".theme-toggle");
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function effectiveTheme() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return media && media.matches ? "dark" : "light";
  }

  function syncToggleLabel() {
    if (!toggle) return;
    var next = effectiveTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
    var label = toggle.querySelector(".label");
    if (label) label.textContent = next === "dark" ? "Dark" : "Light";
    // Show the icon that matches the *current* theme.
    root.setAttribute("data-theme-effective", effectiveTheme());
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncToggleLabel();
    });
  }
  if (media && media.addEventListener) media.addEventListener("change", syncToggleLabel);
  syncToggleLabel();

  if (!content) return;

  /* ---------- News: strip [brackets] around dates ---------- */
  content.querySelectorAll(".news-scroll li > strong:first-child").forEach(function (el) {
    el.textContent = el.textContent.replace(/^\s*\[\s*/, "").replace(/\s*\]\s*$/, "");
  });

  /* ---------- News: show only the latest few ---------- */
  content.querySelectorAll(".news-scroll").forEach(function (box) {
    var limit = parseInt(box.getAttribute("data-visible"), 10) || 5;
    var items = box.querySelectorAll("li");
    if (items.length <= limit) return;
    var list = items[0].parentElement;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "news-more";
    btn.setAttribute("aria-expanded", "false");
    function render(expanded) {
      for (var i = limit; i < items.length; i++) items[i].hidden = !expanded;
      btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      btn.innerHTML = (expanded ? "Show less" : "Show all news (" + items.length + ")") +
        ' <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
    }
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") !== "true";
      render(expanded);
      if (!expanded) list.scrollIntoView({ block: "nearest" });
    });
    list.parentNode.insertBefore(btn, list.nextSibling);
    render(false);
  });

  /* ---------- Research cards: drop trailing colon in labels ---------- */
  var ri = document.getElementById("research-interests");
  if (ri && ri.nextElementSibling) {
    ri.nextElementSibling.querySelectorAll("li > strong:first-child").forEach(function (el) {
      el.textContent = el.textContent.replace(/\s*:\s*$/, "");
    });
  }

  /* ---------- Section nav (built from h2s) + scroll spy ---------- */
  var headings = Array.prototype.slice.call(content.querySelectorAll("h2[id]"));
  var tocList = document.querySelector(".toc ol");
  var tocLinks = {};

  if (tocList && headings.length) {
    headings.forEach(function (h, i) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      var num = document.createElement("span");
      num.className = "num";
      num.textContent = (i + 1 < 10 ? "0" : "") + (i + 1);
      a.appendChild(num);
      a.appendChild(document.createTextNode(h.textContent.trim()));
      li.appendChild(a);
      tocList.appendChild(li);
      tocLinks[h.id] = a;
    });
    tocList.parentElement.hidden = false;

    function setActive() {
      var current = headings[0];
      var line = window.innerHeight * 0.3;
      headings.forEach(function (h) {
        if (h.getBoundingClientRect().top <= line) current = h;
      });
      // At the very bottom, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = headings[headings.length - 1];
      }
      Object.keys(tocLinks).forEach(function (id) {
        tocLinks[id].classList.toggle("active", id === current.id);
      });
    }
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () { setActive(); ticking = false; });
        ticking = true;
      }
    }, { passive: true });
    setActive();
  }

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    var targets = content.querySelectorAll(
      ".content > h2, .content > p, .content > ul, .news-scroll, .pub, .services"
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();
