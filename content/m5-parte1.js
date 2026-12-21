// Módulo 5 — n8n e Make · Aulas 1 a 4
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const M5_DOCS = {
  n8n: ["Documentação do n8n", "https://docs.n8n.io", "Documentação oficial"],
  n8nhost: ["n8n — hospedagem (self-hosted, Docker, configuração)", "https://docs.n8n.io/hosting/", "Documentação oficial"],
  n8ncourse: ["n8n — cursos oficiais (nível 1 e 2)", "https://docs.n8n.io/courses/", "Curso oficial gratuito"],
  n8ndata: ["n8n — estrutura de dados e itens", "https://docs.n8n.io/data/", "Documentação oficial"],
  n8ncode: ["n8n — expressões e node Code", "https://docs.n8n.io/code/", "Documentação oficial"],
  n8nflow: ["n8n — lógica de fluxo (IF, Switch, Merge, loops, erros)", "https://docs.n8n.io/flow-logic/", "Documentação oficial"],
  n8nerr: ["n8n — tratamento de erros", "https://docs.n8n.io/flow-logic/error-handling/", "Documentação oficial"],
  n8nwebhook: ["n8n — Webhook node", "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/", "Documentação oficial"],
  n8nhttp: ["n8n — HTTP Request node", "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/", "Documentação oficial"],
  n8ncred: ["n8n — Credenciais", "https://docs.n8n.io/credentials/", "Documentação oficial"],
  n8nenv: ["n8n — variáveis de ambiente", "https://docs.n8n.io/hosting/configuration/environment-variables/", "Documentação oficial"],
  n8nlicense: ["n8n — licença (Sustainable Use License)", "https://docs.n8n.io/sustainable-use-license/", "Documentação oficial"],
  n8ntemplates: ["n8n — biblioteca de templates de workflows", "https://n8n.io/workflows/", "Galeria oficial"],
  make: ["Central de Ajuda do Make", "https://help.make.com", "Documentação oficial"],
  makeacademy: ["Make Academy (cursos gratuitos)", "https://academy.make.com", "Curso oficial gratuito"],
  docker: ["Docker — primeiros passos", "https://docs.docker.com/get-started/", "Documentação oficial"],
  compose: ["Docker Compose — visão geral", "https://docs.docker.com/compose/", "Documentação oficial"],
  lgpd: ["LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", "Legislação"],
  anpd: ["ANPD — Autoridade Nacional de Proteção de Dados", "https://www.gov.br/anpd", "Órgão oficial"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m5-l1"] = {
 porque: "a diferença entre uma automação que \"roda\" e uma que o cliente pode confiar está no desenho, não na ferramenta. Arquitetar antes de construir — gatilhos, dados, decisões, falhas, monitoramento — evita a maior parte dos incidentes que você estudou no caso do Módulo 4.",
 prereq: "Módulo 4 (lógica, JSON, HTTP, webhooks).",
 objetivos: [
  "Descrever uma automação em camadas: gatilho, entrada, validação, transformação, ações, saída e falhas.",
  "Escolher entre processamento síncrono e assíncrono, tempo real e lote.",
  "Mapear pontos de falha e definir o comportamento em cada um.",
  "Documentar a automação (README + diagrama) antes de construir e escolher entre n8n, Make ou código."
 ],
 fundamentos: `
<h3>As camadas de uma automação</h3>
<table><tr><th>Camada</th><th>Pergunta</th><th>Exemplo (lead do site)</th></tr>
<tr><td>Gatilho</td><td>O que inicia?</td><td>Webhook do formulário</td></tr>
<tr><td>Entrada</td><td>Que dados chegam?</td><td>JSON com nome, telefone, UTMs</td></tr>
<tr><td>Validação</td><td>O dado é aceitável?</td><td>Telefone válido? Campos obrigatórios?</td></tr>
<tr><td>Transformação</td><td>Como padronizar?</td><td>Normalizar, pontuar, mapear para o CRM</td></tr>
<tr><td>Ações</td><td>O que fazer?</td><td>Criar/atualizar no CRM, avisar vendedor, enviar CAPI</td></tr>
<tr><td>Saída/registro</td><td>Como provar que foi feito?</td><td>Log com ID e status</td></tr>
<tr><td>Falhas</td><td>E se algo der errado?</td><td>Fila de reprocessamento, alerta, revisão humana</td></tr></table>

<h3>Síncrono x assíncrono</h3>
<ul>
<li><b>Síncrono</b>: quem chamou espera a resposta (ex.: formulário que mostra \"seu horário foi agendado\" só depois de checar a agenda). Precisa ser rápido.</li>
<li><b>Assíncrono</b>: responde \"recebido\" e processa depois (ex.: webhook de lead). Mais robusto: falhas não afetam quem enviou.</li>
</ul>
<p>Regra: responda rápido ao gatilho e processe o trabalho pesado depois (lição dos webhooks, Módulo 4).</p>

<h3>Tempo real x lote</h3>
<p>Lead para vendedor: tempo real (minutos importam). Relatório diário de gastos: lote agendado (às 7h, todos os clientes). Sincronização de 20.000 contatos: lote com paginação e controle de ritmo.</p>

<h3>Pontos de falha típicos</h3>
<ul>
<li>Dados inválidos ou inesperados (campo novo, formato diferente).</li>
<li>Serviço externo indisponível (5xx), limite de requisições (429), credencial expirada (401).</li>
<li>Duplicidade (reenvios, cliques duplos).</li>
<li>A própria plataforma de automação fora do ar (servidor, atualização).</li>
<li>Mudanças silenciosas: alguém renomeia um campo no CRM ou um formulário no site.</li>
</ul>

<h3>n8n, Make ou código?</h3>
<table><tr><th></th><th>n8n</th><th>Make</th><th>Código próprio</th></tr>
<tr><td>Hospedagem</td><td>Cloud ou self-hosted (Docker)</td><td>Só nuvem</td><td>Sua infraestrutura</td></tr>
<tr><td>Custo</td><td>Por execução (cloud) ou servidor (self-hosted)</td><td>Por créditos/operações</td><td>Desenvolvimento + servidor</td></tr>
<tr><td>Flexibilidade técnica</td><td>Alta (Code, HTTP, IA, sub-workflows)</td><td>Média-alta (visual, funções)</td><td>Total</td></tr>
<tr><td>Curva</td><td>Média</td><td>Baixa-média</td><td>Alta</td></tr>
<tr><td>Bom para</td><td>Agências técnicas, dados sensíveis (self-hosted), IA, volume</td><td>Equipes menos técnicas, integrações prontas</td><td>Produtos, altíssimo volume</td></tr></table>
<p>Atenção à <b>licença do n8n</b> (Sustainable Use License): uso interno e para automatizar processos é permitido; oferecer o n8n como serviço/plataforma a terceiros tem restrições. Agências devem ler os termos atuais e decidir entre cada cliente ter sua instância, usar o n8n Cloud ou contratar a licença adequada.</p>

<h3>Documentar antes de construir</h3>
<p>Todo workflow em produção deve ter um README: objetivo, gatilho, sistemas envolvidos, credenciais usadas (nomes, não valores), contrato de dados, regras de negócio, caminhos de falha, alertas, responsável e como reprocessar. Isso transforma \"a automação do fulano\" em ativo da agência.</p>`,
 funcionamento: `
<h3>Como plataformas de automação executam</h3>
<p>Um workflow é um grafo de nós. O gatilho cria uma <b>execução</b>; cada nó recebe dados do anterior, processa e passa adiante. A plataforma registra cada execução (sucesso, erro, dados de entrada/saída), o que permite depurar e reprocessar. No n8n, os dados trafegam como <b>itens</b> (aula 2); no Make, como <b>bundles</b> (aula 9).</p>
<h3>Acoplamento</h3>
<p>Workflows enormes que fazem tudo são frágeis: uma mudança quebra tudo. Separe em partes com contratos claros (receber → normalizar → distribuir → notificar), cada uma testável e reutilizável (aula 7). É o mesmo princípio das funções puras do Módulo 4.</p>
<h3>Observabilidade</h3>
<p>Uma automação sem monitoramento falha em silêncio. Desde o desenho, defina: o que registrar, que métrica acompanhar (leads processados/hora, falhas), quem é avisado e como (aula 11).</p>`,
 diagrama: {tipo:"fluxo", titulo:"Arquitetura de referência — captação de leads", nos:[["Gatilho","webhook / formulário"],["Validar","dados inválidos → revisão"],["Normalizar e deduplicar","contrato interno"],["Ações","CRM · vendedor · CAPI"],["Registro","log + status"],["Falhas","fila + alerta + reprocessar"]]},
 demo: {
  intro: "Especificação de uma automação de captação para a Clínica Sorriso antes de abrir o n8n.",
  ambiente: "Documento de arquitetura (simulado)",
  passos: [
   {tela:"README · Objetivo", campos:[["Objetivo","Lead do site no CRM e no WhatsApp do vendedor em até 2 minutos"],["Gatilho","Webhook (POST) do formulário"],["Volume esperado","~300 leads/mês, picos de 20/hora"]], narracao:"Objetivo mensurável e volume para dimensionar."},
   {tela:"README · Sistemas e credenciais", campos:[["CRM","API HubSpot — credencial 'hubspot-sorriso' (OAuth)"],["WhatsApp","Cloud API — credencial 'wa-sorriso' (token de sistema)"],["Meta CAPI","credencial 'capi-sorriso'",true]], narracao:"Credenciais listadas pelo nome, nunca pelo valor."},
   {tela:"README · Caminhos de falha", campos:[["Telefone inválido","Planilha 'Revisar' + aviso à recepção"],["CRM 429/5xx","3 tentativas com espera; depois fila + alerta"],["CRM 401","Alerta imediato ao responsável técnico"],["Duplicado","Atualiza contato existente, não notifica de novo"]], narracao:"Cada falha tem comportamento definido."},
   {tela:"README · Monitoramento", campos:[["Alerta","Slack/e-mail em erro e se 0 leads em 24 h"],["Responsável","automacao@agencia"],["Reprocessamento","Workflow 'reprocessar-fila' manual"]], narracao:"Pronto para construir (aulas 2–8)."}
  ],
  videos: [{t:"n8n — cursos oficiais (nível 1 e 2)", url:"https://docs.n8n.io/courses/", nota:"Curso oficial gratuito"},{t:"Make Academy", url:"https://academy.make.com", nota:"Curso oficial gratuito"}]
 },
 exemplos: [
  {t:"Exemplo 1 — O workflow monolítico", html:`<p>Um workflow de 64 nós fazia captação, distribuição, CAPI, relatório e follow-up. Uma alteração no relatório quebrou a captação por 6 horas. Dividido em 5 workflows com contratos claros, cada parte passou a ser testada e alterada isoladamente.</p>`},
  {t:"Exemplo 2 — Síncrono que travava o formulário", html:`<p>O site esperava o n8n criar o lead no CRM, enviar WhatsApp e CAPI antes de mostrar \"obrigado\" — 9 segundos. Muitos visitantes fechavam a página antes. Responder \"recebido\" em 300 ms e processar em seguida resolveu.</p>`},
  {t:"Exemplo 3 — Escolha de ferramenta", html:`<table><tr><th>Cenário</th><th>Escolha</th><th>Por quê</th></tr><tr><td>Agência técnica, 20 clientes, dados de saúde</td><td>n8n self-hosted por cliente ou Cloud, conforme licença</td><td>Controle de dados, custo por volume</td></tr><tr><td>Cliente com equipe de marketing não técnica que vai manter sozinha</td><td>Make</td><td>Curva menor, visual</td></tr><tr><td>Sincronização de 2 milhões de registros/dia</td><td>Código/ETL dedicado</td><td>Volume e custo</td></tr></table>`}
 ],
 guiada: {
  intro: "Especifique a automação que você vai construir ao longo deste módulo.",
  passos: [
   "Escolha um processo de captação fictício (pode ser a Clínica Sorriso) e escreva o objetivo mensurável.",
   "Preencha a tabela de camadas (gatilho → falhas) para ele.",
   "Liste os pontos de falha e o comportamento de cada um.",
   "Desenhe o diagrama (draw.io/Miro) com caminhos de sucesso, dados inválidos e falha técnica.",
   "Escreva o README completo (modelo do Demonstração).",
   "Decida n8n × Make × código e justifique (inclua a questão da licença do n8n)."
  ],
  check: [
   "Objetivo mensurável definido",
   "Tabela de camadas preenchida",
   "Pontos de falha com comportamento",
   "Diagrama com 3 tipos de caminho",
   "README completo",
   "Escolha de ferramenta justificada"
  ]
 },
 independente: {
  cenario: "Uma rede fictícia de 4 academias quer: (1) leads do site e do Instagram (formulário instantâneo) no CRM e no WhatsApp da unidade mais próxima em até 2 min; (2) aula experimental agendada gera lembrete 24 h e 2 h antes; (3) relatório diário às 7h com leads, agendamentos e comparecimentos por unidade; (4) aluno que não aparece há 15 dias recebe mensagem de reengajamento. Volume: 1.500 leads/mês. A equipe da rede não é técnica.",
  tarefa: "Desenhe a arquitetura: quantos workflows, gatilho de cada um (tempo real/agendado), entradas e saídas, contratos entre eles, pontos de falha e comportamento, monitoramento, LGPD (opt-out nas mensagens) e a escolha de ferramenta (n8n Cloud/self-hosted, Make) considerando quem vai manter. Entregue o diagrama e o README resumido de cada workflow.",
  criterios: [
   "Separação em workflows coesos com contratos",
   "Gatilhos adequados (webhook × agendamento × espera)",
   "Pontos de falha e reprocessamento definidos",
   "Monitoramento e responsáveis",
   "Escolha de ferramenta coerente com a equipe, volume e licença; opt-out/LGPD"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para criticar sua arquitetura.",
  prompt: "Atue como arquiteto de automações sênior. Critique esta arquitetura de automação (cole sua arquitetura, sem dados reais). Procure: pontos únicos de falha, workflows grandes demais, falta de idempotência, ausência de monitoramento, problemas de LGPD e riscos de limites de API. Para cada problema, proponha uma correção simples.",
  validar: [
   "As sugestões são proporcionais ao porte do cliente?",
   "A IA propôs ferramentas extras (filas, bancos) sem necessidade? Avalie custo × benefício.",
   "Registre o que aceitou e o que rejeitou, com o motivo."
  ],
  armadilha: "IAs tendem a superdimensionar arquiteturas (Kubernetes, microserviços) para problemas de pequenas empresas."
 },
 agencia: {
  intro: "Documente uma automação existente da agência.",
  tarefas: [
   "Escolha uma automação em produção.",
   "Escreva o README (objetivo, gatilho, sistemas, credenciais por nome, falhas, monitoramento).",
   "Liste lacunas (falhas sem tratamento, ausência de alertas)."
  ],
  entregavel: "README da automação + lista de melhorias."
 },
 erros: [
  ["Construir sem especificar", "Retrabalho e falhas não previstas. Desenhe e documente antes."],
  ["Workflows monolíticos", "Uma mudança quebra tudo. Divida com contratos."],
  ["Processar tudo antes de responder ao gatilho", "Timeouts e duplicidades. Responda rápido."],
  ["Sem caminho de falha", "Perda silenciosa de leads."],
  ["Ignorar a licença do n8n ao atender clientes", "Risco jurídico. Leia os termos atuais."]
 ],
 glossario: [
  ["Workflow / cenário","Sequência automatizada de passos (n8n: workflow; Make: cenário)."],
  ["Execução","Uma rodada do workflow iniciada pelo gatilho."],
  ["Síncrono / assíncrono","Quem chama espera o resultado / recebe confirmação e o processamento segue depois."],
  ["Processamento em lote","Executar muitos itens de uma vez, geralmente agendado."],
  ["Ponto de falha","Lugar onde a automação pode falhar."],
  ["README","Documento que explica objetivo, funcionamento e operação de uma automação."],
  ["Observabilidade","Capacidade de saber o que a automação está fazendo (logs, métricas, alertas)."],
  ["Sustainable Use License","Licença do n8n (fair-code) que define usos permitidos."]
 ],
 materiais: [M5_DOCS.n8n, M5_DOCS.n8ncourse, M5_DOCS.makeacademy, M5_DOCS.n8nlicense],
 quiz: [
  {n:1, q:"Por que responder rapidamente ao gatilho e processar depois?", o:["Para economizar créditos","Para evitar timeouts e reenvios e isolar falhas de quem enviou","Exigência da LGPD","Não há motivo"], c:1, e:"Processamento assíncrono é mais robusto."},
  {n:2, q:"Relatório diário às 7h para 20 clientes. Qual gatilho?", o:["Webhook","Agendamento (Schedule)","Manual","Formulário"], c:1, e:"Tarefas periódicas usam agendamento."},
  {n:2, q:"Qual a vantagem de dividir um workflow grande em vários menores?", o:["Ficar mais bonito","Testar, alterar e reutilizar partes isoladamente, reduzindo o impacto de mudanças","Gastar menos internet","Evitar credenciais"], c:1, e:"Baixo acoplamento e contratos claros."},
  {n:1, q:"O que um README de automação deve conter?", o:["Tokens e senhas","Objetivo, gatilho, sistemas, credenciais por nome, regras, falhas, alertas e responsável","Apenas prints","Somente o nome do cliente"], c:1, e:"Nunca os valores de credenciais."},
  {n:3, q:"Cliente não técnico vai manter a automação sozinho. Melhor escolha provável?", o:["Código próprio","Ferramenta visual de curva menor, como Make (ou n8n Cloud com documentação forte)","Kubernetes","Nenhuma"], c:1, e:"Quem mantém define a ferramenta."},
  {n:2, q:"Sobre a licença do n8n, o que uma agência deve fazer?", o:["Ignorar","Ler os termos atuais da Sustainable Use License e escolher o modelo adequado (instância do cliente, Cloud ou licença comercial)","Revender livremente","Usar só Make"], c:1, e:"Oferecer o n8n como serviço a terceiros tem restrições."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m5-l2"] = {
 porque: "o n8n é a ferramenta central da formação para automação. Entender como ele organiza os dados em itens, como executar, depurar e fixar dados de teste economiza horas de tentativa e erro.",
 objetivos: [
  "Escolher entre n8n Cloud e self-hosted e começar um ambiente de estudos.",
  "Navegar na interface: canvas, nós, conexões, painel de entrada/saída, execuções e credenciais.",
  "Explicar o modelo de dados do n8n: itens, json, binário, e como cada nó processa itens.",
  "Executar, depurar, fixar dados (pin) e ler o histórico de execuções."
 ],
 fundamentos: `
<h3>Formas de usar o n8n</h3>
<table><tr><th>Opção</th><th>Para quê</th><th>Observação</th></tr>
<tr><td><b>n8n Cloud</b></td><td>Começar rápido, sem servidor</td><td>Plano de teste; cobrança por execuções</td></tr>
<tr><td><b>Desktop/local</b> (<code>npx n8n</code> com Node.js)</td><td>Estudar no próprio computador</td><td>Webhooks externos não chegam sem túnel</td></tr>
<tr><td><b>Docker</b> (self-hosted)</td><td>Produção em servidor próprio</td><td>Aula 10</td></tr></table>

<h3>A interface</h3>
<ul>
<li><b>Canvas</b>: onde você monta o workflow arrastando nós e conectando-os.</li>
<li><b>Nó (node)</b>: uma etapa — gatilho, ação de app, lógica, transformação.</li>
<li><b>Painel do nó</b>: entrada (dados que chegam), parâmetros, saída (dados produzidos). Vistas em tabela, JSON ou esquema.</li>
<li><b>Execuções</b>: histórico de cada rodada com dados de cada nó.</li>
<li><b>Credenciais</b>: cofre de acessos (Módulo 4, aula 7).</li>
<li><b>Ativo/inativo</b>: workflows com gatilhos de produção só funcionam ativados (publicados).</li>
</ul>

<h3>Itens: o conceito mais importante</h3>
<p>Os dados entre nós são uma <b>lista de itens</b>. Cada item tem <code>json</code> (os dados) e, opcionalmente, <code>binary</code> (arquivos).</p>
<pre>[
  { "json": { "nome": "Ana",   "telefone": "5527990000001" } },
  { "json": { "nome": "Bruno", "telefone": "5527990000002" } }
]</pre>
<p>A maioria dos nós <b>executa uma vez para cada item</b> automaticamente: se chegam 2 itens a um nó \"Criar contato no CRM\", ele cria 2 contatos. Isso é poderoso e perigoso: um nó que devolve 50 itens multiplica as ações seguintes por 50.</p>

<h3>Ligação entre itens (paired items)</h3>
<p>O n8n rastreia de qual item de entrada veio cada item de saída. Isso permite, num nó adiante, pegar um dado de um nó anterior para o <b>mesmo item</b>: <code>{{ $('Webhook').item.json.body.telefone }}</code>.</p>

<h3>Testar e depurar</h3>
<ul>
<li><b>Executar etapa</b> (um nó) ou <b>executar workflow</b> (tudo).</li>
<li><b>Fixar dados (pin)</b>: congela a saída de um nó para testar os seguintes sem chamar a API de novo nem gerar leads reais.</li>
<li><b>Editar dados de saída</b> para simular casos de borda (telefone vazio, cidade estranha).</li>
<li><b>Execuções</b>: abrir uma execução com erro e ver exatamente qual nó falhou e com que dados; em muitos casos, é possível depurar/reexecutar a partir dela.</li>
</ul>`,
 funcionamento: `
<h3>Fluxo de dados</h3>
<p>Quando o gatilho dispara, ele produz itens; cada nó conectado recebe esses itens, processa e emite novos itens para os próximos. Nós com múltiplas saídas (IF, Switch) dividem os itens por caminho. Um nó que não recebe itens (lista vazia) normalmente não executa — e os seguintes também não (há opção \"Always Output Data\" para mudar isso, com cuidado).</p>
<h3>Uma vez por item x uma vez no total</h3>
<p>Alguns nós processam todos os itens juntos (Code em modo \"Run Once for All Items\", Aggregate, Merge). Outros, item a item. Entender isso evita erros como \"enviou 1 e-mail por lead em vez de 1 resumo\".</p>
<h3>Ambiente de estudos seguro</h3>
<p>Use dados fictícios, contas de teste (HubSpot gratuito, número de teste do WhatsApp Cloud API, conjunto de dados de laboratório da Meta) e nunca ative workflows que mandam mensagens para pessoas reais durante o aprendizado.</p>`,
 labsFund: [{n:"js", h:320, code:`// Simulação do modelo de itens do n8n (sem precisar do n8n)
const itensDoGatilho = [
  { json: { nome: "Ana",   telefone: "(27) 99000-0001" } },
  { json: { nome: "Bruno", telefone: "27 99000-0002" } },
  { json: { nome: "Carla", telefone: "" } }
];

// Um nó "por item" executa a função uma vez para cada item:
function noPorItem(itens, fn) { return itens.map((item, i) => ({ json: fn(item.json), pairedItem: i })); }

const normalizados = noPorItem(itensDoGatilho, j => ({ ...j, telefone: j.telefone.replace(/\\D/g, "") ? "55" + j.telefone.replace(/\\D/g, "") : null }));
console.log("Saída do nó Normalizar:", normalizados);

// Um nó "uma vez para todos" (ex.: resumo):
const resumo = [{ json: { total: normalizados.length, semTelefone: normalizados.filter(i => !i.json.telefone).length } }];
console.log("Saída do nó Resumo:", resumo);

// Cuidado: um nó de ação depois de 'normalizados' executaria 3 vezes; depois de 'resumo', 1 vez.`}],
 diagrama: {tipo:"fluxo", titulo:"Como os itens percorrem o workflow", nos:[["Gatilho","gera N itens"],["Nó por item","executa N vezes"],["IF","divide itens por caminho"],["Nó agregador","N → 1 item"],["Ação","executa por item recebido"]]},
 demo: {
  intro: "Primeiro workflow no n8n: receber dados de teste, normalizar e ver itens.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Novo workflow · Gatilho manual", campos:[["Nó","Manual Trigger (\"When clicking Execute workflow\")"],["Uso","Testes durante a construção"]], narracao:"Comece com gatilho manual para estudar sem depender de serviços externos."},
   {tela:"Nó Code · Dados de teste", campos:[["Modo","Run Once for All Items"],["Código","return [{json:{nome:'Ana'}},{json:{nome:'Bruno'}}];",true]], narracao:"Gera 2 itens fictícios. (Também é possível usar o nó Edit Fields ou colar JSON fixado.)"},
   {tela:"Nó Edit Fields (Set)", campos:[["Campo","saudacao = {{ 'Olá, ' + $json.nome }}"],["Saída","2 itens com saudacao"]], narracao:"O Set roda uma vez por item: 2 entradas, 2 saídas."},
   {tela:"Painel de saída", campos:[["Vista","Tabela | JSON | Esquema"],["Pin","Fixar dados da saída do Code",true]], narracao:"Fixar dados permite reexecutar os passos seguintes sem gerar novos dados."},
   {tela:"Execuções", campos:[["#12","Sucesso · 0,3 s"],["#11","Erro no nó Set (expressão inválida)"]], narracao:"O histórico mostra cada execução e os dados de cada nó."}
  ],
  videos: [{t:"n8n — curso oficial nível 1 (em inglês, com legendas do YouTube)", url:"https://docs.n8n.io/courses/level-one/", nota:"Curso oficial gratuito"},{t:"n8n — estrutura de dados", url:"https://docs.n8n.io/data/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — 50 e-mails em vez de 1", html:`<p>Um nó de \"buscar leads de ontem\" retornou 50 itens; o nó seguinte \"Enviar e-mail de resumo ao gestor\" executou 50 vezes. Correção: agregar os 50 itens em 1 (Aggregate ou Code \"for all items\") antes do envio.</p>`},
  {t:"Exemplo 2 — Fixar dados para não gerar lead real", html:`<p>Durante a construção, cada teste criava um contato no CRM. Fixando a saída do gatilho e usando o modo de teste do CRM, a construção ficou sem efeitos colaterais.</p>`},
  {t:"Exemplo 3 — Lista vazia interrompe o fluxo", html:`<p>Um workflow agendado buscava \"leads sem resposta\" e, quando não havia nenhum, os nós seguintes não executavam — inclusive o log \"execução ok\". Para registrar sempre, usar \"Always Output Data\" no nó de busca ou um ramo de verificação.</p>`}
 ],
 guiada: {
  intro: "Crie seu ambiente de estudos e o primeiro workflow.",
  passos: [
   "Crie uma conta de teste no n8n Cloud ou instale localmente (<code>npx n8n</code> com Node.js LTS instalado).",
   "Crie o workflow do Demonstração: Manual Trigger → Code (3 leads fictícios) → Edit Fields (saudação).",
   "Execute e observe os itens nas vistas tabela, JSON e esquema.",
   "Fixe os dados do nó Code e altere um item para simular um caso de borda (nome vazio).",
   "Adicione um nó que agrega os itens em 1 e confirme quantas vezes cada nó executou.",
   "Rode a simulação de itens da aba Fundamentos e compare com o que viu no n8n."
  ],
  check: [
   "Ambiente n8n criado",
   "Workflow inicial montado",
   "Vistas de dados exploradas",
   "Dados fixados e caso de borda simulado",
   "Agregação de itens testada",
   "Simulação da aba Fundamentos executada"
  ]
 },
 independente: {
  cenario: "Você herdou um workflow fictício com problemas: (1) envia 1 mensagem de WhatsApp para o gerente por lead, quando deveria mandar um resumo diário; (2) nos dias sem leads o log de \"execução concluída\" não é gravado; (3) os testes criaram 140 contatos falsos no CRM do cliente; (4) ninguém sabe qual execução gerou um contato duplicado.",
  tarefa: "Explique, com base no modelo de itens e nas ferramentas de depuração do n8n, a causa de cada problema e como corrigir. Depois descreva o seu procedimento padrão de construção e teste de workflows (ambiente, dados fixados, casos de borda, ativação) para que isso não se repita.",
  criterios: [
   "Explica execução por item e propõe agregação para o resumo",
   "Explica lista vazia e propõe solução (Always Output Data/ramo de verificação)",
   "Propõe ambiente de teste e dados fixados para não poluir o CRM",
   "Usa o histórico de execuções e IDs para rastrear duplicados",
   "Procedimento padrão claro e aplicável"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA como tutora do n8n — e confirme na documentação.",
  prompt: "Explique o modelo de dados do n8n (itens, json, binary, paired items) e como a maioria dos nós executa uma vez por item. Dê 3 exemplos de erros comuns causados por isso e como evitar. Indique em quais partes da documentação oficial do n8n eu encontro cada conceito.",
  validar: [
   "Abra os links/trechos indicados em docs.n8n.io e confirme.",
   "A IA citou nomes de nós corretos e atuais (ex.: Edit Fields/Set, Aggregate, Loop Over Items)?",
   "Teste um dos exemplos no seu n8n."
  ],
  armadilha: "O n8n muda nomes de nós e da interface com frequência; IAs podem citar nomes antigos (ex.: \"Function\" em vez de \"Code\", \"Split In Batches\" em vez de \"Loop Over Items\")."
 },
 agencia: {
  intro: "Observe workflows reais (somente leitura, com autorização).",
  tarefas: [
   "Abra um workflow da agência e conte quantos itens passam em cada nó numa execução.",
   "Identifique nós que executam por item e poderiam gerar ações em excesso.",
   "Verifique se há ambiente/dados de teste separados."
  ],
  entregavel: "nota de análise com riscos de multiplicação de itens e de testes em produção."
 },
 erros: [
  ["Ignorar a execução por item", "Ações multiplicadas. Agregue quando precisar de uma ação única."],
  ["Testar com dados e contas reais", "Poluição do CRM e mensagens indevidas. Use dados fixados e contas de teste."],
  ["Esquecer de ativar o workflow", "Gatilhos de produção não funcionam inativos."],
  ["Não olhar as execuções", "Depuração às cegas. O histórico mostra o erro exato."],
  ["Confiar que \"sem itens = tudo certo\"", "Nós seguintes não executam. Trate a lista vazia."]
 ],
 glossario: [
  ["Nó (node)","Etapa do workflow no n8n."],
  ["Item","Unidade de dados entre nós, com json e opcionalmente binary."],
  ["Paired item","Ligação que o n8n mantém entre item de entrada e de saída."],
  ["Pin (fixar dados)","Congelar a saída de um nó para testes."],
  ["Execução","Registro de uma rodada do workflow com dados de cada nó."],
  ["Workflow ativo","Workflow publicado cujos gatilhos de produção estão ligados."],
  ["Manual Trigger","Gatilho para executar manualmente durante testes."],
  ["Always Output Data","Opção que faz o nó emitir item mesmo sem resultado."]
 ],
 materiais: [M5_DOCS.n8n, M5_DOCS.n8ndata, M5_DOCS.n8ncourse, M5_DOCS.n8ntemplates],
 quiz: [
  {n:1, q:"Como o n8n transporta dados entre nós?", o:["Como uma planilha","Como uma lista de itens, cada um com json (e opcionalmente binary)","Como texto puro","Por e-mail"], c:1, e:"Itens são a unidade de dados."},
  {n:2, q:"Chegam 30 itens a um nó \"Enviar WhatsApp\". Quantas mensagens são enviadas (por padrão)?", o:["1","30","0","Depende do dia"], c:1, e:"A maioria dos nós executa por item."},
  {n:1, q:"Para que serve fixar (pin) dados de um nó?", o:["Apagar dados","Testar os nós seguintes sem reexecutar o nó (sem chamar APIs nem gerar dados reais)","Ativar o workflow","Criptografar"], c:1, e:"Essencial para construir com segurança."},
  {n:2, q:"Num dia sem leads, os nós após a busca não executam. Por quê?", o:["Bug","O nó de busca não emitiu itens; sem itens, os seguintes não rodam","Credencial expirada","Licença"], c:1, e:"Trate a lista vazia (Always Output Data ou ramo)."},
  {n:3, q:"Como pegar o telefone que chegou no Webhook, três nós adiante, para o mesmo item?", o:["$json.telefone sempre","{{ $('Webhook').item.json.body.telefone }}","Copiar manualmente","Não é possível"], c:1, e:"Referência a nó anterior com o item pareado."},
  {n:1, q:"Onde ver qual nó falhou e com quais dados?", o:["Credenciais","Histórico de execuções","Templates","Configurações da conta"], c:1, e:"Cada execução guarda dados por nó."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m5-l3"] = {
 porque: "o gatilho define quando e como sua automação nasce. Escolher o gatilho certo (webhook, agendamento, evento de app, formulário) e configurá-lo corretamente — URL de produção, resposta, segurança — é o primeiro passo de qualquer fluxo confiável.",
 objetivos: [
  "Escolher entre Webhook, Schedule, gatilhos de apps (push/polling), Form Trigger e Execute Workflow Trigger.",
  "Configurar o Webhook: método, caminho, URL de teste x produção, autenticação e modo de resposta.",
  "Configurar agendamentos com fuso correto e expressões cron.",
  "Proteger gatilhos e evitar disparos duplicados."
 ],
 fundamentos: `
<h3>Tipos de gatilho no n8n</h3>
<table><tr><th>Gatilho</th><th>Quando usar</th><th>Cuidados</th></tr>
<tr><td><b>Webhook</b></td><td>Formulários, plataformas que enviam eventos (Meta, CRMs, pagamentos)</td><td>URL de produção, autenticação, resposta rápida</td></tr>
<tr><td><b>Schedule</b></td><td>Relatórios, sincronizações, lembretes, reconciliação</td><td>Fuso horário, sobreposição de execuções</td></tr>
<tr><td><b>Gatilhos de apps</b> (HubSpot, Google Sheets, Gmail...)</td><td>Reagir a eventos sem configurar webhook manualmente</td><td>Alguns são <i>polling</i> (consultam de tempos em tempos)</td></tr>
<tr><td><b>Form Trigger</b> (formulário do n8n)</td><td>Formulários internos simples (ex.: pedido de relatório)</td><td>Não substitui landing page de marketing</td></tr>
<tr><td><b>Execute Workflow Trigger</b></td><td>Workflow chamado por outro (sub-workflow)</td><td>Aula 7</td></tr>
<tr><td><b>Error Trigger</b></td><td>Workflow de tratamento de erros</td><td>Aula 8</td></tr>
<tr><td><b>Chat/IA triggers</b></td><td>Assistentes conversacionais</td><td>Módulo 6</td></tr></table>

<h3>Webhook em detalhe</h3>
<ul>
<li><b>Método</b>: POST para receber dados (GET para verificações como o handshake da Meta).</li>
<li><b>Caminho</b>: único e difícil de adivinhar (<code>leads-sorriso-7f3k2</code>).</li>
<li><b>URL de teste</b> × <b>URL de produção</b>: a de teste só escuta quando você clica em \"ouvir evento de teste\" no editor; a de produção funciona com o workflow ativo. Erro clássico: configurar a URL de teste no formulário do cliente.</li>
<li><b>Autenticação</b>: Basic, Header Auth (token em cabeçalho) ou JWT; para provedores com assinatura (Meta, Stripe), valide HMAC no fluxo (Módulo 4).</li>
<li><b>Resposta</b>: imediatamente (\"Immediately\"), quando o último nó terminar, ou pelo nó <b>Respond to Webhook</b> (controle total do status e corpo). Para webhooks de plataformas, responda imediatamente.</li>
<li><b>Dados recebidos</b>: corpo em <code>$json.body</code>, cabeçalhos em <code>$json.headers</code>, parâmetros de query em <code>$json.query</code>.</li>
</ul>

<h3>Agendamentos</h3>
<p>O Schedule Trigger aceita intervalos simples (a cada X minutos/horas, diariamente às 7h) ou expressões <b>cron</b>:</p>
<pre>┌ minuto (0-59)
│ ┌ hora (0-23)
│ │ ┌ dia do mês (1-31)
│ │ │ ┌ mês (1-12)
│ │ │ │ ┌ dia da semana (0-6, domingo = 0)
0 7 * * 1-5     → 7h00, de segunda a sexta
*/15 8-19 * * * → a cada 15 min, das 8h às 19h59
30 6 1 * *      → 6h30 do dia 1º de cada mês</pre>
<p>Defina o <b>fuso horário</b> do workflow/instância (<code>America/Sao_Paulo</code>). Sem isso, \"7h\" pode ser 4h ou 10h.</p>

<h3>Polling x webhook (de novo)</h3>
<p>Gatilhos de apps baseados em polling consultam a API a cada X minutos e guardam o último item visto. São simples, mas têm atraso e consomem execuções. Prefira webhooks para tempo real e use polling/schedule para reconciliação.</p>`,
 funcionamento: `
<h3>O que acontece quando o webhook recebe uma chamada</h3>
<p>O n8n verifica se há um workflow ativo com aquele caminho e método; valida a autenticação configurada; cria uma execução com um item contendo <code>body</code>, <code>headers</code>, <code>query</code> e <code>params</code>; responde conforme o modo escolhido; e segue o fluxo. Se o workflow estiver inativo, a URL de produção responde erro (404) — o provedor pode reenviar e depois desistir.</p>
<h3>Sobreposição de agendamentos</h3>
<p>Se um workflow agendado a cada 5 minutos demora 7 minutos, duas execuções podem rodar ao mesmo tempo e processar os mesmos registros. Proteções: intervalo maior que a duração, marcar registros como \"em processamento\", processar só registros desde o último horário salvo.</p>
<h3>Deduplicação na entrada</h3>
<p>Plataformas reenviam; usuários clicam duas vezes. O primeiro nó após o gatilho deve verificar se o ID do evento (ou telefone + janela de tempo) já foi processado (aula 8).</p>`,
 labsFund: [{n:"js", h:300, code:`// O que o Webhook do n8n entrega (formato simplificado) e como ler os campos
const itemDoWebhook = {
  json: {
    headers: { "content-type": "application/json", "x-api-token": "TOKEN_FICTICIO" },
    params: {},
    query: { origem: "site" },
    body: { nome: "Maria Teste", telefone: "(27) 99999-0000", servico: "implante", utm_campaign: "sorriso_leads_tofu_202612" }
  }
};
const $json = itemDoWebhook.json;

// Equivalentes às expressões {{ ... }} do n8n:
console.log("Nome:", $json.body.nome);
console.log("Origem (query):", $json.query.origem);
console.log("Token recebido no cabeçalho confere?", $json.headers["x-api-token"] === "TOKEN_FICTICIO");

// Validação de horário comercial (America/Sao_Paulo) para decidir fila x envio imediato
const agora = new Date();
const horaSP = Number(new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", hour12: false, timeZone: "America/Sao_Paulo" }).format(agora));
console.log("Hora em São Paulo:", horaSP, "→", horaSP >= 8 && horaSP < 20 ? "enviar agora" : "colocar na fila");`}],
 diagrama: {tipo:"arvore", titulo:"Escolha do gatilho", niveis:[
  [["O que inicia a automação?",""]],
  [["Evento externo em tempo real","Webhook (ou gatilho de app com webhook)"],["Horário/periodicidade","Schedule (cron + fuso)"],["Outro workflow","Execute Workflow Trigger"],["Erro em workflow","Error Trigger"]]
 ]},
 demo: {
  intro: "Configuração de um Webhook de produção com autenticação por cabeçalho e de um agendamento diário.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Webhook · Parâmetros", campos:[["HTTP Method","POST"],["Path","leads-sorriso-7f3k2"],["Authentication","Header Auth (credencial 'header-site-sorriso')",true],["Respond","Immediately"]], narracao:"Caminho difícil de adivinhar, autenticação por cabeçalho e resposta imediata."},
   {tela:"Webhook · URLs", campos:[["Test URL","https://n8n.agencia.com.br/webhook-test/leads-sorriso-7f3k2"],["Production URL","https://n8n.agencia.com.br/webhook/leads-sorriso-7f3k2",true]], narracao:"O formulário do site recebe a URL de produção. A de teste é só para construir."},
   {tela:"Teste com evento", campos:[["Ouvir evento de teste","Ativado"],["Envio","curl/cliente HTTP com cabeçalho x-api-token"],["Resultado","Item com body, headers, query"]], narracao:"Envie um teste e inspecione o item recebido."},
   {tela:"Schedule Trigger · Relatório diário", campos:[["Regra","Cron: 0 7 * * 1-6"],["Fuso do workflow","America/Sao_Paulo",true],["Próximas execuções","seg 07:00, ter 07:00..."]], narracao:"Relatório de segunda a sábado às 7h, no fuso certo."},
   {tela:"Ativar workflow", campos:[["Status","Ativo"],["Verificação","Envio real de teste do formulário → execução registrada"]], narracao:"Ativar e validar com um envio real (dados fictícios)."}
  ],
  videos: [{t:"n8n — Webhook node", url:"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/", nota:"Documentação oficial"},{t:"n8n — Schedule Trigger", url:"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/", nota:"Documentação oficial"},{t:"crontab.guru — testar expressões cron", url:"https://crontab.guru", nota:"Ferramenta"}]
 },
 exemplos: [
  {t:"Exemplo 1 — URL de teste em produção", html:`<p>A agência configurou no Elementor a URL <code>/webhook-test/...</code>. Funcionou durante os testes (editor aberto) e parou à noite. 46 leads perdidos até alguém perceber. Checklist de ativação teria evitado.</p>`},
  {t:"Exemplo 2 — Relatório às 4h", html:`<p>O relatório \"das 7h\" chegava às 4h: a instância estava em UTC. Configurar <code>GENERIC_TIMEZONE=America/Sao_Paulo</code> (ou o fuso do workflow) resolveu.</p>`},
  {t:"Exemplo 3 — Polling que perdia leads", html:`<p>Um gatilho de planilha com polling a cada 15 minutos perdia linhas quando a equipe reordenava a planilha. Troca por webhook do formulário + reconciliação diária eliminou o problema.</p>`}
 ],
 guiada: {
  intro: "Construa os gatilhos no seu n8n de estudos.",
  passos: [
   "Crie um Webhook POST com caminho próprio e autenticação Header Auth (crie a credencial).",
   "Envie dados de teste com o cliente HTTP do Módulo 4 (ou curl/Postman) para a URL de teste; observe body, headers e query.",
   "Envie sem o cabeçalho de autenticação e veja a recusa.",
   "Adicione um nó Respond to Webhook retornando status 201 e um JSON com um ID e teste a resposta.",
   "Crie um Schedule Trigger com cron de dias úteis às 7h, ajuste o fuso e confira as próximas execuções.",
   "Rode o exemplo da aba Fundamentos e adapte a regra de horário comercial para incluir sábado até 13h."
  ],
  check: [
   "Webhook com autenticação criado",
   "Teste enviado e item inspecionado",
   "Recusa sem autenticação verificada",
   "Respond to Webhook configurado",
   "Schedule com cron e fuso corretos",
   "Regra de horário comercial adaptada"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia precisa de: (a) lead do site (Elementor) instantâneo; (b) lead do formulário instantâneo da Meta; (c) às 8h de segunda a sexta, lista de leads não contatados do dia anterior para a coordenação; (d) a cada hora, das 8h às 20h, verificar se houve pagamento de matrícula aprovado na plataforma que não chegou por webhook; (e) um formulário interno para a coordenação pedir \"reenviar lead para outro vendedor\".",
  tarefa: "Para cada necessidade, escolha o gatilho, configure (método/caminho/autenticação/resposta ou cron/fuso), descreva o formato de entrada esperado, as proteções (duplicidade, sobreposição, segurança) e o checklist de ativação.",
  criterios: [
   "Gatilho adequado para cada caso (webhook, schedule, form)",
   "Configurações corretas (URL de produção, autenticação, modo de resposta)",
   "Cron correto e fuso America/Sao_Paulo",
   "Proteções contra duplicidade e sobreposição",
   "Checklist de ativação completo"
  ],
  min: 550
 },
 ia: {
  intro: "IA ajuda a escrever cron — confira com uma ferramenta.",
  prompt: "Escreva expressões cron (5 campos) para: (1) dias úteis às 7h15; (2) a cada 20 minutos das 8h às 18h, segunda a sábado; (3) primeiro dia útil de cada mês às 6h — se não for possível em cron puro, explique a alternativa no n8n. Explique cada campo.",
  validar: [
   "Teste cada expressão em crontab.guru.",
   "A IA admitiu que \"primeiro dia útil\" não é expressável em cron simples e sugeriu lógica adicional (rodar dias 1–3 e verificar no fluxo)?",
   "O fuso horário foi mencionado?"
  ],
  armadilha: "IAs às vezes geram cron de 6 campos (com segundos) ou com sintaxe de outra ferramenta (Quartz)."
 },
 agencia: {
  intro: "Revise gatilhos em produção (com autorização).",
  tarefas: [
   "Liste os webhooks ativos e confira se usam URL de produção e autenticação.",
   "Liste agendamentos e confira fuso e duração × intervalo.",
   "Identifique gatilhos de polling que poderiam ser webhooks."
  ],
  entregavel: "relatório de gatilhos com riscos e ajustes."
 },
 erros: [
  ["Usar a URL de teste no site", "Só funciona com o editor aberto. Use a de produção."],
  ["Webhook sem autenticação", "Qualquer um envia dados falsos. Autentique/valide."],
  ["Agendamento sem fuso", "Horários errados. Configure America/Sao_Paulo."],
  ["Intervalo menor que a duração", "Execuções sobrepostas processando os mesmos registros."],
  ["Responder ao webhook só no fim", "Timeouts e reenvios. Responda imediatamente quando possível."]
 ],
 glossario: [
  ["Webhook node","Gatilho do n8n que recebe requisições HTTP."],
  ["URL de teste / produção","Endereços do webhook para construção (editor aberto) e para uso real (workflow ativo)."],
  ["Respond to Webhook","Nó que define status e corpo da resposta ao chamador."],
  ["Schedule Trigger","Gatilho por horário/intervalo."],
  ["Cron","Notação de agendamento com 5 campos (minuto, hora, dia, mês, dia da semana)."],
  ["Polling trigger","Gatilho que consulta periodicamente por novidades."],
  ["Header Auth","Autenticação por token em cabeçalho HTTP."],
  ["Form Trigger","Formulário hospedado pelo n8n que inicia um workflow."]
 ],
 materiais: [M5_DOCS.n8nwebhook, ["n8n — Schedule Trigger","https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/","Documentação oficial"], ["crontab.guru","https://crontab.guru","Ferramenta"], M5_DOCS.n8n],
 quiz: [
  {n:1, q:"Qual URL do Webhook deve ir no formulário do site?", o:["Test URL","Production URL, com o workflow ativo","Qualquer uma","A do editor"], c:1, e:"A de teste só funciona com o editor ouvindo."},
  {n:2, q:"Qual cron executa às 7h de segunda a sexta?", o:["7 0 * * 1-5","0 7 * * 1-5","0 7 1-5 * *","* 7 * * *"], c:1, e:"Minuto 0, hora 7, dias da semana 1–5."},
  {n:2, q:"O relatório \"das 7h\" chega às 4h. Causa provável?", o:["Bug do cron","Fuso horário da instância/workflow em UTC","Rate limit","Credencial"], c:1, e:"Configure America/Sao_Paulo."},
  {n:1, q:"No item gerado pelo Webhook, onde fica o corpo enviado?", o:["$json.data","$json.body","$json.payload","$json.text"], c:1, e:"body, headers, query e params."},
  {n:3, q:"Workflow agendado a cada 5 min leva 7 min. Risco?", o:["Nenhum","Execuções sobrepostas processando os mesmos registros (duplicidade)","Rodar mais rápido","Desativar a credencial"], c:1, e:"Ajuste intervalo e marque registros em processamento."},
  {n:2, q:"Qual modo de resposta é recomendado para webhooks de plataformas como a Meta?", o:["Responder só depois de enviar ao CRM","Responder imediatamente","Não responder","Responder com 500"], c:1, e:"Evita timeout e reenvios."}
 ]
};

/* ============================ AULA 4 ============================ */
PA.lessons["m5-l4"] = {
 porque: "nem toda ferramenta tem um nó pronto, e nós prontos nem sempre expõem tudo da API. O nó HTTP Request é o \"canivete suíço\" do automatizador: com ele e o que você aprendeu no Módulo 4, você integra qualquer sistema com API.",
 objetivos: [
  "Configurar o HTTP Request: método, URL, autenticação, cabeçalhos, query, corpo JSON e opções.",
  "Importar comandos curl da documentação e adaptar para expressões.",
  "Usar credenciais predefinidas e genéricas sem expor segredos.",
  "Configurar paginação, lotes, timeout, retry e tratamento de resposta (status, campos)."
 ],
 fundamentos: `
<h3>Nó pronto x HTTP Request</h3>
<p>Use o <b>nó pronto</b> do app (HubSpot, Google Sheets, Telegram) quando ele cobre a operação: é mais simples e trata autenticação. Use o <b>HTTP Request</b> quando: não existe nó; o nó não tem a operação ou o campo; você precisa de controle fino (cabeçalhos, versão da API); ou está seguindo a documentação oficial com exemplos curl.</p>

<h3>Configuração do HTTP Request</h3>
<table><tr><th>Campo</th><th>O que colocar</th></tr>
<tr><td>Method</td><td>GET, POST, PATCH, PUT, DELETE</td></tr>
<tr><td>URL</td><td>Endpoint, com expressões quando necessário: <code>https://api.exemplo.com/v3/contacts/{{ $json.id }}</code></td></tr>
<tr><td>Authentication</td><td><b>Predefined credential type</b> (usa a credencial do app, ex.: HubSpot OAuth2) ou <b>Generic</b> (Header Auth, Bearer, Basic, OAuth2 genérico, Query Auth)</td></tr>
<tr><td>Send Query / Headers / Body</td><td>Parâmetros, cabeçalhos e corpo (JSON por campos ou JSON livre com expressões)</td></tr>
<tr><td>Options</td><td>Paginação, lotes (batching), timeout, redirecionamentos, resposta completa (status + headers), \"Never Error\"</td></tr></table>

<h3>Importar curl</h3>
<p>A documentação da API traz um curl de exemplo? Use \"Import cURL\" no nó: ele preenche método, URL, cabeçalhos e corpo. Depois, <b>remova tokens colados</b> e troque por credencial, e substitua valores fixos por expressões.</p>

<h3>Corpo JSON com expressões</h3>
<pre>{
  "properties": {
    "firstname": "{{ $json.nome.split(' ')[0] }}",
    "phone": "{{ $json.telefone }}",
    "lifecyclestage": "lead",
    "utm_campaign": "{{ $json.utm_campaign ?? '' }}"
  }
}</pre>
<p>Cuidado com aspas: se o valor pode conter aspas, prefira montar o corpo via campos (\"Using Fields Below\") ou gerar o objeto num nó Code e enviar <code>{{ JSON.stringify($json.payload) }}</code> / a opção de corpo JSON a partir de expressão.</p>

<h3>Credenciais</h3>
<ul>
<li>Nunca cole tokens no campo de cabeçalho em texto: crie credencial (Header Auth/Bearer) — ela fica criptografada e não aparece em exportações de workflow.</li>
<li>Credenciais predefinidas permitem que o HTTP Request use a autenticação de um app já conectado (inclusive OAuth com refresh automático).</li>
<li>Dê nomes claros: <code>hubspot-sorriso-oauth</code>, <code>capi-sorriso-token</code>.</li>
</ul>

<h3>Respostas e erros</h3>
<ul>
<li>Por padrão, status 4xx/5xx fazem o nó falhar (e disparam o tratamento de erro).</li>
<li>\"Include Response Headers and Status\" (resposta completa) permite decidir pelo status num IF seguinte.</li>
<li>\"Never Error\" (não falhar) só quando você trata o status explicitamente depois — senão os erros passam em silêncio.</li>
<li><b>Retry On Fail</b> (configuração do nó): número de tentativas e espera — use para 429/5xx (aula 8).</li>
</ul>

<h3>Paginação e lotes no nó</h3>
<p>A opção de paginação permite repetir a requisição atualizando um parâmetro ou a URL com a resposta anterior (ex.: <code>{{ $response.body.paging.next }}</code>) e parar quando a condição for atendida. A opção de batching controla quantos itens por intervalo o nó envia — útil para respeitar rate limits quando há muitos itens.</p>`,
 funcionamento: `
<h3>Por item</h3>
<p>O HTTP Request executa uma requisição para cada item de entrada. 200 leads → 200 chamadas. Por isso: lotes, intervalo, e preferir endpoints em lote (batch) da API quando existem (ex.: criar até 100 contatos por chamada).</p>
<h3>Resposta vira item</h3>
<p>A resposta JSON vira o <code>$json</code> do item de saída. Se a resposta é um array, o nó pode separá-lo em vários itens (ou você usa \"Split Out\"). Para manter os dados originais junto com a resposta, use referências a nós anteriores ou o Merge (aula 6).</p>
<h3>Expressões na URL e no corpo</h3>
<p>As expressões são avaliadas para cada item. Se um campo usado na URL estiver vazio, a URL fica errada (ex.: <code>/contacts/</code>) e a API responde 404/405 — valide antes.</p>`,
 labsFund: [{n:"http", method:"GET", url:"https://viacep.com.br/ws/29165130/json/"}],
 labs2: [],
 diagrama: {tipo:"fluxo", titulo:"Integração via HTTP Request", nos:[["Documentação","endpoint + curl"],["Import cURL","preenche o nó"],["Credencial","remove token do nó"],["Expressões","dados de cada item"],["Opções","paginação, lotes, retry"],["Resposta","status → IF / erro"]]},
 demo: {
  intro: "Criação de contato no CRM via HTTP Request com credencial, a partir de um curl da documentação.",
  ambiente: "n8n · HTTP Request (simulado)",
  passos: [
   {tela:"Documentação do CRM · Exemplo curl", campos:[["curl","curl -X POST https://api.crm-exemplo.com/v3/contacts -H \"Authorization: Bearer SEU_TOKEN\" -H \"Content-Type: application/json\" -d '{\"properties\":{\"phone\":\"...\"}}'"]], narracao:"Ponto de partida: o exemplo oficial."},
   {tela:"HTTP Request · Import cURL", campos:[["Method","POST"],["URL","https://api.crm-exemplo.com/v3/contacts"],["Header Authorization","Bearer SEU_TOKEN → REMOVER",true]], narracao:"Importar preenche tudo, inclusive o token de exemplo — que deve sair do nó."},
   {tela:"HTTP Request · Autenticação", campos:[["Authentication","Generic Credential Type → Bearer Auth"],["Credencial","crm-sorriso-token",true]], narracao:"Token agora no cofre de credenciais."},
   {tela:"HTTP Request · Corpo", campos:[["phone","{{ $json.telefone }}"],["firstname","{{ $json.nome.split(' ')[0] }}"],["utm_campaign","{{ $json.utm_campaign ?? '' }}"]], narracao:"Valores por expressão, um por item."},
   {tela:"HTTP Request · Opções e Settings", campos:[["Batching","10 itens por lote, 1000 ms de intervalo"],["Include response headers and status","Ativado"],["Retry On Fail","3 tentativas, 5000 ms",true]], narracao:"Ritmo, visibilidade do status e retry configurados antes de ativar."}
  ],
  videos: [{t:"n8n — HTTP Request node", url:"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/", nota:"Documentação oficial"},{t:"n8n — Credenciais", url:"https://docs.n8n.io/credentials/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Token exportado junto com o workflow", html:`<p>Um workflow exportado e compartilhado num grupo continha o token no cabeçalho do HTTP Request. Credenciais configuradas corretamente não são exportadas no JSON do workflow; tokens colados em campos são.</p>`},
  {t:"Exemplo 2 — 200 chamadas e 429", html:`<p>Uma sincronização enviava 800 contatos de uma vez e recebia 429 a partir do 100º. Com batching (10 por segundo) e Retry On Fail, completou sem erros.</p>`},
  {t:"Exemplo 3 — \"Never Error\" escondendo falhas", html:`<p>Com \"Never Error\" ativado e nenhum IF de status depois, respostas 400 passaram como sucesso por 3 semanas — leads nunca chegaram ao CRM. Use resposta completa + IF de status, ou deixe falhar e trate no fluxo de erros.</p>`}
 ],
 guiada: {
  intro: "Pratique com APIs públicas e o seu n8n.",
  labs: [{n:"http", method:"POST", url:"https://jsonplaceholder.typicode.com/posts", headers:'{"Content-Type":"application/json"}', body:'{"title":"contato de teste","body":"telefone 5527999990000","userId":1}'}],
  passos: [
   "No cliente HTTP desta aula, faça um GET no ViaCEP e um POST no JSONPlaceholder para relembrar a estrutura.",
   "No n8n, crie um HTTP Request GET para o ViaCEP usando expressão com um CEP vindo de um nó anterior (Edit Fields).",
   "Importe um curl (do JSONPlaceholder ou de uma API de sua escolha) com \"Import cURL\" e ajuste o corpo com expressões.",
   "Crie uma credencial Header Auth fictícia e use-a no nó (mesmo que a API de teste não exija).",
   "Ative \"Include response headers and status\" e crie um IF que separa status 2xx dos demais.",
   "Configure batching e Retry On Fail e explique em 3 linhas quando usar cada um."
  ],
  check: [
   "Requisições de revisão feitas",
   "HTTP Request com expressão na URL",
   "curl importado e adaptado",
   "Credencial usada no nó",
   "IF por status configurado",
   "Batching e retry configurados e explicados"
  ]
 },
 independente: {
  cenario: "Você precisa integrar o n8n a um CRM fictício que não tem nó pronto. Documentação: POST /v2/leads (cria; corpo {name, phone, source, campaign, custom:{servico}}); GET /v2/leads?phone=... (busca); PATCH /v2/leads/{id} (atualiza); autenticação Bearer; limite 60 req/min; erros 409 quando o telefone já existe (corpo traz existing_id), 422 com lista de campos inválidos, 401 token inválido. Chegam até 300 leads numa campanha de lançamento.",
  tarefa: "Descreva a configuração completa dos nós HTTP Request (busca, criação, atualização): URLs com expressões, autenticação por credencial, corpos, opções (resposta completa, batching respeitando 60/min, retry), e a lógica para tratar 409 (atualizar o existente), 422 (enviar para revisão) e 401 (alerta). Inclua o JSON do corpo com expressões.",
  criterios: [
   "Credencial Bearer, sem token em campos",
   "Busca antes de criar ou uso do 409 para atualizar (upsert)",
   "Corpo JSON correto com expressões e valores padrão",
   "Batching compatível com 60 req/min e retry só para casos transitórios",
   "Tratamento distinto para 409, 422 e 401"
  ],
  min: 600
 },
 ia: {
  intro: "Peça à IA para converter um curl em configuração do HTTP Request.",
  prompt: "Converta este curl em uma configuração do nó HTTP Request do n8n, usando credencial em vez do token e expressões para os dados vindos do item anterior ($json.nome, $json.telefone, $json.servico): curl -X POST \"https://api.crm-exemplo.com/v2/leads\" -H \"Authorization: Bearer SEU_TOKEN\" -H \"Content-Type: application/json\" -d '{\"name\":\"Maria\",\"phone\":\"5527999990000\",\"custom\":{\"servico\":\"implante\"}}'. Inclua opções recomendadas (batching, retry, resposta completa).",
  validar: [
   "O token foi removido do cabeçalho e movido para credencial?",
   "As expressões estão no formato {{ $json.campo }}?",
   "As opções sugeridas existem no nó (confira na documentação atual do HTTP Request)?"
  ],
  armadilha: "IAs às vezes mantêm o token no cabeçalho \"para facilitar\" e inventam opções que não existem no nó."
 },
 agencia: {
  intro: "Revise nós HTTP Request de automações da agência (com autorização).",
  tarefas: [
   "Procure tokens colados em cabeçalhos/URLs (não copie os valores).",
   "Verifique retry, batching e tratamento de status.",
   "Liste as correções necessárias."
  ],
  entregavel: "relatório de revisão dos nós HTTP com correções."
 },
 erros: [
  ["Token colado no cabeçalho do nó", "Vaza em exportações. Use credencial."],
  ["Sem batching para muitos itens", "429 em massa. Configure lotes e intervalo."],
  ["\"Never Error\" sem tratar status", "Falhas silenciosas."],
  ["Expressão vazia na URL", "404/405. Valide campos antes."],
  ["Montar JSON com aspas manuais", "Quebra com valores que contêm aspas. Use campos ou objeto."]
 ],
 glossario: [
  ["HTTP Request node","Nó do n8n para chamar qualquer API HTTP."],
  ["Import cURL","Recurso que converte um comando curl na configuração do nó."],
  ["Predefined credential","Uso da credencial de um app já suportado no HTTP Request."],
  ["Generic credential","Credencial genérica (Header, Bearer, Basic, OAuth2, Query)."],
  ["Batching","Envio de itens em lotes com intervalo."],
  ["Retry On Fail","Configuração do nó para repetir após falha."],
  ["Full response","Opção que inclui status e cabeçalhos na saída."],
  ["$response","Variável disponível na paginação para ler a resposta anterior."]
 ],
 materiais: [M5_DOCS.n8nhttp, M5_DOCS.n8ncred, M5_DOCS.n8n],
 quiz: [
  {n:1, q:"Quando preferir o HTTP Request a um nó pronto?", o:["Sempre","Quando não há nó, falta operação/campo ou é preciso controle fino da API","Nunca","Só para GET"], c:1, e:"Nós prontos são mais simples quando cobrem a necessidade."},
  {n:2, q:"Após \"Import cURL\", o que fazer com o token que veio no cabeçalho?", o:["Manter","Remover e usar credencial","Colocar na URL","Enviar por e-mail"], c:1, e:"Credenciais ficam criptografadas e não são exportadas."},
  {n:2, q:"300 itens e limite de 60 req/min. Qual configuração?", o:["Nenhuma","Batching (ex.: 1 item por segundo ou lotes com intervalo) e retry para 429","Never Error","Paginação"], c:1, e:"Respeite o ritmo da API."},
  {n:3, q:"Com \"Never Error\" ligado e sem IF de status, o que acontece com respostas 422?", o:["Disparam alerta","Passam como sucesso silenciosamente","Repetem","Param o servidor"], c:1, e:"Trate o status explicitamente."},
  {n:1, q:"Quantas requisições o HTTP Request faz com 50 itens de entrada?", o:["1","50 (uma por item), salvo uso de endpoint em lote","0","100"], c:1, e:"Executa por item."},
  {n:2, q:"Como paginar com a URL \"next\" da resposta anterior?", o:["Não é possível","Opção de paginação com {{ $response.body.paging.next }} e condição de parada","Duplicar o nó 10 vezes","Usar Schedule"], c:1, e:"O nó suporta paginação."}
 ]
};
