// Módulo 4 — Fundamentos Técnicos · Aulas 7 a 10
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 7 ============================ */
PA.lessons["m4-l7"] = {
 porque: "credenciais são as chaves das contas dos clientes. Um token vazado pode gastar a verba de anúncios, expor leads e gerar incidente de LGPD. Entender API keys, Bearer tokens e OAuth 2.0 — e guardá-los corretamente — é responsabilidade profissional básica.",
 objetivos: [
  "Diferenciar autenticação (quem é você) de autorização (o que pode fazer).",
  "Usar API keys, Basic Auth e Bearer tokens corretamente nos cabeçalhos.",
  "Explicar o fluxo OAuth 2.0 (authorization code), access token, refresh token e escopos.",
  "Aplicar o menor privilégio, armazenar e rotacionar credenciais com segurança."
 ],
 fundamentos: `
<h3>Autenticação x autorização</h3>
<p><b>Autenticação</b>: provar quem é (senha, token). <b>Autorização</b>: o que essa identidade pode fazer (escopos, permissões). Um token pode ser válido (autenticado) e ainda assim receber 403 por falta de escopo (não autorizado).</p>

<h3>Tipos de credencial</h3>
<table><tr><th>Tipo</th><th>Como vai na requisição</th><th>Uso comum</th><th>Risco</th></tr>
<tr><td><b>API key</b></td><td><code>X-API-Key: abc123</code> ou <code>?api_key=</code></td><td>Serviços simples, ferramentas de e-mail</td><td>Geralmente acesso amplo; não expira</td></tr>
<tr><td><b>Basic Auth</b></td><td><code>Authorization: Basic base64(usuario:senha)</code></td><td>Sistemas legados, webhooks simples</td><td>Base64 não é criptografia</td></tr>
<tr><td><b>Bearer token</b></td><td><code>Authorization: Bearer eyJ...</code></td><td>A maioria das APIs modernas</td><td>Quem tem o token, tem o acesso</td></tr>
<tr><td><b>OAuth 2.0</b></td><td>Gera access token (Bearer) após consentimento do usuário</td><td>Google, Meta, HubSpot, apps de terceiros</td><td>Escopos excessivos; refresh token vazado</td></tr>
<tr><td><b>Token de usuário do sistema</b> (Meta)</td><td>Bearer, gerado no portfólio empresarial</td><td>CAPI, Lead Ads, Marketing API em automações</td><td>Permissões demais no portfólio</td></tr></table>

<h3>OAuth 2.0 — fluxo de código de autorização</h3>
<ol>
<li>Seu app (ex.: n8n) redireciona o usuário para a tela de login/consentimento do provedor (Google), informando <code>client_id</code>, <code>redirect_uri</code> e <b>escopos</b> pedidos.</li>
<li>O usuário faz login e consente (\"Permitir acesso aos seus contatos do Google Ads\").</li>
<li>O provedor redireciona de volta ao <code>redirect_uri</code> com um <b>código</b> temporário.</li>
<li>O app troca o código (+ <code>client_secret</code>) por um <b>access token</b> (vida curta, ex.: 1 h) e um <b>refresh token</b> (vida longa).</li>
<li>O app usa o access token nas chamadas. Quando expira, usa o refresh token para obter outro, sem pedir login de novo.</li>
</ol>
<p>Ferramentas como o n8n fazem isso pela tela de credenciais (\"Connect my account\"), mas você precisa entender para diagnosticar: <b>redirect_uri incompatível</b>, <b>escopo faltando</b>, <b>refresh token revogado</b> (usuário trocou senha, removeu acesso, app em modo de teste) são erros comuns.</p>

<h3>Escopos e menor privilégio</h3>
<p>Peça só o necessário: para ler planilhas, não peça escopo de excluir arquivos do Drive. Para enviar eventos à CAPI, o usuário do sistema não precisa de acesso de administrador ao portfólio. Revise escopos ao criar credenciais e periodicamente.</p>

<h3>Onde guardar credenciais</h3>
<table><tr><th>Nunca</th><th>Sempre</th></tr>
<tr><td>No código do site (JavaScript público)</td><td>No cofre de credenciais da ferramenta (credenciais do n8n/Make)</td></tr>
<tr><td>Em planilhas, e-mails, WhatsApp, documentos</td><td>Em variáveis de ambiente do servidor (.env fora do Git)</td></tr>
<tr><td>Em repositórios Git (mesmo privados)</td><td>Em gerenciador de senhas da agência (1Password, Bitwarden)</td></tr>
<tr><td>Em ferramentas de IA</td><td>Com dono, data de criação e data de revisão registrados</td></tr></table>

<h3>Rotação e revogação</h3>
<p>Rotacionar = gerar nova credencial e desativar a antiga. Faça periodicamente e <b>imediatamente</b> se houver suspeita de vazamento, saída de colaborador ou fim de contrato com cliente. Mantenha um inventário: credencial, sistema, escopo, dono, onde é usada, validade.</p>`,
 funcionamento: `
<h3>O que é um JWT</h3>
<p>Muitos tokens Bearer são JWTs (JSON Web Tokens): três partes em base64url separadas por ponto (<code>cabeçalho.dados.assinatura</code>). Os dados (claims) incluem emissor, expiração (<code>exp</code>) e escopos. A assinatura impede alteração, mas <b>o conteúdo não é secreto</b> — qualquer um decodifica. Nunca coloque dados sensíveis num JWT e trate o token inteiro como senha.</p>
<h3>Por que o access token expira</h3>
<p>Vida curta limita o dano de um vazamento. O refresh token, mais poderoso, fica guardado só no servidor. Se uma automação \"para de funcionar de madrugada\", verifique se o refresh falhou (token revogado, senha trocada, app do Google em modo de teste — que expira tokens em poucos dias).</p>
<h3>Erros típicos</h3>
<ul><li><b>401</b>: token ausente, expirado ou inválido → renovar/reconectar.</li><li><b>403</b>: escopo/permissão insuficiente → ajustar permissões, não repetir.</li><li><b>redirect_uri_mismatch</b>: a URL de retorno cadastrada no provedor difere da usada pelo app.</li><li><b>invalid_grant</b>: código ou refresh token inválido/revogado → reconectar a conta.</li></ul>`,
 labsFund: [{n:"js", h:220, code:`// Decodificando um JWT de EXEMPLO (fictício) — veja que o conteúdo não é secreto
const jwt = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZ2VuY2lhLW44biIsInNjb3BlIjoiY29udGFjdHMucmVhZCBjb250YWN0cy53cml0ZSIsImV4cCI6MTgwMDU0MzYwMH0.assinatura-ficticia";
const [h, p] = jwt.split(".");
const decode = s => JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/")));
const dados = decode(p);
console.log("Cabeçalho:", decode(h));
console.log("Dados:", dados);
console.log("Expira em:", new Date(dados.exp * 1000).toLocaleString("pt-BR"));`}],
 diagrama: {tipo:"fluxo", titulo:"OAuth 2.0 — código de autorização", nos:[["App (n8n)","redireciona com client_id e escopos"],["Provedor","login + consentimento"],["Retorno","redirect_uri?code=..."],["Troca","code + secret → tokens"],["Access token","chamadas (vida curta)"],["Refresh token","renova sem novo login"]]},
 demo: {
  intro: "Criação de credenciais no n8n: OAuth com Google e token de usuário do sistema da Meta.",
  ambiente: "n8n · Credenciais + Google Cloud + Meta (simulado)",
  passos: [
   {tela:"Google Cloud · Tela de consentimento OAuth", campos:[["Tipo","Interno (Workspace) ou Externo"],["Status de publicação","Em produção (em teste, tokens expiram em poucos dias)",true],["Escopos","Somente leitura de planilhas (spreadsheets.readonly)"]], narracao:"Escopo mínimo e app publicado para não perder o acesso semanalmente."},
   {tela:"Google Cloud · ID do cliente OAuth", campos:[["URIs de redirecionamento autorizados","https://n8n.agencia.com.br/rest/oauth2-credential/callback",true],["Client ID / Secret","Copiados para o n8n (não para documentos)"]], narracao:"A URI de retorno precisa ser exatamente a que o n8n mostra."},
   {tela:"n8n · Nova credencial Google Sheets OAuth2", campos:[["Client ID","••••"],["Client Secret","••••"],["Conectar","Login com a conta do cliente → Permitir",true],["Status","Conta conectada"]], narracao:"O n8n guarda os tokens criptografados e faz o refresh automaticamente."},
   {tela:"Meta · Usuário do sistema · Gerar token", campos:[["Usuário do sistema","n8n-capi (funcionário)"],["Ativos","Conjunto de dados Sorriso Serra (gerenciar)"],["Permissões","ads_management? Não necessário; apenas as exigidas pela CAPI",true],["Validade","Conforme opção escolhida; registrar no inventário"]], narracao:"Token com acesso apenas ao ativo necessário."},
   {tela:"Inventário de credenciais (planilha da agência, sem os valores)", campos:[["Credencial","Google Sheets — Cliente Sorriso"],["Escopo","spreadsheets.readonly"],["Dono","gestor@agencia"],["Revisão","trimestral"]], narracao:"O inventário registra metadados, nunca os segredos."}
  ],
  videos: [{t:"Google — Usar OAuth 2.0 para acessar APIs do Google", url:"https://developers.google.com/identity/protocols/oauth2", nota:"Documentação técnica oficial"},{t:"n8n — Credenciais", url:"https://docs.n8n.io/credentials/", nota:"Documentação oficial"},{t:"OAuth.net — visão geral do OAuth 2.0", url:"https://oauth.net/2/", nota:"Referência"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Token no GitHub", html:`<p>Um script com token de acesso da Meta foi enviado a um repositório público. Em horas, robôs que vasculham repositórios encontraram o token. Ação: revogar imediatamente, gerar novo, revisar atividade da conta e mover segredos para variáveis de ambiente. Lição: segredos nunca entram no código.</p>`},
  {t:"Exemplo 2 — A automação que parava toda semana", html:`<p>A integração com Google Planilhas parava a cada ~7 dias com <code>invalid_grant</code>. O app OAuth estava em modo de teste no Google Cloud, que expira os refresh tokens. Publicar o app resolveu.</p>`},
  {t:"Exemplo 3 — 403 com token válido", html:`<p>Ao tentar enviar eventos à CAPI, a resposta era 403 \"permissão insuficiente\". O usuário do sistema não estava atribuído ao conjunto de dados. Atribuído o ativo, funcionou — sem gerar token com permissões amplas.</p>`}
 ],
 guiada: {
  intro: "Pratique com credenciais de teste. Nunca use tokens reais de clientes no console ou em IA.",
  labs: [{n:"http", method:"GET", url:"https://jsonplaceholder.typicode.com/users/1", headers:'{"Accept":"application/json","Authorization":"Bearer TOKEN_FICTICIO"}'}],
  passos: [
   "Rode o decodificador de JWT da aba Fundamentos e altere o exp para ver a data mudar (com um JWT fictício).",
   "No cliente HTTP acima, observe como o cabeçalho Authorization é enviado (a API de teste ignora o token).",
   "Crie um projeto no Google Cloud (conta pessoal), configure a tela de consentimento e um ID do cliente OAuth de teste.",
   "Conecte uma credencial Google Sheets no n8n (Cloud trial ou local) usando seu próprio Google.",
   "Monte a planilha de inventário de credenciais (sem valores): sistema, tipo, escopo, dono, onde é usada, revisão.",
   "Escreva o procedimento de resposta a vazamento de token (passo a passo)."
  ],
  check: [
   "JWT de exemplo decodificado",
   "Cabeçalho Authorization observado",
   "Projeto OAuth de teste criado no Google Cloud",
   "Credencial conectada no n8n",
   "Inventário de credenciais montado",
   "Procedimento de resposta a vazamento escrito"
  ]
 },
 independente: {
  cenario: "A agência fictícia onde você trabalha tem: tokens da Meta colados em uma planilha compartilhada \"Senhas clientes\"; um token de usuário com acesso total a todos os portfólios, gerado pelo sócio e usado em 9 automações; credenciais do Google conectadas com a conta pessoal de um estagiário que saiu; chaves de API de e-mail marketing no código de um site; ninguém sabe quais automações quebram se um token for revogado.",
  tarefa: "Escreva o plano de saneamento de credenciais: inventário, classificação de risco, sequência segura de substituição (sem derrubar automações), tipo de credencial correto para cada caso (usuário do sistema, OAuth com conta corporativa, variáveis de ambiente), escopos mínimos, política de armazenamento, rotação e desligamento de colaboradores, e o que comunicar aos clientes (LGPD).",
  criterios: [
   "Inventário e priorização por risco (token total, planilha, código público)",
   "Sequência de substituição: criar nova credencial → trocar nas automações → testar → revogar antiga",
   "Credencial adequada para cada caso com menor privilégio",
   "Política de armazenamento e rotação, incluindo saída de colaboradores",
   "Avalia necessidade de comunicar incidente/riscos aos clientes"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para revisar sua política de credenciais — sem compartilhar nenhum segredo.",
  prompt: "Revise esta política de gestão de credenciais de uma agência de marketing (cole sua política, sem nenhum token ou senha). Aponte lacunas em: armazenamento, menor privilégio, rotação, offboarding de colaboradores, inventário, resposta a vazamentos e LGPD. Sugira melhorias práticas para uma agência pequena.",
  validar: [
   "As sugestões são viáveis para o tamanho da agência?",
   "A IA recomendou alguma prática insegura (ex.: compartilhar senha \"criptografada\" por e-mail)?",
   "Confirme recomendações de ferramentas específicas na documentação delas."
  ],
  armadilha: "Nunca cole tokens, senhas ou chaves para \"a IA verificar se estão certos\". Trate como vazamento se acontecer."
 },
 agencia: {
  intro: "Faça um levantamento de credenciais (somente metadados, com autorização).",
  tarefas: [
   "Liste as integrações e as credenciais que usam (sem copiar valores).",
   "Identifique credenciais pessoais, de escopo amplo ou guardadas em local inseguro.",
   "Proponha a correção priorizada."
  ],
  entregavel: "inventário de credenciais com riscos e plano de correção."
 },
 erros: [
  ["Token no código do site ou no Git", "Exposição pública. Use variáveis de ambiente/credenciais do servidor."],
  ["Credenciais conectadas em conta pessoal", "Param quando a pessoa sai. Use contas corporativas/usuários do sistema."],
  ["Escopos amplos \"para não dar problema\"", "Aumenta o dano de vazamentos. Menor privilégio."],
  ["App OAuth do Google em modo de teste", "Tokens expiram em dias. Publique o app."],
  ["Revogar antes de substituir", "Derruba automações. Crie a nova, troque, teste e só então revogue."]
 ],
 glossario: [
  ["Autenticação","Verificação de identidade."],
  ["Autorização","Definição do que uma identidade pode fazer."],
  ["API key","Chave estática que identifica o cliente da API."],
  ["Bearer token","Token enviado no cabeçalho Authorization: quem o porta tem acesso."],
  ["OAuth 2.0","Protocolo de autorização delegada com consentimento do usuário."],
  ["Access token / refresh token","Token de acesso de vida curta / token para renovar o acesso."],
  ["Escopo","Permissão específica concedida a um token."],
  ["redirect_uri","Endereço para onde o provedor devolve o usuário no OAuth."],
  ["JWT","Token em formato JSON assinado; o conteúdo é legível."],
  ["Rotação de credenciais","Substituição periódica de segredos."]
 ],
 materiais: [M4_DOCS.oauth, M4_DOCS.googleoauth, ["n8n — Credenciais","https://docs.n8n.io/credentials/","Documentação oficial"], M4_DOCS.owasp],
 quiz: [
  {n:1, q:"Qual a diferença entre 401 e 403?", o:["Nenhuma","401: não autenticado; 403: autenticado mas sem permissão","401 é do servidor","403 é sucesso"], c:1, e:"Autenticação × autorização."},
  {n:1, q:"No OAuth 2.0, para que serve o refresh token?", o:["Fazer login do usuário","Obter novos access tokens sem pedir login de novo","Criptografar dados","Definir escopos"], c:1, e:"Access tokens expiram; o refresh renova."},
  {n:2, q:"Onde guardar o token da CAPI usado por uma automação?", o:["No JavaScript do site","Nas credenciais do n8n ou em variáveis de ambiente do servidor","Numa planilha compartilhada","No README do Git"], c:1, e:"Segredos ficam no servidor/cofre."},
  {n:2, q:"Uma integração Google para a cada 7 dias com invalid_grant. Causa provável?", o:["Rate limit","App OAuth em modo de teste ou refresh token revogado","CORS","Erro de JSON"], c:1, e:"Publique o app e verifique revogações."},
  {n:3, q:"Um token com acesso total vazou e é usado em 9 automações. Sequência correta?", o:["Revogar já e depois ver o que quebrou","Revogar imediatamente (risco ativo), criar credenciais novas com menor privilégio e reconfigurar as automações, revisando atividade suspeita","Esperar o fim do mês","Trocar só a senha do e-mail"], c:1, e:"Em vazamento confirmado, a revogação imediata vem antes da conveniência."},
  {n:1, q:"O conteúdo de um JWT é:", o:["Criptografado e secreto","Legível por qualquer um (só a assinatura protege contra alteração)","Apagado após o uso","Uma senha"], c:1, e:"Não coloque dados sensíveis em JWT."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m4-l8"] = {
 porque: "webhooks são o que torna automações instantâneas: o lead chega ao CRM e ao WhatsApp do vendedor em segundos. Mas webhooks chegam duplicados, fora de ordem, falsificados ou quando seu sistema está fora do ar. Tratar isso é o que separa uma automação amadora de uma confiável.",
 objetivos: [
  "Explicar webhook (push) x polling (pull) e quando usar cada um.",
  "Receber webhooks respondendo rápido (200/202) e processando de forma assíncrona.",
  "Validar autenticidade (token de verificação, assinatura HMAC) e proteger o endpoint.",
  "Tratar duplicidade e ordem com idempotência, e planejar reprocessamento."
 ],
 fundamentos: `
<h3>Polling x webhook</h3>
<table><tr><th></th><th>Polling (pull)</th><th>Webhook (push)</th></tr>
<tr><td>Como</td><td>Você pergunta de tempos em tempos: \"tem lead novo?\"</td><td>O sistema avisa você quando acontece</td></tr>
<tr><td>Latência</td><td>Minutos (intervalo)</td><td>Segundos</td></tr>
<tr><td>Custo/limites</td><td>Muitas requisições vazias</td><td>Só quando há evento</td></tr>
<tr><td>Robustez</td><td>Você controla; não perde se cair</td><td>Se seu endpoint cair, depende do reenvio do provedor</td></tr></table>
<p>Na prática, combine: webhook para tempo real + polling de reconciliação (ex.: a cada hora, buscar leads da última hora e conferir se todos foram processados).</p>

<h3>Anatomia</h3>
<pre>POST https://n8n.agencia.com.br/webhook/leads-sorriso      ← URL única e difícil de adivinhar
Content-Type: application/json
X-Hub-Signature-256: sha256=8f2a...                         ← assinatura (Meta)
{"object":"page","entry":[{"changes":[{"field":"leadgen","value":{"leadgen_id":"444..."}}]}]}</pre>

<h3>Regras de ouro do receptor</h3>
<ol>
<li><b>Responda rápido</b> (200/202 em poucos segundos). Muitos provedores consideram falha se demorar e reenviam.</li>
<li><b>Valide a autenticidade</b> antes de confiar no conteúdo.</li>
<li><b>Seja idempotente</b>: o mesmo evento pode chegar mais de uma vez. Use o ID do evento (leadgen_id, message id) como chave de deduplicação.</li>
<li><b>Não confie na ordem</b>: \"atualizado\" pode chegar antes de \"criado\". Use timestamps e estados.</li>
<li><b>Registre</b> (log) cada recebimento com ID e status de processamento, sem gravar dados pessoais desnecessários.</li>
<li><b>Tenha reprocessamento</b>: falhas vão para uma fila/planilha de pendências.</li>
</ol>

<h3>Validação de autenticidade</h3>
<ul>
<li><b>Token de verificação</b> (handshake): ao cadastrar o webhook, o provedor chama sua URL com um desafio que você deve devolver (a Meta usa <code>hub.mode</code>, <code>hub.verify_token</code>, <code>hub.challenge</code>).</li>
<li><b>Assinatura HMAC</b>: o provedor calcula <code>HMAC-SHA256(corpo, segredo_do_app)</code> e envia no cabeçalho. Você recalcula com o mesmo segredo e compara. Se não bate, descarte (pode ser falsificado).</li>
<li><b>Segredo na URL/cabeçalho</b> (ferramentas simples): token na query ou cabeçalho combinado; melhor que nada, pior que HMAC.</li>
<li>HTTPS sempre; opcionalmente lista de IPs permitidos.</li>
</ul>

<h3>Webhooks que você vai usar</h3>
<ul>
<li><b>Meta Lead Ads</b> (leadgen) — via app inscrito na Página; depois busca-se o lead pela Graph API.</li>
<li><b>WhatsApp Cloud API</b> — mensagens recebidas e status de entrega (Módulo 6).</li>
<li><b>Formulários</b> (Elementor, Typeform, Tally, RD) — enviam o lead completo.</li>
<li><b>CRMs</b> (HubSpot, Pipedrive, Kommo) — mudança de etapa, novo negócio.</li>
<li><b>Pagamentos</b> (Stripe, Mercado Pago, Hotmart) — compra aprovada, reembolso.</li>
</ul>`,
 funcionamento: `
<h3>Fluxo robusto de recebimento</h3>
<ol><li>Recebe → valida assinatura → responde 200 imediatamente.</li><li>Verifica se o ID do evento já foi processado (planilha/banco/data store). Se sim, encerra.</li><li>Registra o ID como \"em processamento\".</li><li>Processa (busca detalhes, normaliza, envia ao CRM).</li><li>Marca como \"concluído\" ou \"falhou\" (com motivo) → falhas entram na fila de reprocessamento e geram alerta.</li></ol>
<h3>HMAC na prática</h3>
<pre>assinatura_esperada = "sha256=" + HMAC_SHA256(segredo_do_app, corpo_bruto_exato)
válido = comparar_em_tempo_constante(assinatura_esperada, cabeçalho_recebido)</pre>
<p>Detalhe crítico: o HMAC deve ser calculado sobre o <b>corpo bruto exato</b> recebido. Se a ferramenta já converteu o JSON e você \"reconstrói\" o texto, espaços e ordem mudam e a assinatura não bate. No n8n, ative a opção de receber o corpo bruto (raw body) no Webhook quando for validar assinaturas.</p>
<h3>Reenvio pelo provedor</h3>
<p>Provedores reenviam webhooks que falharam (não-2xx ou timeout) por um período com intervalos crescentes — e alguns desativam a inscrição após muitas falhas. Monitorar o endpoint é parte do trabalho.</p>`,
 labsFund: [{n:"js", h:330, code:`// Validação de assinatura HMAC-SHA256 (como a Meta faz) + deduplicação — tudo com dados FICTÍCIOS
const segredoDoApp = "segredo_ficticio_123";
const corpoBruto = '{"object":"page","entry":[{"changes":[{"field":"leadgen","value":{"leadgen_id":"444555666777888"}}]}]}';

async function hmacHex(segredo, texto) {
  const enc = new TextEncoder();
  const chave = await crypto.subtle.importKey("raw", enc.encode(segredo), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", chave, enc.encode(texto));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

// O provedor enviaria este cabeçalho:
const cabecalho = "sha256=" + await hmacHex(segredoDoApp, corpoBruto);
console.log("X-Hub-Signature-256:", cabecalho);

// No receptor:
const valido = ("sha256=" + await hmacHex(segredoDoApp, corpoBruto)) === cabecalho;
const adulterado = ("sha256=" + await hmacHex(segredoDoApp, corpoBruto.replace("444", "999"))) === cabecalho;
console.log("Assinatura válida?", valido, "· Corpo adulterado passa?", adulterado);

// Deduplicação por ID do evento
const processados = new Set();
for (const id of ["444555666777888", "444555666777888", "111222333444555"]) {
  if (processados.has(id)) { console.log(id, "→ duplicado, ignorado"); continue; }
  processados.add(id); console.log(id, "→ processado");
}`}],
 diagrama: {tipo:"fluxo", titulo:"Receptor de webhook robusto", nos:[["Recebe POST","HTTPS"],["Valida","assinatura HMAC/token"],["Responde 200","imediatamente"],["Deduplica","ID do evento já visto?"],["Processa","busca, normaliza, envia"],["Registra","sucesso / fila de falhas + alerta"]]},
 demo: {
  intro: "Configuração do webhook de Lead Ads com n8n (visão de alto nível; a construção completa é no Módulo 5).",
  ambiente: "Meta for Developers + n8n (simulado)",
  passos: [
   {tela:"n8n · Webhook node", campos:[["Método","GET (verificação) e POST (eventos)"],["Caminho","leads-sorriso-7f3k2 (difícil de adivinhar)",true],["Resposta","Imediata (200)"],["Corpo bruto","Ativado para validar assinatura"]], narracao:"URL de produção, não a de teste, e corpo bruto disponível."},
   {tela:"Meta for Developers · Webhooks · Page", campos:[["URL de retorno","https://n8n.agencia.com.br/webhook/leads-sorriso-7f3k2"],["Token de verificação","valor combinado com o n8n"],["Campo inscrito","leadgen",true]], narracao:"A Meta faz a verificação (hub.challenge) e passa a enviar eventos leadgen."},
   {tela:"n8n · Execução recebida", campos:[["Assinatura","Válida ✓"],["leadgen_id","444555666777888"],["Já processado?","Não → seguir",true]], narracao:"Validação e deduplicação antes de buscar os dados do lead."},
   {tela:"Lead Ads Testing Tool", campos:[["Lead de teste","Criado"],["n8n","Recebido em 2 s · CRM atualizado"],["Reenvio do mesmo evento","Ignorado (duplicado) ✓"]], narracao:"Teste de ponta a ponta incluindo o cenário de duplicidade."}
  ],
  videos: [{t:"Meta — Webhooks (Getting Started)", url:"https://developers.facebook.com/docs/graph-api/webhooks/getting-started", nota:"Documentação técnica oficial"},{t:"n8n — Webhook node", url:"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Lead duplicado no WhatsApp do vendedor", html:`<p>O fluxo demorava 25 s para responder porque fazia tudo antes do 200. O provedor considerava timeout e reenviava; cada lead gerava 2–3 mensagens ao vendedor. Responder imediatamente e deduplicar pelo leadgen_id resolveu.</p>`},
  {t:"Exemplo 2 — Webhook falsificado", html:`<p>A URL do webhook de um formulário vazou num print. Alguém passou a enviar \"leads\" falsos com links de phishing para os vendedores. Correção: nova URL com segredo, validação de token/assinatura e limite de taxa.</p>`},
  {t:"Exemplo 3 — Fora de ordem", html:`<p>O CRM enviou \"negócio ganho\" e \"negócio criado\" quase ao mesmo tempo; o segundo chegou depois e sobrescreveu a etapa para \"novo\". Correção: comparar o timestamp do evento e não regredir etapas.</p>`}
 ],
 guiada: {
  intro: "Pratique com o simulador (aba Fundamentos) e com um receptor de testes.",
  passos: [
   "Rode a validação HMAC da aba Fundamentos, altere o segredo e veja a assinatura deixar de bater.",
   "Crie uma URL de teste em https://webhook.site (gratuito) e envie um POST para ela pelo cliente HTTP da aula 5 ou curl; observe cabeçalhos e corpo recebidos.",
   "No n8n (Cloud trial ou local), crie um Webhook node e envie um POST de teste; observe a diferença entre URL de teste e de produção.",
   "Desenhe o fluxo do receptor robusto com deduplicação e fila de falhas.",
   "Escreva a lista de verificação para ativar um webhook em produção (segurança, testes, monitoramento)."
  ],
  check: [
   "HMAC testado com segredo certo e errado",
   "POST enviado e inspecionado no webhook.site",
   "Webhook node do n8n testado",
   "Fluxo do receptor robusto desenhado",
   "Checklist de produção escrito"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia recebe pagamentos de matrícula por uma plataforma que envia webhooks: payment.created, payment.approved, payment.refunded (cada um com event_id, payment_id, status, valor, created_at e assinatura HMAC no cabeçalho X-Signature). A escola quer: matricular no sistema acadêmico e avisar a secretaria só quando aprovado; cancelar a matrícula no reembolso; enviar a compra à API de Conversões da Meta e ao Google Ads como conversão offline. Já aconteceram: aprovações duplicadas, um reembolso processado antes da aprovação e um período de 2 h com o n8n fora do ar.",
  tarefa: "Projete o receptor: validação, resposta, deduplicação (qual chave?), tratamento de ordem (máquina de estados do pagamento), ações por evento, envio às plataformas sem duplicar conversões, reprocessamento das 2 h perdidas (polling de reconciliação) e monitoramento/alertas.",
  criterios: [
   "Valida HMAC sobre o corpo bruto e responde rápido",
   "Deduplicação por event_id e idempotência das ações por payment_id",
   "Estados do pagamento com regras para eventos fora de ordem",
   "Conversões enviadas uma vez (event_id/order_id) e reembolso tratado",
   "Reconciliação para o período fora do ar e alertas"
  ],
  min: 650
 },
 ia: {
  intro: "Peça à IA o código de validação HMAC para o node Code do n8n e teste com dados fictícios.",
  prompt: "Escreva o código JavaScript para o node Code do n8n que valida a assinatura HMAC-SHA256 de um webhook (cabeçalho X-Hub-Signature-256 no formato sha256=...) usando o corpo bruto recebido e um segredo guardado em variável de ambiente. Explique como obter o corpo bruto no Webhook node e por que a comparação deve ser em tempo constante.",
  validar: [
   "O código usa o corpo bruto ou reconstrói com JSON.stringify? (Reconstruir costuma falhar.)",
   "O segredo vem de variável de ambiente/credencial, e não escrito no código?",
   "Teste a lógica no console desta aula com dados fictícios antes de usar.",
   "Confirme na documentação do n8n como acessar o corpo bruto e módulos (ex.: crypto) na sua versão."
  ],
  armadilha: "IAs frequentemente calculam o HMAC sobre JSON.stringify($json), o que gera assinaturas diferentes do provedor."
 },
 agencia: {
  intro: "Revise os webhooks de uma automação da agência (com autorização).",
  tarefas: [
   "Liste os webhooks ativos, URLs (sem expô-las) e o que fazem.",
   "Verifique validação de autenticidade, tempo de resposta e deduplicação.",
   "Verifique se existe reconciliação/polling para eventos perdidos."
  ],
  entregavel: "diagnóstico de robustez dos webhooks com melhorias."
 },
 erros: [
  ["Processar tudo antes de responder", "Timeout e reenvios duplicados. Responda primeiro."],
  ["Confiar no conteúdo sem validar", "Webhooks falsos. Valide assinatura/token."],
  ["Sem deduplicação", "Ações repetidas (mensagens, conversões, matrículas)."],
  ["Assumir ordem de chegada", "Estados regridem. Use timestamps e máquina de estados."],
  ["URL de teste do n8n em produção", "Só funciona com o editor aberto. Use a URL de produção."]
 ],
 glossario: [
  ["Webhook","Requisição HTTP enviada automaticamente por um sistema quando um evento ocorre."],
  ["Polling","Consulta periódica para verificar se há novidades."],
  ["Endpoint receptor","URL que recebe os webhooks."],
  ["HMAC","Código de autenticação de mensagem baseado em hash e segredo compartilhado."],
  ["Token de verificação","Valor combinado usado no cadastro/handshake do webhook."],
  ["Idempotência","Processar o mesmo evento várias vezes sem efeito duplicado."],
  ["Reconciliação","Verificação periódica para recuperar eventos não processados."],
  ["Máquina de estados","Modelo das transições válidas de um registro (criado → aprovado → reembolsado)."]
 ],
 materiais: [["Meta — Webhooks","https://developers.facebook.com/docs/graph-api/webhooks/getting-started","Documentação técnica oficial"], ["n8n — Webhook node","https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/","Documentação oficial"], ["webhook.site (receptor de testes)","https://webhook.site","Ferramenta de testes"]],
 quiz: [
  {n:1, q:"Qual a principal vantagem do webhook sobre o polling?", o:["Nunca perde eventos","Tempo real, sem requisições vazias","Não precisa de HTTPS","Não precisa de validação"], c:1, e:"O sistema avisa quando acontece."},
  {n:2, q:"Por que responder 200 imediatamente e processar depois?", o:["Exigência da LGPD","Evitar timeout e reenvios duplicados pelo provedor","Economizar memória","Para não validar"], c:1, e:"Provedores reenviam quando demora."},
  {n:2, q:"O mesmo leadgen_id chegou duas vezes. O que fazer?", o:["Processar as duas","Verificar que já foi processado e ignorar o segundo","Excluir o lead","Desativar o webhook"], c:1, e:"Deduplicação por ID do evento."},
  {n:1, q:"Para que serve a assinatura HMAC?", o:["Comprimir o corpo","Comprovar que o webhook veio do provedor e não foi alterado","Paginar","Autenticar o usuário final"], c:1, e:"Só quem tem o segredo gera a assinatura correta."},
  {n:3, q:"A assinatura nunca bate, mesmo com o segredo correto. Causa provável?", o:["Segredo errado sempre","HMAC calculado sobre o JSON reconstruído e não sobre o corpo bruto","Falta de CORS","Rate limit"], c:1, e:"Qualquer diferença de bytes muda o hash."},
  {n:3, q:"\"Reembolsado\" chegou antes de \"aprovado\". Como evitar estado errado?", o:["Processar na ordem de chegada","Usar máquina de estados e timestamps, sem regredir estados","Ignorar reembolsos","Desligar o webhook"], c:1, e:"Ordem de chegada não é garantida."}
 ]
};

/* ============================ AULA 9 ============================ */
PA.lessons["m4-l9"] = {
 porque: "planilhas quebram a partir de certo volume e de certo número de pessoas mexendo. Bancos de dados (Postgres/Supabase) são a base de CRMs, automações sérias e dashboards. Saber modelar tabelas e escrever SQL permite responder qualquer pergunta sobre leads e vendas — e é exigido em vagas de marketing ops e automação.",
 objetivos: [
  "Explicar tabelas, linhas, colunas, tipos, chaves primárias e estrangeiras.",
  "Modelar leads, vendedores e oportunidades com relacionamentos corretos.",
  "Escrever SELECT com WHERE, ORDER BY, LIMIT, GROUP BY, HAVING e funções de agregação.",
  "Unir tabelas com JOIN (INNER e LEFT) e fazer INSERT/UPDATE com segurança."
 ],
 fundamentos: `
<h3>Conceitos</h3>
<table><tr><th>Conceito</th><th>Equivalente em planilha</th><th>Exemplo</th></tr>
<tr><td>Tabela</td><td>Aba</td><td><code>leads</code></td></tr>
<tr><td>Coluna (com tipo)</td><td>Coluna (sem tipo garantido)</td><td><code>telefone TEXT</code>, <code>valor NUMERIC</code>, <code>criado_em TIMESTAMP</code></td></tr>
<tr><td>Linha (registro)</td><td>Linha</td><td>um lead</td></tr>
<tr><td>Chave primária (PK)</td><td>—</td><td><code>id</code> único de cada lead</td></tr>
<tr><td>Chave estrangeira (FK)</td><td>PROCX entre abas</td><td><code>leads.vendedor_id → vendedores.id</code></td></tr>
<tr><td>Restrições</td><td>Validação de dados</td><td><code>NOT NULL</code>, <code>UNIQUE (telefone)</code></td></tr></table>

<h3>Modelagem: um fato em um lugar</h3>
<p>Em vez de repetir o nome do vendedor em cada lead (e corrigir 500 linhas quando ele muda de nome), guarda-se o vendedor uma vez e o lead aponta para ele pelo id. Relacionamentos típicos: um vendedor → muitos leads (1:N); um lead → muitas oportunidades (1:N).</p>
<pre>vendedores (id PK, nome, regiao)
leads (id PK, criado_em, nome, telefone UNIQUE, cidade, utm_source, utm_campaign, servico, etapa, vendedor_id FK)
oportunidades (id PK, lead_id FK, valor, status, fechado_em)</pre>

<h3>SQL essencial</h3>
<pre>-- Ler
SELECT nome, cidade, etapa FROM leads WHERE cidade = 'Serra' ORDER BY criado_em DESC LIMIT 10;

-- Filtros
WHERE etapa IN ('Qualificado','Ganho') AND criado_em >= '2026-11-01'
WHERE utm_campaign LIKE 'sorriso_pesquisa%'
WHERE vendedor_id IS NULL

-- Agregar
SELECT utm_source, COUNT(*) AS leads FROM leads GROUP BY utm_source ORDER BY leads DESC;
SELECT utm_source, COUNT(*) AS leads FROM leads GROUP BY utm_source HAVING COUNT(*) >= 5;

-- Unir
SELECT l.nome, v.nome AS vendedor
FROM leads l LEFT JOIN vendedores v ON v.id = l.vendedor_id;

-- Escrever
INSERT INTO leads (criado_em, nome, telefone, etapa) VALUES ('2026-12-01','Lead Teste','5527990000099','Novo');
UPDATE leads SET etapa = 'Contatado' WHERE id = 4;     -- SEMPRE com WHERE!</pre>

<h3>INNER x LEFT JOIN</h3>
<ul>
<li><b>INNER JOIN</b>: só linhas com correspondência nas duas tabelas (leads que têm vendedor).</li>
<li><b>LEFT JOIN</b>: todas as linhas da esquerda, com NULL quando não há correspondência (todos os leads, mesmo sem vendedor). Use LEFT para não \"sumir\" com registros sem par.</li>
</ul>

<h3>Ordem lógica de execução</h3>
<p><code>FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</code>. Por isso WHERE filtra linhas antes de agrupar e HAVING filtra grupos depois.</p>

<h3>Supabase e Postgres</h3>
<p>O Supabase oferece Postgres gerenciado com painel, API automática e autenticação — é a base sugerida para o login da Performance Academy e para projetos de automação. Recursos importantes: <b>Row Level Security</b> (cada usuário só vê suas linhas), chaves <code>anon</code> (pública, limitada por RLS) e <code>service_role</code> (total — nunca no navegador).</p>`,
 funcionamento: `
<h3>Por que um banco é mais confiável que uma planilha</h3>
<ul><li><b>Tipos</b>: uma data é data; não vira texto por acidente.</li><li><b>Restrições</b>: <code>UNIQUE(telefone)</code> impede duplicados na origem.</li><li><b>Transações</b>: várias alterações acontecem todas ou nenhuma.</li><li><b>Concorrência</b>: várias automações escrevendo ao mesmo tempo sem se atropelar.</li><li><b>Permissões</b> por tabela/linha.</li></ul>
<h3>Upsert em SQL (Postgres)</h3>
<pre>INSERT INTO leads (telefone, nome, etapa) VALUES ('5527999990000','Maria','Novo')
ON CONFLICT (telefone) DO UPDATE SET nome = EXCLUDED.nome, atualizado_em = now();</pre>
<p>É a versão em banco da idempotência das aulas 6 e 8. (No laboratório desta aula, o SQLite usa sintaxe parecida: <code>ON CONFLICT(telefone) DO UPDATE SET ...</code>.)</p>
<h3>Segurança: injeção de SQL</h3>
<p>Nunca monte SQL concatenando texto vindo de formulários (<code>"... WHERE nome = '" + nome + "'"</code>): um valor malicioso pode alterar o comando. Use consultas parametrizadas (o n8n e as bibliotecas oferecem campos de parâmetros).</p>`,
 labsFund: [{n:"sql", h:150, code:`-- Leads por origem e quantos viraram "Ganho"
SELECT utm_source,
       COUNT(*) AS leads,
       SUM(CASE WHEN etapa = 'Ganho' THEN 1 ELSE 0 END) AS ganhos
FROM leads
GROUP BY utm_source
ORDER BY leads DESC;`}],
 diagrama: {tipo:"arvore", titulo:"Modelo de dados da operação comercial", niveis:[
  [["vendedores","id (PK) · nome · regiao"]],
  [["leads","id (PK) · telefone (UNIQUE) · utm_* · etapa · vendedor_id (FK)"]],
  [["oportunidades","id (PK) · lead_id (FK) · valor · status · fechado_em"]]
 ]},
 demo: {
  intro: "Consultas de relatório com JOIN e agregação no banco de exemplo (o mesmo do laboratório).",
  ambiente: "Editor SQL (Supabase/SQLite, simulado)",
  passos: [
   {tela:"Pergunta 1 — Leads por vendedor", campos:[["SQL","SELECT v.nome, COUNT(l.id) FROM vendedores v LEFT JOIN leads l ON l.vendedor_id = v.id GROUP BY v.nome;"],["Resultado","Ana 7 · Bruno 4 · Carla 3"]], narracao:"LEFT JOIN a partir de vendedores mostra também quem tem zero leads."},
   {tela:"Pergunta 2 — Leads sem vendedor", campos:[["SQL","SELECT id, nome, criado_em FROM leads WHERE vendedor_id IS NULL;",true],["Resultado","2 leads"]], narracao:"IS NULL (não = NULL) encontra os não distribuídos."},
   {tela:"Pergunta 3 — Receita ganha por campanha", campos:[["SQL","SELECT l.utm_campaign, SUM(o.valor) FROM oportunidades o JOIN leads l ON l.id = o.lead_id WHERE o.status = 'ganha' GROUP BY l.utm_campaign ORDER BY 2 DESC;"],["Resultado","sorriso_pesquisa_implante 10.000 · sorriso_remarketing_202611 9.600 · sorriso_pesquisa_alinhador 7.900 · sorriso_leads_tofu_202611 4.800"]], narracao:"A pergunta central do Módulo 7 respondida em uma consulta."},
   {tela:"Pergunta 4 — Taxa de ganho por origem", campos:[["SQL","... SUM(CASE WHEN etapa='Ganho' THEN 1 ELSE 0 END)*1.0/COUNT(*) ..."],["Atenção","*1.0 evita divisão inteira",true]], narracao:"Em SQL, inteiro ÷ inteiro pode truncar; multiplique por 1.0."}
  ],
  videos: [{t:"Tutorial oficial do PostgreSQL", url:"https://www.postgresql.org/docs/current/tutorial.html", nota:"Documentação oficial"},{t:"Supabase — Documentação (banco, RLS, API)", url:"https://supabase.com/docs", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — UPDATE sem WHERE", html:`<pre>UPDATE leads SET etapa = 'Perdido';   -- marcou TODOS os leads como perdidos</pre><p>Sempre escreva o WHERE primeiro, teste com SELECT usando o mesmo WHERE e só então troque para UPDATE. Em produção, tenha backup.</p>`},
  {t:"Exemplo 2 — INNER JOIN que \"sumiu\" com leads", html:`<p>Relatório de leads por vendedor com INNER JOIN mostrava 14 leads; a tabela tinha 16. Os 2 sem vendedor desapareceram — exatamente os que precisavam de atenção. LEFT JOIN + filtro IS NULL os revelou.</p>`},
  {t:"Exemplo 3 — UNIQUE evitando duplicados", html:`<pre>CREATE TABLE leads (..., telefone TEXT UNIQUE NOT NULL, ...);
-- segundo INSERT com o mesmo telefone → erro de restrição → a automação faz UPDATE (upsert)</pre>`}
 ],
 guiada: {
  intro: "Use o laboratório SQL abaixo (banco de exemplo com 3 vendedores, 16 leads e 10 oportunidades — dados fictícios).",
  labs: [{n:"sql", h:120, code:"SELECT * FROM oportunidades;"}],
  passos: [
   "Clique em \"Ver tabelas\" e anote colunas e chaves de cada tabela.",
   "Escreva consultas: leads de Serra ordenados por data; leads de implante qualificados ou ganhos; leads sem vendedor.",
   "Conte leads por utm_source e por utm_campaign; filtre com HAVING campanhas com 3+ leads.",
   "Faça um LEFT JOIN de leads com vendedores mostrando todos os leads e o nome do vendedor (ou NULL).",
   "Calcule a receita ganha por vendedor (JOIN entre as 3 tabelas).",
   "Insira um lead novo, atualize sua etapa com WHERE pelo id e confira; depois clique em Resetar banco."
  ],
  check: [
   "Estrutura das tabelas anotada",
   "Consultas com WHERE/ORDER BY/IN/IS NULL feitas",
   "GROUP BY e HAVING usados",
   "LEFT JOIN executado",
   "Receita por vendedor com JOIN triplo",
   "INSERT e UPDATE com WHERE testados"
  ]
 },
 independente: {
  cenario: "A Clínica Sorriso (fictícia) quer sair das planilhas. Precisa guardar: leads (com origem completa: utm_*, gclid, fbclid, leadgen_id), contatos de atendimento (data/hora, canal, resultado), avaliações agendadas e realizadas, tratamentos vendidos (valor, forma de pagamento) e vendedores/atendentes. Perguntas que o banco precisa responder: custo por venda por campanha (o gasto virá de outra tabela diária de mídia), tempo até o primeiro contato, taxa de comparecimento por origem, receita por vendedor.",
  tarefa: "Modele o banco (tabelas, colunas com tipos, PK, FK, UNIQUE, NOT NULL), incluindo a tabela de gasto diário de mídia. Escreva o SQL de criação e as consultas para as 4 perguntas. Teste o máximo possível no laboratório (criando suas tabelas nele) e cole código e resultados. Indique quais campos são dados pessoais e como protegê-los.",
  criterios: [
   "Modelo normalizado com relacionamentos corretos (1:N)",
   "Tipos e restrições adequados (UNIQUE em telefone/leadgen_id, NOT NULL)",
   "Consultas corretas com JOIN/GROUP BY para as 4 perguntas",
   "Uso de LEFT JOIN onde ausências importam e tratamento de divisão",
   "Identificação de dados pessoais e medidas (acesso, RLS, minimização)"
  ],
  min: 700
 },
 ia: {
  intro: "IA ajuda muito com SQL — teste cada consulta no laboratório.",
  prompt: "Tenho as tabelas vendedores(id, nome, regiao), leads(id, criado_em, nome, telefone, cidade, utm_source, utm_campaign, servico, etapa, vendedor_id) e oportunidades(id, lead_id, valor, status, fechado_em). Escreva em SQL (compatível com SQLite e Postgres): (1) taxa de leads 'Ganho' por utm_source em %; (2) receita ganha por vendedor incluindo vendedores sem vendas; (3) leads criados em novembro de 2026 sem oportunidade. Explique cada JOIN.",
  validar: [
   "Rode cada consulta no laboratório. Funcionou? Os números fazem sentido?",
   "A consulta (2) usa LEFT JOIN a partir de vendedores para incluir quem não vendeu?",
   "A taxa evita divisão inteira (* 1.0 ou CAST)?",
   "A consulta (3) usa LEFT JOIN + IS NULL ou NOT EXISTS corretamente?"
  ],
  armadilha: "IAs misturam sintaxes de bancos diferentes (ex.: funções de data do MySQL no Postgres). Teste sempre."
 },
 agencia: {
  intro: "Avalie onde a agência guarda dados operacionais.",
  tarefas: [
   "Liste as planilhas usadas como \"banco de dados\" (leads, clientes, relatórios).",
   "Identifique problemas: duplicados, tipos inconsistentes, muitas pessoas editando.",
   "Proponha um modelo de banco para uma delas."
  ],
  entregavel: "proposta de modelo de dados para migrar uma planilha crítica."
 },
 erros: [
  ["UPDATE/DELETE sem WHERE", "Altera tudo. Teste com SELECT antes e tenha backup."],
  ["= NULL em vez de IS NULL", "Nunca é verdadeiro. Use IS NULL."],
  ["INNER JOIN onde ausências importam", "Registros somem. Use LEFT JOIN."],
  ["Divisão inteira", "Taxas viram 0. Multiplique por 1.0 ou use CAST."],
  ["SQL concatenado com dados de formulário", "Injeção de SQL. Use parâmetros."],
  ["Chave service_role no navegador", "Acesso total exposto. Só no servidor."]
 ],
 glossario: [
  ["Banco de dados relacional","Dados organizados em tabelas relacionadas por chaves."],
  ["Chave primária (PK)","Identificador único de cada linha."],
  ["Chave estrangeira (FK)","Coluna que referencia a PK de outra tabela."],
  ["SELECT / WHERE / ORDER BY","Ler, filtrar e ordenar dados."],
  ["GROUP BY / HAVING","Agrupar e filtrar grupos."],
  ["JOIN (INNER/LEFT)","Unir tabelas; LEFT mantém todas as linhas da esquerda."],
  ["UNIQUE / NOT NULL","Restrições de unicidade e obrigatoriedade."],
  ["Upsert (ON CONFLICT)","Inserir ou atualizar conforme conflito de chave."],
  ["Injeção de SQL","Ataque que altera o comando SQL via dados de entrada."],
  ["Row Level Security (RLS)","Regras que limitam quais linhas cada usuário acessa (Postgres/Supabase)."]
 ],
 materiais: [M4_DOCS.postgres, M4_DOCS.supabase, ["SQLite — documentação da linguagem SQL","https://www.sqlite.org/lang.html","Documentação oficial"], M4_DOCS.owasp],
 quiz: [
  {n:1, q:"O que é uma chave estrangeira?", o:["Uma senha","Uma coluna que referencia a chave primária de outra tabela","Um índice de texto","Um tipo de dado"], c:1, e:"Ex.: leads.vendedor_id → vendedores.id."},
  {n:2, q:"Qual consulta encontra leads sem vendedor?", o:["WHERE vendedor_id = NULL","WHERE vendedor_id IS NULL","WHERE vendedor_id = 0","WHERE NOT vendedor_id"], c:1, e:"NULL não é comparável com =."},
  {n:2, q:"Para listar todos os vendedores com sua contagem de leads, inclusive quem tem zero:", o:["INNER JOIN a partir de leads","LEFT JOIN a partir de vendedores com COUNT(l.id)","WHERE com IN","UNION"], c:1, e:"LEFT preserva vendedores sem leads; COUNT(l.id) conta zero."},
  {n:1, q:"Qual a diferença entre WHERE e HAVING?", o:["Nenhuma","WHERE filtra linhas antes do agrupamento; HAVING filtra grupos depois","HAVING é mais rápido","WHERE só para números"], c:1, e:"Ordem lógica: WHERE → GROUP BY → HAVING."},
  {n:3, q:"UPDATE leads SET etapa='Perdido'; foi executado sem WHERE. Consequência?", o:["Nenhuma","Todos os leads foram alterados","Só o último","Erro de sintaxe"], c:1, e:"Sempre WHERE e teste com SELECT antes."},
  {n:2, q:"Como evitar leads duplicados por telefone no banco?", o:["Revisar manualmente","Restrição UNIQUE no telefone + upsert","Usar LEFT JOIN","Ordenar por telefone"], c:1, e:"A restrição barra na origem; o upsert atualiza."}
 ]
};

/* ============================ AULA 10 ============================ */
PA.lessons["m4-l10"] = {
 porque: "automações viram infraestrutura do cliente. Sem versionamento, ninguém sabe o que mudou quando quebra; sem segredos protegidos, um vazamento expõe contas; sem LGPD, a agência assume riscos legais. Esta aula fecha o módulo com as práticas que tornam você confiável para cuidar dessa infraestrutura.",
 objetivos: [
  "Usar Git para versionar scripts, workflows exportados e documentação (commit, branch, histórico, reverter).",
  "Separar configuração e segredos com variáveis de ambiente (.env, .env.example, .gitignore).",
  "Aplicar princípios de segurança: menor privilégio, segredos fora do código, logs sem dados sensíveis, backups.",
  "Aplicar a LGPD em integrações: bases legais, minimização, retenção, direitos dos titulares e incidentes."
 ],
 fundamentos: `
<h3>Git em 10 comandos</h3>
<pre>git init                         # cria repositório
git status                       # o que mudou
git add arquivo.js               # prepara mudança
git commit -m "Normaliza telefone com DDI"   # registra
git log --oneline                # histórico
git diff                         # ver diferenças
git switch -c feature/lead-score # nova branch
git switch main                  # voltar
git merge feature/lead-score     # juntar
git revert &lt;hash&gt;                # desfazer um commit com segurança</pre>
<p>Com <b>GitHub</b> (ou GitLab), o repositório fica remoto: <code>git push</code> e <code>git pull</code>. Para automações: exporte workflows do n8n em JSON e versione-os; versione scripts, SQL e documentação (README, runbooks).</p>

<h3>Boas mensagens de commit</h3>
<p>Diga <b>o quê</b> e, se não for óbvio, <b>por quê</b>: \"Corrige deduplicação de leads com telefone sem DDI\" é útil; \"ajustes\" não é.</p>

<h3>Variáveis de ambiente e segredos</h3>
<pre># .env  (NUNCA vai para o Git)
META_CAPI_TOKEN=••••••••
CRM_API_KEY=••••••••
DATABASE_URL=postgres://...

# .env.example  (vai para o Git, sem valores reais)
META_CAPI_TOKEN=
CRM_API_KEY=
DATABASE_URL=

# .gitignore
.env
node_modules/
*.csv</pre>
<p>No n8n, use o cofre de <b>credenciais</b> e variáveis de ambiente da instância; no código, leia de <code>process.env</code> (servidor) — nunca escreva o valor. Se um segredo for commitado, considere-o vazado: <b>revogue</b> (apagar do histórico não basta, cópias podem existir).</p>

<h3>Segurança: checklist do automatizador</h3>
<ul>
<li>Menor privilégio em contas, tokens, bancos e pastas.</li>
<li>Segredos só em cofres/variáveis de ambiente; inventário e rotação (aula 7).</li>
<li>2FA em tudo (GitHub, n8n, Google, Meta, CRM).</li>
<li>Logs sem dados pessoais completos (mascarar: <code>55279****0000</code>).</li>
<li>Webhooks validados (aula 8); entradas validadas (injeção, aula 9).</li>
<li>Backups do banco e exportação periódica dos workflows; teste de restauração.</li>
<li>Atualizações de segurança das ferramentas (n8n self-hosted, plugins do WordPress).</li>
<li>Offboarding: remover acessos de quem sai no mesmo dia.</li>
</ul>

<h3>LGPD aplicada a automações</h3>
<table><tr><th>Princípio/obrigação</th><th>Na prática</th></tr>
<tr><td><b>Base legal</b> (art. 7º)</td><td>Cada tratamento precisa de uma: consentimento, execução de contrato/procedimentos preliminares, legítimo interesse (com avaliação), obrigação legal... O cliente (controlador) define; a agência (operadora) segue.</td></tr>
<tr><td><b>Finalidade e minimização</b></td><td>Coletar só o necessário para a finalidade informada (não pedir CPF num formulário de orçamento).</td></tr>
<tr><td><b>Dados sensíveis</b> (art. 11)</td><td>Saúde, religião, biometria etc. exigem bases mais restritas. Evite coletá-los em formulários de marketing.</td></tr>
<tr><td><b>Transparência</b></td><td>Aviso de privacidade claro; informar uso de IA/automação no atendimento.</td></tr>
<tr><td><b>Retenção</b></td><td>Definir prazos e excluir/anonimizar leads antigos sem finalidade.</td></tr>
<tr><td><b>Direitos dos titulares</b></td><td>Acesso, correção, eliminação, revogação do consentimento: saber localizar os dados de uma pessoa em todos os sistemas (CRM, planilhas, logs, plataformas).</td></tr>
<tr><td><b>Segurança e incidentes</b></td><td>Medidas técnicas; em incidente com risco relevante, o controlador comunica a ANPD e os titulares — a agência deve avisar o cliente rapidamente.</td></tr>
<tr><td><b>Contrato</b></td><td>Acordo de tratamento de dados entre agência e cliente; registro das operações.</td></tr></table>
<p>Hash, criptografia e pseudonimização reduzem risco, mas dados com hash ainda podem ser dados pessoais. Anonimização verdadeira é quando não é mais possível reidentificar com meios razoáveis.</p>`,
 funcionamento: `
<h3>Como o Git guarda o histórico</h3>
<p>Cada commit é uma \"foto\" do projeto com autor, data, mensagem e um identificador (hash). Branches são ponteiros para sequências de commits, permitindo trabalhar numa mudança sem afetar a versão principal. O <code>revert</code> cria um novo commit que desfaz outro, preservando o histórico (seguro para trabalho em equipe).</p>
<h3>Ambientes</h3>
<p>Profissionais separam <b>desenvolvimento/teste</b> (dados fictícios, contas de teste) de <b>produção</b> (dados reais). Variáveis de ambiente permitem o mesmo código/workflow apontar para lugares diferentes (<code>CRM_URL</code> de sandbox × produção) sem editar a lógica.</p>
<h3>Mapa de dados (data mapping)</h3>
<p>Para cumprir direitos dos titulares e responder incidentes, mantenha um mapa: que dado pessoal, de onde vem, para onde vai (sistemas, automações, plataformas), base legal, quem acessa, retenção. É o \"inventário de credenciais\" aplicado aos dados.</p>`,
 labsFund: [{n:"js", h:230, code:`// Mascaramento de dados pessoais para logs (nunca registre o dado completo)
const mascararTelefone = t => t ? t.slice(0, 4) + "*".repeat(Math.max(0, t.length - 8)) + t.slice(-4) : "";
const mascararEmail = e => { if (!e) return ""; const [u, d] = e.split("@"); return u[0] + "***@" + d; };

const lead = { id: "L-1029", nome: "Maria Teste", telefone: "5527999990000", email: "maria.teste@exemplo.com" };
const log = { id: lead.id, telefone: mascararTelefone(lead.telefone), email: mascararEmail(lead.email), status: "enviado_crm", em: new Date().toISOString() };
console.log(log);`}],
 diagrama: {tipo:"fluxo", titulo:"Ciclo de mudança segura em uma automação", nos:[["Branch","feature/ajuste"],["Ambiente de teste","dados fictícios"],["Commit","mensagem clara"],["Revisão","checklist de segurança/LGPD"],["Produção","variáveis de ambiente"],["Monitorar e reverter","se necessário"]]},
 demo: {
  intro: "Versionamento de um workflow do n8n no GitHub com segredos protegidos.",
  ambiente: "Terminal + GitHub (simulado)",
  passos: [
   {tela:"Estrutura do repositório", campos:[["workflows/","lead-distribuicao.json (exportado do n8n)"],["scripts/","normalizar-lead.js"],[".env.example","variáveis sem valores"],[".gitignore",".env, *.csv",true],["README.md","o que faz, como rodar, contatos"]], narracao:"Workflows exportados, scripts e documentação juntos; segredos e exportações de dados fora."},
   {tela:"Terminal", campos:[["git add .","..."],["git commit -m","\"Adiciona deduplicação por telefone normalizado\"",true],["git push","origin main"]], narracao:"Cada mudança relevante vira um commit com mensagem clara."},
   {tela:"Verificação antes do push", campos:[["git status","Sem .env listado ✓"],["Busca por segredos","Nenhum token no diff ✓",true]], narracao:"Confira o diff antes de enviar. O GitHub também pode alertar sobre segredos detectados."},
   {tela:"Incidente: workflow quebrado após mudança", campos:[["git log --oneline","a1b2c3 Adiciona deduplicação..."],["git revert a1b2c3","Novo commit desfazendo"],["n8n","Reimportar versão anterior"]], narracao:"Com histórico, voltar atrás leva minutos."}
  ],
  videos: [{t:"Pro Git (livro gratuito em português)", url:"https://git-scm.com/book/pt-br/v2", nota:"Livro oficial"},{t:"GitHub Docs (em português)", url:"https://docs.github.com/pt", nota:"Documentação oficial"},{t:"ANPD — guias orientativos", url:"https://www.gov.br/anpd", nota:"Órgão oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — \"Quem mexeu no workflow?\"", html:`<p>Uma automação de distribuição passou a mandar todos os leads para um só vendedor. Sem versionamento, levou 2 dias para descobrir que alguém trocou um nó. Com workflows exportados no Git, o diff teria mostrado a mudança em minutos.</p>`},
  {t:"Exemplo 2 — Pedido de exclusão (LGPD)", html:`<p>Uma pessoa pediu a exclusão de seus dados. Estavam no CRM, em 2 planilhas de controle, em logs do n8n (com telefone completo), no público personalizado da Meta e na caixa de e-mail do vendedor. Com mapa de dados e logs mascarados, o atendimento ao pedido teria sido simples e completo.</p>`},
  {t:"Exemplo 3 — Minimização", html:`<table><tr><th>Antes</th><th>Depois</th></tr><tr><td>Nome, CPF, data de nascimento, endereço, telefone, e-mail, renda</td><td>Nome, telefone, interesse, prazo (CPF só na contratação)</td></tr><tr><td>Leads guardados para sempre</td><td>Leads não convertidos anonimizados após 12 meses</td></tr></table>`}
 ],
 guiada: {
  intro: "Crie seu primeiro repositório de automações.",
  passos: [
   "Instale o Git (git-scm.com) e crie uma conta no GitHub com 2FA.",
   "Crie um repositório privado \"automacoes-estudos\" com README, .gitignore e .env.example.",
   "Adicione os scripts das aulas 2, 3 e 6 deste módulo e faça commits com mensagens claras.",
   "Crie uma branch, altere um script, faça merge e depois um revert; observe o histórico.",
   "Rode o exemplo de mascaramento (aba Fundamentos) e adapte para CPF e nome.",
   "Monte o mapa de dados (dado, origem, destinos, base legal, acesso, retenção) de uma automação de leads fictícia."
  ],
  check: [
   "Git instalado e GitHub com 2FA",
   "Repositório com README, .gitignore e .env.example",
   "Scripts versionados com commits claros",
   "Branch, merge e revert praticados",
   "Mascaramento adaptado para outros campos",
   "Mapa de dados montado"
  ]
 },
 independente: {
  cenario: "Você será o responsável técnico pelas automações de 5 clientes de uma agência fictícia (todas no n8n self-hosted). Hoje: ninguém exporta os workflows; tokens estão escritos dentro de nodes Code; logs guardam telefones e e-mails completos por tempo indeterminado; não há backup do banco do n8n; uma clínica (dados de saúde) usa o formulário para perguntar \"qual problema de saúde você tem?\"; não existe contrato de tratamento de dados com os clientes.",
  tarefa: "Escreva o plano de governança técnica e LGPD para os próximos 30 dias: versionamento (estrutura de repositórios, rotina de exportação), segredos (migração para credenciais/variáveis), logs e retenção, backups e teste de restauração, ambientes de teste, revisão do formulário da clínica (dados sensíveis), mapa de dados, procedimento para pedidos de titulares e incidentes, e documentos contratuais necessários. Priorize por risco.",
  criterios: [
   "Prioriza por risco (segredos expostos e dados sensíveis primeiro)",
   "Plano de versionamento e backup com rotina e teste de restauração",
   "Migração de segredos sem derrubar automações e com revogação",
   "Logs mascarados, retenção definida e mapa de dados",
   "Tratamento correto de dados de saúde e papéis controlador/operador com contrato"
  ],
  min: 700
 },
 ia: {
  intro: "Use a IA para revisar seu plano de LGPD — e confira na fonte oficial.",
  prompt: "Revise este plano de adequação à LGPD para automações de marketing de uma agência (cole seu plano, sem dados reais). Indique: bases legais adequadas para cada tratamento, cuidados com dados sensíveis de saúde, obrigações do operador (agência) x controlador (cliente), retenção, atendimento a titulares e incidentes. Cite os artigos da Lei 13.709/2018 que fundamentam cada ponto.",
  validar: [
   "Abra o texto da LGPD no Planalto e confira cada artigo citado.",
   "A IA tratou a agência como controladora sem justificativa? Normalmente é operadora.",
   "Lembre: orientação de IA não é parecer jurídico. Pontos críticos vão para o jurídico do cliente."
  ],
  armadilha: "IAs citam artigos errados ou inexistentes com confiança. Sempre confira no texto oficial."
 },
 agencia: {
  intro: "Avalie a maturidade técnica e de privacidade da agência (com autorização).",
  tarefas: [
   "Verifique se automações são versionadas e se há backups.",
   "Verifique onde ficam segredos e se logs têm dados pessoais completos.",
   "Verifique se existe contrato/cláusulas de tratamento de dados com clientes."
  ],
  entregavel: "relatório de maturidade com 5 ações prioritárias."
 },
 erros: [
  ["Commitar .env ou tokens", "Vazamento. .gitignore e revogação imediata se acontecer."],
  ["Mensagens de commit vagas", "Histórico inútil. Descreva o quê e por quê."],
  ["Logs com dados pessoais completos", "Risco LGPD. Mascare e defina retenção."],
  ["Backup nunca testado", "Pode não funcionar quando precisar. Teste a restauração."],
  ["Coletar dados sensíveis em formulário de marketing", "Base legal restrita e risco alto. Minimize."]
 ],
 glossario: [
  ["Git","Sistema de controle de versão distribuído."],
  ["Commit","Registro de um conjunto de mudanças com mensagem e identificador."],
  ["Branch","Linha de desenvolvimento paralela."],
  ["Revert","Commit que desfaz outro, preservando o histórico."],
  ["Variável de ambiente","Configuração/segredo lido do ambiente de execução, fora do código."],
  [".gitignore","Arquivo que define o que o Git deve ignorar."],
  ["Controlador / operador (LGPD)","Quem decide sobre o tratamento / quem trata em nome do controlador."],
  ["Base legal","Hipótese da LGPD que autoriza um tratamento de dados."],
  ["Dado pessoal sensível","Dado sobre saúde, origem racial, religião, biometria etc. (art. 5º, II)."],
  ["Mapa de dados","Inventário de quais dados pessoais existem, onde estão e para onde vão."]
 ],
 materiais: [M4_DOCS.git, M4_DOCS.github, M4_DOCS.lgpd, M4_DOCS.anpd, M4_DOCS.owasp],
 quiz: [
  {n:1, q:"O que deve ir para o repositório Git?", o:[".env com tokens","Scripts, workflows exportados, .env.example e documentação","Planilhas de leads","Senhas dos clientes"], c:1, e:"Segredos e dados pessoais ficam fora."},
  {n:2, q:"Um token foi commitado por engano. Qual a ação essencial?", o:["Apagar o arquivo no próximo commit","Revogar o token e gerar outro (considerar vazado)","Tornar o repositório privado","Nada"], c:1, e:"O histórico e cópias podem conter o token."},
  {n:1, q:"Para que serve o .env.example?", o:["Guardar senhas","Documentar quais variáveis existem, sem valores reais","Substituir o .gitignore","Fazer backup"], c:1, e:"Mostra a configuração necessária sem expor segredos."},
  {n:2, q:"Normalmente, numa campanha de leads para um cliente, a agência é:", o:["Controladora","Operadora","Titular","ANPD"], c:1, e:"Trata dados em nome do cliente, que decide finalidades."},
  {n:3, q:"Um formulário de clínica pergunta \"qual seu problema de saúde\". Qual a melhor orientação?", o:["Manter, ajuda a qualificar","Evitar coletar dado sensível no marketing; perguntar o interesse no serviço e tratar saúde só no atendimento clínico com base adequada","Pedir também o CPF","Coletar e guardar para sempre"], c:1, e:"Minimização e base legal para dados sensíveis."},
  {n:2, q:"Como registrar um lead nos logs de automação?", o:["Com todos os dados","Com ID e dados mascarados, com retenção definida","Não registrar nada nunca","Em planilha pública"], c:1, e:"Logs são úteis, mas não podem virar cópia de dados pessoais."}
 ]
};
