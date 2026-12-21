// Módulo 8 — Mercado de Trabalho e Profissionalização · Aulas 1 a 5
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const M8_DOCS = {
  blueprint: ["Meta Blueprint — certificações", "https://www.facebook.com/business/learn/certification", "Certificação oficial"],
  skillshop: ["Google Skillshop — certificações do Google Ads e Analytics", "https://skillshop.withgoogle.com", "Certificação oficial"],
  hubspot: ["HubSpot Academy — certificações gratuitas", "https://academy.hubspot.com", "Certificação oficial"],
  n8ncourses: ["n8n — cursos oficiais", "https://docs.n8n.io/courses/", "Curso oficial"],
  linkedin: ["LinkedIn — Central de Ajuda (perfil e vagas)", "https://www.linkedin.com/help/linkedin", "Documentação oficial"],
  github: ["GitHub Docs — perfil e repositórios", "https://docs.github.com/pt", "Documentação oficial"],
  lgpd: ["LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", "Legislação"],
  cdc: ["Código de Defesa do Consumidor", "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm", "Legislação"],
  mei: ["Portal do Empreendedor (MEI) — gov.br", "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor", "Portal oficial"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m8-l1"] = {
 porque: "você está saindo da formação com um perfil raro: tráfego pago + automação + dados. Saber quais funções existem, o que cada uma exige e onde você se encaixa permite escolher o caminho, montar o portfólio certo e se posicionar com clareza.",
 objetivos: [
  "Diferenciar as funções: gestor de tráfego, analista de performance, analista/engenheiro de automação, marketing ops, RevOps, growth.",
  "Comparar modelos de trabalho: agência, in-house (empresa), freelancer/consultor e produto próprio.",
  "Fazer um mapa de competências e identificar lacunas em relação às vagas desejadas.",
  "Definir um posicionamento profissional e um plano de 90 dias."
 ],
 fundamentos: `
<h3>Funções no mercado</h3>
<table><tr><th>Função</th><th>Foco</th><th>Competências centrais</th><th>Módulos</th></tr>
<tr><td><b>Gestor de tráfego / mídia paga</b></td><td>Planejar, executar e otimizar campanhas</td><td>Meta, Google, criativos, métricas, mensuração</td><td>1, 2, 3</td></tr>
<tr><td><b>Analista de performance</b></td><td>Dados, diagnóstico, relatórios, testes</td><td>Métricas, atribuição, planilhas/SQL, dashboards</td><td>3, 4, 7</td></tr>
<tr><td><b>Analista de automação / marketing ops</b></td><td>Integrações, CRM, fluxos, qualidade de dados</td><td>n8n/Make, APIs, CRM, rastreamento</td><td>4, 5, 6, 7</td></tr>
<tr><td><b>RevOps (operações de receita)</b></td><td>Alinhar marketing, vendas e pós-venda com processos e dados</td><td>CRM, funil, SLA, relatórios de receita</td><td>3, 6, 7</td></tr>
<tr><td><b>Especialista em IA aplicada a atendimento</b></td><td>Assistentes, agentes, avaliação, segurança</td><td>Prompts, RAG, tool use, avaliação, LGPD</td><td>6</td></tr>
<tr><td><b>Growth</b></td><td>Experimentos em todo o funil</td><td>Testes, dados, produto, aquisição</td><td>1–3, 7</td></tr></table>
<p>Seu diferencial: <b>tráfego + automação</b>. A maioria dos gestores de tráfego para no Gerenciador; a maioria dos automatizadores não entende de mídia. Quem conecta os dois resolve o problema de negócio inteiro (Módulo 7).</p>

<h3>Modelos de trabalho</h3>
<table><tr><th>Modelo</th><th>Vantagens</th><th>Desafios</th></tr>
<tr><td>Agência</td><td>Muitos clientes, aprendizado rápido, mentoria</td><td>Volume, prazos, menos profundidade por cliente</td></tr>
<tr><td>In-house</td><td>Profundidade, acesso a dados de vendas, impacto visível</td><td>Um negócio só, possível isolamento técnico</td></tr>
<tr><td>Freelancer/consultor</td><td>Autonomia, preço por valor</td><td>Prospecção, contratos, impostos, instabilidade</td></tr>
<tr><td>Produto/serviço próprio</td><td>Escala</td><td>Risco, investimento</td></tr></table>
<p>Freelancer no Brasil: formalize (MEI quando cabível ou outra natureza jurídica — verifique se sua atividade é permitida no MEI e consulte um contador), contrato escrito, emissão de nota fiscal, reserva financeira.</p>

<h3>Como o mercado avalia</h3>
<ul>
<li><b>Prova de execução</b>: portfólio com casos, números e entregáveis (aula 6) pesa mais que certificados.</li>
<li><b>Certificações oficiais</b> (Meta Blueprint, Google Skillshop, HubSpot Academy) ajudam em filtros e credibilidade.</li>
<li><b>Testes práticos</b>: diagnóstico de conta, montar estrutura de campanha, construir um fluxo, analisar dados (aula 7).</li>
<li><b>Comunicação</b>: explicar decisões com clareza para quem não é técnico.</li>
</ul>

<h3>Remuneração</h3>
<p>Varia muito por região, senioridade, modelo e porte da empresa. Pesquise com dados atuais: vagas publicadas com faixa salarial, pesquisas salariais de mercado, comunidades profissionais e conversas com profissionais da área. Evite confiar em números de redes sociais sem fonte.</p>`,
 funcionamento: `
<h3>Mapa de competências</h3>
<p>Liste as competências de cada vaga-alvo (das descrições reais), dê a si mesmo uma nota de 0 a 3 (0 = não sei; 1 = conheço; 2 = executo com apoio; 3 = executo sozinho e explico) e compare com a exigência. As maiores lacunas em competências exigidas viram o plano de estudo e de portfólio.</p>
<h3>Posicionamento</h3>
<p>Uma frase clara vale mais que uma lista de ferramentas: \"Gestor de tráfego e automação para negócios de serviços: anúncios que geram leads qualificados e operação que transforma leads em vendas medidas\". Ela orienta portfólio, LinkedIn, propostas e entrevistas.</p>
<h3>Plano de 90 dias</h3>
<p>30 dias: portfólio com 2 casos + certificações-chave. 60 dias: candidaturas/prospecção semanais e networking. 90 dias: primeira posição/cliente e feedback para ajustar.</p>`,
 labsFund: [{n:"js", h:380, code:`// Mapa de competências: sua nota (0–3) × exigência da vaga (0–3). Altere as notas!
const competencias = [
  { nome: "Meta Ads (estrutura, públicos, criativos)", minha: 2, vaga: 3 },
  { nome: "Google Ads (Pesquisa, PMax, lances)",      minha: 2, vaga: 3 },
  { nome: "Mensuração (Pixel, CAPI, GA4, GTM)",       minha: 2, vaga: 3 },
  { nome: "Métricas e unit economics",                minha: 3, vaga: 2 },
  { nome: "n8n / Make",                               minha: 2, vaga: 2 },
  { nome: "CRM e funil",                              minha: 2, vaga: 2 },
  { nome: "IA aplicada (prompts, agentes)",           minha: 1, vaga: 1 },
  { nome: "SQL / planilhas avançadas",                minha: 1, vaga: 2 },
  { nome: "Comunicação e relatórios",                 minha: 2, vaga: 3 }
];
const lacunas = competencias.map(c => ({ ...c, lacuna: c.vaga - c.minha })).filter(c => c.lacuna > 0).sort((a, b) => b.lacuna - a.lacuna || b.vaga - a.vaga);
const prontidao = competencias.reduce((s, c) => s + Math.min(c.minha, c.vaga), 0) / competencias.reduce((s, c) => s + c.vaga, 0);
console.log("Prontidão para a vaga:", (prontidao * 100).toFixed(0) + "%");
console.table(lacunas.map(l => ({ competência: l.nome, lacuna: l.lacuna, ação: l.lacuna >= 2 ? "estudo + projeto de portfólio" : "praticar + evidência" })));`}],
 diagrama: {tipo:"arvore", titulo:"Seu perfil: tráfego + automação", niveis:[
  [["Posicionamento","resolver aquisição → receita"]],
  [["Mídia","Meta, Google, criativos"],["Dados","métricas, atribuição, SQL"],["Automação","n8n, CRM, WhatsApp, IA"]],
  [["Prova","portfólio · certificações · testes práticos"]]
 ]},
 demo: {
  intro: "Análise de 3 vagas reais (anonimizadas) e montagem do plano de 90 dias.",
  ambiente: "Planilha de carreira (simulada)",
  passos: [
   {tela:"Vaga A · Analista de Performance Pleno (agência)", campos:[["Exigências","Meta/Google avançado, GA4/GTM, Looker, relatórios a clientes"],["Diferenciais","n8n, CRM"]], narracao:"Seu perfil cobre exigências e diferenciais."},
   {tela:"Vaga B · Marketing Ops (empresa SaaS)", campos:[["Exigências","HubSpot, automações, integrações por API, qualidade de dados, SQL"],["Diferenciais","mídia paga"]], narracao:"Foco em CRM e dados."},
   {tela:"Mapa de competências", campos:[["Prontidão A","81%"],["Prontidão B","69%"],["Maiores lacunas","SQL avançado, apresentações a clientes",true]], narracao:"As lacunas viram estudo e portfólio."},
   {tela:"Plano de 90 dias", campos:[["Dias 1–30","2 casos de portfólio (projetos M1 e M7) + Google Ads Search + Meta Blueprint"],["Dias 31–60","5 candidaturas/semana + 3 conversas de networking/semana"],["Dias 61–90","entrevistas, testes práticos, ajustes"]], narracao:"Metas semanais mensuráveis."}
  ],
  videos: [{t:"Meta Blueprint — certificações", url:"https://www.facebook.com/business/learn/certification", nota:"Certificação oficial"},{t:"Google Skillshop — certificações", url:"https://skillshop.withgoogle.com", nota:"Certificação oficial"},{t:"HubSpot Academy — certificações", url:"https://academy.hubspot.com", nota:"Certificação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Lista de ferramentas × posicionamento", html:`<p>Antes: \"Meta Ads | Google Ads | n8n | Make | HubSpot | ChatGPT | Canva\". Depois: \"Ajudo clínicas e escolas a transformar anúncios em agendamentos medidos: campanhas, atendimento automatizado e relatório de custo por cliente\". O segundo gera conversas; o primeiro, comparação de preço.</p>`},
  {t:"Exemplo 2 — Agência como escola", html:`<p>Um profissional júnior passou 18 meses numa agência com 15 clientes de segmentos diferentes, documentando cada aprendizado. Saiu com portfólio forte para in-house sênior. Escolha o modelo também pelo que ele te ensina.</p>`},
  {t:"Exemplo 3 — Lacuna transformada em projeto", html:`<p>A lacuna era SQL. Em vez de só fazer curso, o candidato montou o relatório de receita do Módulo 7 com dados fictícios e publicou o passo a passo — e esse projeto foi o assunto principal da entrevista.</p>`}
 ],
 guiada: {
  intro: "Faça seu mapeamento de carreira.",
  passos: [
   "Escolha 3 vagas reais (LinkedIn, Gupy, sites de agências) para funções diferentes e copie as exigências.",
   "Preencha o mapa de competências no console da aba Funcionamento para cada vaga.",
   "Escreva sua frase de posicionamento.",
   "Escolha o modelo de trabalho para os próximos 12 meses e justifique.",
   "Escolha 2–3 certificações oficiais prioritárias.",
   "Monte o plano de 90 dias com metas semanais."
  ],
  check: [
   "3 vagas analisadas",
   "Mapa de competências preenchido",
   "Frase de posicionamento escrita",
   "Modelo de trabalho escolhido",
   "Certificações escolhidas",
   "Plano de 90 dias montado"
  ]
 },
 independente: {
  cenario: "Você concluiu a formação e tem os projetos dos Módulos 1 a 7 (com dados fictícios) e experiência na agência onde trabalha. Quer, em 6 meses, estar numa posição de \"tráfego + automação\" (ou atender clientes próprios com esse serviço).",
  tarefa: "Escreva seu plano de carreira: funções-alvo (com 3 vagas reais analisadas), mapa de competências e lacunas, posicionamento, modelo de trabalho, certificações, portfólio (quais casos), rotina semanal de busca/prospecção, metas mensuráveis e riscos. Se a opção for freelancer, inclua formalização, contrato e precificação (aula 2).",
  criterios: [
   "Funções e vagas reais analisadas",
   "Lacunas priorizadas com ações concretas",
   "Posicionamento claro e coerente com o portfólio",
   "Metas semanais mensuráveis",
   "Riscos e plano B"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA como orientadora de carreira — com dados reais.",
  prompt: "Atue como recrutador especializado em marketing digital e automação no Brasil. Com base nestas 3 descrições de vaga (cole) e no meu mapa de competências (cole), aponte: lacunas críticas, como demonstrar cada competência no portfólio, perguntas prováveis na entrevista e como devo me posicionar. Não invente faixas salariais; diga onde pesquisá-las.",
  validar: [
   "As lacunas apontadas aparecem de fato nas vagas?",
   "As sugestões de portfólio usam seus projetos da formação?",
   "A IA inventou números de salário? Descarte e pesquise em fontes reais."
  ],
  armadilha: "IAs inventam faixas salariais e tendências de mercado. Use dados de vagas e pesquisas com fonte."
 },
 agencia: {
  intro: "Converse sobre carreira na agência.",
  tarefas: [
   "Peça feedback ao gestor sobre suas competências (use o mapa).",
   "Proponha assumir uma frente nova (ex.: automação de leads de um cliente).",
   "Combine metas de desenvolvimento para 90 dias."
  ],
  entregavel: "plano de desenvolvimento acordado com o gestor."
 },
 erros: [
  ["Posicionar-se por lista de ferramentas", "Vira comparação de preço. Posicione-se pelo problema que resolve."],
  ["Só fazer cursos, sem provas", "Mercado contrata evidência de execução."],
  ["Ignorar formalização como freelancer", "Riscos fiscais e contratuais."],
  ["Acreditar em números de salário sem fonte", "Expectativas erradas."],
  ["Não ter metas semanais", "A busca se arrasta."]
 ],
 glossario: [
  ["Marketing ops","Função que cuida de sistemas, dados e processos de marketing."],
  ["RevOps","Operações de receita: alinhamento de marketing, vendas e sucesso do cliente."],
  ["Posicionamento","Como você descreve o problema que resolve e para quem."],
  ["Mapa de competências","Comparação entre suas habilidades e as exigidas pelas vagas."],
  ["In-house","Trabalhar dentro da empresa (não em agência)."],
  ["MEI","Microempreendedor Individual (verificar atividades permitidas)."]
 ],
 materiais: [M8_DOCS.blueprint, M8_DOCS.skillshop, M8_DOCS.hubspot, M8_DOCS.n8ncourses, M8_DOCS.mei],
 quiz: [
  {n:1, q:"Qual é o diferencial de quem domina tráfego + automação?", o:["Saber mais ferramentas","Resolver o problema completo: do anúncio à venda medida","Ser mais barato","Não precisar de dados"], c:1, e:"Conecta mídia, processo e receita."},
  {n:2, q:"O que mais pesa numa contratação técnica de marketing?", o:["Quantidade de cursos","Provas de execução (portfólio, testes práticos) e comunicação","Seguidores","Ferramentas pagas"], c:1, e:"Evidência acima de certificado."},
  {n:1, q:"Qual a melhor frase de posicionamento?", o:["Meta | Google | n8n | Make","Ajudo negócios de serviços a transformar anúncios em clientes medidos, com campanhas e atendimento automatizado","Gestor de tráfego top","Faço de tudo"], c:1, e:"Problema + público + resultado."},
  {n:2, q:"Onde pesquisar remuneração?", o:["Posts virais","Vagas com faixa salarial, pesquisas de mercado e conversas com profissionais","Inventar","IA"], c:1, e:"Dados com fonte."},
  {n:3, q:"Lacuna grande em SQL para uma vaga de marketing ops. Melhor ação?", o:["Ignorar","Estudar e criar um projeto de portfólio que use SQL (ex.: relatório de receita)","Mentir no currículo","Desistir da vaga"], c:1, e:"Lacuna vira evidência."},
  {n:2, q:"Como freelancer no Brasil, é essencial:", o:["Trabalhar sem contrato","Formalizar, ter contrato escrito, emitir nota e consultar um contador","Cobrar só por WhatsApp","Não declarar"], c:1, e:"Proteção jurídica e fiscal."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m8-l2"] = {
 porque: "bons projetos começam com bons diagnósticos e propostas claras. Briefing bem feito evita retrabalho; diagnóstico com números gera confiança; proposta com escopo e premissas evita conflitos — e permite cobrar pelo valor entregue.",
 objetivos: [
  "Conduzir um briefing completo (negócio, oferta, funil, dados, acessos, metas, restrições).",
  "Fazer um diagnóstico inicial (auditoria rápida) e apresentar oportunidades com números.",
  "Escrever uma proposta com escopo, entregáveis, cronograma, premissas, exclusões e investimento.",
  "Escolher modelos de precificação e cláusulas essenciais de contrato."
 ],
 fundamentos: `
<h3>Briefing: as perguntas que importam</h3>
<table><tr><th>Bloco</th><th>Perguntas</th></tr>
<tr><td>Negócio</td><td>O que vende, para quem, onde, diferenciais, sazonalidade, concorrentes</td></tr>
<tr><td>Economia</td><td>Ticket, margem, recorrência/LTV, capacidade de atendimento (Módulo 3)</td></tr>
<tr><td>Funil</td><td>Como o lead vira venda hoje; taxas; quem atende; tempo de contato</td></tr>
<tr><td>Histórico</td><td>O que já foi feito em mídia; resultados; o que funcionou e não funcionou</td></tr>
<tr><td>Dados e ferramentas</td><td>Contas de anúncio, Pixel/CAPI, GA4, CRM, WhatsApp, site, automações</td></tr>
<tr><td>Metas</td><td>Resultado de negócio esperado, prazo, verba</td></tr>
<tr><td>Restrições</td><td>Políticas do setor, conselho de classe, LGPD, aprovações, marca</td></tr>
<tr><td>Pessoas</td><td>Decisor, responsável no dia a dia, quem aprova criativos</td></tr></table>

<h3>Diagnóstico inicial</h3>
<p>Com acessos de leitura: auditoria rápida (checklist do M7-L9) + números (custo por venda atual, cobertura de origem, tempo até contato). Apresente: 3–5 achados principais com evidência, impacto estimado (faixa) e o plano proposto. Um bom diagnóstico já é uma entrega de valor — e o melhor argumento de venda.</p>

<h3>Proposta</h3>
<ol>
<li><b>Contexto e objetivo</b> (no idioma do cliente: vendas, agendamentos, custo por cliente).</li>
<li><b>Diagnóstico resumido</b>.</li>
<li><b>Escopo</b>: o que está incluído (canais, número de campanhas, criativos, automações, relatórios, reuniões).</li>
<li><b>Fora do escopo</b>: o que não está (produção de vídeo, site, atendimento, verba de mídia, ferramentas pagas).</li>
<li><b>Entregáveis e cronograma</b> (fases do M7-L1).</li>
<li><b>Premissas</b>: acessos no prazo, aprovação de criativos em X dias, equipe de atendimento, verba mínima.</li>
<li><b>Métricas e metas</b> com cenários (não garantias).</li>
<li><b>Investimento e modelo de cobrança</b>.</li>
<li><b>Responsabilidades do cliente</b> e próximos passos.</li>
</ol>

<h3>Modelos de precificação</h3>
<table><tr><th>Modelo</th><th>Quando</th><th>Cuidado</th></tr>
<tr><td>Fee mensal fixo</td><td>Gestão contínua com escopo definido</td><td>Controlar escopo (horas estimadas)</td></tr>
<tr><td>% da verba</td><td>Contas grandes de mídia</td><td>Incentivo a aumentar verba, não resultado</td></tr>
<tr><td>Projeto (setup)</td><td>Implantações: rastreamento, CRM, automações</td><td>Escopo fechado e critérios de aceite</td></tr>
<tr><td>Fixo + variável por resultado</td><td>Quando o resultado é medível e o cliente controla o atendimento</td><td>Definir métrica, fonte da verdade e limites</td></tr></table>
<p>Base de cálculo: horas estimadas × custo/hora (incluindo impostos, ferramentas e tempo não faturável) + margem, comparado ao valor gerado ao cliente.</p>

<h3>Contrato: cláusulas essenciais</h3>
<ul>
<li>Escopo, prazos, valores, reajuste, forma de pagamento.</li>
<li>Propriedade das contas e ativos (cliente) e entrega de acessos/arquivos no encerramento.</li>
<li>Responsabilidade sobre verba de mídia e conteúdo aprovado.</li>
<li>Proteção de dados (LGPD): papéis (cliente controlador, agência operadora), segurança, incidentes, suboperadores.</li>
<li>Confidencialidade, prazo de aviso para rescisão, foro.</li>
<li>Sem promessa de resultado garantido.</li>
</ul>
<p>Para contratos, use modelos revisados por advogado.</p>`,
 funcionamento: `
<h3>Do briefing à proposta</h3>
<p>Briefing (1–2 h) → acessos de leitura → diagnóstico (2–6 h) → reunião de apresentação do diagnóstico → proposta em até 48 h → ajustes → contrato → onboarding (aula 3). Cobrar pelo diagnóstico aprofundado é comum em consultoria; diagnóstico rápido gratuito pode ser estratégia comercial.</p>
<h3>Escopo e \"scope creep\"</h3>
<p>Pedidos fora do escopo (\"faz só um site rapidinho?\") consomem margem e atrasam o essencial. Registre pedidos, avalie, e trate como aditivo ou troca de prioridade — por escrito.</p>
<h3>Expectativas</h3>
<p>Cenários com premissas (M3-L3) protegem a relação: \"com verba de R$ 6 mil, taxa de contato de 70% e fechamento de 25%, a faixa esperada é de 12 a 20 vendas a partir do 3º mês\".</p>`,
 labsFund: [{n:"js", h:360, code:`// Precificação de um serviço mensal de tráfego + automação (ajuste os números)
const horasPorMes = { campanhas: 14, criativos_briefing: 4, automacoes_manutencao: 6, relatorio_reuniao: 6, gestao_comunicacao: 4 };
const custoHoraBase = 60;          // R$ — seu custo/hora desejado (vida + reserva)
const naoFaturavel = 0.30;         // 30% do tempo em atividades não faturáveis (prospecção, estudo, administração)
const impostos = 0.06;             // alíquota estimada (consulte seu contador)
const ferramentas = 150;           // R$/mês rateado (n8n, CRM, Looker connectors...)
const margem = 0.25;

const horas = Object.values(horasPorMes).reduce((a, b) => a + b, 0);
const custoHoraReal = custoHoraBase / (1 - naoFaturavel);
const custo = horas * custoHoraReal + ferramentas;
const preco = custo * (1 + margem) / (1 - impostos);
console.log({ horas, custoHoraReal: custoHoraReal.toFixed(2), custoMensal: custo.toFixed(2), precoSugerido: Math.ceil(preco / 50) * 50 });

// Comparação com o valor gerado (premissas do cliente)
const vendasExtras = 6, lucroPorVenda = 2160;
console.log("Valor estimado gerado ao cliente/mês: R$", vendasExtras * lucroPorVenda, "→ preço representa", (preco / (vendasExtras * lucroPorVenda) * 100).toFixed(0) + "% do valor");`}],
 diagrama: {tipo:"fluxo", titulo:"Do primeiro contato ao contrato", nos:[["Briefing","negócio, economia, funil, dados"],["Acessos de leitura",""],["Diagnóstico","achados + impacto"],["Proposta","escopo, premissas, investimento"],["Contrato","ativos, LGPD, rescisão"],["Onboarding","aula 3"]]},
 demo: {
  intro: "Diagnóstico e proposta para uma clínica fictícia.",
  ambiente: "Documentos de pré-venda (simulados)",
  passos: [
   {tela:"Briefing (resumo)", campos:[["Negócio","implantes e alinhadores, 2 unidades"],["Economia","ticket R$ 4.800, margem 45%"],["Funil","leads por formulário, recepção liga no dia seguinte"],["Meta","+40% avaliações em 90 dias"]], narracao:"Informações que guiam tudo."},
   {tela:"Diagnóstico (achados)", campos:[["1","Pixel só com PageView; sem CAPI"],["2","Contato em ~20 h; 45% não atendidos",true],["3","Página genérica, mobile lento"],["Impacto","faixa: +30% a +60% de avaliações com a mesma verba"]], narracao:"Achados com evidência e impacto."},
   {tela:"Proposta · Escopo", campos:[["Incluído","Meta + Google, 6 criativos/mês (briefing), CAPI, integração CRM + WhatsApp, SLA, relatório mensal"],["Fora","produção de vídeo, desenvolvimento de site, atendimento"],["Premissas","acessos em 3 dias, aprovação em 48 h, recepção segue SLA"]], narracao:"Escopo e premissas evitam conflitos."},
   {tela:"Proposta · Investimento", campos:[["Setup (mês 1)","implantação de rastreamento e automação"],["Mensal","gestão + manutenção"],["Mídia","paga pelo cliente diretamente às plataformas"]], narracao:"Separar setup, fee e verba."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — Proposta sem premissas", html:`<p>A agência prometeu \"dobrar os pacientes\". O cliente demorou 3 semanas para liberar acessos e a recepção não atendia leads. Sem premissas escritas, a culpa caiu na agência. Propostas com premissas e responsabilidades protegem as duas partes.</p>`},
  {t:"Exemplo 2 — Diagnóstico que vendeu", html:`<p>Em 4 horas de diagnóstico, o profissional mostrou que 38% dos leads nunca eram contatados e calculou o impacto. O cliente contratou o projeto de automação antes mesmo da gestão de mídia.</p>`},
  {t:"Exemplo 3 — Scope creep", html:`<p>\"Já que está aí, faz um e-mail marketing semanal?\" Resposta profissional: \"Posso incluir como aditivo (X horas/mês, R$ Y) ou trocamos pela produção de relatório quinzenal. Qual prefere?\"</p>`}
 ],
 guiada: {
  intro: "Prepare seu kit de pré-venda.",
  passos: [
   "Escreva seu roteiro de briefing com as perguntas dos 8 blocos.",
   "Faça um briefing simulado (com colega ou IA no papel de cliente) e registre as respostas.",
   "Escreva o diagnóstico (3–5 achados com evidência e impacto).",
   "Monte a proposta com os 9 itens.",
   "Use a calculadora da aba Funcionamento para precificar e compare com o valor gerado.",
   "Liste as cláusulas essenciais do seu contrato (para revisão jurídica)."
  ],
  check: [
   "Roteiro de briefing",
   "Briefing simulado registrado",
   "Diagnóstico escrito",
   "Proposta completa",
   "Precificação calculada",
   "Cláusulas listadas"
  ]
 },
 independente: {
  cenario: "Uma rede fictícia de 2 escolas de idiomas procura você: \"queremos mais matrículas com anúncios e um robô no WhatsApp\". Investe R$ 8.000/mês em Meta com outra agência, não tem CRM (planilha), 2 consultoras atendem pelo celular. Ticket R$ 3.600/ano, margem 60%. Querem começar em 15 dias.",
  tarefa: "Escreva: roteiro de briefing específico, diagnóstico preliminar (com hipóteses a confirmar), proposta completa (escopo por fases, fora do escopo, premissas, cronograma, metas em cenários, investimento com modelo escolhido e justificativa) e as cláusulas contratuais essenciais (inclusive propriedade de contas e LGPD).",
  criterios: [
   "Briefing cobre economia, funil, dados e restrições",
   "Diagnóstico com hipóteses e impacto",
   "Escopo/fora do escopo/premissas claros",
   "Metas em cenários sem garantia",
   "Precificação fundamentada e cláusulas essenciais"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA no papel de cliente difícil para treinar o briefing.",
  prompt: "Faça o papel do dono de uma escola de idiomas que quer 'mais matrículas e um robô no WhatsApp', é impaciente, acha marketing caro e não sabe seus números. Responda minhas perguntas de briefing de forma realista (às vezes vaga, às vezes contraditória). Depois de 10 perguntas, avalie meu briefing: o que faltou perguntar e o que eu poderia ter explorado melhor.",
  validar: [
   "Você conseguiu levantar ticket, margem, taxas do funil e capacidade de atendimento?",
   "Anotou premissas e restrições?",
   "Use a avaliação para melhorar o roteiro."
  ],
  armadilha: "Cuidado para não aceitar respostas vagas (\"vendemos bem\"): transforme em números."
 },
 agencia: {
  intro: "Participe da pré-venda na agência (com autorização).",
  tarefas: [
   "Acompanhe um briefing real e anote as perguntas que faltaram.",
   "Ajude a preparar um diagnóstico.",
   "Revise um modelo de proposta da agência com os 9 itens."
  ],
  entregavel: "sugestões de melhoria para o processo de pré-venda."
 },
 erros: [
  ["Proposta sem fora do escopo e premissas", "Conflitos e retrabalho."],
  ["Prometer resultado garantido", "Risco jurídico e de reputação."],
  ["Precificar só pelo concorrente", "Margem negativa."],
  ["Contas criadas no nome da agência", "Problemas na saída do cliente."],
  ["Ignorar LGPD no contrato", "Responsabilidades indefinidas."]
 ],
 glossario: [
  ["Briefing","Levantamento de informações do cliente."],
  ["Diagnóstico","Análise inicial com achados e oportunidades."],
  ["Escopo","O que está incluído no serviço."],
  ["Premissas","Condições assumidas para que o plano funcione."],
  ["Scope creep","Aumento do escopo sem ajuste de prazo/preço."],
  ["Fee","Valor fixo cobrado pela gestão."],
  ["Aditivo","Alteração contratual para incluir serviços."]
 ],
 materiais: [M8_DOCS.lgpd, M8_DOCS.cdc, M8_DOCS.mei],
 quiz: [
  {n:1, q:"Qual informação do briefing é essencial para definir metas de mídia?", o:["Cor da marca","Ticket, margem e taxas do funil","Número de seguidores","Logotipo"], c:1, e:"Economia define CPA/CPL aceitáveis."},
  {n:2, q:"Por que listar o que está fora do escopo?", o:["Burocracia","Evitar expectativas erradas e scope creep","Para cobrar mais","Exigência legal"], c:1, e:"Clareza protege a relação."},
  {n:2, q:"Qual modelo de cobrança tem incentivo desalinhado se mal usado?", o:["Fee fixo","% da verba (incentiva aumentar verba, não resultado)","Projeto","Nenhum"], c:1, e:"Avalie incentivos."},
  {n:1, q:"Quem deve ser o proprietário das contas de anúncios e ativos?", o:["A agência","O cliente","O gestor pessoalmente","Ninguém"], c:1, e:"Governança (M1-L1)."},
  {n:3, q:"O cliente pede um site \"rapidinho\" fora do escopo. Resposta profissional?", o:["Fazer de graça","Oferecer aditivo ou troca de prioridade, por escrito","Recusar sem explicar","Fazer e cobrar depois sem avisar"], c:1, e:"Gestão de escopo."},
  {n:2, q:"Como apresentar metas na proposta?", o:["Garantias","Cenários com premissas","Sem números","O dobro do esperado"], c:1, e:"Expectativas realistas."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m8-l3"] = {
 porque: "o que diferencia o profissional confiável não é um dia brilhante, é a constância: checklists, rotinas e priorização que fazem nada importante ser esquecido em 10 clientes ao mesmo tempo. Isso também evita esgotamento.",
 objetivos: [
  "Montar rotinas diárias, semanais e mensais por cliente com checklists.",
  "Fazer onboarding e offboarding de clientes com segurança.",
  "Priorizar com matriz de urgência × impacto e gerenciar capacidade (horas).",
  "Usar uma ferramenta de gestão de tarefas e registrar mudanças."
 ],
 fundamentos: `
<h3>Rotinas (consolidando a formação)</h3>
<table><tr><th>Frequência</th><th>Tarefas</th></tr>
<tr><td>Diária (por cliente, 10–15 min)</td><td>Gasto × orçamento, reprovações, eventos de conversão chegando, alertas de automação, leads sem dono</td></tr>
<tr><td>Semanal</td><td>Termos de pesquisa, criativos e fadiga, funil e SLA, pendências de automação, relatório curto</td></tr>
<tr><td>Mensal</td><td>Relatório integrado, unit economics, testes, plano do mês seguinte, revisão de acessos</td></tr>
<tr><td>Trimestral</td><td>Calibração de score, revisão de eventos/estrutura, atualização de versões (n8n), revisão de contrato e metas</td></tr></table>

<h3>Onboarding de cliente (checklist)</h3>
<ol><li>Contrato e proposta assinados; responsáveis definidos.</li><li>Acessos via portfólio/MCC/usuários (sem senhas compartilhadas) — M1-L1, M2-L1.</li><li>Auditoria completa e linha de base dos números (antes).</li><li>Plano dos primeiros 30 dias e calendário de reuniões.</li><li>Documentação inicial (README do cliente: contas, ferramentas, contatos, regras do setor).</li><li>Canal de comunicação oficial.</li></ol>

<h3>Offboarding</h3>
<p>Entrega de documentação e exports; transferência de automações (ou desligamento planejado); remoção de acessos da agência; revogação de credenciais; confirmação por escrito. Fazer bem o offboarding protege a reputação e cumpre a LGPD.</p>

<h3>Priorização</h3>
<table><tr><th></th><th>Impacto alto</th><th>Impacto baixo</th></tr>
<tr><td><b>Urgente</b></td><td>Fazer agora (rastreamento quebrado, leads perdidos)</td><td>Resolver rápido ou delegar</td></tr>
<tr><td><b>Não urgente</b></td><td>Agendar (conversões offline, testes)</td><td>Questionar/eliminar</td></tr></table>
<p>O trabalho de maior valor (melhorias estruturais) quase nunca é urgente — reserve blocos na agenda para ele.</p>

<h3>Capacidade</h3>
<p>Some as horas mensais por cliente (escopo) e compare com suas horas disponíveis (descontando tempo não faturável). Acima de ~85% de ocupação, a qualidade cai e os imprevistos viram atraso.</p>

<h3>Ferramentas</h3>
<p>Gestor de tarefas (ClickUp, Asana, Trello, Notion), calendário com blocos, modelos de checklist por rotina, registro de mudanças por cliente (data, o quê, por quê, resultado esperado).</p>`,
 funcionamento: `
<h3>Por que checklists funcionam</h3>
<p>Em atividades repetitivas e com muitos detalhes, a memória falha — especialmente com vários clientes. Checklists reduzem esquecimentos (ex.: \"conferir se eventos de conversão chegaram\") e permitem delegar com qualidade.</p>
<h3>Registro de mudanças</h3>
<p>Ligado aos diagnósticos (M3-L9): quando o resultado muda, o registro diz o que foi alterado e quando — e evita mexer em várias coisas ao mesmo tempo.</p>
<h3>Sustentabilidade</h3>
<p>Alertas 24/7 não significam estar disponível 24/7. Defina plantão, níveis de gravidade e horários com os clientes; automação e monitoramento existem para você não precisar vigiar tudo manualmente.</p>`,
 labsFund: [{n:"js", h:340, code:`// Capacidade mensal: horas de escopo por cliente × horas disponíveis
const horasDisponiveis = 22 * 8 * 0.70;   // dias úteis × horas × parte faturável (30% para prospecção/estudo/admin)
const clientes = [
  { nome: "Clínica Sorriso", horas: 34 }, { nome: "Escola Fluent", horas: 28 }, { nome: "Imobiliária Horizonte", horas: 30 },
  { nome: "Loja de móveis", horas: 18 },  { nome: "Academia",       horas: 16 }
];
const total = clientes.reduce((s, c) => s + c.horas, 0);
const ocupacao = total / horasDisponiveis;
console.log("Horas faturáveis disponíveis:", horasDisponiveis.toFixed(0), "· Escopo total:", total, "· Ocupação:", (ocupacao * 100).toFixed(0) + "%");
console.log(ocupacao > 0.85 ? "ALERTA: acima de 85% — risco de queda de qualidade. Renegociar escopo, delegar ou não aceitar novo cliente." : "Capacidade saudável.");
console.log("Cabe mais um cliente de 20 h?", (total + 20) / horasDisponiveis <= 0.85 ? "sim" : "não");`}],
 diagrama: {tipo:"fluxo", titulo:"Ciclo de gestão de um cliente", nos:[["Onboarding","acessos, linha de base, plano"],["Rotina diária","saúde"],["Rotina semanal","otimização"],["Rotina mensal","relatório e plano"],["Trimestral","revisões"],["Offboarding","entrega e revogação"]]},
 demo: {
  intro: "Organização da semana de um profissional com 5 clientes.",
  ambiente: "Gestor de tarefas + calendário (simulado)",
  passos: [
   {tela:"Modelos de checklist", campos:[["Diário","5 itens por cliente (15 min)"],["Semanal","10 itens"],["Mensal","relatório + plano"]], narracao:"Rotinas repetíveis e delegáveis."},
   {tela:"Calendário", campos:[["9h–10h30","rotinas diárias de todos os clientes"],["Ter/Qui 14h–17h","bloco de melhorias estruturais",true],["Sex 15h","registro de mudanças e planejamento"]], narracao:"Tempo protegido para o trabalho importante."},
   {tela:"Quadro de tarefas", campos:[["Urgente + alto impacto","evento Lead parou de chegar (Escola)"],["Agendado","conversões offline (Clínica)"],["Eliminar","relatório extra que ninguém lê"]], narracao:"Prioridade pelo impacto."},
   {tela:"Capacidade", campos:[["Ocupação","82%"],["Decisão","novo cliente só com ajuste de escopo de outro"]], narracao:"Dizer não também é profissionalismo."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — O evento que parou numa sexta", html:`<p>Com a rotina diária \"eventos chegando?\", um Pixel quebrado após atualização do site foi detectado na segunda às 9h, não 3 semanas depois. A conferência leva 1 minuto.</p>`},
  {t:"Exemplo 2 — Offboarding malfeito", html:`<p>Uma agência saiu e deixou automações rodando com suas credenciais: leads continuavam indo para o CRM antigo. Checklist de offboarding resolve: transferir/desligar, revogar, documentar.</p>`},
  {t:"Exemplo 3 — 110% de ocupação", html:`<p>Um freelancer aceitou o 9º cliente. Relatórios atrasaram, dois clientes cancelaram. Com controle de capacidade, teria renegociado escopos ou recusado.</p>`}
 ],
 guiada: {
  intro: "Monte seu sistema de trabalho.",
  passos: [
   "Escreva os checklists diário, semanal, mensal e trimestral (consolidando os módulos).",
   "Escreva os checklists de onboarding e offboarding.",
   "Configure um gestor de tarefas com os modelos de checklist.",
   "Bloqueie na agenda o tempo para melhorias estruturais.",
   "Rode a calculadora de capacidade com seus clientes (ou fictícios).",
   "Crie o modelo de registro de mudanças."
  ],
  check: [
   "Checklists de rotina",
   "Onboarding e offboarding",
   "Gestor de tarefas configurado",
   "Blocos na agenda",
   "Capacidade calculada",
   "Registro de mudanças"
  ]
 },
 independente: {
  cenario: "Você assume 6 clientes de uma vez numa agência fictícia (2 clínicas, 1 escola, 1 imobiliária, 1 e-commerce, 1 B2B), cada um com contrato de gestão de mídia e 3 deles com automações. Não há documentação, os acessos estão bagunçados e dois clientes estão insatisfeitos.",
  tarefa: "Escreva o plano das suas primeiras 4 semanas: onboarding de cada cliente (prioridade por risco), rotinas, calendário semanal, critérios de priorização, cálculo de capacidade e o que fazer se passar de 85%, registro de mudanças e comunicação inicial com os insatisfeitos.",
  criterios: [
   "Priorização por risco (acessos, rastreamento, insatisfação)",
   "Rotinas e calendário realistas",
   "Capacidade calculada com decisão",
   "Onboarding com governança de acessos",
   "Comunicação com clientes insatisfeitos"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para revisar seus checklists.",
  prompt: "Revise meus checklists de rotina diária, semanal e mensal para gestão de tráfego + automação de vários clientes (cole). Aponte itens faltando (mensuração, segurança, LGPD, automações), itens que podem ser automatizados com alertas e o tempo estimado de cada rotina.",
  validar: [
   "Os itens sugeridos fazem sentido para seus clientes?",
   "O tempo total cabe na sua capacidade?",
   "Quais itens você vai automatizar com n8n (Módulo 5)?"
  ],
  armadilha: "Checklists longos demais deixam de ser usados. Mantenha o essencial."
 },
 agencia: {
  intro: "Proponha padronização de rotinas na agência.",
  tarefas: [
   "Compare como cada profissional faz a rotina.",
   "Proponha checklists padrão.",
   "Sugira 2 automações de alerta que substituam conferências manuais."
  ],
  entregavel: "proposta de padrão de rotinas e alertas."
 },
 erros: [
  ["Rotina na memória", "Esquecimentos com vários clientes."],
  ["Só fazer o urgente", "Melhorias estruturais nunca acontecem."],
  ["Aceitar clientes acima da capacidade", "Queda de qualidade e churn."],
  ["Offboarding sem revogar acessos", "Riscos de segurança e LGPD."],
  ["Não registrar mudanças", "Diagnósticos impossíveis."]
 ],
 glossario: [
  ["Onboarding / offboarding","Entrada / saída organizada de um cliente."],
  ["Checklist","Lista de verificação para rotinas."],
  ["Capacidade","Horas disponíveis para atender o escopo."],
  ["Ocupação","Horas de escopo ÷ horas disponíveis."],
  ["Registro de mudanças","Histórico de alterações com data e motivo."],
  ["Churn","Perda de clientes."]
 ],
 materiais: [],
 quiz: [
  {n:1, q:"Qual item é típico da rotina diária?", o:["Calibrar score","Conferir se eventos de conversão estão chegando","Revisar contrato","Recalcular LTV"], c:1, e:"Saúde diária."},
  {n:2, q:"Ocupação de 95% indica:", o:["Eficiência máxima saudável","Risco de queda de qualidade; renegociar escopo ou recusar novos clientes","Ociosidade","Nada"], c:1, e:"Margem para imprevistos."},
  {n:2, q:"Melhorias estruturais (ex.: conversões offline) devem:", o:["Esperar sobrar tempo","Ter blocos reservados na agenda","Ser evitadas","Ser feitas à noite"], c:1, e:"Importante e não urgente."},
  {n:1, q:"O que é essencial no offboarding?", o:["Apagar tudo","Entregar documentação, transferir/desligar automações e revogar acessos","Manter acesso por precaução","Nada"], c:1, e:"Segurança e reputação."},
  {n:3, q:"Você assume 6 clientes sem documentação. Primeiro passo?", o:["Novas campanhas","Acessos e governança + verificação de rastreamento (maior risco)","Relatórios bonitos","Mudar criativos"], c:1, e:"Risco primeiro."},
  {n:2, q:"Para que serve o registro de mudanças?", o:["Burocracia","Relacionar variações de resultado com alterações e evitar mudanças simultâneas","Cobrar o cliente","Nada"], c:1, e:"Base do diagnóstico."}
 ]
};

/* ============================ AULA 4 ============================ */
PA.lessons["m8-l4"] = {
 porque: "documentação transforma o seu trabalho em ativo: o cliente confia, a equipe dá continuidade, você não vira gargalo — e ainda serve de evidência no portfólio. Profissionais que documentam são promovidos; os que não documentam ficam presos operando.",
 objetivos: [
  "Escrever README de automações, runbooks, SOPs e registros de decisão.",
  "Documentar contas de mídia (estrutura, nomenclatura, eventos, regras do setor).",
  "Manter documentação viva (versão, dono, revisão).",
  "Organizar uma base de conhecimento da agência/cliente."
 ],
 fundamentos: `
<h3>Tipos de documento</h3>
<table><tr><th>Documento</th><th>Responde</th><th>Exemplo</th></tr>
<tr><td><b>README</b></td><td>O que é, como funciona, como operar</td><td>Automação de captação de leads (M5-L1)</td></tr>
<tr><td><b>Runbook</b></td><td>O que fazer quando X acontece</td><td>\"Alerta 401 no CRM\" (M5-L11)</td></tr>
<tr><td><b>SOP</b> (procedimento operacional padrão)</td><td>Como executar uma tarefa recorrente</td><td>\"Subir nova campanha de Cadastros\"</td></tr>
<tr><td><b>Registro de decisão</b> (ADR)</td><td>Por que escolhemos isto</td><td>\"Por que otimizamos para lead qualificado e não venda\"</td></tr>
<tr><td><b>Ficha do cliente</b></td><td>Contexto e regras</td><td>Contas, eventos, nomenclatura, restrições do conselho, contatos</td></tr>
<tr><td><b>Changelog</b></td><td>O que mudou e quando</td><td>Versões de workflows e prompts</td></tr></table>

<h3>Ficha da conta de mídia</h3>
<ul>
<li>IDs de contas, portfólio, conjunto de dados, MCC.</li>
<li>Padrão de nomenclatura e UTMs.</li>
<li>Eventos/conversões primárias e por quê.</li>
<li>Estrutura atual e lógica (por que cada campanha existe).</li>
<li>Restrições (categoria especial, conselho de classe, aprovações).</li>
<li>Histórico de testes e aprendizados.</li>
</ul>

<h3>Boas práticas de escrita técnica</h3>
<ul>
<li>Comece pelo objetivo e pelo \"como usar\"; detalhes depois.</li>
<li>Frases curtas, listas, exemplos; nada de jargão sem explicação.</li>
<li>Nunca inclua senhas/tokens; referencie onde estão (cofre).</li>
<li>Data, versão, dono e próxima revisão no topo.</li>
<li>Um documento por assunto; links entre eles.</li>
</ul>

<h3>Onde guardar</h3>
<p>Notion, Google Drive, Confluence, ou Markdown no Git junto com os workflows (M4-L10). O importante: um lugar só, conhecido por todos, com permissões adequadas.</p>`,
 funcionamento: `
<h3>Documentação viva</h3>
<p>Documento desatualizado é pior que nenhum: induz ao erro. Regra: toda mudança relevante (workflow, evento, estrutura) inclui atualizar o documento — faça parte do checklist da mudança. Revisão trimestral pelo dono.</p>
<h3>Registro de decisão (ADR)</h3>
<pre>Título: Otimizar Google Ads para \"Lead qualificado\"
Data: 2026-12-10 · Status: aceito · Dono: Ana
Contexto: 8 vendas/mês (volume insuficiente para otimizar por venda); ~70 qualificados/mês
Decisão: primária = Lead qualificado (valor R$ 540); Venda = secundária
Consequências: CPL pode subir; reavaliar quando vendas > 30/mês</pre>
<p>Daqui a 6 meses, quando alguém perguntar \"por que está assim?\", a resposta está escrita.</p>`,
 labsFund: [{n:"json", h:320, path:"secoes[2].conteudo", code:`{
  "documento": "README — captacao-leads-sorriso",
  "versao": "1.3", "dono": "automacao@agencia", "atualizado_em": "2026-12-21", "proxima_revisao": "2027-03-21",
  "secoes": [
    { "titulo": "Objetivo", "conteudo": "Levar leads do site e do Lead Ads ao CRM e ao vendedor em até 2 min." },
    { "titulo": "Como funciona", "conteudo": "Webhooks → normalizar-lead v2.1 → distribuir v1.3 → CRM → WhatsApp → CAPI. Diagrama: link." },
    { "titulo": "Credenciais (nomes)", "conteudo": "hubspot-sorriso-oauth, wa-sorriso-sistema, capi-sorriso (valores no cofre)" },
    { "titulo": "Falhas e runbook", "conteudo": "401 → reconectar credencial; 5xx → pendências; silêncio 6 h → verificar formulário. Ver runbook." },
    { "titulo": "Changelog", "conteudo": "1.3 (21/12): dedup entre fontes; 1.2 (02/12): SLA de 5 min" }
  ]
}`}],
 diagrama: {tipo:"arvore", titulo:"Base de conhecimento de um cliente", niveis:[
  [["Ficha do cliente","contexto, contatos, regras"]],
  [["Mídia","ficha da conta, nomenclatura, eventos, testes"],["Automações","README, runbooks, changelog"],["Decisões","ADRs"]],
  [["Relatórios","histórico mensal"]]
 ]},
 demo: {
  intro: "Estrutura de documentação de um cliente no Notion/Drive.",
  ambiente: "Base de conhecimento (simulada)",
  passos: [
   {tela:"Página do cliente", campos:[["Ficha","negócio, contatos, regras do conselho, SLA acordado"],["Links","mídia, automações, decisões, relatórios"]], narracao:"Ponto de entrada único."},
   {tela:"Mídia · Ficha da conta Meta", campos:[["IDs","portfólio, conta, conjunto de dados"],["Eventos","Lead (otimização), lead_qualificado (CRM)"],["Nomenclatura","link do padrão"]], narracao:"Qualquer pessoa entende a conta em 10 minutos."},
   {tela:"Automações · README + runbook", campos:[["README","objetivo, fluxo, credenciais por nome, falhas"],["Runbook","5 incidentes mais comuns"]], narracao:"Continuidade sem depender de uma pessoa."},
   {tela:"Decisões", campos:[["ADR-004","otimizar para lead qualificado"],["ADR-005","PMax com exclusão de marca"]], narracao:"Memória das escolhas."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — Férias sem pânico", html:`<p>O responsável pelas automações saiu de férias; uma credencial expirou. Com o runbook, um colega resolveu em 15 minutos.</p>`},
  {t:"Exemplo 2 — Decisão desfeita por engano", html:`<p>Um novo gestor removeu a exclusão de marca da PMax \"para ganhar volume\". Sem registro da decisão, ninguém lembrava o motivo — o ROAS inflou e a análise ficou enviesada por meses. O ADR teria evitado.</p>`},
  {t:"Exemplo 3 — Documento que virou portfólio", html:`<p>O README e o diagrama de uma automação (anonimizados) foram o material central de uma entrevista para marketing ops.</p>`}
 ],
 guiada: {
  intro: "Documente o que você construiu na formação.",
  passos: [
   "Escreva o README da automação do Módulo 5 (ou 7) no modelo da aba Funcionamento.",
   "Escreva um runbook com 5 incidentes.",
   "Escreva um SOP de uma tarefa recorrente (ex.: subir campanha).",
   "Escreva 2 ADRs de decisões tomadas nos seus projetos.",
   "Monte a ficha de uma conta de mídia fictícia.",
   "Organize tudo num único lugar (Notion/Drive/Git) com dono e data de revisão."
  ],
  check: [
   "README escrito",
   "Runbook com 5 incidentes",
   "SOP escrito",
   "2 ADRs",
   "Ficha da conta",
   "Base organizada"
  ]
 },
 independente: {
  cenario: "Uma agência fictícia vai crescer de 3 para 8 pessoas. Hoje todo o conhecimento está na cabeça dos sócios e em grupos de WhatsApp.",
  tarefa: "Proponha a estrutura de documentação da agência: tipos de documento, modelos (com campos), onde guardar, permissões, regras de atualização e revisão, e como integrar ao fluxo de trabalho (checklists de mudança). Inclua um modelo preenchido de ficha de cliente e de ADR.",
  criterios: [
   "Tipos de documento adequados",
   "Modelos com campos claros",
   "Local único e permissões",
   "Regras de documentação viva",
   "Exemplos preenchidos sem segredos"
  ],
  min: 500
 },
 ia: {
  intro: "Use a IA para transformar anotações em documentação.",
  prompt: "Transforme estas anotações soltas sobre uma automação (cole, sem tokens ou dados pessoais) em um README estruturado com: objetivo, como funciona, sistemas e credenciais (somente nomes), contratos de dados, falhas e o que fazer, monitoramento, responsáveis e changelog. Marque com [CONFIRMAR] tudo que você deduziu e não estava nas anotações.",
  validar: [
   "Confira cada item marcado [CONFIRMAR].",
   "Há algum segredo ou dado pessoal no texto final?",
   "O README está compreensível para alguém de fora?"
  ],
  armadilha: "IAs preenchem lacunas com suposições plausíveis. Por isso o pedido de marcar [CONFIRMAR]."
 },
 agencia: {
  intro: "Comece a base de conhecimento na agência (com autorização).",
  tarefas: [
   "Escolha 1 cliente e crie a ficha e o README de uma automação.",
   "Apresente ao gestor como modelo.",
   "Defina dono e data de revisão."
  ],
  entregavel: "base de conhecimento inicial de 1 cliente."
 },
 erros: [
  ["Documentar senhas", "Risco grave. Referencie o cofre."],
  ["Documento sem dono e data", "Fica desatualizado."],
  ["Espalhar em vários lugares", "Ninguém encontra."],
  ["Escrever só para técnicos", "Cliente e novos membros não entendem."],
  ["Não registrar decisões", "Erros repetidos."]
 ],
 glossario: [
  ["README","Documento principal de um sistema/automação."],
  ["Runbook","Guia de resposta a incidentes."],
  ["SOP","Procedimento operacional padrão."],
  ["ADR","Registro de decisão arquitetural/estratégica."],
  ["Documentação viva","Documentação mantida atualizada junto com as mudanças."],
  ["Ficha do cliente","Resumo de contexto, contas, regras e contatos."]
 ],
 materiais: [M8_DOCS.github],
 quiz: [
  {n:1, q:"O que é um runbook?", o:["Relatório mensal","Guia do que fazer quando um incidente específico acontece","Contrato","Proposta"], c:1, e:"Resposta a incidentes."},
  {n:2, q:"Para que serve um registro de decisão (ADR)?", o:["Cobrar","Registrar contexto e motivo de escolhas para que não sejam desfeitas por engano","Substituir o README","Nada"], c:1, e:"Memória das decisões."},
  {n:1, q:"Credenciais na documentação devem aparecer como:", o:["Valores completos","Nomes/referências ao cofre, nunca os valores","Parcialmente","Em anexo"], c:1, e:"Segurança."},
  {n:2, q:"Como manter a documentação viva?", o:["Revisar a cada 5 anos","Atualizar como parte do checklist de cada mudança + revisão periódica pelo dono","Não manter","Só quando o cliente pedir"], c:1, e:"Processo, não esforço heroico."},
  {n:3, q:"Um gestor novo removeu uma configuração importante sem saber o motivo. Prevenção?", o:["Proibir mudanças","ADR documentando a decisão e checklist de mudança que consulta a documentação","Esconder a configuração","Nada"], c:1, e:"Contexto disponível."},
  {n:1, q:"O que vem primeiro num README?", o:["Changelog","Objetivo e como usar","Lista de nós","Bibliografia"], c:1, e:"Do geral ao detalhe."}
 ]
};

/* ============================ AULA 5 ============================ */
PA.lessons["m8-l5"] = {
 porque: "clientes não cancelam só por resultado ruim; cancelam por falta de confiança e de clareza. Comunicar bem — principalmente más notícias — e alinhar expectativas com clientes, equipe comercial e desenvolvedores é o que mantém contratos e abre portas.",
 objetivos: [
  "Estruturar relatórios e reuniões com foco em decisões.",
  "Comunicar más notícias com transparência e plano.",
  "Alinhar marketing, comercial e TI/desenvolvimento em torno de dados e SLAs.",
  "Lidar com objeções, conflitos e pedidos fora do escopo com assertividade."
 ],
 fundamentos: `
<h3>Relatório que gera decisão (recapitulando M3-L8)</h3>
<ol><li>Resumo: resultado × meta (negócio).</li><li>O que aconteceu e por quê (com evidência).</li><li>O que faremos (ações, donos, prazos).</li><li>O que precisamos do cliente.</li></ol>

<h3>Reuniões eficientes</h3>
<ul>
<li><b>Pauta enviada antes</b> (objetivo, tópicos, decisões necessárias).</li>
<li>30–45 min, começando pelo resultado de negócio.</li>
<li><b>Ata curta</b> enviada no mesmo dia: decisões, responsáveis, prazos.</li>
<li>Reunião sem decisão a tomar pode virar e-mail/relatório.</li>
</ul>

<h3>Más notícias: o roteiro</h3>
<pre>1. Fato: \"O custo por agendamento subiu 35% nas últimas 2 semanas.\"
2. Causa (o que sabemos e o que ainda não sabemos): \"O evento de conversão parou de chegar dia 12 após a atualização do site.\"
3. Impacto: \"As campanhas otimizaram sem sinal por 6 dias; estimamos 15–20 agendamentos a menos.\"
4. Ação: \"Corrigido hoje; exclusão de dados aplicada; monitoramento diário reforçado.\"
5. Prevenção: \"Alerta automático se o evento ficar 6 h sem chegar.\"
6. Próximo contato: \"Envio atualização na sexta.\"</pre>
<p>Avise antes de o cliente descobrir. Assuma a sua parte sem culpar plataformas genericamente (\"o algoritmo\").</p>

<h3>Alinhamento entre áreas</h3>
<ul>
<li><b>Comercial</b>: SLA, definições de etapas, motivos de perda, feedback sobre qualidade de leads (M6-L3).</li>
<li><b>TI/desenvolvedores</b>: especificações claras (contratos de dados, eventos de dataLayer, critérios de aceite), prazos e testes (Módulos 4 e 7).</li>
<li><b>Direção</b>: resultados em linguagem de negócio, cenários, riscos e pedidos objetivos.</li>
</ul>

<h3>Objeções comuns e respostas</h3>
<table><tr><th>Objeção</th><th>Resposta com base em dados</th></tr>
<tr><td>\"O CPL subiu!\"</td><td>Mostrar custo por agendamento/venda (que caiu) e explicar a troca por qualidade</td></tr>
<tr><td>\"O concorrente aparece mais\"</td><td>Insights do leilão, parcela de impressões, custo × retorno de ampliar</td></tr>
<tr><td>\"Os leads são ruins\"</td><td>Funil por etapa e motivos de perda: mídia ou atendimento?</td></tr>
<tr><td>\"Quero resultado garantido\"</td><td>Cenários com premissas; compromissos de processo e transparência</td></tr></table>`,
 funcionamento: `
<h3>Confiança = consistência + transparência</h3>
<p>Relatórios no mesmo formato e na mesma data, números conciliados, más notícias antecipadas e promessas cumpridas criam confiança. Quando a confiança existe, o cliente aceita testes, períodos de aprendizado e mudanças de estratégia.</p>
<h3>Escrita para não especialistas</h3>
<p>Troque jargão por efeito no negócio: \"aprendizado limitado\" → \"o sistema ainda não tem dados suficientes para encontrar as pessoas certas; por isso o custo oscila\". Use números absolutos e comparações simples.</p>
<h3>Feedback e conflitos</h3>
<p>Ao discordar (do cliente ou do gestor), foque em dados e no objetivo comum: \"Entendo a preocupação com o volume. Os dados mostram que os leads do formulário de volume fecham 3× menos. Proponho testar 2 semanas e decidirmos pelo custo por venda.\"</p>`,
 diagrama: {tipo:"fluxo", titulo:"Comunicação de um problema", nos:[["Fato","o que aconteceu"],["Causa","o que sabemos/não sabemos"],["Impacto","em números"],["Ação","feito/agora"],["Prevenção","para não repetir"],["Próximo contato","data"]]},
 demo: {
  intro: "Reunião mensal com um cliente insatisfeito.",
  ambiente: "Reunião (simulada)",
  passos: [
   {tela:"Pauta enviada", campos:[["1","Resultado do mês × meta"],["2","Queda de agendamentos: causa e correção"],["3","Plano do próximo mês"],["4","Decisão: aprovar formulário de maior intenção"]], narracao:"Cliente sabe o que será decidido."},
   {tela:"Abertura", campos:[["Fala","\"Ficamos abaixo da meta: 31 agendamentos de 40. Vou mostrar por quê e o que já corrigimos.\""]], narracao:"Começa pelo resultado, sem rodeios."},
   {tela:"Objeção", campos:[["Cliente","\"Vocês estão gastando e os leads não atendem!\""],["Resposta","funil: taxa de contato 48% (meta 70%), tempo até contato 5 h; mídia: custo por lead qualificado estável",true]], narracao:"Dados separam responsabilidades sem acusar."},
   {tela:"Ata", campos:[["Decisões","formulário de maior intenção aprovado; recepção testará SLA de 15 min"],["Responsáveis/prazos","agência (sex), clínica (seg)"],["Próxima atualização","sexta"]], narracao:"Fecha com responsabilidades claras."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — Má notícia antecipada", html:`<p>A agência avisou na terça que um erro de configuração reduziu os leads no fim de semana, com causa, impacto e correção. O cliente respondeu: \"obrigado pela transparência\". O mesmo problema, descoberto pelo cliente, teria virado pedido de cancelamento.</p>`},
  {t:"Exemplo 2 — Jargão que afastou", html:`<p>\"O CBO está em aprendizado limitado por baixa EMQ\" fez o dono desligar a chamada. Versão: \"as campanhas ainda não recebem informação suficiente sobre quem vira paciente; estamos conectando o CRM para isso\".</p>`},
  {t:"Exemplo 3 — Especificação para o desenvolvedor", html:`<pre>Pedido: disparar dataLayer.push({event:'form_success', form_id, servico, value}) após envio validado
Onde: formulário de avaliação (todas as páginas de serviço)
Critério de aceite: evento visível no GTM Preview com os 3 parâmetros; sem disparo em erro de validação
Prazo: quinta · Contato: gestor@agencia</pre>`}
 ],
 guiada: {
  intro: "Treine comunicação com cenários.",
  passos: [
   "Escreva a comunicação (roteiro de 6 passos) de uma má notícia de um dos seus casos da formação.",
   "Prepare a pauta e a ata de uma reunião mensal fictícia.",
   "Reescreva 5 frases técnicas em linguagem de negócio.",
   "Escreva respostas baseadas em dados para as 4 objeções comuns.",
   "Escreva uma especificação para desenvolvedor com critério de aceite.",
   "Simule uma reunião difícil com a IA (laboratório) e avalie sua clareza."
  ],
  check: [
   "Má notícia comunicada no roteiro",
   "Pauta e ata",
   "5 frases traduzidas",
   "Respostas às objeções",
   "Especificação com critério de aceite",
   "Simulação de reunião avaliada"
  ]
 },
 independente: {
  cenario: "Uma imobiliária fictícia (seu cliente há 4 meses) mandou mensagem: \"Estamos pensando em cancelar. Os leads caíram e os corretores dizem que são ruins. A agência anterior entregava 3× mais leads.\" Dados: leads caíram de 900 para 420/mês (troca para formulário de maior intenção e conversões offline), visitas subiram de 52 para 71, vendas de 3 para 5; tempo até o contato dos corretores: 6 h.",
  tarefa: "Escreva: (1) a resposta por mensagem (curta) pedindo reunião; (2) a pauta; (3) o roteiro da reunião com os números (custo por visita e por venda antes/depois), a explicação da estratégia em linguagem simples, o ponto sensível do atendimento dos corretores e o plano; (4) as respostas às objeções prováveis; (5) a ata modelo.",
  criterios: [
   "Mensagem curta e profissional, sem defensividade",
   "Números que mostram melhora no negócio (visitas/vendas)",
   "Explicação simples da troca volume × qualidade",
   "Tratamento respeitoso do problema de atendimento",
   "Plano e ata com responsabilidades"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para simular uma reunião difícil.",
  prompt: "Faça o papel do diretor de uma imobiliária insatisfeito que quer cancelar porque os leads caíram pela metade (embora as visitas e vendas tenham subido). Seja direto, interrompa, compare com a agência anterior. Eu vou conduzir a reunião. Depois de 8 trocas, avalie: clareza, uso de dados, tom, se eu assumi responsabilidades adequadas e o que eu poderia ter dito melhor.",
  validar: [
   "Você manteve o foco no resultado de negócio?",
   "Evitou culpar o cliente ou \"o algoritmo\"?",
   "Saiu com decisões e próximos passos?"
  ],
  armadilha: "Na simulação, é fácil ficar defensivo. Treine a sequência: reconhecer → dados → plano → pedido."
 },
 agencia: {
  intro: "Melhore a comunicação de um cliente (com autorização).",
  tarefas: [
   "Revise o último relatório/reunião com o modelo desta aula.",
   "Proponha pauta e ata padrão.",
   "Prepare a próxima reunião com foco em decisões."
  ],
  entregavel: "kit de comunicação (pauta, ata, relatório) aplicado a 1 cliente."
 },
 erros: [
  ["Esconder ou atrasar más notícias", "Perda de confiança."],
  ["Culpar \"o algoritmo\"", "Parece desculpa; explique o mecanismo."],
  ["Reunião sem pauta nem ata", "Nada é decidido."],
  ["Jargão com não especialistas", "Desconexão."],
  ["Discutir sem dados", "Opinião contra opinião."]
 ],
 glossario: [
  ["Pauta","Lista de tópicos e decisões de uma reunião."],
  ["Ata","Registro de decisões, responsáveis e prazos."],
  ["Critério de aceite","Condição verificável para considerar uma entrega pronta."],
  ["Alinhamento de expectativas","Acordo sobre resultados, prazos e responsabilidades."],
  ["Escalonamento","Levar uma questão a um nível de decisão superior."]
 ],
 materiais: [],
 quiz: [
  {n:1, q:"Primeiro passo ao comunicar uma má notícia?", o:["Culpar a plataforma","Declarar o fato com clareza","Esperar o cliente perceber","Mudar de assunto"], c:1, e:"Transparência."},
  {n:2, q:"Cliente reclama que o CPL subiu, mas o custo por venda caiu. Melhor resposta?", o:["Prometer baixar o CPL","Mostrar custo por venda e explicar a troca por qualidade","Voltar à estratégia anterior","Ignorar"], c:1, e:"Métrica de negócio."},
  {n:1, q:"O que uma ata deve conter?", o:["Transcrição completa","Decisões, responsáveis e prazos","Piadas","Senhas"], c:1, e:"Curta e acionável."},
  {n:2, q:"Uma especificação para desenvolvedor precisa de:", o:["Pressa","O quê, onde, critério de aceite, prazo e contato","Só um print","Nada"], c:1, e:"Evita retrabalho."},
  {n:3, q:"Leads caíram 50%, vendas subiram 66%. Cliente quer cancelar. Abordagem?", o:["Aceitar e voltar ao volume","Reunião com dados de custo por venda, explicação simples e plano, incluindo o atendimento","Culpar os corretores","Reduzir o fee"], c:1, e:"Dados de negócio + parceria."},
  {n:2, q:"Como traduzir \"aprendizado limitado\" para um dono de empresa?", o:["Não traduzir","As campanhas ainda não têm dados suficientes para encontrar as pessoas certas, por isso o custo oscila","É bug","É culpa da Meta"], c:1, e:"Efeito, não jargão."}
 ]
};
