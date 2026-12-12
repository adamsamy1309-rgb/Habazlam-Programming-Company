(function () {
  "use strict";
  var d = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hidePre() { var p = d.getElementById("pre"); if (!p) return; p.classList.add("done"); setTimeout(function () { p.style.display = "none"; }, 650); }
  if (d.readyState !== "loading") { setTimeout(hidePre, 250); } else { d.addEventListener("DOMContentLoaded", function(){ setTimeout(hidePre, 250); }); }
  window.addEventListener("load", function () { setTimeout(hidePre, 120); });
  setTimeout(hidePre, 1200);

  var yr = d.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();

  var nav = d.getElementById("nav"), prog = d.getElementById("prog"), mcta = d.getElementById("mcta");
  function onScroll() {
    var y = window.pageYOffset || d.documentElement.scrollTop;
    if (nav) nav.classList.toggle("solid", y > 20);
    var h = d.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (mcta) mcta.classList.toggle("show", y > 340);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var items = d.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* typewriter */
  var typed = d.getElementById("typed");
  if (typed) {
    var lines = [
      'const future = await habazlam.build(idea);',
      'deploy(solutions); // A Better Future',
      'export default "Your Ideas, Our Code";',
      '// from idea to reality — together'
    ];
    var li = 0, ci = 0, deleting = false;
    function tick() {
      var line = lines[li];
      if (!deleting) {
        ci++;
        typed.textContent = line.slice(0, ci);
        if (ci >= line.length) { deleting = true; return setTimeout(tick, 1700); }
      } else {
        ci -= 2;
        if (ci <= 0) { ci = 0; deleting = false; li = (li + 1) % lines.length; }
        typed.textContent = line.slice(0, Math.max(ci, 0));
      }
      setTimeout(tick, deleting ? 22 : 48);
    }
    if (reduce) { typed.textContent = lines[0]; } else { tick(); }
  }

  /* card tilt (pointer devices only) */
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    d.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "translateY(-6px) rotateX(" + (-py * 6).toFixed(2) + "deg) rotateY(" + (px * 8).toFixed(2) + "deg)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* particle constellation */
  var cv = d.getElementById("stars");
  if (cv && !reduce) {
    var ctx = cv.getContext("2d"), pts = [], w = 0, h = 0, raf = null, mx = -999, my = -999;
    function size() {
      var r = cv.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(70, Math.max(26, Math.round((w * h) / 22000)));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28, r: Math.random() * 1.6 + .5 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        var dxm = p.x - mx, dym = p.y - my, dm = Math.sqrt(dxm * dxm + dym * dym);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = dm < 130 ? "rgba(140,240,255,.9)" : "rgba(80,200,240,.55)";
        ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 118) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(34,211,238," + (0.16 * (1 - dist / 118)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }
    cv.addEventListener("mousemove", function (e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    cv.addEventListener("mouseleave", function () { mx = my = -999; });
    size(); draw();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(size, 200); });
    d.addEventListener("visibilitychange", function () {
      if (d.hidden) { cancelAnimationFrame(raf); } else { raf = requestAnimationFrame(draw); }
    });
  }
})();
