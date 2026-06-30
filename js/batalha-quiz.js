function iniciarQuiz(perguntas) {
  Estado.init();

  let indice     = 0;
  let respondida = false;

  document.getElementById('progresso-total').textContent = perguntas.length;

  const dotsContainer = document.getElementById('dots-progresso');
  perguntas.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'progresso-dot';
    d.id        = `dot-${i}`;
    dotsContainer.appendChild(d);
  });

  function atualizarDots(idx) {
    for (let i = 0; i < perguntas.length; i++) {
      const dot = document.getElementById(`dot-${i}`);
      dot.className = 'progresso-dot';
      if (i < idx)        dot.classList.add('feito');
      else if (i === idx) dot.classList.add('atual');
    }
  }

  function renderPergunta(idx) {
    respondida = false;
    const p = perguntas[idx];

    document.getElementById('progresso-atual').textContent = idx + 1;
    document.getElementById('pergunta-texto').textContent  = p.texto;

    atualizarDots(idx);

    const container = document.getElementById('opcoes-container');
    container.innerHTML = '';
    p.opcoes.forEach((opcao, i) => {
      const btn       = document.createElement('button');
      btn.className   = 'opcao-btn';
      btn.textContent = `${'ABCD'[i]})  ${opcao}`;
      btn.dataset.idx = i;
      btn.addEventListener('click', () => responder(i));
      container.appendChild(btn);
    });

    const fb = document.getElementById('feedback');
    fb.className  = 'feedback-msg';
    fb.textContent = '';
    document.getElementById('btn-avancar').style.display = 'none';

    const card = document.getElementById('card-quiz');
    card.classList.remove('fade-in');
    void card.offsetWidth;
    card.classList.add('fade-in');
  }

  function responder(idxOpcao) {
    if (respondida) return;
    respondida = true;

    const p     = perguntas[indice];
    const botoes = document.querySelectorAll('.opcao-btn');
    botoes.forEach(b => b.disabled = true);

    const acertou = idxOpcao === p.correta;
    botoes[idxOpcao].classList.add(acertou ? 'correta' : 'errada');

    if (!acertou) {
      botoes[p.correta].classList.add('correta');
      Estado.dano(20);
      Estado.atualizarHpUI();
      if (Estado.estaMorto()) {
        navegarPara('gameover.html', 420);
        return;
      }
    }

    const fb    = document.getElementById('feedback');
    fb.className = `feedback-msg visivel ${acertou ? 'sucesso' : 'erro'}`;
    fb.textContent = (acertou ? '✅ Correto! ' : '❌ Errado! ') + p.explicacao;

    let fonteEl = document.getElementById('fonte-quiz');
    if (!fonteEl) {
      fonteEl = document.createElement('p');
      fonteEl.id = 'fonte-quiz';
      fonteEl.style.cssText = 'font-size:0.62rem;color:rgba(200,160,64,0.45);text-align:right;margin:0.2rem 0 0;font-style:italic;';
      fb.insertAdjacentElement('afterend', fonteEl);
    }
    fonteEl.textContent = p.fonte ? 'Fonte: ' + p.fonte : '';

    document.getElementById('btn-avancar').style.display = 'inline-flex';
  }

  document.getElementById('btn-avancar').addEventListener('click', () => {
    indice++;
    if (indice >= perguntas.length) {
      Estado.avancarNo();
      Estado.cura(30);
      navegarPara('mapa.html');
    } else {
      renderPergunta(indice);
    }
  });

  Estado.atualizarHpUI();
  renderPergunta(0);
}
