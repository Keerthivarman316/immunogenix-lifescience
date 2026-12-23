/* ==========================================================================
   Immunogenix Lifescience — Interactions & animations
   ========================================================================== */
(() => {
  'use strict';

  // Enquiries from the contact form open the visitor's email app addressed here.
  const CONTACT_EMAIL = 'drsasikumarimmunogenix@gmail.com';

  // Colours given to product categories, in the order they first appear in products.js
  const CATEGORY_COLORS = ['#0e6596', '#5fb036', '#0f93a3', '#2c7be5', '#3f9a3a', '#14a3a0', '#7c5cd6', '#e08a1e'];

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const categories = [...new Set(products.map(p => p.category))];

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const debounce = (fn, wait) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
  };

  /* ---------- Header, scroll progress & back-to-top ---------- */
  const header = $('.site-header');
  const toTop = $('.to-top');
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : '0');

    header.classList.toggle('scrolled', y > 24);
    if (Math.abs(y - lastY) > 6) {
      const navOpen = document.body.classList.contains('nav-open');
      header.classList.toggle('hidden', !navOpen && y > lastY && y > 500);
      lastY = y;
    }
    toTop.classList.toggle('show', y > 600);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- Mobile navigation ---------- */
  const navToggle = $('.nav-toggle');
  const navLinks = $('#nav-links');

  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) header.classList.remove('hidden');
  }

  navToggle.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });
  window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setNav(false); });

  /* ---------- Highlight the nav link of the section in view ---------- */
  const navMap = new Map($$('.nav-links a').map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navMap.forEach(a => a.classList.remove('active'));
      navMap.get(entry.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navMap.forEach((_, id) => { const section = document.getElementById(id); if (section) spy.observe(section); });

  /* ---------- Split headline into words for the reveal animation ---------- */
  function splitWords(el) {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let index = 0;
    const walk = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === Node.ELEMENT_NODE) { walk(child); return; }
        if (child.nodeType !== Node.TEXT_NODE) return;
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const word = document.createElement('span');
          const inner = document.createElement('span');
          word.className = 'word';
          word.setAttribute('aria-hidden', 'true');
          inner.className = 'word-inner';
          inner.style.setProperty('--i', index++);
          inner.textContent = part;
          word.append(inner);
          frag.append(word);
        });
        child.replaceWith(frag);
      });
    };
    walk(el);
    el.classList.add('is-split');
  }

  $$('[data-split]').forEach(splitWords);

  /* ---------- Scroll reveal ---------- */
  $$('[data-stagger]').forEach(group => {
    [...group.children].forEach((child, i) => {
      child.classList.add('reveal');
      child.style.setProperty('--d', `${i * 0.1}s`);
    });
  });

  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal, [data-observe]').forEach(el => revealer.observe(el));

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  if (!reduceMotion) {
    const counter = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(el => {
      el.textContent = '0' + (el.dataset.suffix || '');
      counter.observe(el);
    });
  }

  /* ---------- Magnetic buttons, spotlight & tilt cards ---------- */
  if (finePointer && !reduceMotion) {
    $$('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--tx', `${(e.clientX - r.left - r.width / 2) * 0.25}px`);
        el.style.setProperty('--ty', `${(e.clientY - r.top - r.height / 2) * 0.35}px`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--tx', '0px');
        el.style.setProperty('--ty', '0px');
      });
    });
  }

  if (finePointer) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest('.spotlight, .product-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (card.classList.contains('product-card') && !reduceMotion) {
        card.style.setProperty('--ry', `${(x / r.width - 0.5) * 8}deg`);
        card.style.setProperty('--rx', `${(0.5 - y / r.height) * 8}deg`);
      }
    }, { passive: true });

    document.addEventListener('pointerout', e => {
      const card = e.target.closest('.product-card');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    });
  }

  /* ---------- Hero molecule network ---------- */
  function initMolecules(canvas) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.closest('.hero');
    const LINK = 130;
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let points = [];
    let raf = 0;
    let running = false;

    function resize() {
      const nw = canvas.clientWidth;
      const nh = canvas.clientHeight;
      if (nw === w && nh === h) return;
      const reseed = nw !== w;
      w = nw;
      h = nh;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reseed) {
        const count = Math.round(Math.min(80, (w * h) / 15000));
        points = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 2.4 + 1,
        }));
      }
      if (!running) draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
        if (running) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK) {
            ctx.strokeStyle = `rgba(14, 101, 150, ${0.16 * (1 - dist / LINK)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < LINK * 1.3) {
          ctx.strokeStyle = `rgba(95, 176, 54, ${0.35 * (1 - md / (LINK * 1.3))})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = i % 5 === 0 ? 'rgba(95, 176, 54, 0.55)' : 'rgba(15, 147, 163, 0.45)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running) raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', debounce(resize, 200));
    if (reduceMotion) return;

    hero.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

    // only animate while the hero is on screen
    new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    }).observe(canvas);
  }

  const heroCanvas = $('.hero-canvas');
  if (heroCanvas) initMolecules(heroCanvas);

  /* ---------- Products ---------- */
  const grid = $('#product-grid');
  const chipsWrap = $('#filter-chips');
  const searchInput = $('#product-search');
  const emptyState = $('#products-empty');
  const modal = $('#product-modal');
  const modalBody = $('#modal-body');
  const artCache = new Map();
  let activeCategory = 'All';
  let query = '';
  let firstRender = true;

  const colorFor = category => CATEGORY_COLORS[Math.max(0, categories.indexOf(category)) % CATEGORY_COLORS.length];
  const cssIdent = value => String(value).toLowerCase().replace(/[^a-z0-9-]/g, '-');

  function shade(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    const f = c => Math.max(0, Math.min(255, Math.round(c * (1 + amount))));
    return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
  }

  // Draws a placeholder bottle / jar with the product name, used until a real photo is added
  function packArt(p) {
    if (artCache.has(p.id)) return artCache.get(p.id);
    const hue = colorFor(p.category);
    const words = String(p.name).trim().split(/\s+/);
    const line1 = esc(words[0] || '');
    const line2 = esc(words.slice(1).join(' ').slice(0, 18));
    const size = Math.min(15, Math.floor(118 / Math.max((words[0] || '').length, 1)));
    const jar = p.form === 'jar';
    const font = 'font-family="Arial,Helvetica,sans-serif" text-anchor="middle"';
    const body = jar
      ? `<rect x="40" y="38" width="120" height="30" rx="8" fill="#0b2236"/>
         <rect x="44" y="64" width="112" height="144" rx="20" fill="url(#g)"/>`
      : `<rect x="78" y="8" width="44" height="30" rx="7" fill="#0b2236"/>
         <rect x="84" y="36" width="32" height="14" fill="${shade(hue, -0.25)}"/>
         <rect x="52" y="48" width="96" height="160" rx="26" fill="url(#g)"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 222">
      <defs><linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stop-color="${hue}"/><stop offset=".6" stop-color="${shade(hue, -0.15)}"/><stop offset="1" stop-color="${shade(hue, -0.4)}"/>
      </linearGradient></defs>
      <ellipse cx="100" cy="212" rx="${jar ? 64 : 50}" ry="7" fill="#0b2236" opacity=".12"/>
      ${body}
      <rect x="${jar ? 54 : 60}" y="98" width="${jar ? 92 : 80}" height="82" rx="10" fill="#fff"/>
      <text x="100" y="128" ${font} font-weight="700" font-size="${size}" fill="#0b2236">${line1}</text>
      <text x="100" y="144" ${font} font-size="10" fill="#627689">${line2}</text>
      <rect x="80" y="153" width="40" height="3" rx="1.5" fill="${hue}"/>
      <text x="100" y="170" ${font} font-weight="700" font-size="7" letter-spacing="1.5" fill="${shade(hue, -0.3)}">IMMUNOGENIX</text>
      <rect x="${jar ? 50 : 60}" y="${jar ? 72 : 60}" width="8" height="${jar ? 124 : 136}" rx="4" fill="#fff" opacity=".25"/>
    </svg>`;
    const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    artCache.set(p.id, uri);
    return uri;
  }

  // Product picture: a see-through pack render, a normal photo, or the drawn placeholder pack
  const mediaOf = p => p.pack || p.image || '';

  // If a picture path is wrong or missing, fall back to the drawn placeholder pack
  function useFallback(img, p) {
    if (!img || !mediaOf(p)) return;
    const swap = () => {
      img.closest('.has-photo, .has-pack')?.classList.remove('has-photo', 'has-pack');
      img.classList.remove('is-photo');
      img.src = packArt(p);
    };
    img.addEventListener('error', swap, { once: true });
    if (img.complete && img.naturalWidth === 0) swap();
  }

  function cardHTML(p) {
    const media = p.pack ? ' has-pack' : (p.image ? ' has-photo' : '');
    const facts = (p.facts || []).slice(0, 3).map(f => `<li>${esc(f.title)}</li>`).join('');
    return `
      <article class="product-card" data-id="${esc(p.id)}"
        style="--hue:${colorFor(p.category)}; view-transition-name: product-${cssIdent(p.id)}">
        <div class="product-media${media}">
          ${p.badge ? `<span class="product-badge">${esc(p.badge)}</span>` : ''}
          <img src="${esc(mediaOf(p) || packArt(p))}" alt="${esc(p.name)}" loading="lazy" decoding="async" />
        </div>
        <div class="product-body">
          <span class="product-cat">${esc(p.category)}</span>
          <h3 class="product-name">${esc(p.name)}</h3>
          <p class="product-tagline">${esc(p.tagline)}</p>
          ${facts ? `<ul class="product-facts">${facts}</ul>` : ''}
          <button type="button" class="card-link" data-open="${esc(p.id)}">
            View details <svg class="icon"><use href="#i-arrow-right" /></svg>
          </button>
        </div>
      </article>`;
  }

  function renderChips() {
    const chips = ['All', ...categories].map(cat => {
      const count = cat === 'All' ? products.length : products.filter(p => p.category === cat).length;
      return `<button type="button" class="chip-btn" data-cat="${esc(cat)}" aria-pressed="${cat === activeCategory}">
        ${esc(cat)} <span class="count">${count}</span></button>`;
    });
    chipsWrap.innerHTML = chips.join('');
  }

  function matches(p) {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;
    if (!query) return true;
    return [
      p.name, p.category, p.type, p.tagline, p.description, ...(p.composition || []),
      ...(p.facts || []).map(f => f.title),
      ...(p.benefits || []).map(b => (typeof b === 'string' ? b : b.text)),
    ]
      .join(' ')
      .toLowerCase()
      .includes(query);
  }

  function renderProducts() {
    const list = products.filter(matches);
    grid.innerHTML = list.map(cardHTML).join('');
    emptyState.hidden = list.length > 0;

    $$('.product-card', grid).forEach((card, i) => {
      useFallback($('img', card), list[i]);
      if (firstRender) {
        card.classList.add('reveal');
        card.style.setProperty('--d', `${(i % 4) * 0.08}s`);
        revealer.observe(card);
      }
    });
    firstRender = false;
  }

  // Animate the grid re-layout with the View Transitions API where supported
  function refreshProducts() {
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(renderProducts);
    else renderProducts();
  }

  function setCategory(cat) {
    activeCategory = categories.includes(cat) ? cat : 'All';
    $$('.chip-btn', chipsWrap).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === activeCategory)));
    refreshProducts();
  }

  chipsWrap.addEventListener('click', e => {
    const btn = e.target.closest('.chip-btn');
    if (btn) setCategory(btn.dataset.cat);
  });

  searchInput.addEventListener('input', debounce(() => {
    query = searchInput.value.trim().toLowerCase();
    refreshProducts();
  }, 180));

  /* ---------- Product details popup ----------
     A scrolling product page built from the fields in js/products.js.
     Every section is skipped when its field is empty. */
  const NUMBER_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
  const asList = value => [].concat(value || []).filter(Boolean);
  // *words* in a title are shown in the brand gradient
  const fancy = text => esc(text).replace(/\*(.+?)\*/g, '<em>$1</em>');
  const svgIcon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${esc(id || 'i-check')}" /></svg>`;

  // "IMMUNEL 100" -> IMMUNEL <span>100</span>, "AD100" -> AD<span>100</span>
  function nameHTML(name) {
    const text = String(name).trim();
    const words = text.split(/\s+/);
    if (words.length > 1) return `${esc(words.slice(0, -1).join(' '))} <span>${esc(words.at(-1))}</span>`;
    const m = text.match(/^(.*\D)(\d+)$/);
    return m ? `${esc(m[1])}<span>${esc(m[2])}</span>` : esc(text);
  }

  const sectionHead = (eyebrow, title) => `
    <div class="pd-head reveal">
      ${eyebrow ? `<span class="pd-eyebrow">${esc(eyebrow)}</span>` : ''}
      ${title ? `<h3 class="pd-title">${fancy(title)}</h3>` : ''}
    </div>`;

  function heroHTML(p) {
    const main = mediaOf(p) || packArt(p);
    const pictures = [
      { src: main, kind: p.pack || !p.image ? 'pack' : 'photo' },
      ...asList(p.gallery).map(src => ({ src, kind: 'photo' })),
    ];
    const thumbs = pictures.length > 1
      ? `<div class="pd-thumbs">${pictures.map((pic, i) => `
          <button type="button" class="thumb" data-src="${esc(pic.src)}" data-kind="${pic.kind}" aria-pressed="${i === 0}" aria-label="Show picture ${i + 1}">
            <img src="${esc(pic.src)}" alt="" />
          </button>`).join('')}</div>`
      : '';
    const packs = asList(p.packSizes).map(size => `<span class="pd-chip">${svgIcon('i-package')}${esc(size)}</span>`).join('');
    return `
      <header class="pd-hero">
        <div class="pd-dots" aria-hidden="true"></div>
        <div class="pd-hero-copy">
          <p class="pd-kicker"><span>${esc(p.category)}</span>${p.type ? `<span>${esc(p.type)}</span>` : ''}</p>
          <h2 class="pd-name" id="modal-title">${nameHTML(p.name)}</h2>
          ${p.tagline ? `<p class="pd-tagline">${esc(p.tagline)}</p>` : ''}
          ${p.company ? `<p class="pd-company"><svg class="pd-company-mark" aria-hidden="true"><use href="#logo-mark" /></svg>${esc(p.company)}</p>` : ''}
          <div class="pd-hero-actions">
            <a href="#contact" class="btn btn-light" data-enquire="${esc(p.name)}">Enquire Now ${svgIcon('i-arrow-right')}</a>
            ${packs}
          </div>
        </div>
        <div class="pd-stage">
          <div class="pd-orbit" aria-hidden="true">
            <span class="pd-ring" style="--s:400px"></span>
            <span class="pd-ring pd-ring--dash" style="--s:330px"></span>
            <span class="pd-pulse"></span><span class="pd-pulse pd-pulse--late"></span>
          </div>
          <svg class="pd-leaf" aria-hidden="true" style="--x:8%;--y:14%;--sz:38px;--t:6s"><use href="#leaf-solid" /></svg>
          <svg class="pd-leaf" aria-hidden="true" style="--x:84%;--y:8%;--sz:26px;--t:7s;--dl:-2s;--c:#4f9f2f;--rot:-30deg"><use href="#leaf-solid" /></svg>
          <svg class="pd-leaf" aria-hidden="true" style="--x:86%;--y:72%;--sz:32px;--t:8s;--dl:-4s;--dx:-12px;--dy:18px"><use href="#leaf-solid" /></svg>
          <svg class="pd-leaf" aria-hidden="true" style="--x:4%;--y:76%;--sz:24px;--t:6.5s;--dl:-1s;--c:#8fdc5f;--rot:40deg"><use href="#leaf-solid" /></svg>
          <span class="pd-bubble" aria-hidden="true" style="--x:22%;--sz:10px;--t:7s"></span>
          <span class="pd-bubble" aria-hidden="true" style="--x:70%;--sz:14px;--t:9s;--dl:-3s;--dx:-14px"></span>
          <span class="pd-bubble" aria-hidden="true" style="--x:48%;--sz:8px;--t:6s;--dl:-5s"></span>
          <span class="pd-bubble" aria-hidden="true" style="--x:80%;--sz:9px;--t:8s;--dl:-1.5s"></span>
          <img class="pd-pack${pictures[0].kind === 'photo' ? ' is-photo' : ''}" src="${esc(main)}" alt="${esc(p.name)} pack" />
          ${thumbs}
        </div>
      </header>`;
  }

  const factsHTML = p => (asList(p.facts).length ? `
    <div class="pd-facts">${asList(p.facts).map((f, i) => `
      <div class="pd-fact reveal" style="--d:${(i * 0.08).toFixed(2)}s">
        <span class="pd-ic">${svgIcon(f.icon)}</span>
        <div><strong>${esc(f.title)}</strong>${f.text ? `<small>${esc(f.text)}</small>` : ''}</div>
      </div>`).join('')}</div>` : '');

  function overviewHTML(p) {
    const comp = asList(p.composition);
    if (!p.description && !comp.length) return '';
    const rows = comp.map(line => {
      const [part, amount = ''] = String(line).split(/\s+[–—-]\s+/);
      return amount
        ? `<li><span>${esc(part)}</span><i aria-hidden="true"></i><b>${esc(amount)}</b></li>`
        : `<li class="no-amount">${svgIcon('i-check')}<span>${esc(part)}</span></li>`;
    }).join('');
    return `
      <section class="pd-sec pd-overview${comp.length ? ' has-comp' : ''}">
        ${p.description ? `<div class="reveal"><span class="pd-eyebrow">Overview</span><p class="pd-lead">${esc(p.description)}</p></div>` : ''}
        ${comp.length ? `
          <div class="pd-comp reveal" style="--d:.1s">
            <h4>${svgIcon('i-flask')}Composition</h4>
            ${p.compositionBasis ? `<p class="pd-basis">${esc(p.compositionBasis)}</p>` : ''}
            <ul>${rows}</ul>
          </div>` : ''}
      </section>`;
  }

  function howHTML(p) {
    const how = p.howItWorks;
    const items = asList(how?.items);
    if (!items.length) return '';
    const pair = items.length === 2;
    const card = (it, i) => `
      <article class="pd-card pd-how-card reveal ${i % 2 ? 'reveal--right' : 'reveal--left'}" style="--d:${(0.1 + i * 0.12).toFixed(2)}s">
        <span class="pd-ic pd-ic--lg">${svgIcon(it.icon)}</span>
        <h4>${esc(it.title)}</h4>
        <p>${esc(it.text)}</p>
        ${it.tag ? `<span class="pd-tag">${svgIcon('i-check')}${esc(it.tag)}</span>` : ''}
      </article>`;
    const hub = `
      <div class="pd-hub reveal reveal--zoom" aria-hidden="true">
        <span class="pd-hub-ring"></span><span class="pd-hub-ring pd-hub-ring--dash"></span>
        <svg class="pd-hub-mark"><use href="#logo-mark" /></svg>
      </div>`;
    return `
      <section class="pd-sec pd-tint pd-how">
        ${sectionHead(how.eyebrow || 'How it works', how.title)}
        <div class="pd-how-grid${pair ? ' is-pair' : ''}">
          ${pair ? card(items[0], 0) + hub + card(items[1], 1) : items.map(card).join('')}
        </div>
        ${how.note ? `<p class="pd-callout reveal">${esc(how.note)}</p>` : ''}
      </section>`;
  }

  function spotlightHTML(p) {
    const s = p.spotlight;
    if (!s || !(s.title || s.text)) return '';
    const antibodies = Array.from({ length: 8 }, (_, i) =>
      `<span class="pd-ab" style="--a:${i * 45}deg;--i:${i}"><svg><use href="#antibody" /></svg></span>`).join('');
    const art = s.art === 'antibodies' ? `
      <figure class="pd-spot-art reveal reveal--zoom">
        <span class="pd-ring" style="--s:92%"></span><span class="pd-ring pd-ring--dash" style="--s:76%"></span>
        <span class="pd-burst"></span>
        <svg class="pd-virus" aria-hidden="true"><use href="#virus" /></svg>
        ${antibodies}
        ${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}
      </figure>` : '';
    return `
      <section class="pd-sec pd-spot${art ? '' : ' no-art'}">
        ${art}
        <div class="pd-spot-copy">
          ${sectionHead(s.eyebrow, s.title)}
          ${s.text ? `<p class="pd-lead reveal">${esc(s.text)}</p>` : ''}
          ${asList(s.points).length ? `<ul class="pd-ticks">${asList(s.points).map((pt, i) => `
            <li class="reveal reveal--right" style="--d:${(i * 0.1).toFixed(2)}s"><span>${svgIcon('i-check')}</span>${esc(pt)}</li>`).join('')}</ul>` : ''}
          ${s.note ? `<p class="pd-tip reveal">${svgIcon('i-syringe')}<span>${esc(s.note)}</span></p>` : ''}
        </div>
      </section>`;
  }

  function benefitsHTML(p) {
    const items = asList(p.benefits).map(b => (typeof b === 'string' ? { text: b } : b));
    if (!items.length) return '';
    // 7 or 8 tiles sit best in rows of 4, 5 or 6 in rows of 3
    const cols = items.length <= 4 ? items.length : [0, 3].includes(items.length % 4) ? 4 : 3;
    return `
      <section class="pd-sec pd-dark pd-benefits">
        ${sectionHead('Key benefits', `What ${p.name} does for *your flock*`)}
        <div class="pd-tiles" style="--cols:${cols}">${items.map((b, i) => `
          <article class="pd-tile reveal" style="--d:${((i % cols) * 0.08).toFixed(2)}s;--i:${i}">
            <span class="pd-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="pd-ic">${svgIcon(b.icon || 'i-check')}</span>
            <p>${esc(b.text)}</p>
          </article>`).join('')}</div>
      </section>`;
  }

  function farmHTML(p) {
    const farm = p.onTheFarm;
    const items = asList(farm?.items);
    if (!items.length) return '';
    const band = asList(farm.band);
    return `
      <section class="pd-sec pd-farm">
        ${sectionHead('On the farm', farm.title)}
        <div class="pd-chain reveal" style="--n:${items.length}">
          <span class="pd-track" aria-hidden="true"></span><span class="pd-runner" aria-hidden="true"></span>
          ${items.map((it, i) => `
            <div class="pd-node" style="--i:${i}">
              <span class="pd-orb">${svgIcon(it.icon)}</span>
              <h4>${esc(it.title)}</h4>
              ${it.text ? `<p>${esc(it.text)}</p>` : ''}
            </div>`).join('')}
        </div>
        ${band.length ? `<p class="pd-band reveal">${band.map((b, i) =>
          `<span${i === band.length - 1 ? ' class="pd-grad"' : ''}>${esc(b)}</span>`).join('<i aria-hidden="true"></i>')}</p>` : ''}
      </section>`;
  }

  function dosageHTML(p) {
    const raw = p.dosage;
    if (!raw || (Array.isArray(raw) && !raw.length)) return '';
    // older entries may still give dosage as one line or a list of lines
    const d = typeof raw === 'string' || Array.isArray(raw) ? { notes: asList(raw) } : raw;
    const cards = asList(d.cards);
    const tables = asList(d.tables);
    const notes = asList(d.notes);
    const cardsHTML = cards.length ? `
      <div class="pd-doses">${cards.map((c, i) => `
        <div class="pd-dose reveal" style="--d:${(i * 0.12).toFixed(2)}s;--lvl:${Number(c.fill) || 0}%">
          ${c.fill ? '<span class="pd-liquid" aria-hidden="true"></span>' : ''}
          <span class="pd-dose-tag">${esc(c.label)}</span>
          <p class="pd-big"><span data-countup="${esc(c.amount)}">${esc(c.amount)}</span><small>${esc(c.unit)}</small></p>
          ${c.per ? `<p class="pd-per">${esc(c.per)}</p>` : ''}
        </div>`).join('')}</div>` : '';
    const tablesHTML = tables.length ? `
      <div class="pd-tables">${tables.map((t, i) => `
        <div class="pd-table reveal reveal--right" style="--d:${(0.1 + i * 0.12).toFixed(2)}s">
          <h4>${svgIcon('i-calc')}${esc(t.title || 'Dose guide')}</h4>
          <table>
            <thead><tr>${asList(t.head).map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${asList(t.rows).map(row => `<tr>${row.map((cell, j) =>
              (j ? `<td>${esc(cell)}</td>` : `<th scope="row">${esc(cell)}</th>`)).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>`).join('')}</div>` : '';
    // one dose table sits beside the dose cards; several go in a row below them
    const layout = cards.length && tables.length === 1 ? '' : ' is-stacked';
    return `
      <section class="pd-sec pd-tint pd-dosage">
        ${sectionHead('Dosage & administration', d.title)}
        ${cardsHTML || tablesHTML ? `<div class="pd-dose-grid${layout}">${cardsHTML}${tablesHTML}</div>` : ''}
        ${notes.length ? `<ul class="pd-notes">${notes.map((n, i) => `
          <li class="reveal" style="--d:${(i * 0.08).toFixed(2)}s">${svgIcon('i-info')}<span>${esc(n)}</span></li>`).join('')}</ul>` : ''}
      </section>`;
  }

  function stepsHTML(p) {
    const steps = asList(p.steps);
    if (!steps.length) return '';
    const title = p.stepsTitle || `${NUMBER_WORDS[steps.length] || steps.length} simple *steps*`;
    return `
      <section class="pd-sec pd-how-to">
        ${sectionHead('How to use', title)}
        <ol class="pd-steps">${steps.map((s, i) => `
          <li class="pd-step reveal" style="--d:${(i * 0.1).toFixed(2)}s;--i:${i}">
            <span class="pd-n" aria-hidden="true">${i + 1}</span>
            <span class="pd-ic pd-ic--lg">${svgIcon(s.icon)}</span>
            <h4>${esc(s.title)}</h4>
            ${s.text ? `<p>${esc(s.text)}</p>` : ''}
          </li>`).join('')}</ol>
      </section>`;
  }

  // The printed pack label, shown full size (opens the picture on its own when clicked)
  const labelHTML = p => (p.labelImage ? `
    <section class="pd-sec pd-tint pd-label-sec">
      ${sectionHead('On the pack', `The ${p.name} *label*`)}
      <a class="pd-label reveal reveal--zoom" href="${esc(p.labelImage)}" target="_blank" rel="noopener" title="Open the label full size">
        <img src="${esc(p.labelImage)}" alt="${esc(p.name)} pack label" loading="lazy" decoding="async" />
        <span class="pd-label-hint">${svgIcon('i-search')}Open full size</span>
      </a>
    </section>` : '');

  const footHTML = p => `
    <footer class="pd-foot">
      <div class="pd-foot-info">
        ${p.storage ? `<p class="pd-store">${svgIcon('i-thermo')}<span><strong>Storage:</strong> ${esc(p.storage)}</span></p>` : ''}
        ${p.warning ? `<p class="pd-warn">${svgIcon('i-alert')}${esc(p.warning)}</p>` : ''}
      </div>
      <div class="pd-foot-actions">
        <a href="#contact" class="btn btn-primary" data-enquire="${esc(p.name)}">Enquire Now ${svgIcon('i-arrow-right')}</a>
        <button type="button" class="btn btn-outline" data-close>Close</button>
      </div>
    </footer>`;

  // Dose numbers count up when they scroll into view
  function countUp(el) {
    const target = parseFloat(el.dataset.countup);
    if (reduceMotion || !(target >= 5) || !Number.isInteger(target)) return;
    const start = performance.now();
    const tick = now => {
      const t = Math.min((now - start) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 4))).toLocaleString('en-IN');
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  }

  // Sections inside the popup animate in as they scroll into view
  let sheetObserver;
  function watchSheet() {
    sheetObserver?.disconnect();
    sheetObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        $$('[data-countup]', entry.target).forEach(countUp);
        obs.unobserve(entry.target);
      });
    }, { root: modal, threshold: 0.12 });
    $$('.reveal', modalBody).forEach(el => sheetObserver.observe(el));
  }

  function openProduct(id) {
    const p = products.find(item => String(item.id) === String(id));
    if (!p) return;

    modal.style.setProperty('--hue', colorFor(p.category));
    modalBody.innerHTML = `
      <article class="pd">
        ${heroHTML(p)}
        ${factsHTML(p)}
        ${overviewHTML(p)}
        ${howHTML(p)}
        ${spotlightHTML(p)}
        ${benefitsHTML(p)}
        ${farmHTML(p)}
        ${dosageHTML(p)}
        ${stepsHTML(p)}
        ${labelHTML(p)}
        ${footHTML(p)}
      </article>`;

    useFallback($('.pd-pack', modalBody), p);
    modal.showModal();
    modal.scrollTop = 0;
    watchSheet();
  }

  grid.addEventListener('click', e => {
    const btn = e.target.closest('[data-open]');
    if (btn) openProduct(btn.dataset.open);
  });

  modal.addEventListener('close', () => sheetObserver?.disconnect());

  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) { modal.close(); return; }

    const thumb = e.target.closest('.thumb');
    if (!thumb) return;
    const main = $('.pd-pack', modalBody);
    main.src = thumb.dataset.src;
    main.classList.toggle('is-photo', thumb.dataset.kind === 'photo');
    $$('.thumb', modalBody).forEach(t => t.setAttribute('aria-pressed', String(t === thumb)));
  });

  /* ---------- Contact form ---------- */
  const form = $('#contact-form');
  const toast = $('.toast');
  let toastTimer;
  let autoMessage = '';

  function showToast(message) {
    $('span', toast).textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
  }

  function prefillForm(topic, message) {
    if (topic) form.elements.topic.value = topic;
    const field = form.elements.message;
    if (message && (!field.value || field.value === autoMessage)) {
      field.value = message;
      autoMessage = message;
    }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const lines = [`Name: ${data.name}`, `Phone: ${data.phone}`];
    if (data.email) lines.push(`Email: ${data.email}`);
    lines.push(`Enquiry type: ${data.topic}`, '', data.message);

    const subject = `${data.topic} – ${data.name}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    showToast('Opening your email app to send the enquiry…');
    form.reset();
    autoMessage = '';
  });

  /* ---------- Links that pre-fill the form or filter products ---------- */
  document.addEventListener('click', e => {
    const enquire = e.target.closest('[data-enquire]');
    const topicLink = e.target.closest('[data-topic]');
    const filterLink = e.target.closest('[data-filter]');

    if (enquire) {
      modal.close();
      prefillForm('Product enquiry', `Hello, I would like to know more about ${enquire.dataset.enquire}. Please share price and availability.`);
    }
    if (topicLink) prefillForm(topicLink.dataset.topic);
    if (filterLink) setCategory(filterLink.dataset.filter);
  });

  /* ---------- Footer ---------- */
  $('#footer-categories').innerHTML = categories
    .map(cat => `<li><a href="#products" data-filter="${esc(cat)}">${esc(cat)}</a></li>`)
    .join('');
  $('#year').textContent = new Date().getFullYear();

  renderChips();
  renderProducts();
})();
