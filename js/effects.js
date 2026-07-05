/* Motion engine — the "award site" stack per the aiwithcasti playbook:
   GSAP + ScrollTrigger + Lenis. Cinematic preloader (counter + wipe),
   text scramble, pinned storytelling, horizontal project showcase,
   velocity-skewed marquees, tilt, magnetic buttons, custom cursor.
   Everything degrades gracefully: no GSAP → IO reveals; ?motion=off → static.
   Motion is ON by default (many Windows machines report an OS-level
   prefers-reduced-motion that users never chose); opt out with ?motion=off. */
(function(){
  const params = new URLSearchParams(location.search);
  const reduced = params.get('motion') === 'off';
  if(reduced) document.documentElement.classList.add('motion-off');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const $ = (s, p=document) => p.querySelector(s);
  const $$ = (s, p=document) => Array.from(p.querySelectorAll(s));
  const hasGSAP = () => typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  // One easing + duration scale for the whole site (motion consistency)
  const EASE = 'power3.inOut';
  const DUR = { fast: .3, base: .6, slow: 1.1 };
  let lenis = null;
  let motion = false; // full GSAP motion available

  /* ---------- Cinematic preloader: 0→100% counter + color wipe ---------- */
  function initPreloader(){
    const pre = $('#preloader');
    if(!pre) return;
    // With a cinematic loader the page always starts at the top; also keeps
    // browser scroll restoration from fighting Lenis mid-pin after reloads.
    try{ history.scrollRestoration = 'manual'; scrollTo(0, 0); }catch{}
    const nameEl = $('#preName');
    if(nameEl){
      const text = nameEl.textContent;
      nameEl.textContent = '';
      [...text].forEach((ch, i)=>{
        const s = document.createElement('span');
        s.className = 'ltr';
        s.textContent = ch === ' ' ? ' ' : ch;
        s.style.animationDelay = (i * 45) + 'ms';
        nameEl.appendChild(s);
      });
    }
    const count = $('.pre-count');
    const started = performance.now();
    const MIN_SHOW = reduced ? 0 : 1700;
    let progress = reduced ? 100 : 0;
    let finished = false;
    if(!reduced && count){
      const iv = setInterval(()=>{
        progress = Math.min(100, progress + Math.random() * 13);
        count.textContent = Math.floor(progress) + '%';
        if(progress >= 100) clearInterval(iv);
      }, 95);
    } else if(count){ count.textContent = '100%'; }

    function finish(){
      if(finished) return;
      const elapsed = performance.now() - started;
      const assetsOk = document.readyState === 'complete' || elapsed > 4000;
      if(!assetsOk || elapsed < MIN_SHOW || progress < 100){ setTimeout(finish, 120); return; }
      finished = true;
      document.body.classList.add('loaded');
      if(motion){
        gsap.to(pre, { yPercent: -100, duration: 1, ease: 'power4.inOut', delay: .2, onComplete: ()=> pre.remove() });
      } else {
        pre.classList.add('done');
        setTimeout(()=> pre.remove(), 700);
      }
      // Decode the hero kicker once the page is revealed
      const kicker = $('.hero-kicker');
      if(kicker) setTimeout(()=> scramble(kicker, kicker.textContent), 500);
    }
    window.addEventListener('load', finish);
    setTimeout(finish, 4200); // safety: never block the page
  }

  /* ---------- Text scramble (decode effect) ---------- */
  const GLYPHS = '!<>-_\\/[]{}—=+*^?#________';
  function scramble(el, finalText, dur = 700){
    if(reduced){ el.textContent = finalText; return; }
    const start = performance.now();
    (function frame(){
      const p = Math.min(1, (performance.now() - start) / dur);
      const settled = Math.floor(p * finalText.length);
      let out = finalText.slice(0, settled);
      for(let i = settled; i < finalText.length; i++){
        out += finalText[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if(p < 1) requestAnimationFrame(frame);
      else el.textContent = finalText;
    })();
  }

  /* ---------- GSAP + ScrollTrigger + Lenis wiring (the real stack) ---------- */
  function initMotionStack(){
    if(reduced || !hasGSAP()) return;
    gsap.registerPlugin(ScrollTrigger);
    motion = true;
    if(typeof window.Lenis === 'function'){
      try{
        lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((t)=> lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
        window.__lenis = lenis; // console/debug access
        // Lenis rewrites <html> className wholesale on init, wiping other
        // classes (e.g. the light theme) — re-assert after its first frame.
        requestAnimationFrame(()=>{
          let theme = 'dark';
          try{ theme = localStorage.getItem('theme') || 'dark'; }catch{}
          document.documentElement.classList.toggle('light', theme === 'light');
        });
      }catch{ lenis = null; }
    }
    // Smooth anchor navigation
    document.addEventListener('click', (e)=>{
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if(!a || !lenis) return;
      const id = a.getAttribute('href');
      if(id.length <= 1 || !document.querySelector(id)) return;
      e.preventDefault();
      closeMenu();
      lenis.scrollTo(id, { offset: -70, duration: 1.3 });
    });
  }

  /* ---------- Hero exit parallax (scrubbed) ---------- */
  function initHeroScrub(){
    if(!motion) return;
    gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    })
      .to('.hero-copy', { yPercent: -16, opacity: .2, ease: 'none' }, 0)
      .to('.hero-card', { y: -80, rotate: -2.5, ease: 'none' }, 0);
  }

  /* ---------- Pinned storytelling: words light up while pinned ---------- */
  let storyWords = [];
  function splitStory(){
    const el = $('#storyText');
    if(!el) return;
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    storyWords = words.map((w, i)=>{
      const s = document.createElement('span');
      s.className = 'story-word';
      s.textContent = w;
      el.appendChild(s);
      if(i < words.length - 1) el.appendChild(document.createTextNode(' '));
      return s;
    });
    updateStoryFallback();
  }
  function lightWords(progress){
    const lit = Math.round(progress * storyWords.length);
    storyWords.forEach((s, i)=> s.classList.toggle('lit', i < lit));
  }
  function initStoryPin(){
    if(!motion){ addEventListener('scroll', updateStoryFallback, { passive: true }); return; }
    // No pin here on purpose: two sequential pins made ScrollTrigger's
    // position compensation unreliable; a viewport-progress scrub reads
    // nearly the same and keeps the projects pin (the star) rock solid.
    ScrollTrigger.create({
      trigger: '#storyText',
      start: 'top 85%',
      end: 'bottom 40%',
      onUpdate: (self)=> lightWords(self.progress)
    });
  }
  function updateStoryFallback(){
    const el = $('#storyText');
    if(!el || !storyWords.length || motion) return;
    if(reduced){ storyWords.forEach(s=> s.classList.add('lit')); return; }
    const r = el.getBoundingClientRect();
    const start = innerHeight * 0.85, end = innerHeight * 0.35;
    const p = Math.max(0, Math.min(1, (start - r.top) / (r.height + start - end)));
    lightWords(p);
  }

  /* ---------- Horizontal project showcase (pinned + scrubbed) ---------- */
  let hsTween = null;
  function setupHorizontal(){
    if(!motion) return;
    const grid = $('#projectGrid');
    const section = $('#projects');
    if(!grid || !section || !grid.children.length) return;
    teardownHorizontal();
    if(innerWidth < 900) return; // grid fallback on small screens
    grid.classList.add('hs-on');
    section.classList.add('hs-active');
    const dist = ()=> Math.max(0, grid.scrollWidth - section.querySelector('.container').clientWidth + 60);
    hsTween = gsap.to(grid, {
      x: ()=> -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 70px',
        end: ()=> '+=' + (dist() + 200),
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });
  }
  function teardownHorizontal(){
    if(hsTween){ hsTween.scrollTrigger?.kill(); hsTween.kill(); hsTween = null; }
    const grid = $('#projectGrid');
    const section = $('#projects');
    grid?.classList.remove('hs-on');
    section?.classList.remove('hs-active');
    if(grid && window.gsap) gsap.set(grid, { clearProps: 'x' });
  }

  /* ---------- Page-axis tilt: sections rotate in 3D while scrolling ---------- */
  function initSectionTilt(){
    if(!motion) return;
    $$('.section').forEach(sec=>{
      // Hero has its own exit parallax; projects is pinned (transform-managed)
      if(sec.id === 'projects' || sec.classList.contains('hero')) return;
      const inner = sec.querySelector('.container');
      if(!inner) return;
      gsap.set(inner, { transformPerspective: 1000, transformOrigin: 'center center' });
      gsap.timeline({
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true }
      })
        .fromTo(inner, { rotationX: -13, y: 90, opacity: .35 },
                       { rotationX: 0, y: 0, opacity: 1, ease: 'power2.out', duration: .35 })
        .to(inner, { rotationX: 11, y: -70, opacity: .4, ease: 'power2.in', duration: .35 }, .65);
    });
  }

  /* ---------- Marquees skew with scroll velocity ---------- */
  function initMarqueeSkew(){
    if(!motion) return;
    const marquees = $$('.marquee');
    if(!marquees.length) return;
    const setters = marquees.map(m=> gsap.quickTo(m, 'skewX', { duration: .45, ease: 'power2.out' }));
    let lastY = scrollY, resetTimer;
    addEventListener('scroll', ()=>{
      const v = scrollY - lastY; lastY = scrollY;
      const skew = Math.max(-9, Math.min(9, v * 0.28));
      setters.forEach(s=> s(skew));
      clearTimeout(resetTimer);
      resetTimer = setTimeout(()=> setters.forEach(s=> s(0)), 140);
    }, { passive: true });
  }

  /* ---------- Ghost titles parallax ---------- */
  function initGhostParallax(){
    if(!motion) return;
    $$('.sec-head').forEach(head=>{
      gsap.fromTo(head, { '--gy': '46px' }, {
        '--gy': '-46px', ease: 'none',
        scrollTrigger: { trigger: head, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  /* ---------- Fullscreen menu ---------- */
  function setMenu(open){
    document.body.classList.toggle('menu-open', open);
    const btn = $('#menuBtn'), overlay = $('#menuOverlay');
    btn?.setAttribute('aria-expanded', String(open));
    overlay?.setAttribute('aria-hidden', String(!open));
    if(lenis){ open ? lenis.stop() : lenis.start(); }
  }
  function closeMenu(){ if(document.body.classList.contains('menu-open')) setMenu(false); }
  function initMenu(){
    const btn = $('#menuBtn');
    btn?.addEventListener('click', ()=> setMenu(!document.body.classList.contains('menu-open')));
    $$('#menuOverlay a[href^="#"]').forEach(a=> a.addEventListener('click', ()=> setMenu(false)));
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeMenu(); });
  }

  /* ---------- Typing effect for roles ---------- */
  const ROLES = {
    tr: ['Backend Geliştirici', 'AI / ML Mühendisi', 'Full-Stack Geliştirici', 'Problem Çözücü'],
    en: ['Backend Developer', 'AI / ML Engineer', 'Full-Stack Developer', 'Problem Solver']
  };
  let typeTimer = null;
  function startTyping(){
    const el = $('#typedRole');
    if(!el) return;
    clearTimeout(typeTimer);
    const lang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'tr';
    const words = ROLES[lang];
    if(reduced){ el.textContent = words[0]; return; }
    let wi = 0, ci = 0, deleting = false;
    (function tick(){
      const word = words[wi];
      if(!deleting){
        ci++;
        el.textContent = word.slice(0, ci);
        if(ci === word.length){ deleting = true; typeTimer = setTimeout(tick, 1800); return; }
        typeTimer = setTimeout(tick, 65 + Math.random()*50);
      } else {
        ci--;
        el.textContent = word.slice(0, ci);
        if(ci === 0){ deleting = false; wi = (wi + 1) % words.length; typeTimer = setTimeout(tick, 350); return; }
        typeTimer = setTimeout(tick, 32);
      }
    })();
  }

  /* ---------- Terminal code typing ---------- */
  function startTerminal(){
    const code = $('#termCode');
    if(!code || code.dataset.done) return;
    code.dataset.done = '1';
    const segs = [
      ['const ','kw'],['engineer','var'],[' = {\n','pun'],
      ['  name','key'],[': ','pun'],["'Umut Eren Akbaş'",'str'],[',\n','pun'],
      ['  role','key'],[': ','pun'],["'Full-Stack & AI Developer'",'str'],[',\n','pun'],
      ['  stack','key'],[': [','pun'],["'Python'",'str'],[', ','pun'],["'PyTorch'",'str'],[', ','pun'],["'Flask'",'str'],[', ','pun'],["'JS'",'str'],['],\n','pun'],
      ['  focus','key'],[': ','pun'],["'Backend + AI'",'str'],[',\n','pun'],
      ['  learning','key'],[': [','pun'],["'MLOps'",'str'],[', ','pun'],["'Cloud'",'str'],['],\n','pun'],
      ['  hireable','key'],[': ','pun'],['() => ','kw'],['true','bool'],['\n};','pun']
    ];
    if(reduced){
      segs.forEach(([txt, cls])=>{
        const s = document.createElement('span');
        s.className = 'tok-' + cls; s.textContent = txt;
        code.appendChild(s);
      });
      return;
    }
    let si = 0, ci = 0, span = null;
    (function type(){
      if(si >= segs.length) return;
      const [txt, cls] = segs[si];
      if(!span){
        span = document.createElement('span');
        span.className = 'tok-' + cls;
        code.appendChild(span);
      }
      ci++;
      span.textContent = txt.slice(0, ci);
      if(ci >= txt.length){ si++; ci = 0; span = null; }
      setTimeout(type, 22 + Math.random()*30);
    })();
  }

  /* ---------- Ghost section titles (text sync) ---------- */
  function syncGhosts(){
    $$('.sec-head').forEach(head=>{
      const label = head.querySelector('h2 [data-i18n]');
      if(label) head.dataset.ghost = label.textContent.trim();
    });
  }

  /* ---------- Scroll reveal + counters + scramble on section titles ---------- */
  let revealIO;
  function initReveal(){
    revealIO = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        e.target.classList.add('in-view');
        const counter = e.target.querySelector('[data-count]');
        if(counter) animateCounter(counter);
        // Section titles decode in
        if(e.target.matches('h2')){
          const label = e.target.querySelector('[data-i18n]');
          if(label && !label.dataset.scrambled){
            label.dataset.scrambled = '1';
            scramble(label, label.textContent);
          }
        }
        revealIO.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    $$('.reveal').forEach((el, i)=>{
      el.style.transitionDelay = Math.min((i % 4) * 70, 280) + 'ms';
      revealIO.observe(el);
    });

    // Project cards render async (and re-render on language switch)
    const grid = $('#projectGrid');
    if(grid){
      let rebuildTimer;
      const watch = ()=>{
        $$('.project-card', grid).forEach((el, i)=>{
          if(el.dataset.observed) return;
          el.dataset.observed = '1';
          el.classList.add('reveal');
          el.style.transitionDelay = Math.min((i % 3) * 90, 270) + 'ms';
          revealIO.observe(el);
        });
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(()=>{ setupHorizontal(); if(motion) ScrollTrigger.refresh(); }, 120);
      };
      new MutationObserver(watch).observe(grid, { childList: true });
      watch();
    }
  }

  function animateCounter(el){
    if(el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = parseFloat(el.dataset.count || '0');
    const suffix = el.dataset.suffix || '';
    if(reduced){ el.textContent = target + suffix; return; }
    const dur = 1300, start = performance.now();
    (function frame(now){
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if(p < 1) requestAnimationFrame(frame);
    })(start);
  }

  /* ---------- 3D tilt on project cards (delegated) ---------- */
  function initTilt(){
    if(reduced || !finePointer) return;
    const MAX = 7; // degrees
    document.addEventListener('pointermove', (e)=>{
      const card = e.target.closest && e.target.closest('.project-card');
      if(!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', ((px - .5) * MAX * 2).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((.5 - py) * MAX * 2).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }, { passive: true });
    document.addEventListener('pointerout', (e)=>{
      const card = e.target.closest && e.target.closest('.project-card');
      if(!card || card.contains(e.relatedTarget)) return;
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    }, { passive: true });
  }

  /* ---------- Magnetic buttons ---------- */
  function initMagnetic(){
    if(reduced || !finePointer) return;
    $$('.magnetic').forEach(btn=>{
      btn.addEventListener('pointermove', (e)=>{
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width/2);
        const dy = e.clientY - (r.top + r.height/2);
        btn.style.transform = `translate(${dx*0.18}px, ${dy*0.28}px)`;
      });
      btn.addEventListener('pointerleave', ()=>{ btn.style.transform = ''; });
    });
  }

  /* ---------- Custom cursor (with "view" label on cards) ---------- */
  function initCursor(){
    if(reduced || !finePointer) return;
    const dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = $('.cursor-label');
    if(!dot || !ring) return;
    let mx = -100, my = -100, rx = -100, ry = -100, raf;
    document.addEventListener('pointermove', (e)=>{
      mx = e.clientX; my = e.clientY;
      document.body.classList.add('cursor-on');
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
      const card = e.target.closest && e.target.closest('.project-card');
      const hot = card || (e.target.closest && e.target.closest('a, button, .theme-toggle'));
      document.body.classList.toggle('cursor-hover', !!hot && !card);
      document.body.classList.toggle('cursor-view', !!card);
      if(label && card){
        label.textContent = document.documentElement.getAttribute('lang') === 'en' ? 'VIEW' : 'GÖR';
      }
      if(!raf) raf = requestAnimationFrame(follow);
    }, { passive: true });
    document.addEventListener('pointerleave', ()=> document.body.classList.remove('cursor-on'));
    function follow(){
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      raf = (Math.abs(mx-rx) > .2 || Math.abs(my-ry) > .2) ? requestAnimationFrame(follow) : null;
    }
  }

  /* ---------- Scroll progress + header + back-to-top ---------- */
  function initScrollUI(){
    const bar = $('#scrollProgress');
    const header = $('.site-header');
    const toTop = $('#backToTop');
    let ticking = false;
    function onScroll(){
      if(ticking) return;
      ticking = true;
      requestAnimationFrame(()=>{
        const max = document.documentElement.scrollHeight - innerHeight;
        if(bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
        header?.classList.toggle('scrolled', scrollY > 10);
        toTop?.classList.toggle('show', scrollY > 600);
        ticking = false;
      });
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop?.addEventListener('click', ()=>{
      if(lenis) lenis.scrollTo(0, { duration: 1.2 });
      else scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Responsive: rebuild horizontal showcase on resize ---------- */
  function initResize(){
    if(!motion) return;
    let t;
    addEventListener('resize', ()=>{
      clearTimeout(t);
      t = setTimeout(()=>{ setupHorizontal(); ScrollTrigger.refresh(); }, 250);
    });
  }

  /* ---------- Console easter egg ---------- */
  function easterEgg(){
    try{
      console.log(
        '%c👨‍💻 Umut Eren Akbaş %c Full-Stack & AI Developer ',
        'background:linear-gradient(90deg,#7aa2ff,#c084fc);color:#fff;padding:6px 10px;border-radius:8px 0 0 8px;font-weight:bold',
        'background:#121826;color:#22d3ee;padding:6px 10px;border-radius:0 8px 8px 0'
      );
      console.log('%cKaynak kodu mu inceliyorsun? 👀 → https://github.com/umuterenakbass', 'color:#98a2b8');
    }catch{}
  }

  /* ---------- Boot ---------- */
  initPreloader();
  document.addEventListener('DOMContentLoaded', ()=>{
    initMotionStack();
    initMenu();
    startTyping();
    startTerminal();
    splitStory();
    syncGhosts();
    initReveal();
    initHeroScrub();
    initSectionTilt();
    initStoryPin();
    initGhostParallax();
    initMarqueeSkew();
    initTilt();
    initMagnetic();
    initCursor();
    initScrollUI();
    initResize();
    easterEgg();
  });
  window.addEventListener('app:langchange', ()=>{
    startTyping();
    splitStory();
    syncGhosts();
    if(motion) ScrollTrigger.refresh();
  });
})();
