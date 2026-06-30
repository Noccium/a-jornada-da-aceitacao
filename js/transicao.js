/**
 * transicao.js — Efeito íris: escurece das bordas para o centro (saída)
 * e abre do centro para as bordas (entrada).
 * A Jornada da Aceitação
 */

(function criarOverlay() {
  const overlay = document.createElement('div');
  overlay.className = 'iris-overlay';
  overlay.id = 'iris-overlay';
  // Começa totalmente fechado (preto) — sem animação ainda
  overlay.style.cssText = '--iris-r: -30%;';
  document.body.appendChild(overlay);

  // Só abre depois que todos os recursos (imagens, CSS) estiverem prontos
  window.addEventListener('load', () => {
    overlay.style.cssText = 'animation: iris-abrir 1.1s ease forwards;';
  });
})();

function navegarPara(url, preDelay) {
  if (preDelay) {
    setTimeout(() => _fazerTransicao(url), preDelay);
  } else {
    _fazerTransicao(url);
  }
}

function _fazerTransicao(url) {
  const overlay = document.getElementById('iris-overlay');
  overlay.style.cssText = 'animation: iris-fechar 0.7s ease forwards;';
  setTimeout(() => { window.location.href = url; }, 740);
}
