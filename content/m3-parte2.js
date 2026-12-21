// Módulo 3 — Métricas e Performance · Aulas 6 a 9
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 6 ============================ */
PA.lessons["m3-l6"] = {
 porque: "análises boas com dados ruins produzem decisões ruins com confiança. Padronizar UTMs, levar a origem até o CRM e auditar a qualidade dos dados é o que permite responder \"de onde vieram as vendas\" — e é trabalho que poucos gestores fazem bem.",
 objetivos: [
  "Criar e aplicar um padrão de UTMs da agência (nomenclatura, minúsculas, parâmetros dinâmicos).",
  "Levar a origem (UTMs e click IDs) do clique até o CRM e o relatório de vendas.",
  "Auditar dados: duplicados, ausentes, \"(not set)\", tráfego interno, bots e inconsistências entre fontes.",
  "Entender o impacto do consentimento (LGPD) e da modelagem nos números."
 ],
 fundamentos: `
<h3>UTMs: os cinco parâmetros</h3>
<table><tr><th>Parâmetro</th><th>Pergunta</th><th>Padrão sugerido</th></tr>
<tr><td><code>utm_source</code></td><td>De onde veio? (site/plataforma)</td><td>facebook, instagram, google, youtube, newsletter, whatsapp</td></tr>
<tr><td><code>utm_medium</code></td><td>Que tipo de mídia?</td><td>paid_social, cpc, email, social, referral, display</td></tr>
<tr><td><code>utm_campaign</code></td><td>Qual campanha?</td><td>nome padronizado (cliente_objetivo_tema_aaaamm)</td></tr>
<tr><td><code>utm_content</code></td><td>Qual anúncio/criativo?</td><td>{{ad.name}} (Meta) / nome do anúncio</td></tr>
<tr><td><code>utm_term</code></td><td>Qual palavra-chave/público?</td><td>{keyword} (Google) / {{adset.name}} (Meta)</td></tr></table>
<p>Regras: <b>tudo minúsculo</b>, sem espaços (use hífen ou sublinhado), sem acentos, um único documento de padrão para a agência, e conferência antes de publicar. O GA4 trata <code>Facebook</code>, <code>facebook</code> e <code>fb</code> como fontes diferentes.</p>

<h3>Do clique ao CRM</h3>
<ol>
<li><b>Capturar</b> na landing page: ler UTMs, <code>gclid</code>, <code>fbclid</code> (e <code>_fbp</code>/<code>_fbc</code>) da URL/cookies.</li>
<li><b>Persistir</b>: guardar em cookie primário (respeitando consentimento) para o caso de o formulário ser preenchido em outra página/visita.</li>
<li><b>Enviar</b> junto com o formulário em campos ocultos.</li>
<li><b>Armazenar</b> no CRM em propriedades próprias (primeira origem e última origem).</li>
<li><b>Usar</b>: relatórios por origem, conversões offline (M1-L8, M2-L8).</li>
</ol>
<p>Formulários instantâneos e WhatsApp exigem caminhos próprios: IDs de campanha/anúncio vindos da integração (Lead Ads) ou mensagens pré-preenchidas e links rastreáveis para o WhatsApp.</p>

<h3>Primeira x última origem</h3>
<p>Guarde as duas. <b>Primeira origem</b> mostra quem trouxe a pessoa pela primeira vez (geração de demanda); <b>última origem</b>, quem estava no momento da conversão. Muitos CRMs (ex.: HubSpot) registram ambas automaticamente quando o código de acompanhamento está instalado.</p>

<h3>Auditoria de qualidade de dados</h3>
<table><tr><th>Problema</th><th>Sintoma</th><th>Correção</th></tr>
<tr><td>UTMs despadronizadas</td><td>Fontes fragmentadas, \"Unassigned\"</td><td>Padrão + validador + revisão antes de publicar</td></tr>
<tr><td>Duplicados</td><td>Mesmo lead várias vezes</td><td>Chave de deduplicação (telefone normalizado/e-mail), idempotência</td></tr>
<tr><td>Ausentes</td><td>Leads sem origem</td><td>Campos ocultos, persistência, integrações</td></tr>
<tr><td>Tráfego interno</td><td>Conversões de testes da equipe</td><td>Filtro de IP no GA4, marcação de leads de teste</td></tr>
<tr><td>Bots/spam</td><td>Picos de leads falsos</td><td>reCAPTCHA/Turnstile, validação de telefone, honeypot</td></tr>
<tr><td>Definições inconsistentes</td><td>\"Lead\" diferente em cada sistema</td><td>Dicionário de dados</td></tr>
<tr><td>Fuso e datas</td><td>Diferenças em fechamentos diários</td><td>Fuso único (America/Sao_Paulo) em todas as fontes</td></tr></table>

<h3>Dicionário de dados</h3>
<p>Documento com cada métrica/campo: nome, definição, fórmula, fonte, responsável, atualização. Ex.: \"Lead qualificado — lead com interesse confirmado, na região e prazo ≤ 3 meses; fonte: CRM (propriedade etapa = Qualificado); responsável: SDR\". Evita metade das discussões em reunião.</p>

<h3>Consentimento e LGPD</h3>
<ul>
<li>Pessoas que recusam cookies analíticos/de marketing não são medidas (ou são medidas sem identificadores). Números das ferramentas passam a ser parciais ou modelados.</li>
<li>Modo de consentimento (Google) e comandos de consentimento (Meta) ajustam a coleta. Parte das conversões pode ser <b>modelada</b> estatisticamente.</li>
<li>Guarde no CRM apenas o necessário, com base legal, e defina retenção.</li>
<li>Em relatórios, explique ao cliente que dados de ferramentas são aproximações; o CRM/financeiro é a fonte da verdade.</li>
</ul>`,
 funcionamento: `
<h3>Como o GA4 decide o canal</h3>
<p>O GA4 lê os parâmetros de origem da sessão e aplica regras do agrupamento de canais padrão. Ex.: medium = <code>cpc</code>/<code>ppc</code>/<code>paid</code> com source de buscador → Paid Search; medium contendo <code>paid</code> e source de rede social → Paid Social; medium = <code>email</code> → Email. Valores fora das regras caem em \"Unassigned\". Por isso o padrão de medium importa tanto quanto o de source. Consulte as regras atuais na Central de Ajuda.</p>
<h3>Por que leads ficam sem origem</h3>
<ul><li>A pessoa chegou com UTM, navegou e o formulário estava em outra página: sem persistência, perde-se.</li><li>Redirecionamentos que removem parâmetros (ex.: http → https, encurtadores).</li><li>WhatsApp: a conversa não carrega a URL; é preciso mensagem pré-preenchida com código ou integração.</li><li>Recusa de consentimento.</li></ul>
<h3>Deduplicação</h3>
<p>Normalize o telefone (só dígitos, com 55) e o e-mail (minúsculas, sem espaços) antes de comparar. Defina a regra de atualização: se o lead já existe, atualizar última origem e registrar nova conversão, sem criar contato duplicado. Você vai implementar isso no Módulo 5.</p>`,
 tool: "utm",
 diagrama: {tipo:"fluxo", titulo:"Origem do clique ao relatório", nos:[["Anúncio","UTM + gclid/fbclid"],["Landing page","captura + persiste (consentimento)"],["Formulário","campos ocultos"],["CRM","primeira e última origem"],["Relatório","vendas por origem"],["Plataformas","conversões offline"]]},
 demo: {
  intro: "Auditoria de UTMs e de origem de leads no CRM.",
  ambiente: "GA4 + CRM (simulado)",
  passos: [
   {tela:"GA4 · Aquisição de tráfego · Origem/mídia da sessão", campos:[["facebook / paid_social","1.240 sessões"],["Facebook / Social Pago","410 sessões",true],["fb / cpc","220 sessões"],["(not set)","380 sessões"]], narracao:"A mesma origem aparece em 3 formatos. 630 sessões de Meta estão fora do canal correto."},
   {tela:"Documento · Padrão de UTMs da agência", campos:[["source","facebook | instagram | google | youtube | newsletter"],["medium","paid_social | cpc | email | social",true],["campaign","cliente_objetivo_tema_aaaamm"],["content/term","dinâmicos por plataforma"]], narracao:"Padrão único, publicado e usado por toda a equipe."},
   {tela:"CRM · Leads do mês por origem", campos:[["Com origem (UTM/ID)","61%"],["Sem origem","39%",true],["Principais causas","formulário em página diferente da landing; WhatsApp"]], narracao:"Quase 40% dos leads sem origem: impossível medir custo por venda por canal."},
   {tela:"Plano de correção", campos:[["Script de persistência de UTMs (com consentimento)","Landing pages"],["Campos ocultos","Todos os formulários"],["Link de WhatsApp com mensagem rastreável","Botões do site e anúncios"],["Meta","Em 30 dias: ≥ 90% dos leads com origem"]], narracao:"Correções concretas e meta de qualidade de dados."}
  ],
  videos: [{t:"Construtor de URL de campanha (GA4)", url:"https://ga-dev-tools.google/campaign-url-builder/", nota:"Ferramenta"},{t:"GA4 — agrupamentos de canais padrão (Central de Ajuda)", url:"https://support.google.com/analytics", nota:"Pesquise \"agrupamentos de canais padrão\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — O e-mail que virou \"Direct\"", html:`<p>Newsletters sem UTM apareciam como tráfego direto (clientes de e-mail não enviam referenciador). Com <code>utm_source=newsletter&amp;utm_medium=email</code>, descobriu-se que o e-mail gerava 18% das vendas — e ganhou investimento.</p>`},
  {t:"Exemplo 2 — Leads duplicados", html:`<p>Um lead que preencheu 3 formulários virava 3 contatos no CRM, com 3 vendedores ligando. Normalizar telefone (+55) e e-mail e usar \"atualizar se existir\" reduziu a base em 14% e eliminou o atrito com o cliente final.</p>`},
  {t:"Exemplo 3 — Dicionário de dados (trecho)", html:`<table><tr><th>Campo</th><th>Definição</th><th>Fonte</th><th>Responsável</th></tr><tr><td>Lead</td><td>Formulário com telefone válido, sem duplicata em 30 dias</td><td>CRM</td><td>Automação</td></tr><tr><td>Custo por lead qualificado</td><td>Gasto de mídia ÷ leads em etapa Qualificado (coorte do mês)</td><td>Ads + CRM</td><td>Agência</td></tr><tr><td>Origem</td><td>utm_source/utm_medium da primeira sessão</td><td>CRM</td><td>Agência</td></tr></table>`}
 ],
 guiada: {
  intro: "Use a calculadora e sua página de laboratório.",
  passos: [
   "Escreva o padrão de UTMs da sua agência (documento de 1 página).",
   "Gere 6 URLs com a calculadora: Meta (feed e stories), Google Pesquisa, YouTube, newsletter e bio do Instagram.",
   "Na página de laboratório, implemente um script que lê UTMs e preenche campos ocultos de um formulário (pode usar o gerado na aula M2-L8).",
   "Teste acessando com cada URL e confira os campos ocultos.",
   "Monte um dicionário de dados com 8 campos/métricas.",
   "Liste 5 verificações mensais de qualidade de dados."
  ],
  check: [
   "Padrão de UTMs escrito",
   "6 URLs geradas",
   "Script de captura implementado",
   "Testes com as URLs feitos",
   "Dicionário de dados com 8 itens",
   "Checklist mensal de qualidade de dados"
  ]
 },
 independente: {
  cenario: "Uma agência fictícia atende 12 clientes. Cada gestor cria UTMs do seu jeito. Um cliente (loja de roupas) tem Shopify, Meta Ads, Google Ads, e-mail (Klaviyo), influenciadoras com cupom e vendas pelo WhatsApp (30% do faturamento). O dono quer saber \"quanto cada canal vende\" e hoje 45% das vendas estão como \"Direct\" ou \"(not set)\".",
  tarefa: "Crie o padrão de UTMs da agência (com exemplos para cada canal, incluindo influenciadoras), o plano para levar a origem até as vendas (site e WhatsApp), o dicionário de dados mínimo, as regras de deduplicação e as verificações de qualidade, considerando consentimento e LGPD. Explique ao dono o que será possível medir e o que continuará como estimativa.",
  criterios: [
   "Padrão completo e consistente (minúsculas, mediums reconhecidos pelo GA4)",
   "Solução para influenciadoras (UTM + cupom) e WhatsApp (mensagem rastreável/integração)",
   "Fluxo de captura, persistência e envio ao CRM/loja",
   "Dicionário de dados e regras de deduplicação",
   "Transparência sobre limites (consentimento, modelagem)"
  ],
  min: 600
 },
 ia: {
  intro: "Peça à IA para auditar uma lista de UTMs e propor normalização.",
  prompt: "Tenho estas combinações de origem/mídia no GA4: \"facebook / paid_social\", \"Facebook / Social Pago\", \"fb / cpc\", \"ig / stories\", \"instagram / bio\", \"Newsletter / Email\", \"google / cpc\", \"WhatsApp / (none)\". Proponha um padrão único de utm_source e utm_medium compatível com o agrupamento de canais padrão do GA4, mostre o mapeamento de cada combinação antiga e explique em qual canal cada uma vai cair.",
  validar: [
   "Confira na Central de Ajuda do GA4 se os mediums sugeridos caem nos canais indicados.",
   "A IA manteve tudo em minúsculas?",
   "Ela diferenciou Instagram orgânico (bio) de pago?"
  ],
  armadilha: "IAs inventam regras de agrupamento de canais. Verifique na documentação atual."
 },
 agencia: {
  intro: "Audite a origem dos dados de 1 cliente (somente leitura).",
  tarefas: [
   "Liste as combinações origem/mídia do GA4 dos últimos 30 dias.",
   "Verifique no CRM o % de leads com origem preenchida.",
   "Identifique as 3 maiores causas de dados faltando."
  ],
  entregavel: "relatório de qualidade de dados com plano de correção."
 },
 erros: [
  ["Maiúsculas e variações de nome", "Fragmentam fontes. Padronize em minúsculas."],
  ["Sem persistência de UTMs", "Leads perdem a origem ao navegar. Persista em cookie com consentimento."],
  ["Ignorar WhatsApp e loja física", "Grande parte das vendas fica sem origem. Crie caminhos rastreáveis."],
  ["Sem dicionário de dados", "Cada área mede diferente. Documente definições."],
  ["Tratar dados das ferramentas como exatos", "Consentimento e modelagem tornam os números aproximados."]
 ],
 glossario: [
  ["UTM","Parâmetros de URL (source, medium, campaign, content, term) que identificam a origem de uma visita."],
  ["Campo oculto","Campo de formulário invisível que envia dados técnicos (UTMs, click IDs)."],
  ["Primeira origem","Fonte da primeira visita/contato da pessoa."],
  ["Última origem","Fonte da visita em que a conversão aconteceu."],
  ["Dicionário de dados","Documento com definições, fórmulas e fontes de cada métrica/campo."],
  ["Deduplicação","Regras para evitar registros duplicados do mesmo lead."],
  ["(not set)","Valor que o GA4 mostra quando um dado não está disponível."],
  ["Conversão modelada","Conversão estimada estatisticamente quando não há observação direta."]
 ],
 materiais: [M3_DOCS.urlbuilder, M3_DOCS.ga4, M3_DOCS.lgpd],
 quiz: [
  {n:1, q:"Qual utm_medium é mais adequado para anúncios pagos na Meta?", o:["Social Pago","paid_social","Facebook","ads"], c:1, e:"Minúsculo, sem espaço e reconhecido como pago social."},
  {n:2, q:"Por que 40% dos leads de um cliente estão sem origem no CRM? Causa provável:", o:["O CRM não aceita UTMs","Falta de captura/persistência das UTMs no formulário ou conversões via WhatsApp","O Google bloqueia UTMs","UTMs expiram em 1 hora"], c:1, e:"Sem campos ocultos e persistência, a origem se perde."},
  {n:1, q:"Para que serve um dicionário de dados?", o:["Traduzir relatórios","Definir de forma única o que significa cada métrica e de onde vem","Armazenar senhas","Criar UTMs"], c:1, e:"Alinha todas as áreas."},
  {n:2, q:"Newsletters sem UTM costumam aparecer como:", o:["Paid Search","Direct","Referral do Gmail sempre","Organic Social"], c:1, e:"Clientes de e-mail muitas vezes não enviam referenciador."},
  {n:3, q:"30% das vendas acontecem pelo WhatsApp sem origem. Melhor caminho?", o:["Ignorar","Links de WhatsApp com mensagem pré-preenchida rastreável e/ou integração com CRM registrando a origem","Pedir ao cliente que adivinhe","Desativar WhatsApp"], c:1, e:"É preciso criar rastreabilidade no canal."},
  {n:1, q:"Hash ou consentimento à parte, os números do GA4 são:", o:["Exatos","Aproximações afetadas por consentimento, bloqueadores e modelagem","Sempre maiores que o real","Iguais ao CRM"], c:1, e:"A fonte da verdade de vendas é o CRM/financeiro."}
 ]
};

/* ============================ AULA 7 ============================ */
PA.lessons["m3-l7"] = {
 porque: "toda análise passa por uma planilha. Quem domina tabelas bem estruturadas, SOMASES, PROCX, tabelas dinâmicas e QUERY faz em 10 minutos o relatório que outros fazem em 2 horas — e sem erros de copiar e colar.",
 objetivos: [
  "Estruturar dados em formato tabular (uma linha por registro, uma coluna por variável).",
  "Usar SOMASES, CONT.SES, MÉDIASES, PROCX, SEERRO, SE, TEXTO e funções de data.",
  "Criar tabelas dinâmicas e gráficos adequados para cada pergunta.",
  "Usar recursos do Google Planilhas: QUERY, IMPORTRANGE, ARRAYFORMULA, validação de dados e formatação condicional."
 ],
 fundamentos: `
<h3>Dados \"arrumados\" (tidy)</h3>
<p>A regra de ouro: <b>uma linha por registro</b> (ex.: um dia × uma campanha), <b>uma coluna por variável</b> (data, campanha, gasto, impressões...), <b>sem células mescladas</b>, sem totais no meio, sem cores como informação. Relatórios bonitos ficam em outra aba, calculados a partir da base.</p>
<pre>| data       | plataforma | campanha                   | gasto  | impressoes | cliques | leads |
| 2026-12-01 | meta       | sorriso_leads_tofu_202612  | 152,30 | 6120       | 91      | 7     |
| 2026-12-01 | google     | sorriso_pesquisa_implante  | 98,10  | 820        | 64      | 5     |</pre>

<h3>Funções essenciais (nomes em português)</h3>
<table><tr><th>Função</th><th>Uso</th><th>Exemplo</th></tr>
<tr><td>SOMASES</td><td>Somar com condições</td><td><code>=SOMASES(D:D;B:B;"meta";A:A;"&gt;="&amp;H1)</code></td></tr>
<tr><td>CONT.SES</td><td>Contar com condições</td><td><code>=CONT.SES(F:F;"qualificado";B:B;"google")</code></td></tr>
<tr><td>MÉDIASES</td><td>Média com condições</td><td><code>=MÉDIASES(G:G;B:B;"meta")</code></td></tr>
<tr><td>PROCX</td><td>Buscar valor em outra tabela</td><td><code>=PROCX(A2;Leads!A:A;Leads!F:F;"não encontrado")</code></td></tr>
<tr><td>SEERRO</td><td>Tratar erros (ex.: divisão por zero)</td><td><code>=SEERRO(D2/G2;0)</code></td></tr>
<tr><td>SE / SES</td><td>Condições</td><td><code>=SE(H2&gt;60;"acima da meta";"ok")</code></td></tr>
<tr><td>TEXTO, DATA, FIMMÊS, DIA.DA.SEMANA, NÚMSEMANA</td><td>Datas e formatação</td><td><code>=TEXTO(A2;"aaaa-mm")</code> para agrupar por mês</td></tr>
<tr><td>ÚNICO, FILTRO, CLASSIFICAR</td><td>Listas dinâmicas</td><td><code>=ÚNICO(C2:C)</code></td></tr></table>
<p>Atenção: no Brasil o separador de argumentos é <code>;</code> e o decimal é vírgula. Métricas derivadas (CPL, CTR) devem ser calculadas como <b>soma ÷ soma</b>, nunca como média de taxas diárias.</p>

<h3>Tabela dinâmica</h3>
<p>Resume a base sem fórmulas: linhas (campanha), colunas (mês), valores (SOMA de gasto, SOMA de leads) e <b>campos calculados</b> (gasto ÷ leads = CPL). Filtros por plataforma e período. É a forma mais rápida de responder \"qual campanha teve o melhor custo por lead qualificado em novembro?\".</p>

<h3>Google Planilhas: superpoderes</h3>
<ul>
<li><b>QUERY</b>: SQL simplificado sobre a planilha. <code>=QUERY(Base!A:G;"select C, sum(D), sum(G) where B = 'meta' group by C label sum(D) 'Gasto', sum(G) 'Leads'";1)</code> (prepara você para o SQL do Módulo 4).</li>
<li><b>IMPORTRANGE</b>: traz dados de outra planilha (ex.: base do CRM).</li>
<li><b>ARRAYFORMULA</b>: aplica a fórmula a uma coluna inteira.</li>
<li><b>Validação de dados</b>: listas suspensas para evitar erros de digitação (etapas, canais).</li>
<li><b>Formatação condicional</b>: destacar CPL acima da meta.</li>
<li>Conectores e automações (n8n, Make, API) podem alimentar a base diariamente (Módulo 5).</li>
</ul>

<h3>Gráfico certo para a pergunta</h3>
<table><tr><th>Pergunta</th><th>Gráfico</th></tr>
<tr><td>Como evoluiu ao longo do tempo?</td><td>Linha</td></tr>
<tr><td>Qual campanha é maior/menor?</td><td>Barras horizontais ordenadas</td></tr>
<tr><td>Como se divide o total (poucas partes)?</td><td>Barras empilhadas a 100% (evite pizza com muitas fatias)</td></tr>
<tr><td>Relação entre duas métricas?</td><td>Dispersão</td></tr>
<tr><td>Funil?</td><td>Barras decrescentes com taxas entre etapas</td></tr></table>`,
 funcionamento: `
<h3>Por que \"média das taxas\" engana</h3>
<pre>Dia 1: gasto R$ 1.000, 100 leads → CPL R$ 10
Dia 2: gasto R$ 10,   1 lead   → CPL R$ 10
Dia 3: gasto R$ 100,  1 lead   → CPL R$ 100
Média dos CPLs = R$ 40   ✗
Total: R$ 1.110 ÷ 102 = R$ 10,88   ✓</pre>
<p>Sempre agregue os componentes (somas) e depois calcule a razão.</p>
<h3>Chaves e junções</h3>
<p>Para cruzar mídia com CRM, as tabelas precisam de uma <b>chave comum</b> (nome da campanha padronizado, ID da campanha, data). PROCX e QUERY fazem a junção. Nomes despadronizados quebram a junção — por isso nomenclatura e UTMs (aulas M1-L2 e M3-L6) são pré-requisitos de análise.</p>
<h3>Arquitetura de uma planilha de análise</h3>
<ol><li><b>Base</b> (dados brutos, nunca editados à mão).</li><li><b>Parâmetros</b> (metas, datas, margens).</li><li><b>Cálculos</b> (tabelas dinâmicas/QUERY).</li><li><b>Relatório</b> (visual, só referências).</li></ol>`,
 diagrama: {tipo:"fluxo", titulo:"Arquitetura de uma planilha de análise", nos:[["Base","dados brutos, formato tabular"],["Parâmetros","metas, período, margem"],["Cálculos","SOMASES, QUERY, dinâmicas"],["Relatório","gráficos e KPIs"],["Automação","atualização via n8n/API"]]},
 demo: {
  intro: "Construção de uma análise semanal a partir de exports do Meta, Google e CRM.",
  ambiente: "Google Planilhas (simulado)",
  passos: [
   {tela:"Aba Base_Midia", campos:[["Colunas","data · plataforma · campanha · gasto · impressoes · cliques · leads"],["Linhas","1 por dia × campanha (exportadas)"],["Regra","Sem fórmulas, sem cores, sem totais",true]], narracao:"Base limpa e padronizada, com nomes de campanha iguais aos das UTMs."},
   {tela:"Aba Base_CRM (IMPORTRANGE)", campos:[["Fórmula","=IMPORTRANGE(\"url-da-planilha-do-crm\";\"Leads!A:H\")"],["Colunas","data · utm_campaign · etapa · valor"]], narracao:"Dados do CRM trazidos por referência, sem copiar e colar."},
   {tela:"Aba Calculos · QUERY", campos:[["Fórmula","=QUERY(Base_Midia!A:G;\"select C, sum(D), sum(G) where A >= date '2026-12-01' group by C\";1)",true],["Qualificados","=CONT.SES(Base_CRM!C:C;\"qualificado\";Base_CRM!B:B;A2)"],["Custo por qualificado","=SEERRO(B2/D2;\"—\")"]], narracao:"QUERY agrega a mídia; CONT.SES traz os qualificados por campanha; a razão é calculada sobre as somas."},
   {tela:"Aba Relatorio", campos:[["KPIs","Gasto · Leads · Qualificados · Custo por qualificado"],["Gráfico","Linha semanal de custo por qualificado"],["Formatação condicional","Vermelho se > meta (célula de parâmetro)",true]], narracao:"O relatório só referencia cálculos; muda o período na aba de parâmetros e tudo atualiza."}
  ],
  videos: [{t:"Lista de funções do Google Planilhas", url:"https://support.google.com/docs/table/25273", nota:"Documentação oficial"},{t:"Ajuda: função QUERY", url:"https://support.google.com/docs/answer/3093343", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — O erro do copiar e colar", html:`<p>Um relatório mensal era montado colando números em células formatadas. Um mês, a coluna de leads foi colada deslocada uma linha: o CPL de todas as campanhas ficou trocado e o cliente pausou a campanha errada. Com base + QUERY, o erro seria impossível.</p>`},
  {t:"Exemplo 2 — Tabela dinâmica respondendo em segundos", html:`<p>Pergunta do cliente: \"Qual dia da semana traz leads mais baratos?\". Coluna auxiliar <code>=DIA.DA.SEMANA(A2)</code>, tabela dinâmica com linhas = dia, valores = soma gasto e soma leads, campo calculado gasto/leads. Resposta: domingo tem CPL 22% menor, mas a taxa de contato no domingo é a pior — informação que mudou a escala de atendimento, não a mídia.</p>`},
  {t:"Exemplo 3 — QUERY para ranking", html:`<pre>=QUERY(Base_Midia!A:G;
 "select C, sum(D)/sum(G) where B='meta' and G > 0 group by C
  order by sum(D)/sum(G) asc limit 5
  label sum(D)/sum(G) 'CPL'"; 1)</pre><p>Top 5 campanhas com menor CPL na Meta.</p>`}
 ],
 guiada: {
  intro: "Construa a planilha do Demonstração com dados fictícios (gere 60 linhas).",
  passos: [
   "Crie a aba Base_Midia com 60 linhas fictícias (30 dias × 2 campanhas), em formato tabular.",
   "Crie a aba Parametros com data inicial, final e meta de CPL.",
   "Na aba Calculos, use SOMASES e QUERY para gasto, leads e CPL por campanha no período (razão de somas).",
   "Crie uma tabela dinâmica por dia da semana com campo calculado de CPL.",
   "Crie a aba Relatorio com 4 KPIs, 1 gráfico de linha e formatação condicional pela meta.",
   "Adicione validação de dados (lista) na coluna plataforma."
  ],
  check: [
   "Base com 60 linhas em formato tabular",
   "Aba de parâmetros criada",
   "SOMASES e QUERY funcionando com razão de somas",
   "Tabela dinâmica com campo calculado",
   "Relatório com KPIs, gráfico e formatação condicional",
   "Validação de dados aplicada"
  ]
 },
 independente: {
  cenario: "Você recebe 3 arquivos fictícios: export diário do Meta (campaign name, day, amount spent, link clicks, leads), export do Google Ads (Campaign, Day, Cost, Clicks, Conversions) e planilha do CRM (data, nome, telefone, utm_campaign, etapa, valor da venda). Os nomes de colunas, formatos de data e de número são diferentes entre eles; há campanhas com maiúsculas diferentes das UTMs.",
  tarefa: "Descreva passo a passo como você construiria a planilha de análise unificada: padronização (colunas, datas, números, nomes), estrutura de abas, fórmulas exatas (SOMASES/PROCX/QUERY) para calcular custo por lead, por qualificado e por venda por campanha e plataforma, como evitar média de taxas e como você validaria se os números estão corretos. Não use dados pessoais nas análises (agregue).",
  criterios: [
   "Plano de padronização (datas, decimais, minúsculas, nomes de colunas)",
   "Estrutura de abas base/parâmetros/cálculos/relatório",
   "Fórmulas corretas com separador ; e razão de somas",
   "Chave de junção entre mídia e CRM (utm_campaign = nome de campanha normalizado)",
   "Validação (totais conferidos com as plataformas) e cuidado com dados pessoais"
  ],
  min: 550
 },
 ia: {
  intro: "IA é ótima para escrever fórmulas — se você testar.",
  prompt: "No Google Planilhas em português (separador ;), escreva: (1) uma fórmula QUERY que, a partir da aba Base (A=data, B=plataforma, C=campanha, D=gasto, G=leads), retorne por campanha o gasto, os leads e o CPL do mês de dezembro de 2026, ordenado pelo CPL; (2) uma fórmula que conte leads qualificados por campanha numa aba CRM (B=utm_campaign, C=etapa), ignorando diferenças de maiúsculas.",
  validar: [
   "Teste as fórmulas na sua planilha. Funcionaram de primeira?",
   "A QUERY usa date 'aaaa-mm-dd' corretamente? Divisões por zero foram tratadas?",
   "A contagem ignora maiúsculas (ex.: LOWER/MINÚSCULA ou QUERY com lower())?"
  ],
  armadilha: "IAs costumam usar vírgula como separador (padrão em inglês) e nomes de funções em inglês que não funcionam em planilhas configuradas em português."
 },
 agencia: {
  intro: "Melhore uma planilha real da agência (cópia, com autorização).",
  tarefas: [
   "Identifique se a planilha segue o formato tabular e onde há cálculo de média de taxas.",
   "Reestruture uma aba para base + cálculos.",
   "Documente as fórmulas principais."
  ],
  entregavel: "planilha reestruturada (cópia) + nota explicando as mudanças."
 },
 erros: [
  ["Média de taxas diárias", "Distorce o resultado. Calcule razão de somas."],
  ["Células mescladas e totais no meio da base", "Quebram fórmulas e dinâmicas. Formato tabular."],
  ["Copiar e colar números no relatório", "Erros silenciosos. Use referências e QUERY."],
  ["Vírgula como separador em planilha pt-BR", "Fórmula não funciona. Use ;."],
  ["Nomes de campanha despadronizados", "Junções falham. Normalize."]
 ],
 glossario: [
  ["Formato tabular (tidy)","Uma linha por registro e uma coluna por variável."],
  ["SOMASES / CONT.SES","Soma e contagem com múltiplas condições."],
  ["PROCX","Busca um valor em uma tabela e retorna o correspondente."],
  ["Tabela dinâmica","Resumo interativo de dados por linhas, colunas e valores."],
  ["Campo calculado","Cálculo dentro da tabela dinâmica (ex.: gasto ÷ leads)."],
  ["QUERY","Função do Google Planilhas que consulta dados com sintaxe parecida com SQL."],
  ["IMPORTRANGE","Função que importa dados de outra planilha."],
  ["Razão de somas","Calcular uma taxa dividindo totais, não fazendo média de taxas."]
 ],
 materiais: [M3_DOCS.sheets, ["Função QUERY (Google Planilhas)","https://support.google.com/docs/answer/3093343","Documentação oficial"], ["Tabelas dinâmicas no Google Planilhas","https://support.google.com/docs/answer/1272900","Documentação oficial"]],
 quiz: [
  {n:1, q:"Qual a regra do formato tabular?", o:["Uma aba por dia","Uma linha por registro e uma coluna por variável","Totais no fim de cada bloco","Cores para separar canais"], c:1, e:"Permite fórmulas, dinâmicas e QUERY."},
  {n:2, q:"Dias com CPL R$ 10 (100 leads), R$ 10 (1 lead) e R$ 100 (1 lead). CPL correto do período?", o:["R$ 40","≈ R$ 10,88","R$ 100","R$ 10"], c:1, e:"Razão de somas: 1.110 ÷ 102."},
  {n:1, q:"Qual função soma valores com várias condições?", o:["PROCX","SOMASES","CONT.SES","ÚNICO"], c:1, e:"SOMASES(intervalo_soma; critérios...)."},
  {n:2, q:"Para trazer a etapa do CRM para a linha de cada lead usando o telefone como chave, use:", o:["SOMASES","PROCX","MÉDIASES","TEXTO"], c:1, e:"PROCX busca pela chave e retorna o valor."},
  {n:2, q:"Qual gráfico para comparar o CPL de 12 campanhas?", o:["Pizza","Barras horizontais ordenadas","Linha","Dispersão"], c:1, e:"Barras ordenadas facilitam a comparação."},
  {n:3, q:"A junção entre mídia e CRM falha para metade das campanhas. Causa provável?", o:["Planilha lenta","Nomes de campanha/UTM despadronizados (maiúsculas, espaços)","Excesso de linhas","Falta de gráficos"], c:1, e:"Chaves precisam ser idênticas; normalize."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m3-l8"] = {
 porque: "o relatório é a parte do seu trabalho que o cliente vê. Um dashboard claro, que responde perguntas de negócio e conta o que aconteceu, por quê e o que será feito, aumenta a confiança, a retenção do cliente e o seu valor profissional.",
 objetivos: [
  "Desenhar um dashboard a partir das perguntas de negócio, com hierarquia resultado → eficiência → diagnóstico.",
  "Construir no Looker Studio com fontes de dados (GA4, Google Ads, Planilhas), campos calculados, filtros e controles.",
  "Escrever um relatório executivo com narrativa: o que aconteceu, por quê, o que faremos.",
  "Evitar erros de visualização e de comunicação."
 ],
 fundamentos: `
<h3>Comece pelas perguntas, não pelos gráficos</h3>
<p>Antes de abrir qualquer ferramenta, liste as perguntas que o leitor precisa responder:</p>
<ul>
<li><b>Dono/diretor</b>: estamos batendo a meta de vendas? Quanto custa cada cliente? Vale aumentar a verba?</li>
<li><b>Gerente comercial</b>: quantos leads qualificados? Quanto tempo para contato? Onde perdemos?</li>
<li><b>Gestor de tráfego</b>: qual campanha/criativo/termo está acima da meta? Onde há fadiga?</li>
</ul>
<p>Cada pergunta vira um elemento do painel. Se um gráfico não responde a nenhuma pergunta, ele sai.</p>

<h3>Hierarquia do dashboard</h3>
<ol>
<li><b>Resultado</b> (topo): vendas/receita/leads qualificados × meta, custo por resultado de negócio.</li>
<li><b>Eficiência</b>: gasto, CPL, custo por qualificado, ROAS/lucro por canal.</li>
<li><b>Diagnóstico</b>: CPM, CTR, CVR, funil, criativos, termos.</li>
</ol>
<p>Um executivo lê só o topo; o gestor desce ao diagnóstico. Em várias páginas: Visão geral → Canais → Funil → Criativos.</p>

<h3>Looker Studio: conceitos</h3>
<table><tr><th>Conceito</th><th>O que é</th></tr>
<tr><td>Fonte de dados</td><td>Conexão com GA4, Google Ads, Search Console, Planilhas, BigQuery (nativos, gratuitos) ou conectores de parceiros (ex.: Meta Ads, geralmente pagos)</td></tr>
<tr><td>Dimensão / métrica</td><td>Campos de agrupamento (campanha, data) e valores numéricos (gasto, cliques)</td></tr>
<tr><td>Campo calculado</td><td>Fórmula criada na fonte ou no gráfico, ex.: <code>SUM(Gasto)/SUM(Leads)</code></td></tr>
<tr><td>Mesclagem (blend)</td><td>Junta fontes por uma chave (ex.: data + campanha) — útil para mídia + CRM</td></tr>
<tr><td>Controles</td><td>Período, filtro por canal/campanha para o leitor</td></tr>
<tr><td>Compartilhamento</td><td>Acesso de leitura por e-mail ou link; credenciais do proprietário ou do leitor</td></tr></table>
<p>Uma arquitetura comum e barata para agências: dados de Meta e outras plataformas consolidados numa planilha (via n8n/Make/API ou conector) + GA4/Google Ads nativos + CRM em planilha → Looker Studio.</p>

<h3>Narrativa: o relatório escrito</h3>
<pre>1. Resumo (3 linhas): resultado vs. meta e a principal mensagem.
2. O que aconteceu: números-chave e variações relevantes.
3. Por quê: diagnóstico com evidência (árvore de métricas, funil, testes).
4. O que faremos: ações, responsáveis, prazos e como mediremos.
5. Riscos e pedidos ao cliente (ex.: aprovar criativos, melhorar contato).</pre>
<p>Más notícias primeiro, com plano. Nunca esconda um número ruim: o cliente vai descobrir, e a confiança acaba.</p>

<h3>Boas práticas de visualização</h3>
<ul>
<li>Números grandes (scorecards) com comparação ao período anterior e à meta.</li>
<li>Eixos começando em zero para barras; cores com significado consistente (verde = melhor que meta).</li>
<li>Sem gráficos 3D, sem pizza com 10 fatias, sem 20 métricas na mesma tabela.</li>
<li>Rótulos em português claro (\"Custo por lead qualificado\", não \"CPLQ\").</li>
<li>Notas no painel explicando mudanças de mensuração ou de estratégia.</li>
</ul>`,
 funcionamento: `
<h3>Agregação no Looker Studio</h3>
<p>Métricas como CTR e CPL precisam ser calculadas como razão de somas: crie o campo calculado <code>SUM(Gasto) / SUM(Leads)</code> (agregação na fórmula), em vez de importar uma coluna \"CPL\" e deixar o Looker fazer a média. O mesmo erro da aula 7, em outra ferramenta.</p>
<h3>Mesclagem e chaves</h3>
<p>A mesclagem junta tabelas por dimensões em comum. Se o nome da campanha no CRM é \"Sorriso_Leads\" e no Ads \"sorriso_leads\", não casa. Normalize na origem (ou com campo calculado <code>LOWER()</code>). Mesclas são do tipo junção (esquerda, interna, completa): entenda qual linha some em cada uma.</p>
<h3>Atualização e cotas</h3>
<p>Fontes nativas atualizam conforme a frequência de atualização configurada; planilhas atualizam quando os dados mudam; conectores de parceiros têm limites. Combine a frequência com o uso (diário para gestão, semanal/mensal para executivos).</p>
<h3>Segurança</h3>
<p>Painéis compartilhados por link público podem expor dados. Compartilhe com e-mails específicos, use credenciais adequadas e não exiba dados pessoais (nomes, telefones) — apenas agregados.</p>`,
 diagrama: {tipo:"arvore", titulo:"Estrutura de um dashboard de geração de leads", niveis:[
  [["Página 1 · Visão geral","vendas × meta · custo por venda · leads qualificados"]],
  [["Página 2 · Canais","Meta × Google × outros: custo por qualificado e por venda"],["Página 3 · Funil","taxas por etapa · tempo de contato · motivos de perda"],["Página 4 · Criativos e termos","CTR, CPL, qualidade por anúncio/termo"]]
 ]},
 demo: {
  intro: "Montagem de um dashboard no Looker Studio com Planilhas + GA4.",
  ambiente: "Looker Studio (simulado)",
  passos: [
   {tela:"Adicionar dados", campos:[["Google Planilhas","Base_Midia (Meta + Google consolidados)"],["Google Planilhas","Base_CRM (agregado por campanha e etapa)"],["Google Analytics","Propriedade GA4 do cliente"]], narracao:"Três fontes. A mídia consolidada em planilha evita conectores pagos."},
   {tela:"Fonte Base_Midia · Campo calculado", campos:[["Nome","CPL"],["Fórmula","SUM(gasto) / SUM(leads)",true],["Tipo","Moeda (BRL)"]], narracao:"Razão de somas como campo calculado, nunca média de CPL."},
   {tela:"Mesclar dados", campos:[["Tabela esquerda","Base_Midia: campanha, gasto"],["Tabela direita","Base_CRM: campanha, qualificados, vendas"],["Condição","Junção à esquerda por campanha (normalizada)",true]], narracao:"Mescla mídia e CRM para calcular custo por qualificado e por venda por campanha."},
   {tela:"Página Visão geral", campos:[["Scorecards","Vendas 18 (meta 20) · Custo por venda R$ 397 · Qualificados 74"],["Gráfico","Linha semanal: custo por qualificado × meta"],["Controles","Período · Canal",true]], narracao:"Resultado no topo, comparação com meta e controles para o leitor."},
   {tela:"Compartilhar", campos:[["Acesso","Leitura para dono@cliente e comercial@cliente"],["Link público","Desativado",true],["Dados pessoais","Nenhum (apenas agregados)"]], narracao:"Compartilhamento restrito e sem dados pessoais."}
  ],
  videos: [{t:"Central de Ajuda do Looker Studio — primeiros passos, campos calculados e mesclagem", url:"https://support.google.com/looker-studio", nota:"Documentação oficial"},{t:"Google Skillshop — cursos de Looker Studio e GA4", url:"https://skillshop.withgoogle.com", nota:"Curso oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — O painel com 40 gráficos", html:`<p>Uma agência entregava um painel com 40 gráficos e nenhuma conclusão. O cliente nunca abria. A nova versão tinha 4 scorecards, 2 gráficos e 3 frases de narrativa na primeira página. O cliente passou a abrir toda segunda-feira e a cobrar o comercial pelo tempo de contato.</p>`},
  {t:"Exemplo 2 — Relatório com má notícia", html:`<pre>Resumo: novembro fechou com 14 vendas (meta 20). O custo por venda subiu de R$ 310 para R$ 452.
Por quê: a taxa de contato caiu de 72% para 48% após a saída de uma atendente; a mídia manteve
o custo por lead qualificado estável (R$ 71 → R$ 74).
O que faremos: (1) mensagem automática de WhatsApp em 1 min — agência, até 05/12;
(2) redistribuição dos leads para 2 atendentes — clínica, imediato;
(3) manter verba até a taxa de contato voltar a 70%.
Pedido: confirmar quem assume os leads de sábado.</pre>`},
  {t:"Exemplo 3 — Erros de visualização corrigidos", html:`<table><tr><th>Antes</th><th>Depois</th></tr><tr><td>Pizza com 9 campanhas</td><td>Barras horizontais ordenadas por custo por venda</td></tr><tr><td>Tabela com 18 colunas</td><td>5 colunas: campanha, gasto, qualificados, custo por qualificado, variação</td></tr><tr><td>\"CPLQ\"</td><td>\"Custo por lead qualificado\"</td></tr></table>`}
 ],
 guiada: {
  intro: "Construa um dashboard no Looker Studio (gratuito) com a planilha da aula 7.",
  passos: [
   "Liste 6 perguntas de negócio (2 do dono, 2 do comercial, 2 do gestor).",
   "Conecte a planilha da aula 7 ao Looker Studio e crie campos calculados de CPL e CTR com razão de somas.",
   "Monte a página Visão geral: 4 scorecards com comparação de período, 1 gráfico de linha, controle de período.",
   "Monte a página Canais com barras ordenadas e uma tabela enxuta.",
   "Crie uma mesclagem simples entre mídia e uma planilha fictícia de CRM agregada por campanha.",
   "Escreva o relatório narrativo de 5 partes para o mês fictício."
  ],
  check: [
   "6 perguntas de negócio listadas",
   "Fonte conectada e campos calculados criados",
   "Página Visão geral montada",
   "Página Canais montada",
   "Mesclagem mídia × CRM funcionando",
   "Relatório narrativo escrito"
  ]
 },
 independente: {
  cenario: "O diretor de uma rede fictícia de escolas de idiomas (3 unidades) recebe hoje um PDF de 22 páginas com prints das plataformas. Ele diz: \"Não entendo nada; só quero saber se estamos indo bem e onde agir\". Dados disponíveis: Meta e Google (por campanha e unidade), GA4, CRM (leads, visitas, matrículas por unidade e origem) e metas mensais por unidade.",
  tarefa: "Projete o novo dashboard (perguntas por público, páginas, elementos de cada página, fontes e campos calculados, mesclagens, controles, compartilhamento) e escreva o modelo de relatório mensal narrativo. Inclua um rascunho (desenho em lista ou esboço) da primeira página.",
  criterios: [
   "Parte de perguntas de negócio por público",
   "Hierarquia resultado → eficiência → diagnóstico, com visão por unidade",
   "Campos calculados com razão de somas e mesclagem mídia × CRM bem definida",
   "Compartilhamento seguro e sem dados pessoais",
   "Modelo de relatório narrativo com ações e responsáveis"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para revisar a narrativa do seu relatório.",
  prompt: "Revise este relatório mensal para um diretor sem conhecimento técnico (cole o relatório sem dados pessoais). Avalie clareza, se a mensagem principal está no início, se cada problema tem causa e ação com responsável, e reescreva o resumo em no máximo 3 linhas. Não invente números.",
  validar: [
   "A IA manteve exatamente os seus números?",
   "O resumo reescrito suaviza uma má notícia a ponto de esconder o problema? Corrija.",
   "Os termos técnicos foram traduzidos para linguagem de negócio?"
  ],
  armadilha: "IAs tendem a \"embelezar\" resultados ruins com linguagem positiva. O relatório precisa ser honesto."
 },
 agencia: {
  intro: "Proponha melhorias no relatório de 1 cliente (com autorização).",
  tarefas: [
   "Analise o relatório atual: quais perguntas ele responde? Há narrativa?",
   "Identifique erros de visualização e de agregação.",
   "Proponha a página Visão geral redesenhada."
  ],
  entregavel: "proposta de relatório (antes × depois) para o gestor."
 },
 erros: [
  ["Começar pelos gráficos", "Comece pelas perguntas do leitor."],
  ["Média de métricas de taxa no painel", "Use campos calculados com razão de somas."],
  ["Esconder resultados ruins", "Destrói confiança. Más notícias com plano."],
  ["Painel público com dados de clientes", "Risco de LGPD e confidencialidade."],
  ["Siglas e jargão para executivos", "Use linguagem de negócio."]
 ],
 glossario: [
  ["Dashboard","Painel visual com indicadores para acompanhamento e decisão."],
  ["Scorecard","Elemento que mostra um número-chave com comparação."],
  ["Fonte de dados (Looker)","Conexão com uma origem de dados (GA4, Ads, Planilhas...)."],
  ["Mesclagem (blend)","Junção de fontes de dados por chaves comuns."],
  ["Campo calculado","Métrica/dimensão criada por fórmula."],
  ["Relatório narrativo","Texto que explica o que aconteceu, por quê e o que será feito."]
 ],
 materiais: [M3_DOCS.looker, M3_DOCS.ga4, ["Google Skillshop","https://skillshop.withgoogle.com","Curso oficial"]],
 quiz: [
  {n:1, q:"Qual deve ser o primeiro passo ao criar um dashboard?", o:["Escolher cores","Listar as perguntas de negócio de cada leitor","Conectar todas as fontes","Copiar um modelo"], c:1, e:"Os elementos existem para responder perguntas."},
  {n:2, q:"Como calcular CPL corretamente no Looker Studio?", o:["Média da coluna CPL","Campo calculado SUM(gasto)/SUM(leads)","Máximo do CPL","Mediana"], c:1, e:"Razão de somas."},
  {n:1, q:"O que vai no topo do dashboard?", o:["CTR por posicionamento","Resultado de negócio vs. meta","Lista de termos","Frequência"], c:1, e:"Resultado → eficiência → diagnóstico."},
  {n:2, q:"Como juntar gasto de mídia e vendas do CRM por campanha?", o:["Somar manualmente","Mesclagem por chave comum (campanha normalizada)","Impossível","Gráfico de pizza"], c:1, e:"Requer chaves idênticas."},
  {n:3, q:"Vendas abaixo da meta por queda no contato comercial. Como relatar?", o:["Omitir","Resumo com o resultado, causa com evidência, ações com responsáveis e pedido ao cliente","Culpar o algoritmo","Mostrar só métricas boas"], c:1, e:"Honestidade com plano preserva a confiança."},
  {n:1, q:"Como compartilhar um painel de cliente?", o:["Link público","Acesso de leitura para e-mails específicos, sem dados pessoais","Print no WhatsApp","Planilha aberta"], c:1, e:"Restrinja o acesso e mostre apenas agregados."}
 ]
};

/* ============================ AULA 9 ============================ */
PA.lessons["m3-l9"] = {
 porque: "este é o módulo que junta tudo: quando algo dá errado (e sempre dá), você precisa de um método rápido e confiável para encontrar a causa, distinguir sinal de ruído e agir. É exatamente o que será cobrado em entrevistas, no dia a dia e no projeto final.",
 objetivos: [
  "Aplicar um método de diagnóstico em 6 passos: confirmar, delimitar, decompor, cruzar com mudanças, formular hipóteses, testar.",
  "Separar ruído de sinal com volume, janelas e teste de significância.",
  "Considerar fatores externos (sazonalidade, concorrência, mercado) e problemas de mensuração.",
  "Registrar diagnósticos e aprendizados para a operação."
 ],
 fundamentos: `
<h3>O método em 6 passos</h3>
<ol>
<li><b>Confirmar o problema</b>: o número está certo? Rastreamento funcionando? Comparou períodos equivalentes (mesmos dias da semana, mesma duração)? Os dados do período recente já estão completos (atraso de conversão)?</li>
<li><b>Delimitar</b>: afeta tudo ou só um canal/campanha/dispositivo/região/criativo? Começou quando?</li>
<li><b>Decompor</b>: árvore de métricas (CPM × CTR × CVR × qualidade) e funil (lead → venda).</li>
<li><b>Cruzar com mudanças</b>: histórico de alterações (anúncios, site, CRM, preços, equipe), eventos externos (feriados, concorrentes, notícias, mudanças de plataforma).</li>
<li><b>Formular hipóteses</b> ordenadas por probabilidade × impacto, cada uma com evidência a favor/contra.</li>
<li><b>Testar e agir</b>: uma mudança por vez, com métrica e prazo de verificação; registrar.</li>
</ol>

<h3>Perguntas de delimitação (checklist)</h3>
<ul>
<li>É geral (todas as campanhas/canais) → suspeite de mensuração, site, sazonalidade, oferta, atendimento.</li>
<li>É só um canal → leilão/configuração/criativos daquele canal.</li>
<li>É só um dispositivo (celular) → página mobile, formulário, velocidade.</li>
<li>É só uma região → concorrência local, atendimento da unidade.</li>
<li>Começou num dia específico → procure a mudança daquele dia.</li>
<li>Foi gradual → fadiga, saturação, concorrência crescente.</li>
</ul>

<h3>Sinal x ruído</h3>
<ul>
<li><b>Volume</b>: 4 vendas vs. 6 vendas não é tendência. Use janelas maiores (14–28 dias) ou agregue campanhas.</li>
<li><b>Comparação justa</b>: semana com feriado vs. semana normal distorce.</li>
<li><b>Significância</b>: para comparar taxas (CVR de duas páginas, dois períodos), use o teste de duas proporções (calculadora em Funcionamento).</li>
<li><b>Variação esperada</b>: conheça a oscilação normal da conta (ex.: CPL varia ±15% semana a semana). Só aja fora dessa faixa.</li>
</ul>

<h3>Fatores externos comuns no Brasil</h3>
<p>Black Friday e Natal (CPM sobe muito no varejo), Carnaval (demanda cai em vários serviços), início do ano (matrículas, IPVA/IPTU apertam o orçamento das famílias), Dia das Mães, eleições (aumento de anúncios políticos e de CPM em alguns períodos), Copa do Mundo/jogos do Brasil, feriados prolongados, mudanças de juros (crédito e imóveis), notícias do setor.</p>

<h3>Problemas de mensuração disfarçados</h3>
<p>Antes de qualquer análise de desempenho, verifique: tag/pixel disparando, eventos chegando, integrações com CRM funcionando, mudanças em formulários/URLs, consentimento, duplicação. Muitas \"quedas\" são de medição, não de resultado.</p>

<h3>Registro</h3>
<p>Cada diagnóstico vira uma entrada no <b>log de incidentes/aprendizados</b> do cliente: data, sintoma, causa confirmada, ação, resultado. Em poucos meses, esse log acelera diagnósticos e mostra ao cliente a maturidade da operação.</p>`,
 funcionamento: `
<h3>Como o teste de duas proporções funciona</h3>
<p>Ele estima a probabilidade de observar a diferença entre duas taxas (ex.: 3,0% e 3,66%) se, na verdade, elas fossem iguais. O <b>p-valor</b> é essa probabilidade: p &lt; 0,05 é a convenção para \"significativo a 95%\". O teste assume amostras independentes e é aproximado; com poucos eventos (menos de ~10–20 por grupo), fica pouco confiável.</p>
<pre>pA = 120/4000 = 3,00% · pB = 150/4100 = 3,66%
p combinado = 270/8100 = 3,33%
erro padrão = √(p(1−p)(1/nA + 1/nB)) ≈ 0,40 p.p.
z ≈ 0,66 / 0,40 ≈ 1,66 → p ≈ 0,10 → não significativo a 95%</pre>
<h3>Significância ≠ importância</h3>
<p>Com amostras enormes, diferenças minúsculas ficam \"significativas\". Pergunte sempre: o tamanho do efeito importa para o negócio? E o contrário: um efeito grande e não significativo pode merecer mais teste, não descarte.</p>
<h3>Árvore de hipóteses</h3>
<p>Escreva as hipóteses em árvore, a partir da métrica que mudou, e marque cada ramo como confirmado, descartado ou pendente — com a evidência. Isso evita o viés de \"achar a primeira explicação e parar\".</p>`,
 tool: "significancia",
 diagrama: {tipo:"fluxo", titulo:"Método de diagnóstico", nos:[["1. Confirmar","dados e mensuração"],["2. Delimitar","onde e quando"],["3. Decompor","métricas e funil"],["4. Cruzar","mudanças e fatores externos"],["5. Hipóteses","evidência a favor/contra"],["6. Testar e registrar","uma mudança por vez"]]},
 demo: {
  intro: "Aplicação do método a uma queda de vendas de um e-commerce.",
  ambiente: "Plataformas + GA4 + loja (simulado)",
  passos: [
   {tela:"1. Confirmar", campos:[["Sintoma","Vendas −28% na semana vs. anterior"],["Loja (pedidos pagos)","Confirma −26%",true],["Eventos Purchase (Meta/GA4)","Chegando normalmente"]], narracao:"O problema é real e a mensuração está ok."},
   {tela:"2. Delimitar (GA4)", campos:[["Desktop","−4%"],["Mobile","−39%",true],["Todos os canais","Queda no mobile em todos"]], narracao:"Só o celular, em todos os canais: problema provavelmente no site, não na mídia."},
   {tela:"3. Decompor (mobile)", campos:[["Sessões","Estáveis"],["Adições ao carrinho","Estáveis"],["Início de checkout → compra","62% → 31%",true]], narracao:"A perda está no checkout mobile."},
   {tela:"4. Cruzar com mudanças", campos:[["Histórico","Segunda: novo meio de pagamento instalado no checkout",true],["Externo","Nenhum feriado/evento relevante"]], narracao:"A data coincide com a mudança no checkout."},
   {tela:"5–6. Hipótese, teste e registro", campos:[["Hipótese","Botão de pagamento quebrado em iOS"],["Teste","Compra de teste em iPhone e Android → erro no iPhone ✓"],["Ação","Correção pela plataforma; acompanhar taxa de checkout por 7 dias"],["Log","Incidente registrado com causa e impacto estimado"]], narracao:"Causa confirmada em menos de uma hora, sem mexer em nenhuma campanha."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — Ruído confundido com tendência", html:`<p>Uma campanha teve 7 vendas numa semana e 4 na seguinte (−43%). O gestor quase trocou a estrutura. Com janela de 28 dias, a média era 5,8/semana com oscilação normal entre 3 e 8. Nenhuma ação necessária além de acompanhar.</p>`},
  {t:"Exemplo 2 — Fator externo", html:`<p>Clínica: leads caíram 35% em uma semana de fevereiro. Delimitação: todos os canais, todos os dispositivos; CPM normal; buscas no Google Trends para o serviço também caíram. Era Carnaval. Ação: nenhuma mudança estrutural; planejamento de verba sazonal para o ano seguinte.</p>`},
  {t:"Exemplo 3 — Árvore de hipóteses", html:`<pre>Custo por venda +40%
├─ CPM +5%            → descartado como causa principal
├─ CTR −3%            → descartado
├─ CVR −10%           → pendente: velocidade da página (mobile 4,2s → 4,6s)
└─ Lead→venda −25%    → CONFIRMADO: nova vendedora sem treinamento (motivos de perda: "sem retorno")</pre>`}
 ],
 guiada: {
  intro: "Treine o método com casos curtos e a calculadora.",
  passos: [
   "Use a calculadora com os dados padrão e depois com 10× mais volume nos dois grupos (mesmas taxas). Anote como o p-valor muda.",
   "Monte seu checklist de \"Confirmar\" (mensuração) com pelo menos 8 itens.",
   "Escreva a lista de fatores externos do calendário do próximo ano para um cliente fictício.",
   "Resolva o caso: \"CPL +30% só no Google, só em uma cidade, a partir de terça\" — escreva as hipóteses em árvore.",
   "Crie o modelo do log de incidentes/aprendizados."
  ],
  check: [
   "Teste de significância feito em 2 volumes",
   "Checklist de confirmação com 8+ itens",
   "Calendário de fatores externos",
   "Árvore de hipóteses do caso",
   "Modelo de log criado"
  ]
 },
 independente: {
  cenario: "Uma empresa fictícia de cursos online vende um curso de R$ 497. Nas últimas 2 semanas, as vendas caíram de ~40 para ~27 por semana. O gestor anterior diz que \"o público saturou\". Dados: CPM +6%, CTR (link) estável, frequência 1,8 → 2,1; taxa de conversão da página de vendas 2,4% → 1,6%; mudança no histórico: nova página de vendas com vídeo de 18 minutos no topo, publicada há 15 dias; GA4 mostra queda de rolagem e aumento do tempo de carregamento mobile; nenhum evento sazonal; uma concorrente lançou um curso similar a R$ 297.",
  tarefa: "Aplique o método de 6 passos com detalhes. Inclua o teste de significância para a taxa de conversão (estime visitas: ~1.650/semana antes e ~1.690/semana depois), a árvore de hipóteses com evidência, a ação proposta (e como testar, ex.: A/B da página antiga × nova), o que fazer sobre a concorrente e a mensagem para o cliente.",
  criterios: [
   "Confirma mensuração e delimita (página como suspeita principal, não público)",
   "Teste de significância calculado corretamente para a queda de CVR",
   "Árvore de hipóteses com evidências (vídeo no topo, carregamento, concorrente, saturação descartada/fraca)",
   "Ação com teste A/B e métrica de verificação",
   "Considera a concorrente sem conclusões precipitadas; mensagem clara ao cliente"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA como parceira de diagnóstico, exigindo evidência.",
  prompt: "Atue como analista sênior de performance. Vou descrever um problema de queda de vendas (cole o cenário da prática independente). Siga um método: confirmar dados, delimitar, decompor, cruzar com mudanças, listar hipóteses com evidência a favor e contra, e propor testes. Não conclua sem evidência; diga quais dados faltam.",
  validar: [
   "A IA pediu para confirmar a mensuração antes de tudo?",
   "Ela diferenciou evidência de suposição?",
   "As contas de significância (se feitas) batem com a calculadora?"
  ],
  armadilha: "IAs tendem a dar uma lista longa de causas possíveis sem priorizar pela evidência disponível."
 },
 agencia: {
  intro: "Aplique o método a um problema real de 1 cliente (com autorização).",
  tarefas: [
   "Escolha uma variação recente relevante (positiva ou negativa).",
   "Aplique os 6 passos e documente.",
   "Apresente ao gestor e registre no log."
  ],
  entregavel: "diagnóstico documentado (1–2 páginas) + entrada no log de aprendizados."
 },
 erros: [
  ["Pular a confirmação dos dados", "Muitas quedas são de mensuração."],
  ["Comparar períodos não equivalentes", "Feriados e dias da semana distorcem."],
  ["Agir sobre ruído", "Considere volume, janelas e significância."],
  ["Parar na primeira explicação", "Use árvore de hipóteses com evidências."],
  ["Mudar várias coisas ao mesmo tempo", "Não dá para saber o que funcionou."]
 ],
 glossario: [
  ["Diagnóstico","Processo estruturado para encontrar a causa de uma variação."],
  ["Delimitação","Identificar onde e quando o problema acontece."],
  ["Ruído","Variação aleatória sem causa específica."],
  ["p-valor","Probabilidade de observar a diferença se não houvesse efeito real."],
  ["Significância estatística","Convenção (ex.: p < 0,05) para considerar uma diferença provavelmente real."],
  ["Árvore de hipóteses","Estrutura que organiza causas possíveis e suas evidências."],
  ["Log de incidentes","Registro de problemas, causas, ações e resultados."]
 ],
 materiais: [M3_DOCS.ga4, ["Google Trends","https://trends.google.com.br","Ferramenta oficial"], M3_DOCS.metaHelp, M3_DOCS.gadsHelp],
 quiz: [
  {n:1, q:"Qual é o primeiro passo do método de diagnóstico?", o:["Trocar criativos","Confirmar se o problema é real e se a mensuração está funcionando","Aumentar a verba","Culpar a plataforma"], c:1, e:"Muitos problemas são de dados."},
  {n:2, q:"A queda acontece só em celulares, em todos os canais. Suspeito principal?", o:["Leilão da Meta","Site/página/checkout mobile","Palavras-chave","Público"], c:1, e:"Um problema comum a todos os canais em um dispositivo aponta para o site."},
  {n:2, q:"A: 120/4.000; B: 150/4.100. A diferença é significativa a 95%?", o:["Sim, claramente","Não (p ≈ 0,10)","Sim, p < 0,01","Impossível calcular"], c:1, e:"z ≈ 1,66; p ≈ 0,10."},
  {n:3, q:"Mesmas taxas, mas 10× mais volume. O que acontece com o p-valor?", o:["Aumenta","Diminui (a diferença tende a ficar significativa)","Não muda","Vira zero sempre"], c:1, e:"Mais amostra reduz o erro padrão."},
  {n:1, q:"Leads caíram 35% em todos os canais na semana do Carnaval. Melhor conduta?", o:["Reestruturar tudo","Considerar sazonalidade, confirmar com dados externos e evitar mudanças estruturais","Pausar campanhas","Trocar de agência"], c:1, e:"Fatores externos explicam variações gerais."},
  {n:2, q:"Por que registrar diagnósticos num log?", o:["Burocracia","Acelera diagnósticos futuros e mostra aprendizado acumulado","Exigência da Meta","Para aumentar o CPC"], c:1, e:"O log é memória da operação."}
 ]
};
