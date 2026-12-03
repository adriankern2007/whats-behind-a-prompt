/* =========================================================================
   What's Behind a Prompt? — interactions
   No libraries, no build step. Content comes from js/data.js.
   ========================================================================= */
(function () {
  'use strict';

  const D = window.PROMPT_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
  const num = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const round2 = n => Number(n.toPrecision(2)).toLocaleString('en-US');

  const state = { prompt: D.defaultPrompt, stage: 'cloud', printed: new Set() };

  /* =======================================================================
     Icons: simple 24×24 line drawings, referenced by name
     ======================================================================= */
  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 13.6c2.3.9 4 3.3 4 6.4"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    civic: '<path d="M3 21h18M4 10h16M12 3 3 8h18z"/><path d="M6 10v9M10 10v9M14 10v9M18 10v9"/>',
    bill: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    chart: '<path d="M3 20h18"/><path d="m5 16 5-5 4 3 6-7"/><path d="M15 7h5v5"/>',
    tower: '<path d="M12 2 7 22M12 2l5 20M8.5 15h7M10 9h4M5 6h14"/>',
    factory: '<path d="M3 21V11l5 3v-3l5 3V7l3-1v15z"/><path d="M16 21h5V9h-5M3 21h18"/><path d="M18 9V4"/>',
    thermo: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/><path d="M12 9v8"/>',
    drop: '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
    wheat: '<path d="M12 22V8"/><path d="M12 12c-3 0-5-2-5-5 3 0 5 2 5 5zM12 12c3 0 5-2 5-5-3 0-5 2-5 5zM12 17c-3 0-5-2-5-5 3 0 5 2 5 5zM12 17c3 0 5-2 5-5-3 0-5 2-5 5zM12 7c-1.5-1-1.5-3 0-5 1.5 2 1.5 4 0 5z"/>',
    hourglass: '<path d="M6 2h12M6 22h12M7 2v3l5 7-5 7v3M17 2v3l-5 7 5 7v3"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    pick: '<path d="m4 20 10-10"/><path d="M8 5c5-2.5 10-1 13 3-4-1.5-8-.5-11 2z"/>',
    trash: '<path d="M4 7h16M10 3h4M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="m14 7 3 3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9"/>',
    dollar: '<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.5-1.2-1.7-2-3-2-1.7 0-3 1-3 2.3s1.3 2 3 2.5 3 1.2 3 2.7-1.3 2.3-3 2.3c-1.5 0-2.7-.8-3.2-2M12 5.5v1.7M12 16.8v1.7"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    house: '<path d="M3 11 12 4l9 7v10H3z"/><path d="M10 21v-6h4v6"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    bulb: '<path d="M12 2.5a6 6 0 0 0-3.5 10.9V16h7v-2.6A6 6 0 0 0 12 2.5z"/><path d="M9.5 19h5M10.5 21.5h3"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    law: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-2.5 6a3 3 0 0 0 5 0zM20 7l-2.5 6a3 3 0 0 0 5 0z"/>',
    news: '<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v10a2 2 0 0 1-4 0M7 9h7M7 13h7M7 17h4"/>',
    pool: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M5 11c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0M5 15c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0"/>'
  };
  const ico = (name, cls = '') =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</g></svg>`;
  const hydrateIcons = (root = document) => $$('[data-ico]', root).forEach(n => {
    n.outerHTML = ico(n.dataset.ico, n.className);
  });

  /* ---------- shared observers ---------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  const observeReveals = (root = document) => $$('.reveal', root).forEach(n => revealIO.observe(n));

  function whileVisible(node, onChange) {
    new IntersectionObserver(es => es.forEach(e => onChange(e.isIntersecting)), { threshold: 0 }).observe(node);
  }

  function setPrompt(text) {
    state.prompt = (text || '').trim().replace(/\s+/g, ' ') || D.defaultPrompt;
    $$('[data-prompt]').forEach(n => { n.textContent = '"' + trunc(state.prompt, +n.dataset.prompt || 60) + '"'; });
  }

  /* =======================================================================
     00 · HERO: the chat box
     ======================================================================= */
  const input = $('#promptInput');
  const form = $('#chatForm');
  const thread = $('#chatThread');

  D.samplePrompts.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip-btn'; b.textContent = p;
    b.addEventListener('click', () => { input.value = p; autosize(); input.focus(); });
    $('#chips').append(b);
  });

  function autosize() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 140) + 'px'; }
  input.addEventListener('input', autosize);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
  });

  // Typewriter placeholder that cycles through sample prompts
  (async function cyclePlaceholder() {
    if (REDUCED) { input.placeholder = 'Ask anything…'; return; }
    let i = 0;
    for (;;) {
      const p = D.samplePrompts[i++ % D.samplePrompts.length];
      for (let k = 1; k <= p.length; k++) { input.placeholder = p.slice(0, k); await sleep(42); }
      await sleep(1700);
      for (let k = p.length; k >= 0; k--) { input.placeholder = p.slice(0, k); await sleep(16); }
      await sleep(260);
    }
  })();

  let sending = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    sending = true;
    setPrompt(input.value);
    input.value = ''; autosize();
    thread.innerHTML = '';

    const userBubble = bubble('user', esc(state.prompt));
    await sleep(350);
    const ai = bubble('ai', '<span class="typing"><i></i><i></i><i></i></span>');
    await sleep(REDUCED ? 0 : 1100);
    const secs = (1.3 + Math.random() * 1.5).toFixed(1);
    ai.innerHTML =
      '<div class="ai-head"><b>✦</b> Sure, here you go!</div>' +
      '<div class="skel"><i></i><i></i><i style="width:64%"></i></div>' +
      `<div class="ai-meta">answered in ${secs} s · price to you: $0.00</div>`;
    await sleep(500);
    const go = document.createElement('a');
    go.href = '#machine'; go.className = 'follow bubble';
    go.innerHTML = 'That felt free. <strong>Follow it down ↓</strong>';
    thread.append(go);
    requestAnimationFrame(() => go.classList.add('in'));
    sending = false;

    await sleep(1000);
    if (window.scrollY < window.innerHeight * 0.5) {
      dropCapsule(userBubble);
      await sleep(REDUCED ? 0 : 550);
      $('#machine').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
    }
  });

  function bubble(kind, html) {
    const b = document.createElement('div');
    b.className = 'bubble ' + kind;
    b.innerHTML = html;
    thread.append(b);
    requestAnimationFrame(() => b.classList.add('in'));
    return b;
  }

  // A glowing orb drops out of your message and falls into the page
  function dropCapsule(from) {
    if (REDUCED) return;
    const r = from.getBoundingClientRect();
    const c = document.createElement('div');
    c.className = 'capsule';
    c.style.left = (r.left + r.width / 2 - 14) + 'px';
    c.style.top = (r.top + r.height / 2 - 14) + 'px';
    document.body.append(c);
    const dy = window.innerHeight - r.top + 60;
    c.animate([
      { transform: 'scale(.2)', opacity: 0 },
      { transform: 'scale(1.3)', opacity: 1, offset: 0.2 },
      { transform: 'scale(1)', opacity: 1, offset: 0.35 },
      { transform: `translateY(${dy}px) scale(.5)`, opacity: 0.3 }
    ], { duration: 1300, easing: 'cubic-bezier(.55,0,.75,.35)' }).onfinish = () => c.remove();
  }

  /* =======================================================================
     Rail, stage switching, progress
     ======================================================================= */
  const STAGES = D.stages.map(s => s.id);
  const railList = $('#railList');
  D.stages.forEach(s => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#${s.id}" aria-label="${s.short}"><span class="r-dot"></span><span class="r-label">${s.short}</span></a>`;
    railList.append(li);
  });

  function setStage(id) {
    if (state.stage === id) return;
    state.stage = id;
    document.body.dataset.stage = id;
    const idx = STAGES.indexOf(id);
    const effective = idx === -1 ? STAGES.length : idx; // "sources" sits past the last rail stop
    $$('li', railList).forEach((li, i) => {
      li.classList.toggle('active', i === idx);
      li.classList.toggle('passed', i < effective);
    });
    document.body.classList.toggle('descended', effective >= 1);
    for (let i = 1; i <= Math.min(effective, STAGES.length - 1); i++) queueStage(STAGES[i]);
  }

  const stageIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setStage(e.target.dataset.stage); });
  }, { rootMargin: '-50% 0px -50% 0px' });
  $$('section[data-stage]').forEach(s => stageIO.observe(s));
  $$('li', railList)[0].classList.add('active');

  const bar = $('.progress span');
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* =======================================================================
     The receipt
     ======================================================================= */
  const rLines = $('#rLines');
  const paper = $('#receiptPaper');
  let lineCount = 0;
  $('#rOrder').textContent = '#' + String(Math.floor(rand(1000, 9999)));
  $('#rDate').textContent = new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const bc = $('#rBarcode');
  for (let i = 0; i < 58; i++) {
    const b = document.createElement('i');
    b.style.width = pick([1, 1, 1, 2, 2, 3]) + 'px';
    b.style.marginRight = pick([0, 1, 1, 2]) + 'px';
    bc.append(b);
  }

  const queue = [];
  let busy = false;
  function queueStage(id) {
    if (state.printed.has(id)) return;
    state.printed.add(id);
    if (id === 'ledger') queue.push(printTotal);
    else if (D.receipt[id]) queue.push(() => printSection(D.receipt[id]));
    pump();
  }
  async function pump() {
    if (busy) return;
    busy = true;
    while (queue.length) await queue.shift()();
    busy = false;
  }
  async function printSection(r) {
    const h = document.createElement('div');
    h.className = 'r-sec'; h.textContent = r.title;
    rLines.append(h);
    for (const [k, v] of r.lines) await typeLine(k, v);
  }
  async function typeLine(k, v, cls = '') {
    const line = document.createElement('div');
    line.className = 'r-line ' + cls;
    line.innerHTML = '<span class="k"></span><span class="lead"></span><span class="v"></span>';
    rLines.append(line);
    await typeInto(line.children[0], k);
    await typeInto(line.children[2], v);
    lineCount++;
    $('#receiptCount').textContent = lineCount;
    paper.scrollTop = paper.scrollHeight;
    if (!REDUCED) paper.animate([{ transform: 'translateY(-2px)' }, { transform: 'none' }], { duration: 140 });
  }
  async function typeInto(node, text) {
    if (REDUCED) { node.textContent = text; return; }
    for (let i = 1; i <= text.length; i++) { node.textContent = text.slice(0, i); await sleep(15); }
  }
  async function printTotal() {
    const rule = document.createElement('div');
    rule.className = 'r-rule';
    rLines.append(rule);
    await typeLine('SUBTOTAL (YOU)', '$0.00', 'strong');
    await typeLine('PAID ELSEWHERE', 'see above', 'strong');
    const t = document.createElement('div');
    t.className = 'r-thanks';
    t.innerHTML = '*** THANK YOU ***<br>COSTS NOT INCLUDED<br>IN PRICE';
    rLines.append(t);
    bc.classList.add('show');
    setTimeout(() => { paper.scrollTop = paper.scrollHeight; }, 850);
  }

  const fab = $('#receiptFab');
  fab.addEventListener('click', () => {
    const open = document.body.classList.toggle('receipt-open');
    fab.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { document.body.classList.remove('receipt-open'); fab.setAttribute('aria-expanded', 'false'); }
  });

  /* =======================================================================
     "Who benefits? Who pays?": icon tokens for each layer
     ======================================================================= */
  const miniScale =
    '<svg class="lg-scale" viewBox="0 0 64 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
    '<path d="M32 12V36M22 37H42"/><g class="beam"><path d="M8 12H56"/><path d="M8 12L3 24H13Z M56 12L51 24H61Z"/></g></g></svg>';

  $$('[data-ledger]').forEach(node => {
    const L = D.ledgers[node.dataset.ledger];
    if (!L) return;
    const tok = (x, side, i) =>
      `<button type="button" class="tok ${side}" data-side="${side}" data-i="${i}" style="--i:${i}">` +
      `<span class="tok-ico">${ico(x.icon)}<i class="tok-badge">${side === 'gain' ? '✓' : '✕'}</i></span>` +
      `<span class="tok-name">${x.who}</span></button>`;
    node.classList.add('reveal');
    node.innerHTML =
      `<div class="lg-head"><span class="lg-q">Who benefits?</span>${miniScale}<span class="lg-q cost">Who pays?</span></div>` +
      '<div class="lg-body">' +
      `<div class="lg-side gain">${L.benefits.map((x, i) => tok(x, 'gain', i)).join('')}</div>` +
      `<div class="lg-side cost">${L.pays.map((x, i) => tok(x, 'cost', i + L.benefits.length)).join('')}</div>` +
      '</div>' +
      '<div class="lg-foot"><span class="lg-key"><b>✓</b> chose it <b class="cost">✕</b> never asked</span>' +
      '<span class="lg-detail">Tap anyone to see why</span></div>';

    const detail = $('.lg-detail', node);
    const show = b => {
      const side = b.dataset.side;
      const x = side === 'gain' ? L.benefits[+b.dataset.i] : L.pays[+b.dataset.i - L.benefits.length];
      $$('.tok', node).forEach(t => t.classList.toggle('on', t === b));
      detail.className = 'lg-detail ' + side;
      detail.innerHTML = `<b>${x.who}:</b> ${x.what}`;
    };
    node.addEventListener('mouseover', e => { const b = e.target.closest('.tok'); if (b) show(b); });
    node.addEventListener('focusin', e => { const b = e.target.closest('.tok'); if (b) show(b); });
    node.addEventListener('click', e => { const b = e.target.closest('.tok'); if (b) show(b); });
  });

  /* =======================================================================
     Count-up numbers
     ======================================================================= */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const n = e.target, end = parseFloat(n.dataset.count), dec = +(n.dataset.decimals || 0);
      if (REDUCED) { n.textContent = num(end, dec); return; }
      const t0 = performance.now(), dur = 1700;
      (function step(t) {
        const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        n.textContent = num(end * eased, dec);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(n => countIO.observe(n));

  /* =======================================================================
     01 · MACHINE: server racks + "counted in homes"
     ======================================================================= */
  (function buildRacks() {
    const wrap = $('#racks');
    const n = window.innerWidth < 600 ? 4 : window.innerWidth < 1000 ? 6 : 8;
    wrap.style.setProperty('--n', n);
    for (let r = 0; r < n; r++) {
      const rack = document.createElement('div');
      rack.className = 'rack';
      let html = `<div class="rack-label">R-${String(r + 1).padStart(2, '0')}</div>`;
      for (let u = 0; u < 18; u++) {
        html += '<div class="u">';
        for (let l = 0; l < 3; l++) {
          const c = Math.random() < 0.12 ? ' g' : Math.random() < 0.06 ? ' a' : '';
          html += `<span class="led${c}" style="--d:${rand(0.5, 3).toFixed(2)}s;--dl:${(-rand(0, 3)).toFixed(2)}s"></span>`;
        }
        html += '<span class="vent"></span></div>';
      }
      rack.innerHTML = html;
      wrap.append(rack);
    }
    if (REDUCED) return;
    const units = $$('.u', wrap);
    let visible = false;
    whileVisible(wrap, v => { visible = v; });
    setInterval(() => {
      if (!visible) return;
      const burst = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < burst; i++) {
        const u = pick(units);
        u.classList.add('hit');
        setTimeout(() => u.classList.remove('hit'), 160 + Math.random() * 260);
      }
    }, 130);
  })();

  $$('.houses').forEach(h => {
    const n = +h.dataset.n;
    h.innerHTML = Array.from({ length: n }, (_, i) => `<span style="--i:${i}">${ico('house')}</span>`).join('');
  });

  /* =======================================================================
     02 · POWER: towers, estimate strip, scaler with pictogram
     ======================================================================= */
  (function buildTowers() {
    const svg = $('#towers');
    const xs = [150, 450, 750, 1050];
    const arms = [[-62, 82], [62, 82], [-46, 120], [46, 120]];
    let towers = '', wires = '', current = '';

    xs.forEach(x => {
      const base = 266, a1 = 74, a2 = 112, top = 30;
      const lx = y => x - 9 - ((y - a1) * 25) / (base - a1);
      const rx = y => 2 * x - lx(y);
      let d = `M${x - 34} ${base} L${x - 9} ${a1} L${x} ${top} L${x + 9} ${a1} L${x + 34} ${base}`;
      d += ` M${x - 62} ${a1} H${x + 62} M${x - 46} ${a2} H${x + 46}`;
      d += ` M${x - 62} ${a1} L${x - 6} ${a1 - 22} M${x + 62} ${a1} L${x + 6} ${a1 - 22}`;
      d += ` M${x - 46} ${a2} L${lx(a2 - 14)} ${a2 - 14} M${x + 46} ${a2} L${rx(a2 - 14)} ${a2 - 14}`;
      arms.forEach(([dx, y]) => { d += ` M${x + dx} ${y - 8} V${y}`; });
      for (let y = base; y > a1 + 20; y -= 30) {
        const y2 = y - 30;
        d += ` M${lx(y)} ${y} L${rx(y2)} ${y2} M${rx(y)} ${y} L${lx(y2)} ${y2} M${lx(y2)} ${y2} H${rx(y2)}`;
      }
      towers += `<path d="${d}"/>`;
    });

    const ext = [-150, ...xs, 1350];
    for (let i = 0; i < ext.length - 1; i++) {
      arms.forEach(([dx, y], j) => {
        const x1 = ext[i] + dx, x2 = ext[i + 1] + dx;
        const d = `M${x1} ${y} Q${(x1 + x2) / 2} ${y + 50 + (j % 2) * 4} ${x2} ${y}`;
        wires += `<path class="wire" d="${d}"/>`;
        current += `<path class="current" style="animation-delay:${(-Math.random() * 3).toFixed(2)}s;animation-duration:${rand(2, 3.6).toFixed(2)}s" d="${d}"/>`;
      });
    }
    svg.innerHTML = `<g>${wires}</g><g>${current}</g><g class="tower">${towers}</g>`;
  })();

  (function buildStrip() {
    const strip = $('#strip');
    const pos = v => ((Math.log10(v) + 1) / 2) * 100; // 0.1 Wh → 0%, 10 Wh → 100%
    let html = '<div class="axis"></div>';
    [0.1, 0.3, 1, 3, 10].forEach(t => { html += `<div class="tick" style="left:${pos(t)}%"><span>${t} Wh</span></div>`; });
    D.estimates.forEach(e => {
      html += `<div class="mk ${e.side}${e.ref ? ' ref' : ''}${pos(e.value) > 60 ? ' flip' : ''}" style="left:${pos(e.value)}%;--h:${e.h}px" title="${esc(e.note)}">` +
        `<span class="mk-stem"></span><span class="mk-dot"></span>` +
        `<span class="mk-label"><b>${e.value} Wh</b>${e.who}</span></div>`;
    });
    strip.innerHTML = html;
    $('#estList').innerHTML = D.estimates
      .slice().sort((a, b) => a.value - b.value)
      .map(e => `<li class="${e.ref ? 'ref' : ''}"><b>${e.value} Wh</b>${e.who}</li>`).join('');
  })();

  (function buildScaler() {
    const E = D.energy, stops = D.scaleStops;
    const range = $('#scaleRange'), list = $('#stops');
    list.innerHTML = stops.map((s, i) => `<li data-i="${i}"><b>${s.label}</b><small>${s.sub}</small></li>`).join('');
    list.addEventListener('click', e => {
      const li = e.target.closest('li');
      if (li) { range.value = li.dataset.i; update(); }
    });
    range.addEventListener('input', update);

    const sig = n => {
      if (n >= 100) return Math.round(Number(n.toPrecision(2))).toLocaleString('en-US');
      if (n >= 10) return Math.round(n).toString();
      if (n >= 1) return n.toFixed(1).replace(/\.0$/, '');
      return n.toFixed(2);
    };
    const fmtE = wh => {
      const u = [['Wh', 1], ['kWh', 1e3], ['MWh', 1e6], ['GWh', 1e9]];
      let i = 0;
      while (i < u.length - 1 && wh >= u[i + 1][1]) i++;
      return [sig(wh / u[i][1]), u[i][0]];
    };
    const fmtRange = (lo, hi) => {
      const [a, ua] = fmtE(lo), [b, ub] = fmtE(hi);
      return ua === ub ? `${a}–${b} ${ub}` : `${a} ${ua} – ${b} ${ub}`;
    };
    const fmtMass = g => (g >= 1e6 ? sig(g / 1e6) + ' t' : g >= 1e3 ? sig(g / 1e3) + ' kg' : sig(g) + ' g');

    function update() {
      const s = stops[+range.value];
      const lo = E.low * s.n, hi = E.high * s.n;
      $$('li', list).forEach((li, i) => li.classList.toggle('on', i === +range.value));
      $('#soN').textContent = s.n === 1 ? '1 prompt' : `${round2(s.n)} prompts`;
      $('#soBig').textContent = fmtRange(lo, hi);
      $('#soCo2').innerHTML = `CO2e<b>${fmtMass(E.co2Low * s.n)} – ${fmtMass(E.co2High * s.n)}</b>`;

      // pictogram: solid icons = low estimate, outline icons = high estimate
      const uLo = lo * s.per, uHi = hi * s.per;
      const solid = Math.max(1, Math.round(uLo / s.each));
      const total = Math.max(solid, Math.round(uHi / s.each));
      $('#soPic').innerHTML = Array.from({ length: total }, (_, i) =>
        `<span class="${i < solid ? 'lo' : 'hi'}" style="--i:${i}">${ico(s.icon)}</span>`).join('');
      const eachTxt = s.each === 1 ? `1 ${s.unit}` : `${num(s.each)} ${s.unitPl}`;
      $('#soEq').innerHTML =
        `<b>${sig(uLo)}–${sig(uHi)}</b> ${s.unitPl}` +
        `<span class="so-key"><span><i class="k-lo"></i>low estimate</span><span><i class="k-hi"></i>high estimate</span><span>1 icon = ${eachTxt}</span></span>`;
    }
    update();
  })();

  /* =======================================================================
     03 · WATER: ripples, bottle, pools, places
     ======================================================================= */
  (function ripples() {
    const canvas = $('#ripples');
    if (!canvas || REDUCED) return;
    const ctx = canvas.getContext('2d');
    const drops = [];
    let w = 0, h = 0, running = false, lastPointer = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(x, y, big) {
      drops.push({ x, y, r: 0, max: big ? 170 : rand(60, 150), speed: big ? 1.4 : rand(0.45, 0.9) });
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      if (Math.random() < 0.07) spawn(Math.random() * w, Math.random() * h);
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.r += d.speed;
        const life = 1 - d.r / d.max;
        if (life <= 0) { drops.splice(i, 1); continue; }
        for (let k = 0; k < 3; k++) {
          const rr = d.r - k * 16;
          if (rr <= 0) continue;
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, rr, rr * 0.34, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(52,228,212,${(life * 0.45 * (1 - k * 0.3)).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }
    window.addEventListener('resize', resize);
    resize();
    whileVisible(canvas.parentElement, v => {
      if (v && !running) { running = true; resize(); requestAnimationFrame(frame); }
      if (!v) running = false;
    });
    canvas.parentElement.addEventListener('pointermove', e => {
      const now = performance.now();
      if (now - lastPointer < 110) return;
      lastPointer = now;
      const r = canvas.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top, true);
    });
  })();

  (function bottle() {
    const B = { n: 0, mode: 'google' };
    const waterG = $('#waterG');
    const Y_EMPTY = 344, Y_FULL = 52;
    const miniSvg = '<svg viewBox="0 0 10 22"><path d="M3.5 0h3v3c0 1 3.5 2 3.5 5v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V8c0-3 3.5-4 3.5-5z" fill="currentColor"/></svg>';

    $$('.seg button').forEach(b => b.addEventListener('click', () => {
      B.mode = b.dataset.mode;
      $$('.seg button').forEach(x => x.classList.toggle('on', x === b));
      update();
    }));
    $$('[data-add]').forEach(b => b.addEventListener('click', () => {
      const add = +b.dataset.add;
      B.n = add === 0 ? 0 : B.n + add;
      update();
    }));

    function update() {
      const per = D.water[B.mode];
      const ml = B.n * per;
      const bottles = Math.floor(ml / 500);
      const frac = (ml % 500) / 500;
      waterG.style.transform = `translateY(${Y_EMPTY - frac * (Y_EMPTY - Y_FULL)}px)`;
      $('#wCount').textContent = num(B.n);
      if (ml >= 10000) { $('#wMl').textContent = num(ml / 1000, 1); $('#wUnit').textContent = 'liters of water'; }
      else { $('#wMl').textContent = num(ml, ml < 10 ? 2 : 0); $('#wUnit').textContent = 'mL of water'; }
      $('#wBottles').textContent = num(bottles);
      const shown = Math.min(bottles, 40);
      $('#minis').innerHTML = miniSvg.repeat(shown) + (bottles > shown ? `<span>+${num(bottles - shown)}</span>` : '');
      $('#wNote').innerHTML = B.mode === 'google'
        ? 'Counts only on-site cooling: <b>~5 drops</b> a prompt.'
        : 'Also counts water at the power plant: <b>1 bottle per 10–50 answers</b>. About 60× more. Who decides what counts?';
    }
    update();
  })();

  $('#pools').innerHTML = Array.from({ length: 9 }, (_, i) => `<span style="--i:${i}">${ico('pool')}</span>`).join('') +
    '<small>1 icon = 1,000 Olympic pools</small>';

  $('#places').innerHTML = D.places.map(p => `
    <article class="place ${p.todo ? 'todo' : 'panel'} reveal">
      <div class="coords">${p.coords}</div>
      <h4>${p.name}</h4>
      <p>${p.text}</p>
      <div class="place-pays">${ico('users')}<span><b>Pays:</b> ${p.pays}</span></div>
    </article>`).join('');

  /* =======================================================================
     04 · EARTH: strata + periodic table
     ======================================================================= */
  (function strata() {
    const svg = $('#strata');
    const W = 1200, H = 700;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cols = ['#2c160c', '#3a1d10', '#4a2614', '#5a2f18', '#6b391d', '#7a4322', '#8c4f28'];
    let out = '';
    cols.forEach((c, i) => {
      const y0 = 90 + i * 85;
      let d = `M0 ${y0}`;
      for (let x = 0; x <= W; x += 30) {
        const y = y0 + Math.sin(x / 180 + i * 1.7) * 16 + Math.sin(x / 47 + i) * 4;
        d += ` L${x} ${y.toFixed(1)}`;
      }
      out += `<path d="${d} L${W} ${H} L0 ${H} Z" fill="${c}"/>`;
    });
    for (let k = 0; k < 70; k++) {
      const x = rand(0, W), y = rand(160, H), s = rand(2, 6);
      if (Math.random() < 0.35) {
        out += `<path class="crystal" style="--d:${rand(2.5, 6).toFixed(1)}s;--dl:${(-rand(0, 6)).toFixed(1)}s" d="M${x} ${y - s * 1.6} L${x + s} ${y} L${x} ${y + s * 1.6} L${x - s} ${y} Z"/>`;
      } else {
        out += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(s * 1.6).toFixed(1)}" ry="${s.toFixed(1)}" fill="rgba(0,0,0,.25)"/>`;
      }
    }
    svg.innerHTML = out;
  })();

  (function periodicTable() {
    const table = $('#ptable'), detail = $('#elDetail');
    D.elements.forEach((e, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'el' + (e.pending ? ' pending' : '');
      b.innerHTML = `<span class="z">${e.z}</span><span class="sym">${e.sym}</span><span><span class="nm">${e.name}</span><br><span class="role">${e.role}</span></span>`;
      b.addEventListener('click', () => select(i));
      table.append(b);
    });
    function select(i) {
      const e = D.elements[i];
      $$('.el', table).forEach((b, j) => b.classList.toggle('active', j === i));
      const head = `<div class="ed-head"><span class="ed-sym">${e.sym}</span><span class="ed-name"><small>${e.z} · ${e.role}</small>${e.name}</span></div>`;
      const row = (icon, label, text, cls = '') =>
        `<div class="ed-row ${cls}">${ico(icon)}<div><span class="ed-k">${label}</span><span class="ed-v">${text}</span></div></div>`;
      const share = e.share
        ? `<div class="share"><div class="share-bar" style="--p:${e.share.pct}"><span></span></div><div class="share-k"><b>${e.share.pct}%</b> ${e.share.who}</div></div>`
        : '';
      detail.innerHTML = e.pending
        ? head + `<div class="todo"><p>${e.todo}</p></div>`
        : head + row('chip', 'In the stack', e.use) + row('pin', 'Comes from', e.from) + share +
          row('users', 'Who pays', e.pays, 'pays') + `<cite>${e.src}</cite>`;
      detail.classList.remove('fade-in'); void detail.offsetWidth; detail.classList.add('fade-in');
    }
    select(D.elements.findIndex(e => e.sym === 'Co'));
  })();

  /* =======================================================================
     05 · PEOPLE: fragments, bookshelf, mosaic, timeline
     ======================================================================= */
  (function fragments() {
    if (REDUCED) return;
    const box = $('#fragments');
    const place = s => {
      const leftSide = Math.random() < 0.5;
      s.style.left = (leftSide ? rand(-4, 16) : rand(68, 88)) + '%';
      s.style.top = rand(3, 95) + '%';
      s.style.fontSize = rand(0.9, 1.6).toFixed(2) + 'rem';
    };
    D.fragments.forEach(t => {
      const s = document.createElement('span');
      s.className = 'frag'; s.textContent = t;
      place(s);
      s.style.setProperty('--dur', rand(14, 26).toFixed(1) + 's');
      s.style.setProperty('--dl', (-rand(0, 26)).toFixed(1) + 's');
      s.addEventListener('animationiteration', () => place(s));
      box.append(s);
    });
  })();

  (function shelf() {
    const s = $('#shelf'), cap = $('#shelfCaption');
    const n = D.books.spines;
    const palette = ['#8c2f27', '#2f4a5c', '#b48a3c', '#41553a', '#6b3d52', '#1f2a44', '#a8572e', '#cdb894', '#3d3a35', '#6f8285', '#c49a6c', '#5a2a22', '#274b45'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'spine';
      b.dataset.i = i;
      b.dataset.g = pick(D.shelfGenres);
      b.setAttribute('aria-label', `Spine ${i + 1} of ${n}: 1,000 books`);
      b.style.setProperty('--h', Math.round(rand(74, 112)) + 'px');
      b.style.setProperty('--c', pick(palette));
      b.style.setProperty('--in', pick([0, 0, 1, 2, 3]) + 'px');
      if (Math.random() < 0.025) b.style.setProperty('--r', pick([-5, 4]) + 'deg');
      frag.append(b);
    }
    s.append(frag);

    const show = b => {
      $$('.spine.pulled', s).forEach(x => x.classList.remove('pulled'));
      b.classList.add('pulled');
      cap.innerHTML = `<b>Spine ${+b.dataset.i + 1} of ${n} · ~1,000 books · mostly ${b.dataset.g}</b>Somewhere in here: ${pick(D.shelfStories)}.`;
    };
    s.addEventListener('mouseover', e => { if (e.target.classList.contains('spine')) show(e.target); });
    s.addEventListener('focusin', e => { if (e.target.classList.contains('spine')) show(e.target); });
    s.addEventListener('click', e => { if (e.target.classList.contains('spine')) show(e.target); });

    let counted = false;
    whileVisible(s, v => {
      if (!v || counted) return;
      counted = true;
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min(1, (t - t0) / 1600);
        $('#shelfCount').textContent = `${Math.round(n * (1 - Math.pow(1 - k, 3)))} × 1,000 books`;
        if (k < 1 && !REDUCED) requestAnimationFrame(step);
        else $('#shelfCount').textContent = `${n} × 1,000 books`;
      })(t0);
    });
  })();

  (function mosaic() {
    const m = $('#mosaic');
    const colors = ['#b3332a', '#2f4a5c', '#c49a6c', '#41553a', '#6b3d52', '#1f2a44', '#d9c7a3', '#a8572e', '#6f8285', '#3d3a35', '#e8b04a', '#7a8a5a'];
    m.innerHTML = Array.from({ length: 400 }, () => `<i style="background:${pick(colors)};opacity:${rand(0.55, 1).toFixed(2)}"></i>`).join('');
    if (REDUCED) return;
    const tiles = $$('i', m);
    let visible = false;
    whileVisible(m, v => { visible = v; });
    setInterval(() => {
      if (!visible) return;
      for (let k = 0; k < 6; k++) {
        const t = pick(tiles);
        t.style.background = pick(colors);
        t.classList.remove('blink'); void t.offsetWidth; t.classList.add('blink');
      }
    }, 160);
  })();

  $('#timeline').innerHTML = D.timeline.map(t =>
    `<li class="${t.todo ? 'todo-li' : ''}"><span class="tl-ico">${ico(t.icon)}</span><div><div class="tl-date">${t.date}</div><div class="tl-text">${t.text}</div></div></li>`
  ).join('');

  /* =======================================================================
     06 · LEDGER: world map of where the costs land
     ======================================================================= */
  (function worldMap() {
    // Land mask at 5° resolution. Each row is a band of latitude (77.5°N … 52.5°S);
    // each pair is a run of land in degrees of longitude. Hand-drawn, so it's approximate.
    const LAND = [
      [[-105, -18], [10, 27], [95, 110]],
      [[-125, -72], [-56, -22], [52, 58], [68, 118], [122, 132]],
      [[-180, -172], [-165, -82], [-76, -62], [-53, -32], [13, 180]],
      [[-165, -95], [-78, -64], [-50, -41], [-24, -13], [5, 17], [21, 178]],
      [[-158, -152], [-136, -92], [-77, -61], [-7, -2], [6, 19], [21, 137], [156, 163]],
      [[-128, -82], [-79, -56], [-10, -6], [-5, 2], [4, 141], [142, 145], [156, 160]],
      [[-125, -92], [-85, -65], [-59, -53], [-4, 140], [142, 144]],
      [[-124, -70], [-9, 3], [8, 15], [18.5, 28], [41.5, 47.5], [52, 131], [140, 145]],
      [[-123, -76], [-9, -1], [12.5, 17], [21, 24], [26.5, 49], [53.5, 122.5], [126.5, 129.5], [137, 141]],
      [[-117, -80], [-9.5, 15], [20, 23], [35, 121], [129.5, 134.5]],
      [[-115, -112], [-110, -97], [-82.5, -80], [-13.5, 49.5], [52.5, 120.5]],
      [[-106, -98], [-84, -77], [-16.5, 36.5], [39, 59.5], [68.5, 114], [120, 123]],
      [[-101.5, -88], [-73, -70], [-16, 38.5], [43, 56], [73, 83.5], [94.5, 107], [120, 122.5]],
      [[-87.5, -83.5], [-16.8, 43.3], [74.8, 80.2], [98.5, 99.5], [102, 109.3], [121, 125]],
      [[-82, -59], [-12.8, 49.8], [79, 83], [99.5, 101], [122, 126.5]],
      [[-79, -50], [9.8, 45.5], [97.5, 104], [110, 118], [127.5, 129]],
      [[-80.5, -40], [10, 41], [101, 106.5], [110, 116.5], [119.5, 123], [128, 131], [133, 141]],
      [[-79.6, -34.8], [12.8, 39.5], [105.5, 114.5], [138, 147]],
      [[-77, -38.3], [13.5, 40.5], [130.5, 136.5], [141.5, 143.5]],
      [[-71.5, -39], [11.8, 38], [43.9, 49.5], [122.2, 146.2], [177, 180]],
      [[-70.3, -41.5], [14.4, 35.5], [43.3, 47.8], [113.7, 150.5]],
      [[-71, -48.5], [15.5, 32.7], [114.2, 153.4]],
      [[-71.5, -52.5], [18.2, 28.8], [115.7, 125], [133.8, 152.5]],
      [[-73.5, -57], [140, 149.9], [174.6, 178.5]],
      [[-74.2, -63.6], [145.3, 148.3], [171, 173.8]],
      [[-75.5, -65.8]],
      [[-75, -68.4]]
    ];
    const COLORS = { benefit: '#ffffff', machine: '#8b9cff', power: '#ffb22e', water: '#2fd9e8', earth: '#ea7440', people: '#ff7aa8' };
    const LABELS = { benefit: 'Profit pools', machine: 'Machine', power: 'Power', water: 'Water', earth: 'Earth', people: 'People' };
    const X = lon => (lon + 180) * 2;
    const Y = lat => (80 - lat) * 2;

    let dots = '';
    LAND.forEach((runs, r) => {
      const lat = 77.5 - 5 * r;
      for (let c = 0; c < 72; c++) {
        const lon = -177.5 + 5 * c;
        if (runs.some(([a, b]) => lon >= a && lon <= b)) dots += `<circle cx="${X(lon)}" cy="${Y(lat)}" r="2.3"/>`;
      }
    });

    const pins = D.mapPins;
    const hub = pins.find(p => p.layer === 'benefit');
    let arcs = '', marks = '';
    pins.forEach((p, i) => {
      const x = X(p.lon), y = Y(p.lat), col = COLORS[p.layer];
      if (p !== hub) {
        const hx = X(hub.lon), hy = Y(hub.lat);
        const d = Math.hypot(hx - x, hy - y);
        const cx = (x + hx) / 2, cy = Math.min(y, hy) - d * 0.28;
        arcs += `<path class="arc" style="--c:${col};--i:${i}" d="M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}"/>`;
      }
      marks += `<g class="pin ${p.layer}${p.todo ? ' todo' : ''}" data-i="${i}" tabindex="0" style="--c:${col};--i:${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">` +
        `<circle class="pulse" r="5"/><circle class="hit" r="11"/><circle class="core" r="${p === hub ? 6 : 4.2}"/></g>`;
    });
    $('#mapSvg').innerHTML = `<g class="land">${dots}</g><g class="arcs">${arcs}</g><g class="pins">${marks}</g>`;

    const used = Object.keys(COLORS).filter(k => pins.some(p => p.layer === k));
    $('#mapLegend').innerHTML = used.map(k => `<span><i style="--c:${COLORS[k]}" class="${k}"></i>${LABELS[k]}</span>`).join('');
    const costCount = pins.filter(p => p.layer !== 'benefit').length;
    $('#mapCount').innerHTML = `<span><b>1</b> place collects most of the profit</span><span><b>${costCount}</b> places pay the costs</span><span class="muted">…plus everyone whose work trained the model</span>`;

    const tip = $('#mapTip'), map = $('#map');
    const show = g => {
      const p = pins[+g.dataset.i];
      tip.hidden = false;
      tip.style.left = (X(p.lon) / 720 * 100) + '%';
      tip.style.top = (Y(p.lat) / 270 * 100) + '%';
      tip.style.setProperty('--c', COLORS[p.layer]);
      tip.classList.toggle('below', p.lat > 30);
      tip.innerHTML = `<span class="tip-layer">${LABELS[p.layer]}</span><b>${p.name}</b>${p.line}`;
      $$('.pin', map).forEach(x => x.classList.toggle('on', x === g));
    };
    map.addEventListener('mouseover', e => { const g = e.target.closest('.pin'); if (g) show(g); });
    map.addEventListener('focusin', e => { const g = e.target.closest('.pin'); if (g) show(g); });
    map.addEventListener('click', e => { const g = e.target.closest('.pin'); if (g) show(g); });
    map.addEventListener('mouseleave', () => { tip.hidden = true; $$('.pin', map).forEach(x => x.classList.remove('on')); });
  })();

  /* =======================================================================
     06 · LEDGER: weigh it yourself
     ======================================================================= */
  (function weigh() {
    const W = {
      benefits: D.weigh.benefits.map(x => ({ ...x, w: 1 })),
      costs: D.weigh.costs.map(x => ({ ...x, w: 1 }))
    };
    const svg = $('#scaleSvg');
    const pan = (label, cls) =>
      `<g class="pan ${cls}"><path class="chain" d="M0 0 L-62 104 M0 0 L62 104"/><g class="blocks"></g>` +
      `<path class="dish" d="M-80 104 Q0 148 80 104 Z"/><text y="172" text-anchor="middle">${label}</text></g>`;
    svg.innerHTML =
      '<path d="M300 86 V330"/><path class="thick" d="M236 336 H364"/><path d="M282 334 L300 300 L318 334"/>' +
      '<g id="beam"><path class="thick" d="M80 80 H520"/><circle cx="80" cy="80" r="4"/><circle cx="520" cy="80" r="4"/></g>' +
      '<circle class="pivot" cx="300" cy="80" r="9"/>' +
      pan('BENEFITS', 'gain') + pan('COSTS', 'cost');
    const panL = $('.pan.gain', svg), panR = $('.pan.cost', svg), beam = $('#beam', svg);

    const S = { th: 0, target: 0, v: 0, raf: 0 };
    function apply() {
      const r = (S.th * Math.PI) / 180, L = 220;
      beam.setAttribute('transform', `rotate(${S.th.toFixed(3)} 300 80)`);
      panL.setAttribute('transform', `translate(${(300 - L * Math.cos(r)).toFixed(2)} ${(80 - L * Math.sin(r)).toFixed(2)})`);
      panR.setAttribute('transform', `translate(${(300 + L * Math.cos(r)).toFixed(2)} ${(80 + L * Math.sin(r)).toFixed(2)})`);
    }
    function tick() {
      S.v = (S.v + (S.target - S.th) * 0.06) * 0.86;
      S.th += S.v;
      apply();
      if (Math.abs(S.v) > 0.002 || Math.abs(S.target - S.th) > 0.02) S.raf = requestAnimationFrame(tick);
      else { S.th = S.target; apply(); S.raf = 0; }
    }
    function blocks(g, total) {
      let out = '';
      for (let i = 0; i < total; i++) {
        const row = Math.floor(i / 6), col = i % 6;
        out += `<rect class="blk" x="${-50 + col * 17}" y="${90 - row * 15}" width="14" height="12" rx="2"/>`;
      }
      $('.blocks', g).innerHTML = out;
    }

    function render() {
      ['benefits', 'costs'].forEach(side => {
        const col = $(side === 'benefits' ? '#wBenefits .w-list' : '#wCosts .w-list');
        col.innerHTML = W[side].map((x, i) =>
          `<button type="button" class="w-item${x.w === 0 ? ' zero' : ''}" data-side="${side}" data-i="${i}" aria-label="${esc(x.who)}: weight ${x.w} of 3">` +
          `${ico(x.icon)}<span class="w-who">${esc(x.who)}<small>${esc(x.note)}</small></span>` +
          `<span class="w-dots">${[1, 2, 3].map(k => `<i class="${x.w >= k ? 'on' : ''}"></i>`).join('')}</span></button>`
        ).join('');
      });
      const sb = W.benefits.reduce((a, x) => a + x.w, 0);
      const sc = W.costs.reduce((a, x) => a + x.w, 0);
      blocks(panL, sb); blocks(panR, sc);
      S.target = Math.max(-20, Math.min(20, (sc - sb) * 2.2));
      if (!S.raf) S.raf = requestAnimationFrame(tick);

      const diff = sc - sb;
      $('#verdict').textContent = diff > 0 ? 'You weigh the costs heavier.' : diff < 0 ? 'You weigh the benefits heavier.' : 'Perfectly balanced. For now.';
      $('#verdictSub').textContent = diff > 0
        ? 'And not one person on that side was asked.'
        : diff < 0
          ? 'A real position. But everyone on the left chose to be on this scale.'
          : 'But balance isn’t the question. Who chose to be on the scale at all?';
      $('#choseLine').innerHTML = `Chose to be here: benefits <b>${W.benefits.length}/${W.benefits.length}</b> · costs <b>0/${W.costs.length}</b>`;
    }

    $('.weigh').addEventListener('click', e => {
      const b = e.target.closest('.w-item');
      if (!b) return;
      const x = W[b.dataset.side][+b.dataset.i];
      x.w = (x.w + 1) % 4;
      render();
      const again = $(`.w-item[data-side="${b.dataset.side}"][data-i="${b.dataset.i}"]`);
      if (again) again.focus();
    });
    apply();
    render();
  })();

  $$('[data-decide]').forEach(b => b.addEventListener('click', () => {
    $$('[data-decide]').forEach(x => x.classList.toggle('on', x === b));
    const out = $('#decideOut');
    out.innerHTML = D.decide[b.dataset.decide];
    out.classList.add('show');
  }));

  /* =======================================================================
     Sources
     ======================================================================= */
  (function sources() {
    const groups = {};
    D.sources.forEach(s => { (groups[s.stage] = groups[s.stage] || []).push(s); });
    $('#sourceList').innerHTML = Object.keys(groups).map(k =>
      `<div class="src-group"><h4>${k}</h4><ul>${groups[k].map(s =>
        `<li class="${s.todo ? 'todo-li' : ''}">${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.text}</a>` : s.text}</li>`
      ).join('')}</ul></div>`
    ).join('');
  })();

  hydrateIcons();
  setPrompt(D.defaultPrompt);
  observeReveals();
})();
