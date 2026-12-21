// Módulo 1 — Meta Ads · Aulas 7 a 9 (mensuração e leads)
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 7 ============================ */
PA.lessons["m1-l7"] = {
 porque: "sem mensuração confiável a Meta otimiza no escuro e você relata números errados ao cliente. Auditar e corrigir o Pixel é uma das entregas mais valorizadas de um gestor — e uma das mais frequentemente mal feitas.",
 prereq: "noções de HTML e de como um site é carregado (aprofundado no Módulo 4).",
 objetivos: [
  "Explicar o que o Pixel faz no navegador e quais dados ele envia.",
  "Escolher eventos padrão e parâmetros corretos para cada tipo de negócio.",
  "Instalar e configurar eventos por código, Google Tag Manager ou ferramenta de configuração de eventos.",
  "Testar eventos com a ferramenta Testar eventos e a extensão Meta Pixel Helper.",
  "Interpretar o diagnóstico do Gerenciador de Eventos e corrigir problemas comuns."
 ],
 fundamentos: `
<h3>O que é o Pixel</h3>
<p>O Pixel da Meta é um trecho de JavaScript instalado no site. Quando uma página carrega ou a pessoa realiza uma ação, ele envia um <b>evento</b> para o conjunto de dados, com informações como: nome do evento, URL, horário, parâmetros (valor, moeda, ID do conteúdo) e identificadores do navegador (cookies <code>_fbp</code> e <code>_fbc</code>). A Meta usa esses eventos para <b>medir</b> resultados, <b>otimizar</b> a entrega e <b>criar públicos</b>.</p>

<h3>O código base</h3>
<pre>&lt;script&gt;
!function(f,b,e,v,n,t,s){...}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'SEU_ID_DO_CONJUNTO');   // inicializa
fbq('track', 'PageView');            // evento automático de visualização
&lt;/script&gt;</pre>
<p>Depois do código base, os eventos são disparados com <code>fbq('track', 'NomeDoEvento', {parâmetros})</code>.</p>

<h3>Eventos padrão mais usados</h3>
<table>
<tr><th>Evento</th><th>Quando disparar</th><th>Parâmetros importantes</th></tr>
<tr><td><code>PageView</code></td><td>Toda página</td><td>—</td></tr>
<tr><td><code>ViewContent</code></td><td>Página de produto/serviço importante</td><td>content_ids, content_type, value, currency</td></tr>
<tr><td><code>Lead</code></td><td>Envio de formulário com sucesso (página de obrigado ou callback de sucesso)</td><td>value (estimado), currency, content_name</td></tr>
<tr><td><code>Contact</code></td><td>Clique em WhatsApp/telefone/e-mail</td><td>content_name</td></tr>
<tr><td><code>Schedule</code></td><td>Agendamento concluído</td><td>—</td></tr>
<tr><td><code>CompleteRegistration</code></td><td>Cadastro concluído (conta, inscrição)</td><td>value, currency</td></tr>
<tr><td><code>AddToCart</code> / <code>InitiateCheckout</code></td><td>Adição ao carrinho / início do checkout</td><td>content_ids, value, currency, num_items</td></tr>
<tr><td><code>Purchase</code></td><td>Compra confirmada</td><td><b>value e currency obrigatórios</b>, content_ids, contents</td></tr>
</table>
<p>Use eventos padrão sempre que possível: eles são reconhecidos pela otimização e pelos relatórios. Eventos <b>personalizados</b> (<code>fbq('trackCustom', ...)</code>) e <b>conversões personalizadas</b> (regras sobre URLs/eventos) servem para casos específicos.</p>

<h3>Formas de instalação</h3>
<ol>
<li><b>Integração de parceiro</b> (WordPress, Shopify, Nuvemshop, etc.): rápida, mas confira o que ela envia e se não duplica eventos.</li>
<li><b>Google Tag Manager</b>: tag HTML personalizada com o código base + tags de eventos acionadas por gatilhos (envio de formulário, clique, página de obrigado). Padrão de mercado em agências.</li>
<li><b>Código direto</b> pelo desenvolvedor.</li>
<li><b>Ferramenta de configuração de eventos</b> (sem código): define eventos clicando em botões/URLs do site. Útil, porém frágil se o site mudar.</li>
</ol>

<h3>Regras de qualidade</h3>
<ul>
<li><b>Dispare o evento no sucesso</b>, não na intenção: <code>Lead</code> quando o formulário foi enviado e validado, não no clique do botão.</li>
<li><b>Nunca envie dados pessoais em texto aberto</b> em parâmetros ou URLs (nome, e-mail, telefone, CPF). Além de violar os termos, viola a LGPD. Dados de correspondência vão com hash, de forma apropriada (aula 8).</li>
<li><b>Atenção a dados sensíveis</b>: em saúde, finanças e outras categorias, a Meta restringe o envio de certos eventos e parâmetros (por exemplo, URLs e parâmetros que revelem condição de saúde). Evite URLs como <code>/tratamento-depressao/obrigado</code> em eventos e confira as notificações do Gerenciador de Eventos.</li>
<li><b>Consentimento</b>: em sites com banner de cookies, o Pixel deve respeitar a escolha do visitante. A Meta oferece comando de consentimento (<code>fbq('consent', 'revoke' | 'grant')</code>).</li>
<li><b>Verifique o domínio</b> e mantenha um único conjunto de dados por negócio sempre que possível.</li>
</ul>`,
 funcionamento: `
<h3>O caminho de um evento</h3>
<p>1) A página carrega o <code>fbevents.js</code> do servidor da Meta. 2) <code>fbq('init')</code> associa o navegador ao conjunto de dados e cria/lê o cookie <code>_fbp</code> (identificador do navegador). Se a pessoa chegou por um anúncio, a URL traz <code>fbclid</code>, que vira o cookie <code>_fbc</code>. 3) Cada <code>fbq('track')</code> faz uma requisição para <code>facebook.com/tr</code> com o evento e os parâmetros. 4) A Meta tenta associar o evento a uma conta (usando cookies, sessão logada e dados de correspondência) e o atribui a um anúncio, se houver interação dentro da janela de atribuição.</p>
<h3>Por que o Pixel sozinho perde dados</h3>
<ul>
<li><b>Bloqueadores de anúncios</b> e navegadores com prevenção de rastreamento impedem o carregamento do script.</li>
<li><b>Restrições de cookies</b> (Safari/iOS) encurtam a vida dos cookies de terceiros e às vezes de primeiros.</li>
<li><b>Recusa de consentimento</b> no banner.</li>
<li><b>Falhas de carregamento</b>: a pessoa fecha a página de obrigado antes do script disparar.</li>
</ul>
<p>Por isso, em 2026, o padrão profissional é <b>Pixel + API de Conversões</b> com deduplicação (próxima aula).</p>
<h3>Diagnóstico no Gerenciador de Eventos</h3>
<p>A aba <i>Visão geral</i> mostra o volume de cada evento, a fonte (navegador/servidor) e a <b>qualidade de correspondência</b>. A aba <i>Diagnóstico</i> aponta problemas: evento sem valor, parâmetros inválidos, duplicação, domínio não verificado, dados potencialmente sensíveis. Revise essa aba toda semana nos clientes.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Caminho de um evento do Pixel", nos:[["Clique no anúncio","URL com fbclid"],["Página carrega","fbevents.js + init"],["Cookies","_fbp (navegador) e _fbc (clique)"],["Ação no site","fbq('track','Lead')"],["Conjunto de dados","evento recebido"],["Correspondência e atribuição","conta + anúncio + janela"]]},
 demo: {
  intro: "Instalação via Google Tag Manager e teste com a ferramenta Testar eventos.",
  ambiente: "GTM + Gerenciador de Eventos (simulado)",
  google: false,
  passos: [
   {tela:"GTM · Nova tag · HTML personalizado", campos:[["Nome","META - Pixel base"],["HTML","Código base com fbq('init','123...') e fbq('track','PageView')",true],["Acionador","Consent Initialization / All Pages (respeitando consentimento)"]], narracao:"O código base vai em uma tag de HTML personalizado disparada em todas as páginas, respeitando a configuração de consentimento do site."},
   {tela:"GTM · Nova tag · Evento Lead", campos:[["Nome","META - Lead - Formulário avaliação"],["HTML","<script>fbq('track','Lead',{content_name:'avaliacao-implante'});</script>"],["Acionador","Visualização de página — Page Path igual a /obrigado-avaliacao",true],["Sequenciamento","Disparar após META - Pixel base"]], narracao:"O Lead dispara na página de obrigado (sucesso real), e só depois do código base."},
   {tela:"GTM · Modo de visualização", campos:[["Tags disparadas","META - Pixel base ✓ · META - Lead ✓",true],["Página","/obrigado-avaliacao"]], narracao:"O modo de visualização (Preview) do GTM confirma que as tags dispararam no lugar certo."},
   {tela:"Gerenciador de Eventos · Testar eventos", campos:[["URL de teste","https://sorrisoserra.com.br"],["Evento recebido","PageView · Navegador"],["Evento recebido","Lead · Navegador · content_name=avaliacao-implante",true]], narracao:"A ferramenta Testar eventos mostra em tempo real os eventos que chegam ao conjunto de dados, com parâmetros."},
   {tela:"Gerenciador de Eventos · Diagnóstico", campos:[["Aviso","Evento Lead enviado também no clique do botão (duplicado)",true],["Correção","Remover disparo no clique; manter só na página de obrigado"]], narracao:"O diagnóstico revelou uma integração antiga disparando Lead no clique. Remova uma das fontes."}
  ],
  videos: [{t:"Documentação do Pixel da Meta — guia de instalação e eventos padrão", url:"https://developers.facebook.com/docs/meta-pixel", nota:"Documentação técnica oficial"},{t:"Ajuda do Google Tag Manager — tags, acionadores e modo de visualização", url:"https://support.google.com/tagmanager", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Lead no clique do botão", ctx:"Auditoria de conta herdada", html:`<p>O Gerenciador mostrava 420 leads no mês; o CRM recebeu 160. Causa: o evento <code>Lead</code> disparava no clique de \"Enviar\", inclusive quando o formulário tinha erro de validação, e disparava de novo no reenvio. A Meta otimizava para \"cliques no botão\". Após mover o disparo para o sucesso real, o número reportado caiu para 170 e a qualidade dos leads subiu.</p>`},
  {t:"Exemplo 2 — E-commerce sem valor", html:`<p>A loja enviava <code>Purchase</code> sem <code>value</code>. Resultado: sem ROAS no Gerenciador e impossível usar meta de ROAS. Correção na integração da plataforma: <code>fbq('track','Purchase',{value:189.90,currency:'BRL',content_ids:['SKU123'],content_type:'product'})</code>.</p>`},
  {t:"Exemplo 3 — Plano de eventos de uma clínica", html:`<table><tr><th>Ação no site</th><th>Evento</th><th>Disparo</th></tr><tr><td>Qualquer página</td><td>PageView</td><td>Todas as páginas</td></tr><tr><td>Página de implantes</td><td>ViewContent (content_name=implantes)</td><td>URL /implantes</td></tr><tr><td>Clique no WhatsApp</td><td>Contact</td><td>Clique em link wa.me</td></tr><tr><td>Formulário enviado</td><td>Lead</td><td>Página /obrigado-avaliacao</td></tr><tr><td>Agendamento online</td><td>Schedule</td><td>Confirmação do agendador</td></tr></table><p>Observação de dados sensíveis: as URLs não revelam condição de saúde específica do visitante; evite páginas de obrigado por doença.</p>`}
 ],
 guiada: {
  intro: "Você vai instalar o Pixel do laboratório em uma página de teste gratuita.",
  passos: [
   "Crie uma página de teste gratuita (ex.: Google Sites não permite scripts; use um site estático grátis como GitHub Pages, Netlify Drop ou um HTML local servido com <code>npx serve</code>).",
   "Crie no GTM um contêiner de testes e instale o snippet do GTM na página.",
   "Crie a tag do Pixel base e uma tag de Lead disparada numa página /obrigado.html.",
   "Use o modo de visualização do GTM para confirmar o disparo.",
   "Use Testar eventos no Gerenciador de Eventos e confirme a chegada de PageView e Lead.",
   "Instale a extensão Meta Pixel Helper no Chrome e confira os eventos e possíveis avisos."
  ],
  check: [
   "Página de teste publicada ou servida localmente",
   "GTM instalado na página",
   "Tags do Pixel base e de Lead criadas com acionadores corretos",
   "Disparo confirmado no modo de visualização do GTM",
   "Eventos confirmados em Testar eventos",
   "Conferido com a extensão Meta Pixel Helper"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia de cursos técnicos tem site em WordPress com formulário de matrícula (com validação), botão de WhatsApp flutuante, página de cada curso e um checkout de pagamento de taxa de matrícula (R$ 99) em uma plataforma externa que redireciona para /matricula-confirmada. Hoje existe um plugin que envia PageView e um Lead no clique do botão \"Quero me matricular\" (que só abre o formulário).",
  tarefa: "Escreva o plano de mensuração do Pixel: eventos, gatilhos exatos de disparo, parâmetros (com exemplos de código <code>fbq</code>), como evitar duplicação com o plugin, cuidados com consentimento e LGPD, e o roteiro de testes que você executaria antes de liberar.",
  criterios: [
   "Corrige o Lead para disparar no envio validado (não no clique que abre o formulário)",
   "Inclui Contact no WhatsApp, ViewContent nos cursos e Purchase (ou CompleteRegistration) com value e currency na confirmação",
   "Trata a duplicação com o plugin (desativar evento ou remover plugin)",
   "Nenhum dado pessoal em parâmetros/URLs; menciona consentimento",
   "Roteiro de testes com GTM Preview, Testar eventos e Pixel Helper"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para gerar código de eventos e revise linha por linha.",
  prompt: "Escreva o código JavaScript do Pixel da Meta para um site de escola: evento Lead quando o formulário de id 'form-matricula' for enviado com sucesso (após resposta 200 do servidor via fetch), evento Contact no clique em links que começam com https://wa.me/ e Purchase na página /matricula-confirmada com valor 99 BRL. Não envie dados pessoais. Explique onde colocar cada trecho.",
  validar: [
   "O Lead dispara só após sucesso (dentro do .then da resposta OK) e não no submit bruto?",
   "O código usa eventos padrão com grafia exata (Lead, Contact, Purchase) e currency 'BRL'?",
   "Há algum envio de nome, e-mail ou telefone em parâmetros? Se houver, remova.",
   "Teste o código no seu laboratório com Testar eventos antes de confiar nele."
  ],
  armadilha: "IAs frequentemente disparam o evento no 'submit' (antes da validação) ou incluem o e-mail do formulário como parâmetro \"para melhorar a correspondência\" — o que é feito de outra forma (aula 8)."
 },
 agencia: {
  intro: "Auditoria de Pixel de 1 cliente (somente leitura, com autorização).",
  tarefas: [
   "No Gerenciador de Eventos, liste os eventos ativos, volume em 7 dias e fonte (navegador/servidor).",
   "Abra a aba Diagnóstico e anote todos os avisos.",
   "Navegue no site com o Pixel Helper e compare o que dispara com o que deveria disparar.",
   "Compare leads do Gerenciador com leads no CRM do mesmo período."
  ],
  entregavel: "relatório de auditoria de mensuração com problemas, impacto e correção proposta."
 },
 erros: [
  ["Lead disparando no clique do botão", "Conta envios inválidos e reenvios. Dispare no sucesso (página de obrigado ou callback)."],
  ["Purchase sem value/currency", "Sem ROAS e sem otimização por valor. Envie value numérico e currency 'BRL'."],
  ["Eventos duplicados por plugin + GTM", "Números inflados. Escolha uma fonte por evento e remova a outra."],
  ["Dados pessoais em parâmetros ou URL", "Viola termos e LGPD. Remova; use parâmetros de correspondência com hash via CAPI."],
  ["Ignorar o banner de consentimento", "Disparo sem consentimento é risco legal. Integre o Pixel à ferramenta de consentimento."],
  ["URLs que revelam condição de saúde", "A Meta pode restringir eventos e é dado sensível. Use URLs neutras."]
 ],
 glossario: [
  ["Pixel da Meta","Código JavaScript que envia eventos do navegador para o conjunto de dados."],
  ["Evento padrão","Evento com nome reconhecido pela Meta (Lead, Purchase, ViewContent...)."],
  ["Conversão personalizada","Regra criada no Gerenciador de Eventos a partir de URLs/eventos para contar uma ação específica."],
  ["Parâmetros","Dados adicionais do evento: value, currency, content_ids, content_name."],
  ["_fbp / _fbc","Cookies do navegador (identificador do navegador e do clique em anúncio)."],
  ["fbclid","Parâmetro adicionado à URL quando alguém clica em um link do Facebook/Instagram."],
  ["Testar eventos","Ferramenta do Gerenciador de Eventos que mostra eventos recebidos em tempo real."],
  ["Meta Pixel Helper","Extensão do Chrome que mostra os eventos do Pixel disparados na página."],
  ["GTM","Google Tag Manager: gerenciador de tags que dispara códigos por gatilhos."]
 ],
 materiais: [META_DOCS.pixel, META_DOCS.eventos, ["Ajuda do Google Tag Manager","https://support.google.com/tagmanager","Documentação oficial"], META_DOCS.ajuda],
 quiz: [
  {n:1, q:"Quando o evento Lead deve disparar?", o:["No clique do botão Enviar","Quando o formulário foi enviado e validado com sucesso","Quando a página do formulário carrega","No PageView"], c:1, e:"Dispare no sucesso real; caso contrário você mede intenção, não conversão."},
  {n:1, q:"Quais parâmetros são essenciais no Purchase?", o:["content_name","value e currency","email e phone","fbclid"], c:1, e:"Sem value e currency não há ROAS nem otimização por valor."},
  {n:2, q:"O Gerenciador mostra o dobro de leads do CRM. Qual a primeira hipótese a verificar?", o:["A Meta mente","Evento duplicado (duas fontes) ou disparado no clique e não no sucesso","CRM lento","Fuso horário"], c:1, e:"Duplicação e disparo na intenção são as causas mais comuns de inflação."},
  {n:1, q:"O que é o cookie _fbc?", o:["Cookie de consentimento","Identificador do clique em anúncio, derivado do fbclid","Cookie do Google","ID do conjunto de dados"], c:1, e:"_fbc guarda o identificador do clique para atribuição e correspondência."},
  {n:2, q:"Qual ferramenta mostra em tempo real os eventos recebidos pelo conjunto de dados?", o:["Biblioteca de Anúncios","Testar eventos, no Gerenciador de Eventos","Ferramenta de sobreposição de públicos","Relatórios de anúncios"], c:1, e:"Testar eventos é o lugar para validar a chegada de eventos e parâmetros."},
  {n:3, q:"Uma clínica de psicologia usa a URL /ansiedade-obrigado para disparar Lead. Qual o problema?", o:["Nenhum","A URL pode revelar condição de saúde (dado sensível) e a Meta pode restringir o evento; use URL neutra","O nome do evento está errado","Falta currency"], c:1, e:"Dados de saúde são sensíveis pela LGPD e há restrições da Meta para essas categorias."},
  {n:3, q:"O site tem plugin enviando Purchase e você criou uma tag de Purchase no GTM. O que fazer?", o:["Manter os dois para ter redundância","Manter apenas uma fonte de navegador por evento (ou deduplicar corretamente com event_id) e remover a outra","Trocar o nome de um para Purchase2","Desativar o PageView"], c:1, e:"Duas fontes de navegador sem deduplicação dobram a contagem."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m1-l8"] = {
 porque: "a API de Conversões é o que diferencia um gestor de tráfego de um especialista em performance. Ela recupera dados perdidos pelo navegador, permite enviar eventos do CRM (lead qualificado, venda) e é a base da integração entre tráfego e automação que você construirá nos Módulos 5 e 7.",
 prereq: "aula 7 (Pixel). Noções de JSON e HTTP ajudam; serão aprofundadas no Módulo 4.",
 objetivos: [
  "Explicar o que é a API de Conversões (CAPI) e por que complementa o Pixel.",
  "Montar um evento de servidor completo em JSON (event_name, event_time, action_source, event_id, user_data, custom_data).",
  "Aplicar a deduplicação entre Pixel e CAPI com event_id.",
  "Normalizar e aplicar hash SHA-256 em dados de correspondência e interpretar a Qualidade de Correspondência do Evento (EMQ).",
  "Enviar eventos de CRM (lead qualificado, venda) e escolher o método de implementação (parceiro, Gateway, GTM server-side, n8n/API direta) com segurança e LGPD."
 ],
 fundamentos: `
<h3>O que é a API de Conversões</h3>
<p>É uma forma de enviar eventos <b>do servidor</b> (do seu site, CRM, plataforma de e-commerce ou automação) direto para a Meta por HTTP, sem depender do navegador do visitante. Ela não substitui o Pixel: a recomendação é usar <b>os dois</b> e deduplicar.</p>
<table><tr><th></th><th>Pixel (navegador)</th><th>API de Conversões (servidor)</th></tr>
<tr><td>Onde roda</td><td>No navegador do visitante</td><td>No seu servidor/automação</td></tr>
<tr><td>Afetado por bloqueadores e cookies</td><td>Sim</td><td>Não diretamente</td></tr>
<tr><td>Eventos fora do site (CRM, loja física, WhatsApp)</td><td>Não</td><td>Sim</td></tr>
<tr><td>Dados de correspondência</td><td>Cookies + correspondência avançada</td><td>Você envia (com hash) e controla</td></tr>
<tr><td>Implementação</td><td>Simples</td><td>Exige integração e cuidado técnico</td></tr></table>

<h3>Anatomia de um evento de servidor</h3>
<pre>POST https://graph.facebook.com/v{versão}/{ID_DO_CONJUNTO}/events?access_token={TOKEN}
{
  "data": [{
    "event_name": "Lead",
    "event_time": 1766325600,                 // timestamp Unix em segundos
    "action_source": "website",               // website, system_generated, chat, phone_call, physical_store...
    "event_source_url": "https://sorrisoserra.com.br/obrigado-avaliacao",
    "event_id": "lead_8f3a2c",                // mesmo ID enviado pelo Pixel → deduplicação
    "user_data": {
      "em": ["&lt;sha256 do e-mail normalizado&gt;"],
      "ph": ["&lt;sha256 do telefone com DDI&gt;"],
      "fn": ["&lt;sha256 do primeiro nome&gt;"],
      "ct": ["&lt;sha256 da cidade&gt;"],
      "client_ip_address": "203.0.113.10",   // NÃO vai com hash
      "client_user_agent": "Mozilla/5.0 ...",  // NÃO vai com hash
      "fbp": "fb.1.1766325000000.123456789",   // cookie _fbp, sem hash
      "fbc": "fb.1.1766325000000.IwAR...",     // cookie _fbc, sem hash
      "external_id": ["&lt;sha256 do ID do lead no CRM&gt;"]
    },
    "custom_data": { "value": 0, "currency": "BRL", "content_name": "avaliacao-implante" }
  }]
}</pre>
<p>Pontos-chave: <code>event_time</code> em segundos; e-mail, telefone, nome, cidade etc. vão <b>normalizados e com hash SHA-256</b>; IP, user agent, <code>fbp</code> e <code>fbc</code> vão <b>sem hash</b>; o token de acesso nunca deve aparecer no navegador nem em repositórios.</p>

<h3>Deduplicação</h3>
<p>Se o Pixel e a CAPI enviam o mesmo Lead, a Meta precisa saber que é o mesmo evento. Ela deduplica quando recebe eventos com o <b>mesmo <code>event_name</code> e o mesmo <code>event_id</code></b> (o Pixel envia como <code>eventID</code>: <code>fbq('track','Lead',{...},{eventID:'lead_8f3a2c'})</code>) dentro de uma janela de tempo. Sem isso, os eventos são contados em dobro.</p>

<h3>Qualidade de Correspondência do Evento (EMQ)</h3>
<p>Nota de 0 a 10 que o Gerenciador de Eventos mostra para eventos de servidor, indicando quão bem os dados enviados permitem associar o evento a uma conta. Quanto mais identificadores corretos (e-mail, telefone, fbp, fbc, IP, user agent, external_id), maior a nota e melhor a atribuição e a otimização.</p>

<h3>Normalização antes do hash</h3>
<table><tr><th>Campo</th><th>Normalização</th><th>Exemplo</th></tr>
<tr><td>E-mail (em)</td><td>remover espaços, minúsculas</td><td><code>maria.teste@exemplo.com</code></td></tr>
<tr><td>Telefone (ph)</td><td>só dígitos, com código do país</td><td><code>5527999990000</code></td></tr>
<tr><td>Nome (fn/ln)</td><td>minúsculas, sem pontuação; recomenda-se remover acentos conforme a documentação</td><td><code>maria</code></td></tr>
<tr><td>Cidade (ct)</td><td>minúsculas, sem espaços e pontuação</td><td><code>serra</code></td></tr>
<tr><td>Estado (st)</td><td>sigla em minúsculas</td><td><code>es</code></td></tr>
<tr><td>País (country)</td><td>código ISO de 2 letras em minúsculas</td><td><code>br</code></td></tr></table>

<h3>Eventos do CRM: a grande virada</h3>
<p>Com a CAPI você pode enviar eventos que acontecem <b>depois</b> do lead: \"lead qualificado\", \"agendou\", \"compareceu\", \"comprou\". A Meta passa a saber quais anúncios geram clientes de verdade. Para leads de formulário instantâneo, a Meta oferece a integração de CAPI para CRM (com <code>lead_id</code> do formulário) que habilita a meta de desempenho de <b>leads de conversão</b> (aula 9).</p>

<h3>Formas de implementar</h3>
<ol>
<li><b>Integração de parceiro</b> (Shopify, WooCommerce, RD Station, HubSpot e outras): poucos cliques, confira a deduplicação.</li>
<li><b>Gateway da API de Conversões</b> (solução da Meta hospedada em nuvem): configuração guiada, custo de infraestrutura.</li>
<li><b>GTM do lado do servidor</b>: o navegador envia ao seu contêiner de servidor, que repassa à Meta (Módulo 7).</li>
<li><b>Integração direta/automação</b>: backend do site ou n8n chamando o endpoint da Graph API — você fará isso no Módulo 5.</li>
</ol>

<h3>Segurança e LGPD</h3>
<ul>
<li>Use token de <b>usuário do sistema</b> com permissão mínima; guarde em variável de ambiente ou cofre de credenciais; rotacione se vazar.</li>
<li>Envie só o necessário (minimização) e respeite o consentimento: se a pessoa recusou cookies de marketing, não envie eventos de marketing dela pelo servidor para \"contornar\" a recusa.</li>
<li>Hash não é anonimização: dados com hash continuam sendo dados pessoais para a LGPD.</li>
</ul>`,
 funcionamento: `
<h3>Fluxo completo com deduplicação</h3>
<p>1) O visitante envia o formulário. 2) O site gera um <code>event_id</code> único (ex.: <code>lead_</code> + ID do registro). 3) O navegador dispara <code>fbq('track','Lead',{}, {eventID})</code>. 4) O backend (ou o n8n, via webhook) monta o evento de servidor com o mesmo <code>event_id</code>, os dados de correspondência com hash, IP, user agent, <code>fbp</code> e <code>fbc</code> (capturados do navegador e enviados junto com o formulário) e faz o POST. 5) A Meta recebe dois eventos, reconhece pelo par nome + ID e conta um só, aproveitando os melhores dados de cada um.</p>
<h3>Eventos offline e atrasados</h3>
<p>Eventos do CRM chegam dias depois do clique. Envie com o <code>event_time</code> real do acontecimento (ex.: data da venda), <code>action_source</code> adequado (ex.: <code>system_generated</code> ou <code>physical_store</code>) e os mesmos identificadores do lead (e-mail/telefone com hash, <code>external_id</code>, <code>lead_id</code> do formulário). Há limite de antiguidade para aceitar eventos (consulte a documentação; eventos muito antigos são rejeitados).</p>
<h3>Respostas e erros</h3>
<p>A API responde com <code>events_received</code> quando aceita. Erros comuns: token inválido/expirado (401/190), parâmetro mal formatado, <code>event_time</code> no futuro ou muito antigo, conjunto de dados sem permissão para o token. Use o <b>test_event_code</b> (da ferramenta Testar eventos) durante o desenvolvimento para ver os eventos de servidor chegando sem poluir os dados reais.</p>`,
 diagrama: {tipo:"fluxo", titulo:"Pixel + CAPI com deduplicação", nos:[["Formulário enviado","gera event_id = lead_123"],["Navegador","fbq Lead + eventID"],["Servidor / n8n","POST /events com event_id, hash, fbp, fbc"],["Meta","mesmo nome + mesmo ID = 1 evento"],["CRM","venda → evento Purchase via CAPI"]], legenda:"O mesmo event_id une os dois caminhos. Eventos do CRM usam identificadores do lead para se conectar ao anúncio."},
 tool: "hash",
 demo: {
  intro: "Configuração da CAPI e validação com o código de teste.",
  ambiente: "Gerenciador de Eventos (simulado)",
  passos: [
   {tela:"Gerenciador de Eventos · Configurações do conjunto de dados", campos:[["API de Conversões","Configurar manualmente"],["Gerar token de acesso","Via usuário do sistema \"n8n-capi\"",true],["Armazenamento do token","Credencial do n8n (nunca no código do site)"]], narracao:"O token é gerado para um usuário do sistema com permissão apenas neste conjunto de dados."},
   {tela:"Testar eventos · Eventos do servidor", campos:[["Código de teste","TEST48213",true],["Uso","Enviar test_event_code no corpo da requisição durante os testes"]], narracao:"O código de teste faz os eventos aparecerem na aba de testes sem afetar os relatórios."},
   {tela:"n8n · HTTP Request (pré-visualização)", campos:[["Método","POST"],["URL","https://graph.facebook.com/vXX.X/{dataset_id}/events"],["Corpo","data[0].event_name=Lead, event_id=lead_8f3a2c, user_data.em=sha256(...)",true],["Resposta","{\"events_received\":1,\"fbtrace_id\":\"...\"}"]], narracao:"A automação envia o evento. A resposta events_received: 1 confirma a recepção."},
   {tela:"Testar eventos · Resultado", campos:[["Lead · Navegador","event_id lead_8f3a2c"],["Lead · Servidor","event_id lead_8f3a2c · Deduplicado",true]], narracao:"Os dois eventos chegaram com o mesmo ID e foram marcados como deduplicados."},
   {tela:"Visão geral · Lead", campos:[["Qualidade de correspondência","7,8 / 10",true],["Parâmetros enviados","em, ph, fbp, fbc, client_ip_address, client_user_agent, external_id"],["Sugestão","Enviar fn e ct para aumentar a correspondência"]], narracao:"A EMQ subiu com mais identificadores. Siga as sugestões do Gerenciador, respeitando minimização e consentimento."}
  ],
  videos: [{t:"Documentação da API de Conversões — parâmetros, deduplicação e boas práticas", url:"https://developers.facebook.com/docs/marketing-api/conversions-api", nota:"Documentação técnica oficial"},{t:"Meta Blueprint — cursos sobre API de Conversões", url:"https://www.facebook.com/business/learn", nota:"Busque por \"Conversions API\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Recuperando eventos perdidos", html:`<p>Uma loja fictícia via 260 compras/mês no Gerenciador e 340 na plataforma. Com CAPI + deduplicação, o Gerenciador passou a registrar ~325. A otimização ganhou 25% mais sinais e o ROAS reportado ficou mais próximo da realidade (sem passar dela).</p>`},
  {t:"Exemplo 2 — Duplicação por falta de event_id", html:`<p>Após instalar um plugin de CAPI, as compras reportadas dobraram de um dia para o outro. O plugin enviava eventos de servidor sem <code>event_id</code> enquanto o Pixel antigo continuava ativo. Ajuste: configurar o mesmo ID nas duas fontes. Moral: ao ver resultado \"bom demais\" depois de mexer em mensuração, suspeite.</p>`},
  {t:"Exemplo 3 — Eventos do CRM para a clínica", html:`<table><tr><th>Etapa no CRM</th><th>Evento CAPI</th><th>action_source</th><th>Uso</th></tr><tr><td>Lead contatado e qualificado</td><td>Lead qualificado (evento de CRM)</td><td>system_generated</td><td>Otimização por leads de conversão</td></tr><tr><td>Avaliação agendada</td><td>Schedule</td><td>system_generated</td><td>Relatório e públicos</td></tr><tr><td>Tratamento fechado</td><td>Purchase (value=4800, BRL)</td><td>physical_store</td><td>ROAS real e semelhantes por valor</td></tr></table>`}
 ],
 guiada: {
  intro: "Você vai enviar um evento de servidor real (de teste) para o conjunto de dados do laboratório.",
  passos: [
   "No Gerenciador de Eventos do laboratório, gere um token da API de Conversões (de preferência via usuário do sistema) e guarde-o em local seguro (gerenciador de senhas). Nunca cole o token em ferramentas de IA.",
   "Copie o código de teste em Testar eventos → Eventos do servidor.",
   "Use a calculadora de hash da aba Funcionamento para gerar o hash de um e-mail e telefone fictícios.",
   "Monte o JSON de um evento Lead com event_time atual (use https://www.epochconverter.com ou <code>Math.floor(Date.now()/1000)</code> no console), event_id, user_data e test_event_code.",
   "Envie com Postman, Insomnia, curl ou o n8n (HTTP Request, POST) para o endpoint /events.",
   "Confirme o evento em Testar eventos e anote a resposta da API.",
   "Dispare também um Lead pelo Pixel com o mesmo eventID na sua página de teste e confirme a deduplicação."
  ],
  check: [
   "Token gerado e guardado com segurança",
   "Código de teste copiado",
   "Hashes de e-mail e telefone fictícios gerados",
   "JSON do evento montado corretamente",
   "Evento enviado e resposta events_received recebida",
   "Evento confirmado em Testar eventos",
   "Deduplicação Pixel + servidor confirmada"
  ]
 },
 independente: {
  cenario: "A Clínica Sorriso Serra (fictícia) usa um formulário no site que envia os dados para o CRM via webhook, e o comercial atualiza a etapa do lead no CRM (Novo → Qualificado → Avaliação agendada → Compareceu → Fechou, com valor do tratamento). O Pixel envia apenas PageView. A agência usa n8n.",
  tarefa: "Projete a arquitetura de mensuração Pixel + CAPI + CRM: quais eventos, em quais momentos, por qual caminho (navegador, servidor), como gerar e propagar o <code>event_id</code>, quais campos de <code>user_data</code> capturar e como, o JSON de exemplo do evento de fechamento, onde guardar o token, como respeitar consentimento e LGPD e como testar tudo.",
  criterios: [
   "Define eventos de navegador e de servidor com deduplicação por event_id",
   "Captura fbp/fbc no formulário (campos ocultos) e os propaga ao CRM/n8n",
   "Normaliza e aplica hash corretamente; IP/user agent/fbp/fbc sem hash",
   "Envia eventos de etapas do CRM com event_time real, action_source e valor",
   "Token em credencial segura, usuário do sistema, consentimento e minimização",
   "Plano de testes com test_event_code e verificação de EMQ"
  ],
  min: 700
 },
 ia: {
  intro: "Peça à IA o JSON de um evento CAPI e audite cada campo contra a documentação.",
  prompt: "Gere o JSON de um evento Purchase para a API de Conversões da Meta, para uma venda fechada no CRM (valor R$ 4.800, BRL) referente a um lead que veio de formulário no site. Inclua user_data com os campos recomendados, event_id e action_source adequado. Use dados fictícios e indique quais campos devem ter hash SHA-256 e quais não.",
  validar: [
   "event_time está em segundos (10 dígitos) e não em milissegundos (13 dígitos)?",
   "client_ip_address, client_user_agent, fbp e fbc estão SEM hash? em/ph/fn/ct COM hash?",
   "O telefone foi normalizado com 55 antes do hash?",
   "action_source faz sentido para um evento que aconteceu fora do site?",
   "Algum token apareceu no exemplo? Tokens nunca devem ser colados em IA nem versionados."
  ],
  armadilha: "É comum a IA aplicar hash em tudo (inclusive fbp/IP), usar milissegundos no event_time ou omitir currency."
 },
 agencia: {
  intro: "Verificação da CAPI em 1 cliente da agência (somente leitura).",
  tarefas: [
   "Verifique no Gerenciador de Eventos se há eventos de servidor e qual a fonte (parceiro, Gateway, manual).",
   "Anote a EMQ de cada evento e as sugestões apresentadas.",
   "Verifique se há deduplicação (porcentagem de eventos deduplicados) e possíveis duplicações.",
   "Identifique quais eventos do CRM poderiam ser enviados e qual seria o ganho."
  ],
  entregavel: "proposta de implementação/melhoria de CAPI com etapas, responsáveis e riscos."
 },
 erros: [
  ["Enviar Pixel e CAPI sem event_id", "Contagem em dobro. Envie o mesmo event_name e event_id nas duas fontes."],
  ["Aplicar hash em fbp, fbc, IP ou user agent", "Esses campos vão sem hash; com hash eles se tornam inúteis para correspondência."],
  ["Não normalizar antes do hash", "Hash de \" Maria@Ex.com \" ≠ hash de \"maria@ex.com\". Normalize sempre."],
  ["event_time em milissegundos ou no futuro", "A API rejeita ou interpreta errado. Use segundos e o momento real do evento."],
  ["Token no código do site ou em planilhas", "Qualquer pessoa pode enviar eventos falsos. Guarde em credenciais do servidor/n8n e rotacione se vazar."],
  ["Enviar eventos de quem recusou consentimento", "Viola a escolha do titular e a LGPD. Respeite o status de consentimento também no servidor."],
  ["Esquecer o test_event_code em produção", "Eventos ficam só na tela de testes. Remova o código ao liberar."]
 ],
 glossario: [
  ["API de Conversões (CAPI)","Interface para enviar eventos do servidor/CRM diretamente à Meta."],
  ["event_id","Identificador único do evento usado para deduplicar Pixel e CAPI."],
  ["Deduplicação","Processo em que a Meta conta como um único evento os recebidos com mesmo nome e ID."],
  ["user_data","Dados de correspondência do evento (com e sem hash)."],
  ["custom_data","Dados do evento: value, currency, content_ids etc."],
  ["action_source","Origem do evento: website, system_generated, physical_store, chat, phone_call..."],
  ["SHA-256","Função de hash usada para transformar dados pessoais antes do envio."],
  ["EMQ","Qualidade de Correspondência do Evento: nota de 0 a 10 de quão bem os eventos são associados a contas."],
  ["test_event_code","Código que direciona eventos de servidor para a aba de testes."],
  ["Gateway da API de Conversões","Solução da Meta, hospedada em nuvem, para implementar CAPI sem código próprio."]
 ],
 materiais: [META_DOCS.capi, META_DOCS.eventos, META_DOCS.blueprint, ["LGPD — Lei 13.709/2018","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm","Legislação"]],
 quiz: [
  {n:1, q:"Como a Meta deduplica eventos do Pixel e da CAPI?", o:["Pelo horário","Pelo mesmo event_name e mesmo event_id","Pelo IP","Não deduplica"], c:1, e:"O par nome + ID identifica o mesmo evento vindo de fontes diferentes."},
  {n:1, q:"Quais campos vão SEM hash?", o:["em e ph","client_ip_address, client_user_agent, fbp e fbc","fn e ln","ct e st"], c:1, e:"Identificadores técnicos vão sem hash; dados pessoais de contato vão normalizados e com hash."},
  {n:2, q:"Qual a forma normalizada correta do telefone (27) 99999-0000 antes do hash?", o:["(27)99999-0000","27999990000","5527999990000","+55 27 99999 0000"], c:2, e:"Somente dígitos e com código do país."},
  {n:2, q:"Após instalar um plugin de CAPI, as compras reportadas dobraram. Hipótese mais provável?", o:["As vendas dobraram","Falta de deduplicação: Pixel e servidor enviando sem o mesmo event_id","A EMQ subiu","Mudança de fuso"], c:1, e:"Resultado bom demais após mudança de mensuração é sinal de duplicação."},
  {n:1, q:"O que mede a EMQ?", o:["A qualidade do criativo","Quão bem os dados do evento permitem associá-lo a uma conta","A velocidade do site","O ROAS"], c:1, e:"Mais identificadores corretos = maior correspondência."},
  {n:3, q:"Um visitante recusou cookies de marketing no banner. O que fazer com eventos de servidor dele?", o:["Enviar pela CAPI, já que não usa cookies","Respeitar a recusa e não enviar eventos de marketing dele","Enviar sem hash","Enviar só o Purchase"], c:1, e:"A CAPI não é um atalho para contornar consentimento; a escolha do titular vale para qualquer canal."},
  {n:3, q:"A venda aconteceu 12 dias após o lead. Como enviar o evento?", o:["Com event_time do dia do lead","Com event_time do momento real da venda, action_source adequado e os identificadores do lead","Não é possível","Somente pelo Pixel"], c:1, e:"Use o momento real do evento e identificadores que liguem ao lead (hash de e-mail/telefone, external_id, lead_id)."},
  {n:2, q:"Onde guardar o token da CAPI usado pelo n8n?", o:["No código JavaScript do site","Em credenciais do n8n/variáveis de ambiente, gerado por usuário do sistema com permissão mínima","Em uma planilha compartilhada","No texto do anúncio"], c:1, e:"Token exposto permite envio de eventos falsos; trate como senha."}
 ]
};

/* ============================ AULA 9 ============================ */
PA.lessons["m1-l9"] = {
 porque: "para agências que atendem serviços locais, formulário instantâneo é o formato mais usado — e a origem da reclamação mais comum: \"os leads não atendem\". Resolver isso exige combinar configuração do formulário, velocidade de atendimento, integração com CRM e otimização por qualidade.",
 objetivos: [
  "Configurar formulários instantâneos de maior volume e de maior intenção, sabendo quando usar cada um.",
  "Escrever perguntas qualificadoras e uma tela de contexto que filtre curiosos.",
  "Integrar os leads ao CRM em tempo real (integrações nativas, webhooks/API, n8n) e definir SLA de contato.",
  "Enviar a qualidade do lead de volta à Meta para otimizar por leads de conversão.",
  "Cumprir requisitos de política de privacidade e LGPD no formulário."
 ],
 fundamentos: `
<h3>Formulário instantâneo x landing page</h3>
<table><tr><th></th><th>Formulário instantâneo</th><th>Landing page</th></tr>
<tr><td>Atrito</td><td>Muito baixo (dados preenchidos automaticamente)</td><td>Maior</td></tr>
<tr><td>Custo por lead</td><td>Geralmente menor</td><td>Geralmente maior</td></tr>
<tr><td>Intenção média</td><td>Menor (envio fácil, às vezes por engano)</td><td>Maior</td></tr>
<tr><td>Rastreamento</td><td>Nativo na Meta; exige integração para o CRM</td><td>Pixel/CAPI + GA4</td></tr>
<tr><td>Bom para</td><td>Serviços locais, volume, mobile</td><td>Ofertas que exigem explicação, B2B, e-commerce</td></tr></table>

<h3>Tipos de formulário</h3>
<ul>
<li><b>Mais volume</b>: rápido de preencher e enviar. Mais leads, menor intenção.</li>
<li><b>Maior intenção</b>: adiciona uma etapa de revisão antes do envio (\"confira seus dados\"). Menos leads, melhor qualidade.</li>
<li><b>Formulário com qualificação por respostas</b> (lógica condicional): direciona a perguntas ou telas finais diferentes conforme a resposta.</li>
</ul>

<h3>Anatomia de um formulário que qualifica</h3>
<ol>
<li><b>Introdução/contexto</b>: título e texto que deixam claro o que acontece depois (\"Nossa equipe vai ligar em até 30 minutos para agendar sua avaliação\"). Isso reduz leads acidentais.</li>
<li><b>Perguntas personalizadas</b>: 1 a 3 perguntas que separam quem tem perfil. Prefira múltipla escolha a texto livre. Ex.: \"O que você procura?\" (implante / alinhador / outro); \"Quando pretende iniciar?\" (este mês / em até 3 meses / só pesquisando).</li>
<li><b>Informações de contato</b>: apenas o necessário (nome, telefone; e-mail se for usado). Cada campo a mais reduz o volume.</li>
<li><b>Política de privacidade</b>: link obrigatório para a política do anunciante (não da agência), que explique o uso dos dados.</li>
<li><b>Tela de conclusão</b>: próximo passo claro (botão para WhatsApp, ligar, site) e expectativa de contato.</li>
</ol>

<h3>Velocidade de contato</h3>
<p>A probabilidade de conseguir falar com um lead cai rapidamente com o passar dos minutos. A experiência de mercado mostra que contato nos primeiros 5–15 minutos converte muito melhor do que no dia seguinte. Um formulário perfeito com atendimento lento continuará gerando \"leads ruins\". O SLA (prazo máximo de primeiro contato) deve ser combinado com o cliente e medido.</p>

<h3>Levando o lead ao CRM</h3>
<ul>
<li><b>Download manual (CSV)</b>: só para emergência. Lento e arriscado (planilhas com dados pessoais circulando).</li>
<li><b>Integrações nativas de CRM</b> no Gerenciador de Anúncios/Business Suite (ex.: HubSpot, RD Station e outros).</li>
<li><b>Webhooks + Graph API</b>: a Meta avisa em tempo real (webhook <code>leadgen</code>) e você busca os dados do lead pelo <code>leadgen_id</code>. É o que n8n, Make e Zapier fazem por trás.</li>
</ul>

<h3>Otimizando por qualidade: leads de conversão</h3>
<p>Quando o CRM envia de volta à Meta (via API de Conversões para CRM) as etapas pelas quais cada lead passou, usando o <code>lead_id</code> do formulário, a Meta aprende quais pessoas viram clientes. Com volume suficiente de eventos de etapa, você pode usar a meta de desempenho <b>maximizar o número de leads de conversão</b>, que otimiza para leads com maior chance de avançar, não apenas para preenchimentos.</p>

<h3>LGPD no formulário</h3>
<ul>
<li>Informe a finalidade (ex.: contato para agendamento) e link da política de privacidade do cliente.</li>
<li>Peça apenas dados necessários (minimização). Em saúde, evite perguntar sobre condições de saúde específicas no formulário.</li>
<li>Se o lead também for usado para marketing futuro, use a caixa de consentimento personalizada (opt-in).</li>
<li>Defina retenção: leads não convertidos não devem ficar para sempre em planilhas.</li>
</ul>`,
 funcionamento: `
<h3>O ciclo técnico de um lead</h3>
<p>1) Pessoa envia o formulário → a Meta cria um registro com <code>leadgen_id</code>. 2) A Meta dispara um webhook <code>leadgen</code> para o app inscrito na Página (com <code>leadgen_id</code>, <code>form_id</code>, <code>ad_id</code>). 3) Sua automação chama <code>GET /{leadgen_id}</code> na Graph API com token de Página para obter os campos. 4) O lead é criado no CRM com origem, campanha, conjunto e anúncio. 5) O CRM notifica o vendedor (WhatsApp/e-mail) e inicia o cronômetro do SLA. 6) Quando o lead muda de etapa, um evento é enviado à CAPI com o <code>lead_id</code>.</p>
<h3>Leads de teste</h3>
<p>A Meta oferece a <b>Ferramenta de Teste de Anúncios de Cadastro</b> (Lead Ads Testing Tool) para criar leads de teste e verificar se a integração recebe os dados. Use antes de publicar.</p>
<h3>Por que leads \"não atendem\"</h3>
<ul>
<li>Formulário de mais volume, sem contexto: envios por impulso.</li>
<li>Posicionamentos com cliques acidentais (verifique Audience Network).</li>
<li>Demora no contato: a pessoa esqueceu ou já fechou com outro.</li>
<li>Número exibido desconhecido: a pessoa não atende ligação de número que não reconhece. Mensagem de WhatsApp antes da ligação ajuda.</li>
<li>Otimização para o volume, sem retorno de qualidade.</li>
</ul>`,
 diagrama: {tipo:"fluxo", titulo:"Do formulário instantâneo à otimização por qualidade", nos:[["Anúncio","formulário de maior intenção"],["Webhook leadgen","leadgen_id"],["n8n / integração","busca dados + UTMs/IDs"],["CRM","SLA de contato · etapas"],["CAPI para CRM","lead_id + etapa"],["Meta","otimiza leads de conversão"]]},
 demo: {
  intro: "Criação de um formulário de maior intenção com perguntas qualificadoras e teste de integração.",
  ambiente: "Gerenciador de Anúncios · Formulário instantâneo (simulado)",
  passos: [
   {tela:"Formulário · Tipo", campos:[["Nome","FORM-AVALIACAO-IMPLANTE-V2"],["Tipo","Maior intenção (etapa de revisão)",true]], narracao:"Para combater leads acidentais, começamos com o tipo de maior intenção."},
   {tela:"Formulário · Introdução", campos:[["Título","Avaliação para implante com planejamento 3D"],["Descrição","Preencha e nossa equipe entra em contato pelo WhatsApp em até 30 minutos (seg–sáb, 8h–19h) para agendar.",true]], narracao:"A introdução deixa claro o que vai acontecer — reduz curiosos e aumenta a taxa de atendimento."},
   {tela:"Formulário · Perguntas", campos:[["Pergunta 1","O que você procura? (Implante / Prótese / Outro tratamento)",true],["Pergunta 2","Quando pretende iniciar? (Este mês / Em até 3 meses / Estou pesquisando)"],["Contato","Nome completo, Telefone"]], narracao:"Perguntas de múltipla escolha que ajudam o comercial a priorizar e alimentam o lead scoring no CRM (Módulo 6). Nenhuma pergunta sobre condição de saúde detalhada."},
   {tela:"Formulário · Privacidade e conclusão", campos:[["Política de privacidade","https://sorrisoserra.com.br/privacidade (da clínica)",true],["Consentimento personalizado","Aceito receber novidades por WhatsApp (opcional)"],["Tela final","Botão: Falar no WhatsApp agora"]], narracao:"Política do anunciante, consentimento opcional para marketing e um próximo passo imediato."},
   {tela:"Ferramenta de Teste de Anúncios de Cadastro", campos:[["Página","Clínica Sorriso Serra"],["Formulário","FORM-AVALIACAO-IMPLANTE-V2"],["Status do lead de teste","Entregue ao app n8n-leads ✓",true]], narracao:"Antes de publicar, crie um lead de teste e confirme que chegou ao CRM com todos os campos e com o ID do anúncio."}
  ],
  videos: [{t:"Documentação Lead Ads — webhooks e recuperação de leads", url:"https://developers.facebook.com/docs/marketing-api/guides/lead-ads", nota:"Documentação técnica oficial"},{t:"Central de Ajuda — formulários instantâneos e leads de conversão", url:"https://www.facebook.com/business/help", nota:"Pesquise \"formulários instantâneos\" e \"otimização para leads de conversão\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Menos leads, mais pacientes", html:`<p>Clínica fictícia: formulário de mais volume, CPL R$ 12, 300 leads/mês, 9% agendavam. Ao trocar para maior intenção com 2 perguntas e contexto: CPL R$ 19, 190 leads/mês, 24% agendavam. Agendamentos: 27 → 46. Custo por agendamento: R$ 133 → R$ 79.</p>`},
  {t:"Exemplo 2 — O SLA que mudou tudo", html:`<p>Imobiliária fictícia: tempo médio de primeiro contato 19 horas; taxa de contato 31%. Com n8n enviando o lead ao WhatsApp do corretor de plantão e mensagem automática imediata ao lead, o tempo caiu para 6 minutos e a taxa de contato subiu para 68% — sem mexer em anúncio.</p>`},
  {t:"Exemplo 3 — Mapeamento de campos para o CRM", html:`<table><tr><th>Campo do formulário/Meta</th><th>Propriedade no CRM</th></tr><tr><td>full_name</td><td>Nome</td></tr><tr><td>phone_number</td><td>Telefone (normalizado +55)</td></tr><tr><td>o_que_procura</td><td>Interesse</td></tr><tr><td>quando_iniciar</td><td>Urgência (usada no score)</td></tr><tr><td>ad_id / adset_id / campaign_id</td><td>IDs de origem</td></tr><tr><td>leadgen_id</td><td>ID do lead Meta (para CAPI)</td></tr><tr><td>created_time</td><td>Data de criação (início do SLA)</td></tr></table>`}
 ],
 guiada: {
  intro: "Crie e teste um formulário na sua Página de laboratório.",
  passos: [
   "No laboratório, crie um formulário instantâneo de maior intenção com introdução, 2 perguntas de múltipla escolha, nome e telefone.",
   "Adicione uma URL de política de privacidade (crie uma página simples na sua página de teste da aula 7).",
   "Configure a tela de conclusão com um botão para um link de WhatsApp (wa.me).",
   "Use a Ferramenta de Teste de Anúncios de Cadastro para criar um lead de teste e baixe-o pela Central de Leads/Business Suite.",
   "Desenhe (diagrama ou lista) o fluxo de integração desse formulário com um CRM via n8n — você vai implementá-lo no Módulo 5.",
   "Escreva o SLA de atendimento e a mensagem automática de WhatsApp enviada ao lead."
  ],
  check: [
   "Formulário de maior intenção criado com perguntas qualificadoras",
   "Política de privacidade vinculada",
   "Tela de conclusão com próximo passo",
   "Lead de teste criado e visualizado",
   "Fluxo de integração com CRM desenhado",
   "SLA e mensagem automática escritos"
  ]
 },
 independente: {
  cenario: "Uma concessionária fictícia de motos gera 500 leads/mês por formulário instantâneo (CPL R$ 8). O gerente diz que \"95% é lixo\". Os leads são baixados em CSV 2 vezes por semana e distribuídos em planilha. O formulário pede nome, telefone, e-mail e CPF, sem perguntas. Não há envio de qualidade para a Meta.",
  tarefa: "Faça o diagnóstico e o plano de correção em fases (formulário, atendimento, integração, otimização). Inclua o novo formulário (introdução, perguntas, campos), o fluxo de integração em tempo real, o SLA, as métricas que provarão a melhora e os ajustes de LGPD.",
  criterios: [
   "Identifica causas múltiplas (formulário de volume, atendimento lento, CSV, falta de retorno de qualidade)",
   "Remove CPF (minimização) e justifica pela LGPD",
   "Propõe formulário de maior intenção com perguntas qualificadoras (ex.: modelo, prazo, forma de pagamento)",
   "Propõe integração em tempo real e SLA mensurável",
   "Propõe envio de etapas do CRM via CAPI e, com volume, leads de conversão",
   "Define métricas: taxa de contato, custo por visita à loja, custo por venda"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para redigir o formulário e a mensagem automática — e audite como gestor.",
  prompt: "Escreva um formulário instantâneo da Meta para uma concessionária de motos: título e texto de introdução, 3 perguntas de múltipla escolha para qualificar (sem dados sensíveis), campos de contato mínimos e texto da tela final. Depois escreva a mensagem automática de WhatsApp enviada ao lead em até 1 minuto, com opção de falar com um vendedor humano e de parar de receber mensagens.",
  validar: [
   "As perguntas ajudam de fato o vendedor a priorizar? Alguma é desnecessária?",
   "Algum campo pede dado excessivo (CPF, renda detalhada, data de nascimento sem necessidade)?",
   "A mensagem de WhatsApp é transparente sobre quem está falando e oferece saída (opt-out) e humano?",
   "O texto promete algo que a concessionária não garante (\"aprovação garantida\")?"
  ],
  armadilha: "IAs tendem a pedir muitos dados \"para qualificar melhor\" e a prometer condições (crédito aprovado, menor preço) que geram problemas de política e de expectativa."
 },
 agencia: {
  intro: "Avalie o processo de leads de 1 cliente (com autorização).",
  tarefas: [
   "Mapeie como o lead sai da Meta e chega ao vendedor (ferramentas, tempo, responsáveis).",
   "Meça (ou estime) o tempo médio de primeiro contato e a taxa de contato.",
   "Analise o formulário atual: tipo, perguntas, campos, política, tela final."
  ],
  entregavel: "mapa do processo atual × proposto, com ganho esperado e esforço de implementação."
 },
 erros: [
  ["Baixar leads em CSV periodicamente", "Atraso mata a conversão e espalha dados pessoais. Integre em tempo real."],
  ["Pedir dados desnecessários (CPF, endereço)", "Reduz volume e viola a minimização da LGPD. Peça só o necessário."],
  ["Formulário sem contexto", "Gera envios por impulso. Explique o que acontece após o envio."],
  ["Julgar a campanha só pelo CPL", "Leads baratos podem ser caros por venda. Meça taxa de contato e custo por etapa."],
  ["Política de privacidade da agência ou genérica", "O link deve ser a política do anunciante, coerente com o uso dos dados."],
  ["Não testar a integração antes de publicar", "Leads se perdem. Use a ferramenta de teste e confira o CRM."]
 ],
 glossario: [
  ["Formulário instantâneo","Formulário de cadastro aberto dentro do Facebook/Instagram, com dados pré-preenchidos."],
  ["Maior intenção","Tipo de formulário com etapa de revisão antes do envio."],
  ["leadgen_id","Identificador do lead gerado pelo formulário instantâneo."],
  ["Webhook leadgen","Notificação em tempo real enviada pela Meta quando um lead é criado."],
  ["SLA de contato","Prazo máximo combinado para o primeiro contato com o lead."],
  ["Leads de conversão","Meta de desempenho que otimiza para leads com maior probabilidade de avançar no funil, a partir de dados do CRM."],
  ["Taxa de contato","Percentual de leads com quem a equipe conseguiu falar."],
  ["Lead Ads Testing Tool","Ferramenta da Meta para gerar leads de teste e validar integrações."]
 ],
 materiais: [META_DOCS.leadads, META_DOCS.ajuda, META_DOCS.capi, ["LGPD — Lei 13.709/2018","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm","Legislação"]],
 quiz: [
  {n:1, q:"Qual a principal diferença do formulário de maior intenção?", o:["É mais barato","Adiciona uma etapa de revisão antes do envio, reduzindo envios acidentais","Não pede telefone","Só funciona no WhatsApp"], c:1, e:"A etapa extra filtra envios por impulso."},
  {n:2, q:"Os leads de uma clínica \"não atendem\". O primeiro contato acontece no dia seguinte. Qual ação tende a ter maior impacto imediato?", o:["Trocar todos os criativos","Integrar em tempo real e reduzir o tempo de primeiro contato para minutos","Aumentar a verba","Mudar para Reconhecimento"], c:1, e:"A velocidade de contato é decisiva; leads esfriam rapidamente."},
  {n:1, q:"Como uma automação obtém os dados de um lead em tempo real?", o:["Lendo o e-mail da Meta","Recebendo o webhook leadgen e consultando o leadgen_id na Graph API","Raspando a Central de Leads","Pelo Pixel"], c:1, e:"O webhook avisa; a API fornece os campos."},
  {n:2, q:"Qual pergunta é mais adequada para qualificar leads de implante?", o:["Qual seu CPF?","Quando pretende iniciar o tratamento? (opções)","Descreva seu histórico de doenças","Qual sua renda exata?"], c:1, e:"Pergunta de múltipla escolha, útil para priorizar e sem dado sensível."},
  {n:1, q:"O que é necessário para otimizar por leads de conversão?", o:["Somente o Pixel","Enviar etapas do CRM à Meta (CAPI para CRM, com lead_id) com volume suficiente","Um formulário com mais campos","Orçamento vitalício"], c:1, e:"A Meta precisa saber quais leads avançaram no funil."},
  {n:3, q:"Formulário de volume: CPL R$ 12, 9% agendam. Maior intenção: CPL R$ 19, 24% agendam. Qual é melhor?", o:["Volume, pelo CPL","Maior intenção: custo por agendamento ~R$ 79 contra ~R$ 133","Iguais","Impossível dizer"], c:1, e:"12/0,09 ≈ R$ 133; 19/0,24 ≈ R$ 79."},
  {n:1, q:"Qual política de privacidade deve ser vinculada ao formulário?", o:["A da Meta","A da agência","A do anunciante (cliente), explicando o uso dos dados","Nenhuma"], c:2, e:"O controlador dos dados é o anunciante."}
 ]
};
