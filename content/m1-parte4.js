// Módulo 1 — Meta Ads · Aulas 10 a 13
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 10 ============================ */
PA.lessons["m1-l10"] = {
 porque: "\"testar\" virou palavra vazia no mercado: muita gente muda coisas ao acaso e chama de teste. O profissional formula hipóteses, controla variáveis, calcula amostra e decide com critério combinado antes. É isso que gera aprendizado acumulado para o cliente.",
 objetivos: [
  "Escrever hipóteses testáveis com variável, métrica de decisão e efeito esperado.",
  "Diferenciar teste A/B controlado (ferramenta da Meta) de comparação observacional dentro de um conjunto.",
  "Estimar tamanho de amostra, orçamento e duração mínima de um teste.",
  "Ler o resultado com honestidade (confiança, efeito, custo) e registrar o aprendizado."
 ],
 fundamentos: `
<h3>O que é um teste de verdade</h3>
<p>Um teste é uma comparação planejada para responder a uma pergunta de negócio. Ele tem:</p>
<ol>
<li><b>Hipótese</b>: \"Se usarmos o ângulo <i>medo de dor</i> em vez de <i>preço</i>, o custo por agendamento cai pelo menos 20%, porque a principal objeção dos pacientes é dor.\"</li>
<li><b>Uma variável</b>: só o que está sendo testado muda. Se você muda criativo e público ao mesmo tempo, não sabe o que causou o resultado.</li>
<li><b>Métrica de decisão</b> definida antes: idealmente a mais próxima da receita com volume suficiente (custo por lead qualificado, custo por compra). Métricas intermediárias (CTR) servem de apoio.</li>
<li><b>Tamanho de amostra/duração mínima</b>: definidos antes de começar, para não parar no primeiro dia \"porque um está ganhando\".</li>
<li><b>Regra de decisão</b>: o que fazer com cada resultado possível (vencedor claro, empate, perdedor).</li>
</ol>

<h3>Ferramenta Teste A/B x comparação dentro do conjunto</h3>
<table><tr><th></th><th>Teste A/B da Meta</th><th>Vários anúncios no mesmo conjunto</th></tr>
<tr><td>Divisão do público</td><td>Públicos separados aleatoriamente, sem sobreposição</td><td>A Meta escolhe quem vê qual anúncio</td></tr>
<tr><td>Distribuição de verba</td><td>Controlada e equivalente</td><td>Desigual (otimização favorece um)</td></tr>
<tr><td>Resultado</td><td>Vencedor com probabilidade estimada</td><td>Indício, não prova</td></tr>
<tr><td>Uso</td><td>Perguntas importantes (ângulo, oferta, formato, otimização)</td><td>Rotina de criativos, descoberta rápida</td></tr></table>
<p>Há também <b>testes de lift</b> (estudos de incrementalidade com grupo de controle que não vê anúncios), que medem quanto os anúncios <i>causam</i> de resultado — normalmente disponíveis para contas com mais investimento. Você verá incrementalidade no Módulo 3.</p>

<h3>O que vale a pena testar (por ordem de impacto típico)</h3>
<ol>
<li><b>Oferta</b> (avaliação gratuita × avaliação com raio-X incluso; frete grátis × desconto).</li>
<li><b>Ângulo criativo</b> (dor × desejo × objeção × prova).</li>
<li><b>Formato</b> (vídeo de especialista × depoimento × carrossel).</li>
<li><b>Local da conversão</b> (formulário × WhatsApp × landing page).</li>
<li><b>Evento/meta de otimização</b> (leads × leads de conversão).</li>
<li>Detalhes (cor, CTA, título) — só quando os grandes já foram explorados e há muito volume.</li>
</ol>

<h3>Tamanho de amostra: por que \"um dia\" não basta</h3>
<p>Resultados variam por acaso. Com poucos eventos, um anúncio pode parecer 40% melhor só por sorte. A calculadora em Funcionamento estima quantos cliques cada variação precisa para detectar uma diferença com confiança razoável. Regra prática: testes com menos de ~30–50 conversões por variação raramente são conclusivos; testes devem rodar pelo menos 7 dias para cobrir variações de dia da semana.</p>

<h3>Registro de aprendizados</h3>
<p>Todo teste vai para um <b>log de testes</b> do cliente: data, hipótese, variáveis, orçamento, resultado, confiança, decisão e o que aprendemos. Esse log é um ativo da agência e responde à pergunta que todo cliente faz: \"o que vocês aprenderam com o nosso dinheiro?\"</p>`,
 funcionamento: `
<h3>Como a ferramenta de Teste A/B divide o público</h3>
<p>Ao criar um teste A/B, a Meta separa aleatoriamente as pessoas elegíveis em grupos exclusivos; cada grupo vê só uma versão. A verba é dividida de forma equivalente e, ao final, a Meta calcula a <b>probabilidade</b> de cada versão ser a vencedora se o teste fosse repetido. Resultados com probabilidade baixa (ex.: 55%) significam empate prático.</p>
<h3>Erros estatísticos comuns</h3>
<ul>
<li><b>Espiar e parar cedo</b>: olhar o resultado todo dia e parar quando um lado \"ganha\" aumenta muito a chance de falso positivo.</li>
<li><b>Testar muitas variações ao mesmo tempo</b> com pouca verba: cada uma recebe pouca amostra.</li>
<li><b>Mudar o teste no meio</b>: editar anúncios ou orçamento invalida a comparação.</li>
<li><b>Ignorar a significância prática</b>: uma diferença estatisticamente real de 3% pode não valer o esforço; uma de 30% em custo por venda vale.</li>
</ul>`,
 tool: "abteste",
 diagrama: {tipo:"fluxo", titulo:"Ciclo de experimentação", nos:[["Pergunta de negócio","qual objeção mais pesa?"],["Hipótese","se X então Y porque Z"],["Desenho","variável, métrica, amostra, duração"],["Execução","sem edições"],["Leitura","efeito + confiança + custo"],["Decisão e registro","log de testes"]]},
 demo: {
  intro: "Criação de um teste A/B de ângulo criativo.",
  ambiente: "Gerenciador de Anúncios · Teste A/B (simulado)",
  passos: [
   {tela:"Campanha · Teste A/B", campos:[["Tipo","Teste A/B ativado"],["Variável","Criativo",true],["Versão A","VID-MEDO-DOR-V1"],["Versão B","VID-PRECO-PARCELAS-V1"]], narracao:"Uma variável: só o criativo muda. Público, orçamento, posicionamento e evento ficam iguais."},
   {tela:"Teste A/B · Métrica e duração", campos:[["Métrica principal","Custo por lead",true],["Duração","14 dias"],["Orçamento","R$ 120/dia (R$ 60 por versão)"],["Hipótese registrada","Medo de dor reduz custo por agendamento ≥ 20%"]], narracao:"Métrica e duração definidas antes. Como a métrica de agendamento vem do CRM, vamos avaliá-la junto no relatório."},
   {tela:"Resultado do teste (14 dias)", campos:[["Versão A","62 leads · CPL R$ 27,10"],["Versão B","71 leads · CPL R$ 23,66"],["Probabilidade de B vencer (CPL)","81%",true]], narracao:"B ganhou em CPL com 81% de probabilidade: indício razoável, não certeza absoluta."},
   {tela:"Cruzamento com CRM", campos:[["A: agendamentos","27 (44%) · custo por agendamento R$ 62"],["B: agendamentos","17 (24%) · custo por agendamento R$ 99",true],["Decisão","Escalar ângulo A; registrar aprendizado no log"]], narracao:"Pelo custo por agendamento (métrica de negócio), A é melhor. Por isso a métrica de decisão final deve ser a mais próxima da receita."}
  ],
  videos: [{t:"Central de Ajuda — Teste A/B e estudos de lift", url:"https://www.facebook.com/business/help", nota:"Pesquise \"Teste A/B\" e \"conversion lift\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Hipóteses boas e ruins", html:`<table><tr><th>Ruim</th><th>Boa</th></tr><tr><td>\"Testar criativos novos\"</td><td>\"Se mostrarmos o processo em 3D (mecanismo), o custo por agendamento cai 20%, porque pacientes temem o desconhecido.\"</td></tr><tr><td>\"Ver se o público de interesse funciona\"</td><td>\"Se usarmos semelhante 1% de pacientes que fecharam como sugestão, a taxa lead→agendamento sobe de 25% para 32%.\"</td></tr></table>`},
  {t:"Exemplo 2 — O teste que acabou cedo demais", html:`<p>No 2º dia, a versão B tinha 9 leads a R$ 14 e a A 4 leads a R$ 31. O gestor pausou A. Na semana seguinte, B estabilizou em R$ 26 — o \"vencedor\" era ruído. Com 4 e 9 eventos, qualquer diferença é estatisticamente frágil.</p>`},
  {t:"Exemplo 3 — Log de testes", html:`<pre>#  Data       Hipótese                         Variável   Métrica         Resultado              Decisão
07 2026-11-03 Ângulo dor > preço (agend.)      Criativo   Custo/agendam.  A R$ 62 × B R$ 99 (81%) Escalar A
08 2026-11-20 Maior intenção > volume          Formulário Custo/agendam.  Em andamento            —</pre>`}
 ],
 guiada: {
  intro: "Planeje (sem publicar) um teste A/B completo.",
  passos: [
   "Escolha uma pergunta de negócio para a clínica fictícia e escreva a hipótese no formato \"Se... então... porque...\".",
   "Defina variável, métrica de decisão e métricas de apoio.",
   "Use a calculadora para estimar cliques e orçamento necessários; ajuste a hipótese se o orçamento não comportar.",
   "No laboratório, crie o teste A/B em rascunho com duração e orçamento definidos.",
   "Crie a planilha de log de testes com as colunas do Exemplo 3 e registre o seu teste."
  ],
  check: [
   "Hipótese escrita no formato correto",
   "Variável e métricas definidas",
   "Amostra e orçamento estimados",
   "Teste A/B criado em rascunho",
   "Log de testes criado"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de cosméticos naturais (ticket R$ 140, CPA atual R$ 38, ~70 compras/semana, verba R$ 400/dia) quer testar ao mesmo tempo: 3 novos criativos, frete grátis acima de R$ 150, público de semelhantes e um novo texto de botão.",
  tarefa: "Monte o roteiro de testes do próximo mês: priorize, escreva as hipóteses, defina a ordem, a ferramenta (Teste A/B ou rotina dentro do conjunto), a métrica de decisão, orçamento e duração de cada teste, e explique ao cliente por que não dá para testar tudo de uma vez.",
  criterios: [
   "Prioriza por impacto esperado (oferta e ângulo antes de botão)",
   "Hipóteses no formato Se/então/porque com efeito esperado",
   "Uma variável por teste e escolha justificada de ferramenta",
   "Estimativa de amostra/orçamento/duração coerente com ~70 compras/semana",
   "Regras de decisão e registro no log"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA como \"estatístico de bolso\" e confira os números.",
  prompt: "Tenho dois anúncios. A: 4.000 cliques, 120 conversões. B: 4.100 cliques, 150 conversões. A diferença na taxa de conversão é estatisticamente significativa a 95%? Mostre o cálculo (teste de duas proporções) e explique em linguagem simples o que significa.",
  validar: [
   "Taxas: A = 3,0%, B = 3,66%. Confira se a IA calculou o mesmo.",
   "Verifique o valor de z (≈ 1,66) e a conclusão (não significativo a 95%, bilateral). Se a IA disser que é significativo, peça para refazer.",
   "Reflita: mesmo sem significância, que decisão prática você tomaria?"
  ],
  armadilha: "IAs às vezes erram contas de estatística com confiança. Sempre refaça em planilha ou calculadora."
 },
 agencia: {
  intro: "Avalie como a agência testa hoje (com autorização).",
  tarefas: [
   "Levante os últimos testes feitos em 1 cliente: havia hipótese? métrica definida? duração?",
   "Verifique se existe registro de aprendizados.",
   "Proponha um modelo de log de testes para a agência."
  ],
  entregavel: "modelo de log de testes + 3 hipóteses priorizadas para o cliente analisado."
 },
 erros: [
  ["Mudar várias variáveis ao mesmo tempo", "Não dá para saber o que causou o resultado. Uma variável por teste."],
  ["Parar o teste no 2º dia", "Ruído estatístico. Defina duração e amostra mínimas antes."],
  ["Decidir por CTR ou CPL quando o negócio é venda", "Use a métrica mais próxima da receita com volume suficiente."],
  ["Testar detalhes cosméticos com pouca verba", "Diferenças pequenas exigem amostras enormes. Teste grandes alavancas."],
  ["Não registrar o aprendizado", "O conhecimento se perde e testes se repetem. Mantenha o log."]
 ],
 glossario: [
  ["Hipótese","Afirmação testável: se fizermos X, esperamos Y, porque Z."],
  ["Teste A/B","Experimento com públicos aleatórios e exclusivos para comparar versões que diferem em uma variável."],
  ["Significância estatística","Grau de confiança de que a diferença observada não é fruto do acaso."],
  ["Tamanho de amostra","Quantidade de observações necessária para detectar um efeito com confiança."],
  ["Efeito mínimo detectável","Menor diferença que o teste foi desenhado para detectar."],
  ["Teste de lift (incrementalidade)","Experimento com grupo de controle que mede o resultado causado pelos anúncios."],
  ["Log de testes","Registro histórico de hipóteses, resultados e decisões."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.blueprint],
 quiz: [
  {n:1, q:"O que garante a ferramenta de Teste A/B que a comparação dentro do mesmo conjunto não garante?", o:["Mais impressões","Públicos aleatórios e exclusivos com verba equivalente","CPM menor","Aprovação mais rápida"], c:1, e:"No mesmo conjunto, a otimização escolhe quem vê cada anúncio; no Teste A/B a divisão é controlada."},
  {n:2, q:"Qual é uma hipótese bem formulada?", o:["Testar novos criativos","Se usarmos depoimentos em vídeo, o custo por agendamento cai 20% porque a principal barreira é confiança","Ver o que acontece com Reels","Aumentar o CTR"], c:1, e:"Tem ação, efeito esperado mensurável e justificativa."},
  {n:2, q:"Por que um teste deveria rodar pelo menos 7 dias?", o:["Exigência da Meta","Para cobrir variações por dia da semana e acumular amostra","Para gastar o orçamento","Para sair da política"], c:1, e:"Comportamento varia ao longo da semana; poucos dias distorcem o resultado."},
  {n:3, q:"Versão B tem CPL 15% menor (probabilidade 81%), mas custo por agendamento 60% maior. Qual decisão?", o:["Escalar B pelo CPL","Escalar A, pois a métrica de negócio (agendamento) é melhor","Pausar as duas","Repetir o teste com outro público"], c:1, e:"A decisão deve seguir a métrica mais próxima da receita."},
  {n:1, q:"O que mede um teste de lift?", o:["CTR","O resultado incremental causado pelos anúncios, comparando com grupo de controle","Frequência","Qualidade do criativo"], c:1, e:"Lift mede causalidade, não apenas correlação."},
  {n:3, q:"Com 70 compras/semana, você quer testar 6 variações de cor do botão. Qual o problema?", o:["Nenhum","Amostra insuficiente por variação para detectar diferenças pequenas; priorize alavancas maiores","A Meta não permite","Viola política"], c:1, e:"Diferenças pequenas exigem amostras enormes; o teste não seria conclusivo."}
 ]
};

/* ============================ AULA 11 ============================ */
PA.lessons["m1-l11"] = {
 porque: "a maior parte do tempo de um gestor é análise: entender o que aconteceu, por quê e o que fazer. Quem domina relatórios, atribuição e diagnóstico consegue defender decisões diante do cliente e do gestor — e evita conclusões erradas que custam caro.",
 objetivos: [
  "Montar colunas personalizadas e usar detalhamentos (idade, posicionamento, região, horário, criativo).",
  "Explicar janelas de atribuição e por que os números da Meta diferem do GA4 e do CRM.",
  "Aplicar um método de diagnóstico em árvore (CPM → CTR → taxa de conversão → qualidade).",
  "Usar histórico de alterações, Qualidade da conta e relatórios para construir um relatório semanal."
 ],
 fundamentos: `
<h3>Colunas que todo gestor deve ter</h3>
<table><tr><th>Grupo</th><th>Colunas</th></tr>
<tr><td>Entrega</td><td>Veiculação, valor gasto, alcance, impressões, frequência, CPM</td></tr>
<tr><td>Resposta</td><td>Cliques no link, CTR (taxa de cliques no link), CPC (custo por clique no link), visualizações da página de destino</td></tr>
<tr><td>Conversão</td><td>Resultados, custo por resultado, leads, compras, valor de conversão, ROAS</td></tr>
<tr><td>Vídeo/criativo</td><td>Visualizações de 3 s, ThruPlays, reproduções até 25/50/75/95%</td></tr>
<tr><td>Diagnóstico</td><td>Rankings de qualidade, engajamento e conversão</td></tr>
<tr><td>Configuração</td><td>Configuração de atribuição, orçamento, estratégia de lance</td></tr></table>
<p>Salve como predefinição (\"Padrão agência — leads\"). Atenção: <b>Cliques (todos)</b> inclui curtidas, expansões e cliques no perfil; para tráfego use <b>cliques no link</b>.</p>

<h3>Detalhamentos (breakdowns)</h3>
<p>Detalhamentos mostram o desempenho por idade, gênero, posicionamento, região, plataforma, dispositivo, horário e mídia dinâmica. Use para <b>entender</b>, não para micro-segmentar: \"mulheres 45–54 têm CPL 30% menor\" pode inspirar um criativo, mas restringir o público quase sempre reduz o volume total e aumenta custos.</p>

<h3>Atribuição: quem levou o crédito?</h3>
<p>A Meta atribui uma conversão a um anúncio se a pessoa <b>clicou</b> nele dentro de uma janela (padrão: 7 dias) ou <b>visualizou</b> dentro de outra (padrão: 1 dia) — com variações como visualização engajada para vídeo. Consequências:</p>
<ul>
<li>A Meta conta conversões de quem viu o anúncio e depois buscou a marca no Google. O Google Ads também pode contar a mesma venda. <b>Plataformas somadas costumam reportar mais conversões do que realmente existem.</b></li>
<li>O GA4, por padrão, atribui com outro modelo e só enxerga quem visitou o site com cookies; tende a dar menos crédito à Meta (especialmente a visualizações).</li>
<li>O CRM mostra a verdade do negócio, mas só sabe a origem se você levar UTMs/IDs até ele.</li>
</ul>
<div class="callout"><p><b>Postura profissional:</b> use a Meta para otimizar dentro da Meta; use o CRM (e testes de incrementalidade) para decidir quanto investir em cada canal. Nunca some conversões de plataformas para reportar resultado ao cliente.</p></div>

<h3>Atraso nos dados</h3>
<p>Conversões são atribuídas à data da impressão/clique e podem chegar dias depois (principalmente compras de ciclo longo e eventos do CRM). Os números dos últimos dias \"sobem\" com o tempo. Evite decisões com base em ontem; analise janelas de 7, 14 e 28 dias.</p>

<h3>A árvore de diagnóstico</h3>
<pre>Custo por resultado piorou?
 ├─ CPM subiu?            → leilão/sazonalidade, público pequeno, qualidade do anúncio, frequência
 ├─ CTR (link) caiu?      → fadiga criativa, gancho fraco, mensagem desalinhada
 ├─ Taxa de conversão caiu? → página/formulário, oferta, velocidade, rastreamento quebrado
 └─ Volume ok mas qualidade caiu? → formulário fácil demais, posicionamentos, otimização para volume</pre>
<p>Relação útil: <code>Custo por resultado = CPM ÷ (1000 × CTR × taxa de conversão)</code>. Se você sabe qual fator mudou, sabe onde agir.</p>`,
 funcionamento: `
<h3>Como o Gerenciador calcula e exibe</h3>
<p>Os números são agregados no fuso da conta, atribuídos pela configuração de atribuição do conjunto e podem ser <b>estimados</b> (alcance e algumas métricas de conversão em iOS são modelados). Quando aparecer o símbolo de estimativa, trate como aproximação.</p>
<h3>Ferramentas de investigação</h3>
<ul>
<li><b>Histórico de alterações</b>: quem mudou o quê e quando — essencial para correlacionar quedas a edições.</li>
<li><b>Comparar períodos</b>: escolha datas e ative \"comparar\" para ver variações percentuais.</li>
<li><b>Qualidade da conta</b>: anúncios reprovados, restrições e limites.</li>
<li><b>Relatórios de anúncios</b>: tabelas dinâmicas personalizadas, agendamento de envio por e-mail e exportação.</li>
<li><b>Gerenciador de Eventos</b>: verifique se o volume de eventos caiu (rastreamento quebrado imita \"campanha ruim\").</li>
</ul>
<h3>Relatório semanal: estrutura</h3>
<ol><li>Resultado de negócio (leads qualificados, agendamentos, vendas) e custo por resultado de negócio.</li><li>Comparação com meta e com período anterior.</li><li>Diagnóstico: o que explica a variação (árvore).</li><li>Aprendizados de testes.</li><li>Ações da próxima semana com responsável.</li></ol>`,
 tool: "metricas",
 diagrama: {tipo:"arvore", titulo:"Árvore de diagnóstico do custo por resultado", niveis:[
  [["Custo por resultado","subiu 30%"]],
  [["CPM","leilão · público · qualidade"],["CTR (link)","criativo · fadiga · mensagem"],["Taxa de conversão","página · formulário · oferta · rastreamento"],["Qualidade do lead","formulário · posicionamento · otimização"]],
  [["Ação","uma mudança por vez, registrada no histórico"]]
 ]},
 demo: {
  intro: "Investigação de uma queda de desempenho usando colunas, comparação e detalhamentos.",
  ambiente: "Gerenciador de Anúncios · Relatórios (simulado)",
  passos: [
   {tela:"Colunas · Predefinição \"Padrão agência — leads\"", campos:[["Entrega","Gasto · Alcance · Frequência · CPM"],["Resposta","Cliques no link · CTR (link) · CPC (link)"],["Conversão","Leads · Custo por lead",true],["Diagnóstico","Rankings de relevância"]], narracao:"Predefinição de colunas salva para todos os clientes de leads."},
   {tela:"Comparar: últimos 7 dias × 7 dias anteriores", campos:[["Custo por lead","R$ 21,40 → R$ 29,80 (+39%)",true],["CPM","R$ 24,10 → R$ 25,00 (+4%)"],["CTR (link)","1,52% → 1,49% (−2%)"],["Taxa de conversão (lead/clique)","7,4% → 5,6% (−24%)"]], narracao:"CPM e CTR quase estáveis; a taxa de conversão caiu 24%. O problema está depois do clique."},
   {tela:"Histórico de alterações", campos:[["Dia 14","Formulário trocado para FORM-V3 (adicionadas 3 perguntas abertas)",true],["Dia 14","Editado por: estagiário"]], narracao:"O histórico mostra que o formulário ganhou 3 perguntas abertas no dia em que a conversão caiu."},
   {tela:"Detalhamento por posicionamento", campos:[["Feed Instagram","Taxa de conversão 6,8%"],["Reels","Taxa de conversão 4,1%",true],["Stories","Taxa de conversão 5,2%"]], narracao:"A queda é maior em Reels (mobile, menos paciência para perguntas abertas). Hipótese reforçada: atrito no formulário."},
   {tela:"Plano de ação", campos:[["Ação 1","Voltar para 2 perguntas de múltipla escolha (FORM-V4)",true],["Métrica","Taxa de conversão e % de agendamentos em 7 dias"],["Registro","Log de alterações + comunicado ao cliente"]], narracao:"Uma ação, ligada à causa, com métrica de acompanhamento e registro."}
  ],
  videos: [{t:"Central de Ajuda — relatórios, detalhamentos e configuração de atribuição", url:"https://www.facebook.com/business/help", nota:"Pesquise \"configuração de atribuição\" e \"detalhamentos\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Meta 140, Google 95, CRM 150 vendas", html:`<p>Uma loja fictícia: Meta reporta 140 compras, Google Ads 95, GA4 atribui 60 à Meta e 80 ao Google; a loja teve 150 vendas totais. Por quê? Meta conta visualizações e cliques de 7 dias; Google conta seus cliques; muitas vendas passaram pelos dois; GA4 usa outro modelo e perde quem bloqueia cookies. A resposta profissional: total real = 150; parte vem de orgânico/direto; para alocar verba, olhe tendências e faça testes de incrementalidade.</p>`},
  {t:"Exemplo 2 — \"A campanha caiu\" mas foi o rastreamento", html:`<p>Leads despencaram 70% de um dia para outro em todas as campanhas, com CTR estável. No Gerenciador de Eventos, o evento Lead parou de chegar: o site havia mudado o formulário e a página de obrigado deixou de existir. O CRM mostrava leads normais. A Meta estava otimizando sem sinal — correção urgente do rastreamento.</p>`},
  {t:"Exemplo 3 — Relatório semanal em 5 linhas", html:`<pre>Resultado: 46 agendamentos (meta 40) · custo por agendamento R$ 79 (meta R$ 90) ✔
Variação: CPL +8% (CPM sazonal +10%), taxa lead→agendamento +6 p.p. (novo formulário)
Diagnóstico: CTR estável; fadiga começando no VID-MEDO-DOR (freq. 3,1)
Testes: Teste #8 (maior intenção) concluído — vencedor, aplicado
Próxima semana: 2 criativos novos do ângulo "mecanismo 3D"; revisar SLA de sábado</pre>`}
 ],
 guiada: {
  intro: "Use dados de uma conta com histórico (agência, com autorização somente leitura) ou os dados fictícios da calculadora.",
  passos: [
   "Crie e salve uma predefinição de colunas para campanhas de leads.",
   "Compare os últimos 7 dias com os 7 anteriores e anote as variações de CPM, CTR, taxa de conversão e custo por resultado.",
   "Aplique os detalhamentos por posicionamento e por idade e anote 2 observações.",
   "Abra o histórico de alterações e relacione alguma mudança a uma variação.",
   "Escreva um relatório semanal de 5 linhas no formato do Exemplo 3."
  ],
  check: [
   "Predefinição de colunas criada",
   "Comparação de períodos feita e anotada",
   "Detalhamentos aplicados com observações",
   "Histórico de alterações consultado",
   "Relatório semanal escrito"
  ]
 },
 independente: {
  cenario: "Dados fictícios de uma campanha de leads de uma escola de idiomas — Semana 1: gasto R$ 2.100, impressões 98.000, cliques no link 1.570, leads 105, matrículas (CRM) 9. Semana 2: gasto R$ 2.150, impressões 81.000, cliques no link 1.020, leads 70, matrículas 8. Frequência subiu de 1,9 para 3,4. Nenhuma alteração no histórico.",
  tarefa: "Calcule CPM, CTR, CPC, taxa de conversão, CPL e custo por matrícula das duas semanas (use a calculadora). Aplique a árvore de diagnóstico, identifique a causa mais provável, proponha ações priorizadas e escreva o relatório para o cliente.",
  criterios: [
   "Cálculos corretos das métricas nas duas semanas",
   "Identifica que CPM subiu e CTR caiu com frequência alta (fadiga) e que a taxa de conversão ficou estável",
   "Observa que o custo por matrícula variou menos que o CPL e discute volume pequeno de matrículas",
   "Propõe ações ligadas à causa (novos criativos, ampliar público) com métrica de acompanhamento",
   "Relatório claro com resultado de negócio primeiro"
  ],
  min: 550
 },
 ia: {
  intro: "Peça à IA para analisar os dados da prática independente e compare com a sua análise.",
  prompt: "Analise estes dados de campanha de leads (cole os números da prática independente). Calcule CPM, CTR, CPC, taxa de conversão, CPL e custo por matrícula. Diga qual etapa do funil piorou e por quê, e proponha 3 ações priorizadas. Seja explícito sobre o que os dados NÃO permitem concluir.",
  validar: [
   "Confira cada cálculo com a calculadora da aula.",
   "A IA identificou fadiga (frequência + CTR) ou culpou algo sem evidência (ex.: \"o algoritmo\")?",
   "Ela reconheceu que 9 × 8 matrículas é volume pequeno para conclusões firmes?",
   "Compare as ações propostas com as suas."
  ],
  armadilha: "IAs tendem a dar explicações genéricas (\"mudanças no algoritmo\", \"sazonalidade\") sem conferir os números. Exija o raciocínio pela árvore."
 },
 agencia: {
  intro: "Produza um relatório real (com autorização) para 1 cliente.",
  tarefas: [
   "Monte o relatório semanal no formato aprendido, com resultado de negócio vindo do CRM quando houver.",
   "Inclua comparação com o período anterior e diagnóstico pela árvore.",
   "Revise com o gestor antes de qualquer envio ao cliente."
  ],
  entregavel: "relatório semanal de 1 página + registro das métricas em planilha."
 },
 erros: [
  ["Usar \"Cliques (todos)\" para tráfego", "Inclui interações que não são visita. Use cliques no link e CTR (link)."],
  ["Somar conversões de Meta e Google", "Dupla contagem. Use o CRM/total real e entenda a atribuição de cada plataforma."],
  ["Decidir com dados de ontem", "Conversões chegam com atraso. Use janelas de 7+ dias."],
  ["Micro-segmentar com base em detalhamentos", "Reduz volume e aumenta custo. Use para inspirar criativos e mensagens."],
  ["Diagnosticar campanha sem checar rastreamento", "Rastreamento quebrado imita queda de desempenho. Verifique o Gerenciador de Eventos."],
  ["Relatório só com métricas de mídia", "Cliente quer resultado de negócio. Comece por agendamentos/vendas."]
 ],
 glossario: [
  ["Configuração de atribuição","Janelas de clique/visualização usadas para atribuir conversões aos anúncios (padrão 7 dias clique, 1 dia visualização)."],
  ["Detalhamento","Divisão do relatório por dimensão (idade, posicionamento, região, horário...)."],
  ["Cliques no link","Cliques que levam ao destino do anúncio."],
  ["CTR (link)","Cliques no link ÷ impressões."],
  ["Histórico de alterações","Registro de edições na conta, com autor e data."],
  ["Qualidade da conta","Área que mostra reprovações, restrições e problemas de integridade."],
  ["Dupla contagem","Mesma conversão reportada por mais de uma plataforma."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.blueprint, META_DOCS.eventos],
 quiz: [
  {n:1, q:"Qual a configuração de atribuição padrão mais comum na Meta?", o:["1 dia clique","7 dias após o clique e 1 dia após a visualização","28 dias visualização","Último clique do GA4"], c:1, e:"7 dias clique e 1 dia visualização é o padrão."},
  {n:2, q:"CPM e CTR estáveis, taxa de conversão caiu 24%. Onde investigar?", o:["Criativo","Depois do clique: formulário, página, oferta ou rastreamento","Leilão","Orçamento"], c:1, e:"Pela árvore, a etapa que mudou foi a conversão pós-clique."},
  {n:2, q:"CPM R$ 20, CTR 1%, taxa de conversão 10%. Qual o custo por resultado?", o:["R$ 2","R$ 20","R$ 200","R$ 0,20"], c:1, e:"20 ÷ (1000 × 0,01 × 0,10) = R$ 20."},
  {n:1, q:"Por que Meta + Google costumam reportar mais vendas que o total real?", o:["Erro de cobrança","Cada plataforma atribui pelas próprias regras e uma mesma venda pode ser contada por ambas","O GA4 duplica","Por causa do fuso"], c:1, e:"Atribuições independentes geram sobreposição."},
  {n:3, q:"Leads caíram 70% em todas as campanhas de um dia para o outro, com CTR estável. Primeira verificação?", o:["Pausar tudo","Conferir no Gerenciador de Eventos se o evento continua chegando (rastreamento)","Trocar criativos","Aumentar orçamento"], c:1, e:"Queda brusca e generalizada com CTR estável sugere rastreamento quebrado."},
  {n:2, q:"O detalhamento mostra CPL menor para 45–54 anos. Melhor uso dessa informação?", o:["Restringir o público a 45–54","Inspirar criativos e mensagens para esse grupo, mantendo o público amplo","Excluir menores de 45","Ignorar"], c:1, e:"Restringir costuma reduzir volume e elevar custos; use como insight criativo."},
  {n:1, q:"Onde descobrir quem alterou um conjunto e quando?", o:["Biblioteca de Anúncios","Histórico de alterações","Qualidade da conta","Central de Leads"], c:1, e:"O histórico de alterações registra edições, autor e data."}
 ]
};

/* ============================ AULA 12 ============================ */
PA.lessons["m1-l12"] = {
 porque: "otimizar e escalar sem destruir a eficiência é o que o cliente mais valoriza: crescer o resultado com previsibilidade. Exige método (regras, ritmo, sinais de saturação) e não \"duplicar o que deu certo\".",
 objetivos: [
  "Montar uma rotina de otimização diária, semanal e mensal com critérios objetivos.",
  "Estruturar remarketing proporcional ao tamanho dos públicos e ao ciclo de compra.",
  "Escalar vertical e horizontalmente, reconhecendo sinais de retorno decrescente.",
  "Usar regras automatizadas com segurança e conhecer campanhas Advantage+ de vendas."
 ],
 fundamentos: `
<h3>Rotina de otimização</h3>
<table><tr><th>Frequência</th><th>O que verificar</th><th>Ações típicas</th></tr>
<tr><td>Diária (10–15 min)</td><td>Gasto vs. orçamento, veiculação, reprovações, eventos chegando, anomalias</td><td>Corrigir problemas técnicos; <b>não</b> mexer em desempenho por oscilação de 1 dia</td></tr>
<tr><td>Semanal</td><td>Custo por resultado de negócio, árvore de diagnóstico, fadiga, testes</td><td>Pausar anúncios ruins com dados suficientes, subir criativos, ajustar orçamento</td></tr>
<tr><td>Mensal</td><td>Meta × realizado, unit economics, estrutura, aprendizados</td><td>Rever estratégia, oferta, alocação entre canais, plano de testes</td></tr></table>

<h3>Critérios objetivos para pausar e escalar</h3>
<p>Defina antes, por cliente, com base no CPA alvo:</p>
<ul>
<li><b>Pausar anúncio</b>: gastou ≥ 2× o CPA alvo sem resultado, ou custo por resultado ≥ 1,5× o alvo após volume mínimo (ex.: 10 resultados).</li>
<li><b>Manter</b>: entre 1× e 1,3× o alvo — acompanhar.</li>
<li><b>Escalar</b>: ≤ 0,8× o alvo de forma estável por 7+ dias, com qualidade (CRM) mantida.</li>
</ul>

<h3>Escala vertical x horizontal</h3>
<ul>
<li><b>Vertical</b>: aumentar o orçamento do que funciona. Faça em degraus (ex.: 20–30% a cada 2–3 dias) observando o custo marginal. Com orçamento da campanha Advantage, aumente na campanha.</li>
<li><b>Horizontal</b>: ampliar o alcance com novos criativos/ângulos, novos locais de conversão, novas regiões, novos produtos ou novos canais (Google, YouTube).</li>
<li><b>Controle de custo ao escalar</b>: meta de custo por resultado ou ROAS mínimo ajudam a crescer sem deixar o CPA disparar (a entrega pode ficar limitada se a meta for apertada).</li>
</ul>
<div class="callout warn"><p><b>Retorno decrescente:</b> o 1º real investido alcança as pessoas mais propensas; os seguintes, pessoas cada vez menos propensas. Olhe o <b>custo marginal</b>: se você aumentou R$ 1.000 e ganhou 10 leads a mais, esses leads custaram R$ 100 cada, mesmo que o CPL médio pareça R$ 35.</p></div>

<h3>Remarketing com critério</h3>
<ul>
<li>Janelas pelo ciclo de compra: e-commerce de baixo ticket (7–14 dias); serviços de alto ticket (30–90 dias); B2B (90–180 dias).</li>
<li>Mensagens por etapa: quem viu o serviço (prova social, objeções); quem iniciou checkout (garantia, frete, urgência legítima); quem virou lead e não fechou (convite, conteúdo de confiança — com cuidado de frequência).</li>
<li>Em contas com público Advantage+, parte do \"remarketing\" já acontece automaticamente. Avalie se uma campanha separada traz <b>resultado incremental</b> ou só canibaliza.</li>
<li>Controle de frequência explícito está disponível em campanhas de alcance; nas demais, controle com verba e tamanho de público.</li>
</ul>

<h3>Campanhas Advantage+ de vendas</h3>
<p>Para e-commerce com rastreamento sólido, as campanhas Advantage+ de vendas automatizam público, posicionamento e criativos em uma estrutura simplificada, com controles como orçamento para clientes existentes. Funcionam melhor com catálogo, volume de compras e diversidade criativa. Você mantém o controle via criativos, oferta, orçamento e exclusões permitidas.</p>

<h3>Regras automatizadas</h3>
<p>Regras executam ações quando condições acontecem (ex.: pausar anúncio com gasto > R$ 150 e 0 leads nos últimos 3 dias; enviar notificação se CPL > R$ 40). Use com parcimônia, sempre com notificação, janelas de dados suficientes e revisão humana. Regras mal configuradas podem pausar campanhas boas em dias ruins.</p>`,
 funcionamento: `
<h3>Por que o custo sobe ao escalar</h3>
<p>Com mais orçamento, o sistema precisa vencer mais leilões no mesmo público: entra em leilões mais disputados (CPM maior) e alcança pessoas com menor taxa de ação estimada (conversão menor). O conjunto também pode voltar ao aprendizado com aumentos bruscos. Criativos novos ampliam o \"estoque\" de pessoas com alta probabilidade de resposta — por isso a escala horizontal via criativos costuma ser mais sustentável.</p>
<h3>Leitura de saturação</h3>
<ul><li>Frequência crescente com alcance estagnado.</li><li>CPM subindo sem mudança de mercado.</li><li>CTR caindo nos mesmos anúncios.</li><li>Custo marginal muito acima do custo médio.</li></ul>`,
 diagrama: {tipo:"fluxo", titulo:"Decisão semanal de otimização", nos:[["Dados de 7+ dias","incluindo CRM"],["Custo por resultado vs alvo","≤0,8 · 0,8–1,3 · ≥1,5"],["Diagnóstico","árvore CPM/CTR/CVR/qualidade"],["Ação","pausar · manter · escalar · novo criativo"],["Registro","histórico + comunicado"]]},
 demo: {
  intro: "Escala gradual e criação de uma regra automatizada de proteção.",
  ambiente: "Gerenciador de Anúncios (simulado)",
  passos: [
   {tela:"Campanha · Desempenho 14 dias", campos:[["Custo por agendamento","R$ 62 (alvo R$ 90) — 0,69× do alvo",true],["Frequência","1,8"],["Qualidade CRM","44% dos leads agendam (estável)"]], narracao:"Abaixo de 0,8× o alvo, estável e com qualidade: critério de escala atendido."},
   {tela:"Orçamento da campanha", campos:[["Atual","R$ 150/dia"],["Novo (degrau 1)","R$ 185/dia (+23%)",true],["Próxima revisão","Em 3 dias"]], narracao:"Aumento em degrau. Depois de 3 dias, avaliamos o custo marginal antes do próximo passo."},
   {tela:"Análise do custo marginal (após 3 dias)", campos:[["Gasto adicional","R$ 105"],["Agendamentos adicionais","1,4/dia → custo marginal ≈ R$ 75",true],["Decisão","Manter degrau; subir novos criativos antes do próximo aumento"]], narracao:"Custo marginal ainda abaixo do alvo, mas subindo. A escala horizontal (criativos) vem antes do próximo degrau."},
   {tela:"Regras · Criar regra", campos:[["Aplicar a","Anúncios ativos da campanha"],["Condição","Valor gasto > R$ 180 E leads = 0 nos últimos 3 dias",true],["Ação","Desativar anúncio + notificar por e-mail"],["Frequência","Uma vez por dia"]], narracao:"Regra de proteção com janela de 3 dias e notificação. Revise semanalmente o que a regra fez."}
  ],
  videos: [{t:"Central de Ajuda — regras automatizadas e campanhas Advantage+ de vendas", url:"https://www.facebook.com/business/help", nota:"Pesquise \"regras automatizadas\" e \"Advantage+ sales\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Duplicar para escalar", html:`<p>O gestor duplicou o conjunto vencedor 5 vezes (mesmo público, mesmos anúncios). Resultado: os 6 conjuntos competiram no mesmo leilão, todos voltaram ao aprendizado e o CPA subiu 45%. A escala correta seria aumentar o orçamento gradualmente e ampliar criativos.</p>`},
  {t:"Exemplo 2 — Custo marginal", html:`<table><tr><th>Orçamento/dia</th><th>Leads/dia</th><th>CPL médio</th><th>CPL marginal</th></tr><tr><td>R$ 200</td><td>10</td><td>R$ 20</td><td>—</td></tr><tr><td>R$ 300</td><td>13</td><td>R$ 23</td><td>R$ 33</td></tr><tr><td>R$ 400</td><td>15</td><td>R$ 27</td><td>R$ 50</td></tr></table><p>Se o CPL máximo do negócio é R$ 40, o degrau de R$ 400 já compra leads a R$ 50 na margem — prejuízo escondido na média.</p>`},
  {t:"Exemplo 3 — Matriz de remarketing de uma clínica", html:`<table><tr><th>Público</th><th>Janela</th><th>Mensagem</th><th>Verba</th></tr><tr><td>Viu página de implantes</td><td>30 d</td><td>Objeção de dor (vídeo da dentista)</td><td>R$ 10/dia</td></tr><tr><td>Engajou no IG</td><td>60 d</td><td>Depoimentos</td><td>R$ 8/dia</td></tr><tr><td>Lead que não agendou</td><td>45 d</td><td>Convite para avaliação + formas de pagamento</td><td>R$ 6/dia</td></tr></table>`}
 ],
 guiada: {
  intro: "Crie os instrumentos de otimização para a clínica fictícia.",
  passos: [
   "Escreva a rotina diária/semanal/mensal da clínica em um documento (checklist).",
   "Defina os critérios numéricos de pausar/manter/escalar a partir de um custo por agendamento alvo de R$ 90.",
   "No laboratório, crie (sem ativar) uma regra automatizada de proteção com notificação.",
   "Monte uma tabela de custo marginal com dados fictícios de 4 degraus de orçamento.",
   "Desenhe a matriz de remarketing com públicos, janelas, mensagens e verba proporcional."
  ],
  check: [
   "Rotina de otimização documentada",
   "Critérios de pausar/manter/escalar definidos",
   "Regra automatizada criada em rascunho",
   "Tabela de custo marginal montada",
   "Matriz de remarketing desenhada"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de suplementos com campanha de vendas a R$ 500/dia tem CPA de R$ 45 (CPA alvo R$ 60, margem permite até R$ 75). O dono quer \"triplicar o faturamento no próximo mês\". Frequência 2,1; 6 anúncios ativos, sendo 2 responsáveis por 80% das vendas; público de remarketing (30 d) com 18.000 pessoas.",
  tarefa: "Escreva o plano de escala de 4 semanas: degraus de orçamento, critérios de avanço/recuo, plano criativo (escala horizontal), papel do remarketing, uso de meta de custo/ROAS, riscos e como você vai comunicar ao dono expectativas realistas (com números de custo marginal).",
  criterios: [
   "Degraus graduais com critérios numéricos de avanço e recuo",
   "Plano criativo com novos ângulos/formatos antes ou junto da escala",
   "Considera custo marginal e retorno decrescente com exemplo numérico",
   "Define uso (ou não) de meta de custo/ROAS e justifica",
   "Expectativa realista: explica por que triplicar verba não triplica vendas"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para criar regras automatizadas e encontre os riscos.",
  prompt: "Crie 5 regras automatizadas para o Gerenciador de Anúncios da Meta para uma conta de leads com CPL alvo de R$ 30, incluindo proteção de gasto, alerta de fadiga e escala. Para cada regra: condição, janela de tempo, ação e frequência de verificação.",
  validar: [
   "Alguma regra usa janela curta demais (ex.: \"hoje\") e pode pausar algo bom por oscilação?",
   "Alguma regra aumenta orçamento automaticamente em degraus grandes? Isso reinicia aprendizado.",
   "As regras têm notificação para revisão humana?",
   "Reescreva as 2 regras mais arriscadas."
  ],
  armadilha: "Regras de escala automática agressivas (\"aumentar 50% se CPL < 30 hoje\") são populares em conteúdo de internet e frequentemente destroem a eficiência."
 },
 agencia: {
  intro: "Aplique a rotina em 1 cliente (com autorização).",
  tarefas: [
   "Execute a rotina semanal e registre o que encontrou.",
   "Calcule o custo marginal do último aumento de orçamento (se houve).",
   "Proponha 1 ação de escala horizontal (novo ângulo/formato) com briefing."
  ],
  entregavel: "checklist semanal preenchido + proposta de escala com justificativa numérica."
 },
 erros: [
  ["Mexer em desempenho com base em 1 dia", "Oscilação é normal. Use critérios com janela de 7+ dias."],
  ["Duplicar conjuntos vencedores para escalar", "Competição interna e reinício do aprendizado. Escale orçamento e criativos."],
  ["Olhar só o CPA médio ao escalar", "Esconde o custo marginal. Calcule quanto custaram os resultados adicionais."],
  ["Remarketing com verba fixa alta", "Satura o público. Dimensione pelo tamanho e pela frequência."],
  ["Regras automáticas sem notificação", "Ações silenciosas podem pausar o que funciona. Notifique e revise."]
 ],
 glossario: [
  ["Escala vertical","Aumento do orçamento em campanhas/conjuntos que funcionam."],
  ["Escala horizontal","Ampliação via novos criativos, públicos, locais, produtos ou canais."],
  ["Custo marginal","Custo dos resultados adicionais obtidos com o aumento de investimento."],
  ["Retorno decrescente","Fenômeno em que cada real adicional gera menos resultado que o anterior."],
  ["Regras automatizadas","Ações automáticas do Gerenciador disparadas por condições definidas."],
  ["Campanha Advantage+ de vendas","Campanha de vendas com automação de público, posicionamento e criativo."],
  ["Remarketing","Anúncios para pessoas que já interagiram com o negócio."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.blueprint],
 quiz: [
  {n:2, q:"Orçamento de R$ 300 para R$ 400/dia trouxe 2 leads a mais por dia. Qual o custo marginal?", o:["R$ 25","R$ 50","R$ 100","R$ 200"], c:1, e:"R$ 100 adicionais ÷ 2 leads = R$ 50 por lead adicional."},
  {n:1, q:"Qual é a forma recomendada de escala vertical?", o:["Dobrar o orçamento de uma vez","Aumentos graduais (ex.: 20–30%) com intervalo, observando o custo marginal","Duplicar o conjunto 5 vezes","Mudar o objetivo"], c:1, e:"Degraus graduais preservam a estabilidade e permitem medir o efeito."},
  {n:2, q:"Qual é um exemplo de escala horizontal?", o:["Aumentar orçamento em 25%","Lançar novos ângulos criativos e formatos","Reduzir o público","Aumentar a meta de custo"], c:1, e:"Novos criativos ampliam o alcance útil sem depender só de mais verba."},
  {n:3, q:"Um anúncio gastou 2,2× o CPA alvo sem nenhuma conversão em 5 dias. Pelos critérios, você:", o:["Mantém mais 30 dias","Pausa e registra, pois atingiu o critério objetivo","Dobra o orçamento dele","Duplica"], c:1, e:"Gasto ≥ 2× CPA alvo sem resultado é critério típico de pausa."},
  {n:1, q:"Sinais de saturação incluem:", o:["Frequência subindo, alcance estagnado, CTR caindo e CPM subindo","CPM caindo e CTR subindo","Aumento de alcance","Mais impressões com menor frequência"], c:0, e:"Esses sinais indicam que o público está esgotando para os anúncios atuais."},
  {n:3, q:"Por que triplicar a verba raramente triplica as vendas?", o:["A Meta limita gastos","Retorno decrescente: o investimento adicional alcança pessoas menos propensas em leilões mais caros","Os criativos são bloqueados","O Pixel não aguenta"], c:1, e:"Custo marginal crescente é a regra; crescer exige também criativos, oferta e novos canais."}
 ]
};

/* ============================ AULA 13 ============================ */
PA.lessons["m1-l13"] = {
 porque: "uma conta bloqueada pode parar o faturamento do cliente por semanas. Conhecer as políticas, as categorias especiais e os procedimentos de recurso — e principalmente prevenir problemas — protege o cliente e a reputação da agência.",
 objetivos: [
  "Identificar as políticas de publicidade que mais reprovam anúncios em negócios brasileiros.",
  "Saber quando usar categorias de anúncio especiais e o que muda na segmentação.",
  "Conduzir o processo de reprovação, solicitação de análise e recuperação de restrições na Qualidade da conta.",
  "Aplicar medidas de segurança da conta e de marca (brand safety)."
 ],
 fundamentos: `
<h3>Como as políticas são aplicadas</h3>
<p>Todo anúncio passa por análise automatizada (e às vezes humana) antes e durante a veiculação. São analisados imagem, vídeo, texto, segmentação e <b>página de destino</b>. Reprovações podem acontecer depois de dias no ar. Violações repetidas reduzem a confiança na conta e podem levar a restrições de anúncios da conta, do perfil e do portfólio.</p>

<h3>Políticas que mais reprovam no dia a dia</h3>
<table><tr><th>Tema</th><th>O que evitar</th></tr>
<tr><td>Atributos pessoais</td><td>Afirmar/insinuar saúde, finanças, religião, orientação sexual, etc. do leitor (\"Você está com dívidas?\")</td></tr>
<tr><td>Saúde e bem-estar</td><td>Antes/depois em perda de peso e procedimentos com restrições, promessas de resultado, imagens que geram autopercepção negativa</td></tr>
<tr><td>Práticas enganosas</td><td>Promessas irreais (\"ganhe R$ 10 mil por semana\"), botões falsos, urgência falsa, páginas que não entregam o anunciado</td></tr>
<tr><td>Produtos restritos/proibidos</td><td>Medicamentos de prescrição, suplementos com alegações de cura, armas, drogas, apostas sem autorização, produtos financeiros sem conformidade</td></tr>
<tr><td>Página de destino</td><td>Página quebrada, pop-ups abusivos, conteúdo diferente do anúncio, ausência de informações da empresa</td></tr>
<tr><td>Propriedade intelectual</td><td>Uso de marcas, músicas e imagens de terceiros sem autorização</td></tr></table>

<h3>Categorias de anúncio especiais</h3>
<p>Anúncios sobre <b>crédito/serviços financeiros, emprego e moradia</b>, e sobre <b>temas sociais, eleições ou política</b> devem ser declarados na campanha. Consequências: opções de segmentação são limitadas (ex.: idade, gênero, CEP e alguns interesses ficam restritos ou indisponíveis em várias regiões) e, para temas sociais/eleições/política, é necessário <b>autorização do anunciante</b> (verificação de identidade) e aviso \"Pago por\", além de os anúncios ficarem públicos na Biblioteca de Anúncios por anos. A aplicação exata varia por país e muda ao longo do tempo — confirme na Central de Ajuda antes de lançar.</p>
<div class="callout warn"><p>Saúde não é categoria especial, mas tem políticas próprias. Imobiliárias normalmente se enquadram em moradia. Consórcios, financiamentos e empréstimos em crédito/serviços financeiros. Vagas de emprego em emprego.</p></div>

<h3>Reprovou: o que fazer</h3>
<ol>
<li>Leia o motivo na própria notificação e em <b>Qualidade da conta</b>.</li>
<li>Se o motivo procede, <b>edite</b> o anúncio corrigindo a causa (texto, imagem, página) — isso gera nova análise.</li>
<li>Se você acredita que é engano, <b>solicite análise</b> (recurso) com objetividade.</li>
<li>Não crie dezenas de cópias do anúncio reprovado para \"furar\" a análise: isso é visto como tentativa de burlar o sistema e agrava a situação.</li>
<li>Registre a ocorrência no histórico do cliente.</li>
</ol>

<h3>Restrições de conta</h3>
<p>Restrições podem atingir a conta de anúncios, o perfil de uma pessoa ou o portfólio. O caminho oficial é sempre a <b>Qualidade da conta</b> (accountquality / Central de Contas), onde aparece o motivo e o botão de solicitar análise. Desconfie de qualquer \"serviço de desbloqueio\" e de mensagens que pedem login fora dos domínios oficiais.</p>

<h3>Segurança e brand safety</h3>
<ul>
<li>2FA obrigatório, administradores redundantes, revisão mensal de pessoas e parceiros (aula 1).</li>
<li>Limite de gastos da conta e alertas de cobrança.</li>
<li>Listas de bloqueio e controles de inventário para evitar exibição ao lado de conteúdos inadequados (Audience Network, vídeos in-stream).</li>
<li>Moderação de comentários: ocultar palavras ofensivas e responder dúvidas — comentários negativos sem resposta prejudicam a percepção e a qualidade.</li>
</ul>`,
 funcionamento: `
<h3>Por que anúncios \"iguais\" têm destinos diferentes</h3>
<p>A análise combina modelos automáticos com sinais de histórico. Uma conta nova ou com violações anteriores recebe mais escrutínio. Por isso, o mesmo texto pode passar em uma conta e reprovar em outra. A prevenção (texto e página conformes desde o início) é mais eficiente que o recurso.</p>
<h3>Integridade da conta</h3>
<p>A Meta avalia sinais como: idade e autenticidade dos perfis administradores, padrões de login (países, dispositivos), histórico de pagamento, taxa de reprovação, feedback negativo de usuários. Logins compartilhados, VPNs de outros países e trocas frequentes de cartão aumentam o risco de verificação e bloqueio.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Fluxo de reprovação e recurso", nos:[["Anúncio reprovado","motivo na notificação"],["Qualidade da conta","detalhes"],["Procede?","sim → editar e corrigir"],["Não procede","solicitar análise"],["Registrar","histórico do cliente + aprendizado"]], legenda:"Nunca duplicar o anúncio reprovado para tentar burlar a análise."},
 demo: {
  intro: "Tratamento de uma reprovação e configuração de categoria especial.",
  ambiente: "Gerenciador de Anúncios · Qualidade da conta (simulado)",
  passos: [
   {tela:"Notificação · Anúncio reprovado", campos:[["Anúncio","IMG-DIVIDAS-V1"],["Motivo","Atributos pessoais",true],["Texto","\"Você está com o nome sujo? Resolva hoje!\""]], narracao:"O texto afirma uma condição financeira do leitor. A reprovação procede."},
   {tela:"Edição do anúncio", campos:[["Texto novo","\"Organize suas finanças: conheça opções de renegociação.\"",true],["Status","Enviado para nova análise"]], narracao:"Corrigimos a causa em vez de recorrer. A edição gera nova análise."},
   {tela:"Campanha · Categoria de anúncio especial", campos:[["Categoria","Crédito/serviços financeiros",true],["País","Brasil"],["Efeito","Segmentação por idade/gênero/CEP restrita conforme a política vigente"]], narracao:"Renegociação de dívidas envolve produto financeiro: declare a categoria especial."},
   {tela:"Qualidade da conta", campos:[["Conta de anúncios","Sem restrições"],["Anúncios reprovados (30 d)","1 (corrigido)",true],["Perfil","2FA ativo"]], narracao:"Verifique a Qualidade da conta semanalmente em todos os clientes."}
  ],
  videos: [{t:"Padrões de Publicidade da Meta (Central de Transparência)", url:"https://transparency.meta.com/policies/ad-standards/", nota:"Política oficial"},{t:"Biblioteca de Anúncios — anúncios sobre temas sociais, eleições ou política", url:"https://www.facebook.com/ads/library/", nota:"Ferramenta oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Clínica de estética reprovada", html:`<p>Anúncio de harmonização com antes e depois lado a lado e texto \"rejuvenesça 10 anos\". Reprovado por saúde/autopercepção e promessa de resultado. Reescrita: vídeo da profissional explicando o procedimento, riscos e cuidados, CTA para avaliação. Além da Meta, conferimos as regras do conselho profissional da área.</p>`},
  {t:"Exemplo 2 — Imobiliária sem categoria especial", html:`<p>Campanha de lançamento imobiliário sem a categoria de moradia, com segmentação por idade e renda inferida. Anúncios removidos e conta sinalizada. Correção: declarar categoria especial, segmentação dentro das opções permitidas e foco em criativos para atrair o público.</p>`},
  {t:"Exemplo 3 — O \"desbloqueador\"", html:`<p>Após restrição de perfil, um cliente pagou um \"serviço de desbloqueio\" que pediu login e senha. O perfil foi invadido e usado em fraude. O único caminho legítimo é a Qualidade da conta/Central de Contas, com verificação de identidade quando solicitada.</p>`}
 ],
 guiada: {
  intro: "Exercícios de prevenção, sem gastar.",
  passos: [
   "Leia as seções de Padrões de Publicidade sobre atributos pessoais, saúde e práticas enganosas e anote 5 regras em suas palavras.",
   "Na Biblioteca de Anúncios, encontre 5 anúncios de saúde/finanças no Brasil e avalie se respeitam as políticas.",
   "Reescreva 5 textos problemáticos fornecidos: \"Você tem diabetes?\", \"Emagreça 10 kg em 1 mês\", \"Nome sujo? Clique aqui\", \"Garantimos aprovação\", \"Últimas 2 vagas!\" (sem ser verdade).",
   "Abra a Qualidade da conta do seu laboratório e identifique onde ficam reprovações e solicitações de análise.",
   "Monte um checklist de conformidade de 10 itens para revisar antes de publicar."
  ],
  check: [
   "Li as políticas e anotei 5 regras",
   "Analisei 5 anúncios na Biblioteca",
   "Reescrevi os 5 textos problemáticos",
   "Localizei a Qualidade da conta",
   "Montei o checklist de conformidade"
  ]
 },
 independente: {
  cenario: "Você assume a conta de uma correspondente bancária fictícia que oferece empréstimo consignado para aposentados. A conta anterior foi restrita; os anúncios usavam \"Aposentado, dinheiro na conta hoje, sem consulta!\" e segmentação 60+ anos. A página tinha contador regressivo falso.",
  tarefa: "Escreva o plano de reconstrução: análise das violações, categoria especial e limitações de segmentação, novos ângulos e textos conformes, requisitos da página de destino, cuidados de segurança/recurso para a conta restrita e como você explica ao cliente o impacto (prazo e desempenho).",
  criterios: [
   "Identifica violações (promessa enganosa, urgência falsa, atributos pessoais/idade)",
   "Aplica categoria especial de crédito/serviços financeiros e explica limitações",
   "Propõe textos e ângulos conformes, sem atributos pessoais",
   "Lista requisitos da página (informações da empresa, transparência, sem contador falso)",
   "Trata a restrição pelo canal oficial e alerta contra \"desbloqueadores\"",
   "Comunicação honesta sobre impacto no desempenho"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA como revisora de conformidade — e valide contra a política oficial.",
  prompt: "Atue como revisor de conformidade de anúncios da Meta no Brasil. Analise os textos a seguir e diga, para cada um, se há risco de reprovação, qual política provavelmente seria violada e uma versão corrigida: (1) \"Você sofre com ansiedade? Nosso chá resolve.\" (2) \"Imóvel na planta: só para quem ganha acima de 10 mil.\" (3) \"Curso de tráfego: fature 30 mil no primeiro mês garantido.\" (4) \"Clínica X: implante com 50% off só hoje!\"",
  validar: [
   "Confira cada política citada nos Padrões de Publicidade oficiais.",
   "A IA percebeu que o item 2 envolve moradia (categoria especial) e possível discriminação?",
   "As versões corrigidas ainda contêm promessas ou urgência falsa?",
   "Para o item 4, a IA lembrou de regras do conselho de classe (odontologia)?"
  ],
  armadilha: "IAs podem afirmar com segurança detalhes de política que mudaram. Use a resposta como checklist inicial, nunca como parecer final."
 },
 agencia: {
  intro: "Faça a revisão de conformidade de 1 cliente (somente leitura).",
  tarefas: [
   "Abra a Qualidade da conta e liste reprovações e restrições dos últimos 90 dias.",
   "Revise os anúncios ativos com o checklist de conformidade.",
   "Verifique se a categoria especial está corretamente declarada quando aplicável."
  ],
  entregavel: "relatório de conformidade com riscos e correções sugeridas."
 },
 erros: [
  ["Duplicar anúncio reprovado várias vezes", "É visto como tentativa de burlar a análise e agrava a situação da conta. Corrija ou recorra."],
  ["Não declarar categoria especial", "Anúncios removidos e risco à conta. Declare crédito, emprego, moradia e temas sociais."],
  ["Ignorar a página de destino", "A página também é analisada. Garanta coerência, transparência e funcionamento."],
  ["Usar \"serviços de desbloqueio\"", "Risco de invasão e fraude. Use apenas os canais oficiais."],
  ["Urgência falsa e promessas de ganho", "Práticas enganosas reprovam e destroem confiança. Seja específico e verdadeiro."]
 ],
 glossario: [
  ["Padrões de Publicidade","Conjunto de políticas que regem os anúncios na Meta."],
  ["Categoria de anúncio especial","Declaração obrigatória para crédito/serviços financeiros, emprego, moradia e temas sociais/eleições/política, com restrições de segmentação."],
  ["Qualidade da conta","Área para ver reprovações, restrições e solicitar análise."],
  ["Solicitar análise","Recurso contra uma reprovação ou restrição considerada equivocada."],
  ["Pago por","Aviso obrigatório em anúncios sobre temas sociais, eleições ou política."],
  ["Brand safety","Conjunto de práticas para proteger a marca de aparecer em contextos inadequados."]
 ],
 materiais: [META_DOCS.padroes, META_DOCS.biblioteca, META_DOCS.ajuda],
 quiz: [
  {n:1, q:"Quais temas exigem declaração de categoria de anúncio especial?", o:["Saúde e beleza","Crédito/serviços financeiros, emprego, moradia e temas sociais/eleições/política","E-commerce","Educação"], c:1, e:"Essas são as categorias especiais; saúde tem políticas próprias, mas não é categoria especial."},
  {n:2, q:"Seu anúncio foi reprovado por atributos pessoais e o motivo procede. O que fazer?", o:["Duplicar e publicar de novo","Editar corrigindo o texto, gerando nova análise","Recorrer insistindo","Trocar de conta"], c:1, e:"Se procede, corrija a causa; recorrer ou duplicar não resolve."},
  {n:2, q:"Qual texto tem maior risco de reprovação?", o:["\"Conheça opções de renegociação\"","\"Você está com o nome sujo? Resolva hoje!\"","\"Agende uma conversa com nossa equipe\"","\"Veja como funciona nosso atendimento\""], c:1, e:"Afirma condição financeira do leitor (atributos pessoais)."},
  {n:1, q:"Onde ver restrições e solicitar análise oficialmente?", o:["Em grupos de Facebook","Na Qualidade da conta/Central de Contas","Com serviços de desbloqueio","No suporte do Instagram por DM"], c:1, e:"É o canal oficial; desconfie de terceiros."},
  {n:3, q:"Uma imobiliária quer segmentar \"renda acima de 10 mil, 30–45 anos\" para um lançamento. Qual a orientação?", o:["Configurar como pedido","Declarar categoria especial de moradia, respeitar as restrições de segmentação e usar criativos para atrair o perfil","Usar outra conta","Usar só interesses"], c:1, e:"Moradia é categoria especial; a segmentação é limitada e a estratégia passa pelo criativo."},
  {n:3, q:"A página de destino tem contador regressivo falso e não mostra dados da empresa. Qual o risco?", o:["Nenhum, só o anúncio é analisado","Reprovação por práticas enganosas e problemas de página de destino","Melhora a conversão sem riscos","Apenas CPM maior"], c:1, e:"A página também é analisada; urgência falsa é prática enganosa."}
 ]
};
