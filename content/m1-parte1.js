// Módulo 1 — Meta Ads · Aulas 1 a 3
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const META_DOCS = {
  ajuda: ["Central de Ajuda para Empresas da Meta", "https://www.facebook.com/business/help", "Documentação oficial"],
  blueprint: ["Meta Blueprint — cursos gratuitos e certificações", "https://www.facebook.com/business/learn", "Curso oficial"],
  biblioteca: ["Biblioteca de Anúncios da Meta (ver anúncios ativos de qualquer página)", "https://www.facebook.com/ads/library/", "Ferramenta oficial"],
  padroes: ["Padrões de Publicidade da Meta (Central de Transparência)", "https://transparency.meta.com/policies/ad-standards/", "Política oficial"],
  specs: ["Guia de anúncios da Meta (formatos e especificações)", "https://www.facebook.com/business/ads-guide", "Documentação oficial"],
  suite: ["Meta Business Suite / Configurações do portfólio", "https://business.facebook.com", "Ferramenta oficial"],
  eventos: ["Gerenciador de Eventos", "https://business.facebook.com/events_manager2", "Ferramenta oficial"],
  pixel: ["Documentação do Pixel da Meta (desenvolvedores)", "https://developers.facebook.com/docs/meta-pixel", "Documentação técnica oficial"],
  capi: ["Documentação da API de Conversões", "https://developers.facebook.com/docs/marketing-api/conversions-api", "Documentação técnica oficial"],
  marketingapi: ["Marketing API (estrutura de campanhas via API)", "https://developers.facebook.com/docs/marketing-api", "Documentação técnica oficial"],
  leadads: ["Lead Ads — recuperação de leads via API e webhooks", "https://developers.facebook.com/docs/marketing-api/guides/lead-ads", "Documentação técnica oficial"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m1-l1"] = {
 porque: "o primeiro dia em um cliente quase sempre é sobre acessos. Gestores que assumem contas sem governança perdem ativos quando o relacionamento termina, deixam a agência exposta a bloqueios em cascata e não conseguem auditar quem alterou o quê. Saber estruturar isso é o que separa o profissional do \"impulsionador de posts\".",
 prereq: "ter um perfil pessoal no Facebook com autenticação em dois fatores ativada.",
 objetivos: [
  "Explicar a função de cada peça do ecossistema: perfil pessoal, Página, conta do Instagram, portfólio empresarial, conta de anúncios, conjunto de dados (Pixel), catálogo, domínio e conta do WhatsApp.",
  "Diferenciar <b>propriedade</b> de <b>acesso</b> e explicar por que o cliente deve ser dono dos próprios ativos.",
  "Configurar acessos de pessoas e de parceiros (agência) seguindo o princípio do menor privilégio.",
  "Montar o checklist de entrada (onboarding) de um novo cliente sem pedir senha a ninguém.",
  "Identificar riscos de segurança (perda de acesso, bloqueio, administrador único) e como preveni-los."
 ],
 fundamentos: `
<h3>O que é o \"ecossistema Meta\" do ponto de vista de quem anuncia</h3>
<p>Quando um cliente diz \"quero anunciar no Instagram\", ele está pedindo algo que envolve várias peças diferentes, cada uma com dono, permissões e função próprios. Um gestor profissional enxerga essas peças separadamente:</p>
<table>
<tr><th>Ativo</th><th>O que é</th><th>Por que importa para o gestor</th></tr>
<tr><td><b>Perfil pessoal</b></td><td>A conta do Facebook de uma pessoa real. É a \"chave\" com a qual você entra em tudo.</td><td>Nunca se anuncia \"a partir\" de um perfil; ele só dá acesso. Por isso precisa de autenticação em dois fatores (2FA): se ele cair, você perde acesso a tudo que ele administra.</td></tr>
<tr><td><b>Portfólio empresarial</b> (antigo Gerenciador de Negócios / Business Manager)</td><td>O \"contêiner\" da empresa. Agrupa ativos, pessoas, parceiros, formas de pagamento e configurações de segurança.</td><td>É onde se define <b>quem é dono</b> de cada ativo e <b>quem pode fazer o quê</b>.</td></tr>
<tr><td><b>Página do Facebook</b> e <b>conta do Instagram</b></td><td>As identidades públicas que aparecem como autoras dos anúncios.</td><td>Um anúncio sempre é publicado \"em nome\" de uma Página e/ou conta do Instagram. Sem acesso a elas, você não consegue criar anúncios com essa identidade.</td></tr>
<tr><td><b>Conta de anúncios</b></td><td>Onde ficam campanhas, forma de pagamento, limite de gastos, fuso horário e moeda.</td><td><b>Fuso e moeda não podem ser alterados depois</b>: um erro aqui obriga a criar outra conta e perder o histórico.</td></tr>
<tr><td><b>Conjunto de dados</b> (Pixel + API de Conversões)</td><td>O \"recipiente\" que recebe eventos do site, app, CRM e mensagens.</td><td>É a memória de conversões da empresa. Se pertencer à agência e não ao cliente, o histórico de otimização vai embora com a agência.</td></tr>
<tr><td><b>Domínio</b></td><td>O site verificado no portfólio.</td><td>A verificação prova que a empresa controla o site e dá controle sobre edição de links e configuração de eventos.</td></tr>
<tr><td><b>Catálogo</b></td><td>Lista de produtos/serviços com preço, imagem e link.</td><td>Necessário para anúncios dinâmicos e remarketing por produto.</td></tr>
<tr><td><b>Conta do WhatsApp Business</b></td><td>Número usado em anúncios de mensagem e na API.</td><td>Será aprofundada no Módulo 6.</td></tr>
</table>

<h3>Propriedade x acesso: a regra de ouro</h3>
<p>Todo ativo tem <b>um único portfólio proprietário</b>. Outros portfólios podem receber <b>acesso de parceiro</b>. A regra profissional é simples:</p>
<div class="callout ok"><p><b>O cliente é dono. A agência é parceira.</b> A Página, o Instagram, a conta de anúncios, o conjunto de dados, o domínio e o catálogo devem pertencer ao portfólio do cliente. A agência recebe acesso pelo ID do portfólio dela. Se o contrato terminar, o cliente remove o parceiro e continua com tudo.</p></div>
<p>Exceção que você vai encontrar: algumas agências criam contas de anúncios no próprio portfólio para clientes pequenos (para pagar a mídia e repassar). Isso pode ser combinado em contrato, mas exige documentar que o conjunto de dados e a Página continuam do cliente e prever como transferir o histórico se a relação acabar.</p>

<h3>Os dois tipos de pessoas e o menor privilégio</h3>
<p>Dentro de um portfólio, uma pessoa pode ter <b>controle total</b> (administra configurações, pessoas e ativos) ou <b>acesso parcial</b> (trabalha só nos ativos e tarefas que receber). Para cada ativo, as permissões são granulares: em uma conta de anúncios, por exemplo, você pode dar permissão para gerenciar campanhas, apenas ver desempenho ou gerenciar criativos.</p>
<ul>
<li><b>Princípio do menor privilégio:</b> cada pessoa recebe só o que precisa para a tarefa dela. O designer não precisa gerenciar pagamentos; o analista de relatórios não precisa editar campanhas.</li>
<li><b>Nunca um único administrador.</b> Mantenha pelo menos dois administradores com controle total (de preferência do cliente) e 2FA. Se o único administrador perder o perfil, a empresa pode ficar semanas sem acesso.</li>
<li><b>Nunca peça ou compartilhe senha.</b> Acesso se concede pelo portfólio. Login compartilhado viola os termos, dispara alertas de segurança e destrói a rastreabilidade.</li>
<li><b>Usuários do sistema</b> são \"usuários técnicos\" usados por integrações (n8n, CRM, API de Conversões) para gerar tokens sem depender do perfil de uma pessoa. Você vai usá-los nos Módulos 5 e 7.</li>
</ul>

<h3>Segurança e verificação</h3>
<ul>
<li><b>Autenticação em dois fatores obrigatória</b> para todos no portfólio (há uma configuração para exigir isso).</li>
<li><b>Verificação da empresa</b> (documentos da empresa) libera recursos e aumenta limites; é exigida para algumas funções, como API do WhatsApp.</li>
<li><b>Verificação de domínio</b> por registro DNS, meta tag ou arquivo HTML.</li>
<li><b>Formas de pagamento</b>: no Brasil é comum cartão de crédito (pós-pago) ou saldo pré-pago via Pix/boleto. O dono da forma de pagamento deve ser o cliente, salvo contrato em contrário.</li>
<li><b>Limite de gastos da conta</b>: proteção contra gasto acidental. Configure em toda conta que você administra.</li>
</ul>

<h3>LGPD desde o primeiro dia</h3>
<p>Ao receber acesso à conta de um cliente, você passa a ter acesso a dados pessoais (leads de formulários, públicos personalizados com listas de clientes). Pela LGPD (Lei 13.709/2018), a agência atua normalmente como <b>operadora</b> e o cliente como <b>controlador</b>. Isso significa: tratar os dados só para a finalidade contratada, não baixar listas para computadores pessoais, revogar acessos de quem sai da equipe e registrar quem acessa o quê.</p>`,
 funcionamento: `
<h3>Como a Meta decide se você pode fazer algo</h3>
<p>Cada ação (criar anúncio, ver relatório, alterar pagamento) passa por uma checagem em camadas: <b>quem é você</b> (perfil autenticado), <b>em qual portfólio você está</b>, <b>qual a sua função nesse portfólio</b> e <b>qual a permissão que você tem naquele ativo específico</b>. Se qualquer camada falhar, o botão some ou aparece bloqueado. É por isso que \"eu sou admin do portfólio mas não consigo anunciar com a Página\" é um problema comum: você precisa da permissão <i>no ativo</i>, não só no portfólio.</p>
<h3>Como funciona o acesso de parceiro</h3>
<p>O cliente, no portfólio dele, vai em <i>Parceiros → Adicionar → Conceder a um parceiro acesso aos seus ativos</i>, informa o <b>ID do portfólio da agência</b> e escolhe quais ativos e permissões compartilhar. O ativo então aparece no portfólio da agência, onde o administrador da agência o atribui às pessoas da equipe. O cliente continua dono e pode revogar a qualquer momento.</p>
<h3>Bloqueios em cascata</h3>
<p>Restrições de integridade (por exemplo, por violação de política ou atividade suspeita) podem atingir um perfil, uma conta de anúncios ou o portfólio inteiro. Um perfil restrito pode perder a capacidade de anunciar em todas as contas a que tem acesso. Por isso: perfis reais, 2FA, nada de logins compartilhados, poucos administradores bem identificados e contas de anúncios separadas por cliente.</p>`,
 diagrama: {tipo:"arvore", titulo:"Arquitetura recomendada: cliente dono, agência parceira", niveis:[
   [["Portfólio do CLIENTE","dono dos ativos · 2 admins com 2FA"]],
   [["Página","identidade"],["Instagram","identidade"],["Conta de anúncios","fuso/moeda fixos"],["Conjunto de dados","Pixel + CAPI"],["Domínio","verificado"]],
   [["Portfólio da AGÊNCIA","acesso de parceiro (revogável)"]],
   [["Gestor de tráfego","gerenciar campanhas"],["Designer","sem acesso à conta"],["Analista","ver desempenho"],["Usuário do sistema","token para n8n/CAPI"]]
 ]},
 demo: {
  intro: "Acompanhe, passo a passo, como o cliente concede acesso à agência e como a agência distribui as permissões para a equipe. Depois, refaça em uma conta real de teste (seu próprio portfólio).",
  ambiente: "Configurações do portfólio empresarial (simulado)",
  passos: [
   {tela:"Configurações do portfólio · Informações da empresa", campos:[["Nome do portfólio","Clínica Sorriso Serra"],["ID do portfólio","1234 5678 9012 345"],["Verificação da empresa","Não verificada"],["Exigir autenticação de dois fatores","Todos",true]], narracao:"Primeira coisa ao entrar em um portfólio: conferir o ID, o status de verificação e <b>exigir 2FA de todos</b>. Isso fica na Central de Segurança das configurações."},
   {tela:"Configurações · Pessoas", campos:[["Ana (dona da clínica)","Controle total"],["Carlos (sócio)","Controle total",true],["Recepção","Acesso parcial · Página: mensagens"]], narracao:"Garanta pelo menos <b>dois administradores do lado do cliente</b>. Se só a dona tiver controle total e perder o perfil, a empresa fica sem acesso."},
   {tela:"Configurações · Parceiros · Conceder acesso", campos:[["ID do portfólio parceiro","9876 5432 1098 765 (Agência)",true],["Ativo","Conta de anúncios: Sorriso Serra - Principal"],["Permissões","Gerenciar campanhas · Ver desempenho"],["Ativo","Conjunto de dados: Sorriso Serra"],["Permissões","Gerenciar"]], narracao:"O cliente adiciona a agência como parceira pelo ID do portfólio da agência e escolhe ativo por ativo. Repare: não se compartilha senha nem se adiciona o gestor como pessoa do portfólio do cliente."},
   {tela:"Portfólio da AGÊNCIA · Contas de anúncios · Sorriso Serra", campos:[["Proprietário","Clínica Sorriso Serra (parceiro)"],["Pessoas atribuídas","Você — Gerenciar campanhas",true],["Pessoas atribuídas","Analista — Ver desempenho"]], narracao:"No portfólio da agência, o ativo aparece como compartilhado por parceiro. O administrador da agência atribui cada pessoa com a menor permissão necessária."},
   {tela:"Conta de anúncios · Configurações de pagamento", campos:[["Forma de pagamento","Cartão do cliente"],["Limite de gastos da conta","R$ 6.500,00",true],["Fuso horário","America/Sao_Paulo (não editável)"],["Moeda","BRL (não editável)"]], narracao:"Confira fuso e moeda (não mudam depois) e configure um <b>limite de gastos</b> um pouco acima da verba mensal: protege contra erro de orçamento e contra uso indevido."},
   {tela:"Configurações · Marca segura · Domínios", campos:[["Domínio","sorrisoserra.com.br"],["Status","Verificado por registro DNS TXT",true],["Conjunto de dados vinculado","Sorriso Serra"]], narracao:"Verifique o domínio do cliente no portfólio dele. Isso será necessário para configurar eventos com confiança na aula de Pixel."}
  ],
  videos: [{t:"Meta Blueprint — curso gratuito sobre configuração de portfólio empresarial e segurança", url:"https://www.facebook.com/business/learn", nota:"Busque por \"portfólio empresarial\" ou \"Business Manager\" no catálogo do Blueprint"}]
 },
 exemplos: [
  {t:"Exemplo 1 — A agência que levou o Pixel embora", ctx:"Cenário empresarial simulado", html:`<p>Uma loja de móveis trabalhou 2 anos com uma agência que criou o Pixel no portfólio da própria agência. Ao trocar de fornecedor, a loja descobriu que o novo gestor teria que começar um conjunto de dados do zero: sem histórico de compras, sem públicos de visitantes, sem base para públicos semelhantes. O CPA subiu nas primeiras semanas enquanto o novo conjunto acumulava dados.</p><p><b>Lição:</b> no onboarding, verifique quem é o dono do conjunto de dados. Se for de terceiros, registre isso como risco no diagnóstico e planeje a criação de um conjunto do cliente rodando em paralelo o quanto antes.</p>`},
  {t:"Exemplo 2 — O administrador único", ctx:"Situação comum em pequenas empresas", html:`<p>A dona de uma clínica era a única administradora. O perfil dela foi invadido por phishing (\"sua Página será removida, clique aqui\"). O invasor removeu a agência, trocou a forma de pagamento e rodou anúncios fraudulentos. A recuperação levou semanas.</p><p><b>Prevenção:</b> dois administradores do cliente, 2FA obrigatório para todos, limite de gastos na conta, treinamento básico contra phishing e um documento com quem tem acesso a quê.</p>`},
  {t:"Exemplo 3 — Matriz de acessos de uma agência pequena", html:`<table><tr><th>Pessoa</th><th>Conta de anúncios</th><th>Página/IG</th><th>Conjunto de dados</th><th>Pagamento</th></tr><tr><td>Gestor de tráfego</td><td>Gerenciar campanhas</td><td>Criar anúncios</td><td>Ver e testar eventos</td><td>—</td></tr><tr><td>Analista de dados</td><td>Ver desempenho</td><td>—</td><td>Ver</td><td>—</td></tr><tr><td>Social media</td><td>—</td><td>Conteúdo e mensagens</td><td>—</td><td>—</td></tr><tr><td>Usuário do sistema (n8n)</td><td>—</td><td>Leads (formulários)</td><td>Enviar eventos (CAPI)</td><td>—</td></tr><tr><td>Sócio da agência</td><td>Gerenciar campanhas</td><td>Criar anúncios</td><td>Gerenciar</td><td>—</td></tr></table>`}
 ],
 guiada: {
  intro: "Você vai montar o seu próprio ambiente de estudos, que será usado em todo o módulo. Nada aqui gasta dinheiro.",
  passos: [
   "Ative a autenticação em dois fatores no seu perfil do Facebook (Central de Contas → Senha e segurança).",
   "Em business.facebook.com, crie um portfólio empresarial de estudos (ex.: \"Seu Nome — Laboratório\") e anote o ID.",
   "Crie uma Página de teste (ex.: \"Clínica Fictícia Laboratório\") e adicione-a ao portfólio.",
   "Crie uma conta de anúncios no portfólio com fuso <code>America/Sao_Paulo</code> e moeda BRL. Não cadastre forma de pagamento ainda.",
   "Em Gerenciador de Eventos, crie um conjunto de dados (Pixel) chamado \"Laboratório\" — ele será usado nas aulas 7 e 8.",
   "Em Configurações → Central de Segurança, exija 2FA para todas as pessoas do portfólio.",
   "Monte, em uma planilha, a <b>matriz de acessos</b> do seu laboratório (pessoa × ativo × permissão), mesmo que hoje só exista você."
  ],
  check: [
   "2FA ativado no meu perfil e exigido no portfólio",
   "Portfólio de estudos criado e ID anotado",
   "Página de teste criada e vinculada ao portfólio",
   "Conta de anúncios criada com fuso America/Sao_Paulo e BRL",
   "Conjunto de dados \"Laboratório\" criado",
   "Matriz de acessos criada em planilha"
  ]
 },
 independente: {
  cenario: "Você acaba de ser contratado por uma agência. O primeiro cliente é uma rede fictícia de 3 academias. A dona diz: \"O menino que fazia nossos anúncios usava o login do meu marido. A Página é minha, o Instagram eu não sei de quem é, e o cartão é da empresa\". A agência também quer que o n8n receba leads dos formulários automaticamente.",
  tarefa: "Escreva o <b>plano de onboarding</b> desse cliente: o que você vai perguntar e verificar, a arquitetura de propriedade e acessos que vai propor (quem é dono de cada ativo, quem recebe que permissão), a sequência de passos para corrigir a situação sem perder ativos e as medidas de segurança e LGPD.",
  criterios: [
   "Proíbe login compartilhado e explica como substituir por acesso via portfólio",
   "Define o cliente como proprietário de todos os ativos e a agência como parceira",
   "Inclui pelo menos 2 administradores do cliente com 2FA",
   "Trata a dúvida sobre o dono do Instagram (como descobrir e como recuperar/vincular)",
   "Prevê usuário do sistema para a integração com n8n, com permissão mínima",
   "Inclui limite de gastos, verificação de domínio e cuidados de LGPD"
  ],
  min: 600
 },
 ia: {
  intro: "Use uma IA (Claude, ChatGPT, Gemini) como assistente para montar um checklist de onboarding — e depois verifique cada item contra a documentação oficial. O objetivo é treinar o hábito de <b>não aceitar a resposta da IA sem validar</b>.",
  prompt: "Atue como gestor de tráfego sênior de uma agência brasileira. Crie um checklist de onboarding de um novo cliente no Meta Ads (portfólio empresarial, Página, Instagram, conta de anúncios, conjunto de dados/Pixel, domínio, pagamento e segurança). Para cada item, diga: quem executa (cliente ou agência), onde fica na interface e qual o risco se não for feito. Use a nomenclatura atual da Meta em português e indique os itens que você não tem certeza se mudaram recentemente.",
  validar: [
   "Confira na Central de Ajuda se os nomes dos menus citados existem hoje (a Meta renomeia com frequência: Business Manager → portfólio empresarial; Pixel → conjunto de dados).",
   "Verifique se a IA recomendou que o <b>cliente</b> seja dono dos ativos. Se sugeriu que a agência crie tudo no próprio portfólio, isso é um erro de governança.",
   "Procure qualquer recomendação de compartilhar senha ou \"criar perfil para a empresa\": ambas violam os termos da Meta.",
   "Compare o checklist da IA com o seu plano da prática independente e anote o que ela trouxe de novo."
  ],
  armadilha: "IAs costumam citar menus antigos (\"Gerenciador de Negócios\", \"Configurações do negócio > Usuários\") ou inventar caminhos de menu. Sempre confirme na interface ou na documentação oficial."
 },
 agencia: {
  intro: "Aplique a aula ao seu trabalho na agência, sem alterar nada nas contas reais.",
  tarefas: [
   "Escolha 1 cliente (com autorização do seu gestor) e mapeie, apenas observando, quem é o proprietário da Página, do Instagram, da conta de anúncios e do conjunto de dados.",
   "Verifique quantos administradores com controle total existem e se o 2FA é exigido.",
   "Liste riscos encontrados (administrador único, ativo de terceiros, sem limite de gastos) e a correção sugerida."
  ],
  entregavel: "uma tabela \"Auditoria de governança\" (ativo × proprietário × quem tem acesso × risco × ação recomendada), para revisar com seu gestor."
 },
 erros: [
  ["Pedir a senha do cliente para \"facilitar\"", "Viola os termos, dispara verificações de segurança e pode bloquear o perfil. Peça acesso de parceiro pelo ID do portfólio da agência."],
  ["Criar a conta de anúncios com fuso ou moeda errados", "Fuso e moeda não podem ser alterados. A solução é criar nova conta (perdendo o histórico). Confira antes de criar."],
  ["Agência como proprietária do Pixel/conjunto de dados", "O histórico vai embora com a agência. O conjunto deve ser criado no portfólio do cliente e compartilhado com a agência."],
  ["\"Sou admin do portfólio mas não consigo usar a Página\"", "Falta a permissão no ativo. Em Contas → Páginas, atribua você mesmo à Página com a permissão necessária."],
  ["Um único administrador", "Perda do perfil = perda da empresa. Mantenha ao menos dois administradores do cliente, com 2FA."],
  ["Não remover ex-funcionários e ex-fornecedores", "Risco de segurança e de LGPD. Revise pessoas e parceiros mensalmente."],
  ["Cair em phishing de \"violação de direitos autorais\"", "A Meta não pede login por mensagem ou e-mail com link externo. Verifique alertas apenas dentro da Central de Contas e da Qualidade da Conta."]
 ],
 glossario: [
  ["Portfólio empresarial","Contêiner da empresa na Meta (antigo Gerenciador de Negócios/Business Manager) que agrupa ativos, pessoas, parceiros e configurações."],
  ["Ativo","Qualquer item gerenciado no portfólio: Página, conta do Instagram, conta de anúncios, conjunto de dados, catálogo, domínio, conta do WhatsApp."],
  ["Parceiro","Outro portfólio (ex.: agência) que recebe acesso aos ativos sem se tornar proprietário."],
  ["Controle total / acesso parcial","Níveis de acesso de uma pessoa a um portfólio: administrar tudo ou trabalhar apenas nos ativos atribuídos."],
  ["Usuário do sistema","Usuário técnico do portfólio usado por integrações para gerar tokens de acesso sem depender do perfil de uma pessoa."],
  ["Conjunto de dados","Nome atual do recipiente de eventos (Pixel do site + API de Conversões + outros canais)."],
  ["2FA","Autenticação em dois fatores: segunda confirmação (app autenticador, chave de segurança) além da senha."],
  ["Limite de gastos da conta","Teto de gasto acumulado da conta de anúncios; ao atingir, os anúncios param."],
  ["Princípio do menor privilégio","Cada pessoa ou sistema recebe só as permissões estritamente necessárias para sua tarefa."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.suite, META_DOCS.blueprint, ["LGPD — Lei 13.709/2018 (texto oficial)","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm","Legislação"]],
 quiz: [
  {n:1, q:"Por que o conjunto de dados (Pixel) deve pertencer ao portfólio do cliente e não ao da agência?", o:["Porque a agência não consegue usá-lo se for dona","Porque o histórico de eventos e públicos é um ativo do negócio e deve ficar com o cliente se a agência sair","Porque a Meta proíbe agências de criar conjuntos de dados","Porque o Pixel da agência custa mais caro"], c:1, e:"O histórico de conversões, os públicos e a base para semelhantes pertencem ao negócio. A agência recebe acesso de parceiro, revogável."},
  {n:1, q:"Quais configurações de uma conta de anúncios NÃO podem ser alteradas depois da criação?", o:["Nome e limite de gastos","Fuso horário e moeda","Forma de pagamento e nome","Pessoas com acesso"], c:1, e:"Fuso horário e moeda são definitivos. Erro aqui exige criar outra conta."},
  {n:2, q:"Um cliente quer dar acesso à sua agência. Qual é o procedimento correto?", o:["Enviar login e senha por WhatsApp","Adicionar o gestor como administrador com controle total do portfólio do cliente","Adicionar a agência como parceira pelo ID do portfólio da agência e compartilhar os ativos necessários","Transferir a Página para o portfólio da agência"], c:2, e:"O acesso de parceiro mantém o cliente como proprietário e permite revogar a qualquer momento."},
  {n:2, q:"Você é administrador do portfólio, mas a Página não aparece como opção ao criar o anúncio. Qual a causa mais provável?", o:["A Página foi excluída","Você não tem permissão atribuída naquele ativo (Página)","A conta de anúncios está sem saldo","O Pixel não está instalado"], c:1, e:"Permissão no portfólio não basta: é preciso estar atribuído ao ativo específico com a permissão adequada."},
  {n:1, q:"Para que serve um usuário do sistema?", o:["Para o cliente ver relatórios sem login","Para integrações (n8n, CRM, CAPI) gerarem tokens sem depender do perfil de uma pessoa","Para criar anúncios automáticos","Para substituir o 2FA"], c:1, e:"Usuários do sistema são identidades técnicas para integrações, com permissões mínimas e tokens próprios."},
  {n:3, q:"Uma clínica tem só a dona como administradora e o cartão dela cadastrado. Qual combinação de medidas reduz MAIS o risco?", o:["Trocar a senha a cada semana","Adicionar um segundo administrador do cliente, exigir 2FA de todos e configurar limite de gastos","Criar um segundo perfil para a dona","Dar controle total à agência"], c:1, e:"Redundância de administradores, 2FA e limite de gastos atacam os três riscos: perda de acesso, invasão e gasto indevido."},
  {n:1, q:"Do ponto de vista da LGPD, ao gerenciar leads do cliente, a agência normalmente atua como:", o:["Controladora","Operadora","Titular","Encarregada (DPO) do cliente"], c:1, e:"A agência trata dados em nome do cliente (controlador), seguindo as finalidades definidas por ele."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m1-l2"] = {
 porque: "a estrutura da conta define o que a Meta consegue otimizar e o que você consegue analisar. Contas fragmentadas gastam mais para aprender; contas sem padrão de nomes tornam relatórios e automações impossíveis.",
 objetivos: [
  "Explicar o que se decide em cada nível: campanha, conjunto de anúncios e anúncio.",
  "Escolher entre orçamento na campanha (Advantage) e orçamento no conjunto, justificando.",
  "Desenhar uma estrutura enxuta, compatível com o volume de conversões do cliente.",
  "Aplicar um padrão de nomenclatura e parâmetros de URL (UTMs dinâmicas) que funcionem em relatórios e automações."
 ],
 fundamentos: `
<h3>Os três níveis e o que cada um controla</h3>
<table>
<tr><th>Nível</th><th>Pergunta que responde</th><th>Principais decisões</th></tr>
<tr><td><b>Campanha</b></td><td>\"O que eu quero que a Meta consiga para mim?\"</td><td>Objetivo · categoria de anúncio especial (se houver) · orçamento da campanha (Advantage) ou não · teste A/B · limite de gastos da campanha</td></tr>
<tr><td><b>Conjunto de anúncios</b></td><td>\"Para quem, onde, quando e otimizando para qual evento?\"</td><td>Local da conversão (site, formulário, WhatsApp, ligação, app) · meta de desempenho e evento · conjunto de dados · orçamento (se não for na campanha) · programação · público · posicionamentos · controle de custo/lance</td></tr>
<tr><td><b>Anúncio</b></td><td>\"O que a pessoa vê e para onde vai?\"</td><td>Identidade (Página/Instagram) · formato · mídia · texto principal, título, descrição · CTA · destino (URL, formulário, WhatsApp) · rastreamento (eventos e parâmetros de URL)</td></tr>
</table>
<p>Pense assim: a <b>campanha</b> define o objetivo de negócio, o <b>conjunto</b> define a entrega (o \"algoritmo\" trabalha aqui) e o <b>anúncio</b> define a mensagem.</p>

<h3>Orçamento na campanha (Advantage) x no conjunto</h3>
<ul>
<li><b>Orçamento da campanha Advantage</b> (antigo CBO): você define o orçamento na campanha e a Meta distribui entre os conjuntos em tempo real, priorizando onde há mais resultado pelo menor custo. Bom quando os conjuntos são comparáveis e você quer eficiência.</li>
<li><b>Orçamento no conjunto</b> (ABO): cada conjunto tem verba própria. Útil quando você precisa <b>garantir</b> gasto em algo (um teste, uma região, um público de remarketing pequeno que seria \"engolido\").</li>
</ul>
<div class="callout"><p><b>Regra prática:</b> para testar com controle, orçamento no conjunto; para escalar o que já funciona, orçamento na campanha. Em ambos os casos, menos conjuntos com mais verba aprendem mais rápido do que muitos conjuntos com pouca verba.</p></div>

<h3>Consolidação: por que menos é mais</h3>
<p>O sistema de entrega aprende com eventos de otimização (ex.: leads). Cada conjunto aprende separadamente. Se um cliente gera 40 leads por semana e você divide isso em 8 conjuntos, cada um recebe ~5 leads por semana — nenhum aprende direito (você verá isso na aula 5: fase de aprendizado). A estrutura profissional em 2026, para a maioria dos negócios locais e de serviços, é:</p>
<ul>
<li>1 campanha de aquisição (prospecção) com 1 a 3 conjuntos;</li>
<li>eventualmente 1 campanha ou conjunto de remarketing, se o volume de visitantes justificar;</li>
<li>vários anúncios por conjunto (3 a 6), porque hoje a maior alavanca de segmentação é o <b>criativo</b>.</li>
</ul>

<h3>Nomenclatura: a base de relatórios e automações</h3>
<p>Nomes padronizados permitem que qualquer pessoa entenda a conta, que filtros funcionem e que relatórios e automações (n8n, Looker Studio) agrupem dados corretamente. Um padrão eficiente separa blocos com <code>_</code> e palavras com <code>-</code>, sem acentos:</p>
<pre>Campanha:  CLIENTE_OBJETIVO_FUNIL_AAAAMM          → SORRISO_LEADS_TOFU_202612
Conjunto:  PUBLICO_GEO_POSICIONAMENTO              → AMPLO-25-60_SERRA-ES_ADV
Anúncio:   FORMATO-ANGULO-VERSAO                   → VID-DEPOIMENTO-V1</pre>

<h3>Parâmetros de URL dinâmicos (UTMs)</h3>
<p>No nível do anúncio, em <i>Rastreamento → Parâmetros de URL</i>, use parâmetros dinâmicos para que o GA4 e o CRM saibam exatamente de qual campanha/conjunto/anúncio veio cada visita:</p>
<pre>utm_source=meta&amp;utm_medium=paid_social&amp;utm_campaign={{campaign.name}}&amp;utm_content={{ad.name}}&amp;utm_term={{adset.name}}&amp;utm_id={{campaign.id}}</pre>
<p>Os valores entre chaves são preenchidos pela Meta no momento do clique. Com nomes padronizados, o relatório do CRM passa a mostrar \"leads por ângulo criativo\" sem trabalho manual.</p>`,
 toolFund: "nomenclatura",
 funcionamento: `
<h3>Como a hierarquia afeta a entrega</h3>
<p>A entrega acontece no nível do <b>conjunto de anúncios</b>: é lá que o sistema escolhe quem vê, onde e quando, com base no evento de otimização. Dentro do conjunto, a Meta distribui impressões entre os anúncios de acordo com a probabilidade de cada um gerar o resultado — por isso é normal um anúncio receber 70% da verba e outro quase nada. Isso não é \"erro\": é a otimização escolhendo. Se você precisa comparar anúncios de forma justa, use um <b>teste A/B</b> (aula 10).</p>
<h3>Edições e histórico</h3>
<p>Alterações significativas (trocar evento de otimização, mudar público, grandes mudanças de orçamento, adicionar novo anúncio) podem reiniciar o aprendizado do conjunto. Por isso a estrutura deve ser pensada antes, e mudanças devem ser feitas em lote, com intervalo, e registradas no histórico de alterações.</p>
<h3>IDs e API</h3>
<p>Cada campanha, conjunto e anúncio tem um ID numérico. A Marketing API e as integrações (n8n, relatórios) trabalham com esses IDs. Os parâmetros <code>{{campaign.id}}</code>, <code>{{adset.id}}</code> e <code>{{ad.id}}</code> permitem ligar um lead do CRM ao anúncio exato, mesmo que alguém renomeie a campanha.</p>`,
 diagrama: {tipo:"arvore", titulo:"Estrutura enxuta recomendada para um negócio de serviços", niveis:[
   [["Campanha","SORRISO_LEADS_TOFU_202612 · objetivo Cadastros · orçamento Advantage R$ 150/dia"]],
   [["Conjunto 1","AMPLO-25-60_SERRA-ES · Advantage+ público"],["Conjunto 2","LAL-PACIENTES_SERRA-ES (teste)"]],
   [["Anúncio","VID-DEPOIMENTO-V1"],["Anúncio","IMG-ANTES-DEPOIS-V1"],["Anúncio","CAR-ETAPAS-V1"],["Anúncio","VID-DOUTORA-V1"]]
 ]},
 demo: {
  intro: "Criação de uma campanha de Cadastros com estrutura enxuta. Depois da demonstração simulada, assista ao tutorial em vídeo e refaça na sua conta de laboratório sem publicar.",
  ambiente: "Gerenciador de Anúncios (simulado)",
  passos: [
   {tela:"Gerenciador de Anúncios · + Criar", campos:[["Objetivo","Cadastros",true],["Configuração","Campanha manual de cadastros"],["Nome da campanha","SORRISO_LEADS_TOFU_202612"]], narracao:"Escolha o objetivo pelo resultado de negócio (contatos de pacientes = Cadastros) e já nomeie no padrão."},
   {tela:"Campanha · Configurações", campos:[["Categoria de anúncio especial","Nenhuma (saúde não é categoria especial, mas tem política própria)"],["Orçamento da campanha Advantage","Ativado · R$ 150,00 diário",true],["Estratégia de lance","Maior volume"],["Teste A/B","Desativado"]], narracao:"Orçamento na campanha para deixar a Meta distribuir entre os conjuntos. Começamos com \"maior volume\" (sem limite de custo) para coletar dados."},
   {tela:"Conjunto · Conversão", campos:[["Local da conversão","Formulários instantâneos",true],["Meta de desempenho","Maximizar o número de leads"],["Página","Clínica Sorriso Serra"]], narracao:"O local da conversão define para onde a pessoa vai. A meta de desempenho define o que a Meta otimiza."},
   {tela:"Conjunto · Público e posicionamentos", campos:[["Localização","Serra, ES + 15 km"],["Idade","25–60 (sugestão; Advantage+ pode expandir)"],["Público Advantage+","Ativado",true],["Posicionamentos","Advantage+ (automáticos)"],["Nome do conjunto","AMPLO-25-60_SERRA-ES"]], narracao:"Público amplo com localização bem definida. Os detalhes de público e posicionamento são o tema das aulas 4 e 5."},
   {tela:"Anúncio · Configuração", campos:[["Identidade","Página + Instagram da clínica"],["Formato","Imagem ou vídeo único"],["Nome do anúncio","VID-DEPOIMENTO-V1"],["Texto principal / Título / CTA","(aula 6)"],["Formulário instantâneo","(aula 9)"]], narracao:"Identidade correta (Página e Instagram) e nome padronizado. Copy e formulário são aprofundados nas aulas 6 e 9."},
   {tela:"Anúncio · Rastreamento", campos:[["Conjunto de dados","Sorriso Serra"],["Parâmetros de URL","utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}",true]], narracao:"Sempre preencha o rastreamento: conjunto de dados selecionado e parâmetros de URL dinâmicos."},
   {tela:"Revisar e publicar", campos:[["Status","Rascunho (não publicar no laboratório)",true],["Checklist","Objetivo ✓ Nomes ✓ Público ✓ Rastreamento ✓"]], narracao:"No laboratório, deixe como rascunho. Em clientes reais, use um checklist antes de publicar e registre a data no documento de mudanças."}
  ],
  videos: [{t:"Tutorial em português: navegação no Gerenciador de Anúncios e criação de campanha (terceiros, 2026)", embed:"qErW3jyQ3DY", nota:"vídeo complementar de terceiros; a interface pode ter mudado"}]
 },
 exemplos: [
  {t:"Exemplo 1 — A conta fragmentada", ctx:"Diagnóstico comum ao assumir uma conta", html:`<p>Uma imobiliária fictícia tinha 6 campanhas ativas, 22 conjuntos e R$ 200/dia no total — menos de R$ 10/dia por conjunto. Com custo por lead de ~R$ 25, cada conjunto gerava 2 a 3 leads por semana: todos em \"aprendizado limitado\".</p><p><b>Reestruturação:</b> 1 campanha de aquisição com orçamento Advantage de R$ 170/dia, 2 conjuntos (amplo e semelhante de clientes) e 5 anúncios cada; 1 conjunto de remarketing com R$ 30/dia. Em 3 semanas, o CPL caiu ~30% e a leitura de dados ficou possível.</p>`},
  {t:"Exemplo 2 — Quando faz sentido separar campanhas", html:`<ul><li><b>Objetivos diferentes</b> (Cadastros e Vendas, ou Reconhecimento para lançamento).</li><li><b>Orçamentos que precisam ser garantidos</b> (ex.: verba de cooperado por cidade, exigida em contrato).</li><li><b>Produtos com economia muito diferente</b> (implante de R$ 4.800 e limpeza de R$ 180 não devem competir pela mesma verba).</li><li><b>Categorias especiais</b> ou políticas diferentes.</li></ul><p>Fora desses casos, prefira consolidar.</p>`},
  {t:"Exemplo 3 — Nomenclatura que vira relatório", html:`<p>Com o padrão <code>FORMATO-ANGULO-VERSAO</code> no nome do anúncio e <code>utm_content={{ad.name}}</code>, a agência montou no CRM um relatório de \"vendas por ângulo\". Descobriu que o ângulo <i>DEPOIMENTO</i> gerava leads 20% mais caros, mas que fechavam o dobro — informação invisível olhando só o Gerenciador.</p>`}
 ],
 guiada: {
  intro: "Na sua conta de laboratório, crie (sem publicar) a estrutura de uma campanha de Cadastros para a clínica fictícia.",
  passos: [
   "Defina o padrão de nomenclatura da sua \"agência\" usando a calculadora da aba Fundamentos e salve em um documento.",
   "Crie uma campanha com objetivo Cadastros, nome padronizado e orçamento Advantage de R$ 100/dia.",
   "Crie 2 conjuntos (amplo e um segundo à sua escolha) com nomes padronizados e localização de uma cidade.",
   "Crie 3 anúncios no primeiro conjunto (pode usar imagens simples) com nomes padronizados.",
   "Preencha os parâmetros de URL dinâmicos em todos os anúncios.",
   "Deixe tudo como rascunho e tire prints da estrutura (nível de campanha, conjunto e anúncio)."
  ],
  check: [
   "Documento com o padrão de nomenclatura criado",
   "Campanha de Cadastros criada em rascunho com nome padronizado",
   "Dois conjuntos criados com nomes padronizados",
   "Três anúncios criados com nomes padronizados",
   "Parâmetros de URL dinâmicos preenchidos",
   "Prints salvos da estrutura"
  ]
 },
 independente: {
  cenario: "Uma escola de idiomas fictícia em Vitória/ES tem verba de R$ 4.500/mês. Ela vende cursos de inglês para adultos (ticket R$ 3.600/ano) e para crianças (ticket R$ 2.400/ano, quem decide são os pais). Tem 3.000 visitantes/mês no site e uma lista de 800 ex-alunos. Hoje gera ~60 leads/mês por formulário a R$ 75 de CPL.",
  tarefa: "Proponha a estrutura completa da conta (campanhas, conjuntos e anúncios), o tipo de orçamento em cada nível, a divisão de verba, os nomes de tudo no padrão e os parâmetros de URL. Justifique cada decisão pensando em volume de eventos por conjunto.",
  criterios: [
   "Calcula quantos leads/semana cada conjunto receberia com a divisão proposta",
   "Justifica separar (ou não) adultos e crianças com base em público e economia",
   "Decide sobre remarketing considerando o tamanho do público (3.000 visitantes/mês)",
   "Usa a lista de ex-alunos de forma adequada (público personalizado/semelhante ou exclusão)",
   "Nomes padronizados em todos os níveis e UTMs dinâmicas"
  ],
  min: 500
 },
 ia: {
  intro: "Peça a uma IA uma estrutura de conta e avalie criticamente. IAs tendem a propor estruturas antigas e fragmentadas (um conjunto por interesse, por idade, por gênero).",
  prompt: "Sou gestor de tráfego. Uma escola de idiomas tem R$ 4.500/mês, CPL atual de R$ 75 e quer leads para cursos de inglês adulto e infantil. Proponha a estrutura de campanhas, conjuntos e anúncios no Meta Ads, com orçamento por nível. Mostre quantos leads por semana cada conjunto deve gerar.",
  validar: [
   "Calcule você mesmo: R$ 4.500/mês ÷ R$ 75 = 60 leads/mês ≈ 14/semana. Quantos conjuntos isso comporta para cada um aprender?",
   "Se a IA propôs 5+ conjuntos segmentados por interesse, explique por que isso prejudica o aprendizado.",
   "Verifique se a IA citou nomes atuais (orçamento da campanha Advantage, público Advantage+).",
   "Compare com a sua resposta da prática independente."
  ],
  armadilha: "Estruturas \"de curso antigo\" com muitos conjuntos de interesses parecem organizadas, mas dividem um volume pequeno de eventos e impedem a otimização."
 },
 agencia: {
  intro: "Use uma conta real da agência apenas para leitura (com autorização).",
  tarefas: [
   "Conte campanhas, conjuntos e anúncios ativos e calcule o orçamento médio por conjunto.",
   "Compare com o custo por resultado: quantos resultados por semana cada conjunto gera?",
   "Verifique se existe padrão de nomenclatura e se os anúncios têm parâmetros de URL."
  ],
  entregavel: "uma proposta de reestruturação (antes × depois) com justificativa por volume de eventos, para discutir com o gestor."
 },
 erros: [
  ["Muitos conjuntos com pouca verba", "Cada conjunto aprende separadamente. Consolide até cada conjunto ter volume suficiente de eventos (aula 5)."],
  ["Achar que a Meta \"não está entregando\" para um anúncio", "É a otimização escolhendo o anúncio com maior probabilidade de resultado. Para comparação justa, use teste A/B."],
  ["Nomes como \"Campanha nova 2 (cópia)\"", "Impossibilita relatórios e automações. Renomeie com o padrão antes de publicar."],
  ["Anúncios sem parâmetros de URL", "GA4 e CRM não sabem de onde veio o lead. Preencha os parâmetros dinâmicos em todo anúncio."],
  ["Duplicar campanhas para \"escalar\"", "Gera competição entre conjuntos iguais no mesmo leilão. Escalar se faz com orçamento e criativos (aula 12)."],
  ["Mudar tudo ao mesmo tempo", "Impede saber o que causou a melhora ou piora e reinicia o aprendizado. Uma mudança relevante por vez, registrada."]
 ],
 glossario: [
  ["Campanha","Nível que define o objetivo; pode conter o orçamento (Advantage)."],
  ["Conjunto de anúncios","Nível onde se define público, posicionamento, programação, evento de otimização e (opcionalmente) orçamento. É onde a entrega aprende."],
  ["Orçamento da campanha Advantage","Orçamento definido na campanha e distribuído automaticamente entre conjuntos (antigo CBO)."],
  ["ABO","Orçamento no nível do conjunto de anúncios."],
  ["Parâmetros de URL dinâmicos","Variáveis como {{campaign.name}} e {{ad.name}} que a Meta substitui no clique, usadas em UTMs."],
  ["UTM","Parâmetros (utm_source, utm_medium, utm_campaign, utm_content, utm_term) que identificam a origem de uma visita no analytics."],
  ["Consolidação","Reduzir o número de campanhas/conjuntos para concentrar eventos e acelerar o aprendizado."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.marketingapi, META_DOCS.blueprint, ["Construtor de URL de campanha (Google)","https://ga-dev-tools.google/campaign-url-builder/","Ferramenta"]],
 quiz: [
  {n:1, q:"Em qual nível você define o evento de otimização e o público?", o:["Campanha","Conjunto de anúncios","Anúncio","Conta de anúncios"], c:1, e:"Público, posicionamento, programação e evento de otimização são definidos no conjunto."},
  {n:1, q:"O que acontece com o orçamento da campanha Advantage?", o:["É dividido igualmente entre os conjuntos","É distribuído automaticamente entre os conjuntos com base nas oportunidades de resultado","Só pode ser usado em campanhas de Vendas","Exige um conjunto por anúncio"], c:1, e:"A Meta redistribui em tempo real para onde há mais resultado pelo menor custo."},
  {n:2, q:"Um cliente gera 30 leads/semana. Qual estrutura tende a aprender melhor?", o:["10 conjuntos com interesses diferentes","1 a 2 conjuntos com vários anúncios","1 conjunto por anúncio","Uma campanha para cada idade"], c:1, e:"Com 30 eventos/semana, dividir em muitos conjuntos deixa cada um com volume insuficiente para aprender."},
  {n:2, q:"Qual parâmetro de URL identifica o anúncio específico no GA4/CRM, mesmo que o padrão de nomes seja seguido?", o:["utm_source=meta","utm_content={{ad.name}}","utm_medium=cpc","utm_campaign=promocao"], c:1, e:"{{ad.name}} é substituído pelo nome do anúncio no clique. Use {{ad.id}} se quiser algo imune a renomeações."},
  {n:1, q:"Quando faz mais sentido usar orçamento no conjunto (ABO)?", o:["Sempre que houver mais de um conjunto","Quando é preciso garantir gasto em um conjunto específico, como um teste ou um remarketing pequeno","Nunca, foi descontinuado","Somente para campanhas de Reconhecimento"], c:1, e:"ABO garante verba por conjunto; útil para testes controlados e públicos pequenos."},
  {n:3, q:"Dentro de um conjunto, um anúncio recebe 75% da verba e outro 5%. O cliente pede para \"forçar\" o segundo. O que você responde?", o:["Pausar o primeiro anúncio imediatamente","Explicar que é a otimização escolhendo o anúncio com maior chance de resultado e, se for importante comparar, propor um teste A/B","Duplicar o segundo anúncio cinco vezes","Mudar o objetivo para Tráfego"], c:1, e:"A distribuição desigual é esperada. Para comparar de forma controlada, o caminho é o teste A/B."},
  {n:3, q:"Você precisa separar implantes (ticket R$ 4.800) de limpeza (R$ 180) em campanhas diferentes. Qual o principal motivo?", o:["A Meta exige uma campanha por serviço","Economias muito diferentes não devem competir pela mesma verba nem pela mesma meta de custo","Para ter mais conjuntos","Porque limpeza é categoria especial"], c:1, e:"O CPL aceitável é muito diferente; misturar faz a otimização priorizar o lead mais barato, não o mais valioso."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m1-l3"] = {
 porque: "escolher o objetivo errado é o erro mais caro do tráfego pago: a Meta entrega exatamente o que você pede. Pedir cliques quando você quer vendas traz cliques baratos de quem não compra.",
 objetivos: [
  "Escolher entre os seis objetivos (Reconhecimento, Tráfego, Engajamento, Cadastros, Promoção do app, Vendas) a partir do resultado de negócio.",
  "Diferenciar objetivo, local da conversão e meta de desempenho/evento de otimização.",
  "Explicar como funciona o leilão da Meta: lance, taxa de ação estimada e qualidade do anúncio.",
  "Interpretar os diagnósticos de relevância (ranking de qualidade, de engajamento e de conversão)."
 ],
 fundamentos: `
<h3>Os seis objetivos</h3>
<table>
<tr><th>Objetivo</th><th>A Meta procura pessoas que...</th><th>Use quando</th><th>Cuidado</th></tr>
<tr><td><b>Reconhecimento</b></td><td>vão lembrar do anúncio / alcance máximo</td><td>Lançamentos, marca local, presença em um evento</td><td>Não otimiza para clique nem conversão</td></tr>
<tr><td><b>Tráfego</b></td><td>clicam no link / visualizam a página</td><td>Gerar público de remarketing, conteúdo</td><td>Cliques baratos de baixa intenção; não use para vender</td></tr>
<tr><td><b>Engajamento</b></td><td>interagem, assistem vídeos, enviam mensagens</td><td>Visualizações de vídeo, conversas, interação</td><td>Engajamento não é venda</td></tr>
<tr><td><b>Cadastros</b></td><td>deixam os dados (formulário, site, mensagem, ligação)</td><td>Negócios de serviço, B2B, imóveis, educação, saúde</td><td>Qualidade do lead precisa ser medida no CRM</td></tr>
<tr><td><b>Promoção do app</b></td><td>instalam ou agem no app</td><td>Aplicativos</td><td>Requer SDK/MMP configurado</td></tr>
<tr><td><b>Vendas</b></td><td>compram ou executam um evento de conversão valioso</td><td>E-commerce, vendas no site, eventos de conversão bem rastreados</td><td>Depende de rastreamento confiável (aulas 7 e 8)</td></tr>
</table>

<h3>Objetivo ≠ local da conversão ≠ meta de desempenho</h3>
<p>Três decisões diferentes, frequentemente confundidas:</p>
<ol>
<li><b>Objetivo</b> (campanha): a categoria de resultado. Ex.: Cadastros.</li>
<li><b>Local da conversão</b> (conjunto): onde a ação acontece. Ex.: site, formulários instantâneos, Messenger/Instagram/WhatsApp, ligações, app.</li>
<li><b>Meta de desempenho e evento</b> (conjunto): o que exatamente a Meta deve maximizar. Ex.: maximizar o número de leads; maximizar <i>leads de conversão</i> (leads que depois avançam no CRM, informados via API); maximizar conversões do evento <code>Lead</code> do site; maximizar o valor das conversões.</li>
</ol>
<div class="callout"><p><b>Regra de ouro:</b> otimize para o evento <b>mais próximo da receita</b> que ainda tenha <b>volume suficiente</b> para o sistema aprender (aula 5). Ex.: se \"Compra\" acontece 10 vezes por semana, mas \"Iniciar finalização da compra\" acontece 80, pode ser necessário começar otimizando para o segundo e migrar quando o volume crescer.</p></div>

<h3>O leilão da Meta</h3>
<p>A cada oportunidade de exibir um anúncio para alguém, a Meta realiza um leilão entre os anunciantes que podem alcançar essa pessoa. O vencedor não é quem paga mais, e sim quem gera o maior <b>valor total</b>, que a Meta descreve como a combinação de:</p>
<pre>Valor total = lance do anunciante × taxa de ação estimada + qualidade do anúncio</pre>
<ul>
<li><b>Lance</b>: quanto você está disposto a pagar pelo resultado (definido diretamente ou pela estratégia automática).</li>
<li><b>Taxa de ação estimada</b>: a probabilidade de <i>aquela pessoa</i> realizar <i>o evento que você escolheu</i> após ver <i>aquele anúncio</i>. Aqui o histórico do conjunto de dados e o criativo pesam muito.</li>
<li><b>Qualidade do anúncio</b>: sinais de feedback (ocultações, denúncias), percepção de iscas de engajamento, cliques enganosos, experiência pós-clique.</li>
</ul>
<p>Consequência prática: <b>um criativo melhor e um rastreamento melhor reduzem o seu custo</b>, porque aumentam a taxa de ação estimada e a qualidade — você ganha leilões pagando menos.</p>

<h3>Diagnósticos de relevância</h3>
<p>Na coluna de diagnósticos do anúncio, a Meta compara seu anúncio com anúncios que competiram pelo mesmo público:</p>
<ul>
<li><b>Ranking de qualidade</b>: percepção de qualidade em relação aos concorrentes.</li>
<li><b>Ranking de taxa de engajamento</b>: engajamento esperado comparado.</li>
<li><b>Ranking de taxa de conversão</b>: conversão esperada comparada (para o mesmo evento).</li>
</ul>
<p>Eles não afetam diretamente o leilão; são <b>termômetros</b> para diagnóstico e só aparecem com volume mínimo de impressões. Ex.: qualidade e engajamento altos com conversão baixa sugerem problema pós-clique (página, formulário, oferta).</p>`,
 funcionamento: `
<h3>O que acontece entre a sua escolha e a entrega</h3>
<p>Quando você escolhe \"Cadastros → Formulário instantâneo → Maximizar leads\", o sistema passa a prever, para cada pessoa elegível do público, a probabilidade de ela enviar um formulário. Ele usa o histórico do anunciante, o comportamento passado da pessoa na plataforma, o contexto (horário, posicionamento, dispositivo) e o criativo. A verba é gasta onde a relação previsão/custo é melhor.</p>
<p>Isso explica fenômenos que confundem iniciantes:</p>
<ul>
<li><b>Formulário instantâneo traz leads mais baratos e piores</b>: o sistema encontra pessoas que enviam formulários com facilidade (inclusive por engano). Solução: formulário com mais intenção e otimização para leads de conversão (aula 9).</li>
<li><b>Campanha de Tráfego tem CPC baixo e nenhuma venda</b>: você pediu cliques; o sistema achou quem clica, não quem compra.</li>
<li><b>Mudar o evento \"zera\" a campanha</b>: a previsão é específica de cada evento; trocar o evento reinicia o aprendizado.</li>
</ul>`,
 diagrama: {tipo:"fluxo", titulo:"Do objetivo ao leilão", nos:[["Objetivo","ex.: Cadastros"],["Local da conversão","formulário, site, WhatsApp"],["Evento de otimização","Lead / lead de conversão"],["Previsão por pessoa","taxa de ação estimada"],["Leilão","lance × taxa + qualidade"],["Entrega","quem vê, onde, quando"]], legenda:"Cada escolha restringe e orienta a seguinte. Um erro no começo contamina toda a cadeia."},
 demo: {
  intro: "Veja como as escolhas de objetivo, local e meta mudam o que a Meta otimiza.",
  ambiente: "Gerenciador de Anúncios (simulado)",
  passos: [
   {tela:"Escolher objetivo da campanha", campos:[["Reconhecimento","Alcance e lembrança"],["Tráfego","Cliques/visualizações da página"],["Engajamento","Interações, vídeo, mensagens"],["Cadastros","Leads",true],["Promoção do app","Instalações"],["Vendas","Conversões no site/app/catálogo"]], narracao:"Para uma clínica que quer agendamentos, Cadastros é o objetivo natural. Vendas faria sentido se houvesse agendamento pago online com evento rastreado."},
   {tela:"Conjunto · Local da conversão", campos:[["Site","Evento do conjunto de dados"],["Formulários instantâneos","Formulário dentro do app",true],["Messenger, Instagram e WhatsApp","Conversas"],["Ligações","Chamadas"],["Site e formulários instantâneos","Combinação"]], narracao:"O local da conversão depende de onde o cliente atende melhor. Se o comercial vive no WhatsApp, anúncios de mensagem podem converter melhor que formulário."},
   {tela:"Conjunto · Meta de desempenho", campos:[["Maximizar o número de leads","Volume"],["Maximizar o número de leads de conversão","Qualidade (requer integração com CRM)",true]], narracao:"Com o CRM enviando etapas do funil via API de Conversões, a Meta pode otimizar para leads que viram oportunidade — você verá isso nas aulas 8 e 9."},
   {tela:"Anúncio · Diagnósticos de relevância", campos:[["Ranking de qualidade","Acima da média"],["Ranking de taxa de engajamento","Médio"],["Ranking de taxa de conversão","Abaixo da média — 35% inferiores",true]], narracao:"Criativo bem aceito, mas conversão baixa comparada aos concorrentes: investigue o que vem depois do clique (formulário, oferta, página)."}
  ],
  videos: [{t:"Meta Blueprint — objetivos de campanha e leilão", url:"https://www.facebook.com/business/learn", nota:"Busque por \"objetivos de campanha\" e \"leilão de anúncios\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Tráfego para vender curso", ctx:"Erro clássico", html:`<p>Um infoprodutor fictício rodou Tráfego para a página de vendas: CPC de R$ 0,18, 6.000 cliques, 2 vendas. Ao migrar para Vendas otimizando para <code>Purchase</code> (com Pixel e API de Conversões corretos), o CPC subiu para R$ 1,40, mas vieram 31 vendas com o mesmo orçamento.</p><p><b>Lição:</b> CPC baixo não é bom por si só. O sistema achou exatamente o que foi pedido.</p>`},
  {t:"Exemplo 2 — Escolhendo o evento com pouco volume", html:`<p>Uma loja de móveis planejados vende ~6 projetos por mês pelo site. Otimizar para \"compra\" não funciona (volume muito baixo). Alternativa em escada: otimizar para <code>Lead</code> (pedido de orçamento, ~90/mês), enviar as etapas do CRM (orçamento enviado, venda) via API de Conversões e, quando houver volume, migrar para leads de conversão.</p>`},
  {t:"Exemplo 3 — Lendo os rankings", html:`<table><tr><th>Qualidade</th><th>Engajamento</th><th>Conversão</th><th>Hipótese principal</th></tr><tr><td>Baixo</td><td>Baixo</td><td>Baixo</td><td>Criativo fraco ou percebido como isca/enganoso</td></tr><tr><td>Médio/alto</td><td>Alto</td><td>Baixo</td><td>Problema pós-clique: página lenta, formulário longo, oferta fraca</td></tr><tr><td>Baixo</td><td>Alto</td><td>Médio</td><td>Isca de engajamento (\"comente SIM\"), polêmica, promessa exagerada</td></tr></table>`}
 ],
 guiada: {
  intro: "Treine a escolha de objetivo e evento com casos rápidos e no seu laboratório.",
  passos: [
   "Para cada negócio a seguir, escolha objetivo, local da conversão e evento, e escreva 1 linha de justificativa: (a) e-commerce de roupas com 400 vendas/mês; (b) escritório de advocacia trabalhista; (c) pizzaria que vende pelo WhatsApp; (d) app de academia; (e) show de uma banda local daqui a 10 dias.",
   "No laboratório, abra a criação de campanha e navegue pelos 6 objetivos, anotando as opções de local da conversão e metas de desempenho que aparecem para cada um.",
   "Abra a coluna \"Diagnósticos de relevância\" em Colunas → Personalizar colunas (em uma conta com dados, se tiver acesso de leitura) e anote como estão os anúncios."
  ],
  check: [
   "Escolhi objetivo, local e evento para os 5 negócios com justificativa",
   "Mapeei as metas de desempenho disponíveis em cada objetivo",
   "Localizei a coluna de diagnósticos de relevância"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de suplementos tem e-commerce com ~25 compras/semana vindas do Meta. O Pixel registra PageView, ViewContent, AddToCart (~180/semana), InitiateCheckout (~90/semana) e Purchase. O dono quer \"anúncios mais baratos\" e sugere voltar para Tráfego, porque o CPC estava R$ 0,30 antes e hoje está R$ 1,90 com Vendas.",
  tarefa: "Escreva sua recomendação ao dono: qual objetivo e evento usar, por quê, e o que monitorar. Explique o leilão em linguagem simples, mostrando por que CPC mais alto pode significar resultado melhor. Proponha um plano se o volume de compras cair.",
  criterios: [
   "Recomenda Vendas otimizando para Purchase e justifica com volume (~25/semana) e o limiar de aprendizado",
   "Explica o leilão (lance × taxa de ação estimada + qualidade) em linguagem simples",
   "Mostra com números que custo por compra/ROAS importam mais que CPC",
   "Propõe alternativa em escada (InitiateCheckout) se o volume cair, e quando voltar",
   "Define métricas de acompanhamento"
  ],
  min: 500
 },
 ia: {
  intro: "Use a IA como \"cliente difícil\" para treinar a explicação do leilão.",
  prompt: "Faça o papel de um dono de loja que não entende de marketing e acha que o CPC alto significa que a campanha está pior. Faça perguntas e objeções, uma por vez, enquanto eu explico como funciona o leilão da Meta e a escolha de objetivo. Depois de 6 trocas, avalie minha explicação: clareza, correção técnica e o que eu errei.",
  validar: [
   "Verifique se a avaliação da IA sobre a \"correção técnica\" bate com a documentação (valor total = lance × taxa de ação estimada + qualidade).",
   "Se a IA afirmar números exatos (ex.: \"o leilão pesa 70% o lance\"), desconfie: a Meta não publica pesos.",
   "Registre a objeção que você teve mais dificuldade de responder e reescreva sua resposta."
  ],
  armadilha: "IAs às vezes descrevem o leilão como \"quem paga mais ganha\" ou inventam fórmulas. O lance é só uma parte do valor total."
 },
 agencia: {
  intro: "Revise objetivos e eventos das campanhas ativas de 1 cliente (somente leitura).",
  tarefas: [
   "Liste cada campanha com objetivo, local da conversão e evento de otimização.",
   "Compare com o resultado de negócio que o cliente espera (agendamento, venda, matrícula).",
   "Marque desalinhamentos (ex.: Engajamento para gerar vendas) e o volume semanal do evento otimizado."
  ],
  entregavel: "tabela \"Objetivo × resultado esperado × evento × volume semanal × recomendação\"."
 },
 erros: [
  ["Usar Tráfego ou Engajamento para gerar vendas/leads", "O sistema otimiza para cliques/interações, não para conversão. Use Cadastros ou Vendas com evento confiável."],
  ["Escolher o evento mais valioso sem volume", "Com poucos eventos por semana o conjunto não sai do aprendizado. Use um evento intermediário e suba conforme o volume cresce."],
  ["Comparar campanhas só por CPC/CPM", "Custos de entrega variam conforme o objetivo. Compare custo por resultado de negócio."],
  ["Ignorar os diagnósticos de relevância", "Eles apontam se o problema está no criativo (qualidade/engajamento) ou depois do clique (conversão)."],
  ["Trocar o evento de otimização em um conjunto ativo", "Reinicia o aprendizado. Planeje a troca, faça em novo conjunto ou em momento de baixo risco."]
 ],
 glossario: [
  ["Objetivo de campanha","Categoria de resultado que a campanha busca: Reconhecimento, Tráfego, Engajamento, Cadastros, Promoção do app ou Vendas."],
  ["Local da conversão","Onde a ação acontece: site, formulário instantâneo, mensagens, ligações, app."],
  ["Meta de desempenho","O que o conjunto maximiza (ex.: número de leads, leads de conversão, valor)."],
  ["Evento de otimização","Ação específica usada pelo sistema para aprender e entregar (ex.: Lead, Purchase)."],
  ["Taxa de ação estimada","Previsão da probabilidade de uma pessoa realizar o evento escolhido após ver o anúncio."],
  ["Valor total (leilão)","Combinação de lance, taxa de ação estimada e qualidade do anúncio que decide o vencedor."],
  ["Diagnósticos de relevância","Rankings de qualidade, engajamento e conversão do anúncio comparados aos concorrentes."],
  ["Leads de conversão","Meta de desempenho que otimiza para leads com maior chance de avançar no funil, usando dados do CRM."]
 ],
 materiais: [META_DOCS.ajuda, META_DOCS.blueprint, META_DOCS.padroes],
 quiz: [
  {n:1, q:"Qual é a diferença entre objetivo e evento de otimização?", o:["São a mesma coisa","O objetivo é a categoria de resultado (campanha); o evento é a ação específica que o conjunto maximiza","O evento é definido no anúncio","O objetivo define o público"], c:1, e:"Objetivo na campanha; local e evento/meta de desempenho no conjunto."},
  {n:1, q:"Como a Meta define o vencedor do leilão?", o:["Quem oferece o maior lance","Pela combinação de lance, taxa de ação estimada e qualidade do anúncio","Por ordem de chegada","Pelo maior orçamento diário"], c:1, e:"Valor total = lance × taxa de ação estimada + qualidade."},
  {n:2, q:"Uma loja tem 8 compras/semana e 70 InitiateCheckout/semana. Qual evento tende a funcionar melhor para começar?", o:["Purchase, sempre","InitiateCheckout, migrando para Purchase quando o volume aumentar","PageView","Engajamento com a publicação"], c:1, e:"Com 8 compras/semana o conjunto dificilmente sai do aprendizado; um evento próximo e mais frequente ajuda."},
  {n:3, q:"Ranking de qualidade e engajamento acima da média, conversão abaixo da média. Onde investigar primeiro?", o:["No criativo","Na experiência pós-clique: página, formulário, oferta","No orçamento","No público"], c:1, e:"O anúncio atrai e é bem percebido, mas a conversão comparada é baixa: o gargalo tende a estar depois do clique."},
  {n:2, q:"Por que um criativo melhor pode reduzir o custo por resultado?", o:["Porque a Meta dá desconto para criativos bonitos","Porque aumenta a taxa de ação estimada e a qualidade, elevando o valor total sem aumentar o lance","Porque aumenta o orçamento","Não reduz, só aumenta cliques"], c:1, e:"Com maior valor total você vence leilões pagando menos."},
  {n:3, q:"O dono quer voltar para Tráfego porque o CPC caiu de R$ 1,90 para R$ 0,30. As vendas eram 25/semana com Vendas. O que esperar?", o:["Mais vendas pelo menor CPC","Mais cliques e provavelmente menos vendas, porque o sistema passará a buscar quem clica","Mesmo resultado","Melhoria do ROAS garantida"], c:1, e:"Tráfego otimiza para cliques. O custo por venda tende a subir."},
  {n:1, q:"Os diagnósticos de relevância:", o:["Determinam o preço do leilão","São termômetros comparativos para diagnóstico e não afetam diretamente o leilão","Só existem em campanhas de Reconhecimento","Mostram o CTR exato dos concorrentes"], c:1, e:"Servem para diagnosticar; não são insumo direto do leilão."},
  {n:2, q:"Uma pizzaria vende tudo pelo WhatsApp. Qual configuração faz mais sentido?", o:["Tráfego para o Instagram","Engajamento ou Cadastros com local da conversão em mensagens (WhatsApp), medindo pedidos","Reconhecimento","Promoção do app"], c:1, e:"O local da conversão deve ser onde o negócio de fato atende e vende; o resultado deve ser medido em pedidos."}
 ]
};
