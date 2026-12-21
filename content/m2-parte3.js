// Módulo 2 — Google Ads · Aulas 9 a 11
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 9 ============================ */
PA.lessons["m2-l9"] = {
 porque: "GA4 e Google Tag Manager são a base técnica de todo gestor de tráfego e de todo analista de automação. Quem domina tags, acionadores, variáveis e eventos depende menos de desenvolvedores e entrega mensuração confiável para todos os canais.",
 objetivos: [
  "Explicar o modelo de dados do GA4: eventos, parâmetros, usuários, sessões e eventos-chave.",
  "Diferenciar eventos automáticos, de medição otimizada, recomendados e personalizados.",
  "Configurar no GTM tags, acionadores e variáveis, usar a camada de dados (dataLayer) e publicar versões com segurança.",
  "Criar eventos-chave, dimensões personalizadas, filtros de tráfego interno e vincular GA4 ao Google Ads.",
  "Interpretar relatórios de aquisição e canais, e usar DebugView para validar."
 ],
 fundamentos: `
<h3>O modelo do GA4</h3>
<p>No GA4, <b>tudo é evento</b>. Uma visualização de página é o evento <code>page_view</code>; um formulário enviado pode ser <code>generate_lead</code>; uma compra, <code>purchase</code>. Cada evento carrega <b>parâmetros</b> (ex.: <code>page_location</code>, <code>value</code>, <code>currency</code>, <code>form_id</code>).</p>
<table><tr><th>Tipo de evento</th><th>Exemplos</th><th>Como surge</th></tr>
<tr><td>Coletados automaticamente</td><td>first_visit, session_start, user_engagement</td><td>Só com a tag instalada</td></tr>
<tr><td>Medição otimizada</td><td>page_view, scroll, click (saída), file_download, video_*, form_start/form_submit</td><td>Ligados na configuração do fluxo de dados (confira se não geram falsos positivos)</td></tr>
<tr><td>Recomendados</td><td>generate_lead, sign_up, purchase, begin_checkout, add_to_cart</td><td>Você implementa com nomes e parâmetros padronizados pelo Google</td></tr>
<tr><td>Personalizados</td><td>clique_whatsapp, simulou_orcamento</td><td>Você cria quando não há recomendado equivalente</td></tr></table>
<p><b>Eventos-chave</b> (antes chamados de conversões no GA4) são os eventos marcados como importantes para o negócio. Eles podem ser importados para o Google Ads.</p>

<h3>Configurações essenciais do GA4</h3>
<ul>
<li><b>Retenção de dados</b>: mude de 2 para 14 meses (Administrador → Coleta e modificação de dados → Retenção).</li>
<li><b>Filtro de tráfego interno</b>: defina IPs da empresa/agência e ative o filtro.</li>
<li><b>Exclusão de referências</b> (domínios de pagamento, ex.: gateway) para não quebrar sessões.</li>
<li><b>Dimensões personalizadas</b>: parâmetros personalizados só aparecem em relatórios depois de registrados como dimensão (ex.: <code>form_id</code>, <code>servico</code>).</li>
<li><b>Vinculação com Google Ads</b> (e Search Console): permite importar eventos-chave, ver dados de custo e criar públicos.</li>
<li><b>Sinais do Google</b> e consentimento: avalie conforme a política de privacidade.</li>
</ul>

<h3>Canais e UTMs</h3>
<p>O GA4 classifica o tráfego em <b>agrupamentos de canais padrão</b> (Paid Search, Paid Social, Organic Search, Direct, Referral, Email...) com base em <code>utm_source</code>, <code>utm_medium</code> e na marcação automática. UTMs incorretas jogam tráfego pago em \"Unassigned\" ou \"Referral\". Padrões úteis:</p>
<pre>Google Ads (com marcação automática) → não precisa de utm_source/medium (o gclid resolve); UTMs são opcionais para o CRM
Meta Ads       → utm_source=facebook ou meta · utm_medium=paid_social (ou cpc)
E-mail         → utm_source=newsletter · utm_medium=email
WhatsApp/bio   → utm_source=instagram · utm_medium=social (orgânico)</pre>
<p>Use sempre minúsculas: <code>Google</code> e <code>google</code> são fontes diferentes para o GA4.</p>

<h3>Google Tag Manager: os 3 conceitos</h3>
<table><tr><th>Conceito</th><th>O que é</th><th>Exemplo</th></tr>
<tr><td><b>Tag</b></td><td>O código que envia algo para algum lugar</td><td>Evento GA4 generate_lead; conversão Google Ads; Pixel da Meta</td></tr>
<tr><td><b>Acionador</b></td><td>Quando a tag dispara</td><td>Visualização da página /obrigado; evento personalizado form_success; clique em link wa.me</td></tr>
<tr><td><b>Variável</b></td><td>Valor usado em tags e acionadores</td><td>Page Path, Click URL, variável da camada de dados \"form_id\", constante com ID</td></tr></table>

<h3>A camada de dados (dataLayer)</h3>
<p>É um array JavaScript em que o site \"avisa\" o GTM de que algo aconteceu, com dados estruturados. É a forma mais robusta de rastrear (não depende de cliques em botões que mudam de lugar):</p>
<pre>// o desenvolvedor (ou o plugin do formulário) adiciona no sucesso do envio:
window.dataLayer = window.dataLayer || [];
dataLayer.push({
  event: 'form_success',
  form_id: 'orcamento-tela',
  servico: 'troca-de-tela',
  value: 50,
  currency: 'BRL'
});</pre>
<p>No GTM: acionador de evento personalizado <code>form_success</code> + variáveis da camada de dados <code>form_id</code>, <code>servico</code> → tags de GA4 (generate_lead), Google Ads e Meta com os mesmos dados.</p>

<h3>Fluxo de trabalho seguro no GTM</h3>
<ol>
<li>Trabalhe em um <b>espaço de trabalho</b> com nome da tarefa.</li>
<li>Teste no <b>modo de visualização</b> (Tag Assistant) e no DebugView do GA4.</li>
<li>Publique uma <b>versão</b> com nome e descrição (\"v12 — generate_lead via dataLayer\").</li>
<li>Se algo quebrar, restaure a versão anterior.</li>
<li>Controle de acesso ao contêiner por função (publicar é permissão sensível).</li>
</ol>`,
 funcionamento: `
<h3>Como um evento chega ao GA4</h3>
<p>1) O site envia <code>dataLayer.push({event:'form_success',...})</code>. 2) O GTM, que \"escuta\" a dataLayer, avalia os acionadores. 3) O acionador de evento personalizado <code>form_success</code> é verdadeiro → a tag \"GA4 Evento — generate_lead\" dispara. 4) A tag do Google envia uma requisição para <code>google-analytics.com/g/collect</code> com o evento e parâmetros. 5) O GA4 processa: em minutos aparece no Tempo real e no DebugView; nos relatórios padrão pode levar até 24–48 horas.</p>
<h3>Sessões e atribuição no GA4</h3>
<p>Uma sessão começa com <code>session_start</code> e termina após inatividade (padrão 30 min). A origem da sessão vem dos parâmetros da URL de entrada (gclid, UTMs) ou do referenciador. Relatórios de \"Aquisição de tráfego\" usam a origem da sessão; \"Aquisição de usuários\" usa a primeira origem do usuário. Para eventos-chave, o GA4 usa por padrão o modelo baseado em dados entre canais pagos e orgânicos, excluindo o tráfego direto.</p>
<h3>Por que GA4 e Google Ads mostram números diferentes</h3>
<ul><li>Datas: GA4 atribui ao dia da conversão; Google Ads ao dia do clique.</li><li>Modelos e janelas de atribuição diferentes.</li><li>GA4 depende de consentimento e de cookies analíticos; a tag do Ads tem conversões otimizadas e modelagem própria.</li><li>Contagem: Google Ads \"Uma\" vs. GA4 contando eventos.</li></ul>`,
 diagrama: {tipo:"fluxo", titulo:"Do site aos relatórios via GTM", nos:[["Site","dataLayer.push form_success"],["GTM","acionador + variáveis"],["Tags","GA4 · Google Ads · Meta"],["GA4","evento generate_lead → evento-chave"],["Google Ads","importação/vinculação"],["Relatórios","aquisição, canais, funil"]]},
 tool: "utm",
 demo: {
  google:true,
  intro: "Implementação de generate_lead via dataLayer, validação e vinculação ao Google Ads.",
  ambiente: "GTM + GA4 (simulado)",
  passos: [
   {tela:"GTM · Variáveis · Nova variável da camada de dados", campos:[["Nome","DLV - form_id"],["Nome da variável da camada de dados","form_id",true],["Outra","DLV - servico (servico)"]], narracao:"Variáveis para ler os dados que o site envia na dataLayer."},
   {tela:"GTM · Acionadores · Evento personalizado", campos:[["Nome","CE - form_success"],["Nome do evento","form_success",true],["Disparar em","Todos os eventos personalizados"]], narracao:"Acionador baseado no evento do site — não no clique do botão."},
   {tela:"GTM · Tag · Evento do Google Analytics", campos:[["ID de medição / tag","G-XXXXXXX (via Tag do Google)"],["Nome do evento","generate_lead"],["Parâmetros","form_id = {{DLV - form_id}} · servico = {{DLV - servico}} · value = 50 · currency = BRL",true],["Acionador","CE - form_success"]], narracao:"Evento recomendado com parâmetros. Os mesmos dados alimentam as tags do Google Ads e da Meta."},
   {tela:"Tag Assistant + GA4 DebugView", campos:[["Tag Assistant","form_success → GA4 generate_lead disparada ✓"],["DebugView","generate_lead · form_id=orcamento-tela · servico=troca-de-tela",true]], narracao:"Valide nos dois lados: disparo no GTM e chegada no GA4."},
   {tela:"GA4 · Administrador", campos:[["Eventos-chave","generate_lead marcado ✓"],["Dimensões personalizadas","form_id, servico (escopo: evento)"],["Retenção de dados","14 meses",true],["Vinculação Google Ads","Ativa · importar generate_lead como secundária"]], narracao:"Marcar como evento-chave, registrar dimensões, ajustar retenção e vincular ao Google Ads."},
   {tela:"GTM · Enviar · Publicar versão", campos:[["Nome da versão","v12 — generate_lead via dataLayer"],["Descrição","Lead do formulário de orçamento com form_id e serviço; GA4 + Ads + Meta"]], narracao:"Toda publicação com nome e descrição. É o seu histórico e o seu botão de desfazer."}
  ],
  videos: [{t:"Central de Ajuda do Tag Manager — tags, acionadores, variáveis e visualização", url:"https://support.google.com/tagmanager", nota:"Documentação oficial"},{t:"GA4 — guia de eventos para desenvolvedores", url:"https://developers.google.com/analytics/devguides/collection/ga4", nota:"Documentação técnica oficial"},{t:"Google Skillshop — Google Analytics", url:"https://skillshop.withgoogle.com", nota:"Curso oficial gratuito"}]
 },
 exemplos: [
  {t:"Exemplo 1 — form_submit enganoso", html:`<p>A medição otimizada de formulários registrava <code>form_submit</code> em todo envio, inclusive com erro de validação e na busca do site. O cliente marcou como evento-chave e via \"leads\" que não existiam. Correção: evento <code>generate_lead</code> via dataLayer no sucesso real; <code>form_submit</code> deixado só como observação.</p>`},
  {t:"Exemplo 2 — Tráfego pago em \"Unassigned\"", html:`<p>Campanhas da Meta com <code>utm_medium=Social Pago</code> (com espaço e maiúsculas) caíam em \"Unassigned\". Padronizando para <code>utm_medium=paid_social</code>, passaram a aparecer em Paid Social.</p>`},
  {t:"Exemplo 3 — Plano de tags de uma assistência técnica", html:`<table><tr><th>Ação</th><th>dataLayer/acionador</th><th>GA4</th><th>Google Ads</th><th>Meta</th></tr><tr><td>Formulário enviado</td><td>form_success</td><td>generate_lead (evento-chave)</td><td>Conversão Lead (primária)</td><td>Lead</td></tr><tr><td>Clique WhatsApp</td><td>Clique em link wa.me</td><td>clique_whatsapp</td><td>Secundária</td><td>Contact</td></tr><tr><td>Página de preço</td><td>Page Path /precos</td><td>view_item</td><td>—</td><td>ViewContent</td></tr></table>`}
 ],
 guiada: {
  intro: "Use sua página de laboratório e uma propriedade GA4 de teste (gratuitas).",
  passos: [
   "Crie uma propriedade GA4 de teste e um fluxo de dados web para sua página de laboratório; ajuste a retenção para 14 meses.",
   "No GTM, instale a Tag do Google com o ID do GA4.",
   "Na página /obrigado (ou no envio do formulário via JavaScript), adicione o dataLayer.push de form_success com form_id e servico.",
   "Crie variáveis da camada de dados, o acionador de evento personalizado e a tag de evento GA4 generate_lead com parâmetros.",
   "Valide no Tag Assistant e no DebugView; marque generate_lead como evento-chave e registre as dimensões personalizadas.",
   "Crie também um evento de clique no WhatsApp (acionador de clique em link contendo wa.me).",
   "Publique a versão com nome e descrição e gere 3 URLs com UTMs (use a calculadora) para testar a classificação de canais no Tempo real."
  ],
  check: [
   "Propriedade GA4 e fluxo criados, retenção 14 meses",
   "Tag do Google instalada via GTM",
   "dataLayer.push implementado",
   "Variáveis, acionador e tag generate_lead criados",
   "Validação no Tag Assistant e DebugView; evento-chave e dimensões registrados",
   "Evento de clique no WhatsApp criado",
   "Versão publicada e UTMs testadas"
  ]
 },
 independente: {
  cenario: "Um e-commerce fictício de café (Nuvemshop) e uma landing page de assinatura (WordPress + Elementor) usam o mesmo GTM. Hoje: GA4 instalado duas vezes (plugin + GTM), purchase sem value, UTMs de Meta e e-mail despadronizadas, gateway de pagamento aparecendo como principal \"referral\", nenhuma dimensão personalizada e o estagiário publica no GTM sem testar.",
  tarefa: "Escreva o plano de reestruturação de GA4 + GTM: correção da duplicação, eventos de e-commerce e de lead com parâmetros, dataLayer necessária (especifique os pushes), exclusão de referência, padrão de UTMs, dimensões personalizadas, vinculação com Google Ads, governança do GTM (espaços, versões, permissões) e roteiro de validação.",
  criterios: [
   "Remove a instalação duplicada e explica o impacto",
   "Especifica eventos recomendados (purchase com value/currency/items; generate_lead) e pushes de dataLayer",
   "Inclui exclusão de referência do gateway e padrão de UTMs em minúsculas",
   "Registra dimensões personalizadas e vincula Google Ads (secundária vs. primária)",
   "Define governança do GTM e roteiro de validação com DebugView/Tag Assistant"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para gerar a especificação de dataLayer e valide contra a documentação de eventos recomendados.",
  prompt: "Escreva a especificação de dataLayer para um e-commerce: eventos view_item, add_to_cart, begin_checkout e purchase no formato de e-commerce do GA4 (com items, value, currency, transaction_id). Inclua um exemplo de push para cada evento e explique como configurar no GTM uma única tag de evento GA4 que use esses dados.",
  validar: [
   "Compare os nomes dos eventos e parâmetros com a documentação de eventos recomendados do GA4.",
   "O exemplo inclui dataLayer.push({ ecommerce: null }) antes de cada evento para limpar dados anteriores (boa prática)?",
   "transaction_id é único por pedido (evita compras duplicadas)?",
   "Algum dado pessoal (e-mail, CPF) foi colocado na dataLayer sem necessidade?"
  ],
  armadilha: "IAs misturam o formato antigo do Universal Analytics (ecommerce.purchase.actionField) com o formato do GA4."
 },
 agencia: {
  intro: "Faça uma auditoria de GA4/GTM de 1 cliente (somente leitura).",
  tarefas: [
   "Liste eventos-chave do GA4, retenção, filtros, vinculações e dimensões personalizadas.",
   "No GTM, liste tags por destino, acionadores usados e data/descrição da última versão.",
   "Verifique em Aquisição de tráfego quanto do tráfego está em \"Unassigned\" e por quê."
  ],
  entregavel: "relatório de auditoria de analytics com correções priorizadas."
 },
 erros: [
  ["Rastrear lead no clique do botão", "Conta tentativas, não envios. Use dataLayer no sucesso."],
  ["GA4 instalado duas vezes", "Eventos duplicados e métricas infladas. Uma instalação só."],
  ["Parâmetros personalizados sem dimensão registrada", "Não aparecem em relatórios. Registre as dimensões."],
  ["UTMs com maiúsculas e espaços", "Fragmenta fontes e joga tráfego em Unassigned. Padronize em minúsculas."],
  ["Publicar no GTM sem testar e sem descrição", "Quebra rastreamento sem rastro. Teste, nomeie e descreva versões."],
  ["Retenção de 2 meses", "Perde análises de longo prazo. Configure 14 meses."]
 ],
 glossario: [
  ["Evento (GA4)","Unidade de dado do GA4: toda interação é um evento com parâmetros."],
  ["Evento-chave","Evento marcado como importante para o negócio (antiga conversão no GA4)."],
  ["Medição otimizada","Eventos automáticos opcionais do GA4 (scroll, cliques de saída, formulários...)."],
  ["Dimensão personalizada","Registro de um parâmetro personalizado para uso em relatórios."],
  ["dataLayer","Camada de dados: array JavaScript usado pelo site para enviar eventos e dados ao GTM."],
  ["Tag / Acionador / Variável","O que envia / quando dispara / qual valor usa (GTM)."],
  ["DebugView","Relatório do GA4 que mostra eventos de depuração em tempo real."],
  ["Agrupamento de canais padrão","Classificação automática do tráfego em canais pelo GA4."],
  ["Unassigned","Tráfego que o GA4 não conseguiu classificar em um canal."]
 ],
 materiais: [G_DOCS.ga4, G_DOCS.ga4dev, G_DOCS.gtm, G_DOCS.urlbuilder, G_DOCS.consent],
 quiz: [
  {n:1, q:"No GA4, o que é um evento-chave?", o:["Um evento de erro","Um evento marcado como importante para o negócio, que pode ser importado no Google Ads","Uma sessão","Uma dimensão"], c:1, e:"Eventos-chave substituíram o termo \"conversões\" dentro do GA4."},
  {n:1, q:"No GTM, o que define QUANDO uma tag dispara?", o:["Variável","Acionador","Contêiner","Versão"], c:1, e:"Tag = o quê; acionador = quando; variável = valor."},
  {n:2, q:"Qual a forma mais robusta de rastrear um formulário enviado com sucesso?", o:["Clique no botão Enviar","dataLayer.push de um evento no sucesso do envio + acionador de evento personalizado","Tempo na página","Rolagem de 90%"], c:1, e:"Não depende do layout e mede o sucesso real."},
  {n:2, q:"Um parâmetro personalizado \"servico\" não aparece nos relatórios. Por quê?", o:["O GA4 não aceita parâmetros","Ele precisa ser registrado como dimensão personalizada","Erro no Google Ads","Precisa de 30 dias"], c:1, e:"Parâmetros personalizados exigem registro de dimensão."},
  {n:3, q:"Tráfego da Meta aparece em \"Unassigned\". Causa mais provável?", o:["Bloqueador de anúncios","utm_medium fora do padrão reconhecido (ex.: \"Social Pago\")","Retenção de dados","Falta de vinculação com Google Ads"], c:1, e:"O agrupamento de canais depende de source/medium padronizados."},
  {n:2, q:"Por que GA4 e Google Ads mostram conversões diferentes?", o:["Um deles está quebrado","Diferenças de data (conversão × clique), modelos/janelas de atribuição, consentimento e contagem","O GA4 não conta conversões","Fuso horário sempre"], c:1, e:"São sistemas com regras diferentes; entenda antes de comparar."},
  {n:1, q:"Qual a boa prática ao publicar no GTM?", o:["Publicar direto sem testar","Testar no modo de visualização e publicar versão com nome e descrição","Criar um contêiner novo a cada mudança","Dar permissão de publicação a todos"], c:1, e:"Versões nomeadas permitem auditoria e reversão."}
 ]
};

/* ============================ AULA 10 ============================ */
PA.lessons["m2-l10"] = {
 porque: "contas de Google Ads degradam se ninguém cuida: termos ruins entram, concorrentes mudam lances, anúncios envelhecem, recomendações automáticas são aceitas sem critério. Uma rotina de otimização com dados de parcela de impressões, leilão e experimentos é o que mantém a conta saudável e crescendo.",
 objetivos: [
  "Executar uma rotina diária, semanal e mensal de otimização no Google Ads.",
  "Interpretar parcela de impressões, perdas por orçamento e por classificação e métricas de posição.",
  "Usar Insights do leilão, histórico de alterações e segmentações para diagnóstico.",
  "Avaliar recomendações e o índice de otimização com senso crítico.",
  "Criar experimentos (campanha e anúncios) e montar relatórios para o cliente."
 ],
 fundamentos: `
<h3>Métricas de competitividade (Pesquisa)</h3>
<table><tr><th>Métrica</th><th>Significado</th></tr>
<tr><td>Parcela de impressões (IS)</td><td>Impressões recebidas ÷ impressões para as quais você era elegível</td></tr>
<tr><td>IS perdida (orçamento)</td><td>% de impressões perdidas porque o orçamento acabou</td></tr>
<tr><td>IS perdida (classificação)</td><td>% perdida por Ad Rank baixo (lance e/ou qualidade)</td></tr>
<tr><td>Taxa de impressões na parte superior / superior absoluta</td><td>% das impressões acima dos resultados orgânicos / na primeira posição</td></tr>
<tr><td>Insights do leilão</td><td>Concorrentes no mesmo leilão: parcela de impressões, taxa de sobreposição, taxa de posição acima, taxa de superação</td></tr></table>
<div class="callout"><p><b>Leitura prática:</b> se o CPA está bom e a perda é por <b>orçamento</b>, aumentar verba tende a trazer mais conversões no mesmo nível de custo (com custo marginal um pouco maior). Se a perda é por <b>classificação</b>, aumentar verba não resolve — é preciso melhorar qualidade, recursos, página ou meta de lance.</p></div>

<h3>Rotina</h3>
<table><tr><th>Frequência</th><th>Tarefas</th></tr>
<tr><td>Diária</td><td>Gasto vs. orçamento, anúncios reprovados, status de conversões (tag ativa?), anomalias</td></tr>
<tr><td>Semanal</td><td>Termos de pesquisa e negativas; CPA/ROAS por campanha e grupo; IS e perdas; desempenho de recursos; leads qualificados no CRM</td></tr>
<tr><td>Mensal</td><td>Metas vs. realizado; insights do leilão; experimentos; estrutura; sazonalidade; relatório executivo</td></tr></table>

<h3>Segmentações úteis</h3>
<p>Dispositivo, horário/dia da semana, local (relatório de locais: onde o usuário estava), rede (Pesquisa × parceiros de pesquisa), palavra-chave → termo. Como no Smart Bidding a maioria dos ajustes manuais é ignorada, segmentações servem mais para <b>diagnóstico</b> e para decisões estruturais (excluir parceiros de pesquisa, excluir local, programar campanha) do que para ajustes de lance.</p>

<h3>Recomendações e índice de otimização</h3>
<p>O Google mostra recomendações (aumentar orçamento, adotar ampla, adicionar recursos, criar PMax...) e um <b>índice de otimização</b> (0–100%). O índice mede adesão às recomendações, <b>não desempenho</b>. Avalie cada recomendação: aceite as que fazem sentido (recursos faltando, termos claramente relevantes), ignore as que conflitam com a estratégia. <b>Desative a aplicação automática de recomendações</b> em contas que você gerencia, ou controle quais tipos são aplicados.</p>

<h3>Experimentos</h3>
<ul>
<li><b>Experimentos personalizados</b>: duplica a campanha e divide o tráfego (ex.: 50/50) para testar uma mudança (estratégia de lance, correspondência ampla, página de destino).</li>
<li><b>Variações de anúncios</b>: testam mudanças de texto/URL em vários anúncios.</li>
<li>Defina métrica, duração mínima (inclua o atraso de conversão), e aplique o vencedor só com resultado consistente.</li>
</ul>

<h3>Relatório para o cliente</h3>
<p>Mesma lógica do Módulo 1: resultado de negócio primeiro (leads qualificados, vendas, CPA real), depois eficiência (CPC, CTR, IS), diagnóstico e ações. Ferramentas: relatórios do Google Ads (editor de relatórios, envio agendado) e Looker Studio (Módulo 3).</p>`,
 funcionamento: `
<h3>Como as perdas de parcela se relacionam</h3>
<p>IS + IS perdida (orçamento) + IS perdida (classificação) ≈ 100%. As impressões perdidas por orçamento são geralmente em horários/leilões que o sistema \"deixa de lado\" quando a verba acaba; recuperá-las aumenta volume. As perdidas por classificação estão em leilões onde seu Ad Rank não foi suficiente; recuperá-las exige subir o valor do Ad Rank.</p>
<h3>Histórico de alterações e anotações</h3>
<p>O histórico registra cada mudança (quem, quando, o quê) — incluindo recomendações aplicadas automaticamente. Antes de concluir \"o desempenho caiu\", cruze a data da queda com o histórico e com o status das conversões.</p>
<h3>Ferramentas avançadas</h3>
<p>Google Ads Editor (edições em massa offline), regras automatizadas, scripts (JavaScript para automação e alertas) e a API do Google Ads (Módulo 5) escalam a rotina para muitas contas.</p>`,
 tool: "parcela",
 diagrama: {tipo:"arvore", titulo:"Diagnóstico de volume na Pesquisa", niveis:[
  [["Quer mais conversões?","CPA dentro da meta?"]],
  [["Perda por orçamento alta","aumentar verba (degraus) · checar custo marginal"],["Perda por classificação alta","qualidade · recursos · página · meta de lance"],["IS já alta (>85%)","novos termos · novas regiões · outros canais"]]
 ]},
 demo: {
  google:true,
  intro: "Rotina semanal com parcela de impressões, leilão e criação de experimento.",
  ambiente: "Google Ads · Campanhas e relatórios (simulado)",
  passos: [
   {tela:"Campanhas · Colunas de competitividade", campos:[["ASSISTEC_PESQUISA_NOTEBOOK","IS 48% · Perdida (orçamento) 30% · Perdida (classificação) 22%",true],["CPA","R$ 38 (meta R$ 55)"],["Status","Limitada pelo orçamento"]], narracao:"CPA bem abaixo da meta e 30% de perda por orçamento: há espaço claro para crescer com mais verba."},
   {tela:"Insights do leilão", campos:[["concorrenteA.com.br","IS 62% · taxa de posição acima 55%"],["concorrenteB.com.br","IS 35% · sobreposição 40%"],["Você","IS 48%"]], narracao:"O concorrente A aparece mais e acima. Monitoramos tendência mês a mês."},
   {tela:"Recomendações", campos:[["Aumentar orçamento","Aceitar (perda por orçamento, CPA ok)",true],["Usar correspondência ampla em todas","Testar via experimento, não aplicar"],["Aplicação automática","Desativada"]], narracao:"Cada recomendação avaliada contra a estratégia. Aplicação automática desligada."},
   {tela:"Experimentos · Novo experimento personalizado", campos:[["Base","ASSISTEC_PESQUISA_NOTEBOOK"],["Mudança","Palavras-chave em ampla + Max. conversões com CPA R$ 50",true],["Divisão","50% / 50% (baseado em pesquisas)"],["Duração","6 semanas"],["Métrica","Conversões primárias e CPA"]], narracao:"A ampla será testada de forma controlada, não aplicada às cegas."},
   {tela:"Relatório semanal", campos:[["Resultado","34 leads · 12 qualificados (CRM) · CPA qualificado R$ 107"],["Diagnóstico","Perda por orçamento 30% → +20% verba aplicada"],["Ações","8 negativas, 2 palavras exatas novas, experimento ampla iniciado"]], narracao:"Relatório começa pelo resultado de negócio e liga cada ação a um diagnóstico."}
  ],
  videos: [{t:"Central de Ajuda — experimentos personalizados", url:"https://support.google.com/google-ads/answer/6261395", nota:"Documentação oficial"},{t:"Central de Ajuda — parcela de impressões e insights do leilão", url:"https://support.google.com/google-ads", nota:"Pesquise \"parcela de impressões\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Mais verba não resolveu", html:`<p>Uma clínica dobrou o orçamento, mas a IS foi de 35% para 38%. A perda era 58% por classificação. Após páginas específicas, recursos completos e grupos temáticos, a IS foi a 61% com o orçamento original.</p>`},
  {t:"Exemplo 2 — Recomendação automática que custou caro", html:`<p>Com aplicação automática ativa, o Google adicionou 40 palavras-chave amplas sugeridas e removeu palavras \"redundantes\". O CPA subiu 70% em 2 semanas. O histórico de alterações mostrou \"aplicado automaticamente\". Desativado, revertido, registrado.</p>`},
  {t:"Exemplo 3 — Excluindo parceiros de pesquisa", html:`<p>Segmentando por rede, a Rede de parceiros de pesquisa tinha CPA de R$ 140 contra R$ 42 na Pesquisa Google, com leads de baixa qualidade. A rede foi desmarcada nas configurações da campanha.</p>`}
 ],
 guiada: {
  intro: "Pratique com a calculadora e na conta de teste (ou conta real somente leitura).",
  passos: [
   "Use a calculadora para 3 cenários: perda maior por orçamento; perda maior por classificação; IS 90%. Escreva a ação para cada.",
   "Adicione as colunas de competitividade em uma visualização de campanhas e salve.",
   "Abra Insights do leilão (em conta com dados) e anote 2 concorrentes e a tendência.",
   "Revise a página de Recomendações e classifique 5 como aceitar, testar ou ignorar, com justificativa; desative a aplicação automática.",
   "Monte um experimento personalizado (rascunho) com hipótese, divisão, duração e métrica.",
   "Escreva o checklist da sua rotina diária/semanal/mensal."
  ],
  check: [
   "3 cenários calculados com ações",
   "Colunas de competitividade salvas",
   "Insights do leilão analisados",
   "Recomendações classificadas e aplicação automática desativada",
   "Experimento planejado",
   "Checklist de rotina escrito"
  ]
 },
 independente: {
  cenario: "Dados fictícios de 30 dias de uma escola de idiomas (meta: CPA de matrícula R$ 350). Campanha Genérica: gasto R$ 3.000, 60 leads, 9 matrículas (CRM), IS 41%, perdida orçamento 12%, perdida classificação 47%, IQ médio 4, taxa de impressões na parte superior 38%. Campanha Marca: gasto R$ 300, 30 leads, 11 matrículas, IS 92%. Índice de otimização: 64% com recomendações de \"aumentar orçamento\" e \"adotar ampla\".",
  tarefa: "Faça o diagnóstico completo (CPA de matrícula por campanha, perdas, qualidade), avalie as recomendações do Google, proponha 5 ações priorizadas (com hipótese e métrica) e um experimento, e escreva o relatório mensal para o cliente.",
  criterios: [
   "Calcula CPA de matrícula: Genérica ~R$ 333; Marca ~R$ 27",
   "Identifica que a perda é principalmente por classificação, logo orçamento não é a alavanca",
   "Rejeita ou condiciona \"aumentar orçamento\" e propõe testar ampla via experimento",
   "Ações priorizadas ligadas a qualidade (IQ 4), recursos, página e termos",
   "Relatório com resultado de negócio primeiro e próximos passos claros"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para analisar os dados da prática independente e compare.",
  prompt: "Analise estes dados de Google Ads (cole os dados fictícios da prática independente). Calcule o CPA de matrícula por campanha, interprete a parcela de impressões e as perdas, avalie as recomendações do Google e proponha 5 ações priorizadas com hipótese e métrica de sucesso. Diga o que os dados não permitem concluir.",
  validar: [
   "A IA entendeu que perda por classificação não se resolve com orçamento?",
   "Ela tratou o índice de otimização como métrica de desempenho? (Não é.)",
   "As ações são específicas (o quê, onde, como medir) ou genéricas (\"otimizar anúncios\")?"
  ],
  armadilha: "IAs tendem a recomendar \"aceitar as recomendações para subir o índice de otimização\", confundindo adesão com desempenho."
 },
 agencia: {
  intro: "Execute a rotina semanal em 1 cliente (com autorização, sem aplicar mudanças sem aprovação).",
  tarefas: [
   "Preencha o checklist semanal com os achados.",
   "Calcule para cada campanha de Pesquisa a ação sugerida pela relação perdas × CPA.",
   "Verifique se a aplicação automática de recomendações está ativa."
  ],
  entregavel: "checklist preenchido + 3 recomendações com justificativa numérica."
 },
 erros: [
  ["Aumentar orçamento com perda por classificação", "Não recupera impressões. Melhore Ad Rank."],
  ["Perseguir índice de otimização 100%", "Mede adesão a recomendações, não desempenho."],
  ["Aplicação automática de recomendações ativa", "Mudanças sem controle. Desative ou restrinja."],
  ["Testar grandes mudanças sem experimento", "Não dá para isolar o efeito. Use experimentos."],
  ["Ignorar o histórico de alterações no diagnóstico", "Quedas costumam coincidir com mudanças."]
 ],
 glossario: [
  ["Parcela de impressões (IS)","Impressões recebidas ÷ impressões elegíveis."],
  ["IS perdida (orçamento)","Impressões perdidas por falta de orçamento."],
  ["IS perdida (classificação)","Impressões perdidas por Ad Rank insuficiente."],
  ["Insights do leilão","Relatório de concorrentes no mesmo leilão."],
  ["Índice de otimização","Estimativa de adesão às recomendações do Google (não é desempenho)."],
  ["Experimento personalizado","Teste controlado que divide o tráfego entre campanha base e variação."],
  ["Google Ads Editor","Aplicativo para edições em massa offline."],
  ["Parceiros de pesquisa","Sites de busca parceiros do Google onde anúncios de Pesquisa podem aparecer."]
 ],
 materiais: [["Experimentos personalizados","https://support.google.com/google-ads/answer/6261395","Documentação oficial"], G_DOCS.ajuda, ["Google Ads Editor","https://ads.google.com/intl/pt-BR_br/home/tools/ads-editor/","Ferramenta oficial"], G_DOCS.skillshop],
 quiz: [
  {n:1, q:"O que indica alta IS perdida por orçamento com CPA dentro da meta?", o:["Que a qualidade é baixa","Oportunidade de crescer aumentando a verba","Que os anúncios estão reprovados","Que o lance é alto demais"], c:1, e:"Há demanda não atendida por falta de verba."},
  {n:2, q:"IS perdida por classificação de 50%. Qual ação NÃO resolve diretamente?", o:["Melhorar páginas de destino","Adicionar recursos","Aumentar orçamento","Revisar meta de lance"], c:2, e:"Orçamento não melhora o Ad Rank."},
  {n:1, q:"O índice de otimização mede:", o:["ROAS","Adesão às recomendações do Google","Qualidade dos leads","Parcela de impressões"], c:1, e:"Não é métrica de desempenho."},
  {n:2, q:"Como testar a migração para correspondência ampla com segurança?", o:["Aplicar em todas as campanhas","Experimento personalizado com divisão de tráfego e métrica definida","Aceitar a recomendação","Criar campanha duplicada sem divisão"], c:1, e:"Experimentos isolam o efeito da mudança."},
  {n:3, q:"A Rede de parceiros de pesquisa tem CPA 3× maior e leads ruins. Ação?", o:["Aumentar lances nela","Desmarcar a rede nas configurações da campanha","Criar PMax","Ignorar"], c:1, e:"Decisão estrutural baseada em segmentação."},
  {n:2, q:"O CPA subiu 70% em 2 semanas sem mudanças manuais. Onde olhar primeiro?", o:["Insights do leilão apenas","Histórico de alterações (incluindo recomendações aplicadas automaticamente) e status das conversões","Índice de otimização","Faturamento"], c:1, e:"Mudanças automáticas e conversões quebradas são causas comuns."}
 ]
};

/* ============================ AULA 11 ============================ */
PA.lessons["m2-l11"] = {
 porque: "boa parte dos clientes de agência são negócios locais. Perfil da Empresa, recursos de local e chamada, campanhas para lojas e o domínio das políticas e da segurança da conta evitam reprovações, suspensões e perdas de acesso que param a operação.",
 objetivos: [
  "Vincular o Perfil da Empresa no Google e usar recursos de local e de chamada.",
  "Configurar segmentação geográfica corretamente (presença × interesse, raio, exclusões).",
  "Conhecer as políticas de publicidade do Google mais relevantes, a verificação de anunciante e o processo de recurso.",
  "Proteger contas: acessos, 2FA, faturamento, suspensões e cliques inválidos."
 ],
 fundamentos: `
<h3>Negócios locais no Google</h3>
<ul>
<li><b>Perfil da Empresa no Google</b> (antigo Google Meu Negócio): ficha que aparece no Maps e na busca local. Vinculado ao Google Ads, habilita o recurso de <b>local</b> (endereço, distância, rotas) e veiculação no Maps (via PMax ou campanhas com recurso de local).</li>
<li><b>Recurso de chamada</b>: botão de ligar no anúncio. Configure horários de atendimento e conte chamadas ≥ X segundos como conversão.</li>
<li><b>Conversões de chamada do site</b>: número de encaminhamento do Google exibido no site para atribuir ligações a cliques.</li>
<li><b>Avaliações</b>: influenciam a escolha do usuário; avaliações no Perfil da Empresa aparecem no Maps.</li>
</ul>

<h3>Segmentação geográfica</h3>
<table><tr><th>Opção</th><th>Significado</th><th>Recomendação</th></tr>
<tr><td><b>Presença</b></td><td>Pessoas que estão ou estiveram regularmente no local</td><td>Padrão para negócios locais</td></tr>
<tr><td>Presença ou interesse</td><td>Inclui quem pesquisa sobre o local estando em outro lugar</td><td>Turismo, imóveis para quem vai se mudar</td></tr>
<tr><td>Raio</td><td>Distância ao redor de um endereço</td><td>Útil para serviços com área de atendimento</td></tr>
<tr><td>Exclusões</td><td>Locais onde não exibir</td><td>Regiões não atendidas</td></tr></table>
<p>Verifique o <b>relatório de locais</b> (\"onde o usuário estava\"): é comum descobrir cliques de outros estados quando a opção \"presença ou interesse\" está ativa.</p>

<h3>Políticas de publicidade do Google</h3>
<p>Organizadas em quatro grandes áreas:</p>
<ul>
<li><b>Conteúdo proibido</b>: produtos falsificados, produtos perigosos, comportamento desonesto.</li>
<li><b>Práticas proibidas</b>: abuso da rede, deturpação (promessas enganosas, ocultar informações), coleta de dados irresponsável.</li>
<li><b>Conteúdo restrito</b>: saúde e medicamentos, serviços financeiros, jogos de azar, conteúdo adulto, marcas registradas, conteúdo político — com regras ou certificações por país.</li>
<li><b>Editorial e técnico</b>: estilo (maiúsculas, pontuação), qualidade do destino (site funcional, sem redirecionamentos enganosos).</li>
</ul>
<p><b>Marcas registradas</b>: o titular pode restringir o uso da marca em textos de anúncios. Usar o nome do concorrente como palavra-chave é permitido em geral, mas no texto pode ser reprovado — e há riscos jurídicos/éticos no Brasil; avalie com o cliente.</p>

<h3>Verificação de anunciante e transparência</h3>
<p>O Google pode exigir que o anunciante verifique identidade e organização (documentos). Anúncios aparecem na Central de Transparência de Anúncios com o nome verificado. Prazos não cumpridos levam à pausa da conta. Mantenha os dados de faturamento e verificação do <b>cliente</b> (não da agência).</p>

<h3>Suspensões e recursos</h3>
<ul>
<li>Motivos comuns: \"práticas comerciais inaceitáveis\", \"evasão do sistema\", pagamento suspeito, violações repetidas.</li>
<li>Caminho: ler a notificação, corrigir a causa (site, anúncios, dados), e enviar recurso pela própria conta. Evite criar novas contas para contornar: \"evasão do sistema\" é uma das violações mais graves.</li>
<li>Sistema de avisos (strikes) para violações repetidas de certas políticas.</li>
</ul>

<h3>Segurança e cliques inválidos</h3>
<ul>
<li>2FA para todos; acessos revisados mensalmente; e-mails corporativos.</li>
<li>Faturamento com alertas; no Brasil, pré-pago (boleto/Pix) reduz o risco de gasto inesperado.</li>
<li><b>Cliques inválidos</b> (robôs, cliques repetidos) são filtrados automaticamente e creditados; a coluna \"Cliques inválidos\" mostra o volume. Para suspeitas maiores, investigue logs do site e use exclusões de IP (limitadas).</li>
<li>Phishing de \"suporte do Google Ads\" é comum: o Google não pede senha por telefone/WhatsApp.</li>
</ul>`,
 funcionamento: `
<h3>Como o Google localiza o usuário</h3>
<p>Combina sinais: localização do dispositivo (quando autorizada), endereço IP, histórico de localização, termos da pesquisa (\"em serra\") e configurações. Por isso há imprecisão, e por isso a opção \"presença\" é mais conservadora.</p>
<h3>Análise de anúncios e sites</h3>
<p>Anúncios e destinos são analisados automaticamente (e às vezes manualmente) antes e durante a veiculação. Mudanças no site após a aprovação também podem gerar reprovação posterior. Status: Qualificado, Qualificado (limitado), Reprovado, Em análise.</p>
<h3>Recurso de uma reprovação</h3>
<p>Na coluna Status do anúncio, \"Ver detalhes\" → \"Contestar decisão\" (se considerar erro) ou corrigir e salvar (gera nova análise). Recursos por política têm limite e devem ser objetivos.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Configuração local segura", nos:[["Perfil da Empresa","verificado, avaliações"],["Vinculação","recurso de local"],["Segmentação","presença + raio + exclusões"],["Chamadas","horário + conversão ≥ 60 s"],["Políticas","texto, destino, marcas"],["Segurança","2FA, acessos, faturamento"]]},
 demo: {
  google:true,
  intro: "Vinculação do Perfil da Empresa, segmentação por presença e tratamento de uma reprovação.",
  ambiente: "Google Ads (simulado)",
  passos: [
   {tela:"Recursos · Local", campos:[["Perfil da Empresa","Assistec Notebooks — Serra/ES (verificado)",true],["Status","Vinculado"]], narracao:"O perfil precisa estar verificado e no controle do cliente; a agência recebe acesso de gerente."},
   {tela:"Configurações da campanha · Locais", campos:[["Segmentar","Serra, ES (raio 25 km)"],["Opção de segmentação","Presença: pessoas que estão ou costumam estar nos locais segmentados",true],["Excluir","Nenhuma"]], narracao:"Presença evita cliques de quem apenas pesquisa sobre a região estando longe."},
   {tela:"Relatório · Locais (onde o usuário estava)", campos:[["Serra","82% dos cliques"],["Vitória","11%"],["São Paulo","4% (antes da correção)",true]], narracao:"Antes da correção, 4% dos cliques vinham de outro estado."},
   {tela:"Anúncio reprovado · Detalhes", campos:[["Política","Marcas registradas no texto do anúncio"],["Texto","\"Assistência autorizada Dell\"",true],["Ação","Remover a menção (a loja não é autorizada) ou comprovar autorização"]], narracao:"A loja não é autorizada da marca: além de reprovação, seria deturpação. Corrigimos o texto."},
   {tela:"Admin · Acesso e segurança", campos:[["Verificação em duas etapas","Exigida para todos ✓"],["Usuários","dono@ (Admin), agência via MCC (Padrão), contador (Faturamento)"],["Verificação de anunciante","Concluída — dados do cliente",true]], narracao:"Checklist de segurança mensal: acessos, 2FA, verificação e faturamento."}
  ],
  videos: [{t:"Políticas de publicidade do Google (Central de Ajuda)", url:"https://support.google.com/adspolicy", nota:"Política oficial"},{t:"Perfil da Empresa no Google", url:"https://business.google.com", nota:"Ferramenta oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Presença ou interesse", html:`<p>Uma clínica da Serra/ES tinha 9% do gasto em cliques de pessoas fora do estado (pesquisando \"implante serra\" a partir de outras cidades com mesmo nome de bairro). Trocar para \"Presença\" eliminou o desperdício.</p>`},
  {t:"Exemplo 2 — Evasão do sistema", html:`<p>Após uma suspensão por site com informações enganosas, o cliente pediu uma conta nova \"limpa\". A nova conta foi suspensa em 2 dias por evasão do sistema, junto com outras contas ligadas ao mesmo pagamento. O caminho correto teria sido corrigir o site e recorrer.</p>`},
  {t:"Exemplo 3 — Checklist mensal de segurança", html:`<ul><li>Usuários e níveis de acesso revisados (remover quem saiu)</li><li>2FA exigido</li><li>MCC vinculada e cliente administrador</li><li>Faturamento e dados fiscais do cliente corretos</li><li>Verificação de anunciante ok</li><li>Políticas: anúncios reprovados/limitados revisados</li><li>Cliques inválidos dentro do normal</li><li>Aplicação automática de recomendações desativada</li></ul>`}
 ],
 guiada: {
  intro: "Configuração local e prevenção de problemas na conta de teste.",
  passos: [
   "Analise o Perfil da Empresa de um negócio local real (público) e liste 5 melhorias (fotos, categorias, horários, avaliações, serviços).",
   "Na conta de teste, configure uma campanha com raio, opção \"Presença\" e uma exclusão.",
   "Configure recurso de chamada com programação e uma ação de conversão de chamada com duração mínima.",
   "Leia as políticas de Marcas registradas, Saúde e Deturpação e escreva 3 regras práticas de cada.",
   "Monte o checklist mensal de segurança da conta para a agência.",
   "Simule a resposta a uma reprovação: escreva a correção e o texto do recurso."
  ],
  check: [
   "Análise do Perfil da Empresa com 5 melhorias",
   "Segmentação por presença com raio e exclusão",
   "Recurso e conversão de chamada configurados",
   "Regras práticas das 3 políticas escritas",
   "Checklist de segurança montado",
   "Correção e recurso de reprovação escritos"
  ]
 },
 independente: {
  cenario: "Uma rede fictícia de 3 óticas (Serra, Vitória e Vila Velha) quer anunciar no Google. Cada loja tem Perfil da Empresa, mas dois foram criados por um ex-funcionário e não estão no controle da empresa. Querem usar \"Ray-Ban\" no texto dos anúncios, ofertas de \"exame de vista grátis\" e veicular para quem está em todo o ES. A conta Google Ads anterior foi suspensa por \"práticas comerciais inaceitáveis\" e o dono quer criar outra.",
  tarefa: "Escreva o plano: recuperação/organização dos Perfis da Empresa, estrutura de campanhas por loja (local, raio, presença), recursos de local e chamada, análise de políticas (marca registrada, saúde, oferta gratuita), tratamento da conta suspensa (sem evasão) e checklist de segurança.",
  criterios: [
   "Recupera a propriedade dos Perfis pelo processo oficial",
   "Estrutura por loja com segmentação por presença e raio coerentes",
   "Avalia uso de marca registrada e oferta de exame com políticas e regras do setor",
   "Recusa criar nova conta para contornar a suspensão e descreve o recurso correto",
   "Checklist de segurança e governança completo"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA como revisora de políticas e verifique na Central de Políticas.",
  prompt: "Revise estes anúncios do Google Ads quanto a políticas de publicidade no Brasil e diga o risco e a correção: (1) \"Ótica Autorizada Ray-Ban — Exame de Vista Grátis\" (2) \"Emagreça 10 kg em 30 dias com nosso chá\" (3) \"Empréstimo aprovado na hora, sem consulta ao SPC\" (4) \"Melhor clínica de Vitória — 100% de sucesso\". Indique a política provável e o que o anunciante precisaria comprovar.",
  validar: [
   "Confira cada política citada na Central de Políticas do Google.",
   "A IA mencionou que serviços financeiros podem exigir verificação/regras específicas por país?",
   "As correções ainda contêm promessas absolutas (\"100%\", \"garantido\")?"
  ],
  armadilha: "IAs às vezes afirmam que uma prática é proibida ou permitida \"no Brasil\" sem base atualizada. Sempre confirme na política oficial."
 },
 agencia: {
  intro: "Revise segurança e local de 1 cliente (somente leitura).",
  tarefas: [
   "Aplique o checklist mensal de segurança.",
   "Verifique a opção de segmentação geográfica e o relatório de locais.",
   "Verifique se o Perfil da Empresa está vinculado e no controle do cliente."
  ],
  entregavel: "relatório de segurança, local e políticas com correções."
 },
 erros: [
  ["\"Presença ou interesse\" para negócio local", "Cliques de quem está longe. Use Presença."],
  ["Criar conta nova após suspensão", "Evasão do sistema: suspensão em cadeia. Corrija e recorra."],
  ["Perfil da Empresa no e-mail de ex-funcionário", "Perda de controle. Recupere pelo processo oficial e use e-mail corporativo."],
  ["Usar marca de terceiros no texto sem autorização", "Reprovação e risco jurídico."],
  ["Acreditar em \"suporte\" que pede senha", "Phishing. O Google não pede senha por telefone/mensagem."]
 ],
 glossario: [
  ["Perfil da Empresa no Google","Ficha do negócio na Busca e no Maps."],
  ["Recurso de local","Exibe endereço e distância no anúncio a partir do Perfil da Empresa."],
  ["Segmentação por presença","Alcança pessoas que estão ou costumam estar no local."],
  ["Verificação de anunciante","Processo de confirmação de identidade e organização do anunciante."],
  ["Evasão do sistema","Violação grave: tentar contornar políticas ou suspensões (ex.: novas contas)."],
  ["Cliques inválidos","Cliques considerados não legítimos, filtrados e não cobrados/creditados."],
  ["Central de Transparência de Anúncios","Ferramenta pública que mostra anúncios de anunciantes verificados."]
 ],
 materiais: [G_DOCS.politicas, G_DOCS.perfil, G_DOCS.transparencia, G_DOCS.ajuda],
 quiz: [
  {n:1, q:"Qual opção de segmentação geográfica é mais adequada para um negócio local?", o:["Presença ou interesse","Presença","Interesse","Todos os países"], c:1, e:"Presença alcança quem está ou frequenta o local."},
  {n:2, q:"Após uma suspensão, o cliente quer criar uma conta nova. Qual o risco?", o:["Nenhum","Evasão do sistema, com suspensão em cadeia de contas relacionadas","Apenas CPC maior","Perda do Perfil da Empresa"], c:1, e:"Corrija a causa e recorra pela conta original."},
  {n:1, q:"Para que vincular o Perfil da Empresa ao Google Ads?", o:["Para pagar menos","Para habilitar o recurso de local e veiculação no Maps","Para criar anúncios de vídeo","Exigência para Pesquisa"], c:1, e:"Habilita endereço, distância e presença no Maps."},
  {n:2, q:"\"Assistência autorizada Dell\" num anúncio de loja não autorizada:", o:["É permitido","Pode ser reprovado (marca registrada) e é deturpação","Só é proibido no Display","Melhora o Índice de Qualidade"], c:1, e:"Além da marca, a afirmação é falsa."},
  {n:3, q:"O relatório de locais mostra 8% dos cliques de outro estado. Primeira verificação?", o:["Aumentar lances","Opção de segmentação (presença × interesse) e locais configurados","Trocar anúncios","Excluir dispositivos móveis"], c:1, e:"\"Presença ou interesse\" costuma causar isso."},
  {n:1, q:"Cliques inválidos detectados pelo Google são:", o:["Cobrados normalmente","Filtrados e não cobrados ou creditados","Proibidos de aparecer em relatório","Cobrados em dobro"], c:1, e:"O Google filtra e credita cliques considerados inválidos."}
 ]
};
