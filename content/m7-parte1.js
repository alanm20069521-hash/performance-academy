// Módulo 7 — Integração de Marketing e Automação · Aulas 1 a 5
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const M7_DOCS = {
  capi: ["Meta — API de Conversões", "https://developers.facebook.com/docs/marketing-api/conversions-api", "Documentação técnica oficial"],
  capicrm: ["Meta — API de Conversões para CRM (eventos de etapas de lead)", "https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration", "Documentação técnica oficial"],
  leadads: ["Meta — Lead Ads (webhooks e API)", "https://developers.facebook.com/docs/marketing-api/guides/lead-ads", "Documentação técnica oficial"],
  gadsOffline: ["Google Ads — importação de conversões offline", "https://support.google.com/google-ads/answer/2401634", "Documentação oficial"],
  gadsEC: ["Google Ads — conversões otimizadas (inclusive para leads)", "https://support.google.com/google-ads/answer/9888656", "Documentação oficial"],
  gadsLeadForm: ["Google Ads — recursos de formulário de lead (webhook)", "https://developers.google.com/google-ads/webhook/docs/overview", "Documentação técnica oficial"],
  sgtm: ["Google Tag Manager — tagueamento do lado do servidor", "https://developers.google.com/tag-platform/tag-manager/server-side", "Documentação técnica oficial"],
  consent: ["Modo de consentimento — guia técnico", "https://developers.google.com/tag-platform/security/guides/consent", "Documentação técnica oficial"],
  pagespeed: ["PageSpeed Insights", "https://pagespeed.web.dev", "Ferramenta oficial"],
  webvitals: ["Core Web Vitals (web.dev)", "https://web.dev/articles/vitals", "Documentação oficial"],
  looker: ["Central de Ajuda do Looker Studio", "https://support.google.com/looker-studio", "Documentação oficial"],
  ga4: ["Central de Ajuda do Google Analytics", "https://support.google.com/analytics", "Documentação oficial"],
  lgpd: ["LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", "Legislação"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m7-l1"] = {
 porque: "este é o módulo em que tráfego pago e automação viram uma única operação. O profissional que enxerga a arquitetura inteira — do anúncio à receita e de volta às plataformas — é exatamente o perfil que agências e empresas têm dificuldade de encontrar.",
 prereq: "Módulos 1 a 6.",
 objetivos: [
  "Desenhar a arquitetura de uma operação de aquisição: fontes, captura, rastreamento, CRM, atendimento, venda, relatório e retorno às plataformas.",
  "Definir a fonte da verdade de cada dado e os identificadores que conectam os sistemas.",
  "Mapear o fluxo de dados e os pontos de perda de informação.",
  "Priorizar a construção em fases com ganho de negócio em cada uma."
 ],
 fundamentos: `
<h3>O ciclo completo</h3>
<pre>Anúncio (Meta/Google) ──clique/visualização──► Landing page / Formulário / WhatsApp
      ▲                                                 │ captura de origem (UTM, gclid, fbclid, fbp/fbc)
      │                                                 ▼
  Otimização ◄── conversões offline (CAPI, Google) ◄── CRM (fonte da verdade do funil)
      │                                                 │ distribuição, atendimento, IA
      ▼                                                 ▼
  Relatório integrado (mídia + CRM + vendas) ◄──── Etapas: qualificado → oportunidade → venda</pre>

<h3>Fonte da verdade por dado</h3>
<table><tr><th>Dado</th><th>Fonte da verdade</th><th>Observação</th></tr>
<tr><td>Gasto de mídia</td><td>Plataformas de anúncio</td><td>Importado diariamente</td></tr>
<tr><td>Lead (existência, origem)</td><td>CRM</td><td>Com origem capturada na entrada</td></tr>
<tr><td>Qualificação, etapa, motivo</td><td>CRM</td><td>Registrado pelo comercial/automação</td></tr>
<tr><td>Venda e valor</td><td>CRM ou ERP/financeiro</td><td>Conferir com o financeiro</td></tr>
<tr><td>Comportamento no site</td><td>GA4</td><td>Amostral/consentimento</td></tr>
<tr><td>Atribuição tática</td><td>Plataformas</td><td>Para otimizar, não para somar</td></tr></table>

<h3>Identificadores que costuram tudo</h3>
<table><tr><th>Identificador</th><th>Origem</th><th>Uso</th></tr>
<tr><td><code>gclid</code> / <code>gbraid</code> / <code>wbraid</code></td><td>Clique no Google Ads</td><td>Conversões offline no Google</td></tr>
<tr><td><code>fbclid</code> → cookie <code>_fbc</code>; cookie <code>_fbp</code></td><td>Clique/navegador (Meta)</td><td>Correspondência na CAPI</td></tr>
<tr><td><code>leadgen_id</code> (lead_id)</td><td>Formulário instantâneo Meta</td><td>CAPI para CRM (leads de conversão)</td></tr>
<tr><td>UTMs</td><td>URL do anúncio</td><td>Relatórios por campanha/anúncio</td></tr>
<tr><td>ID do contato/negócio</td><td>CRM</td><td>external_id, junções internas</td></tr>
<tr><td>E-mail/telefone (com hash)</td><td>Formulário</td><td>Conversões otimizadas e CAPI</td></tr></table>

<h3>Construção em fases (cada uma entrega valor)</h3>
<ol>
<li><b>Captura e CRM</b>: todo lead no CRM em tempo real com origem (Módulos 5–6).</li>
<li><b>Atendimento</b>: distribuição, SLA e follow-up (aula 6).</li>
<li><b>Conversões offline</b>: etapas do CRM de volta à Meta e ao Google (aula 7).</li>
<li><b>Relatório integrado</b>: custo por oportunidade e por venda por campanha (aula 8).</li>
<li><b>Otimização contínua</b>: diagnóstico e testes (aula 9).</li>
</ol>`,
 funcionamento: `
<h3>Onde a informação se perde</h3>
<ul>
<li>Clique → página: redirecionamentos que removem parâmetros; página lenta (pessoa sai).</li>
<li>Página → formulário: UTMs não persistidas; formulário em outra página/domínio.</li>
<li>Formulário → CRM: integração sem campos de origem; duplicados.</li>
<li>WhatsApp: conversa sem origem; vendedor fora do CRM.</li>
<li>CRM → venda: etapas não atualizadas; venda registrada só no financeiro.</li>
<li>CRM → plataformas: sem conversões offline, as campanhas otimizam para o lead mais barato, não para o cliente.</li>
</ul>
<h3>O efeito composto</h3>
<p>Uma operação integrada melhora dois lados ao mesmo tempo: o comercial atende mais rápido e com contexto (mais vendas por lead) e as plataformas aprendem quais leads viram clientes (mais leads bons por real). É a principal alavanca de crescimento sustentável depois que o básico de mídia está bem feito.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Operação integrada de aquisição", nos:[["Anúncios","Meta · Google"],["Captura","página/form/WhatsApp + origem"],["CRM","fonte da verdade"],["Atendimento","distribuição · IA · SLA"],["Venda","valor"],["Retorno","conversões offline + relatório"]]},
 labsFund: [{n:"json", h:280, path:"identificadores.google", code:`{
  "operacao": "Clínica Sorriso Serra (fictícia)",
  "fontes_de_lead": ["Meta Lead Ads", "Meta anúncios de mensagem (WhatsApp)", "Google Pesquisa → landing page", "Orgânico (site/Instagram)"],
  "identificadores": {
    "google": ["gclid", "gbraid", "wbraid", "utm_*"],
    "meta": ["fbclid → _fbc", "_fbp", "leadgen_id", "ctwa_clid (cliques para WhatsApp)", "utm_*"],
    "internos": ["contact_id", "deal_id"]
  },
  "fonte_da_verdade": { "gasto": "plataformas", "lead_e_origem": "CRM", "venda": "CRM + financeiro" },
  "retorno_as_plataformas": { "meta": "CAPI para CRM por etapa", "google": "importação offline por gclid + conversões otimizadas para leads" }
}`}],
 demo: {
  intro: "Mapa da operação atual × alvo de um cliente, levantado em uma reunião de diagnóstico.",
  ambiente: "Quadro de arquitetura (simulado)",
  passos: [
   {tela:"Situação atual", campos:[["Leads","Lead Ads baixados em CSV · site envia e-mail · WhatsApp no celular da recepção"],["CRM","planilha"],["Medição","CPL nas plataformas; vendas no caderno"]], narracao:"Ponto de partida comum em pequenas e médias empresas."},
   {tela:"Perdas identificadas", campos:[["Origem","70% dos leads sem campanha identificável",true],["Velocidade","1º contato em 6 h"],["Plataformas","otimizando para formulário barato"]], narracao:"Cada perda tem custo em vendas e em eficiência de mídia."},
   {tela:"Arquitetura alvo", campos:[["Captura","webhooks → n8n → CRM com origem"],["Atendimento","rodízio + SLA + assistente"],["Retorno","CAPI CRM + Google offline"],["Relatório","custo por venda por campanha"]], narracao:"Operação integrada em 4 camadas."},
   {tela:"Roadmap em fases", campos:[["Semanas 1–2","captura e CRM"],["Semanas 3–4","atendimento e SLA"],["Semanas 5–6","conversões offline"],["Semanas 7–8","relatório integrado"]], narracao:"Cada fase entrega valor mensurável."}
  ],
  videos: [{t:"Meta — API de Conversões para CRM", url:"https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration", nota:"Documentação técnica oficial"},{t:"Google Ads — importação de conversões offline", url:"https://support.google.com/google-ads/answer/2401634", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Mais leads, menos vendas", html:`<p>Uma imobiliária dobrou os leads baixando o CPL, mas as visitas caíram. As plataformas otimizavam para formulários; sem retorno do CRM, não sabiam quais leads viravam visita. A fase 3 (conversões offline) inverteu a tendência em 2 meses.</p>`},
  {t:"Exemplo 2 — A fonte da verdade em disputa", html:`<p>Marketing apresentava 140 vendas (Meta + Google); comercial, 90; financeiro, 84 (descontando cancelamentos). Definir CRM+financeiro como fonte da verdade da venda e plataformas apenas para otimização acabou com as reuniões de \"quem está certo\".</p>`},
  {t:"Exemplo 3 — Identificador que faltava", html:`<p>Anúncios de clique para WhatsApp não levavam origem ao CRM. Capturar o identificador de clique do anúncio (enviado no webhook da mensagem de anúncios click-to-WhatsApp) e a campanha permitiu medir custo por venda desse canal.</p>`}
 ],
 guiada: {
  intro: "Mapeie a operação de um negócio fictício (ou de um cliente com autorização).",
  passos: [
   "Desenhe o ciclo completo do negócio no modelo da aba Fundamentos.",
   "Preencha a tabela de fonte da verdade para 8 dados.",
   "Liste os identificadores disponíveis em cada canal e onde serão armazenados no CRM.",
   "Marque os pontos de perda de informação atuais.",
   "Escreva o roadmap em 4 fases com ganho esperado de cada uma.",
   "Adapte o JSON da aba Funcionamento para o seu negócio e valide."
  ],
  check: [
   "Ciclo desenhado",
   "Fonte da verdade definida",
   "Identificadores mapeados",
   "Pontos de perda marcados",
   "Roadmap em fases",
   "JSON da operação validado"
  ]
 },
 independente: {
  cenario: "Uma rede fictícia de escolas de inglês (4 unidades) investe R$ 30.000/mês em Meta e Google. Leads chegam por formulário do site, Lead Ads, WhatsApp (anúncios de clique para mensagem) e telefone. O CRM é o Pipedrive, usado parcialmente; matrículas são confirmadas no sistema acadêmico. A direção quer saber \"quanto custa cada matrícula por campanha\" e crescer 30% sem aumentar o custo por matrícula.",
  tarefa: "Entregue a arquitetura da operação integrada: diagrama, fonte da verdade de cada dado, identificadores por canal (incluindo telefone e WhatsApp), pontos de perda atuais prováveis, integrações necessárias, papel de cada sistema, roadmap em fases com metas e os principais riscos (técnicos, de processo e LGPD).",
  criterios: [
   "Diagrama coerente do ciclo completo",
   "Fonte da verdade definida (matrícula no sistema acadêmico/CRM)",
   "Identificadores por canal, incluindo WhatsApp e telefone",
   "Roadmap em fases com ganho mensurável",
   "Riscos e mitigação"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para encontrar lacunas na sua arquitetura.",
  prompt: "Revise esta arquitetura de operação de aquisição (cole a sua). Para cada canal (formulário, Lead Ads, WhatsApp, telefone), verifique se a origem chega ao CRM e se a venda volta às plataformas. Aponte lacunas, identificadores faltando, riscos de dupla contagem e de LGPD, e sugira a ordem de implementação.",
  validar: [
   "Os identificadores citados existem e são capturáveis no canal (confira na documentação)?",
   "A ordem sugerida entrega valor cedo?",
   "Alguma sugestão exige dados pessoais além do necessário?"
  ],
  armadilha: "IAs podem citar identificadores ou integrações inexistentes para certos canais (ex.: telefone). Confirme cada um."
 },
 agencia: {
  intro: "Faça o diagnóstico de arquitetura de um cliente (com autorização).",
  tarefas: [
   "Entreviste mídia, comercial e financeiro sobre como o lead vira venda.",
   "Desenhe a arquitetura atual e as perdas.",
   "Proponha as fases."
  ],
  entregavel: "documento de diagnóstico de operação (atual × alvo × fases)."
 },
 erros: [
  ["Começar pelo dashboard", "Sem dados confiáveis, o painel engana. Comece pela captura."],
  ["Não definir fonte da verdade", "Disputas intermináveis de números."],
  ["Ignorar canais \"difíceis\" (WhatsApp, telefone)", "Grande parte das vendas fica sem origem."],
  ["Não devolver vendas às plataformas", "Campanhas otimizam para leads baratos."],
  ["Projeto \"big bang\"", "Demora e risco. Fases com valor."]
 ],
 glossario: [
  ["Operação integrada","Mídia, captura, CRM, atendimento e relatório conectados por dados."],
  ["Fonte da verdade","Sistema oficial para um determinado dado."],
  ["Identificador de clique","Parâmetro que identifica o clique no anúncio (gclid, fbclid...)."],
  ["Conversão offline","Evento que acontece fora do site (CRM/venda) enviado às plataformas."],
  ["ctwa_clid","Identificador de clique em anúncios que levam ao WhatsApp (click-to-WhatsApp)."],
  ["Roadmap","Plano de implementação em fases."]
 ],
 materiais: [M7_DOCS.capicrm, M7_DOCS.gadsOffline, M7_DOCS.capi, M7_DOCS.ga4],
 quiz: [
  {n:1, q:"Qual é a fonte da verdade da venda?", o:["Gerenciador de Anúncios","CRM/financeiro","GA4","Planilha do gestor de tráfego"], c:1, e:"Plataformas servem para otimizar, não para contar vendas."},
  {n:2, q:"Qual identificador permite enviar uma venda ao Google Ads como conversão offline?", o:["fbclid","gclid (ou dados para conversões otimizadas para leads)","_fbp","leadgen_id"], c:1, e:"O gclid liga a venda ao clique."},
  {n:2, q:"Sem conversões offline, as campanhas tendem a:", o:["Otimizar para vendas","Otimizar para o evento disponível (formulário), buscando leads baratos","Parar","Dobrar o ROAS"], c:1, e:"O sistema aprende com o que recebe."},
  {n:1, q:"Qual a primeira fase recomendada?", o:["Dashboard","Captura e CRM com origem","Teste de lift","IA"], c:1, e:"Sem captura, nada depois funciona."},
  {n:3, q:"Marketing reporta 140 vendas, comercial 90, financeiro 84. O que fazer?", o:["Usar o maior","Definir fonte da verdade (CRM+financeiro) e usar plataformas só para otimização","Somar tudo","Usar a média"], c:1, e:"Definições acabam com disputas."},
  {n:2, q:"Onde a origem costuma se perder em anúncios para WhatsApp?", o:["Nunca se perde","A conversa não traz URL; é preciso capturar o identificador/campanha do anúncio no webhook e levar ao CRM","No GA4","No pixel"], c:1, e:"WhatsApp exige caminho próprio."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m7-l2"] = {
 porque: "a landing page é onde o dinheiro da mídia se transforma (ou não) em lead. Dobrar a taxa de conversão da página equivale a cortar o CPL pela metade — e melhora o Índice de Qualidade, o leilão da Meta e a qualidade dos leads.",
 objetivos: [
  "Estruturar landing pages por intenção: promessa, prova, objeções, oferta e ação.",
  "Projetar formulários que equilibram volume e qualificação.",
  "Otimizar velocidade e experiência mobile (Core Web Vitals).",
  "Planejar testes de página com hipóteses e medição correta."
 ],
 fundamentos: `
<h3>Anatomia de uma landing page de serviço</h3>
<ol>
<li><b>Acima da dobra</b> (o que aparece sem rolar no celular): título que repete a promessa do anúncio, subtítulo com o benefício, prova rápida (avaliações, anos, número de clientes) e CTA/formulário.</li>
<li><b>Como funciona</b>: 3–4 passos simples.</li>
<li><b>Prova</b>: depoimentos reais (com autorização), antes/depois quando permitido, selos, imprensa.</li>
<li><b>Objeções</b>: FAQ com dor, preço, prazo, segurança, garantia.</li>
<li><b>Sobre / autoridade</b>: quem são, onde estão, registros profissionais.</li>
<li><b>CTA repetido</b> e contato alternativo (WhatsApp, telefone).</li>
<li><b>Rodapé</b>: dados da empresa, política de privacidade.</li>
</ol>

<h3>Coerência anúncio → página</h3>
<p>Uma página por intenção/serviço (lição do Índice de Qualidade, M2-L4). Quem clicou em \"troca de tela em 24h\" deve ver exatamente isso no título. Páginas genéricas (home) convertem menos e confundem as plataformas.</p>

<h3>Formulários</h3>
<table><tr><th>Decisão</th><th>Efeito</th></tr>
<tr><td>Menos campos</td><td>Mais leads, menos qualificação</td></tr>
<tr><td>Perguntas qualificadoras (múltipla escolha)</td><td>Leads melhores, leve queda de volume</td></tr>
<tr><td>Formulário em etapas (multi-step)</td><td>Frequentemente mais conclusões que um formulário longo de uma vez</td></tr>
<tr><td>WhatsApp como alternativa</td><td>Captura quem prefere conversar (rastreie a origem!)</td></tr></table>
<p>Inclua: validação de telefone, mensagem de sucesso clara (próximo passo e prazo), campos ocultos de origem (aula 3), consentimento quando necessário e anti-spam.</p>

<h3>Velocidade e mobile</h3>
<ul>
<li><b>Core Web Vitals</b>: LCP (carregamento do maior elemento; bom ≤ 2,5 s), INP (resposta a interações; bom ≤ 200 ms), CLS (estabilidade visual; bom ≤ 0,1).</li>
<li>Imagens comprimidas (WebP/AVIF) e no tamanho certo; vídeo sem autoplay pesado; poucos scripts de terceiros; fontes otimizadas.</li>
<li>Teste no celular real com 4G, não só no Wi-Fi do escritório.</li>
</ul>

<h3>Ferramentas</h3>
<p>WordPress + Elementor, Webflow, construtores de landing pages, ou código. Escolha pelo que a equipe consegue manter rápido, com bom desempenho e facilidade de integrar tags e formulários.</p>`,
 funcionamento: `
<h3>Por que a página afeta o custo da mídia</h3>
<ul><li><b>Google</b>: experiência na página de destino compõe o Índice de Qualidade → Ad Rank → CPC.</li><li><b>Meta</b>: taxa de conversão estimada e sinais pós-clique entram no valor total do leilão; páginas lentas perdem visualizações da página (cliques que não carregam).</li><li><b>Matemática</b>: CPL = CPC ÷ taxa de conversão. Ir de 5% para 10% corta o CPL pela metade.</li></ul>
<h3>Testes de página</h3>
<p>Teste grandes alavancas (promessa do título, oferta, formulário, prova) antes de detalhes (cor do botão). Use divisão de tráfego (ferramenta de teste A/B ou duas URLs em conjuntos/anúncios equivalentes), métrica de negócio (lead qualificado) e amostra suficiente (M1-L10, M3-L9). Ferramentas de mapa de calor e gravação de sessão (com consentimento) ajudam a gerar hipóteses.</p>`,
 labsFund: [{n:"js", h:300, code:`// Impacto da taxa de conversão da página no CPL e nas vendas (ajuste os números)
const verba = 6000, cpc = 3.0, taxaLeadVenda = 0.08, ticket = 4800;
for (const cvr of [0.04, 0.06, 0.08, 0.10, 0.12]) {
  const cliques = verba / cpc, leads = cliques * cvr, vendas = leads * taxaLeadVenda;
  console.log("CVR " + (cvr * 100).toFixed(0) + "% → leads " + leads.toFixed(0) + " · CPL R$ " + (verba / leads).toFixed(2) +
              " · vendas " + vendas.toFixed(1) + " · receita R$ " + (vendas * ticket).toFixed(0));
}
console.log("Cada ponto percentual de conversão na página vale tanto quanto reduzir o CPC proporcionalmente.");`}],
 diagrama: {tipo:"fluxo", titulo:"Estrutura de landing page de serviço", nos:[["Acima da dobra","promessa do anúncio + prova + CTA"],["Como funciona","3–4 passos"],["Prova","depoimentos, números"],["Objeções","FAQ"],["CTA + alternativa","formulário/WhatsApp"],["Rodapé","empresa + privacidade"]]},
 demo: {
  intro: "Revisão de uma landing page de implantes antes de ir para os anúncios.",
  ambiente: "Página + PageSpeed Insights (simulado)",
  passos: [
   {tela:"Acima da dobra (celular)", campos:[["Título","Implante dentário com planejamento 3D na Serra"],["Prova","4,9 ★ (320 avaliações no Google)"],["CTA","Agendar avaliação gratuita"],["Problema","Formulário só aparece após 2 rolagens",true]], narracao:"O que o visitante vê nos primeiros segundos decide a conversão."},
   {tela:"PageSpeed Insights · Mobile", campos:[["LCP","5,8 s (ruim)",true],["INP","180 ms (bom)"],["CLS","0,21 (precisa melhorar)"],["Causas","imagem de 2,4 MB no topo, chat carregando cedo, fonte externa"]], narracao:"Velocidade mobile ruim — corrigir antes de investir."},
   {tela:"Formulário", campos:[["Campos","nome, WhatsApp, interesse (lista), melhor período"],["Ocultos","utm_*, gclid, fbclid, fbp, fbc, página"],["Sucesso","\"Recebemos! Vamos te chamar no WhatsApp em até 30 min (seg–sáb, 8h–19h).\""]], narracao:"Formulário curto, qualificador e com origem."},
   {tela:"Após correções", campos:[["LCP","2,1 s"],["Taxa de conversão (14 dias)","4,8% → 8,9%"],["CPL","R$ 41 → R$ 23"]], narracao:"Melhoria na página, efeito direto no custo."}
  ],
  videos: [{t:"PageSpeed Insights", url:"https://pagespeed.web.dev", nota:"Ferramenta oficial"},{t:"web.dev — Core Web Vitals", url:"https://web.dev/articles/vitals", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — A home como destino", html:`<p>Todas as campanhas levavam à home de uma clínica com 9 serviços. Criar páginas específicas (implante, alinhador, clareamento) aumentou a conversão de 2,1% para 7,4% e o Índice de Qualidade médio de 4 para 7.</p>`},
  {t:"Exemplo 2 — Formulário em etapas", html:`<p>Formulário de 7 campos numa tela: 3,2%. Em 3 etapas (interesse → prazo → contato), com barra de progresso: 5,6%, com a mesma qualificação.</p>`},
  {t:"Exemplo 3 — Promessa desalinhada", html:`<p>Anúncio: \"avaliação gratuita\". Página: \"consulta a partir de R$ 150\" (era outro serviço). Taxa de rejeição altíssima e reclamações. Alinhar a página com a oferta do anúncio resolveu.</p>`}
 ],
 guiada: {
  intro: "Avalie e melhore uma landing page (sua, de teste ou pública para análise).",
  passos: [
   "Rode o simulador da aba Funcionamento com os números de um negócio fictício.",
   "Escolha uma landing page pública de um serviço e avalie a estrutura com o modelo de 7 blocos.",
   "Rode o PageSpeed Insights no mobile e anote LCP, INP, CLS e as 3 principais recomendações.",
   "Crie (ou esboce) a sua landing page de laboratório com formulário curto, campos ocultos e mensagem de sucesso.",
   "Escreva 3 hipóteses de teste priorizadas (ICE) para a página.",
   "Defina a métrica de decisão e a amostra mínima de um dos testes."
  ],
  check: [
   "Simulador executado",
   "Página pública avaliada",
   "PageSpeed analisado",
   "Página de laboratório criada/esboçada",
   "3 hipóteses priorizadas",
   "Métrica e amostra definidas"
  ]
 },
 independente: {
  cenario: "Uma empresa fictícia de energia solar residencial tem uma página única para todos os anúncios (Google: \"energia solar preço\", \"placa solar instalação\"; Meta: vídeo de economia na conta de luz). Conversão 2,3%; LCP 6,2 s; formulário com 9 campos (inclui CPF e renda); muitos leads sem perfil (aluguel, conta de luz baixa).",
  tarefa: "Proponha a nova estrutura de páginas (por intenção/canal), o conteúdo de cada bloco da página principal, o novo formulário (campos, perguntas qualificadoras, etapas, LGPD), correções de velocidade, integração com rastreamento e um plano de testes priorizado com métricas de negócio. Estime o impacto no CPL e no custo por visita técnica.",
  criterios: [
   "Páginas por intenção alinhadas aos anúncios",
   "Blocos da página com promessa, prova e objeções relevantes",
   "Formulário qualificador sem dados excessivos (remove CPF/renda)",
   "Plano de velocidade e de testes com métricas de negócio",
   "Estimativa de impacto com premissas"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para gerar variações de título e FAQ — e verifique coerência e regras.",
  prompt: "Para uma landing page de implantes dentários na Serra/ES que recebe tráfego de anúncios com a promessa \"avaliação gratuita com planejamento 3D\", escreva: 5 títulos, 3 subtítulos, a seção \"como funciona\" em 4 passos e 6 perguntas de FAQ sobre dor, preço, tempo, segurança e pagamento. Sem promessas de resultado e respeitando o código de ética da odontologia.",
  validar: [
   "Os títulos repetem a promessa do anúncio?",
   "Há promessas de resultado, preços ou superlativos sem prova?",
   "As respostas da FAQ são verdadeiras para a clínica (confirmar com o cliente)?"
  ],
  armadilha: "IAs criam FAQs plausíveis com informações inventadas (prazos, garantias). Tudo precisa ser validado pelo cliente."
 },
 agencia: {
  intro: "Audite as páginas de destino de um cliente (com autorização).",
  tarefas: [
   "Liste as URLs de destino por campanha.",
   "Avalie coerência com os anúncios e Core Web Vitals.",
   "Proponha 3 melhorias priorizadas."
  ],
  entregavel: "auditoria de landing pages com plano."
 },
 erros: [
  ["Mandar tráfego para a home", "Baixa coerência e conversão."],
  ["Página lenta no celular", "Cliques perdidos e CPL alto."],
  ["Formulário longo e invasivo", "Queda de conversão e risco LGPD."],
  ["Sem campos ocultos de origem", "Lead sem campanha."],
  ["Testar detalhes antes das grandes alavancas", "Pouco impacto e testes inconclusivos."]
 ],
 glossario: [
  ["Landing page","Página de destino focada em uma ação."],
  ["Acima da dobra","Parte visível sem rolar."],
  ["Core Web Vitals","Métricas de experiência: LCP, INP, CLS."],
  ["LCP","Tempo de carregamento do maior elemento visível."],
  ["CRO","Otimização da taxa de conversão."],
  ["Formulário em etapas","Formulário dividido em passos."],
  ["Mapa de calor","Visualização de onde os visitantes clicam/rolam."]
 ],
 materiais: [M7_DOCS.pagespeed, M7_DOCS.webvitals, M7_DOCS.ga4],
 quiz: [
  {n:1, q:"O que deve aparecer acima da dobra?", o:["Rodapé","Promessa coerente com o anúncio, prova rápida e CTA","Política de privacidade","Lista de todos os serviços"], c:1, e:"Os primeiros segundos decidem."},
  {n:2, q:"CPC R$ 3, conversão da página 5%. CPL?", o:["R$ 15","R$ 60","R$ 0,15","R$ 6"], c:1, e:"3 ÷ 0,05 = R$ 60."},
  {n:2, q:"Dobrar a conversão da página de 5% para 10% faz o CPL:", o:["Dobrar","Cair pela metade","Ficar igual","Subir 10%"], c:1, e:"CPL = CPC ÷ conversão."},
  {n:1, q:"Qual valor de LCP é considerado bom?", o:["≤ 2,5 s","≤ 10 s","≤ 0,1 s","Não importa"], c:0, e:"Referência do Core Web Vitals."},
  {n:3, q:"Formulário pede CPF e renda para orçamento de energia solar. Recomendação?", o:["Manter","Remover dados desnecessários; qualificar com perguntas de múltipla escolha (ex.: faixa da conta de luz, imóvel próprio)","Adicionar RG","Tornar tudo opcional"], c:1, e:"Minimização e conversão."},
  {n:2, q:"O que testar primeiro numa página?", o:["Cor do botão","Grandes alavancas: promessa, oferta, formulário, prova","Fonte","Rodapé"], c:1, e:"Maior impacto esperado."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m7-l3"] = {
 porque: "sem origem no CRM, não existe custo por venda por campanha nem conversão offline. Capturar e preservar UTMs e identificadores de clique do anúncio até o registro do lead é o trabalho técnico que viabiliza toda a operação integrada.",
 objetivos: [
  "Capturar UTMs e click IDs (gclid, gbraid, wbraid, fbclid) e cookies (_fbp, _fbc, _gcl_aw) na landing page.",
  "Persistir primeira e última origem respeitando o consentimento.",
  "Enviar a origem em campos ocultos e via integrações até o CRM.",
  "Rastrear origem em canais sem formulário: WhatsApp e telefone."
 ],
 fundamentos: `
<h3>O que capturar</h3>
<table><tr><th>Dado</th><th>Onde está</th><th>Para quê</th></tr>
<tr><td>utm_source/medium/campaign/content/term</td><td>URL</td><td>Relatórios por campanha/anúncio</td></tr>
<tr><td>gclid / gbraid / wbraid</td><td>URL (marcação automática do Google Ads)</td><td>Conversões offline Google</td></tr>
<tr><td>fbclid</td><td>URL (cliques na Meta)</td><td>Gera o _fbc</td></tr>
<tr><td>_fbp, _fbc</td><td>Cookies do Pixel</td><td>Correspondência na CAPI</td></tr>
<tr><td>Página de entrada, referenciador, data/hora</td><td>Navegador</td><td>Contexto</td></tr></table>

<h3>Primeira x última origem</h3>
<p>Uma pessoa pode chegar por um anúncio da Meta, voltar dias depois pelo Google e converter. Guarde as duas: <b>primeira origem</b> (cookie gravado só se não existir) e <b>última origem</b> (atualizada a cada visita com parâmetros). Com elas, você analisa quem gera demanda e quem fecha.</p>

<h3>Persistência e consentimento</h3>
<ul>
<li>Guarde em cookie primário (ou localStorage) por um período (ex.: 90 dias).</li>
<li><b>Respeite o banner de cookies</b>: só grave identificadores de marketing com consentimento; sem consentimento, pode-se manter apenas o mínimo necessário segundo a política do site (decisão do controlador com orientação jurídica).</li>
<li>Não sobrescreva valores existentes com vazio quando a pessoa volta sem parâmetros.</li>
</ul>

<h3>Do navegador ao CRM</h3>
<ol>
<li>Script lê URL/cookies e preenche <b>campos ocultos</b> no formulário.</li>
<li>O envio (webhook/integração) leva esses campos ao n8n.</li>
<li>O n8n grava em propriedades dedicadas do CRM (primeira/última origem, gclid, fbc...).</li>
</ol>
<p>Atenção a formulários em <b>iframe</b> ou de outro domínio (agendadores, Typeform): passe os parâmetros pela URL do iframe ou use a integração da ferramenta.</p>

<h3>WhatsApp e telefone</h3>
<ul>
<li><b>Botão de WhatsApp no site</b>: link com mensagem pré-preenchida contendo um código curto de origem (\"Olá! Quero agendar (ref: G-IMP-1203)\"), mapeado para a origem gravada; ou registrar o clique + sessão e casar pelo horário/telefone (menos preciso).</li>
<li><b>Anúncios de clique para WhatsApp</b>: o webhook da primeira mensagem traz dados de referência do anúncio (ex.: <code>referral</code> com ID do anúncio/<code>ctwa_clid</code>) — grave no CRM.</li>
<li><b>Telefone</b>: números de rastreamento por origem (call tracking) ou recurso de chamadas do Google; ou pergunta \"como nos conheceu?\" padronizada (menos confiável).</li>
</ul>`,
 funcionamento: `
<h3>Ordem de execução no navegador</h3>
<p>Ao carregar a página: (1) a plataforma de consentimento define o estado; (2) o Pixel cria _fbp e, havendo fbclid, _fbc; o vinculador do Google grava _gcl_aw; (3) seu script lê URL e cookies e grava primeira/última origem; (4) quando o formulário aparece (inclusive dinamicamente), o script preenche os campos ocultos. Se o formulário carrega depois, use observadores (MutationObserver) ou preencha no envio.</p>
<h3>Erros clássicos</h3>
<ul><li>Redirecionamentos (http→https, www, encurtadores) que descartam parâmetros.</li><li>Script que roda antes do formulário existir.</li><li>Campos ocultos com nomes diferentes dos esperados pela integração.</li><li>UTMs com maiúsculas/espaços (padronize, M3-L6).</li><li>Sobrescrever a primeira origem.</li></ul>`,
 labsFund: [{n:"js", h:440, code:`// Simulação de captura de origem com primeira e última origem (sem navegador real)
const armazenamento = {};                         // no site: cookie/localStorage com consentimento
const consentimentoMarketing = true;

function capturar(url, cookies) {
  const p = new URL(url).searchParams;
  const origem = {
    utm_source: p.get("utm_source"), utm_medium: p.get("utm_medium"), utm_campaign: p.get("utm_campaign"),
    utm_content: p.get("utm_content"), gclid: p.get("gclid"), gbraid: p.get("gbraid"), fbclid: p.get("fbclid"),
    fbp: cookies._fbp ?? null, fbc: cookies._fbc ?? null, pagina: new URL(url).pathname, quando: new Date().toISOString()
  };
  const temParametros = origem.utm_source || origem.gclid || origem.gbraid || origem.fbclid;
  if (!consentimentoMarketing) { console.log("Sem consentimento: não gravar identificadores de marketing"); return; }
  if (temParametros) {
    if (!armazenamento.primeira) armazenamento.primeira = origem;   // nunca sobrescreve
    armazenamento.ultima = origem;                                   // atualiza a cada visita com parâmetros
  }
}
function camposOcultos() {
  const u = armazenamento.ultima ?? {}, f = armazenamento.primeira ?? {};
  return { utm_source: u.utm_source, utm_campaign: u.utm_campaign, utm_content: u.utm_content, gclid: u.gclid,
           fbc: u.fbc, fbp: u.fbp, primeira_origem: f.utm_source + "/" + f.utm_campaign, pagina_entrada: u.pagina };
}
// Visita 1: anúncio Meta · Visita 2: direto (sem parâmetros) · Visita 3: Google Ads
capturar("https://clinica.com.br/implante?utm_source=facebook&utm_medium=paid_social&utm_campaign=sorriso_leads_tofu&utm_content=VID-MEDO-DOR&fbclid=IwAR123", { _fbp: "fb.1.1766.111", _fbc: "fb.1.1766.IwAR123" });
capturar("https://clinica.com.br/implante", { _fbp: "fb.1.1766.111" });
capturar("https://clinica.com.br/implante?utm_source=google&utm_medium=cpc&utm_campaign=sorriso_pesquisa_implante&gclid=Cj0KCQ_teste", { _fbp: "fb.1.1766.111", _fbc: "fb.1.1766.IwAR123" });
console.log("Campos ocultos no envio do formulário:", camposOcultos());`}],
 diagrama: {tipo:"fluxo", titulo:"Captura de origem até o CRM", nos:[["URL do anúncio","UTM + gclid/fbclid"],["Consentimento","banner"],["Script","primeira e última origem"],["Campos ocultos","no formulário"],["n8n","normaliza"],["CRM","propriedades de origem"]]},
 demo: {
  intro: "Implementação de captura de origem numa landing page em WordPress/Elementor.",
  ambiente: "GTM + formulário + CRM (simulado)",
  passos: [
   {tela:"GTM · Tag HTML personalizada 'Captura origem'", campos:[["Acionador","DOM pronto, condicionado ao consentimento de marketing"],["Função","lê URL/cookies, grava primeira/última origem, preenche campos ocultos"],["Observador","preenche formulários carregados depois (popups)",true]], narracao:"Uma tag centralizada no GTM, versionada."},
   {tela:"Elementor · Campos ocultos", campos:[["Nomes","utm_source, utm_medium, utm_campaign, utm_content, gclid, fbc, fbp, primeira_origem, pagina_entrada"],["Envio","webhook do n8n (Módulo 5)"]], narracao:"Nomes iguais aos que o script preenche e que o n8n espera."},
   {tela:"Teste com URL marcada", campos:[["URL","...?utm_source=google&utm_campaign=teste&gclid=TESTE123"],["Lead no CRM","utm_campaign=teste · gclid=TESTE123 ✓",true]], narracao:"Teste de ponta a ponta com parâmetros fictícios."},
   {tela:"Botão de WhatsApp", campos:[["Link","wa.me/55279...?text=Olá! Quero agendar (ref: G-IMP-1203)"],["Mapeamento","ref → origem gravada no n8n ao receber a mensagem"]], narracao:"Origem preservada também no WhatsApp."}
  ],
  videos: [{t:"Google Tag Manager — Central de Ajuda", url:"https://support.google.com/tagmanager", nota:"Documentação oficial"},{t:"Modo de consentimento — guia técnico", url:"https://developers.google.com/tag-platform/security/guides/consent", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — O redirecionamento que comia o gclid", html:`<p>O site redirecionava <code>dominio.com</code> para <code>www.dominio.com</code> descartando a query string. Nenhum lead tinha gclid. Corrigir o redirecionamento para preservar parâmetros resolveu (e a marcação automática voltou a funcionar no GA4).</p>`},
  {t:"Exemplo 2 — Primeira origem sobrescrita", html:`<p>O script gravava a origem a cada visita, inclusive sem parâmetros, apagando dados. Todas as vendas apareciam como \"direto\". Regra: só atualizar com parâmetros e nunca sobrescrever a primeira.</p>`},
  {t:"Exemplo 3 — Agendador em iframe", html:`<p>O formulário de agendamento (ferramenta externa em iframe) não recebia UTMs. Solução: anexar os parâmetros persistidos à URL do iframe, que a ferramenta grava como campos.</p>`}
 ],
 guiada: {
  intro: "Implemente a captura na sua página de laboratório.",
  passos: [
   "Rode a simulação da aba Funcionamento e adicione uma 4ª visita com gbraid.",
   "Implemente um script (ou tag no GTM) que lê UTMs/click IDs, grava primeira e última origem e preenche campos ocultos.",
   "Integre ao estado de consentimento do seu banner (ou simule com uma variável).",
   "Envie o formulário ao n8n e grave a origem numa planilha/CRM de teste.",
   "Teste 4 cenários: Meta, Google, visita sem parâmetros e retorno por outro canal.",
   "Crie o link de WhatsApp com código de referência e o mapeamento no n8n."
  ],
  check: [
   "Simulação ampliada",
   "Script de captura implementado",
   "Consentimento respeitado",
   "Origem gravada via n8n",
   "4 cenários testados",
   "WhatsApp com referência rastreável"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia tem: landing pages em WordPress, formulário de agendamento de aula experimental numa ferramenta externa (iframe), botão de WhatsApp flutuante, número de telefone no topo e anúncios de clique para WhatsApp na Meta. Hoje, 60% dos leads no CRM estão sem origem.",
  tarefa: "Projete a captura de origem para todos os pontos de entrada: script (lógica de primeira/última origem, consentimento, persistência), campos ocultos e nomes, iframe, WhatsApp do site, anúncios click-to-WhatsApp, telefone, propriedades no CRM, e o plano de testes. Defina a meta de cobertura de origem e como medi-la semanalmente.",
  criterios: [
   "Lógica de primeira/última origem correta e com consentimento",
   "Solução para iframe e campos ocultos",
   "Soluções específicas para WhatsApp (site e anúncios) e telefone",
   "Propriedades no CRM e plano de testes",
   "Meta e medição de cobertura de origem"
  ],
  min: 600
 },
 ia: {
  intro: "Peça à IA o script de captura e teste com rigor.",
  prompt: "Escreva um script JavaScript para landing pages que: leia utm_*, gclid, gbraid, wbraid e fbclid da URL e os cookies _fbp e _fbc; grave primeira origem (sem sobrescrever) e última origem (só quando houver parâmetros) em localStorage por 90 dias, apenas se window.consentimentoMarketing === true; e preencha campos ocultos com os mesmos nomes em qualquer formulário da página, inclusive os carregados depois (MutationObserver).",
  validar: [
   "Teste na sua página com 4 URLs diferentes e confira os campos.",
   "O script sobrescreve a primeira origem em algum cenário?",
   "Sem consentimento, ele grava algo?",
   "Funciona com formulário que aparece em popup depois de 10 s?"
  ],
  armadilha: "Scripts gerados por IA costumam ignorar consentimento, sobrescrever valores com vazio e não tratar formulários dinâmicos."
 },
 agencia: {
  intro: "Meça a cobertura de origem de um cliente (com autorização).",
  tarefas: [
   "Calcule o % de leads do último mês com origem preenchida, por canal.",
   "Teste o caminho anúncio → página → formulário com URL marcada.",
   "Liste as correções."
  ],
  entregavel: "relatório de cobertura de origem com correções."
 },
 erros: [
  ["Sobrescrever a primeira origem", "Perde-se quem gerou a demanda."],
  ["Ignorar consentimento", "Risco LGPD."],
  ["Redirecionamentos sem parâmetros", "gclid/UTMs perdidos."],
  ["Esquecer iframe/WhatsApp/telefone", "Grande parte dos leads sem origem."],
  ["Nomes de campos inconsistentes", "Dados não chegam ao CRM."]
 ],
 glossario: [
  ["Campo oculto","Campo invisível do formulário com dados técnicos."],
  ["Primeira origem / última origem","Fonte da primeira visita / da visita da conversão."],
  ["_gcl_aw","Cookie do Google que guarda o gclid."],
  ["Call tracking","Rastreamento de ligações por números dinâmicos por origem."],
  ["MutationObserver","API do navegador para reagir a mudanças na página (ex.: formulário carregado depois)."],
  ["Click-to-WhatsApp","Anúncios que abrem conversa no WhatsApp."]
 ],
 materiais: [["Google Tag Manager — Ajuda","https://support.google.com/tagmanager","Documentação oficial"], M7_DOCS.consent, ["WhatsApp Cloud API — webhooks (referral de anúncios)","https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks/components","Documentação técnica oficial"], M7_DOCS.lgpd],
 quiz: [
  {n:1, q:"Por que guardar primeira e última origem?", o:["Redundância","Para saber quem gerou a demanda e quem fechou a conversão","Para ocupar o CRM","Exigência do Google"], c:1, e:"Análises diferentes."},
  {n:2, q:"Visitante volta sem parâmetros. O script deve:", o:["Gravar origem vazia","Manter os valores existentes","Apagar tudo","Gravar 'direto' na primeira origem"], c:1, e:"Nunca sobrescrever com vazio."},
  {n:2, q:"Nenhum lead tem gclid, mas a marcação automática está ativa. Hipótese?", o:["Bug do Google","Redirecionamento ou script removendo os parâmetros da URL","Falta de verba","Pixel quebrado"], c:1, e:"Verifique o caminho da URL."},
  {n:1, q:"Como levar a origem para um formulário em iframe de outra ferramenta?", o:["Impossível","Passar os parâmetros na URL do iframe ou usar a integração da ferramenta","Copiar manualmente","Usar o GA4"], c:1, e:"O iframe não lê cookies do seu domínio."},
  {n:3, q:"Como rastrear a origem de quem clica no botão de WhatsApp do site?", o:["Não dá","Mensagem pré-preenchida com código de referência mapeado para a origem gravada","Perguntar ao vendedor","Usar o fbclid no WhatsApp"], c:1, e:"Código curto + mapeamento no n8n."},
  {n:2, q:"Sem consentimento de marketing, o script deve:", o:["Gravar tudo mesmo assim","Não gravar identificadores de marketing (conforme a política do site)","Bloquear o formulário","Enviar ao Facebook"], c:1, e:"Respeito à escolha do titular."}
 ]
};

/* ============================ AULA 4 ============================ */
PA.lessons["m7-l4"] = {
 porque: "bloqueadores, restrições de cookies e consentimento reduzem o que o navegador consegue medir. O tagueamento do lado do servidor e as APIs de conversão recuperam controle e qualidade dos dados — e são cada vez mais pedidos por clientes com investimento relevante.",
 objetivos: [
  "Explicar tagueamento no navegador x no servidor (GTM server-side) e suas vantagens e custos.",
  "Descrever os componentes do GTM server-side: contêiner, clientes, tags, domínio próprio.",
  "Encaminhar eventos para GA4, Google Ads e Meta CAPI a partir do servidor com deduplicação.",
  "Avaliar quando vale a pena (volume, orçamento, equipe) e alternativas (Gateway CAPI, integrações nativas, n8n)."
 ],
 fundamentos: `
<h3>Navegador x servidor</h3>
<table><tr><th></th><th>Tags no navegador</th><th>GTM server-side</th></tr>
<tr><td>Quem envia às plataformas</td><td>O navegador do visitante (vários scripts)</td><td>Seu servidor (um ponto central)</td></tr>
<tr><td>Bloqueadores</td><td>Afetam muito</td><td>Menos (requisições ao seu subdomínio)</td></tr>
<tr><td>Cookies</td><td>Cookies de terceiros e limitações de navegadores</td><td>Cookies primários definidos pelo servidor (mais duráveis em alguns navegadores)</td></tr>
<tr><td>Controle de dados</td><td>Cada script coleta o que quer</td><td>Você decide o que sai para cada plataforma (minimização)</td></tr>
<tr><td>Velocidade do site</td><td>Muitos scripts</td><td>Menos scripts no navegador</td></tr>
<tr><td>Custo e manutenção</td><td>Baixos</td><td>Servidor (ex.: Cloud Run, provedores como Stape) + conhecimento técnico</td></tr></table>

<h3>Componentes</h3>
<ul>
<li><b>Contêiner web</b> (GTM normal): envia eventos ao seu servidor (ex.: <code>https://sgtm.clinica.com.br</code>) via tag do Google configurada com a URL do servidor.</li>
<li><b>Contêiner server</b>: recebe as requisições. <b>Clientes</b> interpretam as requisições recebidas (ex.: cliente GA4) e geram dados de evento; <b>tags</b> do servidor enviam a GA4, Google Ads, Meta CAPI, etc.</li>
<li><b>Domínio próprio</b> (subdomínio do cliente) para cookies primários e menor bloqueio.</li>
<li><b>Hospedagem</b>: Google Cloud (Cloud Run) ou provedores gerenciados.</li>
</ul>

<h3>Deduplicação e consentimento</h3>
<ul>
<li>Se o Pixel continuar no navegador e a CAPI sair do servidor, use o mesmo <code>event_id</code> (M1-L8).</li>
<li>O estado de consentimento precisa chegar ao servidor e ser respeitado pelas tags do servidor (modo de consentimento, parâmetros de consentimento nos eventos).</li>
<li>O servidor é um bom lugar para <b>remover/transformar dados</b> antes de enviar (ex.: não repassar IP completo a uma ferramenta que não precisa).</li>
</ul>

<h3>Alternativas mais simples</h3>
<ul>
<li><b>Gateway da API de Conversões</b> (Meta) e integrações nativas de plataformas (Shopify, WooCommerce, CRMs).</li>
<li><b>n8n</b> enviando eventos de servidor (Lead, venda) diretamente à CAPI e ao Google (aula 7) — ótimo para eventos de CRM, mesmo sem GTM server-side.</li>
<li>Conversões otimizadas do Google pela tag do navegador.</li>
</ul>
<p><b>Quando vale o GTM server-side</b>: e-commerce/infoprodutos com volume e muitos eventos de navegação, múltiplas plataformas, exigências de controle de dados e equipe para manter. Para geração de leads local, CAPI via n8n + conversões offline costuma trazer o maior ganho com menos complexidade.</p>`,
 funcionamento: `
<h3>Caminho de um evento</h3>
<p>1) No site, o GTM web dispara a tag do Google (GA4) para <code>sgtm.clinica.com.br</code> com o evento <code>generate_lead</code> e parâmetros (incluindo <code>event_id</code>, dados de usuário quando permitido e estado de consentimento). 2) O contêiner server recebe; o cliente GA4 cria o \"event data\". 3) Tags do servidor disparam: GA4 (envia à propriedade), Google Ads (conversão), Meta CAPI (Lead com o mesmo event_id do Pixel). 4) O servidor responde ao navegador e pode definir cookies primários.</p>
<h3>Custos e riscos</h3>
<ul><li>Infraestrutura por volume de requisições.</li><li>Ponto único de falha: se o servidor cair, a medição cai — monitore.</li><li>Complexidade: mudanças exigem conhecimento; documente e versione.</li><li>Não é \"burlar\" consentimento: dados sem permissão não devem ser enviados por nenhum caminho.</li></ul>`,
 labsFund: [{n:"js", h:380, code:`// Simulação do "servidor": recebe um evento do site e decide o que enviar a cada plataforma (com consentimento e minimização)
function servidor(evento) {
  const saidas = [];
  const c = evento.consent;   // { analytics: bool, ads: bool }
  if (c.analytics) saidas.push({ destino: "GA4", payload: { name: evento.name, params: { form_id: evento.form_id, value: evento.value, currency: "BRL" } } });
  if (c.ads) {
    saidas.push({ destino: "Google Ads", payload: { conversao: "Lead", gclid: evento.gclid ?? null, value: evento.value, user_data_hash: evento.user_hash } });
    saidas.push({ destino: "Meta CAPI", payload: { event_name: "Lead", event_id: evento.event_id, action_source: "website",
      user_data: { em: evento.user_hash.em, ph: evento.user_hash.ph, fbp: evento.fbp, fbc: evento.fbc, client_ip_address: "(IP do request)" },
      custom_data: { value: evento.value, currency: "BRL" } } });
  }
  return saidas.length ? saidas : [{ destino: "nenhum", motivo: "sem consentimento para analytics/ads" }];
}
const eventoDoSite = { name: "generate_lead", event_id: "lead_8f3a2c", form_id: "avaliacao-implante", value: 216, gclid: "Cj0_teste",
  fbp: "fb.1.1766.111", fbc: "fb.1.1766.IwAR123", user_hash: { em: "(sha256)", ph: "(sha256)" }, consent: { analytics: true, ads: true } };
console.log(servidor(eventoDoSite));
console.log(servidor({ ...eventoDoSite, consent: { analytics: true, ads: false } }));`}],
 diagrama: {tipo:"fluxo", titulo:"GTM server-side", nos:[["Site","GTM web → sgtm.cliente.com.br"],["Contêiner server","clientes interpretam"],["Event data","+ consentimento"],["Tags do servidor","GA4 · Google Ads · Meta CAPI"],["Minimização","só o necessário"],["Monitoramento","disponibilidade"]]},
 demo: {
  intro: "Visão de uma implementação de GTM server-side para um e-commerce.",
  ambiente: "GTM web + server (simulado)",
  passos: [
   {tela:"Infra", campos:[["Contêiner server","provisionado (Cloud Run ou provedor gerenciado)"],["Domínio","sgtm.loja.com.br (DNS do cliente)",true],["Monitoramento","uptime + alertas"]], narracao:"Subdomínio próprio para cookies primários."},
   {tela:"GTM web · Tag do Google", campos:[["URL do servidor","https://sgtm.loja.com.br"],["Eventos","page_view, view_item, add_to_cart, begin_checkout, purchase (com event_id)"]], narracao:"O navegador envia ao seu servidor."},
   {tela:"GTM server · Clientes e tags", campos:[["Cliente","GA4"],["Tags","GA4 · Conversão Google Ads · Meta CAPI (event_id, dados com hash)"],["Consentimento","tags condicionadas aos sinais de consentimento",true]], narracao:"Um evento, várias plataformas, regras centralizadas."},
   {tela:"Validação", campos:[["Modo de visualização do server","requisições e tags disparadas"],["Gerenciador de Eventos Meta","eventos de servidor deduplicados com o Pixel"],["EMQ","subiu de 6,1 para 8,3"]], narracao:"Valide em cada destino."}
  ],
  videos: [{t:"Google — tagueamento do lado do servidor", url:"https://developers.google.com/tag-platform/tag-manager/server-side", nota:"Documentação técnica oficial"},{t:"Meta — API de Conversões", url:"https://developers.facebook.com/docs/marketing-api/conversions-api", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Server-side onde não precisava", html:`<p>Uma clínica com 200 leads/mês contratou GTM server-side caro, mas o maior problema era não enviar agendamentos e vendas às plataformas. Um fluxo n8n → CAPI/Google offline resolveu o essencial por uma fração do custo.</p>`},
  {t:"Exemplo 2 — Onde fez diferença", html:`<p>Um e-commerce com tráfego majoritário em iPhone e público com bloqueadores recuperou parte relevante de eventos de compra medidos e melhorou a correspondência após mover as tags para um servidor com domínio próprio — mantendo o consentimento.</p>`},
  {t:"Exemplo 3 — Servidor fora do ar", html:`<p>O contêiner server ficou sem créditos no provedor e parou; o site seguiu funcionando, mas a medição zerou por 2 dias. Monitor de uptime e alerta de \"eventos abaixo do normal\" passaram a ser obrigatórios.</p>`}
 ],
 guiada: {
  intro: "Estude a arquitetura e pratique com a simulação (a implementação real exige conta em nuvem).",
  passos: [
   "Rode a simulação da aba Funcionamento e acrescente um destino (ex.: TikTok) com regra de consentimento.",
   "Leia a documentação oficial de server-side tagging e anote os componentes.",
   "Desenhe a arquitetura server-side de um e-commerce fictício (eventos, destinos, consentimento, domínio).",
   "Compare custo/benefício com a alternativa n8n → CAPI/offline para um negócio de leads.",
   "Opcional: crie um contêiner server de teste em um provedor gratuito/trial e envie um evento de teste.",
   "Escreva o checklist de monitoramento do servidor de tags."
  ],
  check: [
   "Simulação ampliada",
   "Componentes anotados",
   "Arquitetura desenhada",
   "Comparação de alternativas",
   "Teste opcional ou justificativa",
   "Checklist de monitoramento"
  ]
 },
 independente: {
  cenario: "Dois clientes fictícios pedem \"rastreamento server-side\": (A) e-commerce de cosméticos, 9.000 pedidos/mês, Meta + Google + TikTok, 75% do tráfego em celular; (B) escritório de advocacia com 120 leads/mês, Google Pesquisa e Meta, vendas fechadas em reunião presencial.",
  tarefa: "Para cada cliente, recomende a solução de mensuração (GTM server-side, Gateway CAPI, integrações nativas, n8n para eventos de CRM, conversões otimizadas), justificando com volume, custo, equipe, ganho esperado e riscos. Descreva a arquitetura recomendada, a deduplicação, o consentimento, o monitoramento e o plano de validação.",
  criterios: [
   "Recomendações diferentes e justificadas para A e B",
   "Arquitetura com deduplicação e consentimento",
   "Custos e manutenção considerados",
   "Para B: foco em eventos de CRM/offline",
   "Plano de validação e monitoramento"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para comparar soluções de mensuração — e confira preços e recursos atuais.",
  prompt: "Compare GTM server-side, Gateway da API de Conversões da Meta, integrações nativas de plataformas e envio de eventos via n8n para uma empresa de geração de leads com 300 leads/mês e para um e-commerce com 10 mil pedidos/mês. Considere custo, complexidade, ganho de dados, consentimento e manutenção. Indique o que devo confirmar na documentação e nas tabelas de preço atuais.",
  validar: [
   "Os recursos e preços citados estão atualizados?",
   "A IA tratou server-side como forma de contornar consentimento? Isso é incorreto.",
   "A recomendação muda conforme o volume e a equipe?"
  ],
  armadilha: "Conteúdos de mercado vendem server-side como solução para tudo. Para leads, o maior ganho costuma estar nos eventos de CRM."
 },
 agencia: {
  intro: "Avalie a maturidade de mensuração de um cliente (com autorização).",
  tarefas: [
   "Verifique Pixel, CAPI (origem e EMQ), tag do Google e conversões otimizadas.",
   "Verifique se eventos de CRM voltam às plataformas.",
   "Recomende o próximo passo com melhor custo-benefício."
  ],
  entregavel: "diagnóstico de mensuração com recomendação."
 },
 erros: [
  ["Server-side para contornar consentimento", "Ilegal e antiético. Respeite o consentimento em todos os caminhos."],
  ["Implementar sem monitoramento", "Medição pode cair sem ninguém perceber."],
  ["Esquecer a deduplicação", "Eventos contados em dobro."],
  ["Usar domínio do provedor em vez do do cliente", "Menos benefício de cookies primários."],
  ["Escolher a solução mais complexa por moda", "Custo sem retorno."]
 ],
 glossario: [
  ["GTM server-side","Contêiner do Tag Manager executado em servidor próprio."],
  ["Cliente (sGTM)","Componente que interpreta requisições recebidas pelo servidor."],
  ["Event data","Dados do evento gerados pelo cliente para uso das tags do servidor."],
  ["Cookie primário","Cookie definido pelo domínio do próprio site."],
  ["Gateway da API de Conversões","Solução da Meta para enviar eventos de servidor com configuração simplificada."],
  ["Minimização no servidor","Remover/transformar dados antes de enviá-los a terceiros."]
 ],
 materiais: [M7_DOCS.sgtm, M7_DOCS.capi, M7_DOCS.consent, M7_DOCS.gadsEC],
 quiz: [
  {n:1, q:"Qual a principal diferença do GTM server-side?", o:["Não usa GTM","Os eventos vão do navegador para o seu servidor, que os envia às plataformas","Não precisa de consentimento","Substitui o CRM"], c:1, e:"Ponto central controlado por você."},
  {n:2, q:"Por que usar um subdomínio do cliente (sgtm.cliente.com.br)?", o:["Estética","Para cookies primários e menor bloqueio","Exigência legal","Para o SEO"], c:1, e:"Primeira parte, mais durável."},
  {n:2, q:"Pixel no navegador e CAPI no servidor exigem:", o:["Nada","Mesmo event_id para deduplicar","Dois conjuntos de dados","Desligar o Pixel"], c:1, e:"Evita contagem dupla."},
  {n:3, q:"Escritório com 120 leads/mês e vendas presenciais. Maior ganho de mensuração provável?", o:["GTM server-side completo","Enviar etapas do CRM (reunião, contrato) à Meta e ao Google como conversões offline","Mais tags no navegador","TikTok Pixel"], c:1, e:"O sinal de qualidade está no CRM."},
  {n:1, q:"Server-side permite ignorar a recusa de cookies?", o:["Sim","Não; o consentimento deve ser respeitado em qualquer caminho","Só para Meta","Só para GA4"], c:1, e:"Obrigação legal e ética."},
  {n:2, q:"Qual risco operacional do server-side?", o:["Nenhum","Ponto único de falha: se o servidor cair, a medição cai","Deixar o site lento","Perder o domínio"], c:1, e:"Monitore."}
 ]
};

/* ============================ AULA 5 ============================ */
PA.lessons["m7-l5"] = {
 porque: "leads de formulários dentro das plataformas (Meta Lead Ads, formulários de lead do Google) são baratos e rápidos — e se perdem facilmente se ninguém os busca em tempo real. Integrá-los ao CRM com origem, deduplicação e enriquecimento é tarefa central do automatizador de marketing.",
 objetivos: [
  "Integrar Meta Lead Ads ao CRM via webhook + Graph API (n8n) ou integração nativa.",
  "Integrar formulários de lead do Google Ads via webhook (com chave de verificação).",
  "Unificar leads de todas as fontes num formato interno com origem e IDs de anúncio.",
  "Deduplicar, enriquecer (campanha, conjunto, anúncio) e testar com leads de teste."
 ],
 fundamentos: `
<h3>Meta Lead Ads → CRM</h3>
<ol>
<li>App da Meta inscrito no campo <code>leadgen</code> da Página (webhook para o n8n).</li>
<li>Webhook traz <code>leadgen_id</code>, <code>form_id</code>, <code>ad_id</code>, <code>page_id</code>.</li>
<li>n8n busca o lead: <code>GET /{leadgen_id}</code> (token de Página/usuário do sistema com permissões de leads).</li>
<li>Converte <code>field_data</code> (array de {name, values}) em objeto (M5-L5).</li>
<li>Enriquecimento: buscar nome da campanha/conjunto/anúncio pelo <code>ad_id</code> (ou campos retornáveis no próprio lead, conforme a API).</li>
<li>Normaliza, deduplica, cria/atualiza no CRM guardando <code>leadgen_id</code> (para CAPI de CRM, aula 7).</li>
</ol>
<p>Alternativas: integrações nativas do CRM (HubSpot, RD) ou de ferramentas — mais simples, menos controle.</p>

<h3>Google Ads: recurso de formulário de lead → CRM</h3>
<ul>
<li>No recurso de formulário de lead, configure a <b>URL do webhook</b> (n8n) e a <b>chave</b> (google_key) — valide a chave no fluxo.</li>
<li>O webhook envia JSON com <code>lead_id</code>, <code>form_id</code>, <code>campaign_id</code>, <code>adgroup_id</code>, <code>creative_id</code>, <code>gcl_id</code>, <code>is_test</code> e <code>user_column_data</code> (array de colunas como FULL_NAME, PHONE_NUMBER, EMAIL).</li>
<li>Envie um lead de teste pelo próprio Google Ads e trate <code>is_test</code> (não poluir CRM de produção).</li>
<li>Guarde o <code>gcl_id</code> para conversões offline.</li>
</ul>

<h3>Formato interno unificado</h3>
<pre>{
  "fonte": "meta_lead_ads | google_lead_form | site | whatsapp",
  "lead_externo_id": "...",            // leadgen_id / lead_id
  "nome": "...", "telefone": "55...", "email": "...",
  "respostas": { "servico": "...", "prazo": "..." },
  "campanha": "...", "conjunto_ou_grupo": "...", "anuncio": "...",
  "gclid": "...", "fbc": "...", "fbp": "...",
  "recebido_em": "2026-12-21T14:30:00-03:00"
}</pre>
<p>Cada fonte tem um conversor para esse formato; dali em diante, o mesmo fluxo (componentes do Módulo 5) trata todos.</p>

<h3>Deduplicação entre fontes</h3>
<p>A mesma pessoa pode preencher o Lead Ads e depois o site. Regra: telefone/e-mail normalizados como chave, atualizar o contato existente, registrar a nova conversão com sua origem (útil para análise de jornada) e não notificar o vendedor duas vezes se o lead já está em atendimento.</p>`,
 funcionamento: `
<h3>Por que leads de formulário \"somem\"</h3>
<p>A Meta guarda os leads por tempo limitado para download na Central/Business Suite; integrações quebram silenciosamente quando tokens expiram, o app perde permissão ou a Página muda de dono. Por isso: tempo real + reconciliação periódica (buscar leads do formulário nas últimas 24 h e comparar com o CRM) + alertas de silêncio (M5-L11).</p>
<h3>Permissões</h3>
<p>Para Lead Ads, o usuário/app precisa de acesso à Página com permissão de leads e o app inscrito na Página. Na Central de Acesso a Leads (configurações da Página/portfólio), controla-se quem e quais integrações podem baixar leads — revise ao trocar de CRM ou agência.</p>
<h3>Testes</h3>
<p>Meta: Ferramenta de teste de anúncios de cadastro. Google: botão de enviar dados de teste no formulário. Teste sempre: lead novo, lead repetido, campo opcional vazio, caracteres especiais.</p>`,
 labsFund: [{n:"js", h:460, code:`// Conversores para o formato interno: Meta Lead Ads e Google lead form (payloads fictícios simplificados)
const metaLead = { id: "444555666777888", created_time: "2026-12-21T17:05:00+0000", ad_id: "1202100001", ad_name: "VID-MEDO-DOR-V1",
  campaign_name: "sorriso_leads_tofu_202612", field_data: [
    { name: "full_name", values: ["Maria Teste"] }, { name: "phone_number", values: ["+55 27 99999-0000"] },
    { name: "o_que_procura", values: ["implante"] }, { name: "quando_pretende_iniciar", values: ["este_mês"] } ] };
const googleLead = { lead_id: "TeSt_LeAd_Id_123", form_id: 98765, campaign_id: 2233, adgroup_id: 4455, creative_id: 6677,
  gcl_id: "Cj0KCQ_teste", is_test: true, google_key: "chave-combinada", user_column_data: [
    { column_id: "FULL_NAME", string_value: "Bruno Teste" }, { column_id: "PHONE_NUMBER", string_value: "+5527988880000" },
    { column_name: "Qual serviço?", string_value: "Alinhador" } ] };

const fone = t => { const d = (t ?? "").replace(/\\D/g, ""); return d.length >= 12 ? d : d.length >= 10 ? "55" + d : null; };
function deMeta(l) {
  const f = Object.fromEntries(l.field_data.map(x => [x.name, x.values[0]]));
  return { fonte: "meta_lead_ads", lead_externo_id: l.id, nome: f.full_name, telefone: fone(f.phone_number),
    respostas: { servico: f.o_que_procura, prazo: f.quando_pretende_iniciar }, campanha: l.campaign_name, anuncio: l.ad_name,
    recebido_em: new Date(l.created_time).toISOString() };
}
function deGoogle(l, chaveEsperada) {
  if (l.google_key !== chaveEsperada) return { erro: "chave inválida — descartar" };
  if (l.is_test) console.log("(lead de teste do Google — gravar só em ambiente de teste)");
  const col = id => l.user_column_data.find(c => c.column_id === id)?.string_value;
  const perguntas = Object.fromEntries(l.user_column_data.filter(c => c.column_name).map(c => [c.column_name, c.string_value]));
  return { fonte: "google_lead_form", lead_externo_id: l.lead_id, nome: col("FULL_NAME"), telefone: fone(col("PHONE_NUMBER")),
    respostas: perguntas, campanha_id: l.campaign_id, grupo_id: l.adgroup_id, anuncio_id: l.creative_id, gclid: l.gcl_id };
}
console.log(deMeta(metaLead));
console.log(deGoogle(googleLead, "chave-combinada"));
console.log(deGoogle({ ...googleLead, google_key: "errada" }, "chave-combinada"));`}],
 diagrama: {tipo:"fluxo", titulo:"Leads de plataformas → CRM", nos:[["Meta leadgen / Google webhook","IDs + dados"],["Validação","assinatura / google_key / is_test"],["Conversor","formato interno"],["Enriquecimento","campanha, anúncio, gclid"],["Dedup + CRM","upsert + origem"],["Reconciliação","busca periódica + alertas"]]},
 demo: {
  intro: "Integração do formulário de lead do Google Ads ao n8n e ao CRM.",
  ambiente: "Google Ads + n8n (simulado)",
  passos: [
   {tela:"Google Ads · Recurso de formulário de lead · Entrega de leads", campos:[["URL do webhook","https://n8n.agencia.com.br/webhook/google-leads-sorriso"],["Chave","valor combinado (armazenado no n8n)",true],["Enviar dados de teste","executado"]], narracao:"Configuração na própria conta do Google Ads."},
   {tela:"n8n · Webhook → Code (validar chave)", campos:[["google_key","confere ✓"],["is_test","true → rota de teste"]], narracao:"Sem chave válida, o lead é descartado."},
   {tela:"n8n · Conversor → formato interno", campos:[["Saída","fonte google_lead_form, nome, telefone 55..., gclid, campaign_id"],["Próximo","componente normalizar/dedup (Módulo 5)"]], narracao:"Mesmo fluxo para todas as fontes a partir daqui."},
   {tela:"CRM", campos:[["Contato","Bruno Teste (teste)"],["Origem","google_lead_form · campanha 2233 · gclid guardado",true]], narracao:"gclid pronto para conversões offline."},
   {tela:"Reconciliação (Meta, a cada hora)", campos:[["Busca","leads do formulário nas últimas 2 h via Graph API"],["Compara","com leadgen_id no CRM"],["Ausentes","reprocessar + alerta"]], narracao:"Rede de segurança para webhooks perdidos."}
  ],
  videos: [{t:"Google Ads — webhook de formulários de lead", url:"https://developers.google.com/google-ads/webhook/docs/overview", nota:"Documentação técnica oficial"},{t:"Meta — Lead Ads (webhooks e recuperação)", url:"https://developers.facebook.com/docs/marketing-api/guides/lead-ads", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Integração quebrada por troca de agência", html:`<p>Ao sair a agência anterior, o app dela perdeu acesso à Página e a integração de Lead Ads parou. Os leads ficaram 9 dias só na Central de Leads. Reconciliação + alerta de silêncio teriam detectado no mesmo dia.</p>`},
  {t:"Exemplo 2 — Leads de teste no CRM real", html:`<p>Os envios de teste do Google criaram 15 contatos \"Test Lead\" no CRM e notificaram vendedores. Tratar <code>is_test</code> resolveu.</p>`},
  {t:"Exemplo 3 — Mesmo lead, duas fontes", html:`<p>Maria preencheu o Lead Ads às 10h e o site às 10h20. Com dedup por telefone: um contato, duas conversões registradas (útil para jornada), uma notificação ao vendedor.</p>`}
 ],
 guiada: {
  intro: "Integre as fontes de lead em ambiente de teste.",
  passos: [
   "Rode os conversores da aba Funcionamento e adicione um conversor para o formulário do site.",
   "No n8n, crie o webhook do Lead Ads (Página de teste) e a busca do lead pela Graph API.",
   "Gere um lead com a Ferramenta de teste de anúncios de cadastro e confira o resultado no CRM de teste.",
   "Crie o webhook do Google lead form com validação de chave e trate is_test (use payload de exemplo se não tiver conta com recurso).",
   "Implemente a deduplicação entre fontes e o registro de múltiplas conversões.",
   "Crie a reconciliação periódica do Lead Ads com alerta."
  ],
  check: [
   "Conversores ampliados",
   "Webhook + busca do Lead Ads",
   "Lead de teste no CRM",
   "Webhook do Google com chave e is_test",
   "Dedup entre fontes",
   "Reconciliação com alerta"
  ]
 },
 independente: {
  cenario: "Uma imobiliária fictícia usa Meta Lead Ads (3 formulários com perguntas diferentes), Google lead forms (2 campanhas) e um portal de imóveis que envia leads por e-mail. Hoje uma assistente copia tudo manualmente para o CRM 2 vezes ao dia. Leads se repetem entre fontes e o comercial reclama de ligar duas vezes para a mesma pessoa.",
  tarefa: "Projete a integração: gatilhos por fonte (incluindo e-mail do portal), conversores para o formato interno (mapeamento de campos dos 3 formulários), validações (chave, assinatura, testes), enriquecimento com campanha/anúncio, deduplicação entre fontes, notificações, reconciliação e monitoramento. Inclua o formato interno em JSON e o plano de testes.",
  criterios: [
   "Gatilho adequado para cada fonte (inclusive e-mail)",
   "Conversores e mapeamento de campos coerentes",
   "Validações e tratamento de leads de teste",
   "Dedup entre fontes sem notificação duplicada",
   "Reconciliação, monitoramento e plano de testes"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para mapear campos entre formulários diferentes.",
  prompt: "Tenho 3 formulários de Lead Ads com perguntas diferentes (cole os nomes dos campos e opções) e um formulário de lead do Google (cole as colunas). Proponha um formato interno único de lead e o mapeamento de cada campo/opção de cada formulário para esse formato, indicando conversões necessárias (ex.: 'em_até_3_meses' → '3_meses').",
  validar: [
   "Todas as opções foram mapeadas (inclusive valores inesperados → 'outro')?",
   "O formato interno minimiza dados (sem campos desnecessários)?",
   "Teste o mapeamento com o conversor no console."
  ],
  armadilha: "Mapeamentos gerados por IA costumam esquecer opções raras e variações com acento/maiúsculas."
 },
 agencia: {
  intro: "Avalie as integrações de formulários de plataformas de um cliente (com autorização).",
  tarefas: [
   "Liste formulários ativos de Lead Ads e Google e como os leads chegam ao CRM.",
   "Compare leads da plataforma × CRM no último mês.",
   "Verifique a Central de Acesso a Leads (quem tem acesso)."
  ],
  entregavel: "relatório de integrações de formulários com perdas e riscos."
 },
 erros: [
  ["Baixar CSV manualmente", "Atraso e perda."],
  ["Não validar a chave do webhook do Google", "Leads falsos."],
  ["Gravar leads de teste em produção", "Poluição e notificações indevidas."],
  ["Não guardar leadgen_id/gclid", "Impossibilita conversões offline."],
  ["Sem reconciliação", "Integrações quebram em silêncio."]
 ],
 glossario: [
  ["Lead Ads","Formulários instantâneos de cadastro da Meta."],
  ["Formulário de lead (Google)","Recurso de formulário em anúncios do Google Ads."],
  ["google_key","Chave enviada no webhook do Google para validação."],
  ["user_column_data","Array de respostas no webhook de leads do Google."],
  ["Formato interno de lead","Estrutura única para leads de todas as fontes."],
  ["Central de Acesso a Leads","Configuração da Meta que controla quem pode acessar leads."],
  ["Reconciliação","Verificação periódica entre plataforma e CRM."]
 ],
 materiais: [M7_DOCS.leadads, M7_DOCS.gadsLeadForm, M7_DOCS.capicrm],
 quiz: [
  {n:1, q:"O webhook leadgen da Meta traz todos os dados do lead?", o:["Sim","Não; traz IDs (leadgen_id etc.) e os dados são buscados pela Graph API","Só o telefone","Só o nome"], c:1, e:"Busca pelo leadgen_id."},
  {n:2, q:"Como validar que o webhook veio do Google Ads?", o:["Pelo IP","Pela google_key combinada na configuração do formulário","Não precisa","Pelo nome do lead"], c:1, e:"Descarte sem chave válida."},
  {n:2, q:"Qual campo do lead do Google permite conversão offline?", o:["form_id","gcl_id","creative_id","is_test"], c:1, e:"Guarde o gcl_id no CRM."},
  {n:1, q:"Para que serve o formato interno de lead?", o:["Burocracia","Tratar todas as fontes com o mesmo fluxo a partir da conversão","Substituir o CRM","Criptografar"], c:1, e:"Conversores por fonte + fluxo único."},
  {n:3, q:"A integração do Lead Ads parou após troca de agência. Prevenção?", o:["Nada","Permissões revisadas na Central de Acesso a Leads, reconciliação periódica e alerta de silêncio","Baixar CSV","Mudar de CRM"], c:1, e:"Detecção e governança."},
  {n:2, q:"Mesma pessoa preencheu Lead Ads e site. O ideal é:", o:["Dois contatos","Um contato atualizado, duas conversões registradas, uma notificação","Ignorar o segundo sem registro","Excluir os dois"], c:1, e:"Dedup com histórico."}
 ]
};
