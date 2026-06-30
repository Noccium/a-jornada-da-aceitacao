Estado.init();
AudioManager.tocar('Under_the_Iron_Rain');
Estado.atualizarHpUI();

// ── Escala o game-wrap para caber no espaço abaixo do header ─
const gameWrap  = document.getElementById('game-wrap');
const headerEl  = document.querySelector('header.game-header');
function aplicarEscala() {
  const headerH = headerEl ? headerEl.offsetHeight : 60;
  const s = Math.min(window.innerWidth / 900, (window.innerHeight - headerH) / 480);
  gameWrap.style.transform = `scale(${s})`;
}
aplicarEscala();
window.addEventListener('resize', aplicarEscala);

// ── Perguntas e pool de keywords ─────────────────────────────
const PERGUNTAS = [
  { pergunta: 'Qual runa define o CONTEXTO INICIAL do cenário?',                  resposta: 'Given'      },
  { pergunta: 'Qual runa descreve a AÇÃO executada pelo usuário?',                resposta: 'When'       },
  { pergunta: 'Qual runa define o RESULTADO ESPERADO?',                           resposta: 'Then'       },
  { pergunta: 'Qual runa ESTENDE o passo anterior sem repetir a palavra-chave?',  resposta: 'And'        },
  { pergunta: 'Qual runa indica uma EXCEÇÃO ao comportamento esperado?',          resposta: 'But'        },
  { pergunta: 'Qual runa NOMEIA e descreve a funcionalidade testada?',            resposta: 'Feature'    },
  { pergunta: 'Qual runa descreve um CASO DE USO específico?',                    resposta: 'Scenario'   },
  { pergunta: 'Qual runa define CONTEXTO COMPARTILHADO por todos os cenários?',   resposta: 'Background' },
];
const POOL = ['Given','When','Then','And','But','Feature','Scenario','Background','Examples'];

// ── Dimensões fixas (independem do DOM em runtime) ───────────
const ARENA_W    = 900;
const ARENA_H    = 480;
const PLAYER_W   = 80;
const PLAYER_BTM = 60;
const BAR_H      = 8;
const PLAYER_SPD = 12;
const MAX_RUNES  = 10;
const META       = PERGUNTAS.length;

const BAR_TOP_Y = ARENA_H - PLAYER_BTM - BAR_H;
const HIT_TOP   = BAR_TOP_Y - 10;
const HIT_BOT   = ARENA_H - PLAYER_BTM + 40;

// ── Refs DOM ─────────────────────────────────────────────────
const arena     = document.getElementById('arena');
const playerEl  = document.getElementById('player');
const promptBox = document.getElementById('pergunta-box');
const promptEl  = document.getElementById('pergunta-texto');
const placarEl  = document.getElementById('placar');
const flashEl   = document.getElementById('feedback-flash');

// ── Estado do jogo ───────────────────────────────────────────
let playerX      = ARENA_W / 2;
let keys         = {};
let runas        = [];
let acertos      = 0;
let idxPergunta  = 0;
let perguntas    = [];
let gameRunning  = false;
let rafId        = null;
let spawnTimer   = null;
let flashTimer   = null;
let sinceCorrect = 0;

// ── Utilitários ──────────────────────────────────────────────
function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function atualizarPlacar() {
  placarEl.textContent = `⚡ ${acertos} / ${META}`;
}

// ── Player ───────────────────────────────────────────────────
function moverPlayer() {
  if (keys['ArrowLeft']  || keys['a'] || keys['A'])
    playerX = Math.max(PLAYER_W / 2, playerX - PLAYER_SPD);
  if (keys['ArrowRight'] || keys['d'] || keys['D'])
    playerX = Math.min(ARENA_W - PLAYER_W / 2, playerX + PLAYER_SPD);
  playerEl.style.left   = playerX + 'px';
  playerEl.style.bottom = PLAYER_BTM + 'px';
}

function pulsarPlayer(tipo) {
  playerEl.classList.remove('acerto', 'erro');
  playerEl.classList.add(tipo);
  setTimeout(() => playerEl.classList.remove(tipo), 350);
}

// ── Spawn contínuo ───────────────────────────────────────────
function agendarSpawn() {
  if (!gameRunning) return;
  spawnTimer = setTimeout(() => {
    spawnRuna();
    agendarSpawn();
  }, 400 + Math.random() * 250);
}

function spawnRuna() {
  if (runas.length >= MAX_RUNES) {
    const antiga = runas.shift();
    antiga.el.remove();
  }

  const resposta  = perguntas[idxPergunta].resposta;
  const forcar    = sinceCorrect >= 2;
  const isCorrect = forcar || Math.random() < 0.35;

  let keyword;
  if (isCorrect) {
    keyword      = resposta;
    sinceCorrect = 0;
  } else {
    const outras = POOL.filter(w => w !== resposta);
    keyword      = outras[Math.floor(Math.random() * outras.length)];
    sinceCorrect++;
  }

  const x     = 60 + Math.random() * (ARENA_W - 120);
  const speed = 1.8 + (acertos / META) * 1.2 + Math.random() * 0.4;

  const el = document.createElement('div');
  el.className   = 'runa';
  el.textContent = keyword;
  el.style.left  = x + 'px';
  el.style.top   = '-60px';
  arena.appendChild(el);

  const runaH = el.offsetHeight || 30;
  const halfW = el.offsetWidth  / 2 || 45;

  runas.push({ el, x, y: -60, speed, keyword, isCorrect, caught: false, runaH, halfW });
}

// ── Colisões ─────────────────────────────────────────────────
function verificarColisoes() {
  const hitLeft  = playerX - PLAYER_W / 2;
  const hitRight = playerX + PLAYER_W / 2;

  for (let i = runas.length - 1; i >= 0; i--) {
    const r = runas[i];
    if (r.caught) continue;

    const rBot   = r.y + r.runaH;
    const rLeft  = r.x - r.halfW;
    const rRight = r.x + r.halfW;

    if (rBot >= HIT_TOP && r.y <= HIT_BOT &&
        rRight > hitLeft && rLeft < hitRight) {
      capturarRuna(r, i);
      break;
    }
  }
}

function capturarRuna(r, idx) {
  r.caught = true;
  runas.splice(idx, 1);
  r.el.classList.add(r.isCorrect ? 'acerto' : 'erro');
  setTimeout(() => r.el.remove(), 380);

  if (r.isCorrect) {
    acertos++;
    atualizarPlacar();
    mostrarFlash('✅ ' + r.keyword + '!', 'sucesso');
    pulsarPlayer('acerto');
    if (acertos >= META) {
      setTimeout(concluirTreino, 700);
    } else {
      idxPergunta++;
      sinceCorrect = 0;
      promptEl.textContent = perguntas[idxPergunta].pergunta;
    }
  } else {
    mostrarFlash('❌ ' + r.keyword + ' não é isso!', 'erro');
    pulsarPlayer('erro');
    Estado.dano(15);
    Estado.atualizarHpUI();
    if (Estado.estaMorto()) setTimeout(encerrarGameOver, 500);
  }
}

// ── Remove runas que saíram da arena ─────────────────────────
function limparForaDaTela() {
  for (let i = runas.length - 1; i >= 0; i--) {
    const r = runas[i];
    if (r.caught || r.y <= ARENA_H + 20) continue;
    r.el.remove();
    runas.splice(i, 1);
  }
}

// ── Game loop ────────────────────────────────────────────────
function gameLoop() {
  if (!gameRunning) return;
  moverPlayer();
  runas.forEach(r => { r.y += r.speed; r.el.style.top = r.y + 'px'; });
  verificarColisoes();
  limparForaDaTela();
  rafId = requestAnimationFrame(gameLoop);
}

// ── Flash de feedback ────────────────────────────────────────
function mostrarFlash(msg, tipo) {
  if (flashTimer) clearTimeout(flashTimer);
  flashEl.textContent = msg;
  flashEl.className   = `visivel ${tipo}`;
  flashTimer = setTimeout(() => { flashEl.className = ''; }, 1300);
}

// ── Encerramento ─────────────────────────────────────────────
function concluirTreino() {
  gameRunning = false;
  clearTimeout(spawnTimer);
  cancelAnimationFrame(rafId);
  document.getElementById('tela-final').style.display = 'flex';
}

function encerrarGameOver() {
  gameRunning = false;
  clearTimeout(spawnTimer);
  cancelAnimationFrame(rafId);
  navegarPara('gameover.html');
}

// ── Controles ────────────────────────────────────────────────
document.addEventListener('keydown', e => { keys[e.key] = true; });
document.addEventListener('keyup',   e => { keys[e.key] = false; });

// ── Botões ───────────────────────────────────────────────────
document.getElementById('btn-comecar').addEventListener('click', () => {
  document.getElementById('tela-inicio').style.display = 'none';
  promptBox.style.display = 'block';
  placarEl.style.display  = 'block';

  playerX      = ARENA_W / 2;
  perguntas    = embaralhar(PERGUNTAS);
  idxPergunta  = 0;
  acertos      = 0;
  sinceCorrect = 0;
  gameRunning  = true;

  playerEl.style.left   = playerX + 'px';
  playerEl.style.bottom = PLAYER_BTM + 'px';
  promptEl.textContent  = perguntas[0].pergunta;
  atualizarPlacar();

  agendarSpawn();
  rafId = requestAnimationFrame(gameLoop);
});

document.getElementById('btn-avancar').addEventListener('click', () => {
  navegarPara('batalha-n2.html');
});
