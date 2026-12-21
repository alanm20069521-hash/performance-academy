// Módulo 2 — Google Ads · Aulas 1 a 4
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const G_DOCS = {
  ajuda: ["Central de Ajuda do Google Ads", "https://support.google.com/google-ads", "Documentação oficial"],
  skillshop: ["Google Skillshop — cursos e certificações gratuitas de Google Ads", "https://skillshop.withgoogle.com", "Curso oficial"],
  politicas: ["Políticas de publicidade do Google", "https://support.google.com/adspolicy", "Política oficial"],
  planner: ["Planejador de palavras-chave", "https://ads.google.com/intl/pt-BR_br/home/tools/keyword-planner/", "Ferramenta oficial"],
  ga4: ["Central de Ajuda do Google Analytics (GA4)", "https://support.google.com/analytics", "Documentação oficial"],
  gtm: ["Central de Ajuda do Google Tag Manager", "https://support.google.com/tagmanager", "Documentação oficial"],
  ga4dev: ["GA4 — guia para desenvolvedores (eventos e gtag)", "https://developers.google.com/analytics/devguides/collection/ga4", "Documentação técnica oficial"],
  consent: ["Modo de consentimento — guia técnico", "https://developers.google.com/tag-platform/security/guides/consent", "Documentação técnica oficial"],
  transparencia: ["Central de Transparência de Anúncios do Google", "https://adstransparency.google.com", "Ferramenta oficial"],
  urlbuilder: ["Construtor de URL de campanha (GA4)", "https://ga-dev-tools.google/campaign-url-builder/", "Ferramenta"],
  perfil: ["Perfil da Empresa no Google", "https://business.google.com", "Ferramenta oficial"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m2-l1"] = {
 porque: "no Google, ao contrário da Meta, a pessoa já está procurando. Quem entende o leilão sabe por que um concorrente aparece acima pagando menos — e sabe que a alavanca mais barata quase nunca é o lance, mas a qualidade.",
 objetivos: [
  "Explicar a diferença entre mídia de intenção (Pesquisa) e mídia de descoberta (Meta, YouTube, Display).",
  "Descrever a estrutura da conta: conta > campanha > grupo de anúncios > palavras-chave e anúncios, e as configurações de cada nível.",
  "Explicar os fatores do Ad Rank e por que o CPC real costuma ser menor que o CPC máximo.",
  "Interpretar o Índice de Qualidade e seus três componentes, e saber o que fazer com cada um.",
  "Configurar uma conta nova com segurança: conta de administrador (MCC), níveis de acesso, faturamento e marcação automática."
 ],
 fundamentos: `
<h3>Intenção x descoberta</h3>
<p>Na <b>Rede de Pesquisa</b>, o anúncio aparece porque alguém digitou uma consulta (\"conserto de notebook serra\"). O trabalho do gestor é estar presente nas consultas certas, com a mensagem certa, pelo preço certo. Na Meta, o anúncio interrompe alguém que não estava procurando. Consequências práticas:</p>
<table><tr><th></th><th>Google Pesquisa</th><th>Meta / descoberta</th></tr>
<tr><td>Demanda</td><td>Captura demanda existente</td><td>Cria demanda</td></tr>
<tr><td>Volume</td><td>Limitado ao que as pessoas buscam</td><td>Amplo</td></tr>
<tr><td>Taxa de conversão</td><td>Geralmente maior</td><td>Geralmente menor</td></tr>
<tr><td>CPC</td><td>Geralmente maior</td><td>Geralmente menor</td></tr>
<tr><td>Alavanca principal</td><td>Palavras-chave/consultas, anúncio, página, lances</td><td>Criativo, oferta, sinais de conversão</td></tr></table>
<p>Por isso a maioria das operações de captação de leads locais começa pelo Google Pesquisa (intenção) e usa Meta/YouTube para ampliar e gerar demanda.</p>

<h3>Os tipos de campanha</h3>
<ul>
<li><b>Pesquisa</b>: anúncios de texto nos resultados do Google. Base de quase toda conta.</li>
<li><b>Performance Max (PMax)</b>: uma campanha que veicula em todos os canais do Google (Pesquisa, YouTube, Display, Discover, Gmail, Maps) com automação (aula 6).</li>
<li><b>Demand Gen</b>: imagem e vídeo em YouTube (incluindo Shorts), Discover, Gmail e Display, focada em gerar demanda (aula 7).</li>
<li><b>Vídeo</b>: campanhas de YouTube para alcance e visualizações.</li>
<li><b>Display</b>: banners em sites e apps parceiros.</li>
<li><b>Shopping</b>: produtos com imagem e preço, a partir do Merchant Center (e-commerce).</li>
<li><b>App</b>: instalações e engajamento em apps.</li>
</ul>

<h3>Estrutura da conta</h3>
<table><tr><th>Nível</th><th>Decisões</th></tr>
<tr><td><b>Conta</b></td><td>Fuso horário e moeda (definitivos), faturamento, acessos, marcação automática, conversões, listas de exclusão compartilhadas</td></tr>
<tr><td><b>Campanha</b></td><td>Tipo, meta, orçamento, estratégia de lances, redes, locais, idiomas, programação, segmentos de público (observação), exclusões</td></tr>
<tr><td><b>Grupo de anúncios</b></td><td>Tema: um conjunto de palavras-chave de mesma intenção + anúncios escritos para elas</td></tr>
<tr><td><b>Palavras-chave e anúncios</b></td><td>Termos (com tipo de correspondência) e anúncios responsivos; recursos (antigas extensões) podem estar em conta, campanha ou grupo</td></tr></table>

<h3>O leilão e o Ad Rank</h3>
<p>Cada pesquisa dispara um leilão entre os anúncios elegíveis. A posição e a elegibilidade dependem do <b>Ad Rank</b>, que o Google descreve como a combinação de:</p>
<ol>
<li><b>Lance</b> (o máximo que você aceita pagar, definido manualmente ou pela estratégia automática no momento do leilão);</li>
<li><b>Qualidade do anúncio</b> no momento do leilão (CTR esperada, relevância, experiência na página de destino);</li>
<li><b>Limites mínimos do Ad Rank</b> (um patamar abaixo do qual o anúncio não aparece);</li>
<li><b>Competitividade do leilão</b> (quão próximos estão os concorrentes);</li>
<li><b>Contexto da pesquisa</b> (termos, local, dispositivo, horário, outros resultados da página);</li>
<li><b>Impacto esperado dos recursos e formatos</b> (sitelinks, chamadas, imagens).</li>
</ol>
<p><b>Quanto você paga:</b> em geral, o mínimo necessário para manter sua posição — superar o Ad Rank do concorrente logo abaixo e os limites mínimos. Por isso o CPC real costuma ser menor que o CPC máximo, e por isso <b>maior qualidade reduz o preço</b> para a mesma posição.</p>

<h3>Índice de Qualidade (1 a 10)</h3>
<p>É um <b>diagnóstico</b> por palavra-chave (não entra diretamente no leilão, mas resume os mesmos sinais). Componentes:</p>
<table><tr><th>Componente</th><th>Pergunta</th><th>Como melhorar</th></tr>
<tr><td>CTR esperada</td><td>Quão provável é o clique quando o anúncio aparece para essa palavra?</td><td>Títulos que repetem a intenção da busca, ofertas claras, recursos de anúncio</td></tr>
<tr><td>Relevância do anúncio</td><td>O anúncio corresponde à intenção da palavra?</td><td>Grupos temáticos menores; anúncio escrito para o tema do grupo</td></tr>
<tr><td>Experiência na página de destino</td><td>A página é relevante, útil, rápida e transparente?</td><td>Página específica para o serviço, rápida no celular, informação clara, contato fácil</td></tr></table>
<p>Cada componente aparece como <b>acima da média, média ou abaixo da média</b>. Trabalhe o componente \"abaixo da média\" com mais impressões primeiro.</p>

<h3>Configuração segura de conta</h3>
<ul>
<li><b>Conta de administrador (MCC)</b>: a agência usa uma MCC para gerenciar contas de clientes. O cliente é dono da conta; a MCC é vinculada por convite e pode ser desvinculada. Mesmo princípio da Meta: <b>cliente dono, agência com acesso</b>.</li>
<li><b>Níveis de acesso</b>: Administrador, Padrão, Somente leitura, Faturamento, Somente e-mail. Menor privilégio sempre.</li>
<li><b>Faturamento</b>: no Brasil, pagamentos automáticos (cartão) ou manuais (pré-pago por boleto/Pix). Os dados fiscais devem ser do cliente.</li>
<li><b>Marcação automática</b> ativada (adiciona <code>gclid</code> às URLs; essencial para GA4, conversões offline e CRM).</li>
<li><b>Verificação de anunciante</b>: o Google pode exigir documentos; mantenha os dados da empresa corretos.</li>
</ul>`,
 funcionamento: `
<h3>O que acontece em uma pesquisa</h3>
<p>1) A pessoa digita a consulta. 2) O Google encontra palavras-chave de anunciantes cuja correspondência cobre a consulta (aula 3) e campanhas elegíveis (local, idioma, orçamento, programação). 3) Para cada anúncio, estima qualidade e calcula o Ad Rank com o lance do momento (lances inteligentes ajustam o lance para cada leilão). 4) Anúncios abaixo do limite mínimo são descartados. 5) Os demais são ordenados; os primeiros aparecem acima dos resultados orgânicos (\"parte superior\") e outros abaixo. 6) Recursos aparecem se o Ad Rank e o espaço permitirem. 7) No clique, cobra-se o necessário para manter a posição.</p>
<h3>Exemplo numérico simplificado (didático)</h3>
<table><tr><th>Anunciante</th><th>CPC máx.</th><th>Qualidade (escala didática)</th><th>\"Ad Rank\" didático</th><th>Posição</th></tr>
<tr><td>A</td><td>R$ 4,00</td><td>9</td><td>36</td><td>1º</td></tr>
<tr><td>B</td><td>R$ 6,00</td><td>5</td><td>30</td><td>2º</td></tr>
<tr><td>C</td><td>R$ 5,00</td><td>4</td><td>20</td><td>3º</td></tr></table>
<p>A paga menos por clique e fica acima de B. Neste modelo didático, A pagaria ~30/9 + R$ 0,01 ≈ R$ 3,34. O Google não usa essa fórmula literal, mas a lógica — qualidade multiplica o lance — vale.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Do termo de pesquisa ao clique cobrado", nos:[["Consulta","\"conserto notebook serra\""],["Correspondência","palavras-chave elegíveis"],["Qualidade estimada","CTR · relevância · página"],["Ad Rank","lance × qualidade + limites + contexto + recursos"],["Posição","parte superior / inferior"],["Clique","paga o necessário para manter a posição"]]},
 demo: {
  google:true,
  intro: "Criação da conta de um cliente sob a MCC da agência e leitura do Índice de Qualidade.",
  ambiente: "Google Ads (simulado)",
  passos: [
   {tela:"Conta de administrador (MCC) · Contas · Vincular conta existente", campos:[["ID da conta do cliente","123-456-7890",true],["Convite","Enviado ao e-mail do administrador do cliente"],["Status","Pendente → Ativo após aceite"]], narracao:"A conta pertence ao cliente; a agência solicita a vinculação. Se o contrato acabar, o cliente desvincula e mantém tudo."},
   {tela:"Conta do cliente · Admin · Acesso e segurança", campos:[["dono@cliente.com","Administrador"],["Agência (via MCC)","Acesso gerenciado",true],["financeiro@cliente.com","Faturamento"],["Verificação em duas etapas","Exigida"]], narracao:"Níveis de acesso por função e 2FA exigido para todos."},
   {tela:"Conta · Configurações da conta", campos:[["Fuso horário","(GMT-03:00) Horário de Brasília — definitivo"],["Moeda","BRL — definitivo"],["Marcação automática","Ativada",true]], narracao:"Confira fuso e moeda e ative a marcação automática (gclid) antes de qualquer campanha."},
   {tela:"Palavras-chave · Colunas de Índice de Qualidade", campos:[["\"conserto de notebook\" [exata]","IQ 7 · CTR esperada: acima · Relevância: média · Página: média"],["\"assistência técnica notebook\" (frase)","IQ 4 · Página: abaixo da média",true],["\"tela notebook\" (ampla)","IQ 3 · Relevância: abaixo da média"]], narracao:"Adicione as colunas de Índice de Qualidade e componentes. O IQ 4 aponta a página como gargalo; o IQ 3 aponta grupo/anúncio desalinhado."}
  ],
  videos: [{t:"Google Skillshop — certificação Google Ads Pesquisa", url:"https://skillshop.withgoogle.com", nota:"Curso oficial gratuito; comece por \"Google Ads Search\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Mesmo orçamento, posição melhor", html:`<p>Uma assistência técnica fictícia pagava CPC médio de R$ 5,80 com IQ médio 4 e aparecia na 3ª posição. Após separar grupos por serviço (tela, teclado, bateria) e criar páginas específicas, o IQ médio foi a 7. O CPC caiu para R$ 4,10 e a parcela de impressões na parte superior subiu de 35% para 62%.</p>`},
  {t:"Exemplo 2 — Quando começar pelo Google e quando pela Meta", html:`<table><tr><th>Negócio</th><th>Começar por</th><th>Por quê</th></tr><tr><td>Desentupidora</td><td>Google Pesquisa</td><td>Demanda urgente e pesquisada</td></tr><tr><td>Marca nova de cosmético</td><td>Meta</td><td>Ninguém busca uma marca desconhecida; é preciso criar demanda</td></tr><tr><td>Clínica de implantes</td><td>Os dois</td><td>Há busca (\"implante dentário preço\") e há demanda latente</td></tr><tr><td>Software B2B de nicho</td><td>Google + LinkedIn</td><td>Busca por categoria e decisor identificável</td></tr></table>`},
  {t:"Exemplo 3 — A conta criada no e-mail do estagiário", html:`<p>Um cliente teve a conta criada com o e-mail pessoal de um ex-funcionário da agência anterior. Para recuperar o histórico, foi preciso localizar a pessoa e pedir a adição do e-mail do cliente como administrador. Regra: o primeiro administrador é sempre um e-mail corporativo do cliente.</p>`}
 ],
 guiada: {
  intro: "Monte seu laboratório no Google Ads sem gastar.",
  passos: [
   "Crie uma conta de administrador (MCC) de estudos em ads.google.com/home/tools/manager-accounts (não exige faturamento).",
   "Dentro da MCC, crie uma conta de teste (as contas de teste não veiculam anúncios nem cobram, ótimas para praticar a interface).",
   "Na conta de teste, confira fuso, moeda e ative a marcação automática.",
   "Pesquise no Google 5 termos de um serviço local e anote quais anunciantes aparecem, quantos anúncios há acima dos orgânicos e quais recursos aparecem.",
   "Abra a Central de Transparência de Anúncios e veja os anúncios ativos de 2 concorrentes dessas buscas.",
   "Escreva, com suas palavras, a diferença entre CPC máximo e CPC real usando o exemplo didático da aula."
  ],
  check: [
   "MCC de estudos criada",
   "Conta de teste criada dentro da MCC",
   "Fuso, moeda e marcação automática conferidos",
   "Análise de 5 buscas reais anotada",
   "Anúncios de 2 concorrentes analisados na Central de Transparência",
   "Explicação de CPC máximo × real escrita"
  ]
 },
 independente: {
  cenario: "Uma assistência técnica fictícia de notebooks na Serra/ES reclama: \"pago R$ 7 por clique e o concorrente aparece acima de mim\". Os dados mostram: 1 campanha, 1 grupo com 48 palavras-chave (tela, bateria, teclado, formatação, \"notebook barato\", \"curso de manutenção\"), 1 anúncio genérico, todos os cliques indo para a página inicial; IQ médio 3; marcação automática desativada; a conta foi criada pelo sobrinho do dono.",
  tarefa: "Explique ao dono, em linguagem simples, como o leilão funciona e por que ele paga mais e aparece abaixo. Depois liste o diagnóstico técnico (estrutura, qualidade, termos fora de intenção, página, configuração, governança) e um plano de correção priorizado.",
  criterios: [
   "Explica Ad Rank e qualidade sem jargão, com exemplo",
   "Relaciona IQ baixo a grupo único, anúncio genérico e página inicial",
   "Identifica termos sem intenção de compra (\"curso\", \"barato\")",
   "Aponta marcação automática e governança da conta (propriedade, acessos)",
   "Plano priorizado com o que fazer primeiro e por quê"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para simular o leilão e verifique os limites do modelo.",
  prompt: "Explique o leilão do Google Ads e o Ad Rank para um iniciante, com um exemplo numérico de 3 anunciantes. Depois liste os fatores oficiais do Ad Rank segundo o Google e explique o que é o Índice de Qualidade e seus 3 componentes. Diga claramente quais partes do seu exemplo são simplificações.",
  validar: [
   "Compare a lista de fatores com a Central de Ajuda (busque \"Ad Rank\"): lance, qualidade, limites mínimos, competitividade, contexto, impacto de recursos.",
   "A IA afirmou que o Índice de Qualidade \"entra diretamente no leilão\"? O Google o descreve como ferramenta de diagnóstico.",
   "O exemplo numérico foi apresentado como simplificação ou como fórmula oficial?"
  ],
  armadilha: "Muitos materiais antigos dizem \"Ad Rank = lance × Índice de Qualidade\" como fórmula exata. É uma simplificação didática."
 },
 agencia: {
  intro: "Mapeie a governança das contas Google da agência (somente leitura, com autorização).",
  tarefas: [
   "Liste as contas sob a MCC, quem é administrador de cada uma e se o cliente é proprietário.",
   "Verifique fuso, moeda e marcação automática em 3 contas.",
   "Exporte o Índice de Qualidade das palavras-chave com mais gasto de 1 cliente e conte quantas estão com componente \"abaixo da média\"."
  ],
  entregavel: "planilha de governança + resumo de qualidade com 3 ações prioritárias."
 },
 erros: [
  ["Achar que quem paga mais aparece primeiro", "O Ad Rank combina lance e qualidade. Melhorar a qualidade pode subir a posição pagando menos."],
  ["Conta criada no e-mail de quem saiu da empresa", "Perda de acesso e histórico. O primeiro administrador deve ser um e-mail corporativo do cliente."],
  ["Marcação automática desativada", "Sem gclid não há conversões offline confiáveis, nem dados corretos no GA4/CRM."],
  ["Tratar o Índice de Qualidade como KPI", "É diagnóstico. O KPI é custo por conversão/valor; use o IQ para encontrar onde melhorar."],
  ["Mandar todos os cliques para a página inicial", "Piora relevância e experiência na página. Use páginas específicas por serviço/intenção."]
 ],
 glossario: [
  ["Rede de Pesquisa","Inventário de anúncios exibidos nos resultados de busca do Google (e parceiros)."],
  ["Ad Rank","Valor que define elegibilidade e posição do anúncio no leilão."],
  ["CPC máximo","Maior valor que você aceita pagar por clique."],
  ["CPC real","Valor efetivamente cobrado, normalmente o necessário para manter a posição."],
  ["Índice de Qualidade","Diagnóstico de 1 a 10 por palavra-chave, com CTR esperada, relevância do anúncio e experiência na página."],
  ["MCC (conta de administrador)","Conta que gerencia várias contas do Google Ads."],
  ["Marcação automática","Configuração que adiciona o gclid às URLs de destino."],
  ["gclid","Identificador de clique do Google Ads usado para atribuição e conversões offline."],
  ["Recursos (assets)","Elementos adicionais do anúncio: sitelinks, frases de destaque, chamada, local, imagens etc."]
 ],
 materiais: [G_DOCS.ajuda, G_DOCS.skillshop, G_DOCS.transparencia, ["Contas de administrador (MCC)","https://ads.google.com/home/tools/manager-accounts/","Ferramenta oficial"]],
 quiz: [
  {n:1, q:"Qual a principal diferença entre Google Pesquisa e Meta?", o:["O Google não usa leilão","No Google a pessoa já está procurando (captura de demanda); na Meta o anúncio interrompe quem não procurava (criação de demanda)","A Meta não cobra por clique","O Google só serve para e-commerce"], c:1, e:"Intenção × descoberta muda estratégia, CPC e taxa de conversão."},
  {n:1, q:"Quais fatores compõem o Ad Rank?", o:["Só o lance","Lance, qualidade, limites mínimos, competitividade, contexto da pesquisa e impacto dos recursos","Orçamento e idade da conta","Número de palavras-chave"], c:1, e:"O Ad Rank considera múltiplos fatores além do lance."},
  {n:2, q:"Por que o CPC real costuma ser menor que o CPC máximo?", o:["Desconto do Google","Você paga em geral o necessário para superar o Ad Rank logo abaixo e os limites mínimos","Erro de relatório","Por causa do fuso"], c:1, e:"O preço é definido pela concorrência abaixo de você, não pelo seu máximo."},
  {n:1, q:"Quais são os componentes do Índice de Qualidade?", o:["CPC, CTR e CPA","CTR esperada, relevância do anúncio e experiência na página de destino","Orçamento, lance e posição","Impressões, cliques e conversões"], c:1, e:"Os três componentes aparecem como acima, na média ou abaixo da média."},
  {n:3, q:"Uma palavra-chave tem CTR esperada acima da média, relevância média e página abaixo da média. O que priorizar?", o:["Aumentar o lance","Melhorar a página de destino (relevância, velocidade, clareza)","Reescrever todos os anúncios","Pausar a palavra"], c:1, e:"Trabalhe o componente abaixo da média."},
  {n:2, q:"Como a agência deve acessar a conta de um cliente?", o:["Criando a conta no e-mail da agência","Com a conta de propriedade do cliente vinculada à MCC da agência","Pedindo a senha do Gmail do cliente","Com uma conta compartilhada"], c:1, e:"Cliente proprietário, agência com acesso via MCC, revogável."},
  {n:1, q:"Para que serve a marcação automática?", o:["Criar anúncios","Adicionar o gclid às URLs, permitindo atribuição no GA4 e conversões offline","Bloquear cliques inválidos","Traduzir anúncios"], c:1, e:"Sem gclid perde-se a ligação entre clique e conversão."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m2-l2"] = {
 porque: "a pesquisa de palavras-chave define onde o dinheiro vai. Uma lista bem feita separa quem quer comprar de quem quer aprender, comparar ou trabalhar na área — e economiza boa parte da verba antes da primeira impressão.",
 objetivos: [
  "Classificar consultas por intenção: transacional, comercial (comparação), informacional, navegacional e local.",
  "Usar o Planejador de palavras-chave para gerar ideias, volume e faixas de lance, entendendo seus limites.",
  "Construir um mapa de intenção e agrupar termos em temas de grupos de anúncios.",
  "Estimar volume, cliques, custo e conversões para validar se a verba é suficiente."
 ],
 fundamentos: `
<h3>Intenção é tudo</h3>
<table><tr><th>Intenção</th><th>Exemplos (assistência técnica)</th><th>O que fazer</th></tr>
<tr><td><b>Transacional / urgente</b></td><td>\"conserto notebook serra\", \"trocar tela notebook perto de mim\"</td><td>Prioridade máxima, lance mais alto, anúncio direto, chamada</td></tr>
<tr><td><b>Comercial (comparação)</b></td><td>\"melhor assistência técnica notebook\", \"preço troca tela notebook\"</td><td>Incluir; anúncio com diferenciais e prova</td></tr>
<tr><td><b>Informacional</b></td><td>\"como formatar notebook\", \"notebook esquentando o que fazer\"</td><td>Geralmente negativar em campanha de leads; pode virar conteúdo/SEO</td></tr>
<tr><td><b>Navegacional</b></td><td>\"assistec telefone\", nome de concorrente</td><td>Marca própria: campanha de marca; concorrente: decisão estratégica</td></tr>
<tr><td><b>Fora do público</b></td><td>\"curso manutenção notebook\", \"vaga técnico notebook\", \"notebook barato\"</td><td>Negativar</td></tr></table>

<h3>Modificadores que revelam intenção</h3>
<ul>
<li><b>Alta intenção</b>: preço, orçamento, conserto, trocar, perto de mim, cidade/bairro, urgente, 24h, agendar.</li>
<li><b>Baixa intenção ou fora do público</b>: grátis, como fazer, curso, vaga, emprego, PDF, o que é, sozinho, usado (dependendo do negócio).</li>
</ul>

<h3>Fontes de palavras-chave</h3>
<ol>
<li>Conversas com o cliente e com o comercial (como os clientes descrevem o problema?).</li>
<li>Formulários e WhatsApp: as palavras que os leads usam.</li>
<li>Planejador de palavras-chave (ideias, volume mensal médio, concorrência, faixas de lance da parte superior da página).</li>
<li>Sugestões do próprio Google (autocomplete, \"pesquisas relacionadas\").</li>
<li>Site do cliente e de concorrentes (o Planejador aceita URL como ponto de partida).</li>
<li>Relatório de termos de pesquisa das campanhas existentes (a melhor fonte, aula 3).</li>
<li>Search Console (consultas orgânicas que já trazem visitas).</li>
</ol>

<h3>Limites do Planejador</h3>
<ul>
<li>Volumes são médias mensais e, sem gasto na conta, podem aparecer em faixas (ex.: 100–1 mil).</li>
<li>Variações próximas são agrupadas.</li>
<li>Volume local pequeno não significa que não vale: \"implante dentário serra\" pode ter 50 buscas/mês e ainda assim gerar 3 pacientes de R$ 4.800.</li>
<li>Faixas de lance são estimativas da parte superior da página; o CPC real depende da sua qualidade.</li>
</ul>

<h3>Do mapa de intenção aos grupos de anúncios</h3>
<p>Agrupe por <b>serviço × intenção</b>. Cada grupo deve permitir escrever um anúncio e apontar para uma página que respondam exatamente àquele tema. Exemplo:</p>
<pre>Campanha: ASSISTEC_PESQUISA_NOTEBOOK_SERRA
 ├─ Grupo TELA        → trocar tela notebook, tela quebrada notebook, preço tela notebook
 ├─ Grupo BATERIA     → bateria notebook, trocar bateria notebook, notebook não carrega
 ├─ Grupo TECLADO     → teclado notebook, trocar teclado notebook
 ├─ Grupo GERAL-LOCAL → assistência técnica notebook serra, conserto notebook perto de mim
 └─ (Campanha separada) MARCA → assistec, assistec serra</pre>
<p>A estrutura moderna é mais enxuta do que os antigos grupos de uma palavra-chave (SKAGs): com correspondência ampla e lances inteligentes, grupos temáticos com 5–20 termos de mesma intenção funcionam melhor.</p>

<h3>Estimativa: a verba comporta?</h3>
<pre>Buscas/mês relevantes × parcela de impressões × CTR = cliques
cliques × CPC = custo · cliques × taxa de conversão = leads</pre>
<p>Ex.: 2.400 buscas × 60% × 7% = ~100 cliques × R$ 4 = R$ 400 → × 10% = 10 leads. Se a verba é R$ 1.200 e a demanda só comporta R$ 400 em termos de alta intenção, o restante deve ir para intenção comercial, outras cidades ou outros canais — não para termos ruins.</p>`,
 funcionamento: `
<h3>Como o Google interpreta a consulta</h3>
<p>O Google entende significado, não apenas palavras: \"conserto notebook\", \"arrumar laptop\" e \"assistência técnica de notebook\" podem ser tratadas como a mesma intenção. Isso influencia como sua palavra-chave corresponde às pesquisas (aula 3) e por que agrupar por intenção é mais importante do que listar todas as variações de escrita.</p>
<h3>Sazonalidade e tendências</h3>
<p>O Planejador mostra a variação mensal. Serviços têm picos (ar-condicionado no verão, matrícula escolar em janeiro, IR em março/abril). Use para planejar verba e estoque de criativos. O Google Trends ajuda a comparar interesse relativo entre termos e regiões.</p>
<h3>Previsões</h3>
<p>A aba de previsão do Planejador estima cliques, impressões e custo para uma lista e um lance. Use como ordem de grandeza, não como promessa ao cliente.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Da pesquisa de termos à estrutura", nos:[["Coleta","cliente, leads, Planejador, concorrentes"],["Classificação","intenção + modificadores"],["Filtro","negativar fora do público"],["Agrupamento","serviço × intenção"],["Estimativa","volume → cliques → leads → verba"],["Estrutura","campanhas e grupos"]]},
 tool: "cpcmax",
 demo: {
  google:true,
  intro: "Pesquisa de palavras-chave com o Planejador para a assistência técnica fictícia.",
  ambiente: "Planejador de palavras-chave (simulado)",
  passos: [
   {tela:"Planejador · Descobrir novas palavras-chave", campos:[["Começar com palavras-chave","conserto notebook, trocar tela notebook, bateria notebook",true],["Local","Serra, ES + Vitória + Vila Velha + Cariacica"],["Idioma","Português"]], narracao:"Sementes vindas da conversa com o cliente e localização igual à área atendida."},
   {tela:"Ideias de palavras-chave", campos:[["trocar tela notebook","Média mensal: 1 mil–10 mil · Lance topo: R$ 1,90–R$ 6,40"],["conserto notebook perto de mim","100–1 mil · R$ 2,10–R$ 7,80",true],["curso manutenção notebook","100–1 mil · fora do público"],["notebook barato","10 mil–100 mil · fora do público"]], narracao:"Sem histórico de gasto, os volumes aparecem em faixas. Marque os termos fora do público para a lista de negativas."},
   {tela:"Ideias · Agrupar ideias", campos:[["Grupo sugerido: tela","12 termos"],["Grupo sugerido: bateria","9 termos"],["Grupo sugerido: curso","7 termos → negativar",true]], narracao:"A visão agrupada acelera a criação dos temas, mas revise: a máquina não sabe o que o cliente vende."},
   {tela:"Planilha · Mapa de intenção", campos:[["Termo","trocar tela notebook"],["Intenção","Transacional"],["Grupo","TELA"],["Ação","Incluir — frase/ampla com lances inteligentes",true],["Página","/troca-de-tela"]], narracao:"Exporte e classifique na planilha: intenção, grupo, ação (incluir/negativar) e página de destino."},
   {tela:"Previsão (30 dias)", campos:[["Cliques","~310"],["Custo","~R$ 1.150"],["CPC médio","~R$ 3,70"],["Leads estimados (CVR 9%)","~28",true]], narracao:"A previsão mostra que R$ 1.200/mês cabe na demanda de alta intenção da região."}
  ],
  videos: [{t:"Central de Ajuda — usar o Planejador de palavras-chave", url:"https://support.google.com/google-ads", nota:"Pesquise \"Planejador de palavras-chave\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — O termo que comia a verba", html:`<p>Uma escola fictícia de inglês tinha \"inglês grátis\" e \"curso de inglês online gratuito\" gastando 31% da verba com 0 matrículas. Negativar \"grátis\", \"gratuito\", \"pdf\", \"app\" liberou verba para \"escola de inglês vitória\" e \"curso de inglês para adultos preço\".</p>`},
  {t:"Exemplo 2 — Volume pequeno, valor alto", html:`<p>\"advogado trabalhista serra\" tem ~70 buscas/mês. Com CTR de 8% e conversão de 15%: ~0,8 lead/mês... parece pouco. Mas somando 12 variações locais e de intenção, chega-se a ~600 buscas e ~7 leads/mês; com honorário médio de R$ 6.000, é o termo mais lucrativo da conta.</p>`},
  {t:"Exemplo 3 — Mapa de intenção (trecho)", html:`<table><tr><th>Termo</th><th>Intenção</th><th>Ação</th><th>Grupo</th></tr><tr><td>implante dentário preço</td><td>Comercial</td><td>Incluir</td><td>IMPLANTE-PRECO</td></tr><tr><td>implante dentário dói</td><td>Informacional/objeção</td><td>Incluir com cautela (teste) ou conteúdo</td><td>IMPLANTE-DUVIDAS</td></tr><tr><td>implante dentário sus</td><td>Fora do público</td><td>Negativar \"sus\"</td><td>—</td></tr><tr><td>curso implante dentário</td><td>Fora do público</td><td>Negativar \"curso\"</td><td>—</td></tr></table>`}
 ],
 guiada: {
  intro: "Pesquisa completa para um negócio fictício de sua escolha (ou a assistência técnica).",
  passos: [
   "Liste 10 sementes a partir de como um cliente descreveria o problema.",
   "No Planejador (na sua conta de estudos), gere ideias para a sua região e exporte.",
   "Classifique pelo menos 60 termos por intenção e marque ação (incluir/negativar/testar).",
   "Agrupe os termos incluídos em 4–6 grupos por serviço × intenção e defina uma página de destino para cada.",
   "Monte uma lista inicial de negativas (mínimo 25 termos) a partir dos fora do público.",
   "Faça a estimativa de cliques, custo e leads e compare com a verba; use a calculadora para definir CPA e CPC alvo."
  ],
  check: [
   "10 sementes listadas",
   "Ideias exportadas do Planejador",
   "60+ termos classificados por intenção",
   "Grupos e páginas de destino definidos",
   "Lista inicial de negativas com 25+ termos",
   "Estimativa de verba e CPA/CPC alvo calculados"
  ]
 },
 independente: {
  cenario: "Um escritório fictício de contabilidade em Vitória/ES quer clientes MEI e pequenas empresas para abertura de empresa e contabilidade mensal (honorário R$ 450/mês, cliente fica em média 30 meses). Verba: R$ 2.000/mês. O sócio quer anunciar em \"contabilidade\", \"contador\", \"imposto de renda\" e \"como abrir MEI\".",
  tarefa: "Entregue o mapa de intenção (mínimo 40 termos) com ações, os grupos de anúncios propostos com páginas de destino, a lista de negativas, a análise de cada termo que o sócio sugeriu e a estimativa de verba. Explique o que fazer com termos informacionais como \"como abrir MEI\".",
  criterios: [
   "Diferencia termos transacionais (\"contador para MEI vitória\") de informacionais (\"como abrir MEI\")",
   "Analisa \"imposto de renda\" como serviço sazonal e possivelmente diferente do público-alvo",
   "Negativas coerentes (grátis, curso, concurso, vaga, sozinho, governo...)",
   "Grupos por serviço × intenção com página específica",
   "Estimativa de verba e uso do LTV (450 × 30) para definir CPA aceitável"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para expandir e classificar termos — e corrija a classificação.",
  prompt: "Gere 50 termos de pesquisa em português que pessoas usariam para encontrar um contador para MEI e pequenas empresas em Vitória/ES. Classifique cada um por intenção (transacional, comercial, informacional, navegacional, fora do público) e sugira se devo incluir, negativar ou testar. Em seguida, liste 30 palavras negativas.",
  validar: [
   "Confira no Planejador se os termos têm busca real; IAs inventam combinações que ninguém digita.",
   "Revise 10 classificações: a IA tende a chamar de transacional termos informacionais.",
   "Verifique se alguma negativa bloquearia termos bons (ex.: negativar \"empresa\" bloquearia \"abrir empresa\")."
  ],
  armadilha: "Negativas amplas demais sugeridas por IA (\"barato\", \"preço\", \"empresa\") podem eliminar justamente os termos de compra."
 },
 agencia: {
  intro: "Revise a cobertura de termos de 1 cliente (somente leitura).",
  tarefas: [
   "Exporte as palavras-chave ativas e classifique por intenção.",
   "Identifique serviços do cliente sem cobertura de palavras-chave.",
   "Rode o Planejador com o site do cliente e liste 15 oportunidades."
  ],
  entregavel: "relatório de cobertura: lacunas, termos fora de intenção e oportunidades priorizadas."
 },
 erros: [
  ["Escolher termos pelo volume", "Volume alto com intenção errada consome verba. Priorize intenção e valor."],
  ["Ignorar termos locais de baixo volume", "Somados e com alto valor, podem ser os mais lucrativos."],
  ["Confiar cegamente nas faixas de lance do Planejador", "São estimativas da parte superior; o CPC real depende da qualidade."],
  ["Misturar serviços diferentes no mesmo grupo", "Derruba relevância e Índice de Qualidade. Agrupe por serviço × intenção."],
  ["Não negativar \"curso\", \"vaga\", \"grátis\"", "Clássicos desperdícios em campanhas de serviço."]
 ],
 glossario: [
  ["Intenção de busca","O objetivo por trás da consulta: comprar, comparar, aprender, navegar."],
  ["Planejador de palavras-chave","Ferramenta do Google Ads para ideias, volumes e previsões."],
  ["Modificador","Palavra que altera a intenção do termo (preço, grátis, perto de mim, curso)."],
  ["Mapa de intenção","Planilha que classifica termos por intenção, ação, grupo e página."],
  ["Termo de cauda longa","Consulta mais específica, com menor volume e geralmente maior intenção."],
  ["Sazonalidade","Variação previsível de demanda ao longo do ano."]
 ],
 materiais: [G_DOCS.planner, G_DOCS.ajuda, ["Google Trends","https://trends.google.com.br","Ferramenta oficial"], G_DOCS.skillshop],
 quiz: [
  {n:1, q:"Qual termo tem maior intenção de compra para uma assistência técnica?", o:["como formatar notebook","curso de manutenção de notebook","trocar tela notebook preço serra","notebook barato"], c:2, e:"Serviço + preço + local indicam intenção transacional."},
  {n:2, q:"O que fazer com \"vaga técnico de notebook\" numa campanha de leads?", o:["Incluir como exata","Negativar \"vaga\"","Criar grupo próprio","Aumentar o lance"], c:1, e:"Quem busca vaga quer emprego, não o serviço."},
  {n:1, q:"Por que os volumes do Planejador às vezes aparecem em faixas?", o:["Erro do Google","Contas sem gasto ativo recebem dados agregados em faixas","Por causa do idioma","Porque o termo é negativo"], c:1, e:"Dados detalhados aparecem com histórico de gasto."},
  {n:2, q:"Como agrupar termos em grupos de anúncios hoje?", o:["Uma palavra-chave por grupo sempre","Por serviço × intenção, com anúncio e página específicos","Todos em um grupo","Por ordem alfabética"], c:1, e:"Temas coerentes permitem anúncio e página relevantes."},
  {n:3, q:"2.000 buscas/mês, parcela de impressões 50%, CTR 6%, CPC R$ 5, conversão 10%. Quantos leads e qual custo?", o:["6 leads, R$ 300","60 leads, R$ 3.000","12 leads, R$ 600","1 lead, R$ 50"], c:0, e:"2.000×0,5×0,06 = 60 cliques; ×R$ 5 = R$ 300; ×10% = 6 leads."},
  {n:3, q:"A demanda local de alta intenção só comporta R$ 500 de uma verba de R$ 1.500. O que NÃO fazer?", o:["Expandir para intenção comercial","Expandir para cidades vizinhas atendidas","Incluir termos informacionais e fora do público só para gastar a verba","Levar parte da verba para outro canal"], c:2, e:"Gastar em termos ruins só para usar a verba piora o CPA."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m2-l3"] = {
 porque: "no Google, você compra palavras-chave mas paga por termos de pesquisa — e eles nem sempre são o que você imaginou. Ler o relatório de termos e manter as negativas em dia é a tarefa semanal que mais economiza dinheiro numa conta de Pesquisa.",
 objetivos: [
  "Diferenciar palavra-chave de termo de pesquisa.",
  "Explicar como funcionam as correspondências ampla, de frase e exata hoje.",
  "Ler o relatório de termos de pesquisa e decidir: adicionar, negativar ou manter.",
  "Construir negativas em nível de grupo, campanha e listas compartilhadas, sem bloquear termos bons."
 ],
 fundamentos: `
<h3>Palavra-chave ≠ termo de pesquisa</h3>
<p><b>Palavra-chave</b> é o que você cadastra. <b>Termo de pesquisa</b> é o que a pessoa digitou e que acionou seu anúncio. Uma palavra-chave pode corresponder a centenas de termos diferentes, dependendo do tipo de correspondência.</p>

<h3>Os três tipos de correspondência</h3>
<table><tr><th>Tipo</th><th>Sintaxe</th><th>Corresponde a</th><th>Exemplo para <i>conserto notebook</i></th></tr>
<tr><td><b>Ampla</b></td><td>conserto notebook</td><td>Pesquisas relacionadas ao significado, usando sinais (outras palavras-chave, página de destino, histórico de busca da pessoa)</td><td>\"assistência técnica laptop\", \"notebook não liga o que fazer\", \"computador quebrado serra\"</td></tr>
<tr><td><b>Frase</b></td><td>\"conserto notebook\"</td><td>Pesquisas que incluem o significado da palavra-chave (podem ter palavras antes/depois)</td><td>\"conserto de notebook dell\", \"conserto notebook perto de mim\"</td></tr>
<tr><td><b>Exata</b></td><td>[conserto notebook]</td><td>Pesquisas com o mesmo significado ou intenção</td><td>\"conserto de notebook\", \"consertar notebook\"</td></tr></table>
<p>Desde há alguns anos, nenhuma correspondência é literal: até a exata inclui variantes próximas (plural, erro de digitação, sinônimos com mesma intenção).</p>

<h3>Ampla + lances inteligentes: quando funciona</h3>
<p>A correspondência ampla é recomendada pelo Google combinada com lances inteligentes (Maximizar conversões / CPA desejado), porque o lance é ajustado por leilão conforme a probabilidade de conversão. Funciona bem quando há: <b>conversões confiáveis</b> (aula 8), volume de conversões, negativas mantidas e verba suficiente. Sem conversões confiáveis, a ampla tende a desperdiçar. Recursos de IA para Pesquisa (como o AI Max) ampliam ainda mais a correspondência e geram textos e URLs automaticamente; exigem o mesmo cuidado e controle.</p>
<div class="callout"><p><b>Estratégia prática:</b> contas novas ou com poucas conversões começam com frase e exata nos termos principais; com rastreamento sólido e ~30+ conversões/mês, testa-se ampla com lances inteligentes (de preferência via experimento, aula 10).</p></div>

<h3>Negativas</h3>
<ul>
<li>Impedem que o anúncio apareça para termos que contêm a negativa.</li>
<li><b>Negativas não incluem variantes próximas</b>: negativar <i>curso</i> não bloqueia <i>cursos</i>. Adicione plurais e variações.</li>
<li>Tipos: ampla negativa (bloqueia se todas as palavras estiverem no termo, em qualquer ordem), frase negativa (bloqueia a sequência exata), exata negativa (bloqueia só aquele termo).</li>
<li>Níveis: grupo de anúncios, campanha e <b>listas de palavras-chave negativas</b> compartilhadas (aplicadas a várias campanhas — ex.: lista \"Emprego e cursos\", lista \"Gratuito\").</li>
<li><b>Negativas para direcionar tráfego</b> (sculpting): negativar \"tela\" no grupo GERAL para que buscas de tela caiam no grupo TELA, com anúncio e página melhores.</li>
</ul>

<h3>O relatório de termos de pesquisa</h3>
<p>Em <i>Insights e relatórios → Termos de pesquisa</i> (ou em Palavras-chave → Termos de pesquisa), você vê os termos que geraram cliques/impressões, a palavra-chave que correspondeu e o tipo de correspondência. Por privacidade, termos com volume muito baixo não aparecem individualmente, então uma parte do gasto fica \"oculta\". Decisão por termo:</p>
<table><tr><th>Situação</th><th>Ação</th></tr>
<tr><td>Termo relevante e convertendo</td><td>Adicionar como palavra-chave (frase/exata) no grupo certo</td></tr>
<tr><td>Termo irrelevante</td><td>Negativar (no nível adequado) e suas variações</td></tr>
<tr><td>Termo relevante, sem dados suficientes</td><td>Manter e acompanhar</td></tr>
<tr><td>Termo relevante no grupo errado</td><td>Adicionar no grupo certo + negativa de direcionamento</td></tr></table>`,
 funcionamento: `
<h3>Por que a ampla \"inventa\" correspondências</h3>
<p>A correspondência ampla usa sinais além do texto: outras palavras-chave do grupo, conteúdo da página de destino, pesquisas anteriores da pessoa na mesma sessão. Se o grupo mistura temas ou a página é genérica, os sinais ficam confusos e as correspondências se espalham. Grupos temáticos e páginas específicas são, portanto, controles de correspondência.</p>
<h3>Prioridade entre palavras-chave</h3>
<p>Quando várias palavras-chave da conta poderiam corresponder a um termo, o Google prioriza a que é idêntica ao termo (exata ou não) e, entre as demais, usa relevância e Ad Rank. Isso evita disputa interna, mas não substitui a organização: palavras duplicadas em grupos diferentes confundem a leitura de dados.</p>
<h3>Rotina de termos</h3>
<p>Contas novas: diariamente nas 2 primeiras semanas. Contas estáveis: semanalmente. Ordene por custo, filtre termos sem conversão e com gasto acima de ~1× o CPA alvo, e revise também os termos que convertem para expandir.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Rotina semanal de termos de pesquisa", nos:[["Exportar termos","7–30 dias, ordenar por custo"],["Classificar","relevante? converte? grupo certo?"],["Adicionar","exata/frase no grupo certo"],["Negativar","termo + variações, nível certo"],["Listas compartilhadas","emprego, grátis, cursos"],["Registrar","histórico de mudanças"]]},
 demo: {
  google:true,
  intro: "Análise do relatório de termos e criação de lista de negativas compartilhada.",
  ambiente: "Google Ads · Termos de pesquisa (simulado)",
  passos: [
   {tela:"Insights e relatórios · Termos de pesquisa (30 dias)", campos:[["trocar tela notebook samsung","R$ 84 · 3 conv. · palavra-chave: trocar tela notebook (frase)"],["curso conserto notebook","R$ 61 · 0 conv. · palavra-chave: conserto notebook (ampla)",true],["notebook usado barato","R$ 47 · 0 conv."],["assistec telefone","R$ 12 · 2 conv. (marca)"]], narracao:"Ordenado por custo. O termo de curso gastou quase um CPA sem converter."},
   {tela:"Ação · Adicionar como palavra-chave negativa", campos:[["Termo","curso"],["Tipo","Frase negativa"],["Nível","Lista compartilhada \"Emprego e cursos\"",true],["Variações","cursos, aula, aulas, apostila, treinamento"]], narracao:"Negativa na lista compartilhada (vale para todas as campanhas de serviço) com variações, porque negativas não pegam variantes próximas."},
   {tela:"Ação · Adicionar como palavra-chave", campos:[["Termo","trocar tela notebook samsung"],["Grupo","TELA"],["Correspondência","Exata",true]], narracao:"Termo que converte vira palavra-chave exata no grupo correto, para controle de lance e anúncio."},
   {tela:"Biblioteca compartilhada · Listas de palavras-chave negativas", campos:[["Emprego e cursos","vaga, vagas, emprego, curso, cursos, salário, apostila"],["Gratuito","grátis, gratis, gratuito, free, pdf, download"],["Aplicada a","Todas as campanhas de Pesquisa",true]], narracao:"Listas reutilizáveis da agência economizam tempo em todos os clientes (revise para cada negócio)."},
   {tela:"Verificação de conflitos", campos:[["Aviso","Negativa \"barato\" bloqueia palavra-chave \"conserto notebook barato serra\"",true],["Decisão","Remover negativa \"barato\"; negativar \"notebook barato\" como frase"]], narracao:"Confira avisos de conflito: uma negativa ampla demais pode bloquear termos que você quer."}
  ],
  videos: [{t:"Central de Ajuda — opções de correspondência e palavras-chave negativas", url:"https://support.google.com/google-ads/answer/7478529", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — A ampla sem conversões", html:`<p>Uma clínica fictícia migrou tudo para ampla com Maximizar cliques e sem conversões configuradas. Em 2 semanas, 40% do gasto foi para termos como \"dentista sus\", \"faculdade de odontologia\" e \"dor de dente remédio\". Correção: frase/exata, conversões configuradas, lista de negativas e só depois teste de ampla com lances inteligentes.</p>`},
  {t:"Exemplo 2 — Direcionamento com negativas", html:`<p>O grupo GERAL (assistência técnica notebook) capturava buscas de \"tela notebook\" com anúncio genérico. Ao negativar \"tela\" (frase) no GERAL, essas buscas passaram para o grupo TELA, com anúncio \"Troca de tela em 24h\" e página específica: CTR de 4,1% para 8,3%.</p>`},
  {t:"Exemplo 3 — Lista de negativas de uma clínica odontológica", html:`<pre>Emprego/estudo: vaga, emprego, curso, faculdade, residência, salário, concurso
Gratuito/público: sus, gratuito, grátis, mutirão, popular, upa
Informacional: o que é, como fazer, sintomas, remédio caseiro (avaliar)
Fora do portfólio: veterinário, ortodontia infantil (se não oferece), clareamento caseiro</pre>`}
 ],
 guiada: {
  intro: "Pratique com dados fictícios e, se possível, com relatório real somente leitura.",
  passos: [
   "Copie a planilha de 40 termos fictícios (crie com base na assistência técnica: inclua cursos, vagas, marcas, serviços, cidades) com custo e conversões inventados.",
   "Classifique cada termo como adicionar, negativar, manter ou mover de grupo.",
   "Monte 3 listas de negativas compartilhadas com variações (plural, acento, sinônimo).",
   "Na conta de teste, crie as listas e aplique a uma campanha de rascunho.",
   "Adicione palavras-chave nos três tipos de correspondência a um grupo e escreva qual termo cada uma provavelmente cobriria.",
   "Defina sua rotina de revisão de termos (frequência, filtro, critério de gasto)."
  ],
  check: [
   "Planilha de 40 termos criada",
   "Cada termo classificado com ação",
   "3 listas de negativas com variações montadas",
   "Listas criadas e aplicadas na conta de teste",
   "Palavras-chave nos 3 tipos com exemplos de cobertura",
   "Rotina de revisão documentada"
  ]
 },
 independente: {
  cenario: "Relatório fictício de 30 dias de uma escola de idiomas (CPA alvo R$ 60): \"curso de inglês\" (ampla) gerou R$ 2.300 em termos como \"curso de inglês grátis\" (R$ 410, 0 conv.), \"curso de inglês online com certificado\" (R$ 380, 1 conv.), \"escola de inglês vitória\" (R$ 290, 9 conv.), \"inglês para viagem\" (R$ 260, 2 conv.), \"aprender inglês sozinho\" (R$ 240, 0), \"professor de inglês vaga\" (R$ 150, 0), \"duolingo\" (R$ 120, 0), \"curso de inglês para adultos preço\" (R$ 310, 6 conv.), outros/ocultos R$ 340.",
  tarefa: "Para cada termo, decida a ação e o nível (adicionar em qual grupo e correspondência, negativar onde e com quais variações, manter). Calcule o desperdício, proponha a nova estrutura de palavras-chave e explique se você manteria a correspondência ampla e sob quais condições.",
  criterios: [
   "Ações corretas por termo, com nível e tipo de correspondência",
   "Negativas com variações (grátis/gratuito, vaga/vagas)",
   "Cálculo do gasto sem conversão e do CPA por termo",
   "Decisão sobre \"duolingo\" (concorrente/app) justificada",
   "Condições para manter ampla (conversões, lances inteligentes, negativas)"
  ],
  min: 500
 },
 ia: {
  intro: "Peça à IA para classificar o relatório da prática independente e compare.",
  prompt: "Classifique estes termos de pesquisa de uma campanha de escola de inglês com CPA alvo de R$ 60 em: adicionar como palavra-chave (indique correspondência), negativar (indique palavra, tipo de negativa e variações) ou manter. Justifique cada decisão. [cole a lista de termos com custo e conversões]",
  validar: [
   "A IA incluiu variações nas negativas (negativas não cobrem variantes próximas)?",
   "Ela negativou algo que bloquearia termos bons (ex.: negativar \"curso\" numa escola de cursos)?",
   "As decisões consideram custo vs. CPA alvo, não apenas o texto do termo?"
  ],
  armadilha: "Negativar \"curso\" numa escola que vende cursos é um erro clássico — a IA pode sugerir por associar \"curso\" a desperdício em outros contextos."
 },
 agencia: {
  intro: "Faça a revisão de termos de 1 cliente (com autorização, sem aplicar sem aprovação).",
  tarefas: [
   "Exporte os termos de 30 dias, ordene por custo e marque os sem conversão acima de 1× CPA alvo.",
   "Proponha negativas (com nível) e palavras-chave novas.",
   "Verifique se há listas compartilhadas e conflitos de negativas."
  ],
  entregavel: "planilha de termos com ações propostas e economia estimada, para aprovação do gestor."
 },
 erros: [
  ["Negativar sem variações", "Negativas não incluem plurais e sinônimos. Adicione as variações."],
  ["Negativa ampla demais", "Pode bloquear termos lucrativos. Verifique conflitos e prefira frase negativa."],
  ["Ampla sem conversões confiáveis", "O sistema não sabe o que é bom. Configure conversões antes."],
  ["Revisar termos só uma vez por mês", "Desperdício acumula. Semanal (diário no início)."],
  ["Palavras duplicadas em vários grupos", "Leitura de dados confusa. Uma palavra, um grupo."]
 ],
 glossario: [
  ["Termo de pesquisa","Consulta exata digitada pela pessoa que acionou o anúncio."],
  ["Correspondência ampla","Corresponde a pesquisas relacionadas ao significado, usando sinais adicionais."],
  ["Correspondência de frase","Corresponde a pesquisas que incluem o significado da palavra-chave."],
  ["Correspondência exata","Corresponde a pesquisas com o mesmo significado ou intenção."],
  ["Variantes próximas","Variações (plural, erro de digitação, sinônimo) tratadas como equivalentes nas palavras-chave positivas."],
  ["Palavra-chave negativa","Termo que impede a exibição do anúncio quando presente na pesquisa."],
  ["Lista de negativas compartilhada","Conjunto de negativas reutilizável em várias campanhas."]
 ],
 materiais: [["Opções de correspondência de palavras-chave","https://support.google.com/google-ads/answer/7478529","Documentação oficial"], G_DOCS.ajuda, G_DOCS.skillshop],
 quiz: [
  {n:1, q:"Qual a diferença entre palavra-chave e termo de pesquisa?", o:["São iguais","Palavra-chave é o que você cadastra; termo de pesquisa é o que a pessoa digitou","Termo é o anúncio","Palavra-chave é a negativa"], c:1, e:"Uma palavra-chave pode acionar muitos termos."},
  {n:1, q:"Qual a sintaxe da correspondência de frase?", o:["[conserto notebook]","\"conserto notebook\"","+conserto +notebook","-conserto"], c:1, e:"Aspas = frase; colchetes = exata; sem símbolos = ampla."},
  {n:2, q:"Você negativou \"curso\". O termo \"cursos de conserto notebook\" foi bloqueado?", o:["Sim, negativas incluem variantes","Não, negativas não incluem variantes próximas; adicione \"cursos\"","Só em exata","Depende do lance"], c:1, e:"Negativas são literais quanto a variações."},
  {n:2, q:"Quando a correspondência ampla tende a funcionar bem?", o:["Em contas sem conversões","Com conversões confiáveis, lances inteligentes e negativas mantidas","Com Maximizar cliques","Com orçamento mínimo"], c:1, e:"O lance inteligente precisa de sinais de conversão para filtrar."},
  {n:3, q:"\"escola de inglês vitória\" gastou R$ 290 com 9 conversões (CPA alvo R$ 60). Ação?", o:["Negativar","Adicionar como palavra-chave (exata/frase) no grupo certo","Pausar a campanha","Nada"], c:1, e:"CPA ≈ R$ 32, ótimo; ganhe controle adicionando-o."},
  {n:3, q:"Uma negativa \"barato\" está bloqueando \"conserto notebook barato serra\", que o cliente quer. Solução?", o:["Manter","Remover \"barato\" e negativar apenas a frase \"notebook barato\" (quem quer comprar notebook)","Negativar \"serra\"","Trocar para ampla"], c:1, e:"Negativas mais precisas evitam bloquear termos desejados."}
 ]
};

/* ============================ AULA 4 ============================ */
PA.lessons["m2-l4"] = {
 porque: "o anúncio de Pesquisa tem 2 segundos para convencer alguém que está comparando você com 3 concorrentes na mesma tela. Títulos que espelham a busca e recursos bem configurados aumentam CTR, Índice de Qualidade e reduzem o CPC.",
 objetivos: [
  "Escrever anúncios responsivos de pesquisa (RSA) com títulos e descrições variados e alinhados à intenção.",
  "Usar fixação com critério e interpretar a força do anúncio sem tratá-la como meta.",
  "Configurar recursos: sitelinks, frases de destaque, snippets estruturados, chamada, local, imagem, nome e logotipo da empresa, preço e promoção.",
  "Alinhar palavra-chave, anúncio e página de destino (mensagem coerente)."
 ],
 fundamentos: `
<h3>Anatomia do anúncio responsivo de pesquisa (RSA)</h3>
<ul>
<li><b>Até 15 títulos</b> de até 30 caracteres; até 3 aparecem por vez.</li>
<li><b>Até 4 descrições</b> de até 90 caracteres; até 2 aparecem.</li>
<li><b>URL final</b> e <b>caminho de exibição</b> (2 campos de até 15 caracteres, ex.: <code>assistec.com.br/Tela/Notebook</code>).</li>
<li>O Google combina títulos e descrições automaticamente, aprendendo quais combinações funcionam para cada busca.</li>
</ul>

<h3>Como escrever os títulos</h3>
<p>Pense em categorias e escreva 2–4 de cada:</p>
<table><tr><th>Categoria</th><th>Exemplos (troca de tela)</th></tr>
<tr><td>Espelho da busca</td><td>Troca de Tela de Notebook · Tela de Notebook na Serra</td></tr>
<tr><td>Benefício/resultado</td><td>Notebook Pronto em 24h · Volte a Trabalhar Amanhã</td></tr>
<tr><td>Diferencial/prova</td><td>Garantia de 90 Dias · +2.000 Notebooks Consertados</td></tr>
<tr><td>Oferta/condição</td><td>Orçamento Grátis na Hora · Parcele em até 6x</td></tr>
<tr><td>Objeção</td><td>Peças Originais · Técnico Certificado</td></tr>
<tr><td>CTA</td><td>Peça Seu Orçamento Agora · Chame no WhatsApp</td></tr></table>
<p>Regras: títulos devem fazer sentido em qualquer ordem e combinação; evite repetir a mesma ideia com palavras diferentes; inclua a palavra-chave principal em alguns (não em todos); use números e especificidade.</p>

<h3>Fixação (pin)</h3>
<p>Você pode fixar um título na posição 1, 2 ou 3 (ou descrições). Útil para obrigações legais (\"CRO-ES 12345\"), marca ou mensagem obrigatória. Mas cada fixação reduz as combinações possíveis e tende a reduzir o desempenho. Se precisar fixar, fixe 2–3 títulos diferentes na mesma posição para manter variação.</p>

<h3>Força do anúncio</h3>
<p>Indicador (Fraca, Média, Boa, Excelente) da variedade e relevância dos recursos do anúncio. É uma <b>orientação de boas práticas</b>, não uma medida de desempenho. Um anúncio \"Médio\" que converte bem é melhor que um \"Excelente\" que não converte.</p>

<h3>Recursos (antigas extensões)</h3>
<table><tr><th>Recurso</th><th>Para que serve</th><th>Dica</th></tr>
<tr><td>Sitelinks</td><td>Links adicionais para páginas específicas</td><td>Mínimo 4, com descrições; páginas diferentes da URL final</td></tr>
<tr><td>Frases de destaque</td><td>Textos curtos de diferencial (25 caract.)</td><td>\"Garantia de 90 dias\", \"Atendimento no sábado\"</td></tr>
<tr><td>Snippets estruturados</td><td>Lista sob um cabeçalho (Serviços, Marcas, Tipos...)</td><td>Serviços: Tela, Teclado, Bateria, Formatação</td></tr>
<tr><td>Chamada</td><td>Número de telefone clicável</td><td>Programe para horário de atendimento; conte chamadas como conversão</td></tr>
<tr><td>Local</td><td>Endereço via Perfil da Empresa</td><td>Essencial para negócios locais</td></tr>
<tr><td>Imagem</td><td>Imagem ao lado do anúncio</td><td>Requer elegibilidade; imagens reais do serviço</td></tr>
<tr><td>Nome e logotipo da empresa</td><td>Identidade visual</td><td>Reforça confiança</td></tr>
<tr><td>Preço / Promoção</td><td>Preços ou ofertas</td><td>Somente se verdadeiros e permitidos no setor</td></tr>
<tr><td>Formulário de lead</td><td>Captura direto no anúncio</td><td>Integre ao CRM (Módulo 7)</td></tr></table>
<p>Recursos aumentam o espaço do anúncio, o CTR e contam no Ad Rank. Alguns recursos podem ser gerados automaticamente pelo Google; revise-os em <i>Recursos → Automatizados</i>.</p>

<h3>Coerência: termo → anúncio → página</h3>
<p>Quem busca \"troca de tela notebook\", vê \"Troca de Tela de Notebook em 24h\" e cai numa página com o título \"Troca de tela de notebook\" + prazo + preço/orçamento + garantia + botão de WhatsApp converte muito mais do que quem cai na página inicial. Essa coerência melhora CTR esperada, relevância e experiência na página (as três partes do Índice de Qualidade).</p>

<h3>Políticas e regras editoriais</h3>
<p>O Google reprova pontuação excessiva (\"!!!\"), caixa alta abusiva (\"GRÁTIS\"), símbolos no lugar de palavras, telefone no texto do anúncio (use o recurso de chamada) e afirmações não comprovadas (\"o melhor do Brasil\" sem fonte). Áreas reguladas (saúde, advocacia) seguem também os conselhos de classe.</p>`,
 funcionamento: `
<h3>Como o Google monta o RSA</h3>
<p>Para cada leilão, o sistema prevê qual combinação de títulos e descrições tem mais chance de gerar o resultado (clique/conversão) para aquela consulta, naquele contexto. Com o tempo, a combinação vencedora varia por termo. O relatório de <b>combinações</b> e a coluna de <b>desempenho por recurso</b> (Baixo, Bom, Melhor) mostram tendências, mas não são um teste controlado.</p>
<h3>Rotação e testes</h3>
<p>Mantenha 1–2 RSAs por grupo. Para testar mensagens de forma limpa (ex.: \"orçamento grátis\" × \"preço fixo\"), use experimentos de anúncios (aula 10) em vez de criar 6 anúncios no mesmo grupo.</p>
<h3>Recursos e Ad Rank</h3>
<p>Como o impacto esperado dos recursos faz parte do Ad Rank, uma conta com sitelinks, frases de destaque, chamada e local pode ganhar posição sem aumentar o lance.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Mensagem coerente", nos:[["Termo","trocar tela notebook"],["Título","Troca de Tela de Notebook"],["Descrição","Pronto em 24h · garantia 90 dias"],["Recursos","sitelinks, chamada, local"],["Página","/troca-de-tela com o mesmo título"],["Conversão","orçamento/WhatsApp"]]},
 demo: {
  google:true,
  intro: "Criação de um RSA e dos recursos para o grupo TELA.",
  ambiente: "Google Ads · Anúncios e recursos (simulado)",
  passos: [
   {tela:"Novo anúncio responsivo de pesquisa", campos:[["URL final","https://assistec.com.br/troca-de-tela"],["Caminho de exibição","Tela / Notebook"],["Títulos (1–5)","Troca de Tela de Notebook · Tela de Notebook na Serra · Notebook Pronto em 24h · Garantia de 90 Dias · Orçamento Grátis na Hora",true]], narracao:"Os primeiros títulos cobrem espelho da busca, local, benefício, garantia e oferta."},
   {tela:"Títulos (6–12) e descrições", campos:[["Títulos","Peças de Qualidade · +2.000 Notebooks Consertados · Técnico Certificado · Parcele em até 6x · Chame no WhatsApp · Atendemos Todas as Marcas · Busca e Entrega na Serra"],["Descrição 1","Troca de tela de notebook com garantia de 90 dias. Orçamento na hora pelo WhatsApp."],["Descrição 2","Dell, Lenovo, Samsung, Acer e mais. Na maioria dos casos, pronto em 24 horas.",true]], narracao:"Descrições complementam (não repetem) os títulos. \"Na maioria dos casos\" evita promessa absoluta."},
   {tela:"Força do anúncio", campos:[["Força","Boa"],["Sugestão","Adicione mais palavras-chave populares aos títulos",true],["Fixação","Nenhuma"]], narracao:"A força é orientação. Atendemos à sugestão só se fizer sentido para o grupo."},
   {tela:"Recursos · Campanha", campos:[["Sitelinks","Troca de Bateria · Troca de Teclado · Formatação · Avaliações de Clientes"],["Frases de destaque","Garantia de 90 Dias · Orçamento Grátis · Atendimento Sábado · Busca e Entrega"],["Snippet estruturado","Serviços: Tela, Bateria, Teclado, Placa-mãe"],["Chamada","(27) 3333-0000 · seg–sáb 8h–18h",true],["Local","Perfil da Empresa vinculado"]], narracao:"Recursos completos aumentam o espaço do anúncio e o Ad Rank. Chamada só no horário de atendimento."},
   {tela:"Prévia do anúncio", campos:[["Patrocinado","assistec.com.br/Tela/Notebook"],["Título","Troca de Tela de Notebook | Notebook Pronto em 24h | Garantia de 90 Dias"],["Descrição","Troca de tela de notebook com garantia de 90 dias. Orçamento na hora pelo WhatsApp."],["Sitelinks","Troca de Bateria · Troca de Teclado · ..."]], narracao:"Confira a prévia em celular e computador antes de salvar."}
  ],
  videos: [{t:"Central de Ajuda — sobre anúncios responsivos de pesquisa", url:"https://support.google.com/google-ads/answer/7684791", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Anúncio genérico × específico", html:`<table><tr><th>Genérico</th><th>Específico</th></tr><tr><td>Assistec Informática | Os Melhores Preços | Confira Já</td><td>Troca de Tela de Notebook | Pronto em 24h | Garantia de 90 Dias</td></tr><tr><td>CTR 2,1% · IQ 4</td><td>CTR 7,8% · IQ 8</td></tr></table>`},
  {t:"Exemplo 2 — Fixação por exigência legal", html:`<p>Uma clínica fictícia precisava exibir o responsável técnico e o número do conselho. Em vez de fixar 1 título único na posição 1, foram fixados na posição 3 dois títulos equivalentes (\"Resp. Técnico Dr. X CRO 1234\" e \"Dr. X · CRO-ES 1234\"), mantendo as posições 1 e 2 livres para combinação.</p>`},
  {t:"Exemplo 3 — Reprovação editorial", html:`<p>\"CONSERTO DE NOTEBOOK!!! LIGUE 27 99999-0000\" foi reprovado por caixa alta, pontuação excessiva e telefone no texto. Versão aprovada: \"Conserto de Notebook na Serra\" + recurso de chamada.</p>`}
 ],
 guiada: {
  intro: "Escreva e configure na conta de teste.",
  passos: [
   "Escolha 2 grupos do seu mapa de intenção (aula 2).",
   "Para cada grupo, escreva 15 títulos nas 6 categorias e 4 descrições, respeitando os limites de caracteres (use uma planilha com =NÚM.CARACT()).",
   "Crie os 2 RSAs na conta de teste com URL final específica e caminho de exibição.",
   "Configure na campanha: 4+ sitelinks com descrição, 4+ frases de destaque, 1 snippet estruturado e chamada com programação.",
   "Compare a prévia com os anúncios reais dos concorrentes para as mesmas buscas e anote 3 diferenciais seus.",
   "Liste os elementos que a página de destino precisa ter para manter a coerência com o anúncio."
  ],
  check: [
   "15 títulos e 4 descrições por grupo escritos",
   "Limites de caracteres conferidos",
   "2 RSAs criados com URL específica",
   "Recursos configurados (sitelinks, destaque, snippet, chamada)",
   "Comparação com concorrentes feita",
   "Checklist da página de destino escrito"
  ]
 },
 independente: {
  cenario: "Um escritório fictício de advocacia previdenciária quer anúncios para \"aposentadoria por invalidez\" e \"revisão de aposentadoria\". As regras da OAB vedam captação, promessa de resultado e menção a valores/gratuidade como chamariz. A página atual é a home do escritório com texto institucional.",
  tarefa: "Escreva 2 RSAs completos (15 títulos + 4 descrições cada), os recursos da campanha e o briefing da página de destino para cada tema. Explique como cada elemento respeita as políticas do Google (inclusive atributos pessoais/saúde) e as regras de publicidade da advocacia.",
  criterios: [
   "Títulos variados nas categorias, dentro dos limites de caracteres",
   "Sem promessa de resultado, captação ou chamariz de gratuidade",
   "Sem afirmar condição de saúde do leitor",
   "Recursos completos e coerentes",
   "Briefing de página específica por tema com elementos de confiança"
  ],
  min: 600
 },
 ia: {
  intro: "Gere títulos com IA e filtre com rigor.",
  prompt: "Escreva 20 títulos (máx. 30 caracteres cada, contando espaços) e 6 descrições (máx. 90 caracteres) para um anúncio responsivo de pesquisa do Google Ads de troca de tela de notebook na Serra/ES. Distribua entre: espelho da busca, benefício, diferencial, oferta, objeção e CTA. Mostre a contagem de caracteres de cada um.",
  validar: [
   "Conte você mesmo os caracteres (IAs erram contagens com frequência).",
   "Elimine títulos que repetem a mesma ideia.",
   "Remova caixa alta, \"!!!\" e superlativos sem prova.",
   "Verifique se combinações aleatórias de 3 títulos fazem sentido."
  ],
  armadilha: "A contagem de caracteres informada pela IA costuma estar errada; o Google Ads rejeita títulos acima de 30."
 },
 agencia: {
  intro: "Auditoria de anúncios de 1 cliente (somente leitura).",
  tarefas: [
   "Liste os RSAs, força do anúncio, fixações e URL final por grupo.",
   "Verifique quais recursos estão ativos e quais faltam.",
   "Abra as páginas de destino e avalie a coerência com os anúncios."
  ],
  entregavel: "relatório de anúncios e recursos com recomendações priorizadas."
 },
 erros: [
  ["Títulos repetindo a mesma ideia", "O Google tem pouco para combinar. Varie categorias."],
  ["Fixar todos os títulos", "Elimina a otimização do RSA. Fixe só o obrigatório, com alternativas."],
  ["Perseguir força \"Excelente\"", "É orientação, não desempenho. Avalie por conversões."],
  ["Sitelinks para a mesma página da URL final", "Desperdiça o recurso. Use páginas distintas e úteis."],
  ["Telefone no texto do anúncio", "Reprovação editorial. Use o recurso de chamada."],
  ["Mandar para a home", "Quebra a coerência e o Índice de Qualidade. Página específica por tema."]
 ],
 glossario: [
  ["RSA","Anúncio responsivo de pesquisa: até 15 títulos e 4 descrições combinados automaticamente."],
  ["Fixação (pin)","Obrigar um título/descrição a aparecer em determinada posição."],
  ["Força do anúncio","Indicador de boas práticas de variedade e relevância dos recursos do RSA."],
  ["Caminho de exibição","Texto exibido após o domínio na URL do anúncio."],
  ["Sitelink","Recurso com links adicionais para páginas específicas."],
  ["Frase de destaque","Recurso de texto curto com diferenciais."],
  ["Snippet estruturado","Recurso com lista de itens sob um cabeçalho predefinido."],
  ["Recursos automatizados","Recursos gerados pelo Google a partir do site e dos anúncios."]
 ],
 materiais: [["Sobre anúncios responsivos de pesquisa","https://support.google.com/google-ads/answer/7684791","Documentação oficial"], G_DOCS.politicas, G_DOCS.ajuda, G_DOCS.perfil],
 quiz: [
  {n:1, q:"Quantos títulos e descrições um RSA aceita?", o:["3 e 2","15 e 4","10 e 10","5 e 5"], c:1, e:"Até 15 títulos (30 caract.) e 4 descrições (90 caract.)."},
  {n:2, q:"Qual o efeito de fixar um único título em cada posição?", o:["Melhora a otimização","Reduz drasticamente as combinações e tende a piorar o desempenho","Aumenta a força do anúncio","Nenhum"], c:1, e:"Fixe só o necessário, com alternativas na mesma posição."},
  {n:1, q:"A força do anúncio é:", o:["A métrica principal de desempenho","Uma orientação de boas práticas de variedade e relevância","O Índice de Qualidade","A taxa de conversão"], c:1, e:"Desempenho se mede por conversões e custo."},
  {n:2, q:"Por que recursos (sitelinks, chamada etc.) podem reduzir o CPC?", o:["São gratuitos","O impacto esperado dos recursos entra no Ad Rank, melhorando a posição sem aumentar o lance","Reduzem impressões","Aumentam o orçamento"], c:1, e:"Ad Rank considera o impacto esperado dos recursos."},
  {n:2, q:"Qual título tem maior chance de ser reprovado?", o:["Troca de Tela em 24h","CONSERTO GRÁTIS!!!","Garantia de 90 Dias","Orçamento na Hora"], c:1, e:"Caixa alta abusiva e pontuação excessiva violam regras editoriais."},
  {n:3, q:"Termo \"troca de tela notebook\" com anúncio específico, mas IQ 4 e página abaixo da média. Próximo passo?", o:["Trocar o anúncio","Criar página específica de troca de tela, rápida e com informações claras","Aumentar lance","Fixar títulos"], c:1, e:"O componente fraco é a página de destino."}
 ]
};
