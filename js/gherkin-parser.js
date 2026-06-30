/**
 * gherkin-parser.js — Três histórias de usuário com cenários Gherkin progressivos
 * A Jornada da Aceitação
 */

const GherkinParser = (() => {

  const HISTORIAS = [
    {
      id: 1,
      titulo: 'Login com credenciais válidas',
      userStory: 'Como usuário cadastrado, quero fazer login com minhas credenciais, para que eu possa acessar minha conta.',
      tempo: 60,
      ordemValida: ['Given', 'When', 'Then'],
      blocos: [
        { id: 'h1-given', keyword: 'Given', texto: 'que estou na página de login',                      posicaoCorreta: 0 },
        { id: 'h1-when',  keyword: 'When',  texto: 'insiro credenciais válidas e clico em Entrar',      posicaoCorreta: 1 },
        { id: 'h1-then',  keyword: 'Then',  texto: 'sou redirecionado ao painel principal',             posicaoCorreta: 2 },
        { id: 'h1-d1',    keyword: 'Then',  texto: 'o banco de dados é reiniciado',                     posicaoCorreta: -1, distrator: true },
        { id: 'h1-d2',    keyword: 'When',  texto: 'o servidor está offline',                           posicaoCorreta: -1, distrator: true },
      ],
    },
    {
      id: 2,
      titulo: 'Redefinição de senha',
      userStory: 'Como usuário que esqueceu a senha, quero poder redefinir minha senha pelo e-mail, para que eu possa voltar a acessar minha conta.',
      tempo: 50,
      ordemValida: ['Given', 'And', 'When', 'And', 'Then'],
      blocos: [
        { id: 'h2-given', keyword: 'Given', texto: 'que estou na página de login',                                    posicaoCorreta: 0 },
        { id: 'h2-and1',  keyword: 'And',   texto: 'que não tenho acesso à minha senha atual',                        posicaoCorreta: 1 },
        { id: 'h2-when',  keyword: 'When',  texto: 'aciono a opção "Esqueci minha senha"',                            posicaoCorreta: 2 },
        { id: 'h2-and2',  keyword: 'And',   texto: 'informo meu e-mail cadastrado',                                   posicaoCorreta: 3 },
        { id: 'h2-then',  keyword: 'Then',  texto: 'devo receber um e-mail com o link de redefinição de senha',       posicaoCorreta: 4 },
        { id: 'h2-d1',    keyword: 'Then',  texto: 'aciono o botão de envio',                                         posicaoCorreta: -1, distrator: true },
        { id: 'h2-d2',    keyword: 'Given', texto: 'que o sistema está em operação',                                  posicaoCorreta: -1, distrator: true },
        { id: 'h2-d3',    keyword: 'When',  texto: 'a senha é redefinida automaticamente pelo sistema',               posicaoCorreta: -1, distrator: true },
      ],
    },
    {
      id: 3,
      titulo: 'Finalizar compra no checkout',
      userStory: 'Como cliente logado, quero finalizar uma compra pelo checkout, para que eu possa receber meus produtos no endereço cadastrado.',
      tempo: 40,
      ordemValida: ['Given', 'And', 'When', 'And', 'And', 'Then'],
      blocos: [
        { id: 'h3-given', keyword: 'Given', texto: 'que tenho produtos no carrinho de compras',              posicaoCorreta: 0 },
        { id: 'h3-and1',  keyword: 'And',   texto: 'que estou autenticado no sistema',                      posicaoCorreta: 1 },
        { id: 'h3-when',  keyword: 'When',  texto: 'acesso a página de checkout',                           posicaoCorreta: 2 },
        { id: 'h3-and2',  keyword: 'And',   texto: 'confirmo o endereço de entrega',                        posicaoCorreta: 3 },
        { id: 'h3-and3',  keyword: 'And',   texto: 'seleciono o método de pagamento',                       posicaoCorreta: 4 },
        { id: 'h3-then',  keyword: 'Then',  texto: 'devo ver o resumo do pedido antes de finalizar',        posicaoCorreta: 5 },
        { id: 'h3-d1',    keyword: 'Given', texto: 'que o estoque está vazio',                              posicaoCorreta: -1, distrator: true },
        { id: 'h3-d2',    keyword: 'When',  texto: 'o sistema cancela o pedido automaticamente',            posicaoCorreta: -1, distrator: true },
        { id: 'h3-d3',    keyword: 'Then',  texto: 'o pagamento é recusado pelo banco',                     posicaoCorreta: -1, distrator: true },
      ],
    },
  ];

  /**
   * Valida a sequência montada contra a história atual.
   * @param {Array<{keyword: string, id: string}>} sequencia
   * @param {Object} historia — item de HISTORIAS
   */
  function validarSequencia(sequencia, historia) {
    const erros = [];
    let posicaoErrada = null;
    const numCorretos = historia.blocos.filter(b => !b.distrator).length;

    if (sequencia.length !== numCorretos) {
      erros.push(`Cenário incompleto: esperado ${numCorretos} blocos, recebido ${sequencia.length}.`);
      return { valido: false, erros, posicaoErrada: null };
    }

    for (let i = 0; i < sequencia.length; i++) {
      const bloco = historia.blocos.find(b => b.id === sequencia[i].id);
      if (bloco?.distrator) {
        erros.push(`"${bloco.keyword}: ${bloco.texto}" não pertence a este cenário!`);
        posicaoErrada = i;
        return { valido: false, erros, posicaoErrada };
      }
    }

    for (let i = 0; i < sequencia.length; i++) {
      if (sequencia[i].keyword !== historia.ordemValida[i]) {
        erros.push(`Posição ${i + 1}: esperado "${historia.ordemValida[i]}", encontrado "${sequencia[i].keyword}".`);
        if (posicaoErrada === null) posicaoErrada = i;
      }
    }

    if (erros.length === 0) {
      for (let i = 0; i < sequencia.length; i++) {
        const bloco = historia.blocos.find(b => b.id === sequencia[i].id);
        if (bloco && bloco.posicaoCorreta !== i) {
          erros.push(`"${bloco.keyword}: ${bloco.texto}" está na posição errada.`);
          if (posicaoErrada === null) posicaoErrada = i;
        }
      }
    }

    return { valido: erros.length === 0, erros, posicaoErrada };
  }

  function getBlocosEmbaralhados(historia) {
    const todos = [...historia.blocos];
    for (let i = todos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [todos[i], todos[j]] = [todos[j], todos[i]];
    }
    return todos;
  }

  function getSequenciaCorreta(historia) {
    return historia.blocos
      .filter(b => !b.distrator)
      .sort((a, b) => a.posicaoCorreta - b.posicaoCorreta);
  }

  return { HISTORIAS, validarSequencia, getBlocosEmbaralhados, getSequenciaCorreta };
})();
