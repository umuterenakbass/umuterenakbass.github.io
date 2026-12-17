/* Hero: a simplified Flappy Bird agent that gets better while you watch. Each obstacle is a project. */
(() => {
  const P = window.PORT; if (!P) return;
  const st = document.getElementById("stage"), cv = document.getElementById("game"), x = cv.getContext("2d");
  const hud = document.getElementById("hud"), take = document.getElementById("take");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), GAP, PW, SP, V, small;
  let s = 3; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let pipes = [], k = 0, b, ep = 1, best = 0, score = 0, eps = .35, human = false, trail = [], last = -1;

  function size() {
    W = st.clientWidth; H = st.clientHeight; if (!W || !H) return;
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    small = W < 700;
    GAP = Math.max(170, Math.min(240, H * .36)); PW = small ? 74 : 110; SP = small ? Math.max(250, W * .62) : 430; V = small ? 2.2 : 2.6;
    reset();
  }
  function pipe(px) { const gy = 70 + R() * Math.max(10, H - 140 - GAP); pipes.push({ x: px, gy, p: k++ % P.projects.length, done: 0 }) }
  function reset() { b = { x: W * (small ? .22 : .28), y: H * .45, vy: 0 }; score = 0; pipes = []; let px = W * (small ? .7 : .62); for (let i = 0; i < 6; i++) { pipe(px); px += SP } trail = [] }
  const flap = () => { b.vy = -6.4 };

  function setHuman(on) { human = on; take.classList.toggle("on", on); take.textContent = on ? P.t("back") : P.t("take") }
  take.addEventListener("click", e => { e.stopPropagation(); setHuman(!human); if (human) flap() });
  st.addEventListener("pointerdown", e => { if (e.target === take) return; if (!human) setHuman(true); flap() });
  addEventListener("keydown", e => {
    if (e.code !== "Space" || !visible || /INPUT|TEXTAREA|BUTTON|A/.test(document.activeElement?.tagName || "")) return;
    e.preventDefault(); if (!human) setHuman(true); flap();
  });

  function show(i) {
    if (i === last) return; last = i;
    const c = P.card(i);
    document.getElementById("cn").textContent = c.n; document.getElementById("ch").textContent = c.title;
    document.getElementById("cl").textContent = c.l; document.getElementById("cv").textContent = c.v;
    const el = document.getElementById("card"); el.classList.add("pop"); setTimeout(() => el.classList.remove("pop"), 200);
  }

  function step() {
    b.vy += .32; b.y += b.vy;
    for (const p of pipes) p.x -= V;
    if (pipes[0].x < -PW) { pipes.shift(); pipe(pipes[pipes.length - 1].x + SP) }
    const nx = pipes.find(p => p.x + PW > b.x - 10);
    if (!human && nx) { const tgt = nx.gy + GAP * .62; let q = b.y > tgt && b.vy > -1; if (R() < eps * .08) q = !q; if (q) flap() }
    for (const p of pipes) if (!p.done && p.x + PW < b.x) { p.done = 1; score++; best = Math.max(best, score); show(p.p) }
    let hit = b.y < 8 || b.y > H - 8;
    for (const p of pipes) if (b.x + 9 > p.x && b.x - 9 < p.x + PW && (b.y - 9 < p.gy || b.y + 9 > p.gy + GAP)) hit = true;
    if (hit) { ep++; if (!human) eps = Math.max(.02, eps * .82); reset() }
    trail.push([b.x, b.y]); if (trail.length > 70) trail.shift(); for (const t of trail) t[0] -= V;
  }

  function draw() {
    x.clearRect(0, 0, W, H);
    x.strokeStyle = "rgba(20,17,13,.18)"; x.lineWidth = 1; x.setLineDash([2, 6]);
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, H * i / 6); x.lineTo(W, H * i / 6); x.stroke() }
    x.setLineDash([]);
    const fs = small ? 22 : 34;
    for (const p of pipes) {
      x.fillStyle = "#14110D"; x.fillRect(p.x, 0, PW, p.gy); x.fillRect(p.x, p.gy + GAP, PW, H - p.gy - GAP);
      const up = p.gy > H - p.gy - GAP, name = P.projects[p.p].title[P.lang];
      x.save(); x.translate(p.x + PW / 2 + fs * .3, up ? p.gy - 20 : H - 16); x.rotate(-Math.PI / 2);
      x.fillStyle = "#FBF3E4"; x.font = `italic ${fs}px IS, Georgia, serif`;
      const room = (up ? p.gy : H - p.gy - GAP) - 50;
      let label = name; while (label.length > 3 && x.measureText(label).width > room) label = label.slice(0, -2);
      if (label !== name) label = label.trim() + "…";
      if (room > 40) x.fillText(label, 0, 0);
      x.restore();
      x.fillStyle = "#FF5A2C"; x.font = "500 12px GM, monospace"; x.fillText("0" + (p.p + 1), p.x + 10, up ? 20 : p.gy + GAP + 22);
    }
    trail.forEach((t, i) => { const a = i / trail.length, r = 2 + a * 4; x.fillStyle = `rgba(251,243,228,${a * .9})`; x.fillRect(t[0] - r / 2, t[1] - r / 2, r, r) });
    x.fillStyle = "#FBF3E4"; x.strokeStyle = "#14110D"; x.lineWidth = 2; x.fillRect(b.x - 11, b.y - 11, 22, 22); x.strokeRect(b.x - 11, b.y - 11, 22, 22);
  }

  let hudT = 0;
  function writeHud(now) {
    if (now - hudT < 120) return; hudT = now;
    const h = P.t("hud"), qa = (1.6 + Math.sin(now / 300) * .2).toFixed(3), qb = (b.vy > 0 ? 1.7 : 1.5).toFixed(3);
    hud.innerHTML = `<div><span class="l">${h[0]}</span> <b>${human ? h[2] : h[1]}</b></div>` +
      `<div><span class="l">${h[3]}</span> <b>${ep}</b>  <span class="l">${h[4]}</span> <b>${score}</b>  <span class="l">${h[5]}</span> <b>${best}</b></div>` +
      (small ? "" : `<div><span class="l">${h[6]}</span> <b>${eps.toFixed(3)}</b></div><div><span class="l">${h[7]}</span> <b>${qa}</b>  <span class="l">${h[8]}</span> <b>${qb}</b></div>`);
  }

  let visible = true, raf = 0;
  function loop(now) { raf = 0; if (!W) return; step(); draw(); writeHud(now); if (visible && !document.hidden && !still) raf = requestAnimationFrame(loop) }
  const kick = () => { if (!raf && visible && !document.hidden && !still) raf = requestAnimationFrame(loop) };
  new IntersectionObserver(es => { visible = es[0].isIntersecting; kick() }).observe(st);
  document.addEventListener("visibilitychange", kick);
  new ResizeObserver(() => { size(); if (still) { for (let i = 0; i < 160; i++) step(); draw(); writeHud(1e9) } }).observe(st);

  size();
  for (let i = 0; i < 200; i++) step();
  show(0);
  document.fonts.ready.then(() => { draw(); writeHud(1e9); kick() });
  window.Game = { lang() { last = -1; setHuman(human); writeHud(1e9); draw() } };
})();
