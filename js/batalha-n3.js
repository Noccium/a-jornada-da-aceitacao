Estado.init();
AudioManager.tocar('Siege_of_the_Iron_Gate');
Estado.atualizarHpUI();

// ── Escala ───────────────────────────────────────────────────
const gameWrap = document.getElementById('game-wrap');
const headerEl = document.querySelector('header.game-header');
function aplicarEscala() {
  const hh = headerEl ? headerEl.offsetHeight : 60;
  const s  = Math.min(window.innerWidth / 900, (window.innerHeight - hh) / 480);
  gameWrap.style.transform = `scale(${s})`;
}
aplicarEscala();
window.addEventListener('resize', aplicarEscala);

// ── Perguntas ────────────────────────────────────────────────
const PERGUNTAS = [
  {
    cmd:  'driver.findElement(<strong>By.id("submit-btn")</strong>)',
    dica: 'Atributo <code>id="submit-btn"</code> — não <code>name</code> nem <code>class</code>',
    alvos: [
      { h: '<span class="t">&lt;button</span> <span class="a">id=</span><span class="v">"submit-btn"</span>&gt;Enviar&lt;/button&gt;',    ok: true  },
      { h: '<span class="t">&lt;button</span> <span class="a">name=</span><span class="v">"submit-btn"</span>&gt;Enviar&lt;/button&gt;',  ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">id=</span><span class="v">"cancel-btn"</span>&gt;Cancelar&lt;/button&gt;', ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"submit-input"</span> type="submit" /&gt;',        ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">id=</span><span class="v">"submit-btn"</span>&gt;OK&lt;/div&gt;',             ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.name("cpf")</strong>)',
    dica: 'Atributo <code>name="cpf"</code> — não <code>id</code>',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"cpf"</span> type="text" /&gt;',         ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"cpf"</span> type="text" /&gt;',           ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"cnpj"</span> type="text" /&gt;',        ok: false },
      { h: '<span class="t">&lt;label</span> <span class="a">for=</span><span class="v">"cpf"</span>&gt;CPF&lt;/label&gt;',      ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"cpf-mask"</span> type="text" /&gt;',    ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.className("nav-item")</strong>)',
    dica: 'Classe <em>exata</em> <code>nav-item</code> — classe composta não funciona',
    alvos: [
      { h: '<span class="t">&lt;li</span> <span class="a">class=</span><span class="v">"nav-item"</span>&gt;&lt;/li&gt;',            ok: true  },
      { h: '<span class="t">&lt;li</span> <span class="a">class=</span><span class="v">"nav-item active"</span>&gt;&lt;/li&gt;',    ok: false },
      { h: '<span class="t">&lt;a</span> <span class="a">class=</span><span class="v">"nav-link"</span>&gt;&lt;/a&gt;',            ok: false },
      { h: '<span class="t">&lt;ul</span> <span class="a">class=</span><span class="v">"nav-items"</span>&gt;&lt;/ul&gt;',         ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">id=</span><span class="v">"nav-item"</span>&gt;&lt;/div&gt;',          ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.tagName("textarea")</strong>)',
    dica: 'Tag HTML <code>&lt;textarea&gt;</code> — não <code>input</code> nem <code>div</code>',
    alvos: [
      { h: '<span class="t">&lt;textarea</span> <span class="a">name=</span><span class="v">"msg"</span>&gt;&lt;/textarea&gt;',     ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"text"</span> name="msg" /&gt;',            ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">contenteditable=</span><span class="v">"true"</span>&gt;&lt;/div&gt;',  ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"textarea"</span> /&gt;',                  ok: false },
      { h: '<span class="t">&lt;p</span> <span class="a">class=</span><span class="v">"textarea"</span>&gt;&lt;/p&gt;',            ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.linkText("Fazer login")</strong>)',
    dica: 'Tag <code>&lt;a&gt;</code> com texto <em>exato</em> — maiúsculas importam',
    alvos: [
      { h: '<span class="t">&lt;a</span> href="/login"&gt;<span class="x">Fazer login</span>&lt;/a&gt;',         ok: true  },
      { h: '<span class="t">&lt;a</span> href="/login"&gt;<span class="x">fazer login</span>&lt;/a&gt;',         ok: false },
      { h: '<span class="t">&lt;a</span> href="/login"&gt;<span class="x">Login</span>&lt;/a&gt;',                ok: false },
      { h: '<span class="t">&lt;button&gt;</span><span class="x">Fazer login</span><span class="t">&lt;/button&gt;</span>', ok: false },
      { h: '<span class="t">&lt;a</span> href="/login"&gt;<span class="x">Entrar na conta</span>&lt;/a&gt;',     ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.id("search-input")</strong>)',
    dica: 'Atributo <code>id="search-input"</code> — cuidado com atributos parecidos',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"search-input"</span> type="search" /&gt;',      ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"search-input"</span> type="search" /&gt;',    ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"search-box"</span> type="search" /&gt;',        ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"search-input"</span> type="text" /&gt;',        ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">id=</span><span class="v">"search-input"</span>&gt;&lt;/div&gt;',             ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.name("senha")</strong>)',
    dica: 'Atributo <code>name="senha"</code> — não confundir com <code>type="password"</code>',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"senha"</span> type="password" /&gt;',      ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"senha"</span> type="password" /&gt;',        ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"senha-confirm"</span> type="password" /&gt;', ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"password"</span> name="pass" /&gt;',       ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"senha"</span> type="text" /&gt;',          ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.className("btn-danger")</strong>)',
    dica: 'Classe exata <code>btn-danger</code> — tag pode variar',
    alvos: [
      { h: '<span class="t">&lt;button</span> <span class="a">class=</span><span class="v">"btn-danger"</span>&gt;Excluir&lt;/button&gt;', ok: true  },
      { h: '<span class="t">&lt;button</span> <span class="a">id=</span><span class="v">"btn-danger"</span>&gt;Excluir&lt;/button&gt;',    ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">class=</span><span class="v">"btn-warning"</span>&gt;Atenção&lt;/button&gt;',  ok: false },
      { h: '<span class="t">&lt;a</span> <span class="a">class=</span><span class="v">"btn-danger"</span>&gt;Apagar&lt;/a&gt;',           ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">class=</span><span class="v">"btn-danger"</span>&gt;Remover&lt;/div&gt;',         ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.tagName("select")</strong>)',
    dica: 'Tag <code>&lt;select&gt;</code> — não confundir com <code>&lt;option&gt;</code>',
    alvos: [
      { h: '<span class="t">&lt;select</span> <span class="a">name=</span><span class="v">"estado"</span>&gt;&lt;/select&gt;',      ok: true  },
      { h: '<span class="t">&lt;option</span> <span class="a">value=</span><span class="v">"SP"</span>&gt;São Paulo&lt;/option&gt;', ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"text"</span> name="estado" /&gt;',        ok: false },
      { h: '<span class="t">&lt;textarea</span> <span class="a">name=</span><span class="v">"obs"</span>&gt;&lt;/textarea&gt;',     ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">class=</span><span class="v">"select"</span>&gt;&lt;/div&gt;',            ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.linkText("Criar conta")</strong>)',
    dica: 'Tag <code>&lt;a&gt;</code> com texto <em>exato</em> "Criar conta"',
    alvos: [
      { h: '<span class="t">&lt;a</span> href="/signup"&gt;<span class="x">Criar conta</span>&lt;/a&gt;',       ok: true  },
      { h: '<span class="t">&lt;a</span> href="/signup"&gt;<span class="x">criar conta</span>&lt;/a&gt;',       ok: false },
      { h: '<span class="t">&lt;a</span> href="/signup"&gt;<span class="x">Registrar</span>&lt;/a&gt;',          ok: false },
      { h: '<span class="t">&lt;button&gt;</span><span class="x">Criar conta</span><span class="t">&lt;/button&gt;</span>',  ok: false },
      { h: '<span class="t">&lt;a</span> href="/signup"&gt;<span class="x">Criar uma conta</span>&lt;/a&gt;',   ok: false },
    ],
  },
];

// ── Constantes ───────────────────────────────────────────────
const ARENA_W      = 900;
const ARENA_H      = 480;
const WAND_X       = 450;
const WAND_Y       = 450;
const BARREL_LEN   = 58;
const GRAVITY      = 0.13;
const CHARGE_MIN   = 7;
const CHARGE_MAX   = 21;
const CHARGE_MS    = 1800;
const BOSS_HP_MAX  = 100;
const BOSS_HIT_DMG = 17;
const PLAYER_DMG   = 15;
const BOLT_DMG     = 10;
const Y_MIN        = 105;
const Y_MAX        = 360;

// ── Refs DOM ─────────────────────────────────────────────────
const arena       = document.getElementById('arena');
const alvoBox     = document.getElementById('alvo-container');
const boltBox     = document.getElementById('bolt-container');
const varinhaWrap = document.getElementById('varinha-wrap');
const orbeEl      = document.getElementById('orbe');
const trajCv      = document.getElementById('traj-canvas');
const trajCtx     = trajCv.getContext('2d');
const promptBar   = document.getElementById('prompt-bar');
const cmdEl       = document.getElementById('cmd-texto');
const dicaEl      = document.getElementById('dica-texto');
const flashEl     = document.getElementById('feedback-flash');
const bossCorp    = document.getElementById('boss-corpo');
const bossHpArea  = document.getElementById('boss-hp-area');
const bossHpFill  = document.getElementById('boss-hp-fill');
const bossHpPct   = document.getElementById('boss-hp-pct');
const faseBanner  = document.getElementById('fase-banner');
const manaBarWrap = document.getElementById('mana-bar-wrap');
const manaBarFill = document.getElementById('mana-bar-fill');
const manaLabel   = document.getElementById('mana-label');

// ── Estado ───────────────────────────────────────────────────
let gameRunning = false;
let rafId       = null;
let flashTimer  = null;
let angulo      = -Math.PI / 2;
let proj        = null;
let alvos       = [];
let bolts       = [];
let bossHp      = BOSS_HP_MAX;
let faseAtual   = 1;
let aguardando  = false;
let charging    = false;
let chargeStart = 0;
let bossT       = 0;
let boltTimer   = null;
let mutTimer    = null;
let usadas      = [];

// ── Utilitários ──────────────────────────────────────────────
function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clientParaArena(cx, cy) {
  const r = arena.getBoundingClientRect();
  return { x: (cx - r.left) * (ARENA_W / r.width), y: (cy - r.top) * (ARENA_H / r.height) };
}

function clampAngulo(raw) {
  if (raw >= 0) return raw >= Math.PI / 2 ? -(Math.PI - 0.15) : -0.15;
  return Math.max(-(Math.PI - 0.15), Math.min(-0.15, raw));
}

// ── Carga de mana ────────────────────────────────────────────
function getCargaAtual() {
  if (!charging) return CHARGE_MIN;
  const t = Math.min(1, (Date.now() - chargeStart) / CHARGE_MS);
  return CHARGE_MIN + t * (CHARGE_MAX - CHARGE_MIN);
}

function atualizarManaBar() {
  if (!charging || !gameRunning || aguardando || (proj && proj.active)) {
    manaBarWrap.style.display = 'none';
    manaLabel.style.display   = 'none';
    return;
  }
  manaBarWrap.style.display = 'block';
  manaLabel.style.display   = 'block';
  const pct = ((getCargaAtual() - CHARGE_MIN) / (CHARGE_MAX - CHARGE_MIN)) * 100;
  manaBarFill.style.width = pct + '%';
}

// ── Varinha ──────────────────────────────────────────────────
function atualizarVarinha(ax, ay) {
  const dx = ax - WAND_X;
  const dy = ay - WAND_Y;
  angulo = clampAngulo(Math.atan2(dy, dx));
  const deg = (angulo + Math.PI / 2) * (180 / Math.PI);
  varinhaWrap.style.transform = `rotate(${deg}deg)`;
}

// ── Trajetória ───────────────────────────────────────────────
function desenharTrajetoria() {
  trajCtx.clearRect(0, 0, ARENA_W, ARENA_H);
  if (!gameRunning || (proj && proj.active) || aguardando) return;
  const spd = getCargaAtual();
  let x = WAND_X + Math.cos(angulo) * BARREL_LEN;
  let y = WAND_Y + Math.sin(angulo) * BARREL_LEN;
  let vx = Math.cos(angulo) * spd;
  let vy = Math.sin(angulo) * spd;
  trajCtx.save();
  trajCtx.strokeStyle = 'rgba(192,132,252,0.28)';
  trajCtx.setLineDash([4, 9]);
  trajCtx.lineWidth = 1.5;
  trajCtx.beginPath();
  trajCtx.moveTo(x, y);
  for (let i = 0; i < 100; i++) {
    vy += GRAVITY; x += vx; y += vy;
    if (x < -10 || x > ARENA_W + 10 || y > ARENA_H + 10) break;
    trajCtx.lineTo(x, y);
  }
  trajCtx.stroke();
  trajCtx.setLineDash([]);
  trajCtx.restore();
}

// ── Boss ─────────────────────────────────────────────────────
function calcularFase() {
  if (bossHp > 66) return 1;
  if (bossHp > 33) return 2;
  return 3;
}

function atualizarBoss(dt) {
  bossT += dt;
  let bx;
  if (faseAtual === 1) {
    bx = ARENA_W / 2 - 45 + Math.sin(bossT * 0.0007) * 240;
  } else if (faseAtual === 2) {
    bx = ARENA_W / 2 - 45 + Math.sin(bossT * 0.0013) * 290;
  } else {
    bx = ARENA_W / 2 - 45 + Math.sin(bossT * 0.002) * 220 + Math.cos(bossT * 0.0034) * 85;
  }
  bossCorp.style.left = Math.max(0, Math.min(ARENA_W - 90, bx)) + 'px';
  bossCorp.style.top  = '36px';
}

function atualizarBossHpUI() {
  const pct = Math.max(0, bossHp) / BOSS_HP_MAX * 100;
  bossHpFill.style.width = pct + '%';
  bossHpPct.textContent  = Math.ceil(pct) + '%';
}

function entrarFase(novaFase) {
  faseAtual = novaFase;
  bossCorp.className = novaFase === 3 ? 'fase3' : novaFase === 2 ? 'fase2' : '';
  mostrarBanner(novaFase === 2 ? '⚡ FASE 2 — O Corruptor enraivece!' : '💀 FASE FINAL — Caos total!');
  if (boltTimer) clearTimeout(boltTimer);
  if (novaFase >= 2) agendarBolt();
  if (novaFase === 3) agendarMutacao();
}

// ── Pergunta ─────────────────────────────────────────────────
function proximaPergunta() {
  if (usadas.length >= PERGUNTAS.length) usadas = [];
  const disponiveis = PERGUNTAS.map((_, i) => i).filter(i => !usadas.includes(i));
  const idx = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  usadas.push(idx);
  return PERGUNTAS[idx];
}

function carregarOnda() {
  alvoBox.innerHTML = '';
  alvos = [];
  aguardando = false;

  const p      = proximaPergunta();
  const fase   = calcularFase();
  const velBase = 0.85 + (fase - 1) * 0.45;
  const fadeIn  = fase >= 2;

  cmdEl.innerHTML  = p.cmd;
  dicaEl.innerHTML = p.dica;

  const dados  = embaralhar([...p.alvos]);
  const n      = Math.min(dados.length, 5);
  const bandH  = (Y_MAX - Y_MIN) / n;
  const lanes  = embaralhar([...Array(n).keys()]);

  for (let i = 0; i < n; i++) {
    const el = document.createElement('div');
    el.className = 'alvo';
    el.innerHTML = dados[i].h;
    if (fadeIn) {
      el.style.opacity    = '0';
      el.style.transition = `opacity ${0.5 + Math.random() * 1.1}s ease ${0.2 + i * 0.4}s`;
    }
    alvoBox.appendChild(el);
    if (fadeIn) requestAnimationFrame(() => { el.style.opacity = '1'; });

    const w        = el.offsetWidth  || 210;
    const h        = el.offsetHeight || 44;
    const fromLeft = Math.random() < 0.5;
    const offset   = i * 130 + Math.random() * 80;
    const x        = fromLeft ? -w - offset : ARENA_W + offset;
    const laneTop  = Y_MIN + lanes[i] * bandH;
    const y        = laneTop + (bandH - h) / 2 + (Math.random() - 0.5) * (bandH * 0.25);
    const vx       = (fromLeft ? 1 : -1) * (velBase + Math.random() * 0.5);

    el.style.left = x + 'px';
    el.style.top  = y + 'px';
    alvos.push({ el, x, y, w, h, vx, ok: dados[i].ok, hit: false });
  }
}

// ── Mutação fase 3 ───────────────────────────────────────────
function agendarMutacao() {
  if (mutTimer) clearTimeout(mutTimer);
  mutTimer = setTimeout(() => {
    if (!gameRunning || faseAtual < 3) return;
    alvos.filter(a => !a.hit && !a.ok).forEach(a => {
      a.el.classList.add('mutando');
      setTimeout(() => a.el.classList.remove('mutando'), 350);
    });
    agendarMutacao();
  }, 1800);
}

// ── Bolts do boss ────────────────────────────────────────────
function agendarBolt() {
  boltTimer = setTimeout(() => {
    if (!gameRunning) return;
    const el = document.createElement('div');
    el.className = 'bolt';
    const bx = parseFloat(bossCorp.style.left || 450) + 45;
    el.style.left = bx + 'px';
    el.style.top  = '110px';
    boltBox.appendChild(el);
    const drift = faseAtual === 3 ? (Math.random() - 0.5) * 1.2 : 0;
    bolts.push({ el, x: bx, y: 110, vx: drift, vy: 2.0 + Math.random() * 0.8 });
    agendarBolt();
  }, (faseAtual === 2 ? 7000 : 4500) + Math.random() * 1500);
}

function moverBolts() {
  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i];
    b.x += b.vx; b.y += b.vy;
    b.el.style.left = b.x + 'px';
    b.el.style.top  = b.y + 'px';
    if (b.y > ARENA_H + 20) {
      b.el.remove();
      bolts.splice(i, 1);
      Estado.dano(BOLT_DMG);
      Estado.atualizarHpUI();
      mostrarFlash('⚡ Raio do Corruptor!', 'erro');
      if (Estado.estaMorto()) { encerrarGameOver(); return; }
    }
  }
}

// ── Projétil do jogador ──────────────────────────────────────
function atirar(speed) {
  if (!gameRunning || aguardando || (proj && proj.active)) return;
  const sx = WAND_X + Math.cos(angulo) * BARREL_LEN;
  const sy = WAND_Y + Math.sin(angulo) * BARREL_LEN;
  proj = { x: sx, y: sy, vx: Math.cos(angulo) * speed, vy: Math.sin(angulo) * speed, active: true };
  orbeEl.style.display = 'block';
  trajCtx.clearRect(0, 0, ARENA_W, ARENA_H);
}

function moverOrbe() {
  if (!proj || !proj.active) return;
  proj.vy += GRAVITY; proj.x += proj.vx; proj.y += proj.vy;
  orbeEl.style.left = proj.x + 'px';
  orbeEl.style.top  = proj.y + 'px';
  if (proj.x < -30 || proj.x > ARENA_W + 30 || proj.y > ARENA_H + 30 || proj.y < -80) {
    proj.active = false;
    orbeEl.style.display = 'none';
  }
}

// ── Colisões ─────────────────────────────────────────────────
function verificarColisoes() {
  if (!proj || !proj.active) return;
  const r = 8;

  for (const a of alvos) {
    if (a.hit) continue;
    if (proj.x + r > a.x && proj.x - r < a.x + a.w &&
        proj.y + r > a.y && proj.y - r < a.y + a.h) {
      proj.active = false;
      orbeEl.style.display = 'none';
      a.hit = true;
      registrarTiro(a);
      return;
    }
  }

  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i];
    const dx = proj.x - b.x, dy = proj.y - b.y;
    if (Math.sqrt(dx * dx + dy * dy) < 18) {
      proj.active = false;
      orbeEl.style.display = 'none';
      b.el.remove();
      bolts.splice(i, 1);
      mostrarFlash('✨ Raio destruído!', 'sucesso');
      return;
    }
  }
}

function registrarTiro(a) {
  if (a.ok) {
    a.el.classList.add('acerto');
    bossHp = Math.max(0, bossHp - BOSS_HIT_DMG);
    atualizarBossHpUI();
    mostrarFlash('💥 Acerto no Corruptor!', 'sucesso');

    const novaFase = calcularFase();
    if (novaFase > faseAtual) entrarFase(novaFase);

    aguardando = true;
    if (bossHp <= 0) {
      setTimeout(vitoria, 900);
    } else {
      setTimeout(carregarOnda, 1000);
    }
  } else {
    a.el.classList.add('erro');
    mostrarFlash('❌ Elemento errado!', 'erro');
    Estado.dano(PLAYER_DMG);
    Estado.atualizarHpUI();
    setTimeout(() => a.el.remove(), 850);
    if (Estado.estaMorto()) setTimeout(encerrarGameOver, 500);
  }
}

// ── Movimento dos alvos ──────────────────────────────────────
function moverAlvos() {
  for (const a of alvos) {
    if (a.hit) continue;
    a.x += a.vx;
    if (a.vx > 0 && a.x > ARENA_W + 20) {
      a.x = -a.w - Math.random() * 60;
      a.y = Y_MIN + Math.random() * (Y_MAX - a.h - Y_MIN);
    } else if (a.vx < 0 && a.x + a.w < -20) {
      a.x = ARENA_W + Math.random() * 60;
      a.y = Y_MIN + Math.random() * (Y_MAX - a.h - Y_MIN);
    }
    a.el.style.left = a.x + 'px';
    a.el.style.top  = a.y + 'px';
  }
}

// ── Game loop ────────────────────────────────────────────────
let lastT = 0;
function gameLoop(t) {
  if (!gameRunning) return;
  const dt = t - lastT; lastT = t;
  atualizarBoss(dt);
  moverOrbe();
  moverAlvos();
  moverBolts();
  verificarColisoes();
  atualizarManaBar();
  desenharTrajetoria();
  rafId = requestAnimationFrame(gameLoop);
}

// ── Flash / Banner ───────────────────────────────────────────
function mostrarFlash(msg, tipo) {
  if (flashTimer) clearTimeout(flashTimer);
  flashEl.textContent = msg;
  flashEl.className   = `visivel ${tipo}`;
  flashTimer = setTimeout(() => { flashEl.className = ''; }, 1300);
}

function mostrarBanner(msg) {
  faseBanner.textContent = msg;
  faseBanner.style.opacity = '1';
  setTimeout(() => { faseBanner.style.opacity = '0'; }, 2200);
}

// ── Fim ──────────────────────────────────────────────────────
function vitoria() {
  gameRunning = false;
  cancelAnimationFrame(rafId);
  clearTimeout(boltTimer);
  clearTimeout(mutTimer);
  document.getElementById('tela-vitoria').style.display = 'flex';
}

function encerrarGameOver() {
  gameRunning = false;
  cancelAnimationFrame(rafId);
  clearTimeout(boltTimer);
  clearTimeout(mutTimer);
  navegarPara('gameover.html');
}

// ── Mouse ────────────────────────────────────────────────────
arena.addEventListener('mousemove', e => {
  const { x, y } = clientParaArena(e.clientX, e.clientY);
  atualizarVarinha(x, y);
});

arena.addEventListener('mousedown', e => {
  if (e.button !== 0) return;
  if (!gameRunning || aguardando || (proj && proj.active)) return;
  charging    = true;
  chargeStart = Date.now();
  varinhaWrap.classList.add('carregando');
});

arena.addEventListener('mouseup', e => {
  if (e.button !== 0 || !charging) return;
  const speed = getCargaAtual();
  charging = false;
  varinhaWrap.classList.remove('carregando');
  manaBarWrap.style.display = 'none';
  manaLabel.style.display   = 'none';
  manaBarFill.style.width   = '0%';
  atirar(speed);
});

arena.addEventListener('mouseleave', () => {
  if (!charging) return;
  charging = false;
  varinhaWrap.classList.remove('carregando');
  manaBarWrap.style.display = 'none';
  manaLabel.style.display   = 'none';
  manaBarFill.style.width   = '0%';
});

// ── Botões ───────────────────────────────────────────────────
document.getElementById('btn-comecar').addEventListener('click', () => {
  document.getElementById('tela-inicio').style.display = 'none';
  promptBar.style.display  = 'flex';
  bossHpArea.style.display = 'flex';
  bossCorp.style.display   = 'block';
  bossHp    = BOSS_HP_MAX;
  faseAtual = 1;
  gameRunning = true;
  atualizarBossHpUI();
  carregarOnda();
  lastT = performance.now();
  rafId = requestAnimationFrame(gameLoop);
});

document.getElementById('btn-vencer').addEventListener('click', () => {
  Estado.avancarNo();
  Estado.cura(30);
  navegarPara('mapa.html');
});
