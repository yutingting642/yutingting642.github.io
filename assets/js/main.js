/* 墨庐 · 交互
   夜读、落花、卷面显影、阅读进度、回到卷首。 */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 秉烛夜读 ---------- */
  var lamps = document.querySelectorAll("[data-lamp]");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function paintLamps(theme) {
    lamps.forEach(function (btn) {
      var dark = theme === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("title", dark ? "推窗见日" : "秉烛夜读");
      var glyph = btn.querySelector(".lamp__glyph");
      if (glyph) glyph.textContent = dark ? "日" : "烛";
    });
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#151210" : "#f2e9d8");
    }
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("molu-theme", theme);
    } catch (e) {}
    paintLamps(theme);
  }

  paintLamps(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  lamps.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });

  /* ---------- 落花 ---------- */
  var petalBox = document.querySelector(".petals");
  if (petalBox && !reduceMotion && window.innerWidth > 720) {
    var count = 14;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "%";
      p.style.width = 6 + Math.random() * 7 + "px";
      p.style.height = 5 + Math.random() * 5 + "px";
      p.style.animationDuration = 11 + Math.random() * 14 + "s";
      p.style.animationDelay = -Math.random() * 22 + "s";
      p.style.opacity = 0;
      petalBox.appendChild(p);
    }
  }

  /* ---------- 卷面显影 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* ---------- 阅读进度 ---------- */
  var bar = document.querySelector(".progress i");
  var topBtn = document.querySelector(".to-top");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
      bar.style.width = pct.toFixed(2) + "%";
    }
    if (topBtn) topBtn.classList.toggle("is-on", y > 640);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 年份 ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
