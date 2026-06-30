/**
 * selenium-sim.js — Simulador de Selenium WebDriver para o Nó 3
 * Interpreta comandos do jogador e manipula o mini-browser DOM.
 * A Jornada da Aceitação
 */

const SeleniumSim = (() => {
  let miniDoc = null;
  const historico = [];

  const estado = {
    elementoAtual: null,
    loginRealizado: false,
  };

  const ETAPAS = [
    { id: 'find-username', descricao: 'Localizar campo de usuário', concluida: false },
    { id: 'send-username', descricao: 'Digitar o nome de usuário',  concluida: false },
    { id: 'find-password', descricao: 'Localizar campo de senha',   concluida: false },
    { id: 'send-password', descricao: 'Digitar a senha',            concluida: false },
    { id: 'find-btn',      descricao: 'Localizar botão de login',   concluida: false },
    { id: 'click-btn',     descricao: 'Clicar no botão de login',   concluida: false },
  ];

  function init(doc) {
    miniDoc = doc;
    historico.length = 0;
    estado.elementoAtual  = null;
    estado.loginRealizado = false;
    ETAPAS.forEach(e => (e.concluida = false));
  }

  /**
   * Processa um comando digitado pelo jogador.
   * @param {string} linha - ex: driver.findElement(By.id("username"))
   * @returns {{ sucesso: boolean, mensagem: string, dano: boolean, concluido: boolean }}
   */
  function executar(linha) {
    const cmd = linha.trim();
    if (!cmd) return { sucesso: false, mensagem: '⚠️ Comando vazio.', dano: false, concluido: false };

    // ── driver.findElement(By.id("...")) ──────────────────────────
    const matchFindById = cmd.match(
      /driver\.findElement\s*\(\s*By\.id\s*\(\s*["']([^"']+)["']\s*\)\s*\)/
    );
    if (matchFindById) return _findById(matchFindById[1]);

    // ── driver.findElement(By.name("...")) ────────────────────────
    const matchFindByName = cmd.match(
      /driver\.findElement\s*\(\s*By\.name\s*\(\s*["']([^"']+)["']\s*\)\s*\)/
    );
    if (matchFindByName) return _findByName(matchFindByName[1]);

    // ── .sendKeys("...") ──────────────────────────────────────────
    const matchSendKeys = cmd.match(/\.sendKeys\s*\(\s*["']([^"']*)["']\s*\)/);
    if (matchSendKeys) return _sendKeys(matchSendKeys[1]);

    // ── .click() ──────────────────────────────────────────────────
    if (/\.click\s*\(\s*\)/.test(cmd)) return _click();

    return _erro(`Comando não reconhecido: "${cmd}"`);
  }

  // ── Implementações internas ──────────────────────────────────────

  function _findById(id) {
    if (!miniDoc) return _erro('Mini-browser não inicializado.');
    const el = miniDoc.getElementById(id);
    if (!el) return _excecao(`NoSuchElementException: Nenhum elemento encontrado com id="${id}"`);

    estado.elementoAtual = el;
    _marcarEtapa(id === 'username' ? 'find-username'
               : id === 'password' ? 'find-password'
               : id === 'btn-login' ? 'find-btn' : null);
    _destacar(el);
    const msg = `✅ Elemento encontrado: <${el.tagName.toLowerCase()} id="${id}">`;
    _log(msg);
    return { sucesso: true, mensagem: msg, dano: false, concluido: _verificarConclusao() };
  }

  function _findByName(name) {
    if (!miniDoc) return _erro('Mini-browser não inicializado.');
    const el = miniDoc.querySelector(`[name="${name}"]`);
    if (!el) return _excecao(`NoSuchElementException: Nenhum elemento encontrado com name="${name}"`);

    estado.elementoAtual = el;
    _destacar(el);
    const msg = `✅ Elemento encontrado: <${el.tagName.toLowerCase()} name="${name}">`;
    _log(msg);
    return { sucesso: true, mensagem: msg, dano: false, concluido: _verificarConclusao() };
  }

  function _sendKeys(texto) {
    if (!estado.elementoAtual) {
      return _erro('Nenhum elemento selecionado. Use driver.findElement() primeiro.');
    }
    const el = estado.elementoAtual;
    if (el.tagName.toLowerCase() !== 'input' && el.tagName.toLowerCase() !== 'textarea') {
      return _excecao(`ElementNotInteractableException: O elemento <${el.tagName.toLowerCase()}> não aceita texto.`);
    }

    el.value = texto;
    el.style.borderColor = '#00c853';
    const id = el.id || el.name || '?';
    if (id === 'username') _marcarEtapa('send-username');
    if (id === 'password') _marcarEtapa('send-password');

    const msg = `⌨️ sendKeys("${texto}") → campo "${id}" preenchido.`;
    _log(msg);
    return { sucesso: true, mensagem: msg, dano: false, concluido: _verificarConclusao() };
  }

  function _click() {
    if (!estado.elementoAtual) {
      return _erro('Nenhum elemento selecionado. Use driver.findElement() primeiro.');
    }
    const el = estado.elementoAtual;

    if (el.id === 'btn-login' || el.type === 'submit') {
      const usernameVal = miniDoc?.getElementById('username')?.value || '';
      const passwordVal = miniDoc?.getElementById('password')?.value || '';

      if (usernameVal && passwordVal) {
        _marcarEtapa('click-btn');
        _simularLoginSucesso(usernameVal);
        const msg = `🖱️ click() → Login realizado com sucesso para "${usernameVal}"!`;
        _log(msg);
        estado.loginRealizado = true;
        return { sucesso: true, mensagem: msg, dano: false, concluido: true };
      }
      const msg = '🖱️ click() → Formulário incompleto. Preencha usuário e senha primeiro.';
      _log(msg);
      return { sucesso: false, mensagem: msg, dano: false, concluido: false };
    }

    el.click();
    const msg = '🖱️ click() → Elemento clicado.';
    _log(msg);
    return { sucesso: true, mensagem: msg, dano: false, concluido: _verificarConclusao() };
  }

  function _excecao(mensagem) {
    _log(`❌ ${mensagem}`);
    return { sucesso: false, mensagem: `❌ ${mensagem}`, dano: true, concluido: false };
  }

  function _erro(mensagem) {
    _log(`⚠️ ${mensagem}`);
    return { sucesso: false, mensagem: `⚠️ ${mensagem}`, dano: false, concluido: false };
  }

  function _log(msg) { historico.push(msg); }

  function _destacar(el) {
    miniDoc?.querySelectorAll('.selenium-highlight').forEach(e => e.classList.remove('selenium-highlight'));
    el.classList.add('selenium-highlight');
    el.style.outline = '3px solid #ffd700';
  }

  function _marcarEtapa(id) {
    if (!id) return;
    const etapa = ETAPAS.find(e => e.id === id);
    if (etapa) etapa.concluida = true;
  }

  function _verificarConclusao() {
    return estado.loginRealizado;
  }

  function _simularLoginSucesso(username) {
    if (!miniDoc) return;
    miniDoc.body.innerHTML = `
      <div style="
        display:flex; flex-direction:column; align-items:center;
        justify-content:center; height:100%; padding:2rem;
        font-family: Georgia, serif; color: #1a1a2e;
        background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
      ">
        <div style="font-size:3rem;">✅</div>
        <h2 style="margin:1rem 0 0.5rem; color:#2e7d32;">Login Realizado!</h2>
        <p>Bem-vindo ao painel, <strong>${_sanitize(username)}</strong>!</p>
        <p style="font-size:0.85rem; color:#555; margin-top:1rem;">Redirected to: /dashboard</p>
      </div>
    `;
  }

  function _sanitize(str) {
    return str.replace(/[<>&"']/g, c =>
      ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c])
    );
  }

  return {
    init,
    executar,
    getHistorico: () => [...historico],
    getEtapas:    () => ETAPAS.map(e => ({ ...e })),
  };
})();
