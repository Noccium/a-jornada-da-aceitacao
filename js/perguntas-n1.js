/* ================================================================
   perguntas-n1.js — Banco de questões do Nó 1: Conceitos de UAT
   A Jornada da Aceitação
   ================================================================ */

const PERGUNTAS_N1 = [
  {
    texto: 'O que diferencia o UAT de um teste de sistema?',
    opcoes: [
      'O UAT verifica se o código compila sem erros e passa nos testes unitários.',
      'O UAT avalia se o sistema atende às necessidades reais do usuário final, não apenas às especificações técnicas.',
      'O UAT analisa exclusivamente a performance do sistema sob alta carga.',
      'O UAT verifica a comunicação entre os módulos internos do software.',
    ],
    correta: 1,
    explicacao: 'O teste de sistema verifica conformidade com especificações técnicas. O UAT vai além: avalia se o sistema resolve o problema real do usuário — o único nível com essa perspectiva.',
    fonte: 'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. p. 5–8.',
  },
  {
    texto: 'Em 1992, o sistema de despacho de ambulâncias de Londres falhou horas após ser implantado. Qual foi a causa identificada?',
    opcoes: [
      'O sistema foi desenvolvido com tecnologia obsoleta e incompatível.',
      'Faltaram recursos financeiros para concluir o projeto adequadamente.',
      'O sistema não foi testado sob condições reais de uso — apenas tecnicamente.',
      'Os desenvolvedores não tinham experiência com sistemas de emergência.',
    ],
    correta: 2,
    explicacao: 'O código funcionava e os testes técnicos foram aprovados. Porém ninguém testou o sistema como seria usado de verdade, sob pressão, no mundo real. É exatamente para isso que o UAT existe.',
    fonte: 'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. p. 8–9.',
  },
  {
    texto: 'O que são critérios de aceitação e quando devem ser definidos?',
    opcoes: [
      'Relatórios de bugs gerados após os testes; definidos ao final do desenvolvimento.',
      'Condições mensuráveis que o sistema deve satisfazer; definidos ANTES do desenvolvimento.',
      'Métricas de performance registradas durante a fase de testes.',
      'Documentação técnica do código; definidos pelo time de desenvolvimento após a entrega.',
    ],
    correta: 1,
    explicacao: 'Critérios de aceitação são condições definidas antes do desenvolvimento. Eles respondem: como saberemos que está pronto? Sem critérios claros, a decisão de entrega sempre será subjetiva.',
    fonte: 'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 3, p. 35–37.',
  },
  {
    texto: 'Quem deve executar os testes no UAT e por quê?',
    opcoes: [
      'Os desenvolvedores, pois conhecem o código em detalhe.',
      'A equipe de QA, pois são especialistas em encontrar defeitos.',
      'Os usuários finais, pois avaliam o sistema pela perspectiva real de uso.',
      'O gerente de projeto, pois tem visão geral do sistema.',
    ],
    correta: 2,
    explicacao: 'Os usuários finais testam com os próprios olhos e mãos, avaliando se o sistema resolve seus problemas reais — algo que desenvolvedores e QA não podem replicar com fidelidade.',
    fonte: 'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 4, p. 47–50.',
  },
  {
    texto: 'O que é um caso de teste e quais são seus elementos constitutivos?',
    opcoes: [
      'Um script de código que executa automaticamente; contém funções e variáveis.',
      'Uma especificação com pré-condição, entradas, resultado esperado e pós-condição.',
      'Um relatório de defeitos com descrição do problema e prioridade.',
      'Um documento de requisitos com funcionalidades a implementar.',
    ],
    correta: 1,
    explicacao: 'Um caso de teste especifica: pré-condição (estado inicial do sistema), entradas (dados utilizados), resultado esperado e pós-condição (estado após a execução).',
    fonte: 'ISTQB. Foundation Level Syllabus v4.0. ISTQB, 2023. p. 47–50.',
  },
  {
    texto: 'O que ocorre quando o resultado real de um teste diverge do resultado esperado?',
    opcoes: [
      'O teste é considerado inválido e deve ser refeito com outros dados.',
      'O sistema é automaticamente reprovado e o projeto é cancelado.',
      'Um defeito foi identificado.',
      'O caso de teste deve ser reescrito para corresponder ao resultado obtido.',
    ],
    correta: 2,
    explicacao: 'A divergência entre resultado esperado e resultado real caracteriza a identificação de um defeito — um dos propósitos centrais do processo de teste.',
    fonte: 'ISTQB. Foundation Level Syllabus v4.0. ISTQB, 2023. p. 52–53.',
  },
  {
    texto: 'Qual é o papel do patrocinador (sponsor) no processo de UAT?',
    opcoes: [
      'Executar os casos de teste e registrar os resultados obtidos.',
      'Corrigir os defeitos identificados durante os testes.',
      'Criar os scripts de teste e treinar a equipe de testadores.',
      'Definir o objetivo de negócio e aprovar a entrega do sistema.',
    ],
    correta: 3,
    explicacao: 'O patrocinador define o que o sistema deve alcançar do ponto de vista do negócio e é quem autoriza a entrega para produção após os critérios serem atendidos.',
    fonte: 'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 4, p. 48–50.',
  },
  {
    texto: 'Qual é a sequência correta do ciclo completo de aceitação?',
    opcoes: [
      'Caso de Teste → Requisito → Critério de Aceitação → Execução → Resultado → Decisão.',
      'Requisito → Critério de Aceitação → Caso de Teste → Execução → Resultado → Decisão de Entrega.',
      'Execução → Requisito → Critério de Aceitação → Caso de Teste → Resultado → Decisão.',
      'Critério de Aceitação → Requisito → Caso de Teste → Resultado → Execução → Decisão.',
    ],
    correta: 1,
    explicacao: 'Cada etapa alimenta a próxima e depende da anterior. Suprimir qualquer elemento compromete a integridade do processo. O UAT é a passagem controlada para o mundo real.',
    fonte: 'HAMBLING, B.; VAN GOETHEM, P. User Acceptance Testing. BCS, 2013. cap. 6, p. 75–80.',
  },
  {
    texto: 'O que é um script de teste?',
    opcoes: [
      'Um programa que automatiza e executa todos os testes de aceitação.',
      'O roteiro detalhado, passo a passo, que o testador segue para executar um caso de teste.',
      'Uma lista de requisitos funcionais aprovados pelo cliente.',
      'Um documento de aceite formal assinado pelo patrocinador.',
    ],
    correta: 1,
    explicacao: 'O script de teste é o roteiro que guia o testador na execução do caso de teste, registrando o resultado real obtido em cada passo para comparação com o esperado.',
    fonte: 'ISTQB. Foundation Level Syllabus v4.0. ISTQB, 2023. p. 50–51.',
  },
  {
    texto: 'Segundo a ISO/IEC/IEEE 24765:2017, qual é a sequência correta que relaciona erro, defeito e falha?',
    opcoes: [
      'Falha → Defeito → Erro: a falha observável gera um defeito, que origina o erro humano.',
      'Defeito → Erro → Falha: o defeito no código provoca erros humanos que resultam em falhas.',
      'Erro → Defeito → Falha: a ação humana incorreta gera um defeito no artefato, que pode causar uma falha observável.',
      'Erro → Falha → Defeito: o erro causa a falha antes de gerar o defeito no sistema.',
    ],
    correta: 2,
    explicacao: 'Erro é a ação humana equivocada (causa raiz); defeito é sua manifestação no código ou artefato; falha é o comportamento incorreto observado em execução. Testar revela defeitos antes que se tornem falhas.',
    fonte: 'ISO/IEC/IEEE 24765:2017. Systems and software engineering — Vocabulary. IEEE, 2017.',
  },
  {
    texto: 'Qual é a principal diferença entre teste de software e depuração (debug)?',
    opcoes: [
      'Teste e debug são sinônimos — ambos localizam e corrigem defeitos no código.',
      'Teste identifica a existência de defeitos; debug localiza a causa e corrige o defeito encontrado.',
      'Debug é executado pelos usuários finais; teste é realizado exclusivamente pelos desenvolvedores.',
      'Teste é uma atividade manual; debug é sempre automatizado.',
    ],
    correta: 1,
    explicacao: 'Teste revela que algo está errado (o sintoma). Debug investiga o código para descobrir por que está errado e aplica a correção. São atividades distintas, geralmente realizadas por papéis diferentes.',
    fonte: 'MYERS, G. J.; SANDLER, C.; BADGETT, T. The Art of Software Testing. 3. ed. Wiley, 2011. p. 6–8.',
  },
  {
    texto: 'Qual é a distinção entre Verificação e Validação no contexto de testes de software?',
    opcoes: [
      'Verificação testa o sistema em produção; Validação testa em ambiente de desenvolvimento.',
      'Verificação confirma que o produto funciona; Validação confirma que o produto é seguro.',
      'Verificação avalia conformidade com a especificação ("construímos certo?"); Validação avalia utilidade para o usuário ("construímos o produto certo?").',
      'Verificação é realizada por ferramentas automatizadas; Validação é sempre manual.',
    ],
    correta: 2,
    explicacao: 'Verificar é checar se seguimos a especificação; validar é checar se a especificação capturou o que o usuário realmente precisa. O UAT é a principal atividade de validação.',
    fonte: 'PRESSMAN, R. S. Engenharia de Software: uma abordagem profissional. 8. ed. McGraw-Hill, 2016. p. 454.',
  },
  {
    texto: 'Por que o teste funcional também é chamado de teste de "caixa-preta"?',
    opcoes: [
      'Porque é executado à noite, sem iluminação adequada no ambiente de testes.',
      'Porque o testador não tem acesso ao código-fonte, avaliando apenas entradas e saídas do sistema.',
      'Porque utiliza ferramentas de automação com interface gráfica de fundo escuro.',
      'Porque é aplicado exclusivamente em sistemas embarcados com hardware físico.',
    ],
    correta: 1,
    explicacao: 'No teste de caixa-preta, o testador trata o sistema como uma "caixa" cujo interior é opaco — define entradas, observa saídas e verifica se correspondem ao esperado, sem analisar o código interno.',
    fonte: 'MYERS, G. J.; SANDLER, C.; BADGETT, T. The Art of Software Testing. 3. ed. Wiley, 2011. p. 8–11.',
  },
];
