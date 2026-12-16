/* ===================== CONFIG ===================== */
/* Add verified public wallet addresses here only after maintainer approval. Empty addresses disable payments. */
const COINS = [
  { id:'btc',  sym:'BTC',  name:'Bitcoin',  color:'#f7931a', net:'Bitcoin mainnet',           addr:'',
    notes:['Native SegWit (bc1…) keeps fees lowest.','Confirmation usually takes 10–60 minutes.'], warn:'Send only BTC on the Bitcoin network.' },
  { id:'eth',  sym:'ETH',  name:'Ethereum', color:'#627eea', net:'Ethereum mainnet · ERC-20', addr:'',
    notes:['Works on Ethereum mainnet.','The same address receives any ERC-20 token.'], warn:'Send only ETH / ERC-20 on Ethereum mainnet.' },
  { id:'usdt', sym:'USDT', name:'Tether',   color:'#26a17b', net:'USDT · TRC-20 (Tron)',      addr:'',
    notes:['TRC-20 keeps network fees minimal.','A stablecoin: what you send is what arrives.'], warn:'Send only USDT on the Tron (TRC-20) network.' },
  { id:'sol',  sym:'SOL',  name:'Solana',   color:'#9945ff', net:'Solana mainnet',            addr:'',
    notes:['Near-instant and nearly free.','SPL tokens such as USDC also work.'], warn:'Send only SOL / SPL tokens on Solana.' },
  { id:'xmr',  sym:'XMR',  name:'Monero',   color:'#ff6600', net:'Monero mainnet',            addr:'',
    notes:['Private by default.','Funds unlock after about 20 minutes.'], warn:'Send only XMR to this address.' },
  { id:'ltc',  sym:'LTC',  name:'Litecoin', color:'#345d9d', net:'Litecoin mainnet',          addr:'',
    notes:['Fast confirmations, low fees.','Native SegWit (ltc1…) address.'], warn:'Send only LTC on the Litecoin network.' },
  { id:'ton',  sym:'TON',  name:'Toncoin',  color:'#0098ea', net:'The Open Network',          addr:'',
    notes:['Fast and cheap.','Leave the memo empty unless you want to leave a note.'], warn:'Send only TON on The Open Network.' }
];
const LINKS = { repo:'https://github.com/MJKhaani/Shellumi', releases:'https://github.com/MJKhaani/Shellumi/releases', docs:'https://shellumi.github.io/docs/' };
const VAULTS = {
  work:     { name:'Work vault',     hosts:{ 'web-01':'Web server', 'db-01':'Database' } },
  lab:      { name:'Lab vault',      hosts:{ 'lin-01':'Linux host', 'win-01':'Windows host' } },
  personal: { name:'Personal vault', hosts:{ 'nas-01':'Home NAS',   'vps-01':'VPS' } }
};
const OS = {
  mac:   { name:'macOS',   icon:'<svg viewBox="0 0 24 24"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.9zM14.1 5.7c.6-.8 1.1-1.9.9-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.5 2.8-1.3z" fill="currentColor"/></svg>' },
  win:   { name:'Windows', icon:'<svg viewBox="0 0 24 24"><path d="M3 5.5l7.5-1v7H3zM11.5 4.4L21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.4z" fill="currentColor"/></svg>' },
  linux: { name:'Linux',   icon:'<svg viewBox="0 0 24 24"><path d="M12 2c-2 0-3 2-3 4 0 1.5-.5 2.5-1.5 4C6.3 11.800 5 14 5 16.5c0 1 .5 1.5 1.500 2 1 .5 1.500 1.500 2 2.500s1.500 1 3.500 1 3-.2 3.500-1 1-2 2-2.500c1-.5 1.500-1 1.500-2 0-2.500-1.300-4.700-2.500-6.500C15.500 8.500 15 7.500 15 6c0-2-1-4-3-4z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' }
};

(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]motion=1/.test(location.search);
  const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const root = document.documentElement;
  if (reduce || !hasGSAP) root.classList.add('no-motion');
  $('#yr').textContent = new Date().getFullYear();
  $('#kmod').textContent = isMac ? '⌘' : 'Ctrl';
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  let lenis = null;
  function go(sel){
    const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: sel === '#top' ? 0 : -10, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  const toastEl = $('#toast'); let tt;
  function toast(msg){ toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2200); }
  async function copy(text){
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  }

  /* ============ GLYPH FIELDS ============ */
  function createGlyphField(canvas, context) {
    const isHero = canvas.dataset.glyphField === 'hero';
    const glyphs = isHero ? '01λ∷⌘ABCDEF/>_' : '01λ∷⌘{}[]:/_>$';
    const randomGlyph = () => glyphs[Math.floor(Math.random() * glyphs.length)];
    const pointer = { x: -999, y: -999, targetX: -999, targetY: -999 };
    let width, height, cell, cols, rows, grid = [], waves = [];
    let lastFrame = 0, nextWave = performance.now() / 1000 + .6;

    function paint(time) {
      context.clearRect(0, 0, width, height);
      context.font = `${cell * .5}px "JetBrains Mono", monospace`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const glyph = grid[y * cols + x];
          const px = (x + .5) * cell, py = (y + .5) * cell;
          const dx = px - pointer.x, dy = py - pointer.y, distance = Math.hypot(dx, dy);
          const hover = Math.max(0, 1 - distance / 230);
          const twinkle = (Math.sin(px * .008 + time * .9 + glyph.phase) + Math.sin(py * .01 - time * .7)) * .25 + .5;
          let ripple = 0;
          for (const wave of waves) {
            const age = time - wave.time;
            const edge = Math.abs(Math.hypot(px - wave.x, py - wave.y) - age * 520);
            if (edge < 60) ripple = Math.max(ripple, (1 - edge / 60) * (1 - age / 1.8));
          }
          const strength = Math.max(hover, ripple);
          const opacity = Math.min(1, (isHero ? .05 : .10) + twinkle * .13 + hover * .85 + ripple);
          if (strength > .4 && Math.random() < .08) glyph.char = randomGlyph();
          const color = strength > .55 ? '167,136,255' : strength > .05 ? '91,180,255' : '142,181,235';
          const offset = (strength * 12) / (distance || 1);
          context.fillStyle = `rgba(${color},${opacity})`;
          context.fillText(glyph.char, px + dx * offset, py + dy * offset);
        }
      }
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const scale = Math.min(devicePixelRatio || 1, isHero ? 2 : 1.5);
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      cell = width < 700 ? 22 : 28;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      grid = Array.from({ length: cols * rows }, () => ({ char: randomGlyph(), phase: Math.random() * Math.PI * 2 }));
      paint(performance.now() / 1000);
    }

    function animate(frame) {
      if (!grid.length || (!isHero && frame - lastFrame < 32)) return;
      lastFrame = frame;
      const time = frame / 1000;
      pointer.x += (pointer.targetX - pointer.x) * .12;
      pointer.y += (pointer.targetY - pointer.y) * .12;
      waves = waves.filter(wave => time - wave.time < 1.8);
      if (time >= nextWave && pointer.targetX < 0) {
        waves.push({ x: Math.random() * width, y: Math.random() * height, time });
        nextWave = time + 2.6;
      }
      paint(time);
    }

    if (!reduce) {
      canvas.parentElement.addEventListener('pointermove', event => {
        const bounds = canvas.getBoundingClientRect();
        pointer.targetX = event.clientX - bounds.left;
        pointer.targetY = event.clientY - bounds.top;
      });
      canvas.parentElement.addEventListener('pointerleave', () => {
        pointer.targetX = pointer.targetY = -999;
      });
      canvas.parentElement.addEventListener('pointerdown', event => {
        const bounds = canvas.getBoundingClientRect();
        waves.push({ x: event.clientX - bounds.left, y: event.clientY - bounds.top, time: performance.now() / 1000 });
      });
    }
    return { resize, animate };
  }

  const glyphFields = new Map(), visibleFields = new Set();
  let glyphFrame = 0;
  function scheduleGlyphFrame() {
    if (!glyphFrame && visibleFields.size) glyphFrame = requestAnimationFrame(animateGlyphFields);
  }
  function animateGlyphFields(time) {
    glyphFrame = 0;
    if (!root.classList.contains('is-booting') && !document.body.classList.contains('is-loading')) {
      visibleFields.forEach(field => field.animate(time));
    }
    scheduleGlyphFrame();
  }
  const glyphResize = new ResizeObserver(entries => {
    entries.forEach(({ target }) => glyphFields.get(target).resize());
  });
  const glyphVisibility = reduce ? null : new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      const field = glyphFields.get(target);
      if (isIntersecting) visibleFields.add(field);
      else visibleFields.delete(field);
    });
    scheduleGlyphFrame();
  });
  $$('[data-glyph-field]').forEach(canvas => {
    const context = canvas.getContext('2d');
    if (!context) return;
    glyphFields.set(canvas, createGlyphField(canvas, context));
    glyphResize.observe(canvas);
    glyphVisibility?.observe(canvas);
  });
  if (fine && !reduce) {
    const chips = $$('.fchip');
    $('#top').addEventListener('pointermove', event => {
      const x = event.clientX / innerWidth - .5, y = event.clientY / innerHeight - .5;
      chips.forEach(chip => {
        const depth = +chip.dataset.d;
        chip.style.translate = `${x * depth}px ${y * depth}px`;
      });
    });
  }

  (async function ticker(){
    const el = $('#ticker'), cmds = ['shellumi-cli --help', 'shellumi-cli doctor --json', 'shellumi-cli serial-ports', 'shellumi-cli demo.db list', 'shellumi-cli demo.db workspace list', 'shellumi-cli demo.db quick-connect ops@demo.example'];
    if (reduce) { el.textContent = cmds[0]; return; }
    let i = 0;
    while (true) { const c = cmds[i++ % cmds.length]; for (let k = 1; k <= c.length; k++) { el.textContent = c.slice(0, k); await sleep(55); } await sleep(1700); for (let k = c.length; k >= 0; k--) { el.textContent = c.slice(0, k); await sleep(22); } await sleep(300); }
  })();

  /* ============ VAULT SWITCHER ============ */
  const vsw = $('#vsw'), vstage = $('#vstage'), vlines = $('#vlines'), vstatus = $('#vstatus');
  const vorder = ['work', 'lab', 'personal']; let vcur = null;
  const vbtns = $$('.vbtn', vsw), vnodes = $$('.vnode', vstage);
  let vlog = [];
  function vRenderStatus(){ vstatus.innerHTML = vlog.slice(-3).join('<br>'); }
  function vLines(v){
    vlines.innerHTML = '';
    const sr = vstage.getBoundingClientRect(), hr = $('.vstage__hub .logo', vstage).getBoundingClientRect();
    vlines.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);
    const hx = hr.left - sr.left + hr.width / 2, hy = hr.top - sr.top + hr.height / 2;
    $$('.vnode', vstage).filter(n => n.dataset.v === v).forEach(n => {
      const w = n.offsetWidth, nx = parseFloat(n.dataset.x) * sr.width - w / 2 - 2, ny = parseFloat(n.dataset.y) * sr.height, sx = hx + hr.width / 2 - 4;
      const dx = nx - sx, d = `M${sx} ${hy} C${sx + dx * .55} ${hy} ${nx - dx * .55} ${ny} ${nx} ${ny}`;
      const base = document.createElementNS('http://www.w3.org/2000/svg', 'path'); base.setAttribute('d', d);
      const dash = base.cloneNode(); dash.setAttribute('class', 'dash');
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', '3.6');
      const am = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion'); am.setAttribute('dur', '2.4s'); am.setAttribute('repeatCount', 'indefinite'); am.setAttribute('path', d); dot.appendChild(am);
      vlines.append(base, dash, dot);
      setTimeout(() => { base.classList.add('on'); dash.classList.add('on'); }, 520);
    });
  }
  function setVault(v, user){
    if (v === vcur) return; vcur = v;
    const mobile = vstage.clientWidth < 600, x = mobile ? .76 : .8;
    vbtns.forEach(b => { const on = b.dataset.v === v; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); $('.vbtn__st', b).textContent = on ? 'Unlocked' : 'Locked'; });
    const idx = {};
    vnodes.forEach(n => {
      const on = n.dataset.v === v; idx[n.dataset.v] = (idx[n.dataset.v] ?? -1) + 1;
      if (on) { n.dataset.x = x; n.dataset.y = idx[v] === 0 ? .22 : .6; n.style.left = (x * 100) + '%'; n.style.top = (n.dataset.y * 100) + '%'; }
      else { n.style.left = ''; n.style.top = ''; }
      n.style.transitionDelay = on ? (idx[n.dataset.v] * .1) + 's' : '0s';
      n.classList.toggle('is-on', on);
    });
    vLines(v);
    vlog = [`<b>${VAULTS[v].name}</b> <span class="ok">unlocked</span> · ${Object.keys(VAULTS[v].hosts).length} host profiles visible`, '<span style="opacity:.7">other vaults stay locked and unaffected</span>'];
    vRenderStatus();
  }
  // auto-play controller shared by the vault switcher and the features explorer
  function autoplay(box, key, next){
    const btn = $('[data-ap="' + key + '"]', box); if (!btn) return { stop(){} };
    const label = $('span', btn);
    function set(on){ box.classList.toggle('is-manual', !on); btn.setAttribute('aria-pressed', on); label.textContent = on ? 'Auto-play on' : 'Auto-play off'; }
    if (reduce) { set(false); btn.hidden = true; return { stop(){} }; }
    set(true);
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-pressed') !== 'true'; set(on);
      if (on) { const a = box.querySelector('.is-on .vbtn__bar i, .is-on .xtab__bar i'); if (a) { a.style.animation = 'none'; void a.offsetWidth; a.style.animation = ''; } }
    });
    box.addEventListener('animationend', e => { if (e.target.closest('.vbtn__bar,.xtab__bar') && !box.classList.contains('is-manual')) next(); });
    return { stop(){ set(false); } };
  }
  vbtns.forEach(b => b.addEventListener('click', () => { vAP.stop(); setVault(b.dataset.v, true); }));
  vnodes.forEach(n => n.addEventListener('click', async () => {
    const h = n.dataset.h; vlog.push(`connecting to <b>${h}</b> …`); vRenderStatus(); await sleep(520);
    vlog.push(`<span class="ok">✓</span> <b>${h}</b> connected <span style="opacity:.6">(demo — no real connection)</span>`); vRenderStatus();
  }));
  setVault('work');
  addEventListener('resize', () => { const v = vcur; vcur = null; setVault(v); });
  const vAP = autoplay(vsw, 'vsw', () => setVault(vorder[(vorder.indexOf(vcur) + 1) % vorder.length]));
  if (!reduce) {
    vsw.addEventListener('pointerenter', () => vsw.classList.add('is-paused')); vsw.addEventListener('pointerleave', () => vsw.classList.remove('is-paused'));
    new IntersectionObserver(([e]) => vsw.classList.toggle('is-paused', !e.isIntersecting)).observe(vsw);
  }

  /* ============ FEATURES EXPLORER ============ */
  const xp = $('#xp'), xtabs = $$('.xtab', xp), mocks = $$('.mock', xp); let xcur = 0;
  function setX(i){
    if (i === xcur && xtabs[i].classList.contains('is-on')) return; xcur = i;
    xtabs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i); });
    mocks.forEach((m, k) => m.classList.toggle('on', k === i));
  }
  const xAP = autoplay(xp, 'xp', () => setX((xcur + 1) % xtabs.length));
  xtabs.forEach((t, i) => t.addEventListener('click', () => { xAP.stop(); if (xcur !== i) setX(i); }));
  if (!reduce) {
    xp.addEventListener('pointerenter', () => xp.classList.add('is-paused')); xp.addEventListener('pointerleave', () => xp.classList.remove('is-paused'));
    new IntersectionObserver(([e]) => xp.classList.toggle('is-paused', !e.isIntersecting)).observe(xp);
  }

  /* ============ DONATE ============ */
  const coinsEl = $('#coins'), wcard = $('#wcard'), dpanel = $('#dpanel'), addrView = $('#addrView'); let cur = COINS[0];
  const SCHEME = { btc: 'bitcoin:', eth: 'ethereum:', ltc: 'litecoin:', sol: 'solana:', xmr: 'monero:', ton: 'ton://transfer/' };
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const qr = $('#donQr'), qrFigure = qr.closest('figure');
  function renderQR(address){
    qr.innerHTML = '';
    qrFigure.hidden = true;
    if (typeof qrcode === 'undefined') return;
    try {
      const code = qrcode(0, 'Q');
      code.addData(address);
      code.make();
      qr.innerHTML = code.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
      qrFigure.hidden = false;
    } catch {
      // The address and copy button remain available if a QR code cannot be rendered.
    }
  }
  let copyFeedback;
  const copyLabel = $('#donCopy span');
  function resetCopyLabel(){
    clearTimeout(copyFeedback);
    copyLabel.textContent = 'Copy address';
  }
  function selectCoin(id){
    const c = COINS.find(coin => coin.id === id);
    cur = c;
    $$('.crow', coinsEl).forEach(tab => {
      const selected = tab.dataset.id === id;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
      if (selected) wcard.setAttribute('aria-labelledby', tab.id);
    });
    dpanel.style.setProperty('--cc', c.color);
    $('#wName').textContent = c.name;
    $('#wNet').textContent = c.net;
    $('#wBadge').textContent = c.sym;
    addrView.textContent = c.addr || 'Not configured — donations disabled';
    $('#donCopy').disabled = !c.addr;
    $('#wNotes').innerHTML = c.notes.map(note => '<li>' + CHECK + '<span>' + esc(note) + '</span></li>').join('');
    $('#wWarn span').textContent = c.warn;
    const walletLink = $('#walletLink');
    walletLink.hidden = !c.addr || !SCHEME[c.id];
    if (c.addr && SCHEME[c.id]) walletLink.href = SCHEME[c.id] + c.addr;
    else walletLink.removeAttribute('href');
    if (c.addr) renderQR(c.addr); else { qr.innerHTML = ''; qrFigure.hidden = true; }
    resetCopyLabel();
  }
  COINS.forEach((c, i) => {
    const tab = document.createElement('button');
    tab.className = 'crow';
    tab.type = 'button';
    tab.id = 'asset-' + c.id;
    tab.dataset.id = c.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', wcard.id);
    tab.setAttribute('aria-label', c.name + ' (' + c.sym + ')');
    tab.style.setProperty('--c', c.color);
    tab.innerHTML = '<span class="ci" aria-hidden="true">' + c.sym[0] + '</span><span class="ct">' + c.name + '</span><span class="cs">' + c.sym + '</span>';
    tab.addEventListener('click', () => selectCoin(c.id));
    tab.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      let next = (i + step + COINS.length) % COINS.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = COINS.length - 1;
      selectCoin(COINS[next].id);
      coinsEl.children[next].focus();
    });
    coinsEl.appendChild(tab);
  });
  selectCoin('btc');
  async function copyCoin(c){ if (!c.addr) return; await copy(c.addr); toast(c.sym + ' address copied'); }
  $('#donCopy').addEventListener('click', async () => {
    const selected = cur;
    if (!selected.addr) return;
    await copyCoin(selected);
    if (cur !== selected) return;
    clearTimeout(copyFeedback);
    copyLabel.textContent = 'Copied ✓';
    copyFeedback = setTimeout(resetCopyLabel, 1700);
  });

  /* ============ DOWNLOAD (shared release selector) ============ */
  (async function download(){
    const main = $('#dlMain'), title = $('#dlTitle'), detected = $('#dlDetected'), detail = $('#dlVersion'), other = $('#dlOther'), choices = $('#dlChoices');
    $('#cloneCopy').addEventListener('click', async () => { await copy($('#cloneCmd').textContent); toast('Clone command copied'); });
    try {
      const { detectDevice, latestBuild, normalizeReleases, apiURL, platforms, sizeLabel, snapshot } = await import('/home-download.js');
      const device = await detectDevice(navigator);
      const platform = platforms.find(p => p.id === device.os);
      const key = {macos:'mac',windows:'win',linux:'linux'}[device.os];
      if (key) $('#dlOsIcon').innerHTML = OS[key].icon;
      if (platform) {
        title.textContent = 'Download for ' + platform.label;
        main.href = '/download/#' + platform.id;
        detected.textContent = 'Detected for your system';
      }
      const cards = $('#dlPlatforms'), ghost = $('#dlReleaseGhost');
      function render(releases){
        const latest = releases[0];
        other.href = LINKS.releases;
        const version = latest?.tag.match(/^v?\d+\.\d+\.(\d+)(?:[-+].*)?$/);
        ghost.textContent = version ? version[1].padStart(2, '0') : '';
        ghost.title = latest?.tag || '';
        choices.replaceChildren(); choices.hidden = true;
        const build = device.arch && platform ? latestBuild(releases, platform.id, device.arch) : null;
        if (build) {
          main.href = build.primary.url;
          title.textContent = 'Download for ' + platform.label;
          detail.textContent = build.release.tag + ' · ' + device.arch + ' · ' + sizeLabel(build.primary) + (build.release.prerelease ? ' · Pre-release' : '');
        } else {
          main.href = platform ? '/download/#' + platform.id : '/download/';
          title.textContent = platform ? 'Choose your ' + platform.label + ' build' : 'Browse desktop builds';
          detail.textContent = latest?.tag ? latest.tag + ' · Select platform / architecture' : 'Choose platform / architecture';
          if (platform) for (const target of platform.targets) {
            const candidate = latestBuild(releases, platform.id, target.arch);
            if (!candidate) continue;
            const link = document.createElement('a');
            link.className = 'dl-other mono';
            link.href = candidate.primary.url;
            link.textContent = target.label + ' · ' + candidate.release.tag + ' ↗';
            choices.append(link);
          }
          choices.hidden = !choices.children.length;
        }
        cards.replaceChildren();
        for (const p of platforms) {
          if (p.id === device.os) continue;
          const row = document.createElement('div');
          row.className = 'dlrow dl-platform';
          const icon = document.createElement('span');
          icon.className = 'dl-platform__icon';
          icon.setAttribute('aria-hidden', 'true');
          icon.innerHTML = OS[{macos:'mac',windows:'win',linux:'linux'}[p.id]].icon;
          const body = document.createElement('div');
          const heading = document.createElement('b');
          heading.textContent = p.label;
          const targets = document.createElement('div');
          targets.className = 'dl-platform__targets';
          for (const target of p.targets) {
            const candidate = latestBuild(releases, p.id, target.arch);
            if (!candidate) continue;
            const link = document.createElement('a');
            link.href = candidate.primary.url;
            link.textContent = (p.id === 'macos' ? (target.arch === 'arm64' ? 'Apple Silicon' : 'Intel') : target.arch === 'arm64' ? 'ARM64' : 'x64') + ' · ' + candidate.release.tag;
            link.setAttribute('aria-label', 'Download Shellumi for ' + p.label + ' ' + target.label + ', ' + candidate.release.tag);
            targets.append(link);
          }
          if (!targets.children.length) {
            const link = document.createElement('a');
            link.href = '/download/#' + p.id;
            link.textContent = 'View builds and instructions';
            targets.append(link);
          }
          body.append(heading, targets);
          const guide = document.createElement('a');
          guide.href = '/download/#' + p.id;
          guide.className = 'dl-platform__guide';
          guide.textContent = '↗';
          guide.setAttribute('aria-label', p.label + ' download and installation guide');
          row.append(icon, body, guide);
          cards.append(row);
        }
      }
      render(snapshot);
      try {
        const response = await fetch(apiURL('Shellumi'), {headers:{Accept:'application/vnd.github+json'}, signal:AbortSignal.timeout(8000)});
        if (!response.ok) throw Error('Release fetch failed');
        const live = normalizeReleases(await response.json());
        if (live.length) render(live);
      } catch { /* Keep build-time release snapshot if API is unavailable. */ }
    } catch { /* Keep accessible download page and release-list fallback. */ }
  })();

  /* ============ COMMAND PALETTE ============ */
  const ck = $('#cmdk'), ckIn = $('#cmdkIn'), ckList = $('#cmdkList'); let ckItems = [], ckSel = 0;
  const ACTIONS = [
    ...[['Vaults', '#topology'], ['Terminal workspace', '#try'], ['Features', '#features'], ['Gallery', '#gallery'], ['Download', '#download'], ['Donate', '#donate'], ['Back to top', '#top']].map(([t, s]) => ({ t: 'Go to · ' + t, k: 'navigate', fn: () => go(s) })),
    ...COINS.filter(c => c.addr).map(c => ({ t: `Copy ${c.name} address`, k: c.sym, fn: () => copyCoin(c) })),
    { t: 'Open GitHub repository', k: 'link', fn: () => open(LINKS.repo, '_blank', 'noopener') },
    { t: 'Open downloads', k: 'link', fn: () => location.assign('/download/') },
    { t: 'Vault security', k: 'link', fn: () => location.assign('/vault-security/') },
    { t: 'Multi-company workflows', k: 'link', fn: () => location.assign('/workflows/') },
    { t: 'Self-hosted server', k: 'link', fn: () => location.assign('/server/') },
    { t: 'Open documentation', k: 'link', fn: () => open(LINKS.docs, '_blank', 'noopener') }
  ];
  function ckRender(){
    const q = ckIn.value.toLowerCase().split(/\s+/).filter(Boolean);
    ckItems = ACTIONS.filter(a => q.every(w => (a.t + ' ' + a.k).toLowerCase().includes(w))); ckSel = Math.min(ckSel, Math.max(0, ckItems.length - 1));
    ckList.innerHTML = ckItems.map((a, i) => `<li role="option" class="${i === ckSel ? 'on' : ''}" data-i="${i}"><span>${a.t}</span><small>${a.k}</small></li>`).join('') || '<li><span>No matches</span></li>';
  }
  function ckOpen(){ ck.hidden = false; ckIn.value = ''; ckSel = 0; ckRender(); setTimeout(() => ckIn.focus(), 0); lenis && lenis.stop(); }
  function ckClose(){ ck.hidden = true; lenis && lenis.start(); }
  function ckRun(i){ const a = ckItems[i]; if (!a) return; ckClose(); setTimeout(a.fn, 60); }
  $('#kbtn').addEventListener('click', ckOpen);
  ckIn.addEventListener('input', () => { ckSel = 0; ckRender(); });
  ckList.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) ckRun(+li.dataset.i); });
  ck.addEventListener('mousedown', e => { if (e.target === ck) ckClose(); });
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && k === 'k') { e.preventDefault(); ck.hidden ? ckOpen() : ckClose(); return; }
    if (ck.hidden) return;
    if (k === 'escape') ckClose();
    else if (k === 'arrowdown') { e.preventDefault(); ckSel = (ckSel + 1) % Math.max(1, ckItems.length); ckRender(); $('.on', ckList)?.scrollIntoView({ block: 'nearest' }); }
    else if (k === 'arrowup') { e.preventDefault(); ckSel = (ckSel - 1 + ckItems.length) % Math.max(1, ckItems.length); ckRender(); $('.on', ckList)?.scrollIntoView({ block: 'nearest' }); }
    else if (k === 'enter') { e.preventDefault(); ckRun(ckSel); }
  });

  /* anchors, active nav, spotlight, split */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); go(id); } }));
  /* ---- nav: sliding indicator, scrolled state, progress, mobile menu ---- */
  const navEl = $('#nav'), navLinks = $$('.nav__links a'), ind = $('.nav__ind'), navProg = $('#navProg');
  const burger = $('#burger'), mmenu = $('#mmenu');
  let activeLink = null, hovering = false;
  function moveInd(a){ if (!a) { ind.style.opacity = 0; return; } ind.style.opacity = 1; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }
  navLinks.forEach(a => { a.addEventListener('pointerenter', () => { hovering = true; moveInd(a); }); a.addEventListener('focus', () => moveInd(a)); a.addEventListener('blur', () => moveInd(activeLink)); });
  $('#navLinks').addEventListener('pointerleave', () => { hovering = false; moveInd(activeLink); });
  addEventListener('resize', () => moveInd(activeLink));
  let actT;
  function applyActive(link){
    activeLink = link;
    navLinks.forEach(a => {
      a.classList.toggle('is-active', a === link);
      if (a === link) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (!hovering) moveInd(link);
  }
  const secObs = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; const link = navLinks.find(a => a.getAttribute('href') === '#' + en.target.id) || null; clearTimeout(actT); actT = setTimeout(() => applyActive(link), 140); }), { rootMargin: '-45% 0px -50% 0px' });
  ['topology', 'try', 'features', 'gallery', 'donate'].forEach(id => secObs.observe($('#' + id)));
  let ticking = false;
  function onScroll(){
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    navEl.classList.toggle('is-scrolled', y > 60); document.body.classList.toggle('past-hero', y > innerHeight * .75);
    navProg.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (y < innerHeight * .5 && activeLink) { clearTimeout(actT); applyActive(null); }
  }
  const onScrollRaf = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveInd(activeLink));
  addEventListener('scroll', onScrollRaf, { passive: true });
  onScroll();
  function menu(open){ burger.setAttribute('aria-expanded', open); mmenu.classList.toggle('open', open); mmenu.setAttribute('aria-hidden', !open); document.body.classList.toggle('menu-open', open); lenis && (open ? lenis.stop() : lenis.start()); }
  burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('#mmenu a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); menu(false); setTimeout(() => go(a.getAttribute('href')), 350); }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && mmenu.classList.contains('open')) menu(false); });
  $$('.spot,.showcase__frame').forEach(el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
  $$('.split').forEach(el => {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => { if (!tok) return; if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; } const w = document.createElement('span'); w.className = 'wd'; const i = document.createElement('span'); i.className = 'ch'; i.textContent = tok; w.appendChild(i); frag.appendChild(w); });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });

  /* ============ GALLERY ============ */
  // The page supplies vertical travel; the sticky gallery never intercepts wheel events.
  const gallery = $('#gallery'), galleryPin = $('.gallery__pin', gallery);
  const galleryTrack = $('#gTrack'), galleryShots = $$('.shot', galleryTrack);
  const galleryPrev = $('#gPrev'), galleryNext = $('#gNext'), galleryHint = $('#gHint');
  const galleryMedia = matchMedia('(min-width: 760px) and (min-height: 480px)');
  const gallerySpeed = 1.65;
  let galleryCurrent = 0, galleryFrame = 0, galleryTravel = 0, galleryRange = 0;
  let galleryMode = false;
  function galleryLimit() { return Math.max(0, galleryTrack.scrollWidth - galleryTrack.clientWidth); }
  function galleryStart() { return scrollY + gallery.getBoundingClientRect().top; }
  function updateGallery() {
    galleryFrame = 0;
    if (galleryMode) {
      const fraction = Math.max(0, Math.min(1, (scrollY - galleryStart()) / Math.max(1, galleryTravel)));
      galleryTrack.scrollLeft = fraction * galleryRange;
    }
    const rect = galleryTrack.getBoundingClientRect(), center = rect.left + rect.width / 2;
    let nearest = 0, best = Infinity;
    galleryShots.forEach((shot, i) => {
      const r = shot.getBoundingClientRect(), distance = Math.abs(r.left + r.width / 2 - center);
      if (distance < best) { best = distance; nearest = i; }
    });
    const limit = galleryLimit(), left = galleryTrack.scrollLeft;
    galleryCurrent = left < 2 ? 0 : left >= limit - 2 ? galleryShots.length - 1 : nearest;
    $('#gCount').textContent = String(galleryCurrent + 1).padStart(2, '0') + ' / ' + String(galleryShots.length).padStart(2, '0');
    $('#gBar').style.transform = `scaleX(${limit ? left / limit : 1})`;
    galleryPrev.disabled = left < 2;
    galleryNext.disabled = left >= limit - 2;
  }
  function queueGalleryUpdate() { if (!galleryFrame) galleryFrame = requestAnimationFrame(updateGallery); }
  function measureGallery() {
    const active = !reduce && galleryMedia.matches && CSS.supports('overflow', 'clip');
    galleryMode = active;
    gallery.classList.toggle('gallery--scroll', active);
    gallery.style.removeProperty('--gallery-height');
    galleryTrack.style.removeProperty('--gallery-card-width');
    if (active) {
      // Fit one shared 16:10 frame to the smallest available space, not the height of the track.
      const pinStyle = getComputedStyle(galleryPin);
      const verticalPadding = parseFloat(pinStyle.paddingTop) + parseFloat(pinStyle.paddingBottom);
      const gaps = 2 * parseFloat(pinStyle.rowGap);
      const headingHeight = $('.gallery__head', galleryPin).offsetHeight;
      const controlsHeight = $('.gallery__ui', galleryPin).offsetHeight;
      const captionReserve = 50;
      const available = galleryPin.clientHeight - verticalPadding - gaps - headingHeight - controlsHeight - captionReserve;
      const cardWidth = Math.max(1, Math.floor(Math.min(520, galleryTrack.clientWidth * .32, available * 1.6)));
      galleryTrack.style.setProperty('--gallery-card-width', cardWidth + 'px');
      galleryRange = galleryLimit();
      galleryTravel = Math.ceil(galleryRange / gallerySpeed);
      gallery.style.setProperty('--gallery-height', (galleryPin.offsetHeight + galleryTravel) + 'px');
    } else {
      galleryRange = galleryTravel = 0;
    }
    galleryHint.textContent = active ? 'Scroll to explore' : 'Swipe or use arrows';
    updateGallery();
  }
  function moveGallery(direction) {
    const next = Math.max(0, Math.min(galleryShots.length - 1, galleryCurrent + direction));
    const r = galleryShots[next].getBoundingClientRect(), trackRect = galleryTrack.getBoundingClientRect();
    const offset = Math.max(0, Math.min(galleryLimit(), galleryTrack.scrollLeft + r.left + r.width / 2 - trackRect.left - trackRect.width / 2));
    if (galleryMode && galleryRange > 0) {
      const top = galleryStart() + offset / galleryRange * galleryTravel;
      if (lenis) lenis.scrollTo(top, {duration:.65});
      else window.scrollTo({top, behavior:'smooth'});
    } else galleryTrack.scrollTo({left:offset, behavior:reduce?'auto':'smooth'});
  }
  galleryPrev.hidden = false; galleryNext.hidden = false;
  galleryPrev.addEventListener('click', () => moveGallery(-1));
  galleryNext.addEventListener('click', () => moveGallery(1));
  galleryTrack.addEventListener('scroll', () => { if (!galleryMode) queueGalleryUpdate(); }, {passive:true});
  galleryTrack.addEventListener('keydown', e => {
    if (e.target !== galleryTrack || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault(); moveGallery(e.key === 'ArrowLeft' ? -1 : 1);
  });
  addEventListener('scroll', () => { if (galleryMode) queueGalleryUpdate(); }, {passive:true});
  addEventListener('resize', measureGallery, {passive:true});
  galleryMedia.addEventListener('change', measureGallery);
  if (document.fonts?.ready) document.fonts.ready.then(measureGallery);
  measureGallery();

  /* ============ MOTION ============ */
  if (!hasGSAP || reduce) {
    root.classList.remove('is-booting');
    $('#loader').remove();
    $('#progress').remove();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  if (fine) {
    document.body.classList.add('has-cursor');
    const c = $('#cursor'), lab = $('#curLabel'), qx = gsap.quickTo(c, 'x', { duration: .3, ease: 'power3' }), qy = gsap.quickTo(c, 'y', { duration: .3, ease: 'power3' });
    addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); });
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cursor]'), l = e.target.closest('a,button,input');
      c.classList.toggle('is-label', !!t); c.classList.toggle('is-hover', !t && !!l); if (t) lab.textContent = t.dataset.cursor;
    });
    $$('[data-magnet]').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1,.5)' }), my = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1,.5)' });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .3); my((e.clientY - r.top - r.height / 2) * .4); });
      el.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  }

  // section headers: number chip pops, rule draws, ghost numeral parallax
  $('.shd, .manifesto .wrap').forEach(h => {
    const rule = $('.shd__rule', h), no = $('.shd__no', h), ghost = $('.shd__ghost', h); if (!rule) return;
    const st = { trigger: h, start: 'top 88%' };
    gsap.from(rule, { scaleX: 0, duration: 1.5, ease: 'expo.out', scrollTrigger: st });
    gsap.from(no, { scale: .4, opacity: 0, rotate: -18, duration: 1, ease: 'back.out(2)', scrollTrigger: st });
    gsap.from($$('.shd__name,.shd__meta', h), { opacity: 0, x: -12, duration: .9, stagger: .1, ease: 'expo.out', scrollTrigger: st });
    if (ghost) gsap.fromTo(ghost, { yPercent: 14 }, { yPercent: -24, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // staggered reveal that doesn't fight CSS transitions
  function rise(sel, trig, vars = {}){
    const els = $$(sel); if (!els.length) return;
    gsap.from(els, Object.assign({ y: 60, opacity: 0, duration: 1, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: trig || els[0], start: 'top 86%' },
      onStart: () => els.forEach(e => e.style.transition = 'none'),
      onComplete: () => els.forEach(e => { e.style.transition = ''; gsap.set(e, { clearProps: 'transform,opacity' }); }) }, vars));
  }
  $$('.split').forEach(el => gsap.from($$('.ch', el), { yPercent: 110, rotate: 4, duration: 1.1, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 86%' } }));

  gsap.fromTo('#frame', { rotateX: 24, scale: .86, y: 80 }, { rotateX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '#showcase', start: 'top 85%', end: 'top 15%', scrub: .6 } });
  if (fine) { const f = $('#frame'), rx = gsap.quickTo(f, 'rotationY', { duration: .8, ease: 'power3' }); f.addEventListener('pointermove', e => { const r = f.getBoundingClientRect(); rx(((e.clientX - r.left) / r.width - .5) * 6); }); f.addEventListener('pointerleave', () => rx(0)); }

  rise('.vbtn', '#vsw', { x: -40, y: 0 });
  gsap.from('#vstage', { opacity: 0, y: 60, scale: .97, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#vstage', start: 'top 86%' } });
  gsap.from('.appwin', { opacity: 0, y: 80, scale: .96, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.appwin', start: 'top 88%' } });
  rise('.xtab', '#xp', { x: -30, y: 0, stagger: .07 });
  gsap.from('.xp__panel', { opacity: 0, y: 70, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.xp__panel', start: 'top 88%' } });
  rise('#dlMain', '.dlx', { y: 24 });
  rise('#dlSide', '.dlx', { y: 16 });
  rise('.dlsrc', '.dlsrc', { y: 16 });
  rise('#dpanel', '#dpanel', { y: 24, duration: .65 });
  rise('.uses__grid > div', '.uses__grid');
  rise('.open__body', '.open__body', { y: 24, duration: .7 });

  gsap.to('.hero__inner', { yPercent: 12, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Keep the curtain and entrance on one timeline so each frame has a single visual state.
  const loader = $('#loader');
  if (!root.classList.contains('is-booting')) {
    loader.remove();
    return;
  }
  const ldNum = $('#loaderNum'), ldBar = $('#loaderBar'), ldMsg = $('#loaderMsg'), ldLog = $('#loaderLog'), st = { n: 0 };
  const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const strokeDraw = (el, s) => { el.style.strokeDasharray = 1; el.style.strokeDashoffset = 1 - s; el.style.opacity = s > 0 ? 1 : 0; };
  const mk = { body: $('#lmBody'), fill: $('.lm-fill'), lines: $$('.lm-line'), nodes: $$('.lm-node'), dots: $$('.lm-dot'), halo: $('.lm-halo'), hub: $('#lmHub'), hubfill: $('.lm-hubfill'), glyph: $$('.lm-glyph') };
  function renderMark(p){
    strokeDraw(mk.body, seg(p, 0, .3)); mk.fill.style.opacity = seg(p, .25, .5) * .95;
    mk.lines.forEach((l, i) => strokeDraw(l, seg(p, .3 + i * .05, .52 + i * .05)));
    mk.nodes.forEach((n, i) => { const s = seg(p, .36 + i * .07, .6 + i * .07); n.style.opacity = s; n.style.transform = 'scale(' + (.7 + .3 * s) + ')'; });
    strokeDraw(mk.hub, seg(p, .6, .82)); mk.hubfill.style.opacity = seg(p, .78, .9);
    mk.glyph.forEach((g, i) => strokeDraw(g, seg(p, .84 + i * .03, .97 + i * .02)));
    mk.dots.forEach((d, i) => d.style.opacity = seg(p, .9 + i * .02, .98));
    mk.halo.style.strokeOpacity = seg(p, .9, 1) * .4;
  }
  renderMark(0);
  const boot = [[0, 'Mounting encrypted vaults'], [25, 'Reading host profiles'], [50, 'Starting terminal engine'], [75, 'Workspace ready']];
  const lines = $$('.hero__title .line__in'), details = $$('.hero__inner .reveal, .fchips, .scrollhint');
  gsap.set(lines, { yPercent: 112, opacity: 0 });
  gsap.set(details, { y: 14, opacity: 0 });
  gsap.set(navEl, { y: -16, opacity: 0 });
  document.body.classList.add('is-loading');
  root.classList.remove('is-booting');

  let shown = 0;
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .to(st, { n: 100, duration: .95, ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(st.n);
        ldNum.textContent = n;
        ldBar.style.transform = 'scaleX(' + (n / 100) + ')';
        renderMark(st.n / 100);
        while (shown < boot.length && n >= boot[shown][0]) {
          ldMsg.textContent = boot[shown][1];
          if (shown) ldLog.insertAdjacentHTML('beforeend', '<div><b>[ ok ]</b> ' + boot[shown][1].toLowerCase() + '</div>');
          shown++;
        }
      }
    })
    .to('#loaderUi,.loader__bar', { opacity: 0, duration: .24 }, 'open')
    .to('#loaderSeam', { opacity: 1, scaleX: 1, duration: .23 }, 'open')
    .to('.loader__half--t', { yPercent: -101, duration: .64, ease: 'power3.inOut' }, 'open+=.08')
    .to('.loader__half--b', { yPercent: 101, duration: .64, ease: 'power3.inOut' }, 'open+=.08')
    .to('#loaderSeam', { opacity: 0, duration: .32 }, 'open+=.22')
    .to(lines, { yPercent: 0, opacity: 1, duration: .68, stagger: .08, clearProps: 'transform,opacity' }, 'open+=.16')
    .to(navEl, { y: 0, opacity: 1, duration: .46, clearProps: 'transform,opacity' }, 'open+=.43')
    .to(details, { y: 0, opacity: 1, duration: .49, stagger: .045, clearProps: 'transform,opacity' }, 'open+=.3')
    .call(() => {
      loader.remove();
      document.body.classList.remove('is-loading');
    }, [], 'open+=.72');
})();
