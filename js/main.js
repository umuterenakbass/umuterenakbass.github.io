/* Umut Eren Akbaş — portfolio. Data, language, projects, skills network, epsilon settle. */
(() => {
  const SKILLS = [
    { tr: "Python", en: "Python" },
    { tr: "PyTorch", en: "PyTorch" },
    { tr: "scikit-learn", en: "scikit-learn" },
    { tr: "pandas · NumPy", en: "pandas · NumPy" },
    { tr: "Flask", en: "Flask" },
    { tr: "NLP · LSTM / CNN", en: "NLP · LSTM / CNN" },
    { tr: "Pekiştirmeli öğrenme", en: "Reinforcement learning" },
    { tr: "Web scraping", en: "Web scraping" },
    { tr: "Frontend", en: "Frontend" },
    { tr: "Pygame", en: "Pygame" }
  ];

  const PROJECTS = [
    {
      title: { tr: "Flappy AI · DQN", en: "Flappy AI · DQN" },
      headline: { v: "9.915", tr: "maks. ödül", en: "max reward", ven: "9,915" },
      desc: {
        tr: "Bitirme projem. PyTorch ile yazılmış bir Deep Q-Network ajanı Flappy Bird oynamayı kendi kendine öğreniyor. Experience replay, epsilon-greedy keşif ve target network güncellemeleriyle eğitildi; Pygame ortamında izlendi ve performans metrikleri raporlandı.",
        en: "My capstone. A Deep Q-Network agent written in PyTorch teaches itself to play Flappy Bird. Trained with experience replay, epsilon-greedy exploration and target-network updates; monitored in a Pygame environment with reported performance metrics."
      },
      mets: [["9.915", "maks. ödül", "max reward", "9,915"], ["818", "ort. ödül", "mean reward"], ["529", "medyan ödül", "median reward"]],
      tags: ["PyTorch", "DQN", "Reinforcement Learning", "Pygame", "Python"],
      imgs: ["project5-metrics", "project5-ss1"],
      repo: "https://github.com/umuterenakbass/flappy_ai",
      skills: [0, 1, 6, 9], hidden: [0, 2, 4]
    },
    {
      title: { tr: "Yalan Haber Tespiti", en: "Fake News Detection" },
      headline: { v: "%93", tr: "doğruluk", en: "accuracy", ven: "93%" },
      desc: {
        tr: "Haber metinlerini sahte ya da gerçek olarak sınıflandıran Flask tabanlı web uygulaması. scikit-learn, pandas ve NumPy ile eğitildi; arayüz her tahmin için bir güven skoru gösteriyor.",
        en: "A Flask web app that classifies news text as fake or real. Trained with scikit-learn, pandas and NumPy; the UI shows a confidence score for every prediction."
      },
      mets: [["%93", "doğruluk", "accuracy", "93%"], ["0,93", "F1 · sahte", "F1 · fake", "0.93"], ["0,93", "F1 · gerçek", "F1 · real", "0.93"]],
      tags: ["Python", "Flask", "scikit-learn", "pandas", "NumPy", "Bootstrap 5"],
      imgs: ["project4-ss1"],
      repo: "https://github.com/umuterenakbass/fake-news-detection",
      skills: [0, 2, 3, 4, 8], hidden: [1, 3]
    },
    {
      title: { tr: "Reddit Duygu Analizi", en: "Reddit Sentiment Analysis" },
      headline: { v: "0,79", tr: "F1 · BiLSTM", en: "F1 · BiLSTM", ven: "0.79" },
      desc: {
        tr: "PRAW ile Reddit'ten toplanan 7.000 İngilizce yorum temizlendi ve TextBlob ile etiketlendi. LSTM, BiLSTM ve CNN modelleri karşılaştırıldı; sınıf dengesizliği ve underfitting ele alındı. Sonuçlar Flask arayüzünde grafiklerle sunuluyor.",
        en: "7,000 English comments collected from Reddit with PRAW, cleaned and labelled with TextBlob. Compared LSTM, BiLSTM and CNN models, addressing class imbalance and underfitting. Results are charted in a Flask UI."
      },
      mets: [["0,79", "F1 · LSTM", "F1 · LSTM", "0.79"], ["0,79", "F1 · BiLSTM", "F1 · BiLSTM", "0.79"], ["0,77", "F1 · CNN", "F1 · CNN", "0.77"]],
      tags: ["Python", "Flask", "NLP", "LSTM", "BiLSTM", "CNN", "TextBlob"],
      imgs: ["project3-accuracy", "project3-f1_score", "project3-loss"],
      repo: "https://github.com/umuterenakbass/redditscrap",
      skills: [0, 1, 3, 4, 5], hidden: [1, 2, 5]
    },
    {
      title: { tr: "CineFind", en: "CineFind" },
      headline: { v: "Flask", tr: "IMDb scraping", en: "IMDb scraping" },
      desc: {
        tr: "IMDb verisinden türe göre en yüksek puanlı filmleri bulan web uygulaması. Hızlı scraping, rastgele öneri ve CSV dışa aktarma içeriyor.",
        en: "A web app that finds the top-rated films by genre from IMDb data, with fast scraping, random picks and CSV export."
      },
      mets: [],
      tags: ["Python", "Flask", "BeautifulSoup", "HTML", "CSS", "JavaScript"],
      imgs: ["project2-ss1", "project2-ss2", "project2-ss3"],
      repo: "https://github.com/umuterenakbass/topmovie",
      skills: [0, 4, 7, 8], hidden: [3, 5]
    },
    {
      title: { tr: "Musicommend", en: "Musicommend" },
      headline: { v: "KNN", tr: "müzik önerisi", en: "music recs" },
      desc: {
        tr: "Ses özelliklerine bakarak benzer şarkılar öneren, K-En Yakın Komşu tabanlı bir müzik öneri sistemi.",
        en: "A K-Nearest-Neighbours music recommender that suggests similar songs from their audio features."
      },
      mets: [],
      tags: ["Python", "NumPy", "pandas", "scikit-learn", "KNN"],
      imgs: ["project1-ss1", "project1-ss2"],
      repo: "https://github.com/umuterenakbass/musicomend",
      skills: [0, 2, 3], hidden: [0, 3]
    }
  ];

  const T = {
    tr: {},
    en: {
      skip: "Skip to content", open: "open to work", "nav.projects": "projects", "nav.skills": "skills", "nav.about": "about", "nav.contact": "contact", menu: "menu",
      take: "take control", "card.k": "obstacle passed",
      "hero.note": "↑ simplified animation · the agent learns while you watch",
      "hero.p": "I'm a computer engineer who builds systems that learn by themselves. I train models with PyTorch and scikit-learn and ship them as Flask services. Every obstacle above is a project.",
      "cta.projects": "See the projects →", "cta.contact": "Get in touch",
      "projects.h": "Projects", eps: "explore → exploit",
      "skills.h": "Skills, as a network", "skills.p": "Inputs are my skills, outputs are my projects. Hover or tap a project to light up the skills that produced it.",
      "about.h": "About",
      "about.p1": "I'm a final-year computer engineering student. I enjoy training a model as much as turning it into a service other people can actually use.",
      "about.p2": "For my capstone I built a DQN agent that teaches itself to play Flappy Bird, with experience replay, epsilon-greedy exploration and a target network. I care about code quality and documentation, and I work well in a team.",
      "g.1k": "short term", "g.1": "Contribute to a service running in production", "g.2k": "mid term", "g.2": "Design scalable architectures", "g.3k": "long term", "g.3": "Product and team leadership", "g.4k": "interests", "g.4": "MLOps, cloud, distributed systems",
      "contact.k": "the next episode", "contact.cv": "CV (PDF) ↓", foot: "hand-made · HTML, CSS, JavaScript",
      hud: ["mode", "agent · DQN", "you", "episode", "score", "best", "epsilon", "Q(wait)", "Q(flap)"], back: "give back", repo: "Code on GitHub ↗", detail: "details"
    }
  };
  T.tr.hud = ["mod", "ajan · DQN", "siz", "bölüm", "skor", "en iyi", "epsilon", "Q(bekle)", "Q(zıpla)"];
  T.tr.back = "ajana geri ver"; T.tr.repo = "GitHub'da kod ↗";

  const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };
  let lang = store.get("lang") || "tr";
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // capture Turkish defaults from the HTML
  document.querySelectorAll("[data-i18n]").forEach(e => { T.tr[e.dataset.i18n] = e.textContent });

  const head = p => (lang === "en" && p.headline.ven) || p.headline.v;
  window.PORT = {
    projects: PROJECTS, get lang() { return lang }, t: k => (T[lang][k] ?? T.tr[k]),
    card: i => { const p = PROJECTS[i]; return { n: "0" + (i + 1), title: p.title[lang], v: head(p), l: p.headline[lang] } }
  };

  /* projects list */
  function renderProjects() {
    const open = [...document.querySelectorAll(".pi.on")].map(e => +e.dataset.i);
    $("plist").innerHTML = PROJECTS.map((p, i) => `
      <li class="pi${open.includes(i) ? " on" : ""}" data-i="${i}">
        <button aria-expanded="${open.includes(i)}" aria-controls="pd${i}">
          <span class="n ew">0${i + 1}</span><span class="t ew">${esc(p.title[lang])}</span>
          <span class="v ew">${esc(head(p))} · ${esc(p.headline[lang])}</span><span class="x" aria-hidden="true">+</span>
        </button>
        <div class="pd" id="pd${i}"><div><div class="pdi">
          <div>
            <p>${esc(p.desc[lang])}</p>
            ${p.mets.length ? `<div class="mets">${p.mets.map(m => `<div><b>${esc(lang === "en" && m[3] ? m[3] : m[0])}</b><span>${esc(lang === "en" ? m[2] : m[1])}</span></div>`).join("")}</div>` : ""}
            <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
            <a class="repo" href="${p.repo}" target="_blank" rel="noopener">${esc(window.PORT.t("repo"))}</a>
          </div>
          <div class="shots">${p.imgs.map(s => `<img src="assets/img/${s}.webp" alt="${esc(p.title[lang])}" loading="lazy" decoding="async">`).join("")}</div>
        </div></div></div>
      </li>`).join("");
    $("plist").querySelectorAll(".pi>button").forEach(b => b.onclick = () => {
      const li = b.parentElement, on = !li.classList.contains("on");
      li.classList.toggle("on", on); b.setAttribute("aria-expanded", on);
    });
  }

  /* skills network */
  let cur = 0, auto = true;
  function drawNet() {
    const net = $("net"), sv = $("netsvg");
    // mobile: project tabs + skill chips
    $("pbtns").innerHTML = PROJECTS.map((p, k) => `<button role="tab" data-k="${k}" aria-selected="false">${esc(p.title[lang])}</button>`).join("");
    $("chips").innerHTML = SKILLS.map((s, i) => `<span id="ci${i}">${esc(s[lang])}</span>`).join("");
    $("pbtns").querySelectorAll("button").forEach(b => b.onclick = () => { auto = false; light(+b.dataset.k) });
    const W = net.clientWidth, H = net.clientHeight, top = 40, bot = H - 10;
    if (!W) { sv.innerHTML = ""; $("netlabs").innerHTML = ""; light(cur); return }
    const xi = W * .2, xh = W * .44, xo = W * .62;
    const yi = i => top + (bot - top) * (i + .5) / SKILLS.length, yh = j => top + (bot - top) * (j + .5) / 6, yo = k => top + (bot - top) * (k + .5) / PROJECTS.length;
    sv.setAttribute("viewBox", `0 0 ${W} ${H}`);
    let L = "";
    SKILLS.forEach((_, i) => { for (let j = 0; j < 6; j++) L += `<line data-a="i${i}" data-b="h${j}" x1="${xi}" y1="${yi(i)}" x2="${xh}" y2="${yh(j)}"/>` });
    for (let j = 0; j < 6; j++) PROJECTS.forEach((_, k) => { L += `<line data-a="h${j}" data-b="o${k}" x1="${xh}" y1="${yh(j)}" x2="${xo}" y2="${yo(k)}"/>` });
    let N = SKILLS.map((_, i) => `<circle id="ni${i}" cx="${xi}" cy="${yi(i)}" r="6"/>`).join("");
    for (let j = 0; j < 6; j++) N += `<circle id="nh${j}" cx="${xh}" cy="${yh(j)}" r="9"/>`;
    N += PROJECTS.map((_, k) => `<circle id="no${k}" cx="${xo}" cy="${yo(k)}" r="11"/>`).join("");
    sv.innerHTML = `<g>${L}</g>${N}`;
    const cap = lang === "en" ? ["input · skills", "hidden layer", "output · projects"] : ["girdi · yetenekler", "gizli katman", "çıktı · projeler"];
    $("netlabs").innerHTML =
      `<span class="cap" style="right:${W - xi + 18}px">${cap[0]}</span><span class="cap" style="left:${xh - 40}px">${cap[1]}</span><span class="cap" style="left:${xo + 26}px">${cap[2]}</span>` +
      SKILLS.map((s, i) => `<span class="lab" id="li${i}" style="right:${W - xi + 18}px;top:${yi(i)}px">${esc(s[lang])}</span>`).join("") +
      PROJECTS.map((p, k) => `<button class="out" id="lo${k}" data-k="${k}" style="left:${xo + 26}px;top:${yo(k)}px"><b>${esc(p.title[lang])}</b><span>${esc(head(p))} · ${esc(p.headline[lang])}</span></button>`).join("");
    $("netlabs").querySelectorAll(".out").forEach(o => {
      o.onmouseenter = o.onfocus = () => { auto = false; light(+o.dataset.k) };
      o.onmouseleave = o.onblur = () => { auto = true };
      o.onclick = () => { auto = false; light(+o.dataset.k) };
    });
    light(cur);
  }
  function light(k) {
    cur = k; const p = PROJECTS[k];
    $("netsvg").querySelectorAll("line").forEach(l => {
      const a = l.dataset.a, b = l.dataset.b;
      l.classList.toggle("on", (a[0] === "i" && p.skills.includes(+a.slice(1)) && p.hidden.includes(+b.slice(1))) || (a[0] === "h" && p.hidden.includes(+a.slice(1)) && b === "o" + k));
    });
    $("netsvg").querySelectorAll("circle").forEach(c => {
      const t = c.id[1], i = +c.id.slice(2);
      c.classList.toggle("on", (t === "i" && p.skills.includes(i)) || (t === "h" && p.hidden.includes(i)) || (t === "o" && i === k));
    });
    SKILLS.forEach((_, i) => { $("li" + i)?.classList.toggle("on", p.skills.includes(i)); $("ci" + i)?.classList.toggle("on", p.skills.includes(i)) });
    PROJECTS.forEach((_, i) => { $("lo" + i)?.classList.toggle("on", i === k); $("pbtns").children[i]?.setAttribute("aria-selected", i === k) });
  }
  setInterval(() => { if (auto && !document.hidden) light((cur + 1) % PROJECTS.length) }, 2600);

  /* language */
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(e => { const v = T[lang][e.dataset.i18n] ?? T.tr[e.dataset.i18n]; if (v != null) e.textContent = v });
    $("lang").textContent = lang === "tr" ? "EN" : "TR";
    renderProjects(); drawNet();
    window.Game?.lang?.();
  }
  $("lang").onclick = () => { lang = lang === "tr" ? "en" : "tr"; store.set("lang", lang); applyLang() };

  /* mobile menu */
  $("menu").onclick = () => { const on = !$("links").classList.contains("show"); $("links").classList.toggle("show", on); $("menu").setAttribute("aria-expanded", on) };
  $("links").querySelectorAll("a").forEach(a => a.addEventListener("click", () => { $("links").classList.remove("show"); $("menu").setAttribute("aria-expanded", false) }));

  $("yr").textContent = new Date().getFullYear();

  /* epsilon settle: scattered -> ordered */
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function scatter(els, spread, done) {
    if (still || !els.length) { done?.(); return }
    let s = 9; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const q = els.map(() => ({ dx: (R() - .5) * spread.x, dy: (R() - .5) * spread.y, a: (R() - .5) * 140 }));
    const t0 = performance.now();
    const f = now => {
      const t = (now - t0) / 1000, e = Math.exp(-t / .7), eps = e < .004 ? 0 : e;
      els.forEach((el, i) => { el.style.transform = eps ? `translate(${q[i].dx * eps}px,${q[i].dy * eps}px) rotate(${q[i].a * eps}deg)` : "" });
      done?.(eps);
      if (eps) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
  // hero name letters
  const nm = $("name");
  nm.querySelectorAll(".ln").forEach(l => { l.setAttribute("aria-hidden", "true"); l.innerHTML = [...l.textContent].map(c => `<span class="ch">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("") });
  document.fonts.ready.then(() => scatter([...nm.querySelectorAll(".ch")], { x: innerWidth * .9, y: innerHeight * .9 }));
  // pointer nudges the name letters (desktop only)
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !still) {
    nm.addEventListener("pointermove", e => {
      nm.querySelectorAll(".ch").forEach(c => {
        const r = c.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        c.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
        c.style.transform = d < 90 ? `translateY(${-(90 - d) / 5}px) rotate(${(e.clientX - r.left - r.width / 2) / 6}deg)` : "";
      });
    });
    nm.addEventListener("pointerleave", () => nm.querySelectorAll(".ch").forEach(c => c.style.transform = ""));
  }
  // projects list settles once when it enters the screen
  renderProjects();
  const ev = $("ev");
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io.disconnect();
    scatter([...$("plist").querySelectorAll(".ew")], { x: Math.min(innerWidth, 900), y: 500 }, eps => { ev.textContent = (eps ?? 0).toFixed(3) });
  }), { threshold: .25 });
  io.observe($("projects"));
  if (still) ev.textContent = "0.000";

  drawNet();
  new ResizeObserver(() => drawNet()).observe($("net"));
  if (lang !== "tr") applyLang();
})();
