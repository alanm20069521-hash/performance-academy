// Módulo 4 — Fundamentos Técnicos · Aulas 4 a 6
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 4 ============================ */
PA.lessons["m4-l4"] = {
 porque: "JSON é o idioma em que todas as ferramentas conversam: webhooks, APIs, n8n, Make, CRMs, API de Conversões, LLMs. Ler e montar JSON com segurança é pré-requisito para qualquer integração.",
 objetivos: [
  "Ler e escrever JSON válido (objetos, arrays, strings, números, booleanos, null).",
  "Navegar em estruturas aninhadas com caminhos (ex.: entry[0].changes[0].value.leadgen_id).",
  "Converter entre JSON e objetos JavaScript (JSON.parse / JSON.stringify).",
  "Mapear (transformar) o JSON de uma ferramenta no formato exigido por outra e validar com um contrato (schema)."
 ],
 fundamentos: `
<h3>Sintaxe</h3>
<pre>{
  "lead": {
    "nome": "Maria Teste",
    "telefone": "5527999990000",
    "aceita_marketing": true,
    "score": 7,
    "observacao": null,
    "interesses": ["implante", "clareamento"]
  },
  "origem": { "utm_source": "facebook", "utm_campaign": "sorriso_leads_tofu_202612" }
}</pre>
<table><tr><th>Regra</th><th>Certo</th><th>Errado</th></tr>
<tr><td>Chaves sempre com aspas duplas</td><td><code>{"nome": "Ana"}</code></td><td><code>{nome: "Ana"}</code>, <code>{'nome': 'Ana'}</code></td></tr>
<tr><td>Sem vírgula depois do último item</td><td><code>[1, 2]</code></td><td><code>[1, 2,]</code></td></tr>
<tr><td>Valores literais minúsculos</td><td><code>true</code>, <code>false</code>, <code>null</code></td><td><code>True</code>, <code>NULL</code>, <code>undefined</code></td></tr>
<tr><td>Sem comentários</td><td>—</td><td><code>// isto quebra</code></td></tr>
<tr><td>Números sem aspas e com ponto</td><td><code>4800.5</code></td><td><code>4.800,50</code></td></tr></table>

<h3>Caminhos (paths)</h3>
<p>Para acessar valores: ponto para objetos, colchetes com índice para arrays (começando em 0).</p>
<pre>dados.lead.nome                 → "Maria Teste"
dados.lead.interesses[0]        → "implante"
dados.origem.utm_source         → "facebook"</pre>
<p>No n8n: <code>{{ $json.lead.nome }}</code>. No Make: mapeamento visual dos mesmos caminhos. Em payloads reais (ex.: webhook de Lead Ads da Meta), o caminho pode ser longo: <code>entry[0].changes[0].value.leadgen_id</code>.</p>

<h3>JSON ↔ JavaScript</h3>
<pre>const texto = '{"nome":"Ana","score":7}';
const obj = JSON.parse(texto);              // texto → objeto
obj.score += 1;
const volta = JSON.stringify(obj);          // objeto → texto
JSON.stringify(obj, null, 2);               // formatado (legível)</pre>
<p><code>JSON.parse</code> lança erro se o texto for inválido: sempre trate com try/catch em integrações.</p>

<h3>Mapeamento entre sistemas</h3>
<p>Cada sistema tem seu formato. Integrar é transformar. Exemplo: formulário → CRM:</p>
<table><tr><th>Formulário (entrada)</th><th>CRM (saída esperada)</th><th>Transformação</th></tr>
<tr><td><code>full_name</code></td><td><code>properties.firstname</code> / <code>lastname</code></td><td>dividir no primeiro espaço</td></tr>
<tr><td><code>phone_number</code></td><td><code>properties.phone</code></td><td>normalizar +55</td></tr>
<tr><td><code>o_que_procura</code></td><td><code>properties.interesse</code></td><td>mapear valores (\"Implante\" → \"implante\")</td></tr>
<tr><td><code>created_time</code> (ISO)</td><td><code>properties.data_lead</code></td><td>converter data/fuso</td></tr></table>

<h3>Contrato de dados (schema)</h3>
<p>Um contrato define os campos, tipos e obrigatoriedade. Ele permite validar antes de enviar e documentar a integração. Formalmente, usa-se <b>JSON Schema</b>:</p>
<pre>{
  "type": "object",
  "required": ["nome", "telefone"],
  "properties": {
    "nome": { "type": "string", "minLength": 2 },
    "telefone": { "type": "string", "pattern": "^55\\\\d{10,11}$" },
    "score": { "type": "integer", "minimum": 0, "maximum": 10 }
  }
}</pre>
<p>Mesmo sem ferramenta formal, documente o contrato em tabela: campo, tipo, obrigatório, exemplo, origem.</p>`,
 funcionamento: `
<h3>JSON é texto</h3>
<p>JSON trafega como texto (geralmente UTF-8) no corpo de requisições HTTP com o cabeçalho <code>Content-Type: application/json</code>. Quem recebe faz o parse e passa a ter um objeto. Problemas comuns: acentos corrompidos por codificação errada, números grandes perdendo precisão (IDs da Meta podem ter 15+ dígitos — muitas APIs os enviam como string por isso), datas sem fuso.</p>
<h3>Datas em JSON</h3>
<p>JSON não tem tipo data. Usa-se texto ISO 8601: <code>"2026-12-21T14:30:00-03:00"</code> (com fuso) ou timestamp Unix em segundos/milissegundos (<code>1766338200</code>). Saber qual a API espera evita os erros vistos na API de Conversões (segundos × milissegundos).</p>
<h3>Arrays de itens</h3>
<p>Muitas APIs devolvem listas dentro de um objeto (<code>{"data":[...], "paging":{...}}</code>). No n8n, o node HTTP pode separar o array em itens (\"Split Into Items\"/\"Split Out\"), para processar cada um.</p>`,
 labsFund: [{n:"json", h:260, path:"entry[0].changes[0].value.leadgen_id", code:`{
  "object": "page",
  "entry": [
    {
      "id": "123456789012345",
      "time": 1766338200,
      "changes": [
        {
          "field": "leadgen",
          "value": {
            "ad_id": "120210000000000001",
            "form_id": "987654321098765",
            "leadgen_id": "444555666777888",
            "created_time": 1766338190,
            "page_id": "123456789012345"
          }
        }
      ]
    }
  ]
}`}],
 diagrama: {tipo:"fluxo", titulo:"Mapeamento entre sistemas", nos:[["JSON de entrada","formulário/webhook"],["Parse","texto → objeto"],["Validar","contrato (schema)"],["Transformar","renomear, normalizar, converter"],["Stringify","objeto → texto"],["JSON de saída","formato do CRM/API"]]},
 demo: {
  intro: "Do webhook do formulário ao corpo exigido pelo CRM.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Webhook · Corpo recebido", campos:[["full_name","\"maria teste\""],["phone_number","\"+55 27 99999-0000\""],["o_que_procura","\"Implante\""],["utm_campaign","\"sorriso_leads_tofu_202612\""]], narracao:"JSON do formulário."},
   {tela:"Contrato de saída (CRM)", campos:[["properties.firstname","string, obrigatório"],["properties.phone","string, ^55\\d{10,11}$, obrigatório",true],["properties.interesse","enum: implante | alinhador | outro"],["properties.utm_campaign","string"]], narracao:"O contrato diz exatamente o que o CRM aceita."},
   {tela:"node Code · Transformação", campos:[["Saída","{ properties: { firstname: 'Maria', lastname: 'Teste', phone: '5527999990000', interesse: 'implante', utm_campaign: '...' } }",true]], narracao:"Renomear, normalizar e aninhar conforme o contrato."},
   {tela:"Validação antes do envio", campos:[["Telefone","✓"],["Interesse","✓"],["Resultado","Enviar ao CRM"]], narracao:"Se falhar, o item vai para revisão em vez de quebrar o fluxo."}
  ],
  videos: [{t:"MDN — Trabalhando com JSON", url:"https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Objects/JSON", nota:"Referência"},{t:"JSON Schema — guia introdutório", url:"https://json-schema.org/learn/getting-started-step-by-step", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — A vírgula que derrubou a integração", html:`<pre>{ "nome": "Ana", "telefone": "5527999990000", }   ← vírgula final: JSON inválido</pre><p>Um template de corpo montado à mão no Make tinha vírgula sobrando quando o último campo vinha vazio. Solução: montar o objeto e usar JSON.stringify (ou a função equivalente da ferramenta) em vez de concatenar texto.</p>`},
  {t:"Exemplo 2 — ID que mudou sozinho", html:`<p>Um ID de 18 dígitos tratado como número em JavaScript (<code>120210000000000001</code>) virou <code>120210000000000000</code> (perda de precisão acima de 2<sup>53</sup>). IDs longos devem ser tratados como texto.</p>`},
  {t:"Exemplo 3 — Contrato documentado", html:`<table><tr><th>Campo</th><th>Tipo</th><th>Obrig.</th><th>Exemplo</th><th>Origem</th></tr><tr><td>telefone</td><td>string</td><td>sim</td><td>5527999990000</td><td>formulário (normalizado)</td></tr><tr><td>servico</td><td>enum</td><td>sim</td><td>implante</td><td>pergunta 1</td></tr><tr><td>utm_campaign</td><td>string</td><td>não</td><td>sorriso_leads_tofu_202612</td><td>campo oculto</td></tr><tr><td>fbc</td><td>string</td><td>não</td><td>fb.1.1766...</td><td>cookie _fbc</td></tr></table>`}
 ],
 guiada: {
  intro: "Use o validador da aba Fundamentos e o console abaixo.",
  labs: [{n:"js", h:170, code:`const texto = '{"nome":"Ana","interesses":["implante"],"score":7}';\nconst obj = JSON.parse(texto);\nconsole.log(obj.interesses[0]);\nconsole.log(JSON.stringify({ ...obj, score: obj.score + 1 }, null, 2));`}],
  passos: [
   "No validador, extraia leadgen_id, ad_id e created_time do payload de exemplo.",
   "Introduza 3 erros (aspas simples, vírgula final, True maiúsculo), veja as mensagens e corrija.",
   "Escreva à mão o JSON de um lead com objeto aninhado de origem e array de interesses; valide.",
   "No console, faça parse de um JSON, altere um campo e gere a saída formatada.",
   "Monte a tabela de contrato (campo, tipo, obrigatório, exemplo, origem) para a integração formulário → CRM.",
   "Escreva o código que transforma o JSON do formulário no formato do CRM e teste no console."
  ],
  check: [
   "Valores extraídos com caminhos corretos",
   "Erros de sintaxe provocados e corrigidos",
   "JSON aninhado escrito e validado",
   "Parse/stringify praticados no console",
   "Contrato de dados documentado",
   "Transformação formulário → CRM funcionando"
  ]
 },
 independente: {
  cenario: "Você precisa integrar 3 entradas a um único formato interno de lead: (a) webhook do formulário do site (campos: nome, whatsapp, email, cidade, servico, utm_*); (b) lead do Lead Ads da Meta obtido pela API (field_data: [{name:'full_name', values:['...']}, {name:'phone_number', values:['...']}, {name:'o_que_procura', values:['...']}], ad_id, form_id, created_time ISO); (c) planilha exportada de um evento presencial (Nome, Celular, Interesse).",
  tarefa: "Defina o formato interno (contrato em tabela e um JSON Schema simples), escreva exemplos de JSON de entrada para as 3 fontes, o código JavaScript que converte cada uma para o formato interno (atenção ao field_data como array de pares) e rode no console com seus exemplos. Cole o contrato, o código e as saídas.",
  criterios: [
   "Contrato interno claro com tipos e obrigatoriedade",
   "JSON de entrada realista para as 3 fontes",
   "Conversão correta do field_data (array → objeto)",
   "Normalização e tratamento de campos ausentes",
   "IDs longos tratados como texto e datas com fuso"
  ],
  min: 650
 },
 ia: {
  intro: "IA é ótima para gerar JSON de exemplo e schemas — valide tudo no validador.",
  prompt: "Gere um JSON Schema (draft 2020-12) para um lead com: nome (string, obrigatório), telefone (string no formato 55 + DDD + número, obrigatório), email (opcional, formato email), servico (enum: implante, alinhador, outro), origem (objeto com utm_source, utm_medium, utm_campaign), criado_em (data-hora ISO). Depois gere 2 exemplos válidos e 2 inválidos explicando o erro de cada.",
  validar: [
   "Cole o schema e os exemplos no validador de JSON da aula: são JSON válidos?",
   "O padrão (pattern) do telefone aceita 10 e 11 dígitos após o 55?",
   "Os exemplos \"inválidos\" violam mesmo o schema pelo motivo indicado?"
  ],
  armadilha: "IAs às vezes geram JSON com comentários ou vírgulas finais (inválidos) e regex que não batem com o exemplo."
 },
 agencia: {
  intro: "Documente uma integração existente da agência (somente leitura).",
  tarefas: [
   "Escolha uma integração (formulário → CRM, Lead Ads → planilha).",
   "Capture um exemplo de payload com dados fictícios (ou anonimizados).",
   "Documente o contrato de entrada e de saída."
  ],
  entregavel: "documento de contrato de dados da integração."
 },
 erros: [
  ["Montar JSON concatenando texto", "Vírgulas e aspas quebram. Monte objeto e use JSON.stringify."],
  ["Aspas simples ou chaves sem aspas", "JSON exige aspas duplas."],
  ["IDs longos como número", "Perda de precisão. Use string."],
  ["Datas sem fuso", "Horários errados. Use ISO com fuso ou timestamp documentado."],
  ["JSON.parse sem try/catch", "Um payload inválido derruba o fluxo."]
 ],
 glossario: [
  ["JSON","JavaScript Object Notation: formato de texto para dados estruturados."],
  ["Objeto JSON","Conjunto de pares \"chave\": valor entre chaves."],
  ["Array JSON","Lista de valores entre colchetes."],
  ["Payload","Conteúdo (corpo) enviado em uma requisição ou webhook."],
  ["Caminho (path)","Endereço de um valor dentro do JSON (a.b[0].c)."],
  ["JSON.parse / JSON.stringify","Converter texto em objeto / objeto em texto."],
  ["Contrato de dados","Definição de campos, tipos e regras trocados entre sistemas."],
  ["JSON Schema","Padrão para descrever e validar a estrutura de um JSON."],
  ["ISO 8601","Formato padrão de data e hora (2026-12-21T14:30:00-03:00)."]
 ],
 materiais: [M4_DOCS.json, M4_DOCS.mdnjson, ["JSON Schema — primeiros passos","https://json-schema.org/learn/getting-started-step-by-step","Documentação oficial"]],
 quiz: [
  {n:1, q:"Qual destes é JSON válido?", o:["{nome: \"Ana\"}","{\"nome\": \"Ana\"}","{'nome': 'Ana'}","{\"nome\": \"Ana\",}"], c:1, e:"Chaves e textos com aspas duplas, sem vírgula final."},
  {n:2, q:"Em {\"a\":{\"b\":[{\"c\":5}]}}, qual o caminho para o 5?", o:["a.b.c","a.b[0].c","a[0].b.c","b[0].c"], c:1, e:"b é um array; o primeiro item tem c."},
  {n:1, q:"O que faz JSON.parse?", o:["Converte objeto em texto","Converte texto JSON em objeto (e falha se inválido)","Valida e-mail","Compacta o JSON"], c:1, e:"Por isso use try/catch."},
  {n:2, q:"Por que tratar IDs da Meta (18 dígitos) como string?", o:["São letras","Números acima de 2^53 perdem precisão em JavaScript","Exigência da LGPD","Para ocupar menos espaço"], c:1, e:"O ID mudaria silenciosamente."},
  {n:3, q:"field_data: [{name:'phone_number', values:['+55...']}]. Como obter o telefone?", o:["field_data.phone_number","field_data.find(f => f.name === 'phone_number').values[0]","field_data[0].phone_number","values.phone"], c:1, e:"É um array de pares nome/valores."},
  {n:2, q:"Para que serve um contrato de dados?", o:["Cobrar o cliente","Definir campos, tipos e obrigatoriedade trocados entre sistemas, permitindo validar e documentar","Criptografar","Aumentar a velocidade"], c:1, e:"Evita integrações frágeis."}
 ]
};

/* ============================ AULA 5 ============================ */
PA.lessons["m4-l5"] = {
 porque: "toda integração é uma conversa HTTP. Quando algo falha, a resposta está no método, na URL, nos cabeçalhos, no corpo ou no código de status. Quem lê HTTP resolve em minutos erros que outros passam dias \"testando\".",
 objetivos: [
  "Explicar o ciclo requisição → resposta e as partes de cada um.",
  "Usar os métodos GET, POST, PUT, PATCH e DELETE corretamente.",
  "Interpretar códigos de status (2xx, 3xx, 4xx, 5xx) e diagnosticar erros pelo status.",
  "Montar requisições com query string, cabeçalhos e corpo JSON, e testar com cliente HTTP, curl ou Postman/Insomnia."
 ],
 fundamentos: `
<h3>Anatomia</h3>
<pre>REQUISIÇÃO
POST https://api.exemplo.com/v1/contacts?source=site     ← método + URL (+ query string)
Content-Type: application/json                            ← cabeçalhos
Authorization: Bearer eyJhbGciOi...
                                                          ← linha em branco
{"nome":"Maria","telefone":"5527999990000"}               ← corpo

RESPOSTA
HTTP/1.1 201 Created                                      ← status
Content-Type: application/json
X-RateLimit-Remaining: 98
{"id":"c_123","created_at":"2026-12-21T14:30:00Z"}         ← corpo</pre>

<h3>Partes da URL</h3>
<pre>https://api.exemplo.com:443/v1/contacts/c_123?fields=nome,telefone&amp;limit=10#topo
└esquema┘└────host─────┘└porta┘└────caminho───────┘└──── query string ─────┘└fragmento┘</pre>
<p>Parâmetros de query são pares chave=valor separados por <code>&amp;</code>; caracteres especiais precisam de codificação (espaço → <code>%20</code>, <code>@</code> → <code>%40</code>). Em JavaScript: <code>encodeURIComponent()</code>.</p>

<h3>Métodos</h3>
<table><tr><th>Método</th><th>Intenção</th><th>Exemplo</th><th>Corpo?</th></tr>
<tr><td>GET</td><td>Ler</td><td>buscar contato</td><td>Não</td></tr>
<tr><td>POST</td><td>Criar / executar ação</td><td>criar lead, enviar evento CAPI</td><td>Sim</td></tr>
<tr><td>PUT</td><td>Substituir recurso inteiro</td><td>atualizar cadastro completo</td><td>Sim</td></tr>
<tr><td>PATCH</td><td>Atualizar parcialmente</td><td>mudar só a etapa</td><td>Sim</td></tr>
<tr><td>DELETE</td><td>Remover</td><td>excluir contato</td><td>Geralmente não</td></tr></table>
<p>GET, PUT e DELETE são <b>idempotentes</b> (repetir não muda o resultado final); POST normalmente não (repetir pode criar duplicados) — importante para retries (aula 6 e Módulo 5).</p>

<h3>Códigos de status</h3>
<table><tr><th>Faixa</th><th>Significado</th><th>Mais comuns</th></tr>
<tr><td>2xx</td><td>Sucesso</td><td>200 OK · 201 Created · 202 Accepted · 204 No Content</td></tr>
<tr><td>3xx</td><td>Redirecionamento</td><td>301/302 (mudou de endereço) · 304 Not Modified</td></tr>
<tr><td>4xx</td><td>Erro do cliente (você)</td><td>400 corpo inválido · 401 não autenticado · 403 sem permissão · 404 não encontrado · 409 conflito (duplicado) · 422 dados inválidos · 429 limite de requisições</td></tr>
<tr><td>5xx</td><td>Erro do servidor (eles)</td><td>500 erro interno · 502/503 indisponível · 504 tempo esgotado</td></tr></table>
<div class="callout"><p><b>Regra de diagnóstico:</b> 4xx → corrija sua requisição (não adianta repetir igual, exceto 429). 5xx e 429 → espere e tente de novo (retry com espera crescente).</p></div>

<h3>Cabeçalhos importantes</h3>
<ul>
<li><code>Content-Type</code>: formato do corpo enviado (<code>application/json</code>, <code>application/x-www-form-urlencoded</code>).</li>
<li><code>Accept</code>: formato desejado na resposta.</li>
<li><code>Authorization</code>: credencial (aula 7).</li>
<li><code>User-Agent</code>, <code>Idempotency-Key</code> (algumas APIs), cabeçalhos de rate limit na resposta.</li>
</ul>

<h3>Ferramentas para testar</h3>
<ul>
<li>O <b>cliente HTTP</b> desta aula (APIs públicas que permitem navegador/CORS).</li>
<li><b>curl</b> no terminal: <code>curl -X POST https://api... -H "Content-Type: application/json" -d '{"a":1}'</code>.</li>
<li><b>Postman</b> ou <b>Insomnia</b> (gratuitos): coleções, variáveis de ambiente, histórico.</li>
<li>O node <b>HTTP Request</b> do n8n (aceita importar comandos curl).</li>
</ul>`,
 funcionamento: `
<h3>O que acontece numa requisição</h3>
<ol><li><b>DNS</b>: o nome (api.exemplo.com) vira um endereço IP.</li><li><b>Conexão TCP + TLS</b> (HTTPS): canal criptografado com certificado verificado.</li><li>Envio da requisição.</li><li>Servidor processa (autenticação, validação, banco de dados).</li><li>Resposta com status, cabeçalhos e corpo.</li></ol>
<p>Cada etapa tem um tipo de erro: DNS (\"host não encontrado\"), TLS (\"certificado inválido\"), tempo esgotado (timeout), status 4xx/5xx.</p>
<h3>HTTPS</h3>
<p>Credenciais e dados pessoais só devem trafegar por HTTPS. Nunca desative a verificação de certificado para \"fazer funcionar\".</p>
<h3>CORS (por que algumas APIs não funcionam no navegador)</h3>
<p>Navegadores bloqueiam chamadas de uma página para outro domínio, a menos que a API autorize (cabeçalho <code>Access-Control-Allow-Origin</code>). Isso é proteção do navegador, não da API: a mesma chamada funciona no curl, no Postman e no n8n (servidor). Por isso tokens e integrações reais rodam no servidor/automação, não no JavaScript do site.</p>`,
 labsFund: [{n:"http", method:"GET", url:"https://viacep.com.br/ws/29160000/json/"}],
 diagrama: {tipo:"fluxo", titulo:"Ciclo de uma requisição HTTPS", nos:[["Cliente","n8n / navegador / curl"],["DNS","nome → IP"],["TLS","canal seguro"],["Requisição","método, URL, cabeçalhos, corpo"],["Servidor","autentica, valida, processa"],["Resposta","status + cabeçalhos + corpo"]]},
 demo: {
  intro: "Diagnóstico de erros HTTP numa integração com CRM.",
  ambiente: "Cliente HTTP / n8n (simulado)",
  passos: [
   {tela:"POST /v1/contacts", campos:[["Status","400 Bad Request"],["Corpo","{\"error\":\"Invalid JSON\"}",true],["Causa","Corpo com vírgula final"]], narracao:"400: a requisição está malformada. Corrigir o corpo."},
   {tela:"POST /v1/contacts (corrigido)", campos:[["Status","401 Unauthorized"],["Causa","Cabeçalho Authorization ausente",true]], narracao:"401: falta credencial ou é inválida."},
   {tela:"POST /v1/contacts (com token)", campos:[["Status","409 Conflict"],["Corpo","{\"error\":\"Contact with this phone already exists\",\"id\":\"c_77\"}",true]], narracao:"409: contato duplicado. Em vez de criar, use PATCH no c_77."},
   {tela:"PATCH /v1/contacts/c_77", campos:[["Corpo","{\"etapa\":\"novo_lead\",\"utm_campaign\":\"...\"}"],["Status","200 OK",true]], narracao:"Atualização parcial com sucesso."},
   {tela:"Pico de leads", campos:[["Status","429 Too Many Requests"],["Cabeçalho","Retry-After: 10",true],["Ação","Esperar 10 s e tentar novamente"]], narracao:"429: limite de requisições. Respeite o Retry-After."}
  ],
  videos: [{t:"MDN — Visão geral do HTTP", url:"https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Overview", nota:"Referência"},{t:"MDN — Códigos de status HTTP", url:"https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status", nota:"Referência"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Content-Type esquecido", html:`<p>A API respondia 415 (Unsupported Media Type) — o corpo era JSON, mas o cabeçalho <code>Content-Type: application/json</code> não foi enviado. Uma linha resolveu.</p>`},
  {t:"Exemplo 2 — Repetir POST criou duplicados", html:`<p>Um retry automático reenviava POST quando a resposta demorava (timeout), mas o servidor já tinha criado o contato. Resultado: duplicados. Soluções: buscar antes de criar, usar \"upsert\" da API ou chave de idempotência (aula 6).</p>`},
  {t:"Exemplo 3 — Query string codificada", html:`<pre>?email=maria+teste@exemplo.com      ✗ (+ vira espaço)
?email=maria%2Bteste%40exemplo.com ✓ encodeURIComponent("maria+teste@exemplo.com")</pre>`}
 ],
 guiada: {
  intro: "Faça requisições reais com o cliente HTTP (aba Fundamentos) e o abaixo. As APIs usadas são públicas e de teste.",
  labs: [{n:"http", method:"POST", url:"https://jsonplaceholder.typicode.com/posts", headers:'{"Content-Type":"application/json; charset=UTF-8"}', body:'{\n  "title": "lead de teste",\n  "body": "nome: Maria Teste",\n  "userId": 1\n}'}],
  passos: [
   "Consulte 3 CEPs no ViaCEP (aba Fundamentos) e um CEP inexistente; anote status e corpo de cada um.",
   "Envie o POST de teste acima ao JSONPlaceholder e anote o status (201) e o id retornado.",
   "Faça um GET em https://jsonplaceholder.typicode.com/posts/1 e um GET em /posts/99999; compare os status.",
   "Envie um POST com JSON inválido no corpo e observe a resposta.",
   "Instale o Postman ou Insomnia (ou use curl) e reproduza 2 das requisições; salve-as numa coleção.",
   "Monte sua tabela de diagnóstico por status (status → causa provável → ação)."
  ],
  check: [
   "Consultas ao ViaCEP feitas e anotadas",
   "POST de teste com 201 recebido",
   "GETs com 200 e 404 comparados",
   "Comportamento com JSON inválido observado",
   "Requisições reproduzidas em Postman/Insomnia/curl",
   "Tabela de diagnóstico por status criada"
  ]
 },
 independente: {
  cenario: "Uma integração fictícia entre um formulário e um CRM está falhando de formas diferentes ao longo do dia (log simplificado): 08:02 POST /contacts → 201; 09:15 POST /contacts → 400 \"phone must be a string\"; 10:30 POST /contacts → 409 \"duplicate\"; 11:00 POST /contacts → 401 \"token expired\"; 14:10 POST /contacts → 503 após 30 s; 14:11 mesma requisição reenviada → 201, mas o contato aparece duplicado no CRM; 18:40 POST /contacts → 429 com Retry-After: 60.",
  tarefa: "Para cada linha, explique a causa provável, se o problema está do seu lado ou do servidor, se faz sentido repetir a requisição, e a correção definitiva. Depois proponha as regras gerais de tratamento de erros da integração (quando repetir, quantas vezes, com que espera, quando alertar um humano, como evitar duplicados).",
  criterios: [
   "Interpretação correta de 400, 401, 409, 429 e 503",
   "Explica o duplicado pós-timeout (POST não idempotente)",
   "Distingue erros que não devem ser repetidos (4xx) dos transitórios (429/5xx)",
   "Propõe retry com espera crescente e limite, respeitando Retry-After",
   "Propõe prevenção de duplicados (busca/upsert/idempotência) e alertas"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para traduzir comandos curl e explicar respostas.",
  prompt: "Explique, linha por linha, este comando curl e o que cada cabeçalho faz. Depois converta para (1) fetch em JavaScript e (2) a configuração equivalente no node HTTP Request do n8n. Comando: curl -X POST \"https://graph.facebook.com/v21.0/123/events\" -H \"Content-Type: application/json\" -d '{\"data\":[{\"event_name\":\"Lead\",\"event_time\":1766338200,\"action_source\":\"website\"}],\"access_token\":\"SEU_TOKEN\"}'",
  validar: [
   "A conversão para fetch mantém método, cabeçalho e corpo idênticos?",
   "A IA alertou que o token não deve ficar no código do site (só no servidor/credencial)?",
   "Confira na documentação da API de Conversões se o token pode ir no corpo ou na query (ambos existem) e qual a versão atual da Graph API."
  ],
  armadilha: "Nunca cole tokens reais em ferramentas de IA. Use sempre \"SEU_TOKEN\" como placeholder."
 },
 agencia: {
  intro: "Analise os erros de uma integração da agência (com autorização).",
  tarefas: [
   "Abra o histórico de execuções de uma automação (n8n/Make/Zapier).",
   "Classifique as falhas por status HTTP.",
   "Proponha o tratamento adequado para cada tipo."
  ],
  entregavel: "relatório de falhas por status com plano de tratamento."
 },
 erros: [
  ["Repetir requisições com erro 4xx", "O erro é da requisição; repetir igual falha igual. Corrija."],
  ["Retry de POST sem proteção", "Cria duplicados. Use busca/upsert/idempotência."],
  ["Esquecer Content-Type", "API não entende o corpo (400/415)."],
  ["Query string sem codificação", "Caracteres especiais quebram valores."],
  ["Testar integrações com dados reais de clientes", "Use dados fictícios e ambientes de teste."]
 ],
 glossario: [
  ["HTTP","Protocolo de comunicação requisição/resposta da web."],
  ["Método HTTP","Verbo da requisição: GET, POST, PUT, PATCH, DELETE."],
  ["Status code","Código numérico do resultado (200, 404, 500...)."],
  ["Cabeçalho (header)","Metadado da requisição/resposta (Content-Type, Authorization)."],
  ["Corpo (body)","Conteúdo enviado/recebido (geralmente JSON)."],
  ["Query string","Parâmetros na URL após o ?."],
  ["Idempotência","Repetir a operação não muda o resultado final."],
  ["CORS","Regra do navegador que controla chamadas entre domínios."],
  ["Timeout","Tempo máximo de espera por uma resposta."],
  ["curl","Ferramenta de linha de comando para requisições HTTP."]
 ],
 materiais: [M4_DOCS.mdnhttp, M4_DOCS.mdnstatus, M4_DOCS.mdnfetch, M4_DOCS.viacep, M4_DOCS.jsonph, ["Postman","https://www.postman.com","Ferramenta"], ["Insomnia","https://insomnia.rest","Ferramenta"]],
 quiz: [
  {n:1, q:"Qual método atualiza apenas alguns campos de um recurso?", o:["GET","PUT","PATCH","DELETE"], c:2, e:"PATCH é atualização parcial; PUT substitui o recurso inteiro."},
  {n:1, q:"O que significa o status 401?", o:["Não encontrado","Não autenticado (credencial ausente ou inválida)","Erro do servidor","Sucesso"], c:1, e:"403 é autenticado mas sem permissão."},
  {n:2, q:"Recebeu 503. O que fazer?", o:["Corrigir o corpo","Esperar e tentar de novo com espera crescente","Desistir para sempre","Trocar o método para GET"], c:1, e:"5xx costuma ser transitório."},
  {n:2, q:"Recebeu 422 \"telefone inválido\". Repetir a mesma requisição resolve?", o:["Sim","Não; corrija os dados","Só à noite","Só com PUT"], c:1, e:"4xx indica problema na requisição."},
  {n:3, q:"Após timeout, o retry de um POST criou contato duplicado. Por quê?", o:["Bug do CRM","O servidor processou a primeira requisição mesmo sem a resposta chegar; POST não é idempotente","O token expirou","CORS"], c:1, e:"Proteja com busca/upsert/idempotência."},
  {n:2, q:"Uma chamada funciona no Postman mas falha no JavaScript do site com erro de CORS. Explicação?", o:["A API está fora do ar","O navegador bloqueia chamadas entre domínios não autorizadas pela API; servidores não têm essa restrição","O token está errado","O método está errado"], c:1, e:"CORS é regra do navegador."},
  {n:1, q:"Qual cabeçalho informa que o corpo é JSON?", o:["Accept: text/html","Content-Type: application/json","Authorization: JSON","User-Agent: json"], c:1, e:"Content-Type descreve o corpo enviado."}
 ]
};

/* ============================ AULA 6 ============================ */
PA.lessons["m4-l6"] = {
 porque: "toda ferramenta de marketing tem uma API: Meta, Google, CRMs, WhatsApp, planilhas, ERPs. Saber ler documentação e lidar com paginação, limites e erros é o que permite integrar qualquer coisa — mesmo quando não existe um node pronto no n8n.",
 objetivos: [
  "Ler a documentação de uma API: base URL, autenticação, recursos, endpoints, parâmetros, exemplos e limites.",
  "Lidar com paginação por página/offset e por cursor.",
  "Respeitar rate limits com espera e backoff exponencial com jitter.",
  "Tratar erros, versionamento e idempotência (upsert, chaves de idempotência)."
 ],
 fundamentos: `
<h3>REST em uma frase</h3>
<p>Uma API REST expõe <b>recursos</b> (contatos, negócios, campanhas) em URLs, e você usa os <b>métodos HTTP</b> para operar sobre eles:</p>
<pre>GET    /v3/contacts            → listar
GET    /v3/contacts/123        → ler um
POST   /v3/contacts            → criar
PATCH  /v3/contacts/123        → atualizar parte
DELETE /v3/contacts/123        → excluir
GET    /v3/contacts/123/deals  → recursos relacionados</pre>

<h3>Como ler uma documentação (checklist)</h3>
<ol>
<li><b>Base URL</b> e <b>versão</b> (ex.: <code>https://api.exemplo.com/v3</code>).</li>
<li><b>Autenticação</b>: tipo (API key, Bearer, OAuth), onde vai (cabeçalho/query) e escopos (aula 7).</li>
<li><b>Endpoint</b> desejado: método, caminho, parâmetros obrigatórios e opcionais.</li>
<li><b>Exemplo de requisição e resposta</b> (copie e teste com dados fictícios).</li>
<li><b>Paginação</b>, <b>filtros</b> e <b>ordenação</b>.</li>
<li><b>Limites</b> (rate limit) e cotas.</li>
<li><b>Erros</b> possíveis e formato do corpo de erro.</li>
<li><b>Webhooks</b> disponíveis (aula 8) e ambiente de testes (sandbox).</li>
<li><b>Changelog</b> e política de descontinuação de versões.</li>
</ol>

<h3>Paginação</h3>
<table><tr><th>Tipo</th><th>Como funciona</th><th>Exemplo</th></tr>
<tr><td>Página/offset</td><td>Você pede página N com tamanho M</td><td><code>?page=2&amp;per_page=100</code> ou <code>?offset=100&amp;limit=100</code></td></tr>
<tr><td>Cursor</td><td>A resposta traz um marcador para a próxima página</td><td><code>{"data":[...],"paging":{"next":"https://...&amp;after=QVFI..."}}</code> (Graph API da Meta)</td></tr></table>
<p>Regra: continue pedindo enquanto houver \"próxima\". Cursor é mais robusto quando os dados mudam durante a leitura.</p>
<pre>let url = "https://api.exemplo.com/v1/leads?limit=100";
const todos = [];
while (url) {
  const r = await fetch(url, { headers });
  const j = await r.json();
  todos.push(...j.data);
  url = j.paging?.next || null;   // cursor
}</pre>

<h3>Rate limits</h3>
<p>APIs limitam requisições por tempo (ex.: 100/10 s) ou por cota/uso. Sinais: status <b>429</b>, cabeçalhos como <code>Retry-After</code>, <code>X-RateLimit-Remaining</code>, ou cabeçalhos próprios (a Meta usa cabeçalhos de uso por app/conta). Estratégias:</p>
<ul>
<li>Processar em <b>lotes</b> com pausa (n8n: Loop + Wait).</li>
<li><b>Backoff exponencial</b>: esperar 1 s, 2 s, 4 s, 8 s... entre tentativas, com <b>jitter</b> (aleatoriedade) para evitar que muitas execuções tentem ao mesmo tempo; respeitar <code>Retry-After</code> quando existir; limite máximo de tentativas.</li>
<li>Usar endpoints em <b>lote</b> (batch) quando a API oferece.</li>
<li>Cache para leituras repetidas.</li>
</ul>

<h3>Idempotência e upsert</h3>
<ul>
<li><b>Buscar antes de criar</b>: GET por telefone/e-mail; se existir, PATCH; senão, POST.</li>
<li><b>Upsert</b>: endpoint que cria ou atualiza por uma chave única (muitos CRMs oferecem).</li>
<li><b>Chave de idempotência</b>: cabeçalho (ex.: <code>Idempotency-Key</code>) com ID único da operação; o servidor ignora repetições. Nem toda API oferece.</li>
</ul>

<h3>Versionamento</h3>
<p>APIs evoluem por versões (<code>/v3/</code>, <code>v21.0</code> na Graph API). Versões antigas são descontinuadas. Fixe a versão nas integrações, acompanhe o changelog e planeje migrações — integrações \"param do nada\" frequentemente por versão descontinuada.</p>`,
 funcionamento: `
<h3>Backoff exponencial com jitter</h3>
<pre>async function comRetry(fn, max = 5) {
  for (let tentativa = 0; tentativa &lt; max; tentativa++) {
    const r = await fn();
    if (r.ok) return r;
    if (r.status !== 429 &amp;&amp; r.status &lt; 500) return r;        // 4xx: não repetir
    const retryAfter = Number(r.headers.get("Retry-After"));
    const base = retryAfter ? retryAfter * 1000 : 1000 * 2 ** tentativa;
    const espera = base + Math.random() * 500;                // jitter
    await new Promise(res =&gt; setTimeout(res, espera));
  }
  throw new Error("Falhou após " + max + " tentativas");
}</pre>
<h3>Por que jitter?</h3>
<p>Se 50 execuções falham juntas e todas esperam exatamente 2 s, todas voltam juntas e falham de novo (efeito manada). A aleatoriedade espalha as tentativas.</p>
<h3>Consistência eventual</h3>
<p>Em muitas APIs, um recurso criado pode demorar alguns segundos para aparecer em buscas. Buscar logo após criar pode não encontrar — outro motivo para usar upsert ou guardar o ID retornado.</p>`,
 labsFund: [{n:"js", h:330, code:`// Simulação de paginação por cursor + rate limit com backoff (sem internet)
const paginas = { null: { data: [1,2,3], next: "c1" }, c1: { data: [4,5,6], next: "c2" }, c2: { data: [7], next: null } };
let chamadas = 0;
async function apiFalsa(cursor) {
  chamadas++;
  if (chamadas === 2) return { ok: false, status: 429, retryAfter: 1 };   // simula limite
  return { ok: true, status: 200, json: paginas[cursor] };
}
async function comRetry(fn, max = 4) {
  for (let t = 0; t < max; t++) {
    const r = await fn();
    if (r.ok) return r;
    if (r.status !== 429 && r.status < 500) throw new Error("Erro " + r.status + " — não repetir");
    const espera = (r.retryAfter ? r.retryAfter * 1000 : 500 * 2 ** t) + Math.random() * 200;
    console.log("Status", r.status, "→ aguardando", Math.round(espera), "ms (tentativa", t + 1, ")");
    await new Promise(res => setTimeout(res, espera));
  }
  throw new Error("Esgotou tentativas");
}
let cursor = null; const todos = [];
do {
  const r = await comRetry(() => apiFalsa(cursor));
  todos.push(...r.json.data);
  cursor = r.json.next;
} while (cursor);
console.log("Registros:", todos, "· chamadas:", chamadas);`}],
 diagrama: {tipo:"fluxo", titulo:"Leitura robusta de uma API", nos:[["Documentação","auth, endpoint, limites"],["Requisição","página/cursor"],["Resposta","2xx? → acumula"],["429/5xx","backoff + jitter"],["Próxima página","até não haver next"],["Resultado","dados completos + log"]]},
 demo: {
  intro: "Leitura da documentação e integração com paginação por cursor (Graph API da Meta, simplificado).",
  ambiente: "Documentação + n8n (simulado)",
  passos: [
   {tela:"Documentação · Endpoint", campos:[["GET","/{form-id}/leads"],["Autenticação","Token de acesso da Página (usuário do sistema)"],["Paginação","Cursor: paging.cursors.after / paging.next",true],["Limites","Por app e conta; cabeçalhos de uso na resposta"]], narracao:"Antes de tudo, a documentação: endpoint, autenticação, paginação e limites."},
   {tela:"Resposta · Página 1", campos:[["data","[ 25 leads ]"],["paging.next","https://graph.facebook.com/vXX.X/{form-id}/leads?after=QVFIUk...",true]], narracao:"Há próxima página: continuar."},
   {tela:"n8n · HTTP Request · Paginação", campos:[["Modo","Atualizar URL a cada requisição"],["Próxima URL","{{ $response.body.paging.next }}"],["Parar quando","paging.next estiver vazio",true],["Intervalo entre requisições","500 ms"]], narracao:"O node HTTP Request do n8n tem paginação embutida."},
   {tela:"Tratamento de falhas", campos:[["Retry on fail","3 tentativas, espera 5 s"],["429","Respeitar espera"],["Erro definitivo","Enviar para Error Workflow"]], narracao:"Robustez configurada antes de ativar."}
  ],
  videos: [{t:"Graph API da Meta — paginação", url:"https://developers.facebook.com/docs/graph-api/results", nota:"Documentação técnica oficial"},{t:"n8n — HTTP Request (paginação)", url:"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Só os primeiros 100", html:`<p>Um relatório de leads mostrava exatamente 100 leads todo mês. A integração lia só a primeira página. Implementada a paginação, apareceram 347.</p>`},
  {t:"Exemplo 2 — A integração que parou em fevereiro", html:`<p>Uma automação usava uma versão antiga de API que foi descontinuada; as chamadas passaram a retornar erro de versão. Plano: versões fixadas e anotadas na documentação interna, revisão trimestral do changelog das APIs usadas.</p>`},
  {t:"Exemplo 3 — Upsert", html:`<pre>// pseudo — muitos CRMs têm endpoint de upsert por chave única
POST /contacts/upsert
{ "idProperty": "phone", "phone": "5527999990000", "etapa": "novo_lead" }
→ cria se não existe, atualiza se existe: retry seguro, sem duplicados</pre>`}
 ],
 guiada: {
  intro: "Pratique com o simulador (aba Fundamentos) e com APIs públicas.",
  labs: [{n:"http", method:"GET", url:"https://jsonplaceholder.typicode.com/posts?_page=2&_limit=5"}],
  passos: [
   "Rode a simulação de paginação + backoff da aba Fundamentos; altere para falhar 2 vezes seguidas e observe as esperas.",
   "No cliente HTTP acima, pagine os posts (_page=1, 2, 3) e anote quantos itens vêm por página.",
   "Escolha a documentação de uma API que você vai usar (HubSpot, Meta Graph, Google Ads, WhatsApp Cloud API ou ViaCEP) e preencha o checklist de 9 itens.",
   "Escreva o pseudocódigo de \"buscar antes de criar\" (ou upsert) para contatos.",
   "Defina sua política padrão de retry (tentativas, espera, jitter, quando alertar)."
  ],
  check: [
   "Simulação de backoff alterada e executada",
   "Paginação testada em API pública",
   "Checklist de documentação preenchido para uma API",
   "Pseudocódigo de busca/upsert escrito",
   "Política de retry definida"
  ]
 },
 independente: {
  cenario: "Você precisa construir uma rotina diária que copia, para uma planilha, todos os negócios (deals) atualizados nas últimas 24 h em um CRM fictício. Documentação resumida: GET /v3/deals?updated_since=ISO&limit=100&after=CURSOR (máx. 100 por página; resposta {results:[...], paging:{next:{after:'...'}}}); limite de 100 requisições a cada 10 s por conta; erros: 401 token inválido, 429 com Retry-After, 5xx ocasionais. A planilha deve ser atualizada sem duplicar negócios que já existem (chave: deal id).",
  tarefa: "Escreva o pseudocódigo/JavaScript da rotina completa: montagem da URL (com codificação da data), laço de paginação por cursor, tratamento de erros (o que repete, o que alerta), controle de ritmo, upsert na planilha pela chave e o log da execução. Rode no console uma versão simulada (como na aba Fundamentos) com 3 páginas e um 429.",
  criterios: [
   "Paginação por cursor correta até o fim",
   "Data em ISO codificada na URL",
   "Retry só para 429/5xx com backoff e Retry-After; 401 gera alerta",
   "Upsert por id evitando duplicados",
   "Versão simulada executada e saída colada"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para resumir documentação — e confira na fonte.",
  prompt: "Resuma a documentação da API [cole o link ou trecho da documentação oficial que você escolheu]: base URL, autenticação, endpoint para criar/atualizar contatos, paginação, limites de requisição, formato de erros e se existe upsert ou chave de idempotência. Indique onde na documentação está cada informação.",
  validar: [
   "Abra cada trecho citado e confirme. A IA inventou algum endpoint ou parâmetro?",
   "Os limites de requisição estão atualizados?",
   "Registre no seu checklist apenas o que confirmou."
  ],
  armadilha: "IAs \"completam\" documentação com endpoints plausíveis que não existem. Só confie no que você verificou na fonte."
 },
 agencia: {
  intro: "Mapeie as APIs usadas pela agência.",
  tarefas: [
   "Liste as ferramentas usadas (CRM, Ads, WhatsApp, planilhas) e se têm API.",
   "Para 2 delas, preencha o checklist de documentação.",
   "Anote versões em uso e datas de descontinuação conhecidas."
  ],
  entregavel: "inventário de APIs da agência com checklists."
 },
 erros: [
  ["Ler só a primeira página", "Dados incompletos. Pagine até não haver próxima."],
  ["Retry imediato e infinito", "Agrava o rate limit. Backoff, jitter e limite de tentativas."],
  ["Ignorar Retry-After", "Bloqueios mais longos. Respeite a espera indicada."],
  ["Criar sem verificar existência", "Duplicados. Busca, upsert ou idempotência."],
  ["Não fixar/acompanhar versão", "Integrações quebram na descontinuação."]
 ],
 glossario: [
  ["API REST","Interface que expõe recursos via URLs e métodos HTTP."],
  ["Endpoint","Combinação de método e caminho de um recurso da API."],
  ["Paginação","Divisão de resultados em páginas (offset ou cursor)."],
  ["Cursor","Marcador da posição para buscar a próxima página."],
  ["Rate limit","Limite de requisições por período."],
  ["Backoff exponencial","Espera crescente entre tentativas (1, 2, 4, 8 s...)."],
  ["Jitter","Aleatoriedade adicionada à espera para evitar tentativas simultâneas."],
  ["Upsert","Operação que cria ou atualiza conforme a existência da chave."],
  ["Chave de idempotência","Identificador que impede que repetições gerem efeito duplicado."],
  ["Changelog","Registro de mudanças e descontinuações de uma API."]
 ],
 materiais: [["Graph API — resultados paginados","https://developers.facebook.com/docs/graph-api/results","Documentação técnica oficial"], ["n8n — HTTP Request","https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/","Documentação oficial"], M4_DOCS.mdnstatus, M4_DOCS.jsonph],
 quiz: [
  {n:1, q:"Em paginação por cursor, quando parar?", o:["Depois de 10 páginas","Quando a resposta não trouxer próxima página/cursor","Quando der erro 200","Nunca"], c:1, e:"O cursor nulo indica o fim."},
  {n:2, q:"Recebeu 429 com Retry-After: 30. O que fazer?", o:["Tentar imediatamente","Esperar 30 s e tentar de novo","Desistir","Trocar o token"], c:1, e:"Respeite a espera indicada pelo servidor."},
  {n:2, q:"Para que serve o jitter no backoff?", o:["Aumentar a velocidade","Espalhar as tentativas e evitar que muitas execuções tentem ao mesmo tempo","Criptografar","Paginar"], c:1, e:"Evita o efeito manada."},
  {n:1, q:"O que é upsert?", o:["Excluir e recriar","Criar se não existe ou atualizar se existe, pela chave","Somente atualizar","Somente criar"], c:1, e:"Ideal para retries seguros."},
  {n:3, q:"Um relatório sempre mostra exatamente 100 registros. Hipótese mais provável?", o:["Coincidência","A integração não está paginando","O CRM tem 100 leads","Rate limit"], c:1, e:"Limite de página sem paginação."},
  {n:2, q:"Qual é o primeiro item a verificar numa documentação de API?", o:["Cores","Base URL, versão e autenticação","Preço do plano","Logotipo"], c:1, e:"Sem isso nenhuma chamada funciona."}
 ]
};
