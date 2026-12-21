// Módulo 3 — Métricas e Performance · Aulas 1 a 5
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const M3_DOCS = {
  ga4attr: ["GA4 — atribuição e modelos (Central de Ajuda)", "https://support.google.com/analytics/answer/10596866", "Documentação oficial"],
  ga4: ["Central de Ajuda do Google Analytics", "https://support.google.com/analytics", "Documentação oficial"],
  metaHelp: ["Central de Ajuda para Empresas da Meta (métricas e atribuição)", "https://www.facebook.com/business/help", "Documentação oficial"],
  gadsHelp: ["Central de Ajuda do Google Ads", "https://support.google.com/google-ads", "Documentação oficial"],
  looker: ["Central de Ajuda do Looker Studio", "https://support.google.com/looker-studio", "Documentação oficial"],
  sheets: ["Lista de funções do Google Planilhas", "https://support.google.com/docs/table/25273", "Documentação oficial"],
  urlbuilder: ["Construtor de URL de campanha (GA4)", "https://ga-dev-tools.google/campaign-url-builder/", "Ferramenta"],
  meridian: ["Meridian — modelo de Marketing Mix de código aberto do Google", "https://developers.google.com/meridian", "Documentação técnica oficial"],
  robyn: ["Robyn — MMM de código aberto da Meta", "https://facebookexperimental.github.io/Robyn/", "Documentação técnica"],
  lgpd: ["LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", "Legislação"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m3-l1"] = {
 porque: "métricas de mídia são o painel de instrumentos da campanha. Quem lê bem CPM, CTR e taxa de conversão sabe onde está o problema em minutos; quem lê mal troca criativos quando o problema é a página, ou aumenta verba quando o problema é o público.",
 objetivos: [
  "Calcular CPM, CPC, CTR, frequência, alcance e taxa de conversão sem errar unidades.",
  "Explicar o que cada métrica indica e, principalmente, o que ela NÃO indica.",
  "Usar a identidade CPA = CPM ÷ (1.000 × CTR × taxa de conversão) para localizar a causa de uma variação.",
  "Ler benchmarks com cautela e comparar sempre com o histórico da própria conta."
 ],
 fundamentos: `
<h3>As fórmulas</h3>
<table><tr><th>Métrica</th><th>Fórmula</th><th>Unidade</th><th>Responde</th></tr>
<tr><td><b>Impressões</b></td><td>Exibições do anúncio</td><td>número</td><td>Quantas vezes foi exibido</td></tr>
<tr><td><b>Alcance</b></td><td>Pessoas únicas que viram</td><td>número (estimado)</td><td>Quantas pessoas</td></tr>
<tr><td><b>Frequência</b></td><td>Impressões ÷ alcance</td><td>vezes/pessoa</td><td>Repetição (saturação)</td></tr>
<tr><td><b>CPM</b></td><td>Custo ÷ impressões × 1.000</td><td>R$ por mil</td><td>Preço da atenção (leilão)</td></tr>
<tr><td><b>CTR</b></td><td>Cliques ÷ impressões</td><td>%</td><td>Atratividade do anúncio para quem viu</td></tr>
<tr><td><b>CPC</b></td><td>Custo ÷ cliques</td><td>R$</td><td>Preço do clique (CPM e CTR juntos)</td></tr>
<tr><td><b>Taxa de conversão (CVR)</b></td><td>Conversões ÷ cliques (ou ÷ sessões)</td><td>%</td><td>Eficácia do pós-clique (página, oferta, formulário)</td></tr>
<tr><td><b>Custo por resultado (CPA/CPL)</b></td><td>Custo ÷ conversões</td><td>R$</td><td>Eficiência final</td></tr></table>

<h3>A identidade que explica tudo</h3>
<pre>CPC = CPM ÷ (1.000 × CTR)
CPA = CPC ÷ CVR = CPM ÷ (1.000 × CTR × CVR)

Ex.: CPM R$ 30, CTR 1,5%, CVR 8%
CPC = 30 ÷ (1.000 × 0,015) = R$ 2,00
CPA = 2,00 ÷ 0,08 = R$ 25,00</pre>
<p>Se o CPA subiu 40%, ele <b>tem</b> que ter vindo de CPM maior, CTR menor ou CVR menor (ou combinação). Calcular os três para os dois períodos mostra exatamente qual fator mudou — e cada fator tem causas e soluções diferentes.</p>
<table><tr><th>Fator que piorou</th><th>Causas típicas</th><th>Onde agir</th></tr>
<tr><td>CPM ↑</td><td>Sazonalidade (Black Friday, eleições), público pequeno, concorrência, baixa qualidade do anúncio, frequência alta</td><td>Público, criativo (qualidade), timing</td></tr>
<tr><td>CTR ↓</td><td>Fadiga criativa, gancho fraco, mensagem desalinhada ao público, posicionamento</td><td>Criativo e mensagem</td></tr>
<tr><td>CVR ↓</td><td>Página lenta/quebrada, formulário longo, oferta fraca, rastreamento quebrado, tráfego de baixa intenção</td><td>Página, oferta, formulário, mensuração</td></tr></table>

<h3>Cuidados de definição</h3>
<ul>
<li><b>Cliques (todos) × cliques no link</b> (Meta): \"todos\" inclui curtidas e cliques no perfil. Use cliques no link.</li>
<li><b>Visualização da página de destino</b> (Meta) × clique no link: a diferença mostra quem clicou mas não carregou a página (lentidão, clique acidental). Uma perda acima de ~30–40% merece investigação.</li>
<li><b>CVR por clique × por sessão</b>: GA4 calcula por sessão/usuário; plataformas por clique. Não misture.</li>
<li><b>Alcance é estimado</b> e não soma entre campanhas (a mesma pessoa pode estar em várias).</li>
<li><b>Médias escondem distribuições</b>: CTR médio de 1% pode ser 3% no Feed e 0,3% na Audience Network.</li>
</ul>

<h3>Benchmarks: use com cautela</h3>
<p>\"CTR bom é 1%\" depende de plataforma, formato, setor, objetivo, país e época. O melhor benchmark é o <b>histórico da própria conta</b> e a <b>economia do negócio</b> (o CPA que dá lucro, aula 3). Benchmarks externos servem para levantar hipóteses, nunca para julgar sozinhos.</p>

<h3>Métricas de vaidade x métricas de decisão</h3>
<p>Curtidas, seguidores, impressões e até cliques podem crescer enquanto o negócio piora. Métrica de decisão é a que muda o que você faz: custo por lead qualificado, custo por venda, margem após mídia. Métricas de mídia são <b>diagnóstico</b>; métricas de negócio são <b>resultado</b>.</p>`,
 funcionamento: `
<h3>Por que as métricas se movem juntas</h3>
<p>As métricas não são independentes. Um criativo novo e mais chamativo pode <b>subir o CTR</b> e, por melhorar a qualidade percebida, <b>reduzir o CPM</b> — mas se ele atrai curiosos, a <b>CVR cai</b>. Uma restrição de público pode subir CVR e também CPM. Por isso decisões devem ser tomadas pelo resultado final (CPA/qualidade), usando as métricas intermediárias para entender o porquê.</p>
<h3>Decomposição da variação (método)</h3>
<ol><li>Calcule CPM, CTR e CVR nos dois períodos.</li><li>Calcule a variação relativa de cada um.</li><li>O fator com maior variação negativa (CPM ↑, CTR ↓, CVR ↓) é o principal suspeito.</li><li>Confirme com segmentações (posicionamento, criativo, dispositivo) e com o histórico de alterações.</li></ol>
<p>Matematicamente: variação do CPA ≈ variação do CPM − variação do CTR − variação da CVR (em termos relativos aproximados para mudanças pequenas).</p>
<h3>Atraso e ruído</h3>
<p>Com poucos eventos, as taxas oscilam por acaso. 3 conversões a mais ou a menos mudam a CVR de uma semana pequena em dezenas de por cento. Antes de concluir, olhe volume absoluto e janelas maiores (aula 9).</p>`,
 tool: "metricas",
 diagrama: {tipo:"fluxo", titulo:"Decomposição do custo por resultado", nos:[["Custo","R$"],["CPM","preço da atenção"],["CTR","atratividade"],["CPC","= CPM ÷ (1.000 × CTR)"],["CVR","pós-clique"],["CPA","= CPC ÷ CVR"]]},
 demo: {
  intro: "Decomposição de uma piora de CPA com dados exportados das plataformas para planilha.",
  ambiente: "Planilha de análise (simulada)",
  passos: [
   {tela:"Planilha · Dados brutos", campos:[["Semana 1","Gasto R$ 2.000 · Impr. 80.000 · Cliques 1.200 · Leads 96"],["Semana 2","Gasto R$ 2.050 · Impr. 82.000 · Cliques 1.180 · Leads 64",true]], narracao:"Gasto e volume de entrega quase iguais, mas os leads caíram um terço."},
   {tela:"Planilha · Métricas calculadas", campos:[["CPM","R$ 25,00 → R$ 25,00 (0%)"],["CTR","1,50% → 1,44% (−4%)"],["CVR","8,0% → 5,4% (−32%)",true],["CPL","R$ 20,83 → R$ 32,03 (+54%)"]], narracao:"CPM estável, CTR praticamente estável. A conversão pós-clique é a culpada."},
   {tela:"Checagem · Hipóteses pós-clique", campos:[["Velocidade da página (celular)","3,1 s → 7,8 s",true],["Formulário","Sem mudanças"],["Rastreamento (eventos no Gerenciador)","Normal"],["Histórico","Plugin de chat instalado no site na segunda-feira"]], narracao:"A página ficou lenta após a instalação de um plugin. Hipótese principal encontrada em minutos."},
   {tela:"Ação e acompanhamento", campos:[["Ação","Remover/adiar carregamento do plugin"],["Métrica de verificação","CVR e taxa de visualização da página de destino nos próximos 7 dias"],["Registro","Log de incidentes do cliente"]], narracao:"Uma ação ligada à causa, com métrica para confirmar."}
  ],
  videos: [{t:"Central de Ajuda Meta — definições de métricas (cliques no link, visualizações da página de destino)", url:"https://www.facebook.com/business/help", nota:"Pesquise o nome de cada métrica"},{t:"PageSpeed Insights — velocidade da página", url:"https://pagespeed.web.dev", nota:"Ferramenta oficial do Google"}]
 },
 exemplos: [
  {t:"Exemplo 1 — O CTR \"ruim\" que vendia", html:`<p>Um anúncio de consultoria B2B tinha CTR de 0,6% (abaixo do \"benchmark\" de 1%) e CPC alto. Mas a CVR era 14% e os leads eram de empresas com o perfil ideal. Um criativo \"chamativo\" testado depois teve CTR 2,1% e CVR 3% — CPA 50% maior e leads piores.</p>`},
  {t:"Exemplo 2 — Frequência e CPM", html:`<table><tr><th>Semana</th><th>Frequência</th><th>CPM</th><th>CTR</th></tr><tr><td>1</td><td>1,4</td><td>R$ 18</td><td>1,8%</td></tr><tr><td>3</td><td>2,6</td><td>R$ 22</td><td>1,3%</td></tr><tr><td>5</td><td>4,1</td><td>R$ 29</td><td>0,8%</td></tr></table><p>Padrão clássico de saturação de um público pequeno: frequência sobe, CTR cai, CPM sobe.</p>`},
  {t:"Exemplo 3 — Cliques que não chegam", html:`<p>Meta: 1.000 cliques no link, 520 visualizações da página de destino (48% de perda). Causa: página de 6 MB com vídeo em autoplay no celular. Após otimização, 840 visualizações para 1.000 cliques e CPL 31% menor sem mexer em anúncio.</p>`}
 ],
 guiada: {
  intro: "Use a calculadora (aba Funcionamento) e uma planilha.",
  passos: [
   "Monte uma planilha com colunas: período, gasto, impressões, alcance, cliques no link, conversões.",
   "Crie as fórmulas de CPM, CTR, CPC, frequência, CVR e CPA (atenção às unidades e à multiplicação por 1.000 no CPM).",
   "Preencha com os dados do Demonstração e confirme que chega aos mesmos números.",
   "Adicione colunas de variação percentual entre períodos e destaque o fator que mais piorou (formatação condicional).",
   "Teste 3 cenários na calculadora: CPM sobe 30%; CTR cai 30%; CVR cai 30%. Anote o efeito no CPA."
  ],
  check: [
   "Planilha com dados brutos criada",
   "Fórmulas de todas as métricas funcionando",
   "Resultados do Demonstração reproduzidos",
   "Colunas de variação com destaque do fator principal",
   "3 cenários testados na calculadora"
  ]
 },
 independente: {
  cenario: "Dados fictícios de uma loja de móveis (Meta Ads). Mês 1: gasto R$ 12.000, impressões 600.000, alcance 210.000, cliques no link 7.800, visualizações da página 6.900, compras 78. Mês 2: gasto R$ 12.500, impressões 520.000, alcance 140.000, cliques no link 5.100, visualizações da página 4.700, compras 61. O cliente diz: \"o Facebook encareceu\".",
  tarefa: "Calcule todas as métricas dos dois meses, decomponha a variação do custo por compra em CPM, CTR e CVR, interprete a frequência e a perda clique → visualização, diga se \"o Facebook encareceu\" é a explicação correta e proponha 3 hipóteses testáveis com ação e métrica de verificação.",
  criterios: [
   "Cálculos corretos (CPM, CTR, CPC, frequência, CVR, CPA) nos dois meses",
   "Decomposição mostra a contribuição de CPM e de CTR (e CVR) com números",
   "Interpreta a frequência (1,9 → 3,7) como sinal de saturação",
   "Responde ao cliente com nuance (CPM subiu, mas não é a única causa)",
   "Hipóteses com ação e métrica de verificação"
  ],
  min: 500
 },
 ia: {
  intro: "Peça à IA para fazer a decomposição e audite as contas.",
  prompt: "Com estes dados de dois meses de Meta Ads (cole os números da prática independente), calcule CPM, CTR (link), CPC, frequência, taxa de conversão e custo por compra, e decomponha a variação do custo por compra em contribuição de CPM, CTR e taxa de conversão. Mostre as fórmulas.",
  validar: [
   "Refaça as contas na sua planilha. A IA multiplicou o CPM por 1.000?",
   "A taxa de conversão foi calculada sobre cliques ou sobre visualizações da página? Está explícito?",
   "A conclusão é coerente com os números ou genérica (\"o algoritmo mudou\")?"
  ],
  armadilha: "IAs frequentemente erram a unidade do CPM ou somam percentuais de variação de forma incorreta."
 },
 agencia: {
  intro: "Aplique a decomposição em 1 cliente (somente leitura).",
  tarefas: [
   "Exporte 2 períodos comparáveis de 1 campanha.",
   "Calcule a decomposição e identifique o fator principal.",
   "Cruze com o histórico de alterações."
  ],
  entregavel: "nota de diagnóstico de 1 página com decomposição e hipóteses."
 },
 erros: [
  ["Usar cliques (todos) no CTR", "Infla o CTR. Use cliques no link."],
  ["Esquecer o × 1.000 do CPM", "Erro de 1.000 vezes. CPM = custo ÷ impressões × 1.000."],
  ["Julgar campanha por benchmark externo", "Compare com o histórico e a economia do negócio."],
  ["Somar alcance de campanhas", "Alcance não é aditivo. Use o alcance do nível superior."],
  ["Concluir com poucos eventos", "Taxas oscilam por acaso. Olhe volumes absolutos e janelas maiores."]
 ],
 glossario: [
  ["CPM","Custo por mil impressões."],
  ["CTR","Taxa de cliques: cliques ÷ impressões."],
  ["CPC","Custo por clique: custo ÷ cliques."],
  ["Frequência","Impressões ÷ alcance: média de exibições por pessoa."],
  ["Taxa de conversão (CVR)","Conversões ÷ cliques (ou sessões)."],
  ["Decomposição do CPA","CPA = CPM ÷ (1.000 × CTR × CVR), usada para localizar a causa de variações."],
  ["Métrica de vaidade","Métrica que pode crescer sem melhorar o resultado de negócio."],
  ["Visualização da página de destino","Carregamento da página após clique no link (Meta)."]
 ],
 materiais: [M3_DOCS.metaHelp, M3_DOCS.gadsHelp, ["PageSpeed Insights","https://pagespeed.web.dev","Ferramenta oficial"]],
 quiz: [
  {n:1, q:"Gasto R$ 600, 40.000 impressões. Qual o CPM?", o:["R$ 0,015","R$ 15","R$ 1,50","R$ 150"], c:1, e:"600 ÷ 40.000 × 1.000 = R$ 15."},
  {n:2, q:"CPM R$ 20, CTR 2%, CVR 5%. Qual o CPA?", o:["R$ 2","R$ 20","R$ 50","R$ 1"], c:1, e:"CPC = 20/(1000×0,02) = R$ 1; CPA = 1/0,05 = R$ 20."},
  {n:2, q:"CPA subiu 50%; CPM e CTR estáveis. Onde está o problema?", o:["Leilão","Criativo","Pós-clique: página, oferta, formulário ou rastreamento","Público"], c:2, e:"Se só a CVR mudou, o problema está depois do clique."},
  {n:1, q:"Frequência é:", o:["Cliques ÷ impressões","Impressões ÷ alcance","Alcance ÷ dias","Conversões ÷ alcance"], c:1, e:"Média de exibições por pessoa."},
  {n:3, q:"1.000 cliques no link geraram 480 visualizações da página. Primeira hipótese?", o:["Público errado","Página lenta/pesada ou cliques acidentais","Criativo ruim","CPM alto"], c:1, e:"Perda grande entre clique e carregamento aponta para página ou qualidade do clique."},
  {n:2, q:"Qual a melhor referência para julgar se um CTR está bom?", o:["Benchmark de blog","Histórico da própria conta e o resultado final (CPA/qualidade)","CTR do concorrente","Sempre 1%"], c:1, e:"Benchmarks externos só geram hipóteses."},
  {n:1, q:"Qual é uma métrica de decisão (não de vaidade) para geração de leads?", o:["Curtidas","Impressões","Custo por lead qualificado","Seguidores"], c:2, e:"Ela muda o que você faz e se liga ao resultado."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m3-l2"] = {
 porque: "ROAS alto não paga boleto; lucro paga. Profissionais que dominam CAC, LTV, margem e payback conversam com donos e diretores financeiros de igual para igual — e evitam escalar campanhas que dão prejuízo.",
 objetivos: [
  "Diferenciar CPL, CPA, CAC de mídia e CAC total.",
  "Calcular e interpretar ROAS, ROAS de equilíbrio, ROI e margem de contribuição após mídia.",
  "Calcular LTV com margem e retenção, a relação LTV:CAC e o payback.",
  "Explicar a um cliente por que \"ROAS 4\" pode significar prejuízo."
 ],
 fundamentos: `
<h3>Custos de aquisição</h3>
<table><tr><th>Métrica</th><th>Fórmula</th><th>Observação</th></tr>
<tr><td>CPL</td><td>Custo de mídia ÷ leads</td><td>Etapa inicial</td></tr>
<tr><td>CPA</td><td>Custo de mídia ÷ ação (venda, agendamento...)</td><td>Defina sempre \"CPA de quê\"</td></tr>
<tr><td><b>CAC de mídia</b></td><td>Custo de mídia ÷ novos clientes</td><td>Só mídia</td></tr>
<tr><td><b>CAC total</b></td><td>(Mídia + agência + ferramentas + time comercial + comissões) ÷ novos clientes</td><td>Visão do negócio</td></tr></table>

<h3>Retorno</h3>
<pre>ROAS = receita atribuída ÷ custo de mídia                 (retorno bruto sobre o anúncio)
Margem de contribuição = receita − custos variáveis (produto, frete, impostos, taxas)
Lucro após mídia = receita × margem de contribuição − custo de mídia
ROAS de equilíbrio = 1 ÷ margem de contribuição
ROI = (lucro gerado − investimento) ÷ investimento</pre>
<p>Exemplo: margem de contribuição de 30%. ROAS de equilíbrio = 1 ÷ 0,30 = <b>3,33</b>. Com ROAS 3 você perde dinheiro na primeira compra; com ROAS 4 ganha. ROAS e ROI <b>não</b> são a mesma coisa: ROAS ignora custos; ROI considera lucro.</p>
<div class="callout warn"><p>Ajustes que derrubam o ROAS reportado: devoluções, cancelamentos, inadimplência, frete grátis, cupons, impostos e a parte da receita que viria de qualquer forma (não incremental, aula 5).</p></div>

<h3>Valor do cliente (LTV)</h3>
<pre>LTV (margem) = ticket médio × margem de contribuição × nº de compras no período
Para assinaturas: LTV = mensalidade × margem ÷ churn mensal   (ex.: R$ 100 × 70% ÷ 5% = R$ 1.400)</pre>
<ul>
<li>Use <b>LTV em margem</b>, não em receita.</li>
<li>Defina o horizonte (12 meses, 24 meses) — LTV \"vitalício\" infinito é ficção.</li>
<li>Calcule por <b>coorte</b> (clientes adquiridos em um mês e acompanhados ao longo do tempo), não pela média da base.</li>
</ul>

<h3>Relações de saúde</h3>
<ul>
<li><b>LTV:CAC</b>: quanto valor um cliente gera para cada real gasto para adquiri-lo. Referência comum de mercado: ≥ 3 saudável; ≈ 1 destrói valor (varia por setor e caixa).</li>
<li><b>Payback</b>: meses para recuperar o CAC com a margem gerada. Negócios com pouco caixa precisam de payback curto, mesmo com LTV alto.</li>
<li><b>CPA máximo</b> (primeira compra) × <b>CAC aceitável com recompra</b>: escolher entre os dois é decisão de negócio (caixa e confiança na retenção).</li>
</ul>

<h3>Geração de leads: valor por lead</h3>
<pre>Valor de um lead = taxa lead→venda × lucro bruto por venda
Ex.: 10% × (R$ 4.800 × 45%) = R$ 216 → CPL de equilíbrio R$ 216</pre>
<p>Esse número permite atribuir <b>valores de conversão</b> em Meta e Google (aulas M1-L8 e M2-L8) e otimizar por valor.</p>`,
 funcionamento: `
<h3>Por que o ROAS engana</h3>
<p>O ROAS reportado pela plataforma usa a receita atribuída por ela (janela, visualização, cliques) e receita bruta. Três distorções se somam: (1) atribuição generosa (dupla contagem entre canais, vendas que aconteceriam de qualquer forma), (2) receita bruta em vez de margem, (3) devoluções e cancelamentos posteriores. Por isso o número para decisão de investimento vem do <b>caixa/CRM</b> e da <b>margem</b>, com ajuste de incrementalidade.</p>
<h3>Primeira compra x recompra</h3>
<p>Em produtos de recompra (suplementos, cosméticos, café, assinaturas), é comum aceitar prejuízo na primeira compra se a coorte comprovadamente recompra. O risco é usar um LTV otimista para justificar um CAC alto que nunca se paga. Regra profissional: usar LTV observado (coortes reais) e payback dentro da capacidade de caixa.</p>
<h3>Margem de contribuição</h3>
<p>Margem bruta (receita − custo do produto) ainda não inclui custos variáveis como frete, taxas de pagamento, impostos sobre venda, comissões e embalagem. Para decidir mídia, use a margem de contribuição: é o que sobra de cada venda para pagar mídia, custos fixos e lucro.</p>`,
 tool: "roas",
 diagrama: {tipo:"arvore", titulo:"Do ROAS ao lucro", niveis:[
  [["Receita atribuída","ROAS reportado"]],
  [["− devoluções/cancelamentos","receita líquida"],["× margem de contribuição","contribuição"],["− mídia","lucro após mídia"]],
  [["Recompra (coortes)","LTV em margem"],["÷ CAC","LTV:CAC e payback"]]
 ]},
 demo: {
  intro: "Cálculo do lucro real de uma campanha de e-commerce com ROAS 3,8.",
  ambiente: "Planilha financeira (simulada)",
  passos: [
   {tela:"Dados da campanha (mês)", campos:[["Gasto Meta","R$ 10.000"],["Receita atribuída","R$ 38.000 (ROAS 3,8)"],["Pedidos","200 · ticket R$ 190"]], narracao:"O cliente comemora o ROAS 3,8."},
   {tela:"Custos variáveis por pedido", campos:[["Custo do produto","45%"],["Impostos sobre venda","10%"],["Frete subsidiado + embalagem","8%"],["Taxa de pagamento","4%"],["Margem de contribuição","33%",true]], narracao:"A margem de contribuição é bem menor que a margem bruta (55%)."},
   {tela:"Ajustes", campos:[["Devoluções/cancelamentos","8% da receita"],["Receita líquida","R$ 34.960"],["Contribuição","R$ 11.537"],["Lucro após mídia","R$ 1.537",true]], narracao:"Com devoluções, o ROAS líquido é 3,5 e o de equilíbrio 3,03: lucro pequeno."},
   {tela:"Recompra (coorte de janeiro)", campos:[["Compras por cliente em 12 meses","2,4"],["LTV em margem","R$ 150"],["CAC de mídia (160 novos)","R$ 62,50"],["LTV:CAC","2,4",true]], narracao:"Com recompra observada, o cliente vale 2,4× o custo de aquisição. Há espaço para investir mais, com cuidado com o caixa."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — ROAS 4 com prejuízo", html:`<p>Loja fictícia de eletrônicos: margem de contribuição 18%. ROAS de equilíbrio = 5,6. ROAS 4 significa que, a cada R$ 100 de mídia, voltam R$ 400 de receita e R$ 72 de contribuição: <b>prejuízo de R$ 28</b>. Sem recompra relevante, escalar aumenta o prejuízo.</p>`},
  {t:"Exemplo 2 — Assinatura com churn", html:`<p>App de treino: R$ 49,90/mês, margem 80%, churn mensal 8%. LTV = 49,90 × 0,8 ÷ 0,08 ≈ R$ 499. CAC de R$ 180 → LTV:CAC 2,8; payback = 180 ÷ (49,90 × 0,8) ≈ 4,5 meses. Reduzir o churn para 6% sobe o LTV para R$ 665 sem mexer em mídia.</p>`},
  {t:"Exemplo 3 — Valor por lead para otimizar", html:`<table><tr><th>Etapa</th><th>Taxa</th><th>Valor atribuído</th></tr><tr><td>Lead</td><td>—</td><td>R$ 216 (10% × R$ 2.160 de lucro)</td></tr><tr><td>Lead qualificado</td><td>25% dos leads; 40% fecham</td><td>R$ 864</td></tr><tr><td>Venda</td><td>—</td><td>R$ 2.160 (lucro bruto)</td></tr></table><p>Esses valores alimentam a otimização por valor nas plataformas.</p>`}
 ],
 guiada: {
  intro: "Monte uma planilha de unit economics reutilizável.",
  passos: [
   "Crie uma aba \"Premissas\" com ticket, custos variáveis (%), devoluções, compras por cliente e churn (se assinatura).",
   "Calcule margem de contribuição, ROAS de equilíbrio, CPA máximo e LTV em margem.",
   "Crie uma aba \"Campanha\" com gasto, receita, pedidos e novos clientes; calcule ROAS reportado, ROAS líquido, lucro após mídia, CAC, LTV:CAC e payback.",
   "Reproduza os números do Demonstração na calculadora e na planilha.",
   "Faça uma tabela de sensibilidade: lucro após mídia para margens de 20% a 50% e ROAS de 2 a 6."
  ],
  check: [
   "Aba de premissas criada",
   "Margem de contribuição, ROAS de equilíbrio, CPA máximo e LTV calculados",
   "Aba de campanha com lucro, CAC, LTV:CAC e payback",
   "Números do Demonstração reproduzidos",
   "Tabela de sensibilidade montada"
  ]
 },
 independente: {
  cenario: "Uma marca fictícia de suplementos vende kits de R$ 220. Custos variáveis: produto 30%, impostos 12%, frete 9%, pagamento 4%, brindes 3%. Devoluções 5%. No mês: gasto R$ 25.000, receita atribuída (Meta) R$ 80.000, 364 pedidos, 290 novos clientes. Coortes mostram 1,9 compras por cliente em 12 meses. O sócio quer dobrar a verba \"porque o ROAS é 3,2\"; o financeiro diz que \"o marketing dá prejuízo\".",
  tarefa: "Calcule margem de contribuição, ROAS de equilíbrio, ROAS líquido, lucro após mídia na primeira compra, LTV em margem de 12 meses, CAC, LTV:CAC e payback. Diga quem tem razão (sócio ou financeiro), sob quais condições dobrar a verba faz sentido e quais métricas você passaria a reportar.",
  criterios: [
   "Margem de contribuição de 42% e ROAS de equilíbrio ≈ 2,38 corretos",
   "Lucro após mídia calculado com devoluções",
   "LTV, CAC, LTV:CAC e payback calculados com premissas explícitas",
   "Conclusão equilibrada (primeira compra × recompra, caixa, incrementalidade)",
   "Condições objetivas para escalar e novas métricas de relatório"
  ],
  min: 550
 },
 ia: {
  intro: "Peça à IA para revisar sua planilha de unit economics.",
  prompt: "Calcule para uma loja: ticket R$ 220; custos variáveis de 58% (produto 30%, impostos 12%, frete 9%, pagamento 4%, brindes 3%); devoluções 5%; gasto em mídia R$ 25.000; receita atribuída R$ 80.000; 290 novos clientes; 1,9 compras por cliente em 12 meses. Calcule margem de contribuição, ROAS de equilíbrio, lucro após mídia, LTV em margem, CAC, LTV:CAC e payback em meses. Mostre fórmulas e premissas.",
  validar: [
   "Confira se a IA usou margem de contribuição (42%) e não margem bruta.",
   "O LTV foi calculado em margem e não em receita?",
   "O payback considera a margem gerada por mês (premissa de distribuição das compras explícita)?",
   "Compare com sua planilha e anote divergências."
  ],
  armadilha: "IAs confundem ROAS com ROI e calculam LTV em receita, inflando a atratividade do investimento."
 },
 agencia: {
  intro: "Construa a visão econômica de 1 cliente (com autorização e dados agregados).",
  tarefas: [
   "Levante com o cliente: ticket, margem de contribuição aproximada e taxas do funil.",
   "Calcule o CPA/ROAS de equilíbrio e compare com o realizado.",
   "Proponha uma meta de CPA/ROAS fundamentada."
  ],
  entregavel: "ficha de unit economics do cliente (1 página) para validar com o gestor."
 },
 erros: [
  ["Tratar ROAS como lucro", "Ignora custos. Calcule o ROAS de equilíbrio e o lucro após mídia."],
  ["Usar margem bruta em vez de contribuição", "Superestima a margem. Inclua impostos, frete, taxas."],
  ["LTV em receita e sem horizonte", "Superestima o valor. Use margem, horizonte e coortes."],
  ["Esquecer devoluções e cancelamentos", "O ROAS reportado não desconta."],
  ["Ignorar o caixa", "LTV alto com payback longo pode quebrar a empresa. Considere o payback."]
 ],
 glossario: [
  ["CAC","Custo de aquisição de cliente (de mídia ou total)."],
  ["ROAS","Receita ÷ custo de mídia."],
  ["ROAS de equilíbrio","1 ÷ margem de contribuição: ROAS mínimo sem prejuízo."],
  ["ROI","(Lucro − investimento) ÷ investimento."],
  ["Margem de contribuição","Receita menos custos variáveis (produto, impostos, frete, taxas)."],
  ["LTV","Valor (em margem) gerado por um cliente em um horizonte."],
  ["Churn","Taxa de cancelamento de clientes em um período."],
  ["Payback","Tempo para recuperar o CAC com a margem gerada."],
  ["Coorte","Grupo de clientes adquiridos no mesmo período, acompanhado ao longo do tempo."]
 ],
 materiais: [M3_DOCS.metaHelp, M3_DOCS.gadsHelp],
 quiz: [
  {n:1, q:"Margem de contribuição de 25%. ROAS de equilíbrio?", o:["2,5","4","0,25","25"], c:1, e:"1 ÷ 0,25 = 4."},
  {n:2, q:"ROAS 3 com margem de contribuição de 30%. Resultado na primeira compra?", o:["Lucro de 200%","Prejuízo de ~10% do gasto","Equilíbrio exato","Lucro de 30%"], c:1, e:"Para cada R$ 100: 300 × 0,30 = R$ 90 de contribuição → −R$ 10."},
  {n:1, q:"Qual a diferença entre ROAS e ROI?", o:["Nenhuma","ROAS usa receita bruta; ROI considera lucro e custos","ROI é só para Google","ROAS inclui impostos"], c:1, e:"São métricas diferentes; ROAS alto pode ter ROI negativo."},
  {n:2, q:"Assinatura de R$ 60/mês, margem 75%, churn 5%. LTV aproximado?", o:["R$ 300","R$ 900","R$ 1.200","R$ 45"], c:1, e:"60 × 0,75 ÷ 0,05 = R$ 900."},
  {n:3, q:"LTV:CAC 4 mas payback de 18 meses numa empresa com pouco caixa. Recomendação?", o:["Escalar ao máximo","Crescer com cautela, buscando reduzir payback (oferta, retenção, CAC), dentro da capacidade de caixa","Parar todo o marketing","Ignorar o payback"], c:1, e:"Valor de longo prazo não paga contas no curto prazo."},
  {n:2, q:"Taxa lead→venda 8%, lucro bruto por venda R$ 1.500. CPL de equilíbrio?", o:["R$ 1.500","R$ 120","R$ 12","R$ 187"], c:1, e:"0,08 × 1.500 = R$ 120."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m3-l3"] = {
 porque: "metas tiradas do ar (\"quero 300 leads\") geram frustração e decisões ruins. Metas derivadas da receita desejada e das taxas reais do funil tornam a operação previsível e mostram ao cliente exatamente o que precisa melhorar — mídia, comercial ou oferta.",
 objetivos: [
  "Fazer a engenharia reversa da meta: receita → vendas → oportunidades → leads → verba.",
  "Calcular CPL e CPA máximos e alvo por etapa.",
  "Construir um plano de mídia mensal com cenários (conservador, base, otimista).",
  "Identificar quando a meta é inviável e quais alavancas a tornam viável."
 ],
 fundamentos: `
<h3>Engenharia reversa da meta</h3>
<pre>Meta de receita nova:        R$ 96.000/mês
÷ ticket médio (R$ 4.800)  = 20 vendas
÷ fechamento (25%)         = 80 avaliações realizadas
÷ comparecimento (70%)     = 115 agendamentos
÷ agendamento (40%)        = 286 leads
× CPL esperado (R$ 25)     = R$ 7.150 de mídia
Custo por venda             = R$ 358 · ROAS = 13,4 · mídia/receita = 7,4%</pre>
<p>Agora compare com a <b>capacidade</b>: a equipe consegue atender 286 leads/mês? Há demanda suficiente na região (Google: volume de buscas; Meta: tamanho de público)? A verba existe?</p>

<h3>CPL máximo × CPL alvo</h3>
<ul>
<li><b>Máximo (equilíbrio)</b>: o CPL em que a mídia consome toda a margem.</li>
<li><b>Alvo</b>: o CPL que deixa margem para custos fixos e lucro (ex.: mídia consome no máximo 30–50% da margem).</li>
</ul>

<h3>Cenários</h3>
<table><tr><th></th><th>Conservador</th><th>Base</th><th>Otimista</th></tr>
<tr><td>CPL</td><td>R$ 32</td><td>R$ 25</td><td>R$ 20</td></tr>
<tr><td>Lead → agendamento</td><td>32%</td><td>40%</td><td>45%</td></tr>
<tr><td>Vendas com R$ 7.150</td><td>~12</td><td>~20</td><td>~28</td></tr></table>
<p>Apresente a faixa, não um número único. Isso protege a relação e mostra que o resultado depende também do comercial.</p>

<h3>As alavancas</h3>
<p>Para atingir uma meta, você pode: aumentar verba, reduzir CPL (mídia), aumentar taxas do funil (atendimento, comercial, oferta), aumentar ticket (pacotes, upsell). Muitas vezes a alavanca mais barata não é a mídia: subir o comparecimento de 60% para 75% equivale a reduzir o CPL em 20%.</p>

<h3>Previsibilidade</h3>
<p>Previsibilidade comercial = saber, com margem de erro conhecida, quantas vendas virão de cada real investido. Ela exige: taxas do funil medidas por coorte (leads de janeiro → vendas até março), histórico de pelo menos alguns meses, sazonalidade mapeada e definições estáveis (o que é lead qualificado?).</p>

<h3>Metas por canal</h3>
<p>Canais têm custos e taxas diferentes. Google Pesquisa costuma ter CPL maior e conversão maior; Meta, o inverso. Defina metas por canal pelo <b>custo por venda</b> (ou por lead qualificado), não pelo CPL.</p>`,
 funcionamento: `
<h3>Por que as taxas mudam com o volume</h3>
<p>Ao dobrar a verba, o CPL tende a subir (custo marginal, aula M1-L12) e a qualidade média pode cair; a equipe comercial, sobrecarregada, demora mais e a taxa de contato cai. Planos de crescimento devem prever <b>taxas piores</b> nos degraus de verba e capacidade comercial correspondente.</p>
<h3>Coortes x período</h3>
<p>\"Vendas de março ÷ leads de março\" mistura leads de fevereiro que fecharam em março. Para ciclos longos, calcule taxas por coorte (leads gerados em fevereiro e quantos fecharam até 60 dias depois). Isso evita metas erradas em meses de mudança de verba.</p>
<h3>O plano de mídia</h3>
<p>Documento mensal com: meta de negócio, premissas (taxas, ticket), verba por canal/campanha, metas de CPL/CPA por canal, cenários, riscos e o que será medido semanalmente. É a base do relatório (aula 8).</p>`,
 tool: "unit",
 diagrama: {tipo:"fluxo", titulo:"Engenharia reversa da meta", nos:[["Receita desejada","R$ 96 mil"],["Vendas","÷ ticket"],["Oportunidades","÷ fechamento"],["Leads","÷ taxas do funil"],["Verba","× CPL"],["Viabilidade","demanda · capacidade · caixa"]]},
 demo: {
  intro: "Montagem de um plano de mídia mensal a partir da meta de receita.",
  ambiente: "Planilha de planejamento (simulada)",
  passos: [
   {tela:"Premissas", campos:[["Meta de receita nova","R$ 96.000"],["Ticket","R$ 4.800"],["Taxas","Agendamento 40% · Comparecimento 70% · Fechamento 25%"],["Margem","45%"]], narracao:"Premissas validadas com o comercial do cliente (dados dos últimos 3 meses)."},
   {tela:"Funil reverso", campos:[["Vendas","20"],["Avaliações","80"],["Agendamentos","115"],["Leads necessários","286",true]], narracao:"A meta exige 286 leads com as taxas atuais."},
   {tela:"Por canal", campos:[["Google Pesquisa","90 leads · CPL R$ 40 · agend. 55% → R$ 3.600"],["Meta Ads","196 leads · CPL R$ 18 · agend. 33% → R$ 3.528"],["Total","R$ 7.128 · custo por venda ≈ R$ 356",true]], narracao:"Cada canal com suas taxas. Repare que o Google tem CPL maior e agendamento maior."},
   {tela:"Viabilidade", campos:[["Capacidade comercial","2 atendentes · ~350 leads/mês ✓"],["Demanda Google","~1.100 buscas/mês na região ✓"],["CPL máximo (equilíbrio)","R$ 151 · alvo R$ 60 ✓"],["Alavanca sugerida","Confirmação por WhatsApp para subir comparecimento"]], narracao:"Meta viável. A recomendação extra (comparecimento) reduz risco."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — A meta inviável", html:`<p>Uma escola fictícia queria 120 matrículas/mês com R$ 3.000. Com CPL R$ 22 e conversão lead→matrícula de 6%, R$ 3.000 geram ~136 leads e ~8 matrículas. Para 120 seriam R$ 44.000 — e a região não tem demanda para isso. A conversa mudou para: metas realistas, melhoria do atendimento (de 6% para 9%) e novos canais.</p>`},
  {t:"Exemplo 2 — Comercial como alavanca", html:`<table><tr><th>Ação</th><th>Efeito</th><th>Equivalente em mídia</th></tr><tr><td>Responder lead em 5 min (antes 4 h)</td><td>Agendamento 30% → 42%</td><td>CPL 29% menor</td></tr><tr><td>Lembrete de consulta</td><td>Comparecimento 60% → 75%</td><td>CPL 20% menor</td></tr></table>`},
  {t:"Exemplo 3 — Coorte", html:`<p>Imobiliária: em março a verba dobrou. \"Vendas de março ÷ leads de março\" caiu de 2% para 1% e o cliente achou que os leads pioraram. Por coorte, os leads de março converteram 1,9% em 90 dias — quase igual. As vendas apenas ainda não tinham acontecido.</p>`}
 ],
 guiada: {
  intro: "Monte o plano de mídia de um cliente fictício.",
  passos: [
   "Escolha um negócio fictício e defina premissas (ticket, margem, taxas do funil).",
   "Faça o funil reverso a partir de uma meta de receita.",
   "Divida por 2 canais com CPL e taxas diferentes.",
   "Monte os cenários conservador, base e otimista.",
   "Verifique a viabilidade (capacidade, demanda, caixa) e liste 2 alavancas não-mídia."
  ],
  check: [
   "Premissas definidas",
   "Funil reverso calculado",
   "Divisão por canal feita",
   "Três cenários montados",
   "Viabilidade e alavancas analisadas"
  ]
 },
 independente: {
  cenario: "Uma empresa fictícia de energia solar residencial quer R$ 600.000/mês em contratos novos. Ticket médio R$ 24.000; margem de contribuição 22%. Funil atual (média de 3 meses): 4% dos leads viram visita técnica, 45% das visitas viram proposta, 30% das propostas fecham. CPL atual: Meta R$ 28, Google R$ 65 (Google tem 2× a taxa de visita da Meta). Equipe: 3 consultores, cada um faz até 30 visitas/mês. Verba atual: R$ 15.000.",
  tarefa: "Faça a engenharia reversa, calcule a verba necessária (por canal), o custo por contrato, o CPA máximo e alvo, avalie a viabilidade (capacidade, verba, demanda), proponha cenários e um plano para atingir a meta (incluindo alavancas não-mídia).",
  criterios: [
   "Funil reverso correto (contratos → propostas → visitas → leads)",
   "Verba por canal considerando as taxas diferentes",
   "Identifica o gargalo de capacidade (90 visitas/mês) frente à necessidade",
   "CPA máximo/alvo com a margem de 22%",
   "Plano com cenários e alavancas (taxa de visita, qualificação, consultores)"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para revisar seu plano e procurar premissas frágeis.",
  prompt: "Revise este plano de mídia (cole seu plano sem dados reais de clientes). Liste as premissas mais frágeis, o que pode dar errado ao aumentar a verba (custo marginal, qualidade, capacidade comercial) e proponha um cenário conservador. Mostre as contas.",
  validar: [
   "As contas da IA batem com as suas?",
   "Ela considerou custo marginal crescente e capacidade comercial?",
   "Alguma sugestão depende de dados que você não tem? Anote como obter."
  ],
  armadilha: "IAs tendem a projetar linearmente (dobrar verba = dobrar vendas)."
 },
 agencia: {
  intro: "Monte o plano de mídia de 1 cliente com dados autorizados.",
  tarefas: [
   "Levante taxas do funil com o comercial (últimos 3 meses).",
   "Faça o funil reverso da meta atual do cliente.",
   "Compare com a verba atual e apresente cenários."
  ],
  entregavel: "plano de mídia de 1 página com cenários e alavancas."
 },
 erros: [
  ["Meta de leads sem ligação com receita", "Leads não pagam contas. Derive da receita."],
  ["Projeção linear", "Custos marginais sobem e a qualidade muda com o volume."],
  ["Ignorar capacidade comercial", "Leads sem atendimento viram desperdício."],
  ["Taxas por período em ciclos longos", "Use coortes."],
  ["Prometer número único", "Apresente cenários com premissas."]
 ],
 glossario: [
  ["Engenharia reversa da meta","Cálculo da verba e dos leads necessários a partir da receita desejada e das taxas do funil."],
  ["Plano de mídia","Documento com metas, premissas, verba por canal, cenários e riscos."],
  ["Cenários","Projeções conservadora, base e otimista."],
  ["Capacidade comercial","Volume máximo de leads/visitas que a equipe consegue atender."],
  ["Previsibilidade","Capacidade de prever resultados com margem de erro conhecida."],
  ["CPA alvo","Custo por ação que deixa margem para custos fixos e lucro."]
 ],
 materiais: [M3_DOCS.sheets],
 quiz: [
  {n:2, q:"Meta R$ 50.000, ticket R$ 2.500, fechamento de leads 10%. Quantos leads?", o:["20","200","2.000","50"], c:1, e:"50.000/2.500 = 20 vendas; 20/0,10 = 200 leads."},
  {n:2, q:"Com 200 leads e CPL R$ 30, a verba é:", o:["R$ 600","R$ 6.000","R$ 60.000","R$ 3.000"], c:1, e:"200 × 30."},
  {n:1, q:"Por que apresentar cenários em vez de um número único?", o:["Para confundir o cliente","Porque o resultado depende de premissas incertas (CPL, taxas, capacidade)","Exigência legal","Porque a plataforma pede"], c:1, e:"Cenários tornam premissas e riscos explícitos."},
  {n:3, q:"Subir o comparecimento de 60% para 75% equivale, em vendas, a:", o:["Reduzir o CPL em 20%","Aumentar o CPL em 25%","Nada","Dobrar a verba"], c:0, e:"75/60 = 1,25× mais vendas por lead ≈ custo por venda 20% menor."},
  {n:2, q:"Em ciclos de venda longos, como calcular taxas do funil?", o:["Vendas do mês ÷ leads do mês","Por coorte: leads de um período e quantos fecharam em X dias","Pela média do setor","Pelo CTR"], c:1, e:"Coortes evitam misturar leads de meses diferentes."},
  {n:3, q:"O plano exige 400 visitas/mês e a equipe faz 150. O que fazer?", o:["Aumentar a verba","Rever metas, qualificar melhor os leads e/ou aumentar a capacidade comercial","Ignorar","Trocar de canal"], c:1, e:"Capacidade é restrição real; mais leads não resolvem."}
 ]
};

/* ============================ AULA 4 ============================ */
PA.lessons["m3-l4"] = {
 porque: "a maioria dos problemas de \"campanha ruim\" está em outra etapa do funil. Saber localizar o gargalo — mídia, página, atendimento, comercial ou oferta — e priorizar testes pelo impacto é o que torna o gestor um parceiro estratégico, e não um \"apertador de botão\".",
 objetivos: [
  "Desenhar o funil completo do anúncio à venda com definições claras de cada etapa.",
  "Calcular taxas de conversão entre etapas e custo por etapa.",
  "Identificar o gargalo comparando com metas/histórico e estimar o impacto de resolvê-lo.",
  "Priorizar ações com a matriz ICE e definir o responsável de cada etapa."
 ],
 fundamentos: `
<h3>O funil completo</h3>
<pre>Impressões → Cliques → Visitas → Leads → Contatados → Qualificados → Oportunidades → Vendas → Recompra
   (mídia)              (página)          (atendimento/SDR)          (comercial)        (retenção)</pre>
<p>Cada etapa tem um <b>dono</b>: mídia (agência), site (agência/dev), atendimento (SDR/recepção), comercial (vendedor), pós-venda. O diagnóstico de funil também é um diagnóstico de responsabilidade — sempre com respeito, porque o objetivo é o resultado do cliente.</p>

<h3>Definições operacionais</h3>
<p>Sem definição, não há métrica. Combine por escrito com o cliente:</p>
<table><tr><th>Etapa</th><th>Definição exemplo (clínica)</th></tr>
<tr><td>Lead</td><td>Formulário com telefone válido</td></tr>
<tr><td>Contatado</td><td>Conversa iniciada (ligação atendida ou resposta no WhatsApp)</td></tr>
<tr><td>Qualificado</td><td>Tem interesse em implante, mora na região, pode iniciar em até 3 meses</td></tr>
<tr><td>Oportunidade</td><td>Avaliação realizada</td></tr>
<tr><td>Venda</td><td>Plano de tratamento aprovado com entrada paga</td></tr></table>

<h3>Encontrando o gargalo</h3>
<ol>
<li>Calcule a taxa de cada passagem.</li>
<li>Compare com a meta ou histórico (ou benchmark interno de outros clientes parecidos).</li>
<li>A etapa mais distante do esperado (proporcionalmente) é o gargalo principal.</li>
<li>Estime o impacto: \"se essa etapa atingisse a meta, quantas vendas a mais?\" (use a calculadora).</li>
</ol>
<div class="callout"><p>Melhorar uma etapa no meio do funil multiplica todo o resto. Dobrar a taxa de contato dobra as vendas com o mesmo investimento — algo que nenhuma otimização de lance consegue.</p></div>

<h3>Priorizando com ICE</h3>
<p>Para cada ideia de melhoria, dê notas de 1 a 10:</p>
<ul><li><b>I</b>mpacto: quanto melhora o resultado se der certo?</li><li><b>C</b>onfiança: quanta evidência você tem de que vai funcionar?</li><li><b>E</b>facilidade: quão barato/rápido é implementar?</li></ul>
<p>Pontuação = I × C × E (ou média). Comece pelas maiores. Registre no log de testes (M1-L10).</p>

<h3>Velocidade e qualidade são métricas de funil</h3>
<ul>
<li><b>Tempo até o primeiro contato</b> (mediana, não média) e % contatados em até 5/15/60 minutos.</li>
<li><b>Taxa de contato</b> (contatados ÷ leads).</li>
<li><b>Motivos de desqualificação</b> (sem interesse, fora da região, sem orçamento, telefone inválido): mostram se o problema é mídia (público/mensagem) ou atendimento.</li>
</ul>`,
 funcionamento: `
<h3>Interdependências</h3>
<p>Mudanças em uma etapa afetam outras: um formulário mais curto aumenta leads e reduz qualificação; um filtro de qualificação mais rígido reduz oportunidades e aumenta a taxa de fechamento. Por isso o critério final é sempre <b>custo por venda</b> (ou lucro), e o diagnóstico considera o funil inteiro.</p>
<h3>Motivos de perda como sensor</h3>
<p>Registrar no CRM o motivo de perda/desqualificação transforma opinião em dado. Se 40% dos desqualificados \"moram fora da região\", o problema é segmentação geográfica (mídia). Se 40% \"não atenderam\", é velocidade/atendimento. Se 40% \"acharam caro\", é oferta/mensagem (expectativa criada no anúncio).</p>
<h3>Funil por canal e por campanha</h3>
<p>Com UTMs/IDs no CRM (aula 6), o funil pode ser aberto por canal, campanha e até criativo — o que revela que o canal \"mais barato\" pode ser o mais caro por venda.</p>`,
 tool: "funil",
 diagrama: {tipo:"fluxo", titulo:"Funil com donos de cada etapa", nos:[["Mídia","impressões → cliques"],["Página","cliques → leads"],["Atendimento","leads → contatados → qualificados"],["Comercial","qualificados → oportunidades → vendas"],["Pós-venda","recompra e indicação"]]},
 demo: {
  intro: "Diagnóstico de funil de uma clínica com dados do CRM.",
  ambiente: "CRM + planilha (simulado)",
  passos: [
   {tela:"CRM · Funil do mês", campos:[["Leads","240"],["Contatados","132 (55%)",true],["Qualificados","96 (73% dos contatados)"],["Avaliações","30"],["Vendas","9"]], narracao:"Só 55% dos leads foram contatados."},
   {tela:"CRM · Tempo até o primeiro contato", campos:[["Mediana","3 h 40 min",true],["Contatados em até 15 min","12%"],["Leads de sábado/domingo","Contatados na segunda"]], narracao:"A velocidade é o problema principal."},
   {tela:"CRM · Motivos de desqualificação", campos:[["Não atendeu / não respondeu","61%",true],["Fora da região","9%"],["Procurava outro tratamento","18%"],["Telefone inválido","12%"]], narracao:"Os motivos confirmam: o gargalo é atendimento, não mídia."},
   {tela:"Matriz ICE", campos:[["Mensagem automática de WhatsApp em 1 min (n8n)","I 9 · C 8 · E 8 = 576",true],["Plantão de fim de semana","I 7 · C 7 · E 4 = 196"],["Trocar criativos","I 4 · C 4 · E 7 = 112"]], narracao:"A automação de primeiro contato tem a maior pontuação. Ela será construída nos Módulos 5 e 6."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — O canal barato que era caro", html:`<table><tr><th>Canal</th><th>CPL</th><th>Lead→venda</th><th>Custo por venda</th></tr><tr><td>Meta (formulário)</td><td>R$ 15</td><td>1,5%</td><td>R$ 1.000</td></tr><tr><td>Google Pesquisa</td><td>R$ 45</td><td>6%</td><td>R$ 750</td></tr></table>`},
  {t:"Exemplo 2 — Gargalo no comercial", html:`<p>Imobiliária: leads → visitas dentro da meta, mas visitas → propostas em 8% (meta 20%). Motivo registrado: \"imóvel diferente do anúncio\". Os anúncios mostravam a área de lazer do condomínio, não os apartamentos à venda: expectativa errada criada pela mídia, descoberta no comercial.</p>`},
  {t:"Exemplo 3 — ICE aplicada", html:`<table><tr><th>Ideia</th><th>I</th><th>C</th><th>E</th><th>Score</th></tr><tr><td>Formulário com 2 perguntas qualificadoras</td><td>7</td><td>7</td><td>9</td><td>441</td></tr><tr><td>Nova landing page</td><td>8</td><td>5</td><td>3</td><td>120</td></tr><tr><td>Novo canal (TikTok)</td><td>6</td><td>3</td><td>4</td><td>72</td></tr></table>`}
 ],
 guiada: {
  intro: "Use a calculadora de funil e uma planilha.",
  passos: [
   "Escreva as definições operacionais de cada etapa para um negócio fictício.",
   "Monte uma planilha de funil com volumes, taxas e custo por etapa.",
   "Use a calculadora com os dados do Demonstração e com 2 variações; anote o gargalo de cada uma.",
   "Liste 6 ideias de melhoria (mídia, página, atendimento, comercial) e pontue com ICE.",
   "Escreva quais motivos de perda/desqualificação o CRM deveria registrar."
  ],
  check: [
   "Definições operacionais escritas",
   "Planilha de funil montada",
   "Calculadora usada em 3 cenários",
   "6 ideias pontuadas com ICE",
   "Lista de motivos de perda definida"
  ]
 },
 independente: {
  cenario: "Escola fictícia de cursos técnicos, mês de dados: gasto R$ 9.000 (Meta R$ 6.000; Google R$ 3.000). Meta: 420 leads, 210 contatados, 84 visitas à escola, 25 matrículas. Google: 90 leads, 72 contatados, 40 visitas, 16 matrículas. Metas da escola: contato 80%, visita 40% dos contatados, matrícula 35% das visitas. Motivos de não contato: 55% \"não respondeu\", 30% \"telefone inválido\" (quase todos da Meta).",
  tarefa: "Calcule o funil por canal (taxas e custo por etapa e por matrícula), identifique o(s) gargalo(s) com base nas metas, estime o impacto de resolvê-los, proponha e priorize ações com ICE (atribuindo dono a cada uma) e escreva a mensagem para a direção da escola.",
  criterios: [
   "Taxas e custo por matrícula corretos por canal (Meta R$ 240; Google ~R$ 188)",
   "Identifica o contato na Meta (50%) como gargalo principal e relaciona telefones inválidos ao formulário/posicionamentos",
   "Estima o impacto de atingir a meta de contato",
   "Ações priorizadas com ICE e donos (agência × escola)",
   "Mensagem respeitosa e orientada a dados para a direção"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para gerar ideias e pontuar ICE — depois questione as notas.",
  prompt: "Para uma escola com gargalo na taxa de contato de leads da Meta (50%, sendo 30% telefones inválidos), liste 10 ideias de melhoria (mídia, formulário, automação, atendimento) e pontue cada uma com ICE (1 a 10), justificando. Indique quem seria o responsável por cada ação.",
  validar: [
   "As notas de \"Confiança\" têm justificativa em evidência ou são chutes?",
   "Alguma ideia viola LGPD (ex.: comprar listas, enriquecer dados sem base legal)?",
   "Compare com sua priorização e ajuste."
  ],
  armadilha: "IAs dão notas altas de confiança para ideias populares sem evidência no caso concreto."
 },
 agencia: {
  intro: "Mapeie o funil de 1 cliente (com autorização).",
  tarefas: [
   "Converse com o comercial/atendimento sobre as etapas e definições atuais.",
   "Levante os volumes do último mês por etapa (CRM ou planilha).",
   "Identifique o gargalo e 3 ações priorizadas."
  ],
  entregavel: "mapa do funil com definições, taxas, gargalo e plano ICE."
 },
 erros: [
  ["Culpar a mídia por qualquer queda de vendas", "Analise todas as etapas antes."],
  ["Etapas sem definição escrita", "Cada um conta de um jeito. Defina com o cliente."],
  ["Média em vez de mediana para tempo de contato", "Poucos casos extremos distorcem a média."],
  ["Não registrar motivos de perda", "Perde-se o sensor mais útil do funil."],
  ["Comparar canais por CPL", "Compare por custo por venda."]
 ],
 glossario: [
  ["Funil","Sequência de etapas do primeiro contato à venda."],
  ["Gargalo","Etapa mais abaixo do esperado, que limita o resultado."],
  ["Definição operacional","Critério objetivo do que conta em cada etapa."],
  ["Taxa de contato","Leads contatados ÷ leads."],
  ["ICE","Priorização por Impacto, Confiança e Facilidade."],
  ["Motivo de perda","Razão registrada para um lead não avançar."],
  ["SDR","Pré-vendedor responsável por contatar e qualificar leads."]
 ],
 materiais: [M3_DOCS.sheets],
 quiz: [
  {n:1, q:"O que é o gargalo do funil?", o:["A etapa com menos volume absoluto","A etapa mais abaixo do esperado proporcionalmente, que limita o resultado","A primeira etapa","A mídia"], c:1, e:"Volume menor é natural no fundo do funil; o gargalo é a etapa mais distante da meta."},
  {n:2, q:"Meta: CPL R$ 15, 1,5% viram venda. Google: CPL R$ 45, 6% viram venda. Qual tem menor custo por venda?", o:["Meta (R$ 1.000)","Google (R$ 750)","Iguais","Impossível saber"], c:1, e:"15/0,015 = 1.000; 45/0,06 = 750."},
  {n:2, q:"61% dos desqualificados \"não atenderam\". Onde agir primeiro?", o:["Criativo","Velocidade e processo de atendimento","Lance","Público"], c:1, e:"O motivo aponta para o atendimento."},
  {n:1, q:"No ICE, o C significa:", o:["Custo","Confiança","Conversão","Clique"], c:1, e:"Impacto, Confiança, Facilidade (Ease)."},
  {n:3, q:"Dobrar a taxa de contato de 40% para 80%, mantendo o resto, faz as vendas:", o:["Subirem ~10%","Aproximadamente dobrarem com o mesmo investimento","Caírem","Não mudarem"], c:1, e:"Etapas do meio multiplicam todo o funil seguinte."},
  {n:1, q:"Para tempo até o primeiro contato, a medida mais robusta é:", o:["Média","Mediana","Máximo","Moda"], c:1, e:"A mediana não é distorcida por casos extremos."}
 ]
};

/* ============================ AULA 5 ============================ */
PA.lessons["m3-l5"] = {
 porque: "toda reunião com cliente em algum momento chega na pergunta \"mas essas vendas vieram mesmo dos anúncios?\". Quem entende atribuição e incrementalidade responde com honestidade, evita dupla contagem e aloca verba onde ela realmente gera resultado.",
 objetivos: [
  "Explicar janelas de atribuição, atribuição por clique e por visualização.",
  "Comparar modelos (último clique, baseado em dados) e entender por que plataformas somam mais que 100%.",
  "Diferenciar atribuição (correlação) de incrementalidade (causalidade).",
  "Desenhar testes de incrementalidade simples (geográfico, holdout) e conhecer Marketing Mix Modeling (MMM)."
 ],
 fundamentos: `
<h3>O problema</h3>
<p>Uma pessoa vê um Reels da clínica, dias depois pesquisa no Google, clica num anúncio, sai, volta pelo Instagram orgânico e preenche o formulário. Quem \"gerou\" o lead? Cada sistema responde de um jeito:</p>
<table><tr><th>Sistema</th><th>Quem leva o crédito (simplificado)</th></tr>
<tr><td>Meta</td><td>Meta (houve visualização/clique dentro da janela)</td></tr>
<tr><td>Google Ads</td><td>Google Ads (houve clique dentro da janela)</td></tr>
<tr><td>GA4 (baseado em dados)</td><td>Distribui entre canais com base em dados, excluindo direto</td></tr>
<tr><td>CRM (último toque do formulário)</td><td>Instagram orgânico (origem da sessão que converteu)</td></tr></table>
<p>Resultado: a soma das plataformas passa de 100% das vendas reais. Isso não é \"erro\"; são regras diferentes. O erro é somar.</p>

<h3>Janelas e tipos</h3>
<ul>
<li><b>Clique</b>: conversão até X dias após clicar (Meta padrão 7 dias; Google até 90, configurável).</li>
<li><b>Visualização</b>: conversão até X dias após ver sem clicar (Meta padrão 1 dia; no YouTube, visualização engajada).</li>
<li>Janelas maiores = mais conversões atribuídas, não necessariamente mais conversões causadas.</li>
</ul>

<h3>Modelos de atribuição</h3>
<ul>
<li><b>Último clique</b>: todo crédito para o último clique. Favorece canais de fundo de funil (Pesquisa de marca).</li>
<li><b>Baseado em dados</b> (data-driven): distribui crédito com base em caminhos que convertem e que não convertem. Padrão no GA4 e no Google Ads.</li>
<li>Modelos de regra (primeiro clique, linear, decaimento) foram descontinuados nas ferramentas do Google, mas ainda aparecem em ferramentas de terceiros e em análises próprias.</li>
</ul>

<h3>Atribuição ≠ incrementalidade</h3>
<p><b>Atribuição</b> responde \"quais pontos de contato estavam no caminho\". <b>Incrementalidade</b> responde \"quantas conversões <i>não teriam acontecido</i> sem o anúncio\". Exemplo clássico: campanha de Pesquisa de marca tem ROAS 25, mas grande parte dessas pessoas encontraria o site pelo orgânico. O incremento real é bem menor.</p>

<h3>Como medir incrementalidade</h3>
<table><tr><th>Método</th><th>Como funciona</th><th>Para quem</th></tr>
<tr><td><b>Teste de lift da plataforma</b> (conversion lift)</td><td>Grupo de controle aleatório não vê anúncios; compara conversões</td><td>Contas com volume; Meta e Google oferecem sob condições</td></tr>
<tr><td><b>Teste geográfico</b></td><td>Liga/desliga ou varia verba em regiões comparáveis e compara com regiões de controle</td><td>Negócios com várias cidades/regiões</td></tr>
<tr><td><b>Holdout / pausa planejada</b></td><td>Pausar um canal por um período e observar o total (com cuidado com sazonalidade)</td><td>Testes simples, ex.: marca</td></tr>
<tr><td><b>Marketing Mix Modeling (MMM)</b></td><td>Modelo estatístico com séries temporais de investimento por canal, vendas e fatores externos</td><td>Empresas com 1–2+ anos de dados semanais; ferramentas abertas: Meridian (Google), Robyn (Meta)</td></tr></table>

<h3>Postura profissional</h3>
<ol>
<li>Use a atribuição da plataforma para <b>otimizar dentro da plataforma</b>.</li>
<li>Use o CRM (com UTMs/IDs) para medir <b>resultado real</b> por origem.</li>
<li>Use testes de incrementalidade para decidir <b>quanto investir</b> em cada canal.</li>
<li>Relate com transparência: \"a Meta atribui 140, o CRM registra 150 vendas no total, das quais 62 têm origem Meta no último toque\".</li>
</ol>`,
 funcionamento: `
<h3>Desenho de um teste geográfico simples</h3>
<ol>
<li>Escolha regiões semelhantes (população, histórico de vendas) — ex.: 4 cidades.</li>
<li>Divida em teste (recebe a mudança, ex.: +50% de verba no YouTube) e controle (sem mudança).</li>
<li>Meça o período anterior (base) e o período do teste (4–6 semanas).</li>
<li>Compare o crescimento das vendas no teste com o crescimento no controle. A diferença estima o incremento.</li>
<li>Incremento ÷ investimento adicional = custo por venda incremental (iCPA).</li>
</ol>
<pre>Controle: vendas 400 → 420 (+5%)
Teste:    vendas 380 → 437 (+15%)
Incremento estimado = 437 − 380 × 1,05 ≈ 38 vendas
Investimento extra = R$ 9.500 → iCPA ≈ R$ 250</pre>
<h3>Limitações</h3>
<p>Testes pequenos têm muito ruído; regiões nunca são idênticas; eventos locais contaminam. Por isso: períodos suficientes, regiões bem pareadas e leitura com intervalo de confiança. Mesmo imperfeito, um teste bem desenhado é muito melhor que acreditar no ROAS atribuído.</p>
<h3>MMM em uma frase</h3>
<p>O MMM estima a contribuição de cada canal ao longo do tempo, considerando defasagem (adstock), saturação (retorno decrescente) e fatores externos (sazonalidade, preço, feriados). É calibrado com testes de incrementalidade.</p>`,
 diagrama: {tipo:"arvore", titulo:"Três níveis de medição", niveis:[
  [["Decisão de investimento","quanto em cada canal?"]],
  [["Incrementalidade","lift, geo, holdout, MMM"],["CRM","resultado real por origem"],["Atribuição da plataforma","otimização tática"]]
 ]},
 demo: {
  intro: "Conciliação de números entre plataformas, GA4 e CRM.",
  ambiente: "Planilha de conciliação (simulada)",
  passos: [
   {tela:"Números do mês", campos:[["Meta (7d clique, 1d visualização)","140 compras"],["Google Ads (baseado em dados)","95 compras"],["GA4 (eventos-chave)","130 compras totais · 48 Paid Social · 52 Paid Search"],["Loja (pedidos pagos)","150",true]], narracao:"Meta + Google = 235, mas a loja teve 150. Ninguém está \"mentindo\"."},
   {tela:"Meta · Comparar configurações de atribuição", campos:[["7d clique + 1d visualização","140"],["7d clique","98"],["1d clique","71",true]], narracao:"Uma boa parte do crédito da Meta vem de visualização e cliques de vários dias atrás."},
   {tela:"CRM · Origem (último toque com UTM)", campos:[["Meta","62"],["Google","51"],["Orgânico/direto","37"]], narracao:"O CRM mostra a origem da sessão que converteu: outro recorte, igualmente parcial."},
   {tela:"Relatório ao cliente", campos:[["Vendas reais","150 (fonte da verdade: loja)"],["Origem (CRM)","Meta 41% · Google 34% · Orgânico 25%"],["Plataformas","usadas para otimizar campanhas, não somadas"],["Próximo passo","Teste geográfico de 6 semanas para medir incremento da Meta",true]], narracao:"Transparência sobre o que cada número significa e um plano para medir causalidade."}
  ],
  videos: [{t:"GA4 — atribuição (Central de Ajuda)", url:"https://support.google.com/analytics/answer/10596866", nota:"Documentação oficial"},{t:"Meridian — MMM do Google", url:"https://developers.google.com/meridian", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Marca não incremental", html:`<p>Uma loja pausou a Pesquisa de marca por 3 semanas (exceto quando concorrentes compravam a marca). O tráfego orgânico de marca absorveu ~85% dos cliques; as vendas totais caíram 2% (dentro do ruído). A verba de marca foi reduzida e protegida só contra concorrentes.</p>`},
  {t:"Exemplo 2 — Visualização inflando", html:`<p>Campanha de alcance com vídeo na Meta mostrava ROAS 6 com 80% das compras \"1 dia após visualização\". Um teste de lift indicou incremento muito menor. A verba foi realocada para campanhas com incremento comprovado.</p>`},
  {t:"Exemplo 3 — Teste geográfico de uma rede de academias", html:`<p>YouTube ligado em Vitória e Serra; Vila Velha e Cariacica como controle. Matrículas: teste +18%, controle +4% no período. Incremento estimado de ~60 matrículas com R$ 12.000 adicionais → iCPA R$ 200, abaixo do CPA máximo (R$ 350). Decisão: manter e expandir.</p>`}
 ],
 guiada: {
  intro: "Conciliação e desenho de teste com dados fictícios.",
  passos: [
   "Monte uma planilha de conciliação: vendas reais, atribuição de cada plataforma, GA4 e CRM.",
   "Explique cada diferença em 1 linha (janela, visualização, modelo, consentimento, origem da sessão).",
   "Desenhe um teste geográfico para um cliente fictício com 4 regiões: divisão, duração, métrica e cálculo do incremento.",
   "Calcule o iCPA com dados inventados e decida se o canal vale a pena.",
   "Escreva um parágrafo para o relatório explicando ao cliente por que não somamos plataformas."
  ],
  check: [
   "Planilha de conciliação montada",
   "Diferenças explicadas",
   "Teste geográfico desenhado",
   "iCPA calculado e decisão tomada",
   "Parágrafo para cliente escrito"
  ]
 },
 independente: {
  cenario: "Uma rede fictícia de 6 lojas de colchões (3 em Vitória, 3 em Vila Velha) investe R$ 40.000/mês: Meta R$ 18.000 (ROAS atribuído 7), Google Pesquisa R$ 12.000 (ROAS 9, sendo 60% marca), YouTube R$ 10.000 (ROAS atribuído 1,2). O diretor quer cortar YouTube e dobrar Pesquisa de marca \"porque tem ROAS maior\". As vendas acontecem 70% nas lojas físicas.",
  tarefa: "Explique por que comparar esses ROAS é enganoso, quais medições você faria (incluindo vendas de loja física), desenhe pelo menos 2 testes de incrementalidade (um para marca e um para YouTube), defina métricas, duração e critérios de decisão e escreva a recomendação provisória ao diretor.",
  criterios: [
   "Explica atribuição × incrementalidade com o exemplo da marca",
   "Aponta a dificuldade de medir loja física e propõe forma de medição (CRM, cupom, CPF/telefone com consentimento, geografia)",
   "Desenha teste de marca (holdout) e teste geográfico para YouTube com cálculo do incremento",
   "Define critérios de decisão (iCPA vs. CPA máximo)",
   "Recomendação prudente: não cortar/dobrar antes do teste"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA como \"estatística parceira\" para revisar o desenho do teste.",
  prompt: "Revise o desenho deste teste geográfico de incrementalidade (cole seu desenho). Aponte riscos de viés (regiões diferentes, sazonalidade, eventos locais, contaminação entre regiões), sugira como parear regiões, qual duração mínima e como calcular o incremento e uma faixa de incerteza.",
  validar: [
   "A IA sugeriu um período de base antes do teste?",
   "Ela considerou que pessoas de uma cidade compram na outra (contaminação)?",
   "As contas de incremento estão corretas?"
  ],
  armadilha: "IAs às vezes recomendam testes inviáveis para pequenas empresas (milhões de usuários, meses de duração) sem adaptar ao caso."
 },
 agencia: {
  intro: "Faça uma conciliação de 1 cliente (com autorização).",
  tarefas: [
   "Compare vendas/leads reais com o que cada plataforma atribui no mesmo mês.",
   "Identifique o tamanho da dupla contagem.",
   "Proponha 1 teste de incrementalidade viável."
  ],
  entregavel: "planilha de conciliação + proposta de teste."
 },
 erros: [
  ["Somar conversões de plataformas", "Dupla contagem. Use a fonte da verdade (loja/CRM)."],
  ["Confundir atribuição com causa", "Estar no caminho não significa causar. Teste incrementalidade."],
  ["Superinvestir em marca pelo ROAS", "Grande parte seria capturada pelo orgânico."],
  ["Cortar canais de topo pelo ROAS atribuído", "Podem gerar demanda capturada por outros canais. Teste antes."],
  ["Teste sem período base nem controle", "Não há como separar efeito de sazonalidade."]
 ],
 glossario: [
  ["Atribuição","Regra que distribui o crédito de uma conversão entre pontos de contato."],
  ["Janela de atribuição","Período após clique/visualização em que conversões são atribuídas."],
  ["Atribuição baseada em dados","Modelo que distribui crédito com base em caminhos reais."],
  ["Incrementalidade","Conversões que não teriam acontecido sem o anúncio."],
  ["Teste de lift","Experimento com grupo de controle aleatório que não vê anúncios."],
  ["Teste geográfico","Experimento que compara regiões com e sem mudança."],
  ["iCPA","Custo por conversão incremental."],
  ["MMM","Marketing Mix Modeling: modelo estatístico de contribuição dos canais ao longo do tempo."],
  ["Adstock","Efeito defasado da publicidade ao longo do tempo (usado em MMM)."]
 ],
 materiais: [M3_DOCS.ga4attr, M3_DOCS.meridian, M3_DOCS.robyn, M3_DOCS.metaHelp],
 quiz: [
  {n:1, q:"Por que Meta e Google juntos reportam mais vendas que o total real?", o:["Fraude","Cada um atribui pelas próprias regras e a mesma venda pode ser creditada por ambos","Erro do GA4","Fuso horário"], c:1, e:"Regras independentes geram sobreposição."},
  {n:1, q:"Incrementalidade mede:", o:["Quantos cliques houve","Quantas conversões não teriam acontecido sem o anúncio","O ROAS","A janela de atribuição"], c:1, e:"É causalidade, não presença no caminho."},
  {n:2, q:"Controle cresceu 5%; teste cresceu 15% (base 380). Incremento aproximado?", o:["57 vendas","38 vendas","19 vendas","10 vendas"], c:1, e:"437 − 380×1,05 ≈ 38."},
  {n:2, q:"Pesquisa de marca tem ROAS 25. O que provavelmente é verdade?", o:["É o melhor canal para escalar","Grande parte das vendas viria pelo orgânico; o incremento é bem menor","Deve receber toda a verba","Não tem nenhum valor"], c:1, e:"Marca captura demanda já existente."},
  {n:3, q:"O diretor quer cortar o YouTube (ROAS atribuído 1,2). Melhor resposta?", o:["Cortar imediatamente","Propor um teste geográfico/holdout para medir o incremento antes de decidir","Dobrar a verba","Trocar para Display"], c:1, e:"Canais de topo podem gerar demanda capturada por outros canais."},
  {n:1, q:"O que é MMM?", o:["Uma janela de atribuição","Modelo estatístico que estima a contribuição de cada canal ao longo do tempo","Um tipo de campanha","Um pixel"], c:1, e:"Usa séries temporais, adstock e saturação."},
  {n:2, q:"Qual o papel da atribuição da plataforma?", o:["Decidir quanto investir em cada canal","Otimizar campanhas dentro da própria plataforma","Calcular o lucro","Substituir o CRM"], c:1, e:"Para alocação entre canais, use CRM e incrementalidade."}
 ]
};
