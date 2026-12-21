// Módulo 1 — Meta Ads · Aulas 4 a 6
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 4 ============================ */
PA.lessons["m1-l4"] = {
 porque: "segmentação mudou muito. Hoje a Meta encontra compradores melhor do que listas de interesses feitas à mão; o trabalho do gestor passou a ser dar bons sinais (dados de clientes, eventos de qualidade, criativos) e saber quando restringir. Quem ainda monta \"20 interesses\" está trabalhando como em 2018.",
 objetivos: [
  "Explicar como funcionam público Advantage+, segmentação detalhada, públicos personalizados e públicos semelhantes.",
  "Escolher o tipo de público adequado para prospecção, remarketing e retenção.",
  "Criar públicos personalizados de site, engajamento e lista de clientes respeitando a LGPD.",
  "Usar exclusões e controles da conta para evitar desperdício e sobreposição.",
  "Diagnosticar quando um público está pequeno, saturado ou sobreposto."
 ],
 fundamentos: `
<h3>Os quatro grandes tipos de público</h3>
<table>
<tr><th>Tipo</th><th>Como funciona</th><th>Melhor uso</th></tr>
<tr><td><b>Público Advantage+</b></td><td>A Meta encontra o público usando o histórico de conversões, o criativo e o contexto. Você pode dar <i>sugestões</i> (idade, interesses, públicos personalizados), que funcionam como ponto de partida, não como limite.</td><td>Prospecção na maioria das contas com rastreamento confiável.</td></tr>
<tr><td><b>Segmentação detalhada</b> (opções originais)</td><td>Interesses, dados demográficos e comportamentos definidos pela Meta. Pode ser ampliada automaticamente quando a Meta prevê melhor desempenho.</td><td>Contas novas sem histórico, nichos muito específicos, testes de mensagem por público.</td></tr>
<tr><td><b>Públicos personalizados</b></td><td>Pessoas que já tiveram contato com o negócio: visitaram o site, interagiram com o Instagram, assistiram vídeos, abriram formulário, estão na lista de clientes.</td><td>Remarketing, exclusões, retenção e origem de semelhantes.</td></tr>
<tr><td><b>Públicos semelhantes</b></td><td>A Meta encontra pessoas parecidas com uma origem (ex.: clientes que compraram), em 1% a 10% da população de um país.</td><td>Prospecção quando há boa origem; também como sugestão para Advantage+.</td></tr>
</table>

<h3>Limites fixos x sugestões</h3>
<p>Algumas configurações são <b>limites rígidos</b> que a Meta nunca ultrapassa: localização, idade mínima, exclusões de públicos personalizados (quando permitidas) e idioma em alguns casos. Os <b>controles da conta</b> permitem fixar localização, idade mínima e exclusões para toda a conta. Já idade máxima, gênero e interesses, quando usados com público Advantage+, são <b>sugestões</b>: a Meta pode entregar fora delas se prever resultado melhor.</p>
<div class="callout warn"><p>Não restrinja à toa. Cada restrição reduz o espaço de busca do sistema e tende a encarecer o CPM. Restrinja apenas por razão de negócio real (atende só uma cidade; produto só para maiores de 18; não quer quem já é cliente).</p></div>

<h3>Públicos personalizados em detalhe</h3>
<ul>
<li><b>Site</b>: pessoas que dispararam eventos do Pixel/API (ex.: visitaram a página de implantes nos últimos 30 dias; iniciaram checkout e não compraram). Retenção de até 180 dias.</li>
<li><b>Engajamento</b>: interagiram com o perfil do Instagram, com a Página, assistiram 50%/75%/95% de um vídeo, abriram ou enviaram formulário instantâneo, enviaram mensagem.</li>
<li><b>Lista de clientes</b>: arquivo com e-mails/telefones que a Meta transforma em hash e compara com as contas. Taxas de correspondência variam bastante; telefones com DDI <code>55</code> e e-mails pessoais costumam corresponder melhor.</li>
<li><b>Atividade offline/CRM</b>: eventos enviados pela API de Conversões (ex.: \"compareceu à avaliação\").</li>
</ul>

<h3>Públicos semelhantes</h3>
<ul>
<li>A origem precisa ter pessoas de um mesmo país e um volume mínimo (a Meta exige pelo menos 100; recomenda-se bem mais, de 1.000 a 50.000, para qualidade).</li>
<li><b>Qualidade da origem importa mais que tamanho</b>: \"clientes que fecharam\" é melhor origem que \"todos os leads\". Uma origem com valor (LTV) permite semelhantes por valor.</li>
<li>1% é o mais parecido com a origem; 1–3%, 3–5% etc. ampliam o alcance e reduzem a similaridade.</li>
</ul>

<h3>Exclusões e sobreposição</h3>
<p>Em prospecção, exclua clientes atuais e leads recentes para não pagar de novo por quem já converteu (quando o objetivo é aquisição). Evite conjuntos com públicos muito sobrepostos competindo no mesmo leilão: você disputa contra você mesmo. A ferramenta de sobreposição de públicos (em Públicos) mostra a interseção entre públicos salvos/personalizados.</p>

<h3>LGPD e listas de clientes</h3>
<p>Subir uma lista de clientes é <b>tratamento de dados pessoais</b>. É preciso que o cliente (controlador) tenha base legal para esse uso (por exemplo, consentimento para marketing ou legítimo interesse avaliado e documentado), que o aviso de privacidade informe o compartilhamento com plataformas de publicidade e que a lista seja minimizada (só os campos necessários). A agência não deve guardar cópias da lista em computadores pessoais nem em ferramentas externas.</p>`,
 funcionamento: `
<h3>Por que o \"público amplo\" funciona</h3>
<p>Com público amplo, o conjunto é elegível para milhões de pessoas. A cada leilão, o sistema prevê a taxa de ação estimada de cada pessoa usando sinais que você não tem: comportamento recente, interação com anúncios parecidos, histórico de conversão do seu conjunto de dados. O <b>criativo funciona como segmentação</b>: um vídeo de implante para pessoas de 55+ atrai e é entregue a esse perfil, mesmo sem restrição de idade.</p>
<p>Isso só funciona bem quando há <b>sinais de conversão de qualidade</b>. Uma conta nova, com Pixel sem eventos, ou que otimiza para um evento \"ruim\" (lead falso), faz o sistema aprender o perfil errado. Nesses casos, sugestões de público e segmentação detalhada ajudam no começo.</p>
<h3>Como a lista de clientes é comparada</h3>
<p>Você envia os dados; o Gerenciador normaliza e aplica hash SHA-256 no navegador antes do envio; a Meta compara os hashes com os de suas contas e depois descarta os não correspondidos. Por isso a formatação importa: <code>Maria@Exemplo.com</code> e <code>maria@exemplo.com</code> geram hashes diferentes se não forem normalizados (você verá isso na aula 8).</p>
<h3>Tamanho e saturação</h3>
<p>Remarketing com público pequeno (ex.: 2.000 visitantes) e verba alta leva a frequência muito alta em poucos dias: CPM sobe, CTR cai e as pessoas ficam irritadas. Ajuste a verba ao tamanho e use janelas de tempo coerentes.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Estratégia de públicos ao longo do funil", nos:[["Prospecção","Advantage+ / amplo com localização · exclui clientes"],["Sinais","criativos diversos + eventos de qualidade"],["Remarketing","site 30d, engajamento IG 90d, vídeo 75%"],["Conversão","leads/compra"],["Retenção","lista de clientes · upsell"],["Origem de semelhantes","clientes de maior valor"]], legenda:"Os clientes que fecham alimentam semelhantes e exclusões; o funil se retroalimenta."},
 demo: {
  intro: "Criação de três públicos personalizados e um semelhante para a clínica fictícia.",
  ambiente: "Gerenciador de Anúncios · Públicos (simulado)",
  passos: [
   {tela:"Públicos · Criar público personalizado · Site", campos:[["Origem","Conjunto de dados: Sorriso Serra"],["Eventos","Pessoas que visitaram páginas específicas"],["URL contém","/implantes",true],["Retenção","30 dias"],["Nome","SITE-IMPLANTES-30D"]], narracao:"Público de quem demonstrou interesse específico em implantes no último mês. Nome padronizado com origem, recorte e janela."},
   {tela:"Públicos · Criar público personalizado · Instagram", campos:[["Origem","Conta do Instagram @sorrisoserra"],["Evento","Qualquer pessoa que interagiu com esta conta profissional",true],["Retenção","90 dias"],["Nome","ENG-IG-90D"]], narracao:"Engajamento do Instagram é um ótimo público de remarketing para negócios locais com pouco tráfego no site."},
   {tela:"Públicos · Lista de clientes", campos:[["Arquivo","pacientes_fechados_2025.csv (e-mail, telefone, cidade)"],["Identificadores mapeados","email, phone, ct",true],["Base legal confirmada pelo cliente","Sim — aviso de privacidade atualizado"],["Nome","LISTA-PACIENTES-FECHADOS"]], narracao:"Apenas campos necessários. Confirme com o cliente a base legal antes de subir. O arquivo não deve ficar salvo no seu computador depois."},
   {tela:"Públicos · Criar público semelhante", campos:[["Origem","LISTA-PACIENTES-FECHADOS"],["Localização","Brasil"],["Tamanho","1%",true],["Nome","LAL-1-PACIENTES-BR"]], narracao:"Semelhante de 1% a partir de quem fechou, não de todos os leads. Para negócio local, a localização do conjunto restringirá depois para Serra + 15 km."},
   {tela:"Conjunto · Público", campos:[["Localização","Serra, ES + 15 km (limite rígido)"],["Público Advantage+","Ativado · sugestão: LAL-1-PACIENTES-BR",true],["Excluir","LISTA-PACIENTES-FECHADOS, LEADS-30D"],["Idade mínima","25 (controle da conta)"]], narracao:"Advantage+ com o semelhante como sugestão e exclusões de quem já é paciente ou lead recente."}
  ],
  videos: [{t:"Meta Blueprint — públicos personalizados, semelhantes e Advantage+", url:"https://www.facebook.com/business/learn", nota:"Busque por \"Advantage+ audience\" e \"públicos personalizados\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Os 20 interesses", ctx:"Conta herdada", html:`<p>Uma loja de cosméticos fictícia tinha 9 conjuntos, cada um com um grupo de interesses (\"maquiagem\", \"Sephora\", \"skincare\"...). Todos com CPM alto e frequência subindo. Ao consolidar em 1 conjunto de público Advantage+ com 8 criativos de ângulos diferentes, o CPA caiu e a análise passou a ser feita por criativo (qual ângulo traz cliente) em vez de por interesse.</p>`},
  {t:"Exemplo 2 — Origem ruim, semelhante ruim", html:`<p>Uma escola fictícia criou semelhante a partir de \"todos os leads\" do formulário instantâneo — metade com telefone inválido. O semelhante reproduziu o perfil de quem preenche sem intenção. Trocar a origem para \"alunos matriculados nos últimos 12 meses\" (1.400 pessoas) melhorou a taxa de matrícula dos leads.</p>`},
  {t:"Exemplo 3 — Remarketing saturado", html:`<p>Público: 1.800 visitantes em 30 dias. Verba de remarketing: R$ 80/dia. Em 6 dias, frequência 9,4, CTR caiu de 1,9% para 0,5%. Correção: verba de R$ 15/dia, janela ampliada para 60 dias incluindo engajamento do Instagram e 3 criativos de objeções diferentes.</p>`}
 ],
 guiada: {
  intro: "No laboratório, crie os públicos sem custo (públicos podem ser criados mesmo sem rodar anúncios).",
  passos: [
   "Crie um público personalizado de engajamento da sua Página de teste (90 dias) com nome padronizado.",
   "Crie um público personalizado de site a partir do conjunto de dados \"Laboratório\" (mesmo que ainda esteja vazio) para \"todas as visitas — 30 dias\".",
   "Monte uma planilha fictícia de 20 clientes (dados inventados, ex.: teste01@exemplo.com) e veja a tela de importação de lista de clientes até o mapeamento de colunas. Não é necessário concluir o envio.",
   "Em um conjunto de rascunho, configure localização por raio, público Advantage+ com uma sugestão e uma exclusão.",
   "Escreva, em 5 linhas, a estratégia de públicos (prospecção, remarketing, exclusão) para a clínica fictícia."
  ],
  check: [
   "Público de engajamento criado com nome padronizado",
   "Público de site criado a partir do conjunto de dados",
   "Explorei a importação de lista de clientes com dados fictícios",
   "Conjunto de rascunho com localização, Advantage+, sugestão e exclusão",
   "Estratégia de públicos escrita"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de móveis planejados em Vila Velha/ES atende num raio de 40 km. Ticket médio R$ 18.000. O site recebe 6.000 visitas/mês; o Instagram tem 25.000 seguidores; a loja tem planilha com 2.300 clientes dos últimos 4 anos (nome, telefone, e-mail, valor do projeto). Verba: R$ 9.000/mês. Os leads hoje vêm de interesse \"decoração\" e custam R$ 60, mas só 3% viram projeto.",
  tarefa: "Desenhe a estratégia de públicos: quais públicos criar (com nome padronizado, origem e janela), como usá-los em prospecção, remarketing e exclusão, qual origem usar para semelhantes, quanto da verba vai para cada parte e quais cuidados de LGPD tomar com a planilha.",
  criterios: [
   "Propõe prospecção com Advantage+ ou amplo com localização e justifica",
   "Escolhe origem de semelhante por valor/qualidade (ex.: clientes com projeto acima de X)",
   "Dimensiona o remarketing ao tamanho dos públicos (frequência)",
   "Define exclusões coerentes",
   "Trata a planilha com base legal, minimização e sem guardar cópias",
   "Explica como medir se a mudança melhorou a taxa de leads → projeto"
  ],
  min: 550
 },
 ia: {
  intro: "Peça à IA para revisar uma estratégia de públicos e use-a para levantar riscos que você não viu — mas confira as afirmações sobre regras da plataforma.",
  prompt: "Revise esta estratégia de públicos para Meta Ads de uma loja de móveis planejados (cole sua resposta da prática independente aqui, SEM dados pessoais). Aponte: riscos de sobreposição, públicos pequenos demais para a verba, problemas de LGPD e o que você mudaria. Indique quando sua recomendação depende de regras da Meta que podem ter mudado.",
  validar: [
   "Confira na Central de Ajuda os requisitos atuais de origem de público semelhante (tamanho mínimo, país).",
   "Se a IA sugerir \"segmentar por renda\" ou \"por bairro nobre\", verifique se a opção existe no Brasil e se não esbarra em políticas de discriminação.",
   "Avalie se a IA percebeu a questão de base legal para a planilha de clientes."
  ],
  armadilha: "IAs frequentemente recomendam opções de segmentação que não existem no Brasil ou foram removidas (ex.: renda familiar dos EUA, alguns interesses sensíveis)."
 },
 agencia: {
  intro: "Faça um levantamento de públicos de 1 cliente da agência (somente leitura).",
  tarefas: [
   "Liste os públicos personalizados existentes, com tamanho e data de atualização.",
   "Identifique públicos obsoletos, sem uso ou com nomes fora do padrão.",
   "Verifique se a prospecção exclui clientes/leads recentes quando faz sentido."
  ],
  entregavel: "inventário de públicos com recomendações (manter, renomear, recriar, excluir)."
 },
 erros: [
  ["Empilhar dezenas de interesses em vários conjuntos", "Fragmenta o aprendizado e aumenta o CPM. Consolide e diversifique criativos."],
  ["Semelhante feito de \"todos os leads\"", "Reproduz o perfil de leads ruins. Use quem converteu de verdade e, se possível, por valor."],
  ["Remarketing com verba desproporcional ao público", "Frequência explode. Dimensione a verba ao tamanho e amplie janelas/fontes."],
  ["Subir lista de clientes sem base legal", "Risco LGPD para o cliente e a agência. Confirme base legal, aviso de privacidade e minimização."],
  ["Restringir idade/gênero \"por intuição\"", "Reduz o espaço de busca. Restrinja só por razão de negócio e teste."],
  ["Esquecer exclusões em prospecção", "Você paga para alcançar quem já é cliente ou acabou de virar lead."]
 ],
 glossario: [
  ["Público Advantage+","Opção em que a Meta define o público automaticamente usando sinais de conversão; sugestões servem de ponto de partida."],
  ["Segmentação detalhada","Interesses, comportamentos e dados demográficos definidos pela Meta."],
  ["Público personalizado","Público de pessoas que já interagiram com o negócio (site, app, engajamento, lista de clientes, offline)."],
  ["Público semelhante (lookalike)","Pessoas parecidas com uma origem, em faixas de 1% a 10% da população de um país."],
  ["Controles da conta","Configurações que impõem limites para toda a conta (localização, idade mínima, exclusões)."],
  ["Sobreposição de públicos","Interseção entre públicos de conjuntos diferentes que competem no mesmo leilão."],
  ["Taxa de correspondência","Percentual da lista de clientes que a Meta conseguiu associar a contas."],
  ["Retenção (janela)","Período em que uma pessoa permanece no público após a ação (ex.: 30 dias)."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.blueprint, ["LGPD — Lei 13.709/2018","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm","Legislação"]],
 quiz: [
  {n:1, q:"No público Advantage+, idade máxima e interesses informados funcionam como:", o:["Limites rígidos","Sugestões que a Meta pode ultrapassar se prever melhor resultado","Exclusões","Requisitos de política"], c:1, e:"São pontos de partida. Localização e idade mínima seguem como limites."},
  {n:1, q:"Qual é a melhor origem para um público semelhante?", o:["Todos os seguidores do Instagram","Todos os leads, inclusive inválidos","Clientes que efetivamente compraram, de preferência com valor","Visitantes de qualquer página nos últimos 3 dias"], c:2, e:"A qualidade da origem define o perfil que a Meta vai procurar."},
  {n:2, q:"Um público de remarketing tem 1.500 pessoas e você coloca R$ 100/dia. O que tende a acontecer?", o:["CPM cai","Frequência muito alta, saturação e queda de CTR","A Meta amplia automaticamente para 1 milhão","Nada muda"], c:1, e:"Público pequeno com verba alta satura rapidamente."},
  {n:2, q:"Em uma campanha de aquisição para uma clínica, qual exclusão faz sentido?", o:["Excluir pessoas de 25 a 60 anos","Excluir pacientes atuais e leads recentes","Excluir o Instagram","Excluir Stories"], c:1, e:"Evita pagar para alcançar quem já converteu, quando o objetivo é adquirir novos pacientes."},
  {n:1, q:"Por que a formatação da lista de clientes importa?", o:["Porque a Meta lê o arquivo em texto puro","Porque os dados são normalizados e transformados em hash; formatos diferentes geram hashes diferentes e reduzem a correspondência","Porque a Meta cobra por linha","Não importa"], c:1, e:"E-mails em minúsculas, telefones com DDI e sem símbolos aumentam a correspondência."},
  {n:3, q:"Uma conta nova, sem histórico no Pixel, vende um produto de nicho (equipamento para apicultura). Qual abordagem inicial faz mais sentido?", o:["Público Advantage+ sem nenhuma sugestão","Segmentação detalhada/sugestões de interesse relacionadas para dar direção inicial, ampliando conforme os eventos se acumulam","Semelhante 10% de seguidores","Remarketing apenas"], c:1, e:"Sem sinais de conversão, sugestões e segmentação detalhada ajudam o sistema a começar no lugar certo."},
  {n:1, q:"Subir uma lista de clientes na Meta é, para a LGPD:", o:["Irrelevante, porque vira hash","Tratamento de dados pessoais que exige base legal e transparência","Proibido no Brasil","Permitido apenas para empresas públicas"], c:1, e:"O hash é uma medida de segurança, mas o envio e o uso ainda são tratamento de dados pessoais."}
 ]
};

/* ============================ AULA 5 ============================ */
PA.lessons["m1-l5"] = {
 porque: "a maioria das contas que \"param de funcionar\" sofre de problemas de entrega: orçamento incompatível com o custo do evento, edições que reiniciam o aprendizado, lances mal configurados. Entender a mecânica evita prejuízo e permite explicar ao cliente o que está acontecendo.",
 objetivos: [
  "Diferenciar orçamento diário e vitalício e prever como o gasto varia ao longo dos dias.",
  "Escolher a estratégia de lance (maior volume, meta de custo por resultado, limite de lance, ROAS mínimo) para cada situação.",
  "Explicar a fase de aprendizado, o que a reinicia e como dimensionar orçamento para sair dela.",
  "Decidir entre posicionamentos Advantage+ e manuais com base em dados e formato do criativo."
 ],
 fundamentos: `
<h3>Orçamento diário x vitalício</h3>
<ul>
<li><b>Diário</b>: valor médio por dia. Em alguns dias a Meta pode gastar mais (até cerca de 75% acima) quando há oportunidades melhores, compensando em outros, mas sem ultrapassar 7× o orçamento diário em uma semana-calendário. Não se assuste com variações diárias.</li>
<li><b>Vitalício</b>: valor total para um período com início e fim. Permite programação de horários (ex.: só em horário comercial). Bom para ações com data marcada.</li>
</ul>

<h3>Estratégias de lance</h3>
<table>
<tr><th>Estratégia</th><th>O que faz</th><th>Quando usar</th><th>Risco</th></tr>
<tr><td><b>Maior volume</b></td><td>Gasta todo o orçamento buscando o máximo de resultados</td><td>Começo, coleta de dados, quando o custo está dentro da meta</td><td>Custo por resultado pode subir em leilões caros</td></tr>
<tr><td><b>Meta de custo por resultado</b></td><td>Busca manter o custo médio perto de um valor</td><td>Quando você conhece o CPA aceitável e quer estabilidade ao escalar</td><td>Meta baixa demais → não gasta o orçamento</td></tr>
<tr><td><b>Limite de lance</b></td><td>Define o máximo por leilão</td><td>Anunciantes avançados, com bom conhecimento da taxa de conversão</td><td>Entrega muito restrita se mal calibrado</td></tr>
<tr><td><b>Meta de ROAS</b> (valor)</td><td>Busca um retorno mínimo sobre o gasto</td><td>E-commerce com valor de compra bem rastreado</td><td>Exige valor de conversão confiável</td></tr>
</table>

<h3>A fase de aprendizado</h3>
<p>Quando um conjunto é criado ou sofre <b>edição significativa</b>, o sistema precisa explorar para descobrir onde estão os resultados. A Meta indica que o conjunto sai do aprendizado após aproximadamente <b>50 eventos de otimização em 7 dias</b> desde a última edição significativa. Se isso não acontece, aparece <b>\"Aprendizado limitado\"</b>.</p>
<p>Durante o aprendizado, custos são mais instáveis. Por isso:</p>
<ul>
<li>dimensione o orçamento: <code>orçamento diário ≥ CPA esperado × 50 ÷ 7</code> (use a calculadora em Funcionamento);</li>
<li>evite edições significativas: mudar público, posicionamento, evento de otimização, estratégia de lance, adicionar anúncios, grandes mudanças de orçamento, pausar por muitos dias;</li>
<li>agrupe mudanças e faça-as de uma vez, com intervalo.</li>
</ul>
<div class="callout"><p><b>Aprendizado limitado não é sentença de morte.</b> Se o custo por resultado está bom para o negócio, você pode manter. É um aviso de que a entrega está instável e de que você tem pouco volume para otimizar.</p></div>

<h3>Posicionamentos</h3>
<p>Posicionamentos são os lugares onde o anúncio aparece: Feed do Facebook e do Instagram, Stories, Reels, Explorar, Marketplace, Messenger, Threads, Audience Network, entre outros. Com <b>posicionamentos Advantage+</b>, a Meta distribui a verba onde o resultado está mais barato. Manualmente, você escolhe.</p>
<ul>
<li>Prefira Advantage+ e garanta criativos nos formatos certos (1:1 ou 4:5 para feed; 9:16 para Stories/Reels), usando a personalização por posicionamento.</li>
<li>Restrinja quando houver motivo: Audience Network trazendo cliques acidentais em formulários; política de marca (brand safety); criativo que não funciona em vertical.</li>
<li>Analise por posicionamento em <i>Detalhamento → Por entrega → Posicionamento</i> antes de excluir.</li>
</ul>

<h3>Programação e ritmo</h3>
<p>Programação por horário só está disponível com orçamento vitalício. Para negócios que atendem por telefone/WhatsApp, concentrar entrega em horário de atendimento pode melhorar a taxa de contato — mas reduz o volume. Teste antes de adotar.</p>`,
 funcionamento: `
<h3>Por que o aprendizado existe</h3>
<p>O sistema precisa estimar a taxa de ação de cada pessoa em cada contexto. No início ele não sabe quais combinações de público, posicionamento, horário e criativo geram resultado — então <b>explora</b>, gastando em situações incertas. À medida que os eventos chegam, ele passa a <b>aproveitar</b> as combinações que funcionam. Com poucos eventos, a exploração nunca termina: daí a instabilidade.</p>
<h3>Como o orçamento interage com o lance</h3>
<p>Com \"maior volume\", o sistema tenta gastar o orçamento inteiro; se o orçamento é grande para o público, ele aceita leilões cada vez mais caros (custo marginal crescente). Por isso dobrar o orçamento raramente dobra os resultados. Com meta de custo, ele recusa leilões caros e pode não gastar tudo — o que é um sinal, não um defeito.</p>
<h3>Edição significativa x não significativa</h3>
<p>Mudanças de texto pequenas, de nome ou de parâmetros de URL não costumam reiniciar o aprendizado. Mudanças no \"cérebro\" do conjunto (quem, onde, otimizando o quê, quanto) costumam reiniciar. Em dúvida, considere que reinicia.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Ciclo de vida de um conjunto", nos:[["Criação ou edição significativa","começa a exploração"],["Aprendizado","custos instáveis"],["~50 eventos em 7 dias?","sim → estabiliza"],["Ativo (estável)","aproveita o que funciona"],["Edição significativa","volta ao aprendizado"]], legenda:"Se não atinge o volume: \"Aprendizado limitado\". Soluções: mais orçamento, consolidar conjuntos, evento mais frequente."},
 tool: "aprendizado",
 demo: {
  intro: "Configuração de orçamento, lance e posicionamentos, e leitura do status de entrega.",
  ambiente: "Gerenciador de Anúncios (simulado)",
  passos: [
   {tela:"Campanha · Orçamento e lance", campos:[["Orçamento da campanha Advantage","R$ 150,00 diário"],["Estratégia de lance","Maior volume",true],["Programação","Início imediato, sem fim"]], narracao:"Começamos com maior volume para coletar dados. Com CPL esperado de R$ 20, R$ 150/dia gera ~52 leads/semana: suficiente para sair do aprendizado com 1 conjunto."},
   {tela:"Conjunto · Posicionamentos", campos:[["Posicionamentos Advantage+","Ativado",true],["Personalização por posicionamento","Feed: 4:5 · Stories/Reels: 9:16"],["Exceções","Nenhuma (analisar após 2 semanas)"]], narracao:"Posicionamentos automáticos com criativos adaptados ao formato de cada posicionamento."},
   {tela:"Lista de conjuntos · Coluna Veiculação", campos:[["AMPLO-25-60_SERRA-ES","Aprendizado · 31 de 50 eventos",true],["LAL-PACIENTES_SERRA-ES","Aprendizado limitado"],["REMARKETING-30D","Ativo"]], narracao:"A coluna de veiculação mostra o status. O conjunto de semelhantes está com aprendizado limitado: pouco volume para a verba que recebe."},
   {tela:"Conjunto · Detalhe do aprendizado limitado", campos:[["Motivo","Poucos resultados de otimização"],["Recomendações da Meta","Combinar conjuntos, aumentar orçamento, ampliar público",true]], narracao:"Leia o motivo. Neste caso, combinar o semelhante como sugestão dentro do conjunto amplo resolve sem aumentar a verba."},
   {tela:"Detalhamento por posicionamento (14 dias)", campos:[["Feed Instagram","CPL R$ 18,40"],["Reels Instagram","CPL R$ 16,90"],["Stories Facebook","CPL R$ 22,10"],["Audience Network","CPL R$ 9,80 · 70% telefones inválidos",true]], narracao:"CPL baixo na Audience Network com leads inválidos é um motivo real para excluir o posicionamento nesta campanha de formulário."}
  ],
  videos: [{t:"Central de Ajuda — fase de aprendizado e estratégias de lance", url:"https://www.facebook.com/business/help", nota:"Pesquise \"fase de aprendizado\" e \"estratégias de lance\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Dobrar o orçamento", html:`<p>Um conjunto gerava 60 leads/semana a R$ 22 com R$ 190/dia. O gestor dobrou para R$ 380/dia de uma vez. Na semana seguinte: 84 leads a R$ 31. O aumento brusco reiniciou o aprendizado e o sistema passou a comprar leilões mais caros. Escalonar 20–30% a cada poucos dias (ou abrir um conjunto novo para o incremento) tende a preservar a eficiência. Veja a aula 12.</p>`},
  {t:"Exemplo 2 — Meta de custo baixa demais", html:`<p>Um cliente exigiu CPL de R$ 10 quando o histórico era R$ 24. Com meta de custo de R$ 10, o conjunto gastou R$ 12 de R$ 200/dia. A meta de custo não \"cria\" leads baratos; ela recusa leilões. Primeiro melhore criativo, oferta e conversão; depois aperte a meta gradualmente.</p>`},
  {t:"Exemplo 3 — O cálculo que evita o aprendizado limitado", html:`<p>CPA esperado de R$ 80 (venda de curso). 50 eventos/semana exigiriam R$ 4.000/semana ≈ R$ 571/dia. O cliente tem R$ 150/dia. Opções: otimizar para <code>InitiateCheckout</code> (CPA ~R$ 18 → ~58/semana) ou aceitar aprendizado limitado com 1 único conjunto e acompanhar o custo por compra semanalmente.</p>`}
 ],
 guiada: {
  intro: "Use a calculadora (aba Funcionamento) e o laboratório.",
  passos: [
   "Para 3 cenários (CPA R$ 15, R$ 45 e R$ 120), calcule o orçamento diário mínimo para 50 eventos/semana.",
   "No laboratório, crie um conjunto de rascunho com orçamento vitalício e programação de horário (seg–sex, 8h–19h).",
   "Explore as estratégias de lance disponíveis no seu objetivo e anote o texto de ajuda de cada uma.",
   "Configure posicionamentos manuais e veja quais posicionamentos ficam indisponíveis para o formato escolhido.",
   "Escreva a regra de escala que você usaria (percentual e intervalo) e quando abriria um conjunto novo em vez de aumentar."
  ],
  check: [
   "Calculei o orçamento mínimo para os 3 cenários",
   "Criei conjunto com orçamento vitalício e programação",
   "Anotei as estratégias de lance disponíveis",
   "Explorei posicionamentos manuais",
   "Escrevi minha regra de escala"
  ]
 },
 independente: {
  cenario: "Uma loja virtual fictícia de café especial vende kits de R$ 180 (margem 55%). Há 3 conjuntos ativos com R$ 60/dia cada, otimizando para Purchase, todos em \"Aprendizado limitado\". CPA médio: R$ 52. São ~24 compras/semana no total. O dono quer manter os três porque \"cada um é um público diferente\" e pede meta de custo de R$ 30.",
  tarefa: "Faça o diagnóstico de entrega e proponha uma nova configuração (estrutura, orçamento, estratégia de lance e posicionamentos), com números. Explique ao dono, sem jargão, por que três conjuntos atrapalham e o que acontece se colocar meta de R$ 30 agora.",
  criterios: [
   "Calcula eventos/semana por conjunto (~8) e mostra por que não sai do aprendizado",
   "Calcula o CPA de equilíbrio (R$ 99) e mostra que R$ 52 é lucrativo",
   "Propõe consolidação com orçamento total e justifica",
   "Explica o efeito de uma meta de custo de R$ 30 (subentrega)",
   "Define estratégia de lance inicial e quando revisar",
   "Comunicação clara para não especialista"
  ],
  min: 550
 },
 ia: {
  intro: "Teste a IA com uma pergunta numérica e verifique o raciocínio.",
  prompt: "Um conjunto de Meta Ads tem CPA de R$ 52 e orçamento de R$ 60/dia otimizando para compra. Quantos eventos por semana ele gera? Ele sai da fase de aprendizado? Qual orçamento diário seria necessário? Mostre as contas e explique a fase de aprendizado.",
  validar: [
   "Refaça as contas: 60 × 7 ÷ 52 ≈ 8 eventos/semana; 52 × 50 ÷ 7 ≈ R$ 371/dia.",
   "Verifique se a IA cita ~50 eventos em 7 dias (referência atual da Meta) ou um número diferente.",
   "Veja se ela sugere alternativas além de aumentar orçamento (consolidar, evento intermediário)."
  ],
  armadilha: "IAs erram contas simples com frequência ou usam regras antigas (\"50 conversões por semana por anúncio\"). O aprendizado é por conjunto."
 },
 agencia: {
  intro: "Analise a entrega de 1 cliente (somente leitura).",
  tarefas: [
   "Liste os conjuntos com status de veiculação (aprendizado, limitado, ativo).",
   "Para cada um, calcule eventos/semana e o orçamento mínimo para 50 eventos.",
   "Abra o detalhamento por posicionamento e anote diferenças relevantes de custo e qualidade."
  ],
  entregavel: "tabela de diagnóstico de entrega com recomendação por conjunto."
 },
 erros: [
  ["Dobrar ou triplicar o orçamento de uma vez", "Reinicia aprendizado e compra leilões mais caros. Escale gradualmente ou adicione verba em novo conjunto."],
  ["Meta de custo irreal", "O conjunto deixa de gastar. Defina com base no histórico e na margem; ajuste gradualmente."],
  ["Editar o conjunto todo dia", "Cada edição significativa reinicia o aprendizado. Agrupe mudanças e respeite intervalos."],
  ["Excluir posicionamentos sem dados", "Você reduz o espaço de entrega sem saber se melhorou. Analise por posicionamento antes."],
  ["Criativo só em 1:1 rodando em Reels", "Formato errado prejudica o desempenho. Use personalização por posicionamento (9:16)."],
  ["Interpretar gasto diário acima do orçamento como erro", "Com orçamento diário a Meta pode gastar mais em alguns dias, respeitando o limite semanal."]
 ],
 glossario: [
  ["Fase de aprendizado","Período após criação ou edição significativa em que o sistema explora a entrega; termina após ~50 eventos em 7 dias."],
  ["Aprendizado limitado","Status de conjunto que não gera eventos suficientes para sair do aprendizado."],
  ["Edição significativa","Alteração que reinicia o aprendizado (público, posicionamento, evento, lance, novo anúncio, grande mudança de orçamento)."],
  ["Maior volume","Estratégia de lance que gasta o orçamento buscando o máximo de resultados."],
  ["Meta de custo por resultado","Estratégia que busca manter o custo médio próximo de um valor."],
  ["Limite de lance","Valor máximo oferecido por leilão."],
  ["Posicionamentos Advantage+","Distribuição automática dos anúncios entre os posicionamentos disponíveis."],
  ["Orçamento vitalício","Orçamento total para um período definido; permite programação de horários."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.specs, META_DOCS.blueprint],
 quiz: [
  {n:1, q:"Qual a referência da Meta para um conjunto sair da fase de aprendizado?", o:["1.000 impressões","~50 eventos de otimização em 7 dias desde a última edição significativa","7 dias de veiculação","R$ 1.000 de gasto"], c:1, e:"A referência é volume de eventos de otimização, não tempo ou gasto."},
  {n:2, q:"CPA esperado de R$ 30. Qual orçamento diário aproximado para ~50 eventos/semana?", o:["R$ 30","R$ 107","R$ 214","R$ 1.500"], c:2, e:"30 × 50 ÷ 7 ≈ R$ 214 por dia."},
  {n:1, q:"Qual dessas alterações normalmente NÃO reinicia o aprendizado?", o:["Trocar o evento de otimização","Mudar o público","Corrigir um erro de digitação no nome do anúncio","Mudar a estratégia de lance"], c:2, e:"Mudanças de nome não afetam a entrega. As demais são edições significativas."},
  {n:3, q:"Com meta de custo de R$ 10 e histórico de R$ 24, o conjunto gastou só 6% do orçamento. O que isso indica?", o:["Erro da plataforma","A meta está abaixo do que o leilão permite; o sistema recusa leilões caros","Público grande demais","Pixel quebrado"], c:1, e:"A meta de custo limita a entrega. Ajuste a meta ou melhore os fatores de conversão."},
  {n:2, q:"Quando faz sentido orçamento vitalício?", o:["Sempre","Quando você precisa de período definido e/ou programação por horário","Nunca para leads","Somente com Reconhecimento"], c:1, e:"Programação de horário exige orçamento vitalício."},
  {n:3, q:"Audience Network gera CPL 50% menor, mas 70% dos telefones são inválidos. Qual a melhor ação?", o:["Aumentar verba na Audience Network","Excluir o posicionamento nesta campanha de formulário e acompanhar a taxa de contato","Mudar o objetivo para Tráfego","Nada, CPL menor é melhor"], c:1, e:"Custo menor com qualidade péssima é mais caro de verdade. Exclua com base em dados de qualidade."},
  {n:2, q:"Por que dobrar o orçamento raramente dobra os resultados?", o:["A Meta cobra taxa extra","Com mais verba o sistema passa a comprar leilões marginais mais caros","O público some","O Pixel para de funcionar"], c:1, e:"O custo marginal cresce conforme você exige mais volume do mesmo público."},
  {n:1, q:"Com orçamento diário de R$ 100, a Meta gastou R$ 160 na terça. Isso é:", o:["Erro de cobrança","Comportamento esperado: pode gastar mais em dias com melhores oportunidades, respeitando o limite semanal","Fraude","Sinal de aprendizado limitado"], c:1, e:"O orçamento diário é uma média; há variação diária com teto semanal."}
 ]
};

/* ============================ AULA 6 ============================ */
PA.lessons["m1-l6"] = {
 porque: "com públicos amplos e automação de entrega, o criativo virou a principal alavanca de desempenho e de segmentação. O gestor de tráfego profissional não precisa ser designer, mas precisa saber dirigir: que ângulos testar, que gancho usar, que especificação exigir e como ler o resultado.",
 objetivos: [
  "Escolher formatos (imagem, vídeo, carrossel, coleção) e proporções corretas por posicionamento.",
  "Construir uma matriz de ângulos criativos a partir de dores, desejos, objeções e provas do público.",
  "Escrever ganchos, texto principal, título e CTA usando estruturas de copy (PAS, AIDA).",
  "Briefar um designer/editor com especificações completas.",
  "Respeitar políticas de anúncios que afetam criativos (atributos pessoais, saúde, antes e depois)."
 ],
 fundamentos: `
<h3>Formatos e proporções</h3>
<table>
<tr><th>Formato</th><th>Proporções recomendadas</th><th>Bom para</th></tr>
<tr><td>Imagem única</td><td>4:5 (feed) · 9:16 (Stories/Reels) · 1:1 (alternativa)</td><td>Ofertas claras, prova social, antes/depois permitido</td></tr>
<tr><td>Vídeo</td><td>9:16 para Reels/Stories; 4:5 no feed; 15–45 s na maioria dos casos</td><td>Demonstração, depoimento, explicação, bastidores</td></tr>
<tr><td>Carrossel</td><td>1:1 ou 4:5, 2 a 10 cards</td><td>Passo a passo, vários produtos, objeções em sequência</td></tr>
<tr><td>Coleção / experiência instantânea</td><td>Capa + catálogo</td><td>E-commerce com catálogo</td></tr>
</table>
<p><b>Zonas seguras:</b> em Stories e Reels, a parte superior e principalmente a inferior da tela ficam cobertas pela interface (nome, legenda, botões). Mantenha texto e elementos críticos fora dessas áreas (a Meta recomenda deixar livres aproximadamente os 14% superiores e cerca de 35% inferiores em Reels). Confira sempre o guia de especificações.</p>

<h3>Anatomia do anúncio</h3>
<ul>
<li><b>Gancho</b> (primeiros 1–3 segundos ou primeira linha): interrompe a rolagem. Sem gancho, ninguém vê o resto.</li>
<li><b>Texto principal</b>: as primeiras ~125 caracteres aparecem antes do \"ver mais\". Coloque a mensagem principal no início.</li>
<li><b>Título</b>: curto (frequentemente truncado em ~40 caracteres). Reforce a oferta ou o benefício.</li>
<li><b>CTA</b>: coerente com a ação (\"Agendar\", \"Saiba mais\", \"Cadastre-se\", \"Enviar mensagem\").</li>
<li><b>Destino</b>: precisa cumprir exatamente o que o anúncio promete.</li>
</ul>

<h3>Ângulos: a unidade do teste criativo</h3>
<p>Um <b>ângulo</b> é a razão pela qual alguém compraria. Trocar a cor do botão não é um novo ângulo; trocar \"medo de perder dentes\" por \"vergonha de sorrir em fotos\" é. Fontes de ângulos:</p>
<ul>
<li><b>Dor</b>: o problema que a pessoa sente (\"dor ao mastigar\").</li>
<li><b>Desejo</b>: o resultado sonhado (\"sorrir nas fotos sem vergonha\").</li>
<li><b>Objeção</b>: o que impede a compra (\"tenho medo de dor\", \"é caro\", \"demora\").</li>
<li><b>Prova</b>: depoimentos, números, casos, autoridade técnica.</li>
<li><b>Mecanismo</b>: como funciona e por que é diferente.</li>
<li><b>Comparação</b>: alternativa atual × solução.</li>
<li><b>Ocasião</b>: casamento, formatura, entrevista de emprego.</li>
</ul>
<p>Para cada ângulo, produza 1–2 execuções (formatos) diferentes. É a <b>diversidade real</b> de ângulos e formatos que permite à Meta encontrar públicos diferentes dentro do público amplo.</p>

<h3>Estruturas de copy</h3>
<pre><b>PAS</b> — Problema → Agitação → Solução
\"Evita sorrir nas fotos por causa de um dente perdido? (P)
Com o tempo, a falta do dente desloca os outros e afeta a mastigação. (A)
O implante devolve função e estética, com avaliação completa e planejamento 3D. (S)\"

<b>AIDA</b> — Atenção → Interesse → Desejo → Ação</pre>

<h3>Criativos nativos e UGC</h3>
<p>Conteúdos que parecem nativos da plataforma (pessoa falando para a câmera, bastidores, depoimento gravado no celular) costumam performar melhor do que peças muito \"publicitárias\". UGC (conteúdo gerado por usuários/criadores) exige autorização de uso de imagem por escrito.</p>

<h3>Políticas que afetam criativos</h3>
<ul>
<li><b>Atributos pessoais</b>: não afirme ou insinue características da pessoa (\"Você tem dívidas?\", \"Você está acima do peso?\"). Prefira \"Para quem quer...\".</li>
<li><b>Saúde e corpo</b>: imagens de antes e depois e promessas de resultado em saúde/estética têm restrições; nada de garantia de resultado.</li>
<li><b>Conselhos de classe</b>: além da Meta, áreas como odontologia, medicina e advocacia têm códigos de ética próprios que restringem publicidade (ex.: preços, sensacionalismo, antes e depois). Verifique as regras do conselho do cliente.</li>
<li><b>Iscas de engajamento</b> (\"comente SIM\") são penalizadas na qualidade.</li>
</ul>

<h3>Recursos automáticos</h3>
<p>Aprimoramentos de criativo Advantage+ (ajustes de brilho, música, variações de texto geradas por IA, etc.) podem aumentar o desempenho, mas alteram a peça. Para marcas reguladas ou com identidade rígida, revise cada aprimoramento antes de ativar e registre o que está ativo.</p>`,
 funcionamento: `
<h3>Como o criativo influencia a entrega</h3>
<p>O sistema de recomendação da Meta \"lê\" o anúncio (imagem, vídeo, texto, áudio) e associa esse conteúdo às pessoas com maior probabilidade de responder. Dois anúncios no mesmo conjunto amplo podem alcançar públicos completamente diferentes. Por isso, criativos muito parecidos competem pelo mesmo público e criativos diversos ampliam o alcance útil.</p>
<h3>Fadiga criativa</h3>
<p>À medida que o público vê o mesmo anúncio, a resposta cai: frequência sobe, CTR cai, CPM sobe e o custo por resultado piora. O ritmo de fadiga depende do tamanho do público e da verba. Contas com verba média costumam precisar de novos criativos a cada 2–6 semanas.</p>
<h3>Métricas para ler criativos</h3>
<table><tr><th>Métrica</th><th>Pergunta que responde</th></tr>
<tr><td>Taxa de retenção nos 3 s (visualizações de 3 s ÷ impressões)</td><td>O gancho para a rolagem?</td></tr>
<tr><td>Retenção até 50%/75%/95%</td><td>O conteúdo mantém a atenção?</td></tr>
<tr><td>CTR (link)</td><td>A mensagem gera intenção de saber mais?</td></tr>
<tr><td>Taxa de conversão pós-clique</td><td>A promessa é cumprida no destino?</td></tr>
<tr><td>Custo por resultado e qualidade do lead</td><td>O ângulo traz clientes ou só curiosos?</td></tr></table>`,
 diagrama: {tipo:"fluxo", titulo:"Do insight ao criativo testado", nos:[["Pesquisa","dores, desejos, objeções, provas"],["Ângulos","3 a 5 razões de compra"],["Execuções","formato × gancho"],["Briefing","specs + roteiro + política"],["Teste","métricas de gancho, CTR, CVR"],["Aprendizado","escala ou descarta"]]},
 demo: {
  intro: "Montagem de um anúncio de vídeo com personalização por posicionamento e revisão de política.",
  ambiente: "Gerenciador de Anúncios · nível de anúncio (simulado)",
  passos: [
   {tela:"Anúncio · Configuração do criativo", campos:[["Formato","Imagem ou vídeo único"],["Mídia","VID-MEDO-DOR-V1 (9:16, 28 s) + versão 4:5",true],["Personalização por posicionamento","Feed: 4:5 · Stories/Reels: 9:16"]], narracao:"Subimos duas proporções do mesmo vídeo para que cada posicionamento use o formato certo."},
   {tela:"Anúncio · Texto", campos:[["Texto principal","Medo de sentir dor no implante? Mostramos como é cada etapa, com anestesia e acompanhamento. Avaliação com planejamento 3D.",true],["Título","Implante com planejamento 3D"],["Descrição","Agende sua avaliação"],["CTA","Agendar"]], narracao:"Gancho de objeção (medo de dor) já na primeira frase. Sem promessas de resultado garantido e sem preço (regras do conselho de classe)."},
   {tela:"Anúncio · Aprimoramentos Advantage+", campos:[["Ajustes visuais","Revisar"],["Variações de texto","Desativado (marca regulada)",true],["Música","Desativado (vídeo com fala)"]], narracao:"Em áreas reguladas, desative variações automáticas de texto que você não pode revisar previamente."},
   {tela:"Prévia · Reels", campos:[["Zona superior","Livre ✓"],["Zona inferior (~35%)","Legenda queimada sobreposta à interface ✗",true],["Ação","Subir legenda para o terço central"]], narracao:"A prévia mostra que a legenda está escondida atrás da interface. Corrija antes de publicar."},
   {tela:"Checklist de política", campos:[["Atributos pessoais","\"Medo de sentir dor?\" — pergunta sobre sentimento comum, sem afirmar condição da pessoa"],["Antes/depois","Não usado"],["Promessa de resultado","Não há"],["Autorização de imagem","Termo assinado pelo paciente do depoimento",true]], narracao:"Revisão final: política da Meta, código do conselho e autorizações de uso de imagem."}
  ],
  videos: [{t:"Guia de anúncios da Meta — especificações por formato e posicionamento", url:"https://www.facebook.com/business/ads-guide", nota:"Documentação oficial de especificações"},{t:"Biblioteca de Anúncios — estude criativos ativos de concorrentes", url:"https://www.facebook.com/ads/library/", nota:"Ferramenta oficial para pesquisa criativa"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Matriz de ângulos para clínica de implantes", html:`<table><tr><th>Ângulo</th><th>Gancho (3 s / 1ª linha)</th><th>Formato</th></tr>
<tr><td>Objeção: medo de dor</td><td>\"O que ninguém te conta sobre a dor do implante\"</td><td>Vídeo da dentista explicando, 9:16</td></tr>
<tr><td>Desejo: sorrir em fotos</td><td>\"Voltei a sorrir nas fotos de família\"</td><td>Depoimento de paciente (com autorização)</td></tr>
<tr><td>Mecanismo</td><td>\"Planejamento 3D: veja seu implante antes de fazer\"</td><td>Carrossel com etapas</td></tr>
<tr><td>Objeção: preço</td><td>\"Implante cabe no seu orçamento? Entenda as formas de pagamento\"</td><td>Imagem 4:5 com texto curto</td></tr></table>`},
  {t:"Exemplo 2 — Briefing para o editor de vídeo", html:`<pre>Peça: VID-MEDO-DOR-V1
Objetivo: Cadastros (formulário) · Público: adultos 35+ na Serra/ES
Ângulo: objeção — medo de dor
Gancho (0–3 s): dentista olhando para a câmera: "Implante dói?"
Roteiro: 1) resposta honesta (anestesia, pós-operatório) 2) etapas 3) planejamento 3D 4) CTA "agende sua avaliação"
Duração: 25–35 s · Proporções: 9:16 e 4:5 · Legenda queimada no terço central
Restrições: sem preço, sem antes/depois, sem "garantido", termos do conselho
Entrega: MP4 H.264, até 30 MB, nomes VID-MEDO-DOR-V1_9x16 / _4x5</pre>`},
  {t:"Exemplo 3 — Lendo o resultado de criativos", html:`<table><tr><th>Anúncio</th><th>Retenção 3 s</th><th>CTR</th><th>CPL</th><th>Leads que agendaram</th></tr><tr><td>VID-MEDO-DOR</td><td>38%</td><td>1,6%</td><td>R$ 21</td><td>42%</td></tr><tr><td>IMG-PRECO</td><td>—</td><td>2,3%</td><td>R$ 14</td><td>18%</td></tr><tr><td>CAR-3D</td><td>—</td><td>0,9%</td><td>R$ 33</td><td>47%</td></tr></table><p>O IMG-PRECO parece o \"vencedor\" pelo CPL, mas traz leads que agendam menos. Custo por agendamento: R$ 21/0,42 = R$ 50; R$ 14/0,18 = R$ 78; R$ 33/0,47 = R$ 70. O vídeo de objeção é o melhor de verdade.</p>`}
 ],
 guiada: {
  intro: "Produza criativos simples (Canva ou CapCut servem) para a clínica fictícia.",
  passos: [
   "Use a Biblioteca de Anúncios para encontrar 10 anúncios ativos de clínicas odontológicas no Brasil; anote os ângulos e ganchos.",
   "Liste 5 dores, 5 desejos, 5 objeções e 3 provas possíveis para o público de implantes.",
   "Monte uma matriz com 4 ângulos × 2 formatos, com gancho de cada peça.",
   "Produza 2 peças: uma imagem 4:5 e um vídeo/animação 9:16 de até 20 s, respeitando a zona segura.",
   "Escreva texto principal, título e CTA para as 2 peças, usando PAS em uma delas.",
   "Suba as peças em um anúncio de rascunho e confira as prévias por posicionamento."
  ],
  check: [
   "Pesquisei 10 anúncios na Biblioteca e anotei ângulos",
   "Listei dores, desejos, objeções e provas",
   "Montei a matriz 4 ângulos × 2 formatos",
   "Produzi 1 imagem 4:5 e 1 vídeo 9:16",
   "Escrevi copy completa das 2 peças",
   "Conferi as prévias por posicionamento no rascunho"
  ]
 },
 independente: {
  cenario: "Um escritório de advocacia trabalhista fictício quer leads de trabalhadores demitidos que podem ter direitos a receber. A OAB tem regras rígidas de publicidade (caráter informativo, sem captação de clientela, sem promessa de resultado). O escritório tem vídeos da advogada explicando direitos e 3 depoimentos escritos de clientes.",
  tarefa: "Crie a estratégia criativa: 4 ângulos, ganchos, formatos, copy completa (texto principal, título, CTA) de 2 anúncios e o briefing de 1 vídeo. Explique como cada peça respeita a política de atributos pessoais da Meta e as regras de publicidade da advocacia.",
  criterios: [
   "Ângulos realmente distintos (não variações da mesma frase)",
   "Ganchos que não afirmam condição pessoal (\"Você foi demitido?\" deve ser evitado ou reformulado)",
   "Tom informativo, sem promessa de resultado nem captação agressiva",
   "Briefing completo: objetivo, ângulo, roteiro, duração, proporções, legenda, restrições",
   "Plano de leitura: quais métricas indicarão o melhor ângulo"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para gerar variações de gancho e de copy — e depois filtre como um editor exigente.",
  prompt: "Atue como redator de anúncios para Meta Ads no Brasil. Para uma clínica odontológica de implantes, escreva 10 ganchos de até 12 palavras divididos em 5 ângulos (dor, desejo, objeção de dor, objeção de preço, prova). Depois, escreva 2 textos principais no formato PAS. Regras: não afirmar características pessoais do leitor, não prometer resultado, não citar preço, linguagem simples.",
  validar: [
   "Marque os ganchos que violam a política de atributos pessoais (ex.: \"Você tem dentes podres?\").",
   "Marque promessas implícitas de resultado (\"sorriso perfeito garantido\").",
   "Verifique se os ângulos são realmente diferentes ou só sinônimos.",
   "Escolha os 3 melhores e explique por quê; reescreva 1 que estava quase bom."
  ],
  armadilha: "IAs adoram perguntas diretas sobre a condição do leitor (\"Você sofre com...?\") e superlativos (\"o melhor\", \"garantido\"), que geram reprovação ou problemas com conselhos de classe."
 },
 agencia: {
  intro: "Análise criativa de 1 cliente da agência (somente leitura).",
  tarefas: [
   "Exporte o relatório por anúncio dos últimos 30 dias com retenção 3 s, CTR, custo por resultado e frequência.",
   "Classifique cada anúncio por ângulo e formato.",
   "Identifique ângulos ausentes e sinais de fadiga."
  ],
  entregavel: "relatório criativo de 1 página com 3 novos ângulos propostos e briefing de 1 peça."
 },
 erros: [
  ["Testar variações cosméticas (cor, fonte) em vez de ângulos", "A Meta trata como quase iguais e o aprendizado é mínimo. Teste razões de compra diferentes."],
  ["Texto importante na zona inferior do Reels", "Fica coberto pela interface. Respeite as zonas seguras e confira a prévia."],
  ["Escolher o criativo \"vencedor\" só pelo CPL", "Pode trazer leads piores. Avalie custo por etapa do funil (agendamento, venda)."],
  ["Perguntas sobre condição pessoal no gancho", "Viola a política de atributos pessoais. Reformule para o público geral."],
  ["Usar depoimento ou imagem sem autorização", "Risco legal e de política. Tenha termo de uso de imagem assinado."],
  ["Deixar aprimoramentos automáticos ativos em marca regulada", "Podem gerar textos ou ajustes não aprovados. Revise e desative quando necessário."]
 ],
 glossario: [
  ["Ângulo","Razão de compra explorada pelo anúncio (dor, desejo, objeção, prova, mecanismo)."],
  ["Gancho","Abertura (1–3 s ou 1ª linha) que interrompe a rolagem."],
  ["PAS / AIDA","Estruturas de copy: Problema-Agitação-Solução; Atenção-Interesse-Desejo-Ação."],
  ["UGC","Conteúdo gerado por usuários ou criadores, com aparência nativa."],
  ["Zona segura","Área do criativo vertical que não é coberta pela interface do app."],
  ["Fadiga criativa","Queda de desempenho causada por exposição repetida ao mesmo anúncio."],
  ["Personalização por posicionamento","Uso de mídias/textos diferentes para cada posicionamento no mesmo anúncio."],
  ["Política de atributos pessoais","Regra que proíbe afirmar ou insinuar características pessoais do público no anúncio."]
 ],
 materiais: [META_DOCS.specs, META_DOCS.biblioteca, META_DOCS.padroes, META_DOCS.blueprint],
 quiz: [
  {n:1, q:"Qual a proporção indicada para Reels e Stories?", o:["16:9","1:1","9:16","4:3"], c:2, e:"Vertical 9:16, respeitando as zonas seguras."},
  {n:2, q:"Qual destas é uma mudança de ÂNGULO (e não cosmética)?", o:["Trocar o fundo azul por verde","Trocar \"medo de dor\" por \"vergonha de sorrir em fotos\"","Aumentar a fonte do título","Trocar \"Saiba mais\" por \"Agendar\""], c:1, e:"Ângulo é a razão de compra explorada."},
  {n:2, q:"Qual gancho respeita a política de atributos pessoais?", o:["\"Você está endividado?\"","\"Para quem quer organizar as finanças em 2026\"","\"Você tem diabetes?\"","\"Você está acima do peso?\""], c:1, e:"Não se afirma/insinua condição do leitor; fala-se com quem tem interesse."},
  {n:3, q:"Anúncio A: CPL R$ 14 e 18% agendam. Anúncio B: CPL R$ 21 e 42% agendam. Qual é melhor para o negócio?", o:["A, porque o CPL é menor","B, porque o custo por agendamento é menor (R$ 50 × R$ 78)","São iguais","Impossível saber"], c:1, e:"Custo por agendamento: 14/0,18 ≈ R$ 78; 21/0,42 = R$ 50."},
  {n:1, q:"O que indica uma taxa de retenção de 3 segundos baixa?", o:["Problema na página de destino","O gancho não está interrompendo a rolagem","Orçamento baixo","Pixel com erro"], c:1, e:"A métrica mede a força dos primeiros segundos."},
  {n:2, q:"Frequência subindo, CTR caindo e CPM subindo no mesmo anúncio indicam:", o:["Aprendizado limitado","Fadiga criativa","Problema de Pixel","Erro de cobrança"], c:1, e:"São sinais típicos de fadiga; é hora de novos criativos."},
  {n:3, q:"Um cliente de odontologia quer anunciar \"implante a partir de R$ 1.990, resultado garantido\". Qual a melhor conduta?", o:["Publicar, pois o preço atrai","Alertar sobre restrições do conselho de classe e da Meta, e propor um ângulo informativo sem preço e sem garantia","Publicar sem o preço","Usar antes e depois"], c:1, e:"Promessa de resultado e, em muitos conselhos, preço são vedados; o gestor deve orientar."}
 ]
};
