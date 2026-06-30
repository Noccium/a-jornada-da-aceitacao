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

// ── Dados das 8 rodadas ──────────────────────────────────────
const RODADAS = [
  {
    cmd:  'driver.findElement(<strong>By.id("username")</strong>)',
    dica: 'Atributo <code>id="username"</code>',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"username"</span> type="text" /&gt;',         ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"username"</span> type="text" /&gt;',       ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"password"</span> type="password" /&gt;',     ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">id=</span><span class="v">"login-btn"</span>&gt;Entrar&lt;/button&gt;',ok: false },
      { h: '<span class="t">&lt;label</span> <span class="a">id=</span><span class="v">"user-label"</span>&gt;Usuário&lt;/label&gt;', ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.name("email")</strong>)',
    dica: 'Atributo <code>name="email"</code> (não <code>id</code>)',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"email"</span> type="email" /&gt;',            ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">id=</span><span class="v">"email"</span> type="email" /&gt;',              ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"email-confirm"</span> type="email" /&gt;',    ok: false },
      { h: '<span class="t">&lt;label</span> <span class="a">name=</span><span class="v">"email"</span>&gt;E-mail&lt;/label&gt;',      ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"usuario"</span> type="text" /&gt;',           ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.className("btn-submit")</strong>)',
    dica: '<code>class</code> exata <code>"btn-submit"</code> em uma tag <code>&lt;button&gt;</code>',
    alvos: [
      { h: '<span class="t">&lt;button</span> <span class="a">class=</span><span class="v">"btn-submit"</span>&gt;Enviar&lt;/button&gt;',     ok: true  },
      { h: '<span class="t">&lt;button</span> <span class="a">id=</span><span class="v">"btn-submit"</span>&gt;Enviar&lt;/button&gt;',         ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">class=</span><span class="v">"btn-cancel"</span>&gt;Cancelar&lt;/button&gt;',    ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">class=</span><span class="v">"btn-submit"</span>&gt;OK&lt;/div&gt;',               ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">class=</span><span class="v">"btn-submit-alt"</span> type="submit" /&gt;',         ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.tagName("select")</strong>)',
    dica: 'Tag HTML <code>&lt;select&gt;</code>',
    alvos: [
      { h: '<span class="t">&lt;select</span> <span class="a">name=</span><span class="v">"estado"</span>&gt;&lt;/select&gt;',        ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"text"</span> name="cidade" /&gt;',          ok: false },
      { h: '<span class="t">&lt;option</span> <span class="a">value=</span><span class="v">"SP"</span>&gt;São Paulo&lt;/option&gt;',   ok: false },
      { h: '<span class="t">&lt;textarea</span> <span class="a">name=</span><span class="v">"obs"</span>&gt;&lt;/textarea&gt;',       ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">type=</span><span class="v">"submit"</span>&gt;Confirmar&lt;/button&gt;', ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.linkText("Esqueceu a senha?")</strong>)',
    dica: 'Tag <code>&lt;a&gt;</code> com texto <em>exato</em> — maiúsculas importam',
    alvos: [
      { h: '<span class="t">&lt;a</span> href="#"&gt;<span class="x">Esqueceu a senha?</span>&lt;/a&gt;',  ok: true  },
      { h: '<span class="t">&lt;a</span> href="#"&gt;<span class="x">esqueceu a senha?</span>&lt;/a&gt;',  ok: false },
      { h: '<span class="t">&lt;a</span> href="#"&gt;<span class="x">Criar conta</span>&lt;/a&gt;',         ok: false },
      { h: '<span class="t">&lt;button</span>&gt;<span class="x">Esqueceu a senha?</span>&lt;/button&gt;', ok: false },
      { h: '<span class="t">&lt;a</span> href="#"&gt;<span class="x">Redefinir senha</span>&lt;/a&gt;',    ok: false },
    ],
  },
  {
    cmd:  "driver.findElement(<strong>By.cssSelector(\"input[type='password']\")</strong>)",
    dica: 'CSS Selector: tag <code>input</code> com <code>type="password"</code>',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"password"</span> name="senha" /&gt;',   ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"text"</span> name="login" /&gt;',       ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"email"</span> name="email" /&gt;',      ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">type=</span><span class="v">"checkbox"</span> name="ok" /&gt;',      ok: false },
      { h: '<span class="t">&lt;span</span> <span class="a">class=</span><span class="v">"password"</span>&gt;••••&lt;/span&gt;', ok: false },
    ],
  },
  {
    cmd:  "driver.findElement(<strong>By.xpath(\"//input[@placeholder='Buscar']\")</strong>)",
    dica: 'XPath: <code>&lt;input&gt;</code> com <code>placeholder="Buscar"</code> exato',
    alvos: [
      { h: '<span class="t">&lt;input</span> <span class="a">placeholder=</span><span class="v">"Buscar"</span> type="search" /&gt;',        ok: true  },
      { h: '<span class="t">&lt;input</span> <span class="a">placeholder=</span><span class="v">"Buscar produto"</span> type="text" /&gt;',   ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">name=</span><span class="v">"buscar"</span> type="search" /&gt;',               ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">placeholder=</span><span class="v">"Buscar"</span>&gt;🔍&lt;/button&gt;',     ok: false },
      { h: '<span class="t">&lt;input</span> <span class="a">placeholder=</span><span class="v">"Digite aqui"</span> type="text" /&gt;',     ok: false },
    ],
  },
  {
    cmd:  'driver.findElement(<strong>By.cssSelector("button.btn-danger")</strong>)',
    dica: 'Tag <code>button</code> com classe <code>btn-danger</code> — não <code>&lt;a&gt;</code> nem <code>&lt;div&gt;</code>',
    alvos: [
      { h: '<span class="t">&lt;button</span> <span class="a">class=</span><span class="v">"btn-danger"</span>&gt;Excluir&lt;/button&gt;',  ok: true  },
      { h: '<span class="t">&lt;a</span> <span class="a">class=</span><span class="v">"btn-danger"</span>&gt;Apagar&lt;/a&gt;',            ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">class=</span><span class="v">"btn-warning"</span>&gt;Atenção&lt;/button&gt;', ok: false },
      { h: '<span class="t">&lt;button</span> <span class="a">id=</span><span class="v">"btn-danger"</span>&gt;Excluir&lt;/button&gt;',     ok: false },
      { h: '<span class="t">&lt;div</span> <span class="a">class=</span><span class="v">"btn-danger"</span>&gt;Remover&lt;/div&gt;',        ok: false },
    ],
  },
];

// ── Constantes do jogo ───────────────────────────────────────
const ARENA_W    = 900;
const ARENA_H    = 480;
const CANNON_X   = 450;
const CANNON_Y   = 452;
const BARREL_LEN = 50;
const GRAVITY    = 0.28;
const META       = RODADAS.length;
const CHARGE_MIN = 6;
const CHARGE_MAX = 20;
const CHARGE_MS  = 1600;

const Y_MIN = 74;
const Y_MAX = 390;

// ── Refs DOM ─────────────────────────────────────────────────
const arena        = document.getElementById('arena');
const alvoBox      = document.getElementById('alvo-container');
const canoEl       = document.getElementById('canhao-cano');
const projEl       = document.getElementById('projetil');
const trajCv       = document.getElementById('traj-canvas');
const trajCtx      = trajCv.getContext('2d');
const promptBar    = document.getElementById('prompt-bar');
const cmdEl        = document.getElementById('cmd-texto');
const dicaEl       = document.getElementById('dica-texto');
const placarEl     = document.getElementById('placar');
const flashEl      = document.getElementById('feedback-flash');
const powerBarWrap = document.getElementById('power-bar-wrap');
const powerBarFill = document.getElementById('power-bar-fill');
const powerLabel   = document.getElementById('power-label');

// ── Estado ───────────────────────────────────────────────────
let rodadaIdx  = 0;
let acertos    = 0;
let angulo     = -Math.PI / 2;
let proj       = null;
let alvos      = [];
let gameRunning= false;
let rafId      = null;
let flashTimer = null;
let aguardando = false;
let charging   = false;
let chargeStart= 0;

// ── Carga ────────────────────────────────────────────────────
function getCargaAtual() {
  if (!charging) return CHARGE_MIN;
  const t = Math.min(1, (Date.now() - chargeStart) / CHARGE_MS);
  return CHARGE_MIN + t * (CHARGE_MAX - CHARGE_MIN);
}

function atualizarPowerBar() {
  if (!charging || !gameRunning || aguardando || (proj && proj.active)) {
    powerBarWrap.style.display = 'none';
    powerLabel.style.display   = 'none';
    return;
  }
  powerBarWrap.style.display = 'block';
  powerLabel.style.display   = 'block';
  const pct = ((getCargaAtual() - CHARGE_MIN) / (CHARGE_MAX - CHARGE_MIN)) * 100;
  powerBarFill.style.width = pct + '%';
}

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
  return {
    x: (cx - r.left) * (ARENA_W / r.width),
    y: (cy - r.top)  * (ARENA_H / r.height),
  };
}

function clampAngulo(raw) {
  if (raw >= 0) return raw >= Math.PI / 2 ? -(Math.PI - 0.15) : -0.15;
  return Math.max(-(Math.PI - 0.15), Math.min(-0.15, raw));
}

// ── Canhão ───────────────────────────────────────────────────
function atualizarCanhao(ax, ay) {
  const dx = ax - CANNON_X;
  const dy = ay - CANNON_Y;
  angulo = clampAngulo(Math.atan2(dy, dx));
  const deg = (angulo + Math.PI / 2) * (180 / Math.PI);
  canoEl.style.transform = `rotate(${deg}deg)`;
}

// ── Trajetória (canvas) ──────────────────────────────────────
function desenharTrajetoria() {
  trajCtx.clearRect(0, 0, ARENA_W, ARENA_H);
  if (!gameRunning || (proj && proj.active) || aguardando) return;

  const speed = getCargaAtual();
  let x  = CANNON_X + Math.cos(angulo) * BARREL_LEN;
  let y  = CANNON_Y + Math.sin(angulo) * BARREL_LEN;
  let vx = Math.cos(angulo) * speed;
  let vy = Math.sin(angulo) * speed;

  trajCtx.save();
  trajCtx.strokeStyle = 'rgba(220,200,80,0.32)';
  trajCtx.setLineDash([5, 10]);
  trajCtx.lineWidth = 1.5;
  trajCtx.beginPath();
  trajCtx.moveTo(x, y);

  for (let i = 0; i < 90; i++) {
    vy += GRAVITY;
    x  += vx;
    y  += vy;
    if (x < -10 || x > ARENA_W + 10 || y > ARENA_H + 10) break;
    trajCtx.lineTo(x, y);
  }
  trajCtx.stroke();
  trajCtx.setLineDash([]);
  trajCtx.restore();
}

// ── Rodadas ──────────────────────────────────────────────────
function carregarRodada(idx) {
  alvoBox.innerHTML = '';
  alvos = [];
  aguardando = false;

  const r   = RODADAS[idx];
  cmdEl.innerHTML  = r.cmd;
  dicaEl.innerHTML = r.dica;

  const dados = embaralhar([...r.alvos]);
  const n     = Math.min(dados.length, 5);
  const velBase = 1.1 + idx * 0.12;

  for (let i = 0; i < n; i++) {
    const el = document.createElement('div');
    el.className = 'alvo';
    el.innerHTML = dados[i].h;
    alvoBox.appendChild(el);

    const w = el.offsetWidth  || 210;
    const h = el.offsetHeight || 44;

    const fromLeft = Math.random() < 0.5;
    const offset = i * 130 + Math.random() * 80;
    const x = fromLeft ? -w - offset : ARENA_W + offset;
    const y = Y_MIN + Math.random() * (Y_MAX - h - Y_MIN);
    const spd = velBase + Math.random() * 0.55;
    const vx  = fromLeft ? spd : -spd;

    el.style.left = x + 'px';
    el.style.top  = y + 'px';
    alvos.push({ el, x, y, w, h, vx, ok: dados[i].ok, hit: false });
  }
}

// ── Projétil ─────────────────────────────────────────────────
function atirar(speed) {
  if (!gameRunning || aguardando || (proj && proj.active)) return;
  const sx = CANNON_X + Math.cos(angulo) * BARREL_LEN;
  const sy = CANNON_Y + Math.sin(angulo) * BARREL_LEN;
  proj = { x: sx, y: sy, vx: Math.cos(angulo) * speed, vy: Math.sin(angulo) * speed, active: true };
  projEl.style.display = 'block';
  trajCtx.clearRect(0, 0, ARENA_W, ARENA_H);
}

function moverProjetil() {
  if (!proj || !proj.active) return;
  proj.vy += GRAVITY;
  proj.x  += proj.vx;
  proj.y  += proj.vy;
  projEl.style.left = proj.x + 'px';
  projEl.style.top  = proj.y + 'px';
  if (proj.x < -30 || proj.x > ARENA_W + 30 || proj.y > ARENA_H + 30 || proj.y < -60) {
    proj.active = false;
    projEl.style.display = 'none';
  }
}

// ── Colisão ──────────────────────────────────────────────────
function verificarColisoes() {
  if (!proj || !proj.active) return;
  const r = 8;
  for (const a of alvos) {
    if (a.hit) continue;
    if (proj.x + r > a.x && proj.x - r < a.x + a.w &&
        proj.y + r > a.y && proj.y - r < a.y + a.h) {
      proj.active = false;
      projEl.style.display = 'none';
      a.hit = true;
      registrarTiro(a);
      return;
    }
  }
}

function registrarTiro(a) {
  if (a.ok) {
    a.el.classList.add('acerto');
    acertos++;
    placarEl.textContent = `🎯 ${acertos} / ${META}`;
    mostrarFlash('✅ Seletor correto!', 'sucesso');
    aguardando = true;
    setTimeout(() => {
      if (acertos >= META) {
        concluirTreino();
      } else {
        rodadaIdx++;
        carregarRodada(rodadaIdx);
      }
    }, 900);
  } else {
    a.el.classList.add('erro');
    mostrarFlash('❌ Elemento errado!', 'erro');
    Estado.dano(15);
    Estado.atualizarHpUI();
    setTimeout(() => a.el.remove(), 850);
    if (Estado.estaMorto()) setTimeout(encerrarGameOver, 500);
  }
}

// ── Alvos com movimento ───────────────────────────────────────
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
function gameLoop() {
  if (!gameRunning) return;
  moverProjetil();
  moverAlvos();
  verificarColisoes();
  atualizarPowerBar();
  desenharTrajetoria();
  rafId = requestAnimationFrame(gameLoop);
}

// ── Flash ────────────────────────────────────────────────────
function mostrarFlash(msg, tipo) {
  if (flashTimer) clearTimeout(flashTimer);
  flashEl.textContent = msg;
  flashEl.className   = `visivel ${tipo}`;
  flashTimer = setTimeout(() => { flashEl.className = ''; }, 1200);
}

// ── Fim ──────────────────────────────────────────────────────
function concluirTreino() {
  gameRunning = false;
  cancelAnimationFrame(rafId);
  document.getElementById('tela-final').style.display = 'flex';
}

function encerrarGameOver() {
  gameRunning = false;
  cancelAnimationFrame(rafId);
  navegarPara('gameover.html');
}

// ── Eventos do mouse ─────────────────────────────────────────
arena.addEventListener('mousemove', e => {
  const { x, y } = clientParaArena(e.clientX, e.clientY);
  atualizarCanhao(x, y);
});

arena.addEventListener('mousedown', e => {
  if (e.button !== 0) return;
  if (!gameRunning || aguardando || (proj && proj.active)) return;
  charging   = true;
  chargeStart = Date.now();
});

arena.addEventListener('mouseup', e => {
  if (e.button !== 0 || !charging) return;
  const speed = getCargaAtual();
  charging = false;
  powerBarWrap.style.display = 'none';
  powerLabel.style.display   = 'none';
  powerBarFill.style.width   = '0%';
  atirar(speed);
});

arena.addEventListener('mouseleave', () => {
  if (charging) {
    charging = false;
    powerBarWrap.style.display = 'none';
    powerLabel.style.display   = 'none';
    powerBarFill.style.width   = '0%';
  }
});

// ── Botões ───────────────────────────────────────────────────
document.getElementById('btn-comecar').addEventListener('click', () => {
  document.getElementById('tela-inicio').style.display = 'none';
  promptBar.style.display = 'flex';
  placarEl.style.display  = 'block';
  rodadaIdx  = 0;
  acertos    = 0;
  gameRunning = true;
  carregarRodada(0);
  placarEl.textContent = `🎯 0 / ${META}`;
  rafId = requestAnimationFrame(gameLoop);
});

document.getElementById('btn-avancar').addEventListener('click', () => {
  navegarPara('batalha-n3.html');
});
