Estado.init();
AudioManager.tocar('Under_the_Iron_Rain');
Estado.atualizarHpUI();

const HISTORIAS    = GherkinParser.HISTORIAS;
const DIFICULDADES = ['Fácil', 'Médio', 'Difícil'];
const PLACEHOLDER  = { Given: 'Contexto inicial...', And: 'Condição adicional...', When: 'Ação do usuário...', Then: 'Resultado esperado...' };

let idxHistoria      = 0;
let slotConteudo     = [];
let currentSlots     = [];
let timerId          = null;
let tempoRestante    = 0;
let draggingId       = null;
let draggingFromSlot = null;

// ── Carregar história na caixa de diálogo ─────────────────────
function carregarHistoria(idx) {
  const h = HISTORIAS[idx];
  idxHistoria = idx;

  document.getElementById('narrativa-label').textContent =
    `História ${idx + 1} de ${HISTORIAS.length} — ${DIFICULDADES[idx]}`;

  document.getElementById('dialogo-texto').innerHTML =
    `<em>${h.userStory}</em><br><br>` +
    `<span style="font-size:0.85rem; color:var(--cor-texto-suave);">` +
    `Cenário: <strong style="color:var(--cor-dourado-claro)">${h.titulo}</strong></span>`;

  document.getElementById('dialogo-nav').style.display = 'flex';
  document.getElementById('fase-desafio').style.display = 'none';
  document.getElementById('fase-final').style.display   = 'none';

  atualizarDots();
}

function atualizarDots() {
  HISTORIAS.forEach((_, i) => {
    const dot = document.getElementById(`hdot-${i}`);
    dot.className = 'historia-dot';
    if (i < idxHistoria)       dot.classList.add('feita');
    else if (i === idxHistoria) dot.classList.add('ativa');
  });
}

// ── Iniciar desafio ───────────────────────────────────────────
document.getElementById('btn-iniciar-desafio').addEventListener('click', () => {
  iniciarDesafio(HISTORIAS[idxHistoria]);
});

function iniciarDesafio(historia) {
  currentSlots = historia.ordemValida.map((kw, i) => ({ index: i, label: kw, classe: kw.toLowerCase() }));
  slotConteudo = new Array(historia.ordemValida.length).fill(null);

  renderSlots();
  renderBlocos(historia);
  limparFeedback();

  document.getElementById('narrativa-label').textContent = `Resolvendo: ${historia.titulo}`;
  document.getElementById('dialogo-texto').innerHTML =
    `<em style="font-size:0.9rem; color:var(--cor-texto-suave);">${historia.userStory}</em>`;
  document.getElementById('dialogo-nav').style.display = 'none';

  document.getElementById('fase-desafio').style.display = 'flex';
  iniciarTimer(historia.tempo);
}

// ── Timer ─────────────────────────────────────────────────────
function iniciarTimer(total) {
  pararTimer();
  tempoRestante = total;
  atualizarTimerUI(total, total);

  timerId = setInterval(() => {
    tempoRestante--;
    atualizarTimerUI(tempoRestante, total);
    if (tempoRestante <= 0) {
      pararTimer();
      onTimeout();
    }
  }, 1000);
}

function pararTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; }
}

function atualizarTimerUI(restante, total) {
  const pct  = (restante / total) * 100;
  const fill = document.getElementById('timer-fill');
  const num  = document.getElementById('timer-numero');

  fill.style.width = `${pct}%`;
  fill.className   = 'timer-fill' + (pct <= 25 ? ' perigo' : pct <= 50 ? ' aviso' : '');
  num.textContent  = restante;
  num.className    = 'timer-numero' + (pct <= 25 ? ' perigo' : '');
}

function onTimeout() {
  Estado.dano(20);
  Estado.atualizarHpUI();

  mostrarGabarito(HISTORIAS[idxHistoria]);

  const fb = document.getElementById('feedback');
  fb.className   = 'feedback-msg visivel erro';
  fb.textContent = '⏱ Tempo esgotado! −20 HP. Veja a ordem correta abaixo.';

  document.getElementById('btn-validar').disabled = true;

  if (Estado.estaMorto()) {
    navegarPara('gameover.html', 1600);
    return;
  }

  setTimeout(() => avancarHistoria(), 2200);
}

function mostrarGabarito(historia) {
  const corretos = GherkinParser.getSequenciaCorreta(historia);
  corretos.forEach((bloco, i) => {
    const slotEl = document.getElementById(`slot-${i}`);
    if (!slotEl) return;
    slotEl.classList.add('gabarito');
    slotEl.querySelectorAll('.bloco-gherkin, .slot-placeholder').forEach(el => el.remove());
    const el = document.createElement('div');
    el.className = `bloco-gherkin keyword-${bloco.keyword.toLowerCase()}`;
    el.innerHTML = `<span class="keyword-tag">${bloco.keyword}</span> ${bloco.texto}`;
    slotEl.appendChild(el);
  });
}

// ── Renderização dos slots ────────────────────────────────────
function renderSlots() {
  const zona = document.getElementById('zona-slots');
  zona.innerHTML = '';

  currentSlots.forEach(slot => {
    const div = document.createElement('div');
    div.className    = `drop-slot kw-${slot.classe}`;
    div.id           = `slot-${slot.index}`;
    div.dataset.idx  = slot.index;

    const lbl = document.createElement('span');
    lbl.className   = 'slot-label';
    lbl.textContent = slot.label;
    div.appendChild(lbl);

    const ph = document.createElement('span');
    ph.className   = 'slot-placeholder';
    ph.textContent = PLACEHOLDER[slot.label];
    div.appendChild(ph);

    configurarDropSlot(div, slot.index);
    zona.appendChild(div);
  });
}

function configurarDropSlot(slotEl, idx) {
  slotEl.addEventListener('dragover',  e => { e.preventDefault(); slotEl.classList.add('drag-over'); });
  slotEl.addEventListener('dragleave', () => slotEl.classList.remove('drag-over'));
  slotEl.addEventListener('drop', e => {
    e.preventDefault();
    slotEl.classList.remove('drag-over');
    if (draggingId === null) return;

    const historia = HISTORIAS[idxHistoria];
    const bloco = historia.blocos.find(b => b.id === draggingId);
    if (!bloco) return;

    if (draggingFromSlot !== null) {
      slotConteudo[draggingFromSlot] = null;
      atualizarSlotUI(draggingFromSlot);
    }

    slotConteudo[idx] = bloco;
    atualizarSlotUI(idx);
    renderBlocos(historia);
    draggingId = draggingFromSlot = null;
  });
}

function atualizarSlotUI(idx) {
  const slot   = currentSlots[idx];
  const slotEl = document.getElementById(`slot-${idx}`);
  slotEl.innerHTML = '';

  const lbl = document.createElement('span');
  lbl.className   = 'slot-label';
  lbl.textContent = slot.label;
  slotEl.appendChild(lbl);

  if (slotConteudo[idx]) {
    slotEl.appendChild(criarBlocoEl(slotConteudo[idx], idx));
  } else {
    const ph = document.createElement('span');
    ph.className   = 'slot-placeholder';
    ph.textContent = PLACEHOLDER[slot.label];
    slotEl.appendChild(ph);
  }
}

// ── Renderização dos blocos disponíveis ───────────────────────
function renderBlocos(historia) {
  const zona = document.getElementById('zona-blocos');
  zona.innerHTML = '';
  const ocupados = slotConteudo.filter(Boolean).map(b => b.id);

  GherkinParser.getBlocosEmbaralhados(historia).forEach(bloco => {
    if (!ocupados.includes(bloco.id)) {
      zona.appendChild(criarBlocoEl(bloco, null));
    }
  });
}

function criarBlocoEl(bloco, origemIdx) {
  const el = document.createElement('div');
  el.className  = `bloco-gherkin keyword-${bloco.keyword.toLowerCase()}`;
  el.draggable  = true;
  el.dataset.id = bloco.id;
  el.innerHTML  = `<span class="keyword-tag">${bloco.keyword}</span> ${bloco.texto}`;

  el.addEventListener('dragstart', e => {
    draggingId       = bloco.id;
    draggingFromSlot = origemIdx;
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => el.style.opacity = '0.4', 0);
  });
  el.addEventListener('dragend', () => el.style.opacity = '1');
  return el;
}

// ── Zona de blocos: drop para devolver ────────────────────────
const zonaBlocos = document.getElementById('zona-blocos');
zonaBlocos.addEventListener('dragover',  e => { e.preventDefault(); zonaBlocos.classList.add('drag-over'); });
zonaBlocos.addEventListener('dragleave', () => zonaBlocos.classList.remove('drag-over'));
zonaBlocos.addEventListener('drop', e => {
  e.preventDefault();
  zonaBlocos.classList.remove('drag-over');
  if (draggingFromSlot !== null) {
    slotConteudo[draggingFromSlot] = null;
    atualizarSlotUI(draggingFromSlot);
    renderBlocos(HISTORIAS[idxHistoria]);
  }
  draggingId = draggingFromSlot = null;
});

// ── Validar ───────────────────────────────────────────────────
document.getElementById('btn-validar').addEventListener('click', () => {
  const historia  = HISTORIAS[idxHistoria];
  const sequencia = currentSlots.flatMap((slot, i) =>
    slotConteudo[i] ? [{ keyword: slot.label, id: slotConteudo[i].id }] : []);

  const resultado = GherkinParser.validarSequencia(sequencia, historia);
  const fb = document.getElementById('feedback');

  if (resultado.valido) {
    pararTimer();
    fb.className   = 'feedback-msg visivel sucesso';
    fb.textContent = '✅ Correto! Cenário Gherkin perfeito!';
    document.getElementById('btn-validar').disabled = true;
    document.getElementById('btn-limpar').disabled  = true;
    setTimeout(() => avancarHistoria(), 1500);
  } else {
    Estado.dano(20);
    Estado.atualizarHpUI();
    fb.className   = 'feedback-msg visivel erro';
    fb.textContent = '❌ ' + resultado.erros.join(' | ');

    if (resultado.posicaoErrada !== null) {
      const slotEl  = document.getElementById(`slot-${resultado.posicaoErrada}`);
      const blocoEl = slotEl?.querySelector('.bloco-gherkin');
      if (blocoEl) {
        blocoEl.classList.add('errado');
        setTimeout(() => blocoEl.classList.remove('errado'), 600);
      }
    }

    if (Estado.estaMorto()) {
      pararTimer();
      navegarPara('gameover.html', 420);
    }
  }
});

// ── Limpar ────────────────────────────────────────────────────
document.getElementById('btn-limpar').addEventListener('click', () => {
  slotConteudo.fill(null);
  currentSlots.forEach((_, i) => atualizarSlotUI(i));
  renderBlocos(HISTORIAS[idxHistoria]);
  limparFeedback();
});

function limparFeedback() {
  const fb = document.getElementById('feedback');
  fb.className   = 'feedback-msg';
  fb.textContent = '';
}

// ── Avançar para próxima história ou finalizar ────────────────
function avancarHistoria() {
  limparFeedback();
  document.getElementById('btn-validar').disabled = false;
  document.getElementById('btn-limpar').disabled  = false;
  idxHistoria++;

  if (idxHistoria >= HISTORIAS.length) {
    atualizarDots();
    mostrarFinal();
  } else {
    carregarHistoria(idxHistoria);
  }
}

function mostrarFinal() {
  document.getElementById('narrativa-label').textContent = 'Todas as histórias concluídas!';
  document.getElementById('dialogo-texto').innerHTML =
    '🏆 Extraordinário, jovem! Você reordenou todos os cenários e derrotou o Corruptor de Requisitos. O grimório Gherkin está restaurado — e você provou dominar a língua dos feitiços de aceitação!';
  document.getElementById('dialogo-nav').style.display = 'none';
  document.getElementById('fase-desafio').style.display = 'none';
  document.getElementById('fase-final').style.display   = 'flex';
}

// ── Botão final ───────────────────────────────────────────────
document.getElementById('btn-avancar').addEventListener('click', () => {
  Estado.avancarNo();
  Estado.cura(30);
  navegarPara('mapa.html');
});

// ── Init ──────────────────────────────────────────────────────
carregarHistoria(0);
