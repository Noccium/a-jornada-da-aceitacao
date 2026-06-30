const no = Estado.getNoAtual();
const conselhos = {
  1: 'Testes de aceitação verificam se o sistema atende às expectativas do <em>usuário</em>, não apenas ao código. BDD usa linguagem natural para alinhar toda a equipe.',
  2: 'Lembre-se: <strong>Given</strong> é o contexto, <strong>When</strong> é a ação e <strong>Then</strong> é o resultado. A ordem importa!',
  3: 'Use <code>By.id("nome")</code> com o ID exato do elemento. Veja os IDs disponíveis na referência rápida: <code>username</code>, <code>password</code>, <code>btn-login</code>.',
};

document.getElementById('conselho-texto').innerHTML =
  conselhos[no] || conselhos[1];

document.getElementById('btn-mapa').addEventListener('click', () => {
  Estado.cura(50);
  navegarPara('mapa.html');
});

document.getElementById('btn-inicio').addEventListener('click', () => {
  Estado.reset();
  navegarPara('../index.html');
});
