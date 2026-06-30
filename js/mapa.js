Estado.init();
AudioManager.tocar('Before_the_Long_Road');

const noAtual = Estado.getNoAtual();

Estado.atualizarHpUI();
const INFO = {
  1: { titulo: 'Acampamento da Definição', sub: 'Clique para entrar', tipo: 'ativo'    },
  2: { titulo: 'Cenários Gherkin',          sub: 'Clique para entrar', tipo: 'ativo'    },
  3: { titulo: 'Castelo Selenium',           sub: 'Clique para entrar', tipo: 'ativo'    },
};

for (let n = 1; n <= 3; n++) {
  const el = document.getElementById(`hotspot-${n}`);
  if (n < noAtual) {
    el.setAttribute('class', 'hotspot concluido');
    INFO[n].sub  = 'Já concluído';
    INFO[n].tipo = 'concluido';
  } else if (n === noAtual) {
    el.setAttribute('class', 'hotspot ativo');
  } else {
    el.setAttribute('class', 'hotspot bloqueado');
    INFO[n].sub  = 'Bloqueado — conclua o anterior';
    INFO[n].tipo = 'bloqueado';
  }
}

const tooltip = document.getElementById('mapa-tooltip');

document.querySelectorAll('.hotspot:not(.bloqueado)').forEach(el => {
  const n = parseInt(el.dataset.no, 10);

  el.addEventListener('mouseenter', () => {
    const info = INFO[n];
    tooltip.className = `mapa-tooltip ${info.tipo}-tip`;
    tooltip.innerHTML = `<strong>${info.titulo}</strong>${info.sub}`;
    tooltip.style.display = 'block';
  });

  el.addEventListener('mousemove', e => {
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top  = `${e.clientY}px`;
  });

  el.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
  });

  el.addEventListener('click', () => {
    if (n !== noAtual) return;
    const exposicao = Estado.getExposicaoDo(n);
    Estado.setExposicaoAtual(exposicao);
    navegarPara('exposicao.html');
  });
});
