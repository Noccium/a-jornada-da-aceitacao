/**
 * estado.js — Gerenciamento de estado global via localStorage
 * A Jornada da Aceitação
 */

const Estado = (() => {
  const KEYS = {
    HP: 'taq_hp',
    NO_ATUAL: 'taq_noAtual',
    EXPOSICAO_ATUAL: 'taq_exposicaoAtual',
  };

  const HP_INICIAL = 100;
  const NO_INICIAL = 1;

  function getHp() {
    const val = localStorage.getItem(KEYS.HP);
    return val !== null ? parseInt(val, 10) : HP_INICIAL;
  }

  function getNoAtual() {
    const val = localStorage.getItem(KEYS.NO_ATUAL);
    return val !== null ? parseInt(val, 10) : NO_INICIAL;
  }

  function getExposicaoAtual() {
    const val = localStorage.getItem(KEYS.EXPOSICAO_ATUAL);
    return val !== null ? JSON.parse(val) : null;
  }

  function setHp(valor) {
    const novoHp = Math.max(0, Math.min(100, valor));
    localStorage.setItem(KEYS.HP, novoHp);
    return novoHp;
  }

  function setNoAtual(no) {
    localStorage.setItem(KEYS.NO_ATUAL, no);
  }

  function setExposicaoAtual(dados) {
    localStorage.setItem(KEYS.EXPOSICAO_ATUAL, JSON.stringify(dados));
  }

  function _pulsarVinheta() {
    let el = document.getElementById('dano-vinheta');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dano-vinheta';
      document.body.appendChild(el);
    }
    el.classList.remove('ativo');
    void el.offsetWidth;
    el.classList.add('ativo');
  }

  function dano(quantidade) {
    const novoHp = setHp(getHp() - quantidade);
    if (document.body) _pulsarVinheta();
    else document.addEventListener('DOMContentLoaded', _pulsarVinheta);
    return novoHp;
  }

  function cura(quantidade) {
    return setHp(getHp() + quantidade);
  }

  function estaMorto() {
    return getHp() <= 0;
  }

  function avancarNo() {
    const proximo = getNoAtual() + 1;
    setNoAtual(proximo);
    return proximo;
  }

  function reset() {
    localStorage.removeItem(KEYS.HP);
    localStorage.removeItem(KEYS.NO_ATUAL);
    localStorage.removeItem(KEYS.EXPOSICAO_ATUAL);
  }

  function init() {
    if (localStorage.getItem(KEYS.HP) === null) {
      localStorage.setItem(KEYS.HP, HP_INICIAL);
    }
    if (localStorage.getItem(KEYS.NO_ATUAL) === null) {
      localStorage.setItem(KEYS.NO_ATUAL, NO_INICIAL);
    }
  }

  // Atualiza os elementos de HP na página atual (IDs padrão: hp-texto, hp-barra)
  function atualizarHpUI() {
    const hp     = getHp();
    const textoEl = document.getElementById('hp-texto');
    const barraEl = document.getElementById('hp-barra');
    if (!textoEl || !barraEl) return;
    textoEl.textContent  = `${hp} / 100`;
    barraEl.style.width  = `${hp}%`;
    barraEl.className    = 'hp-barra-fill';
    if (hp <= 30)      barraEl.classList.add('baixo');
    else if (hp <= 60) barraEl.classList.add('medio');
  }

  const EXPOSICOES = {
    1: {
      titulo: 'O Chamado do Mestre',
      personagem: 'Mestre Aldric',
      avatar: '🧙',
      background: '../images/dialogo_acampamento.png',
      retrato: '../images/aldric.png',
      falas: [
        'Saudações, jovem aventureiro! Eu sou Aldric, Guardião dos Testes Arcanos. Antes de cruzar este caminho, você precisa compreender por que estamos aqui. Nenhum sistema entra no mundo sem antes ser <em>aceito</em>. E aceitar não é o mesmo que funcionar — é fazer o que o povo realmente precisa.',

        'Existem muitos tipos de teste neste reino. Os testes de unidade examinam cada feitiço isolado. Os de integração, se os feitiços funcionam juntos. Os de sistema, se o grimório segue as regras técnicas. Mas o <strong>UAT — Teste de Aceitação pelo Usuário</strong> — é diferente. Ele pergunta diretamente ao povo: <em>isso resolve o vosso problema?</em>',

        'Deixe-me contar uma história sombria, jovem. Em 1992, Londres implantou um novo sistema computadorizado para despachar ambulâncias. No primeiro dia, ele falhou. Nas semanas seguintes, estima-se que até 46 vidas foram perdidas. O código funcionava. Os testes técnicos foram aprovados. Mas ninguém o testou como seria usado de verdade, sob pressão, no mundo real. <strong>É por isso que o UAT existe.</strong>',

        'O UAT repousa sobre quatro pilares sagrados. <strong>Gestão de Risco</strong>: identificar falhas antes do lançamento, quando ainda custam pouco. <strong>Confiança</strong>: garantir que os benefícios prometidos serão entregues. <strong>Avaliação</strong>: medir se o sistema atende às expectativas reais dos usuários. <strong>Prontidão</strong>: certificar que o sistema — e seus operadores — estão prontos para o mundo real.',

        'Antes de testar, precisamos saber o que estamos testando. Os <strong>Critérios de Aceitação</strong> são condições mensuráveis, definidas <em>antes</em> do desenvolvimento, que respondem à pergunta: como saberemos que está pronto? Exemplo: <em>"Nenhum defeito crítico em aberto na data de entrega."</em> Sem critérios claros, a batalha nunca tem um vencedor definido.',

        'O UAT não é uma missão solitária, jovem. O <strong>patrocinador</strong> define o objetivo de negócio e aprova a entrega. Os <strong>gerentes de negócio</strong> garantem que os benefícios projetados sejam alcançados. Os <strong>usuários finais</strong> executam os testes com os próprios olhos e mãos. E os <strong>desenvolvedores</strong> corrigem o que for encontrado. Cada um tem seu papel nesta guilda.',

        'O UAT segue cinco etapas formais — não é uma revisão improvisada! <strong>Planejamento</strong>: definimos objetivos e critérios. <strong>Análise e design</strong>: criamos os casos de teste. <strong>Implementação</strong>: executamos. <strong>Avaliação</strong>: medimos os resultados frente aos critérios. <strong>Encerramento</strong>: documentamos e decidimos. Pular uma etapa é avançar numa batalha sem mapa.',

        'Todo teste nasce de um <strong>requisito</strong>. Os requisitos descrevem o que o sistema deve realizar e classificam-se em quatro tipos: <strong>Funcionais</strong> — o que executa; <strong>Informacionais</strong> — quais dados usa; <strong>Comportamentais</strong> — como age; <strong>Ambientais</strong> — em que contexto opera. Requisitos vagos geram testes vagos. E testes vagos não protegem ninguém.',

        'Um <strong>caso de teste</strong> é um feitiço preciso: tem uma pré-condição (estado inicial do sistema), entradas (os dados utilizados), o resultado esperado e a pós-condição (o estado após a execução). O <strong>script de teste</strong> é o roteiro passo a passo que o testador segue. Quando o resultado real diverge do esperado... um defeito foi encontrado. E defeitos encontrados antes do lançamento custam muito menos do que depois.',

        'Jovem, antes de avançar, é essencial dominar três termos que a norma <strong>ISO/IEC/IEEE 24765:2017</strong> define com precisão: <strong>erro</strong>, <strong>defeito</strong> e <strong>falha</strong>. Um <strong>erro</strong> é uma ação humana que produz um resultado incorreto — é a causa raiz: um desenvolvedor que interpreta mal um requisito comete um erro. Esse erro gera um <strong>defeito</strong> (também chamado de <em>bug</em> ou <em>falha latente</em>): uma imperfeição no código ou documento que pode provocar uma falha quando executado. A <strong>falha</strong> é o comportamento observável incorreto do sistema em execução — o que o usuário final percebe. A cadeia é direta: <em>Erro → Defeito → Falha</em>. O teste não elimina erros humanos; ele revela defeitos antes que se tornem falhas em produção.',

        'Muitos confundem testes com depuração — são práticas complementares, mas distintas. O <strong>teste</strong> é o processo de <em>encontrar</em> defeitos: executar o software com entradas definidas e comparar o resultado real com o esperado. A <strong>depuração</strong> (debug) é o que acontece <em>depois</em>: localizar a causa do defeito no código e corrigi-la. O testador pergunta "o sistema faz o que deveria?". O desenvolvedor depurando pergunta "por que ele não faz?". O testador revela o sintoma; o desenvolvedor rastreia a causa. Os dois papéis são essenciais, mas não intercambiáveis.',

        'Dois feitiços fundamentais guiam todo processo de qualidade: <strong>Verificação</strong> e <strong>Validação</strong>. A Verificação responde: <em>"Estamos construindo o produto corretamente?"</em> — avalia se o sistema está conforme as especificações definidas. A Validação responde: <em>"Estamos construindo o produto certo?"</em> — confirma se o sistema satisfaz as necessidades reais do usuário. Barry Boehm resumiu com precisão: verificação é conformidade com a especificação; validação é utilidade para quem usa. O <strong>UAT é o instrumento máximo de validação</strong> — por isso é o último portão antes da entrega.',

        'O <strong>teste funcional</strong> avalia se o sistema executa corretamente as funções descritas em seus requisitos — sem analisar como o código interno as implementa. Por isso também é chamado de teste de <em>caixa-preta</em>: o testador conhece as entradas e os resultados esperados, mas não enxerga o interior do sistema. A pergunta central é: <em>"Dado que envio estas entradas, o sistema produz as saídas corretas?"</em> Cada requisito funcional deve ter ao menos um caso de teste correspondente. No UAT, praticamente todos os testes são funcionais — os usuários finais avaliam comportamento observável, não código.',

        'E assim, jovem, fecha-se o ciclo completo: <strong>Requisito → Critério de Aceitação → Caso de Teste → Execução → Resultado → Decisão de Entrega.</strong> Cada etapa alimenta a próxima. Suprimir qualquer uma compromete a validade de todo o processo. O UAT não é o fim do desenvolvimento — é a passagem controlada para o mundo real. Agora você está pronto. A batalha aguarda!',
      ],
      fontes: [
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 1.',
        'ISTQB. Foundation Level Syllabus v4.0. ISTQB, 2023. p. 11–13.',
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. p. 8–9.',
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 2, p. 17–24.',
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 3, p. 35–42.',
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 4, p. 47–55.',
        'ISTQB. Foundation Level Syllabus v4.0. ISTQB, 2023. p. 58–62.',
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 5, p. 63–72.',
        'ISTQB. Foundation Level Syllabus v4.0. ISTQB, 2023. p. 47–52.',
        'ISO/IEC/IEEE 24765:2017. Systems and software engineering — Vocabulary. IEEE, 2017.',
        'MYERS, G. J.; SANDLER, C.; BADGETT, T. The Art of Software Testing. 3. ed. Wiley, 2011. p. 6–8.',
        'PRESSMAN, R. S. Engenharia de Software: uma abordagem profissional. 8. ed. McGraw-Hill, 2016. p. 454.',
        'MYERS, G. J.; SANDLER, C.; BADGETT, T. The Art of Software Testing. 3. ed. Wiley, 2011. p. 8–11.',
        'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 6, p. 75–82.',
      ],
      batalha: 'batalha-n1.html',
    },
    2: {
      titulo: 'A Língua dos Feitiços',
      personagem: 'Mestre Aldric',
      avatar: '🧙',
      retrato: '../images/aldric.png',
      background: '../images/dialogo_montanha.png',
      falas: [
        'Bem-vindo à Montanha dos Cenários, jovem! Você provou que domina os fundamentos do UAT. Agora chegou a hora de aprender a língua que dá vida a esses testes — uma língua que humanos e máquinas compreendem ao mesmo tempo. Seu nome é <strong>Gherkin</strong>.',

        '<strong>Gherkin</strong> nasceu do movimento <strong>BDD — Behavior-Driven Development</strong>, ou Desenvolvimento Orientado por Comportamento. A ideia central é simples: antes de escrever uma linha de código, descreva o comportamento esperado do sistema em linguagem natural. Assim, analistas, testadores e desenvolvedores falam a mesma língua — sem ambiguidade.',

        'Todo documento Gherkin começa com a palavra-chave <strong>Feature</strong> (Funcionalidade). Ela nomeia e descreve em alto nível o que está sendo especificado. Exemplo:<br><br><code>Feature: Login de usuário</code><br><code>&nbsp;&nbsp;Como usuário cadastrado</code><br><code>&nbsp;&nbsp;Quero fazer login</code><br><code>&nbsp;&nbsp;Para acessar minha conta</code><br><br>Perceba: a descrição da Feature é uma <em>User Story</em> — exatamente o que você já conhece!',

        'Dentro de uma Feature vivem os <strong>Scenarios</strong> (Cenários). Cada Scenario descreve uma situação específica de uso — um caminho que o usuário pode percorrer. Uma Feature pode ter vários Scenarios: o caminho feliz, os casos de erro, as exceções. Juntos, eles formam a cobertura do comportamento esperado.',

        'O primeiro feitiço de um Scenario é o <strong>Given</strong> — o contexto. Ele estabelece o estado inicial do mundo antes de qualquer ação acontecer. Pense nele como a pré-condição do teste. Exemplo: <em>Given que o usuário está autenticado no sistema</em>. O Given não é uma ação — é uma declaração de como as coisas estão.',

        'O segundo feitiço é o <strong>When</strong> — a ação. Ele descreve o evento que o usuário (ou o sistema) executa. É o gatilho do cenário. Exemplo: <em>When o usuário clica no botão "Finalizar Pedido"</em>. Um bom When deve descrever uma única ação clara e direta — sem efeitos colaterais escondidos.',

        'O terceiro feitiço é o <strong>Then</strong> — o resultado esperado. Ele define o que deve ser observável após a ação. É aqui que a asserção do teste mora. Exemplo: <em>Then o pedido deve aparecer como "Confirmado" na tela</em>. O Then sempre valida algo mensurável — nunca descreve uma nova ação.',

        'E quando um único Given, When ou Then não é suficiente? Usamos o <strong>And</strong> e o <strong>But</strong>. Eles continuam o passo anterior, tornando o cenário mais expressivo sem repetir a palavra-chave. Exemplo:<br><br><code>Given que estou na página de checkout</code><br><code>And que tenho itens no carrinho</code><br><code>When confirmo o pagamento</code><br><code>Then o pedido é criado</code><br><code>And um e-mail de confirmação é enviado</code>',

        'Imagine que vários Scenarios da mesma Feature compartilham o mesmo contexto inicial — autenticar o usuário, abrir o sistema, preparar dados. Reescrever isso em cada Scenario é ruído. Para isso existe o <strong>Background</strong>: um bloco de passos Given executado automaticamente antes de cada Scenario da Feature. Ele elimina repetição sem esconder intenção.',

        'Às vezes precisamos testar o mesmo comportamento com dados diferentes — usuários distintos, valores variados, entradas inválidas. Escrever um Scenario para cada combinação seria exaustivo. O <strong>Scenario Outline</strong> (ou Scenario Template) resolve isso: define o cenário uma vez com <em>placeholders</em> entre <code>&lt; &gt;</code>, e uma tabela <strong>Examples</strong> fornece os dados. O framework executa um Scenario completo para cada linha da tabela.',

        'Gherkin não é apenas documentação — é <strong>documentação executável</strong>. Ferramentas como <strong>Cucumber</strong> (Java/JS), <strong>Behave</strong> (Python) e <strong>SpecFlow</strong> (.NET) leem os arquivos <code>.feature</code> e mapeiam cada passo a uma função de código chamada <em>step definition</em>. O Given, When e Then viram código de automação real. O mesmo arquivo que o analista lê é o que o computador executa.',

        'Uma última runa poderosa: as <strong>Tags</strong>. Com <code>@</code> você rotula Features ou Scenarios — <code>@smoke</code>, <code>@regressao</code>, <code>@login</code>. Isso permite executar subconjuntos selecionados da suíte, como rodar apenas os testes críticos antes de um deploy. Tags são o índice do seu grimório de testes.',

        'Agora você conhece a gramática completa do Gherkin. Cada palavra tem um propósito sagrado — usá-las fora de lugar quebra o feitiço e— <em>*o chão treme, um rugido ecoa pelas rochas*</em> — espere... Sinto uma presença sombria! O Corruptor de Requisitos está aqui! Ele lançou uma <strong>chuva de runas caóticas</strong> sobre os nossos cenários — os passos estão misturados, a ordem destruída! Sozinho não consigo recompor todos os feitiços a tempo. Preciso de você! Leia cada história de usuário que invocarei e reordene os blocos Gherkin antes que o tempo se esgote. Vamos, jovem — defenda o grimório!',
      ],
      fontes: [
        'SMART, J. F. BDD in Action. Manning, 2014. p. 3–7.',
        'NORTH, D. Introducing BDD. Better Software Magazine, 2006.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 12–16.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 17–19.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 20–22.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 22–23.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 23–25.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 25–27.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 57–62.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 63–70.',
        'SMART, J. F. BDD in Action. Manning, 2014. p. 68–75.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 77–80.',
        'WYNNE, M.; HELLESOY, A. The Cucumber Book. 2. ed. Pragmatic Bookshelf, 2017. p. 77–80.',
      ],
      batalha: 'treino-gherkin.html',
    },
    3: {
      titulo: 'O Artefato Selenium',
      personagem: 'Mestre Aldric',
      avatar: '🧙',
      retrato: '../images/aldric.png',
      background: '../images/dialogo_castelo.png',
      falas: [
        'Saudações pela última vez nesta jornada, jovem! Você chegou ao Castelo Selenium — o ápice da automação de testes. Aqui reside o artefato mais poderoso que um testador pode empunhar: o <strong>Selenium WebDriver</strong>. Mas como todo artefato lendário, ele exige compreensão antes de obediência.',

        'O <strong>Selenium</strong> nasceu em 2004 nas mãos de Jason Huggins, como um script interno da ThoughtWorks. Seu propósito era simples e revolucionário: simular um usuário real interagindo com um navegador — sem intervenção humana. Hoje, é o framework de automação de browsers mais utilizado no mundo, mantido pela <strong>Software Freedom Conservancy</strong> como projeto open source.',

        'O ecossistema Selenium possui três componentes principais. O <strong>Selenium IDE</strong> é uma extensão de navegador que grava e reproduz interações — ideal para protótipos rápidos. O <strong>Selenium WebDriver</strong> é a API de programação que controla o browser diretamente, usada em automação real. E o <strong>Selenium Grid</strong> permite executar testes em paralelo em múltiplas máquinas e navegadores simultaneamente.',

        'O <strong>WebDriver</strong> funciona como uma ponte entre o seu código e o navegador. Quando você instancia um driver — <code>WebDriver driver = new ChromeDriver();</code> — o Selenium inicia um processo auxiliar chamado <em>driver server</em> (ChromeDriver, GeckoDriver, EdgeDriver). Esse processo recebe seus comandos via HTTP e os traduz em ações nativas do browser. É literalmente um fantasma que habita o navegador.',

        'O primeiro passo de qualquer teste é navegar até a página: <code>driver.get("https://exemplo.com");</code>. A partir daí, você localiza elementos usando <strong>localizadores</strong>. Os mais simples são <code>By.id("meuId")</code> — que busca pelo atributo <em>id</em> único — e <code>By.name("campo")</code> — que busca pelo atributo <em>name</em>. Sempre prefira <em>id</em> quando disponível: é o localizador mais rápido e estável.',

        'Quando <em>id</em> e <em>name</em> não estão disponíveis, usamos localizadores estruturais. <code>By.className("minha-classe")</code> busca pela classe CSS. <code>By.tagName("button")</code> localiza todos os elementos de uma tag. <code>By.linkText("Clique aqui")</code> encontra links pelo texto exato. E <code>By.partialLinkText("Clique")</code> aceita correspondência parcial — útil para textos dinâmicos.',

        'Os localizadores mais poderosos — e mais delicados — são o <strong>XPath</strong> e o <strong>CSS Selector</strong>. <code>By.xpath("//input[@type=\'submit\']")</code> percorre a árvore DOM com expressões flexíveis. <code>By.cssSelector("form > button.btn-primario")</code> usa a sintaxe CSS para selecionar elementos. CSS Selectors são geralmente mais rápidos; XPath é mais expressivo para hierarquias complexas.',

        'Com o elemento em mãos, o que podemos fazer? <strong>Interações essenciais:</strong><br><br><code>.click()</code> — simula um clique do mouse.<br><code>.sendKeys("texto")</code> — digita caracteres no campo.<br><code>.clear()</code> — limpa o conteúdo de um campo de texto.<br><code>.getText()</code> — retorna o texto visível do elemento.<br><code>.getAttribute("valor")</code> — lê um atributo HTML específico.<br><code>.isDisplayed()</code> — verifica se o elemento está visível.',

        'Um erro clássico do iniciante: chamar <code>findElement()</code> em um elemento que ainda não apareceu na página. O Selenium é síncrono por padrão — se o elemento não existe no instante da busca, a exceção <strong>NoSuchElementException</strong> é lançada imediatamente. A solução é o <strong>Implicit Wait</strong>: <code>driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));</code>. Com isso, o WebDriver aguarda até 10 segundos antes de desistir.',

        'O Implicit Wait é global e simples, mas tem limitações — ele se aplica a toda busca, mesmo quando não é necessário. Para esperas precisas e condicionais, use o <strong>Explicit Wait</strong>:<br><br><code>WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));</code><br><code>wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("resultado")));</code><br><br>O <em>ExpectedConditions</em> oferece dezenas de condições prontas: elemento clicável, texto presente, URL alterada, alerta visível.',

        'Além do <code>driver.get()</code>, o Selenium oferece um objeto de navegação completo. <code>driver.navigate().to("url")</code> funciona igual ao <em>get</em>, mas <code>driver.navigate().back()</code> e <code>.forward()</code> simulam os botões do browser. <code>driver.navigate().refresh()</code> recarrega a página. Para capturar evidências, <code>((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE)</code> salva um print da tela — essencial em relatórios de UAT.',

        'Testes bem escritos não repetem código de localização espalhado por todos os arquivos. O padrão <strong>Page Object Model (POM)</strong> resolve isso: cada página da aplicação vira uma classe, com seus elementos como atributos e suas ações como métodos. Um <code>LoginPage</code> tem <em>campoUsuario</em>, <em>campoSenha</em>, <em>botaoEntrar</em> — e um método <code>login(user, pass)</code>. Os testes chamam o método, nunca os localizadores diretamente. Manutenção fica trivial.',

        'O Selenium não executa asserções sozinho — ele precisa de um <strong>framework de testes</strong>. Em Java, os mais usados são <strong>JUnit</strong> e <strong>TestNG</strong>. Em Python, o <strong>pytest</strong>. Em JavaScript, o <strong>Mocha</strong> ou <strong>Jest</strong>. Esses frameworks organizam os testes em suítes, definem <em>@BeforeEach</em> e <em>@AfterEach</em> para setup e teardown, e integram com ferramentas de CI/CD como Jenkins e GitHub Actions para execução automática a cada commit.',

        'Ao encerrar um teste, há dois comandos distintos. <code>driver.close()</code> fecha apenas a aba atual, mantendo o processo do driver ativo. <code>driver.quit()</code> fecha o browser completamente e encerra o processo driver. Sempre use <strong>driver.quit()</strong> no teardown — deixar processos orphan consome memória e pode interferir em execuções futuras. Em frameworks modernos, isso vai dentro de um bloco <em>@AfterEach</em> ou em um <em>finally</em>.',

        'E assim, jovem, você conhece o Artefato Selenium em sua plenitude: da arquitetura WebDriver aos localizadores, das interações aos waits, do Page Object Model à integração com frameworks. — <em>*um trovão ecoa nas torres do castelo, as runas de código brilham nas paredes*</em> — O Corruptor lançou seus últimos feitiços sobre o mini-browser! Sequências corretas de comandos estão embaralhadas. Apenas quem domina o Selenium pode reordená-las e selar a vitória. Vá, jovem — a última batalha é sua!',
      ],
      fontes: [
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 1–4.',
        'SELENIUM HQ. The History of Selenium. selenium.dev. Acesso em: 2025.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 4–8.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 9–15.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 35–44.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 45–55.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 56–72.',
        'SELENIUM. Interacting with web elements. selenium.dev/documentation. Acesso em: 2025.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 95–104.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 105–115.',
        'SELENIUM. Browser navigation. selenium.dev/documentation. Acesso em: 2025.',
        'SELENIUM. Page Object Models. selenium.dev/documentation. Acesso em: 2025.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 145–155.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 18–20.',
        'GUNDECHA, U. Selenium Testing Tools Cookbook. 2. ed. Packt, 2015. p. 18–20.',
      ],
      batalha: 'treino-selenium.html',
    },
  };

  function getExposicaoDo(no) {
    return EXPOSICOES[no] || null;
  }

  return {
    getHp,
    getNoAtual,
    getExposicaoAtual,
    setHp,
    setNoAtual,
    setExposicaoAtual,
    dano,
    cura,
    estaMorto,
    avancarNo,
    reset,
    init,
    getExposicaoDo,
    atualizarHpUI,
  };
})();
