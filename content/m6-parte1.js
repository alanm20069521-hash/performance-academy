// Módulo 6 — CRM, WhatsApp e IA · Aulas 1 a 4
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const M6_DOCS = {
  hsacademy: ["HubSpot Academy (cursos gratuitos, em português)", "https://academy.hubspot.com", "Curso oficial gratuito"],
  hskb: ["Base de conhecimento da HubSpot", "https://knowledge.hubspot.com", "Documentação oficial"],
  hsapi: ["HubSpot — documentação da API", "https://developers.hubspot.com/docs/api/overview", "Documentação técnica oficial"],
  wacloud: ["WhatsApp Cloud API — documentação", "https://developers.facebook.com/docs/whatsapp/cloud-api", "Documentação técnica oficial"],
  wastart: ["WhatsApp Cloud API — primeiros passos (número de teste)", "https://developers.facebook.com/docs/whatsapp/cloud-api/get-started", "Documentação técnica oficial"],
  watemplates: ["WhatsApp — modelos de mensagem (templates)", "https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates", "Documentação técnica oficial"],
  wapricing: ["WhatsApp Business Platform — preços", "https://developers.facebook.com/docs/whatsapp/pricing", "Documentação oficial"],
  wapolicy: ["Política do WhatsApp Business (Business Messaging Policy)", "https://business.whatsapp.com/policy", "Política oficial"],
  manychat: ["Central de Ajuda do ManyChat", "https://help.manychat.com", "Documentação oficial"],
  claudeprompt: ["Anthropic — engenharia de prompts", "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", "Documentação técnica oficial"],
  claudetools: ["Anthropic — uso de ferramentas (tool use)", "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview", "Documentação técnica oficial"],
  n8nai: ["n8n — IA avançada (agentes, memória, RAG)", "https://docs.n8n.io/advanced-ai/", "Documentação oficial"],
  n8nagent: ["n8n — AI Agent node", "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/", "Documentação oficial"],
  lgpd: ["LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", "Legislação"],
  anpd: ["ANPD — Autoridade Nacional de Proteção de Dados", "https://www.gov.br/anpd", "Órgão oficial"],
  owasp_llm: ["OWASP Top 10 para aplicações com LLM", "https://owasp.org/www-project-top-10-for-large-language-model-applications/", "Referência de segurança"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m6-l1"] = {
 porque: "o CRM é onde o investimento em mídia vira (ou não) receita. Sem um CRM bem modelado, não há como medir custo por venda, otimizar campanhas por qualidade, nem automatizar atendimento. Profissionais de tráfego e automação que entendem CRM viram parceiros estratégicos do comercial.",
 objetivos: [
  "Explicar as entidades de um CRM (contato, empresa, negócio, atividade, ticket) e como se relacionam.",
  "Diferenciar estágio do ciclo de vida (lifecycle) de etapa do pipeline.",
  "Desenhar um pipeline com critérios objetivos de entrada e saída de cada etapa.",
  "Definir propriedades, campos obrigatórios e regras de higiene de dados."
 ],
 fundamentos: `
<h3>Entidades</h3>
<table><tr><th>Entidade</th><th>O que representa</th><th>Exemplo</th></tr>
<tr><td><b>Contato</b></td><td>Uma pessoa</td><td>Maria, telefone, e-mail, origem</td></tr>
<tr><td><b>Empresa</b></td><td>Uma organização (B2B)</td><td>Clínica X, CNPJ, porte</td></tr>
<tr><td><b>Negócio</b> (deal/oportunidade)</td><td>Uma possível venda, com valor e etapa</td><td>\"Implante — Maria — R$ 4.800\"</td></tr>
<tr><td><b>Atividade</b></td><td>Ligação, e-mail, reunião, mensagem, tarefa</td><td>\"Ligação 21/12 14h — sem resposta\"</td></tr>
<tr><td><b>Ticket</b></td><td>Atendimento/suporte pós-venda</td><td>\"Dúvida sobre pagamento\"</td></tr></table>
<p>Relacionamentos: um contato pode ter vários negócios (implante agora, clareamento depois); um negócio pode envolver vários contatos (casal, sócios). Associe corretamente — relatórios de receita por origem dependem disso.</p>

<h3>Lifecycle x pipeline</h3>
<ul>
<li><b>Estágio do ciclo de vida</b> (no contato): onde a pessoa está na relação com a empresa — Assinante → Lead → MQL (lead qualificado pelo marketing) → SQL (aceito por vendas) → Oportunidade → Cliente → Evangelista.</li>
<li><b>Etapa do pipeline</b> (no negócio): onde está aquela venda específica — Novo → Contato feito → Avaliação agendada → Avaliação realizada → Proposta → Ganho/Perdido.</li>
</ul>

<h3>Pipeline com critérios objetivos</h3>
<table><tr><th>Etapa</th><th>Critério de entrada</th><th>Ação esperada</th><th>SLA</th></tr>
<tr><td>Novo lead</td><td>Formulário válido</td><td>1º contato</td><td>5 min (horário comercial)</td></tr>
<tr><td>Em contato</td><td>Conversa iniciada</td><td>Qualificar</td><td>24 h</td></tr>
<tr><td>Qualificado</td><td>Interesse + região + prazo ≤ 3 meses</td><td>Agendar avaliação</td><td>48 h</td></tr>
<tr><td>Avaliação agendada</td><td>Data marcada</td><td>Lembretes</td><td>—</td></tr>
<tr><td>Avaliação realizada</td><td>Compareceu</td><td>Proposta</td><td>48 h</td></tr>
<tr><td>Ganho / Perdido</td><td>Pagamento / motivo de perda obrigatório</td><td>Onboarding / nutrição</td><td>—</td></tr></table>
<p>Etapas devem refletir <b>fatos verificáveis</b>, não sentimentos (\"cliente animado\"). Cada etapa com probabilidade de fechamento permite previsão de receita.</p>

<h3>Propriedades e higiene</h3>
<ul>
<li>Use <b>listas suspensas</b> (não texto livre) para origem, serviço, motivo de perda, cidade.</li>
<li>Campos obrigatórios na mudança de etapa (ex.: motivo de perda ao marcar Perdido; valor ao marcar Proposta).</li>
<li>Propriedades de <b>origem</b> (utm_*, gclid, fbclid, leadgen_id, primeira/última origem) — base do Módulo 7.</li>
<li>Deduplicação por telefone/e-mail normalizados; rotina de mesclagem.</li>
<li>Dono (responsável) sempre definido; leads sem dono são leads perdidos.</li>
</ul>

<h3>Escolhendo um CRM</h3>
<p>HubSpot (plano gratuito robusto, ótima API), RD Station CRM (popular no Brasil, integrado ao RD Marketing), Pipedrive (focado em pipeline), Kommo (forte em WhatsApp), Salesforce (grandes empresas). Critérios: tamanho da equipe, canais (WhatsApp!), integrações e API, relatórios, custo, LGPD (onde os dados ficam).</p>`,
 funcionamento: `
<h3>Como o CRM conversa com o resto</h3>
<p>Formulários e automações criam/atualizam contatos e negócios via API ou integrações; o comercial registra atividades e move etapas; webhooks do CRM avisam o n8n sobre mudanças (ex.: \"negócio ganho\"), que por sua vez envia conversões offline à Meta e ao Google (Módulo 7). O CRM é a <b>fonte da verdade</b> do funil.</p>
<h3>Previsão (forecast)</h3>
<pre>Receita prevista = Σ (valor do negócio × probabilidade da etapa)
Ex.: 10 negócios em Proposta (R$ 4.800, 40%) → R$ 19.200 previstos</pre>
<p>Probabilidades devem vir do histórico (taxa real de ganho por etapa), não de chute.</p>
<h3>Por que o CRM \"apodrece\"</h3>
<p>Campos livres, etapas subjetivas, ninguém responsável pela higiene, duplicados e vendedores trabalhando fora do CRM (WhatsApp pessoal). Automação ajuda (criar e atualizar sozinho), mas regras e disciplina comercial são indispensáveis.</p>`,
 labsFund: [{n:"js", h:260, code:`// Previsão de receita por etapa (probabilidades do histórico) — dados fictícios
const probabilidade = { "Qualificado": 0.10, "Avaliação agendada": 0.20, "Avaliação realizada": 0.35, "Proposta": 0.45 };
const negocios = [
  { etapa: "Qualificado", valor: 4800 }, { etapa: "Qualificado", valor: 7900 },
  { etapa: "Avaliação agendada", valor: 4800 }, { etapa: "Avaliação realizada", valor: 9600 },
  { etapa: "Proposta", valor: 4800 }, { etapa: "Proposta", valor: 5200 }
];
const porEtapa = {};
for (const n of negocios) {
  porEtapa[n.etapa] = porEtapa[n.etapa] || { qtd: 0, total: 0, previsto: 0 };
  porEtapa[n.etapa].qtd++; porEtapa[n.etapa].total += n.valor; porEtapa[n.etapa].previsto += n.valor * probabilidade[n.etapa];
}
console.table(porEtapa);
console.log("Receita prevista total: R$", Object.values(porEtapa).reduce((s, e) => s + e.previsto, 0).toFixed(2));`}],
 diagrama: {tipo:"arvore", titulo:"Modelo de dados de um CRM", niveis:[
  [["Contato","lifecycle · origem · dono"]],
  [["Negócio(s)","pipeline · etapa · valor"],["Atividades","ligações, mensagens, reuniões"],["Empresa","(B2B)"]],
  [["Ganho/Perdido","motivo obrigatório · alimenta otimização das campanhas"]]
 ]},
 demo: {
  intro: "Desenho do pipeline de uma clínica e das propriedades de origem.",
  ambiente: "CRM (simulado)",
  passos: [
   {tela:"Configurações · Pipeline 'Implantes'", campos:[["Etapas","Novo · Em contato · Qualificado · Avaliação agendada · Avaliação realizada · Proposta · Ganho · Perdido"],["Probabilidades","5% · 8% · 10% · 20% · 35% · 45% · 100% · 0%",true]], narracao:"Etapas baseadas em fatos e probabilidades do histórico."},
   {tela:"Regras de etapa", campos:[["Ao mover para Proposta","valor obrigatório"],["Ao mover para Perdido","motivo de perda obrigatório (lista)",true]], narracao:"Campos obrigatórios garantem dados para análise."},
   {tela:"Propriedades personalizadas (contato)", campos:[["origem_primeira / origem_ultima","lista"],["utm_source, utm_campaign, utm_content","texto"],["gclid, fbclid, meta_leadgen_id","texto"],["servico_interesse","lista: implante, alinhador, outro"]], narracao:"Origem completa para o Módulo 7."},
   {tela:"Lista suspensa 'motivo_perda'", campos:[["Opções","Não respondeu · Preço · Fechou com concorrente · Fora da região · Sem interesse real · Outro (detalhar)"]], narracao:"Motivos padronizados viram relatório útil."}
  ],
  videos: [{t:"HubSpot Academy — cursos de CRM e vendas (em português)", url:"https://academy.hubspot.com", nota:"Curso oficial gratuito"},{t:"HubSpot — base de conhecimento: pipelines e estágios do ciclo de vida", url:"https://knowledge.hubspot.com", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Etapas subjetivas", html:`<p>Um CRM tinha etapas \"Quente\", \"Morno\", \"Frio\". Cada vendedor interpretava de um jeito e a previsão de receita era inútil. Trocadas por etapas baseadas em fatos (avaliação agendada/realizada, proposta enviada), a previsão passou a errar menos de 15%.</p>`},
  {t:"Exemplo 2 — Motivo de perda revelou o problema", html:`<p>Com motivo obrigatório, 46% das perdas eram \"não respondeu\" e só 12% \"preço\". O cliente queria dar desconto; o dado mostrou que o problema era velocidade de contato.</p>`},
  {t:"Exemplo 3 — Lifecycle × pipeline", html:`<p>Maria é <b>Cliente</b> (lifecycle) após fechar um implante; meses depois, abre um novo <b>negócio</b> de clareamento na etapa \"Novo\". O lifecycle não volta para Lead — o novo negócio é que tem sua etapa.</p>`}
 ],
 guiada: {
  intro: "Modele o CRM do seu negócio fictício (pode ser no papel/planilha; na aula 2 você configura no HubSpot).",
  passos: [
   "Liste as entidades necessárias e como se relacionam.",
   "Defina os estágios do ciclo de vida e o que move a pessoa de um para outro.",
   "Desenhe o pipeline com critérios de entrada, ação esperada e SLA por etapa.",
   "Defina as propriedades personalizadas (incluindo origem) e quais são listas.",
   "Defina campos obrigatórios por etapa e a lista de motivos de perda.",
   "Rode o simulador de previsão e substitua pelas suas probabilidades."
  ],
  check: [
   "Entidades e relações definidas",
   "Lifecycle definido",
   "Pipeline com critérios e SLA",
   "Propriedades de origem definidas",
   "Campos obrigatórios e motivos de perda",
   "Previsão simulada"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia de idiomas (adultos e kids, 2 unidades) usa planilha e WhatsApp pessoal dos consultores. Vende matrícula anual (R$ 3.600) e kit de material (R$ 400). Quer começar a usar CRM e medir custo por matrícula por campanha.",
  tarefa: "Projete o CRM: entidades (quem é o contato no caso kids — aluno ou responsável?), lifecycle, pipeline(s) com critérios e SLAs, propriedades (incluindo origem e consentimentos), campos obrigatórios, motivos de perda, regras de dono por unidade, e como sair do WhatsApp pessoal para um canal registrado. Justifique a escolha de CRM.",
  criterios: [
   "Modelagem correta do caso kids (responsável como contato, aluno associado)",
   "Pipeline com etapas factuais, critérios e SLAs",
   "Propriedades de origem e consentimento",
   "Regras de higiene e responsáveis",
   "Plano realista de adoção pela equipe"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para revisar seu pipeline.",
  prompt: "Revise este pipeline de CRM (cole o seu) para uma escola de idiomas. Aponte etapas subjetivas, critérios ambíguos, etapas faltando ou sobrando, campos que deveriam ser obrigatórios e métricas que o pipeline permite calcular. Sugira probabilidades iniciais e diga como calibrá-las com dados reais.",
  validar: [
   "As etapas sugeridas são fatos verificáveis?",
   "A IA propôs probabilidades como verdade? Elas devem vir do histórico.",
   "O pipeline revisado ainda é simples o bastante para a equipe usar?"
  ],
  armadilha: "IAs tendem a criar pipelines longos demais; cada etapa a mais é atrito para o vendedor."
 },
 agencia: {
  intro: "Analise o CRM de um cliente (somente leitura, com autorização).",
  tarefas: [
   "Mapeie pipelines, etapas e propriedades de origem.",
   "Verifique o % de negócios perdidos com motivo preenchido e de leads sem dono.",
   "Identifique propriedades em texto livre que deveriam ser listas."
  ],
  entregavel: "diagnóstico do CRM com melhorias priorizadas."
 },
 erros: [
  ["Etapas subjetivas", "Previsão e análise inúteis. Use fatos."],
  ["Texto livre em campos analíticos", "Impossível agrupar. Use listas."],
  ["Perdido sem motivo", "Perde-se o principal aprendizado."],
  ["Sem propriedades de origem", "Não há custo por venda por campanha."],
  ["Vendas no WhatsApp pessoal", "Dados fora do CRM e risco LGPD."]
 ],
 glossario: [
  ["CRM","Sistema de gestão do relacionamento com clientes."],
  ["Contato / empresa / negócio","Pessoa / organização / oportunidade de venda."],
  ["Lifecycle stage","Estágio do relacionamento do contato com a empresa."],
  ["Pipeline","Sequência de etapas de um processo de venda."],
  ["MQL / SQL","Lead qualificado pelo marketing / aceito por vendas."],
  ["Forecast","Previsão de receita com base em valores e probabilidades."],
  ["Motivo de perda","Razão padronizada de um negócio perdido."],
  ["Dono (owner)","Responsável pelo contato/negócio."]
 ],
 materiais: [M6_DOCS.hsacademy, M6_DOCS.hskb, M6_DOCS.lgpd],
 quiz: [
  {n:1, q:"Qual a diferença entre lifecycle e etapa do pipeline?", o:["Nenhuma","Lifecycle é do contato (relação com a empresa); etapa é do negócio (andamento de uma venda)","Lifecycle é só para B2B","Etapa é do contato"], c:1, e:"Uma pessoa pode ser cliente e ter um novo negócio na etapa Novo."},
  {n:2, q:"Qual etapa é mais adequada?", o:["Cliente animado","Avaliação realizada","Quase fechando","Lead bom"], c:1, e:"Etapas devem ser fatos verificáveis."},
  {n:2, q:"10 negócios em Proposta (R$ 5.000, prob. 40%). Receita prevista?", o:["R$ 50.000","R$ 20.000","R$ 5.000","R$ 2.000"], c:1, e:"10 × 5.000 × 0,4."},
  {n:1, q:"Por que tornar o motivo de perda obrigatório?", o:["Burocracia","Para entender por que se perde e agir (velocidade, preço, região...)","Exigência legal","Para o forecast"], c:1, e:"Motivos são o sensor do funil."},
  {n:3, q:"Escola kids: quem deve ser o contato principal?", o:["A criança","O responsável (decisor e titular do contato), com o aluno associado","O professor","Ninguém"], c:1, e:"Decisor e dados de contato são do responsável; cuidado extra com dados de crianças."},
  {n:2, q:"Qual propriedade é essencial para calcular custo por venda por campanha?", o:["Cor favorita","Origem (utm_campaign, gclid, leadgen_id)","Data de nascimento","Profissão"], c:1, e:"Origem liga mídia a vendas."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m6-l2"] = {
 porque: "o HubSpot tem plano gratuito, API excelente e é muito usado por agências — é o melhor laboratório para aprender CRM na prática. O que você aprender aqui se aplica a RD Station, Pipedrive e outros.",
 objetivos: [
  "Configurar um portal HubSpot gratuito: usuários, pipeline, propriedades, importação.",
  "Capturar leads por formulários do HubSpot e por API, com origem rastreada.",
  "Criar automações nativas (workflows/sequências conforme o plano) e tarefas para o comercial.",
  "Montar relatórios de funil e origem e integrar com n8n via API/aplicativo privado."
 ],
 fundamentos: `
<h3>Primeiros passos no HubSpot</h3>
<ol>
<li>Crie o portal (conta gratuita) e convide usuários individuais com permissões adequadas.</li>
<li>Configure o pipeline de negócios e as probabilidades (aula 1).</li>
<li>Crie propriedades personalizadas (origem, serviço, motivo de perda) com tipos corretos.</li>
<li>Importe contatos de teste (CSV com dados fictícios), mapeando colunas para propriedades.</li>
<li>Instale o código de acompanhamento no site (para origem automática e atividade no site), respeitando o banner de cookies.</li>
</ol>

<h3>Formas de capturar leads</h3>
<table><tr><th>Forma</th><th>Vantagem</th><th>Atenção</th></tr>
<tr><td>Formulários do HubSpot</td><td>Origem e consentimentos automáticos</td><td>Estilo/flexibilidade no site</td></tr>
<tr><td>Formulários não-HubSpot (captura de formulários externos)</td><td>Mantém o formulário do site</td><td>Conferir mapeamento</td></tr>
<tr><td>Integração com Lead Ads (Meta/LinkedIn)</td><td>Nativo, rápido</td><td>Campos e propriedades</td></tr>
<tr><td>API (via n8n)</td><td>Controle total, normalização, regras</td><td>Exige construção e manutenção (Módulo 5)</td></tr></table>

<h3>Automação no HubSpot</h3>
<p>Dependendo do plano, o HubSpot oferece: criação de tarefas, rotação de leads entre vendedores, workflows de contato/negócio (ex.: \"quando negócio vai para Avaliação agendada → criar tarefa de lembrete\"), sequências de e-mail e notificações. Muitos recursos de workflow exigem planos pagos (Professional). Por isso agências combinam HubSpot gratuito + n8n para a lógica.</p>

<h3>API do HubSpot (o essencial)</h3>
<ul>
<li>Autenticação por <b>aplicativo privado</b> (token com escopos — ex.: <code>crm.objects.contacts.write</code>) ou OAuth (apps públicos). Use escopos mínimos.</li>
<li>Objetos: <code>/crm/v3/objects/contacts</code>, <code>/deals</code>, <code>/companies</code>; associações entre objetos; busca com filtros (<code>/search</code>).</li>
<li>Upsert por propriedade única (ex.: e-mail; telefone exige configuração de propriedade única) e operações em lote (<code>/batch</code>).</li>
<li>Webhooks do CRM para mudanças de propriedades/etapas (via app) — o n8n também tem nó e gatilho do HubSpot.</li>
<li>Limites de requisição por plano/app: respeite (Módulo 4).</li>
</ul>

<h3>Relatórios essenciais</h3>
<ul>
<li>Funil de negócios por etapa (conversão entre etapas).</li>
<li>Negócios ganhos e receita por origem/campanha.</li>
<li>Tempo médio em cada etapa e tempo até o primeiro contato.</li>
<li>Motivos de perda.</li>
<li>Atividades por vendedor.</li>
</ul>`,
 funcionamento: `
<h3>Atribuição de origem no HubSpot</h3>
<p>Com o código de acompanhamento, o HubSpot registra a fonte original (primeira visita) e a mais recente do contato, com detalhes (ex.: campanha UTM). Leads criados por API não têm essa informação automaticamente — envie as propriedades de origem que você capturou (UTMs, gclid) no corpo da requisição.</p>
<h3>Upsert e duplicados</h3>
<p>O HubSpot deduplica contatos por e-mail por padrão. Leads só com telefone podem gerar duplicados; normalize o telefone, busque antes de criar (search por phone) ou configure propriedade única. Sua normalização do Módulo 5 entra aqui.</p>
<h3>Associações</h3>
<p>Criar um negócio sem associar ao contato quebra relatórios de origem → receita. Na API, crie o negócio com associação ao contato (ou associe logo após).</p>`,
 labsFund: [{n:"json", h:260, path:"properties.phone", code:`{
  "properties": {
    "firstname": "Maria",
    "lastname": "Teste",
    "phone": "+5527999990000",
    "email": "maria.teste@exemplo.com",
    "lifecyclestage": "lead",
    "servico_interesse": "implante",
    "utm_source": "facebook",
    "utm_campaign": "sorriso_leads_tofu_202612",
    "meta_leadgen_id": "444555666777888"
  }
}`}],
 diagrama: {tipo:"fluxo", titulo:"HubSpot + n8n", nos:[["Origem","site / Lead Ads / WhatsApp"],["n8n","normaliza + dedup"],["HubSpot API","upsert contato + negócio associado"],["Comercial","tarefas, etapas, motivos"],["Webhook HubSpot","etapa mudou"],["n8n","conversões offline (M7)"]]},
 demo: {
  intro: "Configuração de um portal HubSpot de estudos e integração via aplicativo privado.",
  ambiente: "HubSpot (simulado)",
  passos: [
   {tela:"Configurações · Objetos · Negócios · Pipelines", campos:[["Pipeline","Implantes"],["Etapas","Novo → ... → Ganho/Perdido (probabilidades)"]], narracao:"Pipeline da aula 1 configurado."},
   {tela:"Configurações · Propriedades", campos:[["servico_interesse","Seleção suspensa"],["motivo_perda","Seleção suspensa (obrigatória ao perder)"],["meta_leadgen_id, gclid","Texto de linha única",true]], narracao:"Propriedades com tipos corretos."},
   {tela:"Configurações · Integrações · Aplicativos privados", campos:[["Nome","n8n-sorriso"],["Escopos","crm.objects.contacts.read/write · crm.objects.deals.read/write",true],["Token","Copiado para credencial do n8n (nunca para documentos)"]], narracao:"Token com escopos mínimos."},
   {tela:"n8n · HubSpot node / HTTP Request", campos:[["Operação","Criar ou atualizar contato"],["Propriedades","normalizadas + origem"],["Depois","Criar negócio associado ao contato"]], narracao:"Contato e negócio associados, com origem."},
   {tela:"Relatórios · Negócios ganhos por campanha", campos:[["sorriso_pesquisa_implante","R$ 10.000"],["sorriso_remarketing","R$ 9.600"]], narracao:"Origem → receita, pronta para o Módulo 7."}
  ],
  videos: [{t:"HubSpot Academy — cursos gratuitos", url:"https://academy.hubspot.com", nota:"Curso oficial"},{t:"HubSpot — aplicativos privados e API CRM", url:"https://developers.hubspot.com/docs/api/overview", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Negócios órfãos", html:`<p>A integração criava negócios sem associar ao contato. O relatório de receita por campanha mostrava R$ 0 — a origem estava no contato, não no negócio. Corrigida a associação e reprocessados os registros, os números apareceram.</p>`},
  {t:"Exemplo 2 — Duplicados por telefone", html:`<p>Leads de WhatsApp sem e-mail criavam um contato novo a cada mensagem. Busca por telefone normalizado antes de criar resolveu e permitiu mesclar 1.200 duplicados.</p>`},
  {t:"Exemplo 3 — Gratuito + n8n", html:`<p>Uma clínica não queria pagar o plano Professional. Solução: HubSpot gratuito para pipeline, tarefas e relatórios; n8n para rotação de leads, lembretes de WhatsApp e conversões offline.</p>`}
 ],
 guiada: {
  intro: "Configure seu laboratório HubSpot (gratuito) com dados fictícios.",
  passos: [
   "Crie um portal HubSpot gratuito e convide um segundo usuário (outro e-mail seu) com permissões limitadas.",
   "Configure o pipeline e as propriedades da aula 1.",
   "Importe 20 contatos fictícios via CSV e crie 5 negócios associados em etapas diferentes.",
   "Crie um aplicativo privado com escopos mínimos e conecte no n8n (credencial).",
   "No n8n, crie/atualize um contato e um negócio associado a partir do JSON da aba Funcionamento.",
   "Monte 2 relatórios: funil por etapa e negócios ganhos por campanha."
  ],
  check: [
   "Portal e usuários configurados",
   "Pipeline e propriedades criados",
   "Contatos e negócios de teste",
   "Aplicativo privado conectado ao n8n",
   "Contato + negócio associado via n8n",
   "Relatórios montados"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de móveis planejados quer usar HubSpot gratuito + n8n. Fluxo comercial: lead → visita à loja/ligação → medição técnica (agendada) → projeto 3D → orçamento → venda. Leads chegam do site, Lead Ads e WhatsApp. 4 vendedores. A diretoria quer saber receita por campanha e tempo médio de cada etapa.",
  tarefa: "Especifique a configuração do HubSpot (pipeline, propriedades, usuários/permissões, campos obrigatórios), a integração n8n ↔ HubSpot (endpoints/operações, upsert, associações, escopos do app privado), as tarefas/lembretes automáticos (quais no HubSpot gratuito, quais no n8n) e os relatórios. Inclua o JSON de criação do contato e do negócio.",
  criterios: [
   "Pipeline e propriedades coerentes com o processo",
   "Upsert e associação contato-negócio corretos",
   "Escopos mínimos e credencial segura",
   "Divisão realista de automações entre HubSpot gratuito e n8n",
   "Relatórios que respondem às perguntas da diretoria"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para montar chamadas à API do HubSpot — e confira na documentação.",
  prompt: "Mostre as requisições HTTP (método, endpoint, cabeçalhos, corpo JSON) para, na API v3 de CRM do HubSpot: (1) buscar contato por telefone; (2) criar contato se não existir; (3) criar negócio no pipeline 'Implantes', etapa 'Novo', associado ao contato. Use token de aplicativo privado como Bearer (placeholder). Indique os escopos necessários.",
  validar: [
   "Compare endpoints e formato de associação com a documentação oficial atual da HubSpot.",
   "Os IDs de pipeline/etapa são IDs internos (não nomes)? Onde encontrá-los?",
   "Teste no seu portal de estudos via n8n."
  ],
  armadilha: "A API do HubSpot mudou o formato de associações entre versões; IAs misturam v1/v3/v4. Confirme na documentação."
 },
 agencia: {
  intro: "Avalie integrações de CRM da agência (com autorização).",
  tarefas: [
   "Liste como os leads chegam ao CRM de cada cliente.",
   "Verifique escopos/permissões das integrações.",
   "Verifique associações e propriedades de origem."
  ],
  entregavel: "mapa de integrações de CRM com riscos."
 },
 erros: [
  ["Negócio sem associação ao contato", "Relatórios de origem → receita quebram."],
  ["Token com todos os escopos", "Risco alto. Escopos mínimos."],
  ["Leads por API sem origem", "Perde-se a atribuição. Envie UTMs/IDs."],
  ["Usar nomes em vez de IDs de etapa", "Erros na API. Use IDs internos."],
  ["Importação sem mapeamento cuidadoso", "Dados em propriedades erradas."]
 ],
 glossario: [
  ["Portal HubSpot","Conta da empresa no HubSpot."],
  ["Aplicativo privado","Integração com token e escopos definidos para uma conta HubSpot."],
  ["Escopo","Permissão específica do token."],
  ["Associação","Ligação entre objetos (contato ↔ negócio)."],
  ["Código de acompanhamento","Script do HubSpot no site para rastrear visitas e origem."],
  ["Rotação de leads","Distribuição automática entre vendedores."],
  ["Fonte original","Origem da primeira interação registrada do contato."]
 ],
 materiais: [M6_DOCS.hsacademy, M6_DOCS.hskb, M6_DOCS.hsapi],
 quiz: [
  {n:1, q:"Como integrar o n8n ao HubSpot de forma segura?", o:["Com a senha do administrador","Com aplicativo privado (token) e escopos mínimos guardados em credencial","Com o e-mail do cliente","Sem autenticação"], c:1, e:"Menor privilégio."},
  {n:2, q:"Receita por campanha aparece zerada. Causa provável?", o:["Bug do HubSpot","Negócios sem associação ao contato que tem a origem","Pipeline errado","Usuários demais"], c:1, e:"Associe contato e negócio."},
  {n:2, q:"Leads de WhatsApp sem e-mail geram duplicados. Solução?", o:["Pedir e-mail sempre","Normalizar telefone e buscar antes de criar (ou propriedade única)","Ignorar","Excluir mensalmente"], c:1, e:"Dedup por telefone."},
  {n:1, q:"Por que muitas agências combinam HubSpot gratuito com n8n?", o:["Porque o HubSpot não tem API","Porque vários recursos de workflow exigem planos pagos; o n8n cobre a lógica","Porque é obrigatório","Por causa da LGPD"], c:1, e:"Custo × flexibilidade."},
  {n:3, q:"Leads criados por API não mostram a fonte original. O que fazer?", o:["Nada","Enviar propriedades de origem capturadas (UTMs, gclid, leadgen_id) na criação","Usar só formulários do HubSpot","Excluir o lead"], c:1, e:"A API não sabe a origem sozinha."},
  {n:2, q:"Na API, a etapa do negócio deve ser informada por:", o:["Nome exibido","ID interno da etapa","Cor","Ordem"], c:1, e:"Use IDs."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m6-l3"] = {
 porque: "vendedores têm tempo limitado; lead scoring diz onde investir esse tempo. Combinado com SLA de atendimento, é o acordo que alinha marketing e vendas — e o critério que permite otimizar campanhas por qualidade.",
 objetivos: [
  "Construir um modelo de lead scoring com critérios de perfil (fit) e de interesse/comportamento.",
  "Calibrar o modelo com dados históricos (taxa de conversão por faixa de score).",
  "Segmentar leads e definir tratamentos diferentes por segmento.",
  "Definir SLA de marketing e vendas e medir seu cumprimento."
 ],
 fundamentos: `
<h3>Fit x interesse</h3>
<table><tr><th>Dimensão</th><th>Pergunta</th><th>Exemplos de critério</th></tr>
<tr><td><b>Fit (perfil)</b></td><td>É o tipo de cliente que compramos?</td><td>região atendida, serviço oferecido, orçamento, porte (B2B), cargo</td></tr>
<tr><td><b>Interesse (comportamento)</b></td><td>Está pronto para comprar agora?</td><td>urgência declarada, visitou página de preço, respondeu WhatsApp, pediu orçamento, abriu e-mails</td></tr></table>
<p>Leads com fit alto e interesse alto = prioridade máxima. Fit alto e interesse baixo = nutrição. Fit baixo = não prioritário (ou desqualificar com educação).</p>

<h3>Construindo o modelo</h3>
<ol>
<li>Liste critérios com base em conversas com vendas e nos dados de quem comprou.</li>
<li>Atribua pontos (positivos e <b>negativos</b>: fora da região −10, e-mail descartável −5, estudante procurando estágio −20).</li>
<li>Defina faixas: A (≥ 8), B (5–7), C (&lt; 5).</li>
<li><b>Calibre</b>: aplique o modelo a leads antigos e veja a taxa de venda por faixa. Se A não converte claramente mais que B, o modelo está errado.</li>
<li>Revise trimestralmente.</li>
</ol>

<h3>Segmentação e tratamento</h3>
<table><tr><th>Segmento</th><th>Tratamento</th></tr>
<tr><td>A — quente</td><td>Contato em 5 min por vendedor sênior; ligação + WhatsApp</td></tr>
<tr><td>B — morno</td><td>Contato em 1 h; qualificação por WhatsApp (pode ser assistido por IA)</td></tr>
<tr><td>C — frio</td><td>Nutrição automatizada (conteúdo, convites), sem consumir vendedor</td></tr>
<tr><td>Desqualificado</td><td>Resposta educada + motivo registrado</td></tr></table>

<h3>SLA marketing ↔ vendas</h3>
<ul>
<li><b>Marketing se compromete</b>: X leads qualificados/mês, com critérios acordados, dentro de um custo.</li>
<li><b>Vendas se compromete</b>: contato em até Y minutos, Z tentativas em N dias, registro de etapa e motivo.</li>
<li><b>Medição</b>: semanal, no CRM (tempo até o primeiro contato, % contatados, % qualificados).</li>
</ul>

<h3>Score e mídia</h3>
<p>O score (ou a etapa \"qualificado\") vira <b>evento de conversão</b> enviado à Meta e ao Google (Módulo 7). Assim, as campanhas passam a buscar leads A, não apenas formulários baratos.</p>`,
 funcionamento: `
<h3>Regras x modelos estatísticos</h3>
<p>Modelos por regras (pontos manuais) são transparentes e funcionam bem com pouco dado. Com milhares de leads e vendas, é possível usar modelos estatísticos (regressão logística, árvores) ou o score preditivo de alguns CRMs. Mesmo assim, comece por regras: são explicáveis ao vendedor.</p>
<h3>Calibração (o teste que importa)</h3>
<pre>Faixa A: 120 leads → 18 vendas (15%)
Faixa B: 300 leads → 21 vendas (7%)
Faixa C: 500 leads → 5 vendas (1%)</pre>
<p>Boa separação. Se a faixa B convertesse 14%, os pontos estariam mal distribuídos — revise critérios com maior diferença entre quem compra e quem não compra.</p>
<h3>Score que decai</h3>
<p>Interesse esfria: pontos de comportamento podem expirar (ex.: visita à página de preço vale por 30 dias). Fit não expira.</p>`,
 labsFund: [{n:"js", h:420, code:`// Lead scoring + calibração com histórico (dados fictícios) — altere pesos e veja a separação
const regras = [
  { campo: "regiao_atendida", valor: true,      pontos: 3 },
  { campo: "regiao_atendida", valor: false,     pontos: -10 },
  { campo: "servico",         valor: "implante", pontos: 3 },
  { campo: "servico",         valor: "alinhador",pontos: 2 },
  { campo: "urgencia",        valor: "este_mes", pontos: 3 },
  { campo: "urgencia",        valor: "3_meses",  pontos: 1 },
  { campo: "viu_preco",       valor: true,      pontos: 2 },
  { campo: "respondeu_whats", valor: true,      pontos: 2 }
];
const pontuar = l => regras.reduce((s, r) => s + (l[r.campo] === r.valor ? r.pontos : 0), 0);
const faixa = s => s >= 8 ? "A" : s >= 5 ? "B" : "C";

// Histórico fictício gerado: compradores tendem a ter urgência e região
const historico = [];
for (let i = 0; i < 600; i++) {
  const l = { regiao_atendida: Math.random() < .85, servico: ["implante","alinhador","limpeza"][i % 3],
              urgencia: ["este_mes","3_meses","pesquisando"][Math.floor(Math.random()*3)],
              viu_preco: Math.random() < .4, respondeu_whats: Math.random() < .5 };
  const p = .01 + (l.regiao_atendida ? .03 : 0) + (l.urgencia === "este_mes" ? .08 : l.urgencia === "3_meses" ? .03 : 0) + (l.respondeu_whats ? .05 : 0) + (l.servico === "limpeza" ? -.02 : 0);
  historico.push({ ...l, comprou: Math.random() < p });
}
const calib = {};
for (const l of historico) { const f = faixa(pontuar(l)); calib[f] = calib[f] || { leads: 0, vendas: 0 }; calib[f].leads++; if (l.comprou) calib[f].vendas++; }
for (const f of Object.keys(calib).sort()) calib[f].taxa = (calib[f].vendas / calib[f].leads * 100).toFixed(1) + "%";
console.table(calib);`}],
 diagrama: {tipo:"arvore", titulo:"Matriz fit × interesse", niveis:[
  [["Lead pontuado","fit + interesse"]],
  [["A: fit alto + interesse alto","vendedor em 5 min"],["B: fit alto + interesse médio","qualificação em 1 h"],["C: fit/interesse baixo","nutrição automatizada"],["Desqualificado","resposta educada + motivo"]]
 ]},
 demo: {
  intro: "Implementação do score no CRM e no fluxo de distribuição.",
  ambiente: "CRM + n8n (simulado)",
  passos: [
   {tela:"Formulário/qualificação · Campos usados", campos:[["regiao","cidade normalizada → atendida?"],["servico","lista"],["urgencia","este mês / 3 meses / pesquisando"],["comportamento","viu preço (site), respondeu WhatsApp (CRM)"]], narracao:"Critérios vindos do formulário, do site e do atendimento."},
   {tela:"n8n · Code · Score", campos:[["Saída","score: 9 · faixa: A"],["Gravação","propriedades lead_score e lead_faixa no CRM",true]], narracao:"Score calculado na entrada e atualizado com comportamento."},
   {tela:"Distribuição por faixa", campos:[["A","vendedor sênior + alerta imediato"],["B","rodízio geral"],["C","sequência de nutrição"]], narracao:"Tratamento diferente por segmento."},
   {tela:"Relatório de calibração (90 dias)", campos:[["A","15% de vendas"],["B","7%"],["C","1%"]], narracao:"O modelo separa bem — manter e revisar no trimestre."},
   {tela:"Painel de SLA", campos:[["Mediana até 1º contato (A)","4 min ✓"],["% contatados em 1 h (B)","72% (meta 85%)",true]], narracao:"SLA medido semanalmente com marketing e vendas."}
  ],
  videos: [{t:"HubSpot Academy — lead scoring e alinhamento marketing-vendas", url:"https://academy.hubspot.com", nota:"Curso oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Score que não separava", html:`<p>O modelo dava +5 para \"abriu e-mail\". Na calibração, A e B convertiam igual. Abrir e-mail não diferenciava compradores (aberturas automáticas inflavam). Substituído por \"respondeu WhatsApp\" e \"viu preço\", a faixa A passou a converter 2× mais.</p>`},
  {t:"Exemplo 2 — Pontos negativos", html:`<p>Uma escola recebia muitos leads de pessoas procurando \"vaga de professor\". Pergunta no formulário + pontuação −20 tirou esses leads da fila comercial automaticamente.</p>`},
  {t:"Exemplo 3 — SLA que mudou a conversa", html:`<p>Marketing reclamava da demora de vendas; vendas reclamava da qualidade. Com SLA mensurado: leads A eram contatados em 3 h (meta 5 min) e leads C eram 60% do volume. Os dois lados agiram: vendas reorganizou plantão; marketing otimizou campanhas para leads qualificados.</p>`}
 ],
 guiada: {
  intro: "Construa e calibre seu modelo.",
  passos: [
   "Rode o simulador da aba Funcionamento algumas vezes e observe as taxas por faixa.",
   "Altere pesos (ex.: urgência 5 pontos) e veja se a separação melhora.",
   "Escreva o seu modelo para o negócio fictício: 6–10 critérios com pontos positivos e negativos.",
   "Defina faixas e tratamento por faixa.",
   "Escreva o SLA de marketing e vendas com métricas e frequência de revisão.",
   "Crie no CRM de estudos as propriedades lead_score e lead_faixa."
  ],
  check: [
   "Simulador executado e observado",
   "Pesos alterados e efeito analisado",
   "Modelo próprio escrito",
   "Faixas e tratamentos definidos",
   "SLA escrito",
   "Propriedades criadas no CRM"
  ]
 },
 independente: {
  cenario: "Uma empresa fictícia de software para clínicas (B2B, ticket anual R$ 6.000) recebe 400 leads/mês: donos de clínica, recepcionistas, estudantes, concorrentes e clínicas fora do Brasil. Vendas reclama que perde tempo; marketing quer saber quais campanhas trazem clientes. Dados disponíveis: cargo, nº de profissionais na clínica, cidade/país, página de preço visitada, demo pedida, e-mail corporativo × gratuito.",
  tarefa: "Crie o modelo de lead scoring (critérios, pontos, faixas), explique como calibrar com o histórico, defina o tratamento por faixa (incluindo nutrição) e o SLA marketing ↔ vendas, e como o score alimenta a otimização das campanhas. Implemente o cálculo em JavaScript e teste com 8 leads fictícios variados.",
  criterios: [
   "Critérios de fit e interesse adequados ao B2B, com negativos",
   "Faixas e tratamentos coerentes",
   "Plano de calibração com histórico",
   "SLA bilateral mensurável",
   "Código testado com 8 leads"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para gerar hipóteses de critérios — valide com dados.",
  prompt: "Sugira critérios de lead scoring (fit e interesse) para uma clínica de implantes dentários que recebe leads por formulário e WhatsApp. Para cada critério, indique como obter o dado, pontos sugeridos e como verificar se o critério realmente diferencia compradores. Inclua critérios negativos.",
  validar: [
   "Algum critério usa dado sensível (saúde detalhada, renda) sem necessidade? Remova.",
   "Os critérios são observáveis com os dados que você tem?",
   "Planeje a calibração antes de confiar nos pontos sugeridos."
  ],
  armadilha: "IAs sugerem critérios baseados em estereótipos (idade, gênero, bairro) que podem ser discriminatórios e não preditivos."
 },
 agencia: {
  intro: "Avalie a qualificação de leads de um cliente (com autorização).",
  tarefas: [
   "Verifique se existe score/critério de qualificação no CRM.",
   "Meça taxa de venda por faixa ou por resposta de qualificação.",
   "Verifique se há SLA acordado e medido."
  ],
  entregavel: "proposta de modelo de score e SLA para o cliente."
 },
 erros: [
  ["Pontos sem calibração", "Modelo bonito que não prevê nada."],
  ["Só pontos positivos", "Leads inadequados com score alto."],
  ["Critérios discriminatórios ou sensíveis", "Risco ético e legal."],
  ["Score que nunca expira", "Interesse antigo inflando prioridade."],
  ["SLA só de um lado", "Conflito marketing × vendas."]
 ],
 glossario: [
  ["Lead scoring","Pontuação de leads para priorização."],
  ["Fit","Adequação do lead ao perfil de cliente ideal."],
  ["Interesse/comportamento","Sinais de intenção de compra."],
  ["Calibração","Verificação da taxa de conversão por faixa de score."],
  ["Nutrição","Comunicação automatizada para leads ainda não prontos."],
  ["SLA marketing-vendas","Acordo de compromissos mensuráveis entre as áreas."],
  ["ICP","Perfil de cliente ideal."]
 ],
 materiais: [M6_DOCS.hsacademy, M6_DOCS.hskb],
 quiz: [
  {n:1, q:"Qual a diferença entre fit e interesse?", o:["Nenhuma","Fit: perfil adequado; interesse: sinais de intenção agora","Fit é comportamento","Interesse é região"], c:1, e:"Ambos compõem a prioridade."},
  {n:2, q:"Na calibração, A e B convertem igual. O que fazer?", o:["Nada","Revisar critérios/pesos para separar quem compra de quem não compra","Aumentar a verba","Excluir a faixa B"], c:1, e:"O modelo precisa discriminar."},
  {n:2, q:"Por que usar pontos negativos?", o:["Para punir","Para rebaixar leads inadequados (fora da região, procurando emprego)","Para reduzir o CRM","Não usar"], c:1, e:"Evita falsos positivos."},
  {n:1, q:"Leads C (frios) devem receber:", o:["Ligação imediata do sênior","Nutrição automatizada sem consumir vendedores","Nada","Exclusão"], c:1, e:"Tratamento proporcional."},
  {n:3, q:"Como o score ajuda as campanhas de mídia?", o:["Não ajuda","Enviando eventos de lead qualificado à Meta/Google para otimizar por qualidade","Aumentando o CPC","Trocando criativos"], c:1, e:"Ligação com o Módulo 7."},
  {n:2, q:"Um SLA bem feito inclui:", o:["Apenas metas de marketing","Compromissos de marketing e de vendas, medidos periodicamente","Só tempo de resposta","Só volume"], c:1, e:"Bilateral e mensurável."}
 ]
};

/* ============================ AULA 4 ============================ */
PA.lessons["m6-l4"] = {
 porque: "no Brasil, o WhatsApp é onde vendas acontecem. Saber operar a WhatsApp Business Platform (Cloud API) — templates, janela de atendimento, qualidade do número, custos e regras — é o que permite automatizar com escala sem ter o número bloqueado.",
 objetivos: [
  "Diferenciar WhatsApp Business App e WhatsApp Business Platform (Cloud API), e o papel dos provedores (BSPs).",
  "Explicar a janela de atendimento de 24 h, mensagens de template e suas categorias.",
  "Configurar número de teste, enviar template e receber mensagens via webhook.",
  "Gerenciar opt-in, qualidade, limites de mensagens e custos."
 ],
 fundamentos: `
<h3>App x Platform</h3>
<table><tr><th></th><th>WhatsApp Business App</th><th>WhatsApp Business Platform (Cloud API)</th></tr>
<tr><td>Uso</td><td>Celular/computador, pequena operação</td><td>Integração com sistemas, automação, várias pessoas</td></tr>
<tr><td>Automação</td><td>Respostas rápidas e ausência</td><td>Completa via API (n8n, CRM, chatbots, IA)</td></tr>
<tr><td>Escala</td><td>Limitada</td><td>Alta, com limites por qualidade</td></tr>
<tr><td>Custo</td><td>Gratuito</td><td>Cobrança por mensagens de template conforme categoria e país (consulte a tabela atual)</td></tr></table>
<p>Acesso à Platform: diretamente pela Cloud API (Meta) ou via <b>BSP</b> (provedor parceiro — oferece painel, inbox, suporte). Ferramentas de atendimento (Kommo, Zenvia, Take Blip, 360dialog, Twilio etc.) atuam como BSP ou sobre um. Há também a opção de usar o mesmo número no app e na API (coexistência), com regras próprias — verifique a documentação.</p>

<h3>A janela de atendimento de 24 horas</h3>
<ul>
<li>Quando o <b>cliente envia uma mensagem</b>, abre-se uma janela de 24 h em que a empresa pode responder com <b>mensagens livres</b> (texto, mídia, botões interativos).</li>
<li>Fora da janela (ou para iniciar a conversa), a empresa só pode enviar <b>mensagens de template</b> previamente aprovadas.</li>
</ul>

<h3>Templates e categorias</h3>
<table><tr><th>Categoria</th><th>Uso</th><th>Exemplo</th></tr>
<tr><td><b>Marketing</b></td><td>Promoções, convites, reengajamento</td><td>\"Temos horários para avaliação esta semana...\"</td></tr>
<tr><td><b>Utilidade</b></td><td>Atualizações de algo que o cliente pediu/fez</td><td>\"Sua avaliação está confirmada para 22/12 às 14h\"</td></tr>
<tr><td><b>Autenticação</b></td><td>Códigos de verificação</td><td>\"Seu código é 123456\"</td></tr></table>
<p>Templates passam por aprovação; a Meta pode recategorizar (ex.: utilidade com conteúdo promocional → marketing). Variáveis (<code>{{1}}</code>) personalizam. Os preços variam por categoria e país e o modelo de cobrança muda periodicamente: consulte a página oficial de preços.</p>

<h3>Opt-in e qualidade</h3>
<ul>
<li>É preciso <b>consentimento</b> (opt-in) para enviar mensagens pelo WhatsApp, deixando claro que a pessoa receberá mensagens da empresa nesse canal.</li>
<li>O número tem <b>classificação de qualidade</b> (alta/média/baixa) baseada em bloqueios e denúncias. Qualidade baixa reduz limites e pode restringir o envio.</li>
<li><b>Limites de mensagens</b>: número de destinatários únicos por período, que aumenta com bom uso e qualidade.</li>
<li>Ofereça <b>opt-out</b> fácil (\"responda SAIR\") e respeite-o.</li>
</ul>

<h3>Política</h3>
<p>A Política de Mensagens do WhatsApp Business proíbe certos produtos/conteúdos e exige transparência. Desde 2026, os termos da plataforma restringem o uso da API para oferecer assistentes de IA de propósito geral; automação e IA para atender os clientes do próprio negócio seguem permitidas — confira os termos vigentes antes de projetar assistentes (aula 11).</p>`,
 funcionamento: `
<h3>Enviar um template pela Cloud API</h3>
<pre>POST https://graph.facebook.com/v{versão}/{PHONE_NUMBER_ID}/messages
Authorization: Bearer {TOKEN_DO_USUARIO_DO_SISTEMA}
Content-Type: application/json

{
  "messaging_product": "whatsapp",
  "to": "5527999990000",
  "type": "template",
  "template": {
    "name": "confirmacao_avaliacao",
    "language": { "code": "pt_BR" },
    "components": [
      { "type": "body", "parameters": [
        { "type": "text", "text": "Maria" },
        { "type": "text", "text": "22/12 às 14h" } ] }
    ]
  }
}</pre>
<h3>Receber mensagens (webhook)</h3>
<p>A Meta envia ao seu webhook (n8n) eventos de <b>mensagens recebidas</b> (texto, áudio, botão clicado) e <b>status</b> (enviada, entregue, lida, falhou). Mesmos cuidados do Módulo 4: verificação, assinatura, resposta rápida, deduplicação pelo ID da mensagem (<code>wamid</code>).</p>
<h3>Erros comuns da API</h3>
<ul><li>Template inexistente/não aprovado ou idioma diferente.</li><li>Número fora da janela tentando mensagem livre.</li><li>Parâmetros em quantidade diferente das variáveis do template.</li><li>Destinatário sem WhatsApp ou formato de número inválido.</li><li>Limite de mensagens/qualidade.</li></ul>`,
 labsFund: [{n:"js", h:360, code:`// Decisão: mensagem livre (dentro da janela de 24 h) ou template? + montagem do payload
const agora = new Date("2026-12-21T15:00:00-03:00");
const contatos = [
  { nome: "Maria", telefone: "5527999990000", ultimaMsgCliente: "2026-12-21T10:30:00-03:00", optin: true },
  { nome: "Bruno", telefone: "5527988880000", ultimaMsgCliente: "2026-12-19T09:00:00-03:00", optin: true },
  { nome: "Carla", telefone: "5527977770000", ultimaMsgCliente: null, optin: false }
];
for (const c of contatos) {
  if (!c.optin) { console.log(c.nome, "→ sem opt-in: NÃO enviar"); continue; }
  const horas = c.ultimaMsgCliente ? (agora - new Date(c.ultimaMsgCliente)) / 3600000 : Infinity;
  const payload = horas < 24
    ? { messaging_product: "whatsapp", to: c.telefone, type: "text", text: { body: \`Oi, \${c.nome}! Conseguimos um horário amanhã às 14h. Fica bom?\` } }
    : { messaging_product: "whatsapp", to: c.telefone, type: "template",
        template: { name: "convite_avaliacao", language: { code: "pt_BR" },
          components: [{ type: "body", parameters: [{ type: "text", text: c.nome }] }] } };
  console.log(c.nome, "→", horas < 24 ? "janela aberta (" + horas.toFixed(1) + " h): mensagem livre" : "fora da janela: template", payload);
}`}],
 diagrama: {tipo:"fluxo", titulo:"Conversa via Cloud API", nos:[["Opt-in","consentimento registrado"],["Template","inicia (fora da janela)"],["Cliente responde","abre janela de 24 h"],["Mensagens livres","atendimento/bot/IA"],["Webhook","mensagens + status"],["CRM","registro da conversa"]]},
 demo: {
  intro: "Configuração do número de teste da Cloud API e envio de template pelo n8n.",
  ambiente: "Meta for Developers + WhatsApp Manager + n8n (simulado)",
  passos: [
   {tela:"Meta for Developers · App · WhatsApp · Primeiros passos", campos:[["Número de teste","fornecido pela Meta"],["Destinatários de teste","até 5 números verificados (o seu)",true],["Token temporário","apenas para teste — produção usa usuário do sistema"]], narracao:"Ambiente de teste gratuito para aprender."},
   {tela:"WhatsApp Manager · Modelos de mensagem · Criar", campos:[["Nome","confirmacao_avaliacao"],["Categoria","Utilidade"],["Idioma","Português (BR)"],["Corpo","Olá, {{1}}! Sua avaliação está confirmada para {{2}}. Responda 1 para confirmar ou 2 para remarcar."],["Status","Em análise → Aprovado"]], narracao:"Template de utilidade, com variáveis e próximo passo claro."},
   {tela:"n8n · WhatsApp node / HTTP Request", campos:[["Operação","Enviar template"],["Phone Number ID","(do app)"],["Parâmetros","{{ $json.nome }}, {{ $json.data_hora }}",true],["Credencial","token de usuário do sistema"]], narracao:"Envio automatizado com credencial correta."},
   {tela:"n8n · Webhook (mensagens)", campos:[["Evento recebido","texto '1' do contato"],["Ação","Atualizar etapa para 'Avaliação confirmada' no CRM"],["Janela","aberta por 24 h"]], narracao:"A resposta do cliente abre a janela para mensagens livres."},
   {tela:"WhatsApp Manager · Qualidade", campos:[["Classificação","Alta"],["Limite atual","(nível do número)"],["Alerta","Monitorar bloqueios após campanhas de marketing"]], narracao:"Qualidade alta mantém limites e reputação."}
  ],
  videos: [{t:"WhatsApp Cloud API — primeiros passos", url:"https://developers.facebook.com/docs/whatsapp/cloud-api/get-started", nota:"Documentação técnica oficial"},{t:"WhatsApp — modelos de mensagem", url:"https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates", nota:"Documentação técnica oficial"},{t:"WhatsApp — preços", url:"https://developers.facebook.com/docs/whatsapp/pricing", nota:"Consulte sempre a tabela vigente"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Número com qualidade baixa", html:`<p>Uma loja enviou template de promoção para 8.000 contatos de uma lista antiga sem opt-in claro. Muitos bloqueios → qualidade baixa → limites reduzidos, atrapalhando até as confirmações de pedido. Recuperação: pausar marketing, segmentar só quem interagiu recentemente, mensagens relevantes e opt-out fácil.</p>`},
  {t:"Exemplo 2 — Template recategorizado", html:`<p>\"Sua avaliação foi confirmada! Aproveite 10% de desconto no clareamento\" foi submetido como utilidade e reclassificado como marketing (custo maior e regras diferentes). Separar confirmação (utilidade) de oferta (marketing) resolveu.</p>`},
  {t:"Exemplo 3 — Fora da janela", html:`<p>A automação tentava enviar texto livre de follow-up 3 dias após o lead. Todas as mensagens falhavam. Trocar por template aprovado de reengajamento (marketing) corrigiu — com opt-in e frequência controlada.</p>`}
 ],
 guiada: {
  intro: "Use o número de teste da Cloud API (gratuito) com o seu próprio WhatsApp como destinatário.",
  passos: [
   "Rode o simulador da aba Funcionamento e altere horários para testar dentro e fora da janela.",
   "Crie um app no Meta for Developers, adicione o produto WhatsApp e verifique seu número como destinatário de teste.",
   "Envie o template padrão de teste (hello_world) pelo painel e depois pelo n8n (HTTP Request ou nó WhatsApp).",
   "Crie e submeta um template de utilidade com 2 variáveis (use dados fictícios).",
   "Configure o webhook de mensagens no n8n e responda ao número de teste; veja o evento chegar.",
   "Escreva sua política de opt-in/opt-out e frequência de mensagens de marketing."
  ],
  check: [
   "Simulador de janela testado",
   "App e número de teste configurados",
   "Template enviado pelo painel e pelo n8n",
   "Template próprio submetido",
   "Webhook de mensagens recebendo eventos",
   "Política de opt-in/opt-out escrita"
  ]
 },
 independente: {
  cenario: "Uma clínica fictícia quer usar a Cloud API para: (1) responder em 1 minuto todo lead do formulário; (2) confirmar e lembrar avaliações (24 h e 2 h antes); (3) reativar pacientes que não voltam há 1 ano; (4) mandar promoções mensais para toda a base de 6.000 contatos (que vieram de fichas em papel sem consentimento para WhatsApp).",
  tarefa: "Para cada uso: categoria de template ou mensagem livre, texto proposto com variáveis, regras de janela, opt-in necessário, riscos de qualidade/limites e custos (qualitativamente — com referência à tabela oficial). Diga o que você não faria (e por quê) e proponha como construir uma base com consentimento.",
  criterios: [
   "Categorias corretas (utilidade × marketing) e uso da janela",
   "Textos claros com variáveis e opt-out quando cabível",
   "Recusa justificada da promoção para base sem consentimento (LGPD/política)",
   "Plano de construção de opt-in",
   "Riscos de qualidade e custos considerados"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para redigir templates — e revise como a Meta faria.",
  prompt: "Escreva 4 templates de WhatsApp para uma clínica odontológica: confirmação de avaliação (utilidade), lembrete 2 h antes (utilidade), reativação de paciente (marketing) e pós-atendimento pedindo avaliação (utilidade ou marketing? explique). Use variáveis {{1}}, {{2}}, linguagem simples, sem promessas de resultado, e inclua opção de parar de receber quando for marketing.",
  validar: [
   "Algum template de utilidade tem conteúdo promocional (seria recategorizado)?",
   "As variáveis estão numeradas em sequência e fazem sentido?",
   "Os textos respeitam as regras do conselho de odontologia (sem preço/promessa)?"
  ],
  armadilha: "IAs misturam oferta em mensagens de utilidade e esquecem o opt-out em marketing."
 },
 agencia: {
  intro: "Avalie o uso de WhatsApp de um cliente (com autorização).",
  tarefas: [
   "Identifique se usa App ou Platform (e qual BSP).",
   "Verifique opt-in, qualidade do número e templates existentes.",
   "Liste oportunidades de automação dentro das regras."
  ],
  entregavel: "diagnóstico de WhatsApp com plano de automação."
 },
 erros: [
  ["Mensagem livre fora da janela", "Falha no envio. Use template."],
  ["Promoção em template de utilidade", "Recategorização/reprovação."],
  ["Disparo para base sem opt-in", "Bloqueios, qualidade baixa e risco LGPD."],
  ["Token temporário em produção", "Expira. Use usuário do sistema."],
  ["Sem opt-out", "Denúncias e desrespeito ao titular."]
 ],
 glossario: [
  ["WhatsApp Business Platform","Solução de API do WhatsApp para empresas."],
  ["Cloud API","API do WhatsApp hospedada pela Meta."],
  ["BSP","Provedor de soluções de negócio parceiro da Meta."],
  ["Janela de atendimento (24 h)","Período após mensagem do cliente para mensagens livres."],
  ["Template","Mensagem pré-aprovada para iniciar conversas/fora da janela."],
  ["Categorias de template","Marketing, utilidade, autenticação."],
  ["Classificação de qualidade","Indicador do número baseado em feedback dos usuários."],
  ["wamid","Identificador de mensagem do WhatsApp."]
 ],
 materiais: [M6_DOCS.wacloud, M6_DOCS.wastart, M6_DOCS.watemplates, M6_DOCS.wapricing, M6_DOCS.wapolicy],
 quiz: [
  {n:1, q:"Quando a empresa pode enviar mensagens livres?", o:["Sempre","Dentro de 24 h após a última mensagem do cliente","Só à noite","Nunca"], c:1, e:"Fora da janela, só templates."},
  {n:2, q:"\"Sua avaliação está confirmada para 22/12\" é template de:", o:["Marketing","Utilidade","Autenticação","Serviço livre"], c:1, e:"Atualização de algo que o cliente solicitou."},
  {n:2, q:"Disparo de promoção para base sem opt-in tende a:", o:["Aumentar vendas sem risco","Gerar bloqueios, reduzir qualidade/limites e violar regras e LGPD","Não ter efeito","Melhorar a qualidade"], c:1, e:"Consentimento é pré-requisito."},
  {n:1, q:"Qual token usar em produção para a Cloud API?", o:["Token temporário do painel","Token de usuário do sistema com permissões mínimas","Senha do Facebook","Nenhum"], c:1, e:"Tokens temporários expiram."},
  {n:3, q:"Follow-up de 3 dias falha sempre. Causa provável?", o:["Número errado","Mensagem livre fora da janela de 24 h","Falta de imagem","Horário"], c:1, e:"Use template aprovado."},
  {n:2, q:"Onde consultar o custo atual das mensagens?", o:["Blogs","Página oficial de preços da WhatsApp Business Platform","Grupos","Não há custo"], c:1, e:"Preços e modelo mudam."}
 ]
};
