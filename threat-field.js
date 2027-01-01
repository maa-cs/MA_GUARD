/* MA Guard cyber signal field — decorative, synthetic animation.
 * No network requests, threat feed, tracking, or real incident data.
 */
(() => {
  "use strict";
  const canvas = document.getElementById("threat-field");
  const control = document.getElementById("threat-motion-toggle");
  const hero = document.getElementById("hero");
  if (!canvas || !control || !hero) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0, height = 0, frame = 0, lastDraw = 0, time = 0;
  let visible = true, paused = false, points = [], links = [], pulses = [];
  const tau = Math.PI * 2;
  const red = "255,83,92", cyan = "86,190,238", gold = "216,183,121";

  // Stable seeded positions keep the network coherent on repeated resizes.
  function random(seed) {
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function buildNetwork() {
    const rnd = random(941027);
    const columns = width < 680 ? 5 : 9, rows = width < 680 ? 8 : 6;
    points = [];
    links = [];
    pulses = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
      points.push({
        x: ((x + .13 + .74 * rnd()) / columns) * width,
        y: ((y + .12 + .76 * rnd()) / rows) * height,
        phase: rnd() * tau, strength: .35 + rnd() * .65
      });
    }
    const maxDistance = Math.max(width / columns, height / rows) * 1.4;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const close = points.map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
        .filter(q => q.j > i && q.d < maxDistance).sort((a, b) => a.d - b.d).slice(0, 3);
      for (const q of close) links.push([i, q.j]);
    }
    const count = width < 680 ? 5 : 9;
    for (let i = 0; i < count; i++) {
      const a = points[Math.floor(rnd() * points.length)];
      const candidates = points.filter(p => Math.hypot(p.x - a.x, p.y - a.y) > Math.min(width, height) * .28);
      const b = candidates[Math.floor(rnd() * candidates.length)] || points[(i * 7 + 3) % points.length];
      pulses.push({
        a, b, curve: (.12 + rnd() * .19) * Math.min(width, height) * (i % 2 ? 1 : -1),
        cycle: 4.8 + rnd() * 3.4, offset: rnd(), color: i % 3 === 1 ? cyan : i % 5 === 0 ? gold : red
      });
    }
  }
  function position(route, t) {
    const { a, b, curve } = route;
    const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1;
    const arc = Math.sin(Math.PI * t) * curve;
    return { x: a.x + dx * t - (dy / length) * arc, y: a.y + dy * t + (dx / length) * arc };
  }
  function circle(x, y, radius, color, opacity) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.fillStyle = "rgba(" + color + "," + opacity + ")";
    ctx.fill();
  }
  function draw(seconds, animate) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    // Fine graph-paper grid creates a restrained command-center feel.
    ctx.lineWidth = .65;
    ctx.strokeStyle = "rgba(78,116,161,.09)";
    ctx.beginPath();
    for (let x = 0; x < width; x += 72) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = 0; y < height; y += 72) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();
    ctx.lineWidth = .8;
    for (const [i, j] of links) {
      const a = points[i], b = points[j];
      const alpha = .13 + .055 * Math.sin(animate ? seconds * .7 + a.phase : a.phase);
      ctx.strokeStyle = "rgba(100,157,205," + alpha + ")";
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    for (const p of points) {
      const alpha = .22 + .18 * p.strength + (animate ? .10 * Math.sin(seconds * 1.3 + p.phase) : 0);
      circle(p.x, p.y, 1.25 + p.strength * .7, cyan, alpha);
    }
    for (const route of pulses) {
      const progress = animate ? ((seconds / route.cycle + route.offset) % 1) : route.offset;
      // Finite, fading traces, with quiet intervals after each simulated arrival.
      if (progress > .78) {
        if (progress < .91) {
          const fade = 1 - (progress - .78) / .13;
          ctx.beginPath(); ctx.arc(route.b.x, route.b.y, 3 + (1 - fade) * 23, 0, tau);
          ctx.strokeStyle = "rgba(" + route.color + "," + fade * .36 + ")";
          ctx.lineWidth = 1; ctx.stroke();
        }
        continue;
      }
      const t = progress / .78;
      const tail = Math.max(0, t - .22);
      for (let k = 0; k < 13; k++) {
        const t0 = tail + (t - tail) * k / 13, t1 = tail + (t - tail) * (k + 1) / 13;
        const p0 = position(route, t0), p1 = position(route, t1);
        ctx.strokeStyle = "rgba(" + route.color + "," + (.05 + .48 * (k + 1) / 13) + ")";
        ctx.lineWidth = .7 + 1.05 * (k + 1) / 13;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }
      const tip = position(route, t);
      const glow = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 13);
      glow.addColorStop(0, "rgba(" + route.color + ",.47)");
      glow.addColorStop(1, "rgba(" + route.color + ",0)");
      ctx.fillStyle = glow; ctx.fillRect(tip.x - 13, tip.y - 13, 26, 26);
      circle(tip.x, tip.y, 2.1, route.color, .93);
    }
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; lastDraw = 0;
  }
  function darkMode() { return !document.body.classList.contains("light-theme"); }
  function updateControl() {
    const ar = document.documentElement.lang === "ar";
    control.textContent = paused ? (ar ? "تشغيل الحركة" : "Resume animation") : (ar ? "إيقاف الحركة" : "Pause animation");
    control.hidden = reduced.matches || !darkMode();
  }
  function tick(now) {
    frame = 0;
    if (!darkMode() || document.hidden || !visible || paused || reduced.matches) return;
    // Limit work to ~30 fps and prevent jumps after inactive tabs.
    if (!lastDraw || now - lastDraw >= 32) {
      if (lastDraw) time += Math.min(now - lastDraw, 80) / 1000;
      lastDraw = now;
      draw(time, true);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    updateControl();
    if (!darkMode() || document.hidden || !visible || paused || reduced.matches) {
      stop();
      if (darkMode() && visible && !document.hidden) draw(time, false);
    } else if (!frame) {
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    const rect = hero.getBoundingClientRect();
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (!w || !h || (w === width && h === height)) return;
    width = w; height = h;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    buildNetwork(); draw(time, false); sync();
  }
  control.addEventListener("click", () => { paused = !paused; sync(); });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("resize", resize, { passive: true });
  if (reduced.addEventListener) reduced.addEventListener("change", sync);
  else if (reduced.addListener) reduced.addListener(sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, { threshold: 0 }).observe(hero);
  }
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
  if ("MutationObserver" in window) {
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  resize();
  sync();
})();
