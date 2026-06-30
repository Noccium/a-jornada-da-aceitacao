Estado.init();
const _MUSICAS_NO = { 1: 'Before_the_Long_Road', 2: 'The_Ridge_Agreement', 3: 'Footsteps_on_Cold_Slate' };
AudioManager.tocar(_MUSICAS_NO[Estado.getNoAtual()] || 'Before_the_Long_Road');

const exposicao = Estado.getExposicaoAtual();
if (!exposicao) { window.location.href = 'mapa.html'; }

const falas  = exposicao.falas;
const fontes = exposicao.fontes || [];
let indiceFala = 0;

if (exposicao.background) {
  document.body.style.backgroundImage = `url('${exposicao.background}')`;
}

Estado.atualizarHpUI();

document.getElementById('titulo-no').textContent = exposicao.titulo;
document.getElementById('subtitulo-no').textContent =
  `Nó ${Estado.getNoAtual()} — Narrativa`;
document.getElementById('nome-personagem').textContent = exposicao.personagem;

const avatarEl = document.getElementById('avatar-personagem');
if (exposicao.retrato) {
  avatarEl.innerHTML = `<img src="${exposicao.retrato}" alt="${exposicao.personagem}" />`;
} else {
  avatarEl.textContent = exposicao.avatar;
}

const indicador = document.getElementById('indicador-falas');
falas.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'fala-dot';
  dot.id = `dot-${i}`;
  indicador.appendChild(dot);
});

function renderFala(idx) {
  const textoEl = document.getElementById('texto-fala');
  textoEl.classList.add('saindo');

  setTimeout(() => {
    textoEl.innerHTML = falas[idx];
    textoEl.scrollTop = 0;
    textoEl.classList.remove('saindo');

    const fonteEl = document.getElementById('fonte-fala');
    if (fonteEl) fonteEl.textContent = fontes[idx] ? 'Fonte: ' + fontes[idx] : '';

    document.querySelectorAll('.fala-dot').forEach((dot, i) => {
      dot.className = 'fala-dot';
      if (i < idx)       dot.classList.add('vista');
      else if (i === idx) dot.classList.add('atual');
    });

    document.getElementById('btn-anterior').disabled = idx === 0;

    const btnProximo = document.getElementById('btn-proximo');
    const isUltima   = idx === falas.length - 1;
    btnProximo.textContent = isUltima ? '⚔️  Iniciar Batalha!' : 'Próximo →';
  }, 200);
}

renderFala(0);

document.getElementById('btn-proximo').addEventListener('click', () => {
  if (indiceFala < falas.length - 1) {
    indiceFala++;
    renderFala(indiceFala);
  } else {
    navegarPara(exposicao.batalha);
  }
});

document.getElementById('btn-anterior').addEventListener('click', () => {
  if (indiceFala > 0) {
    indiceFala--;
    renderFala(indiceFala);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') document.getElementById('btn-proximo').click();
  if (e.key === 'ArrowLeft') document.getElementById('btn-anterior').click();
});
