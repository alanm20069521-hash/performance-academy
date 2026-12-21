// Módulo 2 — Google Ads · Aulas 5 a 8
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 5 ============================ */
PA.lessons["m2-l5"] = {
 porque: "a estratégia de lances decide quanto você paga em cada um dos milhões de leilões. Escolher a estratégia errada para o estágio da conta (ou mudar a toda hora) é a causa mais comum de CPA instável no Google Ads.",
 objetivos: [
  "Explicar cada estratégia de lance: CPC manual, Maximizar cliques, Maximizar conversões (com/sem CPA desejado), Maximizar valor da conversão (com/sem ROAS desejado) e Parcela de impressões desejada.",
  "Escolher a estratégia conforme estágio da conta, volume e qualidade de conversões.",
  "Entender o orçamento diário médio, o gasto de até 2× em um dia e o limite mensal.",
  "Lidar com o período de aprendizagem e definir metas de CPA/ROAS a partir do negócio."
 ],
 fundamentos: `
<h3>Lances manuais x lances automáticos</h3>
<p>No <b>CPC manual</b>, você define o lance por palavra-chave. No <b>Smart Bidding</b> (lances inteligentes), o Google define o lance em cada leilão usando sinais que você não vê (dispositivo, local, horário, lista de público, navegador, idioma, consulta exata, histórico de conversão), buscando a meta escolhida.</p>
<table><tr><th>Estratégia</th><th>Otimiza para</th><th>Quando usar</th><th>Cuidado</th></tr>
<tr><td>CPC manual</td><td>Controle direto</td><td>Contas muito pequenas, testes específicos, sem conversões</td><td>Trabalhoso; ignora sinais de leilão</td></tr>
<tr><td>Maximizar cliques</td><td>Cliques no orçamento</td><td>Início sem conversões, gerar dados</td><td>Busca cliques baratos, não qualidade; use limite de CPC</td></tr>
<tr><td>Maximizar conversões</td><td>Mais conversões no orçamento</td><td>Conversões configuradas, fase inicial de dados</td><td>Gasta todo o orçamento; CPA pode subir com orçamento alto</td></tr>
<tr><td>Max. conversões + CPA desejado</td><td>Conversões com CPA médio alvo</td><td>Histórico estável de conversões</td><td>Meta baixa demais limita o volume</td></tr>
<tr><td>Maximizar valor da conversão</td><td>Maior valor total</td><td>Valores de conversão confiáveis (e-commerce, leads com valor)</td><td>Valores errados = otimização errada</td></tr>
<tr><td>Max. valor + ROAS desejado</td><td>Valor com retorno alvo</td><td>E-commerce com volume</td><td>ROAS alto demais estrangula a entrega</td></tr>
<tr><td>Parcela de impressões desejada</td><td>Aparecer em X% (topo/absoluto)</td><td>Campanha de marca, proteção de posição</td><td>Não otimiza conversão; use limite de CPC</td></tr></table>

<h3>Escada de maturidade</h3>
<pre>Sem conversões      → Maximizar cliques (com limite de CPC) ou CPC manual — e configurar conversões!
Primeiras conversões → Maximizar conversões
~30+ conv./30 dias   → Maximizar conversões com CPA desejado (próximo ao CPA histórico)
Valores confiáveis   → Maximizar valor da conversão (+ ROAS desejado)</pre>
<p>O Google não exige um mínimo formal de conversões, mas, na prática, metas de CPA/ROAS ficam estáveis com volume razoável (dezenas por mês por campanha ou portfólio de lances).</p>

<h3>Definindo a meta</h3>
<p>Comece próximo ao CPA real dos últimos 30 dias (não ao CPA \"dos sonhos\"). Ajuste aos poucos (10–20% por vez, com intervalos de 1–2 semanas). Use a calculadora para ver o CPA que o negócio suporta: se o CPA real está acima do equilíbrio, o problema não é o lance — é conversão, página, oferta ou termos.</p>

<h3>Orçamento</h3>
<ul>
<li>É <b>diário médio</b>. Em um dia o Google pode gastar até 2× o orçamento diário, mas no mês não cobra mais que ~30,4× o orçamento diário.</li>
<li>Se a campanha é \"limitada pelo orçamento\" e o CPA está bom, aumentar o orçamento é a alavanca mais simples.</li>
<li>Com Maximizar conversões e orçamento muito acima da demanda, o sistema compra conversões marginais caras. Às vezes, adicionar meta de CPA protege.</li>
<li><b>Portfólios de lances</b> e <b>orçamentos compartilhados</b> agrupam campanhas para somar dados ou dividir verba.</li>
</ul>

<h3>Período de aprendizagem</h3>
<p>Após criar a estratégia ou fazer mudanças relevantes (estratégia, meta, conversões, grandes mudanças de orçamento), o status pode mostrar \"Aprendendo\" por alguns dias (o Google cita até cerca de 1–2 semanas, dependendo do volume e do ciclo de conversão). Evite novas mudanças nesse período e julgue com janelas que respeitem o atraso de conversão.</p>

<h3>Ajustes e controles</h3>
<ul>
<li><b>Ajustes de lance</b> (dispositivo, local, horário) são em grande parte ignorados pelo Smart Bidding (exceto alguns, como dispositivo −100%).</li>
<li><b>Ajustes de sazonalidade</b>: informam ao Smart Bidding uma mudança esperada na taxa de conversão (promoção de 3 dias).</li>
<li><b>Exclusões de dados</b>: avisam que houve falha de rastreamento em um período, para que o sistema ignore aqueles dados.</li>
</ul>`,
 funcionamento: `
<h3>Como o Smart Bidding define o lance</h3>
<p>Para cada leilão, o modelo estima a probabilidade de conversão (pCVR) e o valor esperado. Com CPA desejado, o lance é aproximadamente <code>pCVR × CPA desejado</code>: se a chance de conversão daquele leilão é 10% e a meta é R$ 50, o lance tende a R$ 5. Leilões com maior probabilidade recebem lances maiores. Por isso a qualidade dos dados de conversão é determinante: se você conta como conversão um clique no telefone de 3 segundos, o modelo aprende a comprar esse tipo de clique.</p>
<h3>Atraso de conversão</h3>
<p>Se o lead vira venda em 10 dias e você importa a venda como conversão, os dados dos últimos dias estarão incompletos. O modelo considera esse atraso, mas você deve analisar com janelas maiores e não reagir a 2–3 dias ruins.</p>
<h3>Por que meta apertada reduz volume</h3>
<p>Uma meta de CPA de R$ 30 quando o CPA natural é R$ 50 faz o sistema baixar os lances; ele deixa de vencer leilões menos prováveis, perde impressões (parcela perdida por classificação sobe) e o volume cai — às vezes muito mais do que o CPA melhora.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Escada de estratégias de lance", nos:[["Sem conversões","Max. cliques + limite CPC"],["Conversões configuradas","Max. conversões"],["Volume estável","+ CPA desejado"],["Valores confiáveis","Max. valor + ROAS"],["Marca","Parcela de impressões"]]},
 tool: "cpcmax",
 demo: {
  google:true,
  intro: "Mudança de Maximizar cliques para Maximizar conversões e depois CPA desejado.",
  ambiente: "Google Ads · Configurações de lance (simulado)",
  passos: [
   {tela:"Campanha · Lances (mês 1)", campos:[["Foco","Cliques"],["Estratégia","Maximizar cliques"],["Limite de CPC máximo","R$ 4,50",true],["Conversões","Configuradas na semana 1 (aula 8)"]], narracao:"Sem histórico de conversões, começamos com cliques e um teto de CPC para não pagar caro em termos genéricos."},
   {tela:"Campanha · Lances (mês 2)", campos:[["Conversões nos últimos 30 dias","22"],["Estratégia","Maximizar conversões",true],["CPA desejado","Não definido"]], narracao:"Com conversões chegando, passamos para Maximizar conversões sem meta, para o sistema aprender."},
   {tela:"Status da estratégia", campos:[["Status","Aprendendo",true],["Recomendação","Evite alterações durante o período de aprendizagem"]], narracao:"Esperamos o fim da aprendizagem antes de qualquer outra alteração."},
   {tela:"Campanha · Lances (mês 3)", campos:[["Conversões (30 dias)","41 · CPA R$ 48"],["Estratégia","Maximizar conversões"],["CPA desejado","R$ 50",true]], narracao:"Meta próxima ao CPA real. Depois, reduzimos 10% por vez se o volume se mantiver."},
   {tela:"Simulador de lances / meta", campos:[["CPA desejado R$ 40","~33 conv./mês estimadas"],["CPA desejado R$ 50","~41 conv./mês"],["CPA desejado R$ 60","~47 conv./mês"]], narracao:"O simulador mostra o trade-off entre CPA e volume. A decisão depende do CPA de equilíbrio do negócio."}
  ],
  videos: [{t:"Central de Ajuda — sobre lances inteligentes (Smart Bidding)", url:"https://support.google.com/google-ads/answer/7065882", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Meta dos sonhos", html:`<p>CPA histórico R$ 85; o cliente pediu R$ 40. Com CPA desejado de R$ 40, as conversões caíram de 38 para 9 no mês e o CPA real foi R$ 52. Volta para R$ 80 e redução gradual: em 2 meses, R$ 68 com 41 conversões.</p>`},
  {t:"Exemplo 2 — A conversão errada ensina o lance errado", html:`<p>Uma clínica contava \"clique no botão WhatsApp\" e \"ligação de qualquer duração\" como conversões primárias. O Maximizar conversões aprendeu a comprar cliques de baixa intenção em parceiros de pesquisa. Ao deixar como primárias apenas \"formulário enviado\" e \"ligação ≥ 60 s\" (secundárias para o resto), o CPA nominal subiu, mas o custo por paciente caiu 35%.</p>`},
  {t:"Exemplo 3 — Orçamento compartilhado vs. separado", html:`<p>Campanha de marca (CPA R$ 8) e genérica (CPA R$ 70) com orçamento compartilhado: a marca consumia pouco e a genérica tudo — ok. Mas ao compartilhar com uma campanha de cidade nova (CPA R$ 140), ela \"roubava\" verba. Separar orçamentos para campanhas com economias muito diferentes é mais seguro.</p>`}
 ],
 guiada: {
  intro: "Decisões de lance para cenários e na conta de teste.",
  passos: [
   "Use a calculadora para encontrar CPA e CPC de equilíbrio da assistência técnica (ticket R$ 380, margem 50%, fechamento 35%, conversão da página 8%).",
   "Para 4 cenários (sem conversões; 12 conv./mês; 45 conv./mês com CPA estável; e-commerce com valores), escolha e justifique a estratégia.",
   "Na conta de teste, configure uma campanha com Maximizar cliques e limite de CPC; depois altere para Maximizar conversões e veja as opções de CPA desejado.",
   "Localize onde criar ajustes de sazonalidade e exclusões de dados (Ferramentas → Estratégias de lances → Configurações avançadas).",
   "Escreva sua regra de ajuste de metas (percentual, intervalo, critério de volume)."
  ],
  check: [
   "CPA e CPC de equilíbrio calculados",
   "Estratégias escolhidas para os 4 cenários",
   "Estratégias configuradas na conta de teste",
   "Ajustes de sazonalidade e exclusões de dados localizados",
   "Regra de ajuste de metas escrita"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de peças de bicicleta tem 3 campanhas de Pesquisa: Marca (Maximizar cliques, R$ 30/dia), Genérica (CPA desejado R$ 25, R$ 200/dia, gastando só R$ 70/dia), Produtos (Maximizar conversões, R$ 150/dia, CPA R$ 62, ROAS 2,1). Margem média 35%. Valores de compra são enviados corretamente. O dono quer \"gastar toda a verba e ter ROAS 4\".",
  tarefa: "Diagnostique cada campanha (estratégia × objetivo × dados), calcule o ROAS de equilíbrio, proponha a estratégia e metas de cada uma com sequência de mudanças e explique ao dono o conflito entre \"gastar toda a verba\" e \"ROAS 4\".",
  criterios: [
   "Identifica meta de CPA apertada como causa do subgasto na Genérica",
   "Calcula ROAS de equilíbrio (1/0,35 ≈ 2,86) e conclui que Produtos dá prejuízo",
   "Propõe Maximizar valor (+ROAS) onde há valores confiáveis",
   "Trata Marca com estratégia adequada (parcela de impressões ou max. conversões com limite)",
   "Explica o trade-off volume × eficiência e propõe mudanças graduais"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para revisar seu raciocínio sobre lances.",
  prompt: "Explique como o Smart Bidding do Google Ads define lances com CPA desejado e por que uma meta de CPA muito baixa reduz o volume de conversões. Depois, para uma loja com margem de 35%, calcule o ROAS de equilíbrio e recomende uma meta de ROAS inicial se o ROAS atual é 2,1.",
  validar: [
   "ROAS de equilíbrio = 1 / margem = 2,86. Confira.",
   "A recomendação respeita o ROAS atual (subir gradualmente) ou pula direto para 4?",
   "A IA citou ajustes de lance manuais como se o Smart Bidding os respeitasse? Em grande parte, ele não respeita."
  ],
  armadilha: "IAs confundem ROAS com ROI e esquecem que, com margem de 35%, ROAS 2,1 significa prejuízo."
 },
 agencia: {
  intro: "Revise as estratégias de lance de 1 cliente (somente leitura).",
  tarefas: [
   "Liste campanhas, estratégia, meta, orçamento, gasto real e status (limitada pelo orçamento, aprendendo).",
   "Compare o CPA/ROAS real com a meta e com o equilíbrio do negócio.",
   "Verifique quais conversões são primárias."
  ],
  entregavel: "tabela de diagnóstico de lances com recomendações."
 },
 erros: [
  ["Meta de CPA muito abaixo do histórico", "Estrangula o volume. Comece perto do real e ajuste aos poucos."],
  ["Mudar estratégia toda semana", "Reinicia a aprendizagem. Mude com critério e espere."],
  ["Smart Bidding com conversões ruins", "O sistema aprende a comprar o errado. Corrija conversões primeiro."],
  ["Maximizar cliques sem limite de CPC", "Pode pagar caro por cliques genéricos. Use teto."],
  ["Esperar ajustes manuais de lance funcionarem com Smart Bidding", "A maioria é ignorada. Use metas, sazonalidade e exclusões."]
 ],
 glossario: [
  ["Smart Bidding","Lances automáticos baseados em machine learning que otimizam conversões ou valor em cada leilão."],
  ["CPA desejado","Meta de custo médio por conversão."],
  ["ROAS desejado","Meta de retorno (valor ÷ custo) do investimento."],
  ["Período de aprendizagem","Fase após mudanças em que a estratégia recalibra o desempenho."],
  ["Portfólio de lances","Estratégia de lances compartilhada entre várias campanhas."],
  ["Ajuste de sazonalidade","Aviso ao Smart Bidding de mudança temporária esperada na taxa de conversão."],
  ["Exclusão de dados","Período marcado para ser ignorado pelo Smart Bidding (ex.: rastreamento quebrado)."],
  ["ROAS de equilíbrio","ROAS mínimo para não ter prejuízo: 1 ÷ margem."]
 ],
 materiais: [["Sobre lances inteligentes","https://support.google.com/google-ads/answer/7065882","Documentação oficial"], G_DOCS.ajuda, G_DOCS.skillshop],
 quiz: [
  {n:1, q:"Qual estratégia usar numa campanha sem nenhuma conversão configurada ou registrada?", o:["CPA desejado de R$ 20","Maximizar cliques com limite de CPC, enquanto configura conversões","ROAS desejado 500%","Parcela de impressões"], c:1, e:"Smart Bidding de conversão precisa de conversões."},
  {n:2, q:"Uma campanha com CPA desejado gasta só 35% do orçamento. Causa provável?", o:["Orçamento alto demais","Meta de CPA apertada demais, reduzindo lances","Anúncios reprovados sempre","Erro de faturamento"], c:1, e:"Meta abaixo do natural limita a entrega."},
  {n:2, q:"Margem de 25%. Qual o ROAS de equilíbrio?", o:["2,5","4","25","0,25"], c:1, e:"1 ÷ 0,25 = 4 (400%)."},
  {n:1, q:"Quanto o Google pode gastar em um único dia com orçamento diário de R$ 100?", o:["Exatamente R$ 100","Até cerca de R$ 200, respeitando o limite mensal (~30,4×)","R$ 1.000","Nada acima de R$ 90"], c:1, e:"Pode gastar até 2× em um dia, sem ultrapassar o teto mensal."},
  {n:3, q:"O rastreamento ficou quebrado por 3 dias e contou conversões falsas. O que fazer no Smart Bidding?", o:["Nada","Criar uma exclusão de dados para o período","Trocar para CPC manual para sempre","Aumentar o CPA desejado"], c:1, e:"Exclusões de dados evitam que o sistema aprenda com dados errados."},
  {n:2, q:"Com CPA desejado de R$ 50, um leilão com probabilidade de conversão de 4% recebe lance aproximado de:", o:["R$ 50","R$ 2","R$ 0,50","R$ 20"], c:1, e:"≈ pCVR × CPA = 0,04 × 50 = R$ 2 (simplificação)."}
 ]
};

/* ============================ AULA 6 ============================ */
PA.lessons["m2-l6"] = {
 porque: "Performance Max é a campanha que o Google mais recomenda e a que mais gera desconfiança: pode entregar muito ou desperdiçar verba em canais e termos invisíveis. Saber configurar sinais, controles e ler os relatórios é obrigatório para gestores de Google Ads em 2026.",
 objetivos: [
  "Explicar como a Performance Max distribui verba entre Pesquisa, YouTube, Display, Discover, Gmail e Maps.",
  "Montar grupos de recursos (textos, imagens, vídeos, logotipos) e sinais de público.",
  "Aplicar controles: exclusões de marca, palavras-chave negativas, expansão de URL final, aquisição de novos clientes.",
  "Ler os relatórios de canais, termos de pesquisa e insights para diagnosticar desperdício.",
  "Decidir quando usar PMax ao lado de Pesquisa e quando não usar."
 ],
 fundamentos: `
<h3>O que é a Performance Max</h3>
<p>Uma campanha baseada em metas (conversões ou valor) que usa todos os canais do Google a partir de um único conjunto de recursos. Você fornece: meta e conversões, orçamento e lance, recursos criativos, sinais de público, feeds (Merchant Center para e-commerce) e controles. O Google decide onde, para quem e com qual combinação de recursos exibir.</p>

<h3>Componentes</h3>
<table><tr><th>Componente</th><th>O que é</th><th>Boas práticas</th></tr>
<tr><td><b>Grupo de recursos</b></td><td>Conjunto de títulos, títulos longos, descrições, imagens (paisagem, quadrada, retrato), logotipos, vídeos e URL final</td><td>Um grupo por tema/oferta/público (ex.: Tela, Bateria); preencha todos os tipos; vídeos próprios (sem vídeo, o Google pode gerar automaticamente)</td></tr>
<tr><td><b>Sinais de público</b></td><td>Sugestões: listas de clientes, visitantes, segmentos personalizados (termos e URLs), interesses</td><td>São <b>ponto de partida</b>, não restrição; listas próprias são o melhor sinal</td></tr>
<tr><td><b>Temas de pesquisa</b></td><td>Termos que você informa para orientar a presença em Pesquisa</td><td>Use para temas que o Google ainda não associa ao site</td></tr>
<tr><td><b>Feed</b></td><td>Produtos do Merchant Center</td><td>Essencial para e-commerce</td></tr></table>

<h3>Controles que você DEVE conhecer</h3>
<ul>
<li><b>Exclusões de marca</b>: impedem que a PMax apareça em buscas da sua própria marca (que a campanha de Pesquisa de marca já cobre barato) — evita que a PMax \"infle\" resultados com tráfego que você já teria.</li>
<li><b>Palavras-chave negativas</b> em nível de campanha (recurso disponibilizado nos últimos anos) e listas de exclusão de conta.</li>
<li><b>Expansão de URL final</b>: permite que o Google envie tráfego a outras páginas do site; desative ou exclua URLs (blog, vagas, área do cliente) quando necessário.</li>
<li><b>Meta de aquisição de novos clientes</b>: lances para priorizar ou apenas novos clientes (requer listas/dados de clientes).</li>
<li><b>Exclusões de conteúdo e posicionamentos</b> no nível da conta (brand safety).</li>
<li><b>Programação, local, idioma</b> como em outras campanhas.</li>
</ul>

<h3>PMax e Pesquisa juntas</h3>
<p>Quando uma consulta corresponde exatamente a uma palavra-chave de uma campanha de Pesquisa (mesmo termo), a Pesquisa tem prioridade. Nos demais casos, decide o Ad Rank. Estratégia comum: Pesquisa para os termos principais (controle de mensagem e lance), PMax para ampliar alcance em outros canais e termos, com exclusão de marca.</p>

<h3>Quando a PMax costuma funcionar bem</h3>
<ul>
<li>E-commerce com feed e valores de compra corretos.</li>
<li>Geração de leads com <b>conversões de qualidade</b> (idealmente leads qualificados/vendas importados do CRM).</li>
<li>Recursos criativos de qualidade, incluindo vídeo.</li>
<li>Volume de conversões e orçamento razoáveis.</li>
</ul>
<h3>Quando é arriscada</h3>
<ul>
<li>Leads otimizados por \"envio de formulário\" sem filtro de qualidade: a PMax encontra formulários baratos (inclusive spam e cliques acidentais em Display).</li>
<li>Orçamento muito pequeno dividido com Pesquisa.</li>
<li>Sem tempo para analisar relatórios de canais e termos.</li>
</ul>`,
 funcionamento: `
<h3>Como a verba é distribuída</h3>
<p>Para cada oportunidade (uma busca, um vídeo no YouTube, um e-mail no Gmail), o sistema estima a probabilidade de conversão e o valor, calcula o lance e escolhe a melhor combinação de recursos para aquele formato. Não há divisão fixa por canal: se o Display gera formulários baratos, ele recebe mais verba — mesmo que sejam formulários ruins.</p>
<h3>Transparência e relatórios</h3>
<ul>
<li><b>Relatório de desempenho por canal</b>: mostra custo e conversões por Pesquisa, YouTube, Display, Discover, Gmail, Maps.</li>
<li><b>Termos de pesquisa</b> e <b>categorias de pesquisa (insights)</b>: mostram em quais buscas a PMax apareceu.</li>
<li><b>Desempenho dos recursos</b> e combinações.</li>
<li><b>Insights de público</b>: quais segmentos convertem.</li>
</ul>
<h3>Proteção contra spam de leads</h3>
<p>Em PMax para leads, use formulários com validação (reCAPTCHA, campos obrigatórios coerentes), conte como conversão primária apenas eventos de qualidade e importe leads qualificados do CRM (aula 8). Assim o sistema aprende a buscar pessoas, não robôs.</p>`,
 diagrama: {tipo:"arvore", titulo:"Estrutura de uma Performance Max", niveis:[
  [["Campanha PMax","meta: leads qualificados · orçamento · CPA desejado · exclusão de marca"]],
  [["Grupo: TELA","títulos, descrições, imagens, vídeo, /troca-de-tela"],["Grupo: BATERIA","recursos próprios, /bateria"]],
  [["Sinais","lista de clientes, segmento personalizado (termos)"],["Canais","Pesquisa · YouTube · Display · Discover · Gmail · Maps"]]
 ]},
 demo: {
  google:true,
  intro: "Criação de uma PMax para leads com controles e análise de canais.",
  ambiente: "Google Ads · Performance Max (simulado)",
  passos: [
   {tela:"Nova campanha · Objetivo e conversões", campos:[["Objetivo","Leads"],["Metas de conversão","Lead qualificado (importado CRM) — primária",true],["Envio de formulário","Secundária"],["Tipo","Performance Max"]], narracao:"A meta primária é o lead qualificado vindo do CRM, não o simples envio de formulário."},
   {tela:"Lances e orçamento", campos:[["Foco","Conversões"],["CPA desejado","R$ 70 (CPA de lead qualificado histórico)"],["Orçamento","R$ 60/dia"],["Aquisição de clientes","Lances iguais para novos e existentes"]], narracao:"Meta baseada no histórico real de leads qualificados."},
   {tela:"Configurações · Controles", campos:[["Exclusão de marca","Lista: Assistec",true],["Expansão de URL final","Ativada · Excluir /blog, /vagas, /area-cliente"],["Local","Serra + 30 km"]], narracao:"Exclusão de marca para não canibalizar a campanha de marca. URLs irrelevantes excluídas."},
   {tela:"Grupo de recursos · TELA", campos:[["Títulos","Troca de Tela de Notebook · Pronto em 24h · Garantia 90 Dias..."],["Imagens","3 paisagem, 3 quadradas, 2 retrato (reais da loja)"],["Vídeo","VID-TELA-20S (vertical e horizontal)",true],["Sinal de público","Lista de clientes + segmento: termos \"tela notebook quebrada\""]], narracao:"Recursos completos e vídeo próprio. O sinal orienta o início; não limita."},
   {tela:"Insights · Desempenho por canal (30 dias)", campos:[["Pesquisa","R$ 820 · 14 leads qualificados"],["YouTube","R$ 210 · 3"],["Display","R$ 640 · 1 lead qualificado (38 formulários enviados)",true],["Maps","R$ 90 · 4"]], narracao:"O Display gera muitos formulários e quase nenhum qualificado. Como a meta é lead qualificado, o sistema tende a corrigir com o tempo; enquanto isso, reforçamos validação do formulário e exclusões de posicionamento."}
  ],
  videos: [{t:"Central de Ajuda — sobre campanhas Performance Max", url:"https://support.google.com/google-ads/answer/10724817", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — PMax \"genial\" que era marca", html:`<p>Uma loja fictícia ativou PMax e o ROAS reportado foi 9. Ao analisar os termos, 60% da receita vinha de buscas pela marca (que a campanha de marca já capturava a ROAS 20). Com exclusão de marca, o ROAS da PMax caiu para 3,2 — o número real de contribuição incremental, ainda acima do equilíbrio de 2,5.</p>`},
  {t:"Exemplo 2 — Leads de spam", html:`<p>Uma escola fictícia com PMax otimizando para \"envio de formulário\": 300 leads/mês a R$ 9, 70% com telefone falso, vindos de apps no Display. Correção: reCAPTCHA, validação de telefone, conversão primária \"lead contatado\" importada do CRM. Leads caíram para 110/mês a R$ 24, com 4× mais matrículas.</p>`},
  {t:"Exemplo 3 — Divisão de papéis", html:`<table><tr><th>Campanha</th><th>Papel</th><th>Controle</th></tr><tr><td>Pesquisa Marca</td><td>Proteger a marca barato</td><td>Exata/frase da marca</td></tr><tr><td>Pesquisa Serviços</td><td>Termos principais, mensagem controlada</td><td>Palavras-chave + negativas</td></tr><tr><td>PMax</td><td>Alcance em outros canais e termos</td><td>Exclusão de marca, negativas, URLs, meta de qualidade</td></tr></table>`}
 ],
 guiada: {
  intro: "Monte uma PMax completa na conta de teste.",
  passos: [
   "Produza os recursos: 5 títulos (30), 5 títulos longos (90), 5 descrições, 4 imagens paisagem 1,91:1, 4 quadradas 1:1, 2 retrato 4:5, logotipo e um vídeo simples (CapCut/Canva).",
   "Crie a campanha PMax na conta de teste com meta de leads e CPA desejado.",
   "Configure exclusão de marca (crie a lista de marca), expansão de URL com exclusões e locais.",
   "Crie 2 grupos de recursos por tema com sinais de público diferentes.",
   "Localize na interface onde ficam os relatórios de canais, termos de pesquisa e insights.",
   "Escreva o plano de proteção contra leads de spam."
  ],
  check: [
   "Recursos produzidos nos tamanhos corretos",
   "Campanha PMax criada com meta e CPA",
   "Exclusão de marca e URLs configuradas",
   "2 grupos de recursos com sinais",
   "Relatórios localizados",
   "Plano anti-spam escrito"
  ]
 },
 independente: {
  cenario: "Uma imobiliária fictícia gasta R$ 8.000/mês: R$ 2.000 em Pesquisa (CPL R$ 45, 25% viram visita) e R$ 6.000 em PMax (CPL R$ 18, 4% viram visita). A PMax não tem exclusão de marca, otimiza para \"formulário enviado\", tem 1 grupo de recursos genérico e expansão de URL ativa (há tráfego para /trabalhe-conosco). O diretor quer passar tudo para PMax \"porque o lead é mais barato\".",
  tarefa: "Calcule o custo por visita de cada campanha, diagnostique a PMax e proponha a reestruturação (controles, conversões, grupos de recursos, divisão de verba), com plano de transição e como medir. Escreva a resposta ao diretor.",
  criterios: [
   "Calcula custo por visita: Pesquisa R$ 180 × PMax R$ 450",
   "Aponta otimização para formulário como raiz do problema e propõe conversão de qualidade",
   "Aplica exclusão de marca, exclusões de URL e grupos por tipo de imóvel/região",
   "Propõe divisão de verba e transição gradual com critérios",
   "Resposta clara ao diretor com base no custo por visita, não no CPL"
  ],
  min: 550
 },
 ia: {
  intro: "Peça à IA para auditar uma configuração de PMax e verifique na documentação.",
  prompt: "Liste os 12 principais pontos de auditoria de uma campanha Performance Max para geração de leads no Google Ads em 2026: configurações, controles disponíveis (marca, negativas, URLs, novos clientes), conversões, grupos de recursos, sinais e relatórios. Indique quais controles foram adicionados recentemente e podem não estar disponíveis em todas as contas.",
  validar: [
   "Confira na Central de Ajuda se cada controle citado existe hoje na sua conta de teste.",
   "A IA afirmou que sinais de público restringem a entrega? Eles são sugestões.",
   "A IA tratou o relatório de canais como inexistente (informação antiga)?"
  ],
  armadilha: "PMax mudou muito entre 2022 e 2026; IAs misturam limitações antigas (\"não há negativas\") com recursos atuais."
 },
 agencia: {
  intro: "Analise uma PMax de cliente (somente leitura).",
  tarefas: [
   "Exporte o desempenho por canal e os termos/categorias de pesquisa.",
   "Verifique exclusões de marca, expansão de URL e conversões primárias.",
   "Compare custo por resultado de negócio (CRM) da PMax com as campanhas de Pesquisa."
  ],
  entregavel: "auditoria de PMax com riscos e recomendações."
 },
 erros: [
  ["PMax sem exclusão de marca", "Infla resultados com tráfego de marca. Exclua e deixe a marca para a Pesquisa."],
  ["Otimizar PMax de leads para formulário bruto", "Atrai spam e leads ruins. Use conversões de qualidade do CRM."],
  ["Um único grupo de recursos genérico", "Mensagem fraca. Grupos por tema/oferta."],
  ["Expansão de URL sem exclusões", "Tráfego para páginas irrelevantes. Exclua URLs."],
  ["Julgar PMax só pelo CPL ou ROAS reportado", "Compare com resultado real de negócio e incrementalidade."]
 ],
 glossario: [
  ["Performance Max","Campanha baseada em metas que veicula em todos os canais do Google."],
  ["Grupo de recursos","Conjunto de textos, imagens, vídeos e URL de uma PMax."],
  ["Sinal de público","Sugestão de público que orienta o início da otimização."],
  ["Tema de pesquisa","Termo informado para orientar a presença da PMax em Pesquisa."],
  ["Exclusão de marca","Lista que impede a exibição em buscas de determinadas marcas."],
  ["Expansão de URL final","Permite ao Google escolher outras páginas do site como destino."],
  ["Relatório por canal","Relatório de desempenho da PMax por canal (Pesquisa, YouTube, Display...)."]
 ],
 materiais: [["Sobre campanhas Performance Max","https://support.google.com/google-ads/answer/10724817","Documentação oficial"], G_DOCS.ajuda, G_DOCS.skillshop],
 quiz: [
  {n:1, q:"Sinais de público na PMax são:", o:["Restrições rígidas","Sugestões que orientam o início da otimização","Exclusões","Obrigatórios por lei"], c:1, e:"A PMax pode entregar fora dos sinais."},
  {n:2, q:"Por que aplicar exclusão de marca na PMax?", o:["Para reduzir impressões","Para evitar que ela capture buscas de marca já cobertas pela Pesquisa e infle seus resultados","Exigência do Google","Para melhorar o Display"], c:1, e:"Tráfego de marca não é incremental para a PMax."},
  {n:2, q:"Uma PMax de leads gera muitos formulários falsos via Display. Melhor correção estrutural?", o:["Aumentar orçamento","Otimizar para conversões de qualidade (CRM) e validar formulários","Pausar o YouTube","Mudar para Maximizar cliques"], c:1, e:"O sistema aprende com o que você define como conversão."},
  {n:1, q:"Quando um termo corresponde exatamente a uma palavra-chave da campanha de Pesquisa, quem tem prioridade?", o:["PMax","A campanha de Pesquisa","Aleatório","A de maior orçamento"], c:1, e:"Palavra-chave idêntica ao termo na Pesquisa tem prioridade."},
  {n:3, q:"Pesquisa: CPL R$ 45, 25% visitam. PMax: CPL R$ 18, 4% visitam. Custo por visita?", o:["Pesquisa R$ 180; PMax R$ 450","Pesquisa R$ 45; PMax R$ 18","Iguais","PMax R$ 72"], c:0, e:"45/0,25 = 180; 18/0,04 = 450."},
  {n:2, q:"Para que serve excluir URLs na expansão de URL final?", o:["Melhorar o SEO","Impedir que o tráfego vá para páginas irrelevantes como vagas ou blog","Reduzir CPC","Criar sitelinks"], c:1, e:"Controla para onde o Google pode enviar o tráfego."}
 ]
};

/* ============================ AULA 7 ============================ */
PA.lessons["m2-l7"] = {
 porque: "o YouTube é a segunda maior plataforma de busca e o maior inventário de vídeo do Brasil. Saber usar vídeo e Demand Gen permite gerar demanda (não só capturar), alimentar remarketing e reduzir a dependência da Pesquisa.",
 objetivos: [
  "Diferenciar formatos de vídeo (in-stream pulável, não pulável, bumper, in-feed, Shorts) e quando usar cada um.",
  "Configurar campanhas Demand Gen com recursos de imagem e vídeo e públicos (segmentos personalizados, semelhantes, listas).",
  "Escrever roteiros de anúncios de vídeo com gancho nos primeiros 5 segundos.",
  "Medir vídeo com as métricas certas e conectar visualizações a conversões e remarketing."
 ],
 fundamentos: `
<h3>Formatos de vídeo</h3>
<table><tr><th>Formato</th><th>Como funciona</th><th>Uso</th></tr>
<tr><td>In-stream pulável</td><td>Antes/durante vídeos; pode pular após 5 s; paga por visualização/interação ou conforme lance</td><td>Consideração e conversão</td></tr>
<tr><td>In-stream não pulável</td><td>Até ~15 s (pode variar por formato/dispositivo), não pode pular; cobrado por mil impressões</td><td>Mensagem completa, alcance</td></tr>
<tr><td>Bumper</td><td>6 s, não pulável</td><td>Lembrança, reforço de mensagem</td></tr>
<tr><td>In-feed</td><td>Aparece em resultados de busca/feed do YouTube; clique leva ao vídeo</td><td>Conteúdo, consideração</td></tr>
<tr><td>Shorts</td><td>Vertical 9:16 entre Shorts</td><td>Alcance mobile, público jovem/adulto, criativo nativo</td></tr></table>

<h3>Demand Gen</h3>
<p>Campanha voltada a gerar demanda e conversões com anúncios visuais (imagem, carrossel, vídeo) em YouTube (incluindo Shorts e in-stream), Discover, Gmail e Display. É o tipo de campanha do Google mais parecido com Meta Ads: criativo e público têm papel central. Recursos importantes:</p>
<ul>
<li><b>Segmentos semelhantes</b> (lookalikes) a partir de listas próprias.</li>
<li><b>Segmentos personalizados</b>: pessoas que pesquisaram determinados termos no Google ou se interessam por URLs/apps específicos — muito poderoso (\"pessoas que pesquisaram 'implante dentário preço'\").</li>
<li><b>Listas de clientes e remarketing</b> (visitantes, quem assistiu vídeos do canal).</li>
<li>Lances por conversões, cliques ou valor; controles de canal em alguns casos.</li>
</ul>

<h3>Roteiro de vídeo para performance (estrutura ABCD)</h3>
<p>O Google publica o modelo <b>ABCD</b> para criativos eficazes no YouTube:</p>
<ul>
<li><b>A — Atenção</b>: gancho forte nos primeiros 5 s (antes do botão de pular), cortes rápidos, pessoa falando, close.</li>
<li><b>B — Branding</b>: marca/produto aparece cedo e com frequência (inclusive em áudio).</li>
<li><b>C — Conexão</b>: emoção, humor, demonstração, problema real.</li>
<li><b>D — Direção</b>: chamada para ação clara, falada e escrita.</li>
</ul>
<pre>0–5 s  Gancho: "Tela do notebook quebrou e você precisa trabalhar amanhã?"
5–15 s Solução + prova: técnico trocando a tela, "pronto em 24h, garantia 90 dias"
15–25 s Diferenciais: orçamento na hora, busca e entrega
25–30 s CTA: "Chame no WhatsApp ou clique em Orçamento" + logo</pre>

<h3>Métricas</h3>
<table><tr><th>Métrica</th><th>Leitura</th></tr>
<tr><td>Taxa de visualização / visualizações engajadas</td><td>O vídeo prende atenção?</td></tr>
<tr><td>Retenção (25/50/75/100%)</td><td>Onde as pessoas desistem?</td></tr>
<tr><td>CPV / CPM</td><td>Custo de atenção</td></tr>
<tr><td>Conversões (inclui conversões de visualização engajada)</td><td>Efeito em ação</td></tr>
<tr><td>Brand lift / search lift (contas maiores)</td><td>Efeito em lembrança e buscas pela marca</td></tr></table>
<p>Vídeo tem efeito indireto: aumenta buscas de marca e conversões em Pesquisa. Avalie com testes (geográficos, de lift) ou tendências de busca de marca, não só pela conversão direta.</p>`,
 funcionamento: `
<h3>Visualização engajada e atribuição</h3>
<p>No YouTube, o Google pode atribuir conversões a pessoas que assistiram uma parte significativa do anúncio (visualização engajada) e converteram depois em uma janela definida, além das conversões por clique. Isso reflete o papel do vídeo, mas também pode superestimar. Compare janelas e use o CRM para checar.</p>
<h3>Como Demand Gen escolhe quem vê</h3>
<p>Com públicos definidos (segmentos personalizados, semelhantes), o sistema encontra pessoas no universo do público com maior probabilidade de conversão. A expansão otimizada (quando disponível) pode ampliar além do público se prever melhor resultado — semelhante ao Advantage+ da Meta.</p>
<h3>Remarketing com vídeo</h3>
<p>Vinculando o canal do YouTube à conta, você cria listas de quem assistiu vídeos, se inscreveu ou interagiu. Essas listas alimentam Pesquisa (observação/lances), Demand Gen e PMax.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Papel do vídeo no funil", nos:[["Demand Gen / YouTube","segmentos personalizados"],["Atenção","gancho 5 s"],["Consideração","visualizações engajadas"],["Busca de marca","search lift"],["Pesquisa / remarketing","conversão"],["CRM","venda"]]},
 demo: {
  google:true,
  intro: "Criação de uma campanha Demand Gen com vídeo e segmento personalizado.",
  ambiente: "Google Ads · Demand Gen (simulado)",
  passos: [
   {tela:"Nova campanha · Demand Gen", campos:[["Objetivo","Leads"],["Meta de conversão","Lead qualificado (primária)"],["Lances","Maximizar conversões"],["Orçamento","R$ 40/dia"]], narracao:"Demand Gen para gerar demanda com meta de lead de qualidade."},
   {tela:"Grupo de anúncios · Público", campos:[["Segmento personalizado","Pessoas que pesquisaram: \"tela notebook quebrada\", \"notebook não liga\", \"conserto notebook\"",true],["Semelhante","Lista de clientes (2.100) — semelhança estreita"],["Local","Serra + 30 km"]], narracao:"O segmento personalizado com termos de pesquisa é um dos públicos mais qualificados fora da própria Pesquisa."},
   {tela:"Anúncio de vídeo", campos:[["Vídeo","VID-TELA-30S (16:9) e VID-TELA-20S (9:16 para Shorts)",true],["Título","Tela quebrada? Pronto em 24h"],["CTA","Pedir orçamento"],["URL","/troca-de-tela?utm_source=youtube..."]], narracao:"Versões horizontal e vertical para cobrir in-stream e Shorts."},
   {tela:"Relatório · Vídeo (14 dias)", campos:[["Impressões","42.000"],["Retenção 25% / 50% / 100%","61% / 38% / 12%"],["Conversões (clique)","4"],["Conversões (visualização engajada)","7",true]], narracao:"Separe conversões por clique e por visualização engajada ao analisar. Confira no CRM quantas viraram cliente."}
  ],
  videos: [{t:"Central de Ajuda — campanhas Demand Gen", url:"https://support.google.com/google-ads", nota:"Pesquise \"Demand Gen\""},{t:"Think with Google — criativos eficazes no YouTube (ABCD)", url:"https://www.thinkwithgoogle.com", nota:"Conteúdo oficial do Google sobre criativos"}]
 },
 exemplos: [
  {t:"Exemplo 1 — O gancho que salvou o vídeo", html:`<p>Vídeo de clínica começava com o logo e música por 6 segundos: 85% pulavam. Nova versão começando com a dentista dizendo \"Implante dói? Vou te mostrar\": retenção de 25% foi de 22% para 58%.</p>`},
  {t:"Exemplo 2 — Search lift", html:`<p>Uma rede fictícia de academias rodou YouTube em Vitória por 4 semanas (Vila Velha sem anúncio como controle). Buscas pela marca subiram 34% em Vitória e 3% em Vila Velha; as conversões da campanha de marca na Pesquisa subiram junto. O vídeo tinha poucas conversões diretas, mas efeito real.</p>`},
  {t:"Exemplo 3 — Segmentos personalizados para B2B", html:`<p>Software de gestão para clínicas: segmento personalizado de pessoas que pesquisaram \"sistema para clínica\", \"prontuário eletrônico\" e de interessados em URLs de concorrentes. CPL 40% menor que interesses genéricos de \"saúde\".</p>`}
 ],
 guiada: {
  intro: "Produza um vídeo simples e configure a campanha na conta de teste.",
  passos: [
   "Escreva um roteiro de 20–30 s no modelo ABCD para a assistência técnica (ou outro negócio).",
   "Grave com o celular e edite no CapCut em 9:16 e 16:9, com legenda no terço central.",
   "Suba no YouTube como não listado (ou use um vídeo de exemplo seu).",
   "Na conta de teste, crie uma campanha Demand Gen com segmento personalizado de termos de pesquisa e uma lista de clientes fictícia.",
   "Crie o anúncio de vídeo com título, CTA e URL com UTMs.",
   "Defina as métricas e o critério de sucesso (inclusive como medir efeito indireto)."
  ],
  check: [
   "Roteiro ABCD escrito",
   "Vídeo editado em 9:16 e 16:9",
   "Vídeo no YouTube (não listado)",
   "Campanha Demand Gen com segmento personalizado criada",
   "Anúncio de vídeo configurado",
   "Métricas e critério de sucesso definidos"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia de programação para adolescentes (ticket R$ 3.600/ano, decisão dos pais) tem Pesquisa saturada: parcela de impressões 85%, CPA R$ 120, poucos termos novos. O dono quer crescer 50% em matrículas no semestre e tem vídeos de alunos apresentando projetos.",
  tarefa: "Proponha uma estratégia de YouTube/Demand Gen: públicos (pais, interesses, segmentos personalizados, listas), formatos, 2 roteiros ABCD, orçamento, metas, como medir efeito direto e indireto e como integrar com a Pesquisa e o remarketing.",
  criterios: [
   "Reconhece a saturação da Pesquisa e o papel do vídeo em gerar demanda",
   "Públicos coerentes com o decisor (pais) e segmentos personalizados relevantes",
   "Roteiros com gancho nos 5 s, marca cedo e CTA claro",
   "Métricas diretas e indiretas (busca de marca, teste geográfico)",
   "Integração com remarketing e Pesquisa"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para gerar variações de gancho de vídeo e avalie.",
  prompt: "Escreva 10 ganchos de até 5 segundos (falados) para anúncios do YouTube de uma escola de programação para adolescentes, dirigidos aos pais. Depois escreva 1 roteiro completo de 30 segundos no modelo ABCD do Google com indicação de cenas, falas e textos na tela.",
  validar: [
   "Os ganchos funcionam sem som? (Muita gente assiste sem áudio: precisa de texto na tela.)",
   "Algum gancho promete resultado (\"seu filho vai ganhar R$ 10 mil\")? Corte.",
   "A marca aparece nos primeiros segundos do roteiro?",
   "Os ganchos falam com os pais (decisores) ou com os adolescentes?"
  ],
  armadilha: "IAs geram ganchos genéricos de \"curiosidade\" que funcionam mal sem contexto visual e às vezes prometem ganhos."
 },
 agencia: {
  intro: "Avalie o uso de vídeo em 1 cliente (somente leitura).",
  tarefas: [
   "Verifique se há canal do YouTube vinculado e listas de remarketing de vídeo.",
   "Liste os vídeos disponíveis do cliente que poderiam virar anúncio.",
   "Proponha 1 teste de Demand Gen com orçamento e critério."
  ],
  entregavel: "proposta de teste de vídeo com roteiro e métricas."
 },
 erros: [
  ["Vídeo que começa com logo e música", "Pulado antes de comunicar. Gancho nos primeiros 5 s."],
  ["Usar só formato horizontal", "Perde Shorts e mobile. Tenha versão 9:16."],
  ["Julgar vídeo só por conversão de clique", "Ignora efeito em busca e visualizações engajadas. Meça indiretamente."],
  ["Público genérico de interesses amplos", "Use segmentos personalizados por termos e listas próprias."],
  ["Sem legenda/texto na tela", "Muitos assistem sem som."]
 ],
 glossario: [
  ["Demand Gen","Campanha visual (imagem/vídeo) em YouTube, Discover, Gmail e Display para gerar demanda."],
  ["In-stream pulável","Anúncio de vídeo que pode ser pulado após 5 segundos."],
  ["Bumper","Anúncio de vídeo não pulável de 6 segundos."],
  ["Segmento personalizado","Público criado a partir de termos pesquisados, URLs ou apps de interesse."],
  ["Visualização engajada","Visualização significativa de um anúncio de vídeo usada para atribuição."],
  ["ABCD","Modelo do Google para criativos de vídeo: Atenção, Branding, Conexão, Direção."],
  ["Search lift","Aumento de buscas pela marca causado por campanhas."]
 ],
 materiais: [G_DOCS.ajuda, ["Think with Google","https://www.thinkwithgoogle.com","Conteúdo oficial"], G_DOCS.skillshop, ["Google Trends","https://trends.google.com.br","Ferramenta oficial"]],
 quiz: [
  {n:1, q:"Qual a duração do bumper ad?", o:["6 segundos","15 segundos","30 segundos","60 segundos"], c:0, e:"Bumpers têm 6 s e não podem ser pulados."},
  {n:2, q:"Por que o gancho precisa estar nos primeiros 5 segundos no in-stream pulável?", o:["Exigência legal","Porque a pessoa pode pular após 5 s","Para reduzir CPM","Porque o vídeo é cortado"], c:1, e:"Antes do botão de pular é a única janela garantida."},
  {n:1, q:"O que é um segmento personalizado?", o:["Lista de e-mails","Público definido por termos pesquisados, URLs ou apps de interesse","Exclusão de público","Público de concorrentes obrigatoriamente"], c:1, e:"Permite alcançar quem pesquisou temas relevantes."},
  {n:2, q:"Qual tipo de campanha do Google é mais parecido com Meta Ads?", o:["Pesquisa","Demand Gen","Shopping","App"], c:1, e:"Visual, orientada por criativo e público."},
  {n:3, q:"Vídeo com poucas conversões diretas, mas buscas pela marca subiram 30% na região. Como avaliar?", o:["Pausar por baixa conversão","Considerar o efeito indireto (search lift) e validar com teste geográfico/CRM","Aumentar lance","Trocar para bumper"], c:1, e:"Vídeo frequentemente atua indiretamente."},
  {n:1, q:"O que significa o \"B\" no ABCD?", o:["Budget","Branding: marca cedo e frequente","Bumper","Bid"], c:1, e:"Marca visível e audível desde o início."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m2-l8"] = {
 porque: "o Smart Bidding é tão bom quanto as conversões que recebe. Configurar conversões primárias corretas, conversões otimizadas e importar o resultado do CRM é o que transforma o Google Ads de \"gerador de cliques\" em máquina de clientes.",
 prereq: "aula 7 do Módulo 1 (conceitos de tag/evento) e aula 1 deste módulo (gclid).",
 objetivos: [
  "Criar ações de conversão e definir primárias × secundárias e metas de conversão.",
  "Instalar a tag do Google (diretamente ou via GTM) com vinculador de conversões.",
  "Configurar conversões otimizadas (enhanced conversions) para web e para leads.",
  "Importar conversões offline do CRM usando gclid (e identificadores de usuário), com valores.",
  "Entender modo de consentimento, contagem (uma/todas), janelas e modelo de atribuição."
 ],
 fundamentos: `
<h3>Ações de conversão</h3>
<p>Uma ação de conversão define o que conta como resultado. Fontes: site (tag), chamadas (do anúncio ou do site com número de encaminhamento), app, importação (GA4, CRM, arquivos/API) e conversões de loja. Para cada ação:</p>
<table><tr><th>Configuração</th><th>Opções e recomendação</th></tr>
<tr><td>Categoria</td><td>Envio de formulário de lead, contato, compra, agendamento, lead qualificado, lead convertido...</td></tr>
<tr><td><b>Primária ou secundária</b></td><td>Primárias entram na coluna \"Conversões\" e são usadas pelos lances; secundárias só observação (\"Todas as conversões\")</td></tr>
<tr><td>Valor</td><td>Fixo, variável (compra) ou nenhum; use valores para lances por valor</td></tr>
<tr><td>Contagem</td><td><b>Uma</b> (leads: 1 por clique) ou <b>Todas</b> (compras)</td></tr>
<tr><td>Janela de conversão</td><td>Clique: até 90 dias; ajuste ao ciclo de venda</td></tr>
<tr><td>Modelo de atribuição</td><td>Baseado em dados (padrão) ou último clique</td></tr></table>

<h3>Hierarquia recomendada para geração de leads</h3>
<pre>Primária:   Lead qualificado (importado do CRM)   ← quando houver volume
            Envio de formulário validado / ligação ≥ 60 s  ← enquanto não houver
Secundária: Clique no WhatsApp, clique no telefone, visualização da página de preço
Valor:      opcional — valores diferentes por etapa (lead R$ 50, qualificado R$ 300, venda = valor real)</pre>

<h3>Tag do Google e GTM</h3>
<p>A <b>tag do Google</b> (gtag.js) é a base para Google Ads e GA4. No GTM, a configuração típica é: tag \"Tag do Google\" (ID AW-…), tag \"Vinculador de conversões\" em todas as páginas (guarda o gclid em cookie primário) e tag \"Acompanhamento de conversões do Google Ads\" (ID e rótulo da conversão) disparada no sucesso (página de obrigado, evento de dataLayer). Teste com o modo de visualização e o Tag Assistant.</p>

<h3>Conversões otimizadas (enhanced conversions)</h3>
<ul>
<li><b>Para web</b>: no momento da conversão, a tag envia dados primários do usuário (e-mail, telefone, nome, endereço) normalizados e com hash SHA-256. O Google usa para recuperar conversões que cookies não capturariam.</li>
<li><b>Para leads</b>: o hash do e-mail/telefone é enviado no envio do formulário; depois, quando o lead vira venda no CRM, você importa a conversão usando o mesmo e-mail/telefone (com hash), sem depender do gclid.</li>
<li>Requer aceitar os termos de dados do cliente e informar no aviso de privacidade. Respeite consentimento.</li>
</ul>

<h3>Importação de conversões offline (CRM → Google Ads)</h3>
<ol>
<li>Capture o <code>gclid</code> da URL no formulário (campo oculto) e salve no CRM com o lead. Em iOS podem vir <code>gbraid</code>/<code>wbraid</code>.</li>
<li>Crie no Google Ads ações de conversão do tipo importação (ex.: \"Lead qualificado\", \"Venda fechada\").</li>
<li>Quando o lead muda de etapa, envie: gclid (ou identificadores de conversões otimizadas para leads), nome da conversão, data/hora com fuso, valor e moeda.</li>
<li>Formas de envio: upload de planilha (manual/agendado), integrações nativas de CRM (HubSpot, Salesforce...), Gerenciador de dados do Google, API do Google Ads (ou n8n/Zapier).</li>
<li>Respeite o prazo: conversões devem ser importadas dentro da janela de conversão configurada (até 90 dias do clique).</li>
</ol>

<h3>Modo de consentimento</h3>
<p>Com o modo de consentimento, as tags ajustam o comportamento conforme a escolha do visitante (ad_storage, analytics_storage, ad_user_data, ad_personalization). Sem consentimento, enviam sinais sem cookies (modo avançado) ou não disparam (modo básico), e o Google pode modelar conversões. Na União Europeia é exigido para recursos de mensuração; no Brasil, é boa prática alinhada à LGPD e ao banner de cookies do site.</p>

<h3>Conversões do GA4 x tag do Google Ads</h3>
<p>Você pode importar eventos-chave do GA4 para o Google Ads. A tag nativa do Google Ads costuma ser mais precisa para lances (atribuição própria, menor atraso). Prática comum: tag do Google Ads (com conversões otimizadas) como primária; eventos do GA4 importados como secundários para comparação. Nunca deixe o mesmo evento primário duas vezes (GA4 + tag) — conta em dobro.</p>`,
 funcionamento: `
<h3>Do clique à conversão importada</h3>
<p>1) Clique no anúncio → URL com <code>gclid</code>. 2) O vinculador de conversões grava o gclid em cookie primário (<code>_gcl_aw</code>). 3) O formulário lê o gclid (da URL ou do cookie) e envia junto ao CRM. 4) O lead é qualificado 3 dias depois → a automação envia ao Google Ads: gclid + \"Lead qualificado\" + data/hora + valor. 5) O Google associa ao clique, à campanha e à palavra-chave, e o Smart Bidding aprende.</p>
<h3>Diagnóstico</h3>
<p>Em <i>Metas → Resumo</i>, cada ação mostra status (Ativa, Sem conversões recentes, Tag inativa, Configuração incorreta) e o diagnóstico de conversões otimizadas. Uploads mostram linhas aceitas e erros (gclid inválido, data fora da janela, conversão inexistente).</p>
<h3>Contagem \"Uma\" para leads</h3>
<p>Se a mesma pessoa envia 3 formulários após um clique, \"Uma\" conta 1 conversão (correto para leads); \"Todas\" contaria 3 (correto para compras).</p>`,
 diagrama: {tipo:"fluxo", titulo:"Conversões offline com gclid", nos:[["Clique","?gclid=..."],["Vinculador","cookie _gcl_aw"],["Formulário","campo oculto gclid"],["CRM","lead + gclid + etapa"],["Importação","gclid, ação, data/hora, valor"],["Smart Bidding","otimiza para qualificados"]]},
 tool: "utm",
 demo: {
  google:true,
  intro: "Configuração de conversões primárias, tag via GTM e importação do CRM.",
  ambiente: "Google Ads · Metas e GTM (simulado)",
  passos: [
   {tela:"Metas · Conversões · Resumo", campos:[["Envio de formulário (site)","Primária · Uma · janela 30 d"],["Clique no WhatsApp","Secundária",true],["Ligação do anúncio ≥ 60 s","Primária"],["Lead qualificado (importação)","Primária (após volume) · valor R$ 300"]], narracao:"Primárias apenas para ações de qualidade. Cliques no WhatsApp viram secundárias para observação."},
   {tela:"GTM · Tags", campos:[["Tag do Google (AW-123456789)","Todas as páginas"],["Vinculador de conversões","Todas as páginas",true],["Conversão Google Ads — Lead","Acionador: evento dataLayer form_success"],["Dados do usuário (conversões otimizadas)","Variável de dados fornecidos pelo usuário: email, phone"]], narracao:"O vinculador garante o gclid em cookie; a conversão dispara no sucesso do formulário com dados para conversões otimizadas."},
   {tela:"Tag Assistant · Visualização", campos:[["Evento","form_success"],["Tags disparadas","Conversão Google Ads — Lead ✓",true],["Dados do usuário","em, ph detectados (hash aplicado)"]], narracao:"Confirme o disparo e a presença dos dados do usuário antes de publicar a versão."},
   {tela:"Metas · Uploads · Importar conversões", campos:[["Fonte","Integração do CRM (HubSpot)"],["Mapeamento","Etapa \"Qualificado\" → Lead qualificado · \"Ganho\" → Venda (valor do negócio)",true],["Frequência","Diária"],["Último upload","142 linhas · 139 aceitas · 3 erros (gclid ausente)"]], narracao:"A integração envia as etapas do CRM. Linhas sem gclid indicam leads de outras origens ou falha na captura."},
   {tela:"Configurações · Modo de consentimento", campos:[["Banner","CMP do site integrada"],["Parâmetros","ad_storage, analytics_storage, ad_user_data, ad_personalization",true],["Modo","Avançado"]], narracao:"Tags respeitam o consentimento informado pelo banner do site."}
  ],
  videos: [{t:"Central de Ajuda — conversões otimizadas", url:"https://support.google.com/google-ads/answer/9888656", nota:"Documentação oficial"},{t:"Central de Ajuda — importação de conversões offline", url:"https://support.google.com/google-ads/answer/2401634", nota:"Documentação oficial"},{t:"Guia técnico do modo de consentimento", url:"https://developers.google.com/tag-platform/security/guides/consent", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Duplicação GA4 + tag", html:`<p>Uma conta tinha o evento <code>generate_lead</code> do GA4 importado como primário <b>e</b> a tag de conversão do Google Ads também primária. Resultado: cada lead contava 2 vezes; o Smart Bidding achava o CPA metade do real e lances subiram. Solução: GA4 como secundária.</p>`},
  {t:"Exemplo 2 — Otimizando para venda", html:`<p>Uma empresa fictícia de energia solar importou \"Proposta enviada\" (R$ 1.000) e \"Contrato assinado\" (valor real ~R$ 25.000) e passou para Maximizar valor da conversão. Em 3 meses, o custo por contrato caiu 28%, enquanto o CPL subiu 15% — o sistema passou a buscar leads de maior potencial.</p>`},
  {t:"Exemplo 3 — Formato de upload offline", html:`<pre>Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency
Cj0KCQjw...AbC,Lead qualificado,2026-12-18 14:32:00-03:00,300,BRL
Cj0KCQjw...XyZ,Venda fechada,2026-12-20 10:05:00-03:00,4800,BRL</pre><p>Data/hora com fuso; nome idêntico ao da ação de conversão.</p>`}
 ],
 guiada: {
  intro: "Configure na conta de teste e na sua página de laboratório (Módulo 1, aula 7).",
  passos: [
   "Na conta de teste, crie as ações: Envio de formulário (primária, Uma), Clique no WhatsApp (secundária) e Lead qualificado (importação).",
   "No GTM do laboratório, crie: Tag do Google, Vinculador de conversões e a tag de conversão disparada na página /obrigado.",
   "Adicione ao formulário de teste um campo oculto que lê o gclid da URL (teste com ?gclid=TESTE123).",
   "Teste com o modo de visualização/Tag Assistant e confirme os disparos.",
   "Monte uma planilha de upload offline no formato do Exemplo 3 com 3 linhas fictícias.",
   "Use a calculadora da aba Funcionamento para gerar URLs com UTMs e verifique que o gclid é preservado.",
   "Escreva a hierarquia de conversões (primárias, secundárias, valores) para a assistência técnica."
  ],
  check: [
   "Ações de conversão criadas com primária/secundária",
   "Tags no GTM criadas (Google, vinculador, conversão)",
   "Campo oculto de gclid funcionando",
   "Disparos confirmados no Tag Assistant",
   "Planilha de upload offline montada",
   "URLs com UTM geradas",
   "Hierarquia de conversões escrita"
  ]
 },
 independente: {
  cenario: "Uma clínica fictícia de estética usa Google Ads com Maximizar conversões. Conversões primárias: \"page_view /contato\" (importada do GA4), \"clique no WhatsApp\" e \"ligação de qualquer duração\". O CRM (Kommo) registra agendamentos e procedimentos fechados, mas sem gclid. O site tem banner de cookies que não está integrado às tags.",
  tarefa: "Desenhe o novo plano de mensuração do Google Ads: ações de conversão (primárias/secundárias, contagem, janelas, valores), implementação no GTM, captura de gclid e envio ao CRM, importação de agendamento e venda (com qual método), conversões otimizadas, modo de consentimento e cronograma de transição do Smart Bidding (incluindo exclusões de dados se necessário).",
  criterios: [
   "Remove page_view e cliques genéricos como primários e justifica",
   "Define primárias de qualidade e plano de migração para CRM",
   "Captura gclid/gbraid/wbraid e propaga ao CRM",
   "Escolhe método de importação e formato com fuso e valores",
   "Inclui conversões otimizadas e modo de consentimento integrado ao banner",
   "Cronograma de transição dos lances com cuidado na aprendizagem"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para gerar o código de captura de gclid e revise.",
  prompt: "Escreva um JavaScript para uma landing page que: (1) leia gclid, gbraid, wbraid e UTMs da URL; (2) salve em cookie primário por 90 dias; (3) preencha campos ocultos de um formulário com esses valores em visitas posteriores. Explique como testar e cuidados com consentimento (LGPD).",
  validar: [
   "O cookie só é gravado se houver consentimento de marketing (ou a IA ignorou isso)?",
   "O script sobrescreve um gclid antigo com vazio ao visitar sem parâmetros? (Não deveria.)",
   "Teste no laboratório com ?gclid=TESTE e confira os campos ocultos.",
   "Lembre que o vinculador de conversões do Google já grava _gcl_aw: há duplicação desnecessária?"
  ],
  armadilha: "Scripts gerados por IA frequentemente apagam o valor armazenado quando a URL não tem parâmetro e ignoram consentimento."
 },
 agencia: {
  intro: "Audite conversões de 1 cliente (somente leitura).",
  tarefas: [
   "Liste ações de conversão com origem, primária/secundária, contagem, janela e status.",
   "Verifique duplicações (GA4 + tag) e ações primárias de baixa qualidade.",
   "Verifique se o CRM guarda gclid e se há importação offline."
  ],
  entregavel: "auditoria de conversões com plano de correção priorizado."
 },
 erros: [
  ["Cliques e page_views como conversões primárias", "O Smart Bidding otimiza para comportamento de baixa intenção. Use primárias de qualidade."],
  ["Mesma conversão primária via GA4 e tag", "Contagem em dobro. Mantenha uma primária."],
  ["Contagem \"Todas\" para leads", "Infla leads por reenvios. Use \"Uma\"."],
  ["Não capturar gclid no CRM", "Impossível importar conversões offline por clique. Campo oculto + armazenamento."],
  ["Importar fora da janela ou sem fuso", "Linhas rejeitadas ou atribuídas errado. Respeite a janela e use fuso."],
  ["Tags ignorando o banner de consentimento", "Risco LGPD. Integre o modo de consentimento."]
 ],
 glossario: [
  ["Ação de conversão","Definição do que conta como resultado no Google Ads."],
  ["Conversão primária","Conversão usada nos lances e na coluna Conversões."],
  ["Conversão secundária","Conversão apenas para observação (Todas as conversões)."],
  ["Vinculador de conversões","Tag que armazena o gclid em cookie primário."],
  ["Conversões otimizadas","Envio de dados primários com hash para melhorar a mensuração (web e leads)."],
  ["Importação offline","Envio de conversões do CRM ao Google Ads (gclid ou dados com hash)."],
  ["gbraid / wbraid","Identificadores de clique usados em alguns cenários de iOS."],
  ["Modo de consentimento","Mecanismo que ajusta as tags ao consentimento do visitante."],
  ["Atribuição baseada em dados","Modelo que distribui o crédito entre interações com base em dados da conta."]
 ],
 materiais: [["Conversões otimizadas","https://support.google.com/google-ads/answer/9888656","Documentação oficial"],["Importação de conversões offline","https://support.google.com/google-ads/answer/2401634","Documentação oficial"], G_DOCS.consent, G_DOCS.gtm],
 quiz: [
  {n:1, q:"Qual a diferença entre conversão primária e secundária?", o:["Nenhuma","Primárias são usadas nos lances e na coluna Conversões; secundárias só para observação","Secundárias custam mais","Primárias vêm só do GA4"], c:1, e:"Defina primárias com cuidado: elas ensinam o Smart Bidding."},
  {n:1, q:"Qual contagem usar para leads?", o:["Todas","Uma","Nenhuma","Depende do dia"], c:1, e:"Uma conversão por clique evita inflar leads."},
  {n:2, q:"Para que serve o vinculador de conversões?", o:["Criar anúncios","Armazenar o gclid em cookie primário para atribuir conversões","Bloquear spam","Importar do GA4"], c:1, e:"Sem ele, conversões podem perder a ligação com o clique."},
  {n:2, q:"O que é necessário para importar uma venda do CRM por clique?", o:["Somente o nome do cliente","O gclid do lead, nome da ação, data/hora com fuso e valor","O CPF","Apenas o valor"], c:1, e:"O gclid liga a venda ao clique."},
  {n:3, q:"A mesma conversão de lead está primária via GA4 e via tag do Google Ads. Efeito?", o:["Mais precisão","Contagem em dobro, CPA aparente menor e lances distorcidos","Nenhum","Bloqueio da conta"], c:1, e:"Mantenha apenas uma como primária."},
  {n:3, q:"Uma clínica tem \"clique no WhatsApp\" como primária e o CPA está ótimo, mas os pacientes não aumentam. Próximo passo?", o:["Aumentar orçamento","Rebaixar cliques para secundária e otimizar para conversões de qualidade (agendamento importado)","Trocar anúncios","Desligar o Smart Bidding"], c:1, e:"O sistema está otimizando para cliques, não pacientes."},
  {n:1, q:"Conversões otimizadas para leads usam:", o:["Somente o gclid","E-mail/telefone com hash do formulário para depois casar com a conversão offline","Cookies de terceiros","O endereço IP apenas"], c:1, e:"Permite importar conversões mesmo sem gclid."}
 ]
};
