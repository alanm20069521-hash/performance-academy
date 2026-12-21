// Módulo 4 — Fundamentos Técnicos · Aulas 1 a 3
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

const M4_DOCS = {
  mdnjs: ["Guia de JavaScript (MDN, em português)", "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide", "Documentação de referência"],
  mdnstr: ["String — métodos (MDN)", "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String", "Documentação de referência"],
  mdnarr: ["Array — métodos (MDN)", "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array", "Documentação de referência"],
  mdnjson: ["Trabalhando com JSON (MDN)", "https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Objects/JSON", "Documentação de referência"],
  json: ["JSON.org (especificação, em português)", "https://www.json.org/json-pt.html", "Especificação"],
  mdnhttp: ["HTTP (MDN, em português)", "https://developer.mozilla.org/pt-BR/docs/Web/HTTP", "Documentação de referência"],
  mdnstatus: ["Códigos de status HTTP (MDN)", "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status", "Documentação de referência"],
  mdnfetch: ["Usando Fetch (MDN)", "https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch", "Documentação de referência"],
  oauth: ["OAuth 2.0", "https://oauth.net/2/", "Especificação e guias"],
  googleoauth: ["Google — Usar OAuth 2.0 para acessar APIs do Google", "https://developers.google.com/identity/protocols/oauth2", "Documentação técnica oficial"],
  postgres: ["Tutorial do PostgreSQL", "https://www.postgresql.org/docs/current/tutorial.html", "Documentação oficial"],
  supabase: ["Documentação do Supabase", "https://supabase.com/docs", "Documentação oficial"],
  git: ["Pro Git (livro gratuito em português)", "https://git-scm.com/book/pt-br/v2", "Livro oficial"],
  github: ["GitHub Docs (em português)", "https://docs.github.com/pt", "Documentação oficial"],
  owasp: ["OWASP Top 10 (riscos de segurança em aplicações web)", "https://owasp.org/www-project-top-ten/", "Referência de segurança"],
  lgpd: ["LGPD — Lei 13.709/2018", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", "Legislação"],
  anpd: ["ANPD — Autoridade Nacional de Proteção de Dados", "https://www.gov.br/anpd", "Órgão oficial"],
  n8nexpr: ["n8n — expressões e node Code", "https://docs.n8n.io/code/", "Documentação oficial"],
  viacep: ["ViaCEP — API pública de CEP (ótima para praticar)", "https://viacep.com.br", "API pública"],
  jsonph: ["JSONPlaceholder — API falsa para testes", "https://jsonplaceholder.typicode.com", "API de testes"]
};

/* ============================ AULA 1 ============================ */
PA.lessons["m4-l1"] = {
 porque: "automação é lógica antes de ser ferramenta. Quem decompõe um processo em passos, decisões e casos de borda constrói workflows que funcionam na primeira vez; quem pula essa etapa constrói fluxos que quebram com o primeiro lead fora do padrão.",
 prereq: "nenhum. Esta aula é o ponto de partida técnico da formação.",
 objetivos: [
  "Decompor um processo de marketing em entrada → processamento → saída.",
  "Escrever pseudocódigo com sequência, decisão (se/senão) e repetição (para cada).",
  "Desenhar fluxogramas de automações, incluindo os caminhos de erro.",
  "Listar casos de borda e definir o comportamento esperado para cada um."
 ],
 fundamentos: `
<h3>O que é um algoritmo</h3>
<p>Um algoritmo é uma sequência finita de passos sem ambiguidade para resolver um problema. Uma receita de bolo é um algoritmo; \"distribuir leads entre vendedores\" também precisa ser um. Computadores (e o n8n, o Make, o CRM) só executam o que foi descrito de forma <b>precisa</b>: \"mandar o lead para o vendedor certo\" não é preciso; \"se a cidade é Serra, enviar para Ana; senão, para Bruno\" é.</p>

<h3>Entrada → processamento → saída</h3>
<table><tr><th>Etapa</th><th>Pergunta</th><th>Exemplo (lead de formulário)</th></tr>
<tr><td>Entrada</td><td>Que dados chegam, em que formato, de onde?</td><td>Nome, telefone, cidade, serviço, UTMs — via webhook, em JSON</td></tr>
<tr><td>Processamento</td><td>Que transformações e decisões?</td><td>Validar telefone, normalizar, verificar duplicidade, pontuar, escolher vendedor</td></tr>
<tr><td>Saída</td><td>O que é produzido, para onde?</td><td>Contato no CRM, mensagem no WhatsApp do vendedor, evento na API de Conversões</td></tr></table>

<h3>As três estruturas fundamentais</h3>
<ol>
<li><b>Sequência</b>: um passo depois do outro.</li>
<li><b>Decisão</b> (condicional): <code>SE</code> condição <code>ENTÃO</code> faça A <code>SENÃO</code> faça B.</li>
<li><b>Repetição</b> (laço): <code>PARA CADA</code> item da lista, faça algo; ou <code>ENQUANTO</code> condição verdadeira, repita.</li>
</ol>
<p>Todo workflow de automação, por mais complexo, é uma combinação dessas três estruturas. No n8n: nodes em sequência, IF/Switch para decisão e processamento item a item (repetição) — você verá no Módulo 5.</p>

<h3>Pseudocódigo</h3>
<p>É escrever a lógica em português estruturado, antes de qualquer ferramenta:</p>
<pre>RECEBER lead
SE telefone vazio OU inválido ENTÃO
    marcar lead como "revisar"; AVISAR atendimento; PARAR
FIM SE
normalizar telefone para 55 + DDD + número
SE já existe contato com este telefone ENTÃO
    atualizar contato e registrar nova conversão
SENÃO
    criar contato
FIM SE
SE cidade em [Serra, Vitória] ENTÃO vendedor ← próximo do rodízio da Equipe Norte
SENÃO vendedor ← próximo do rodízio da Equipe Sul
ENVIAR mensagem ao vendedor; REGISTRAR horário de envio</pre>

<h3>Casos de borda</h3>
<p>São as entradas \"estranhas\" que quebram fluxos: telefone com 8 dígitos, cidade escrita \"serra\", \"SERRA\" ou \"Serra - ES\", nome vazio, e-mail com espaço, o mesmo lead enviado 2 vezes em 1 segundo, a API do CRM fora do ar, vendedor de férias. Profissionais listam os casos de borda <b>antes</b> de construir e definem o comportamento de cada um.</p>

<h3>Decomposição</h3>
<p>Problemas grandes viram vários pequenos. \"Automatizar o atendimento\" → (1) receber lead, (2) validar, (3) deduplicar, (4) pontuar, (5) distribuir, (6) notificar, (7) registrar, (8) tratar falhas. Cada parte pode virar um sub-workflow reutilizável.</p>`,
 funcionamento: `
<h3>Como o computador \"pensa\"</h3>
<p>O computador executa instruções uma a uma, guardando valores em <b>variáveis</b> (posições de memória com nome). Uma condição é uma expressão que resulta em <b>verdadeiro</b> ou <b>falso</b> (booleano). Um laço repete um bloco até a condição de parada. Não há \"bom senso\": se a regra diz \"cidade igual a Serra\" e chega \"serra\", o resultado é falso. Por isso a normalização vem antes das decisões.</p>
<h3>Lógica booleana</h3>
<table><tr><th>Operador</th><th>Verdadeiro quando</th><th>Exemplo</th></tr>
<tr><td>E (AND)</td><td>as duas condições são verdadeiras</td><td>interesse = implante E prazo ≤ 3 meses</td></tr>
<tr><td>OU (OR)</td><td>pelo menos uma é verdadeira</td><td>cidade = Serra OU cidade = Vitória</td></tr>
<tr><td>NÃO (NOT)</td><td>inverte</td><td>NÃO é cliente atual</td></tr></table>
<p>Cuidado com a ordem: <code>A E B OU C</code> é ambíguo para humanos. Use parênteses: <code>(A E B) OU C</code>.</p>
<h3>Rodízio (round-robin)</h3>
<p>Um algoritmo clássico de distribuição: guardar o índice do último vendedor que recebeu e entregar ao próximo; ao chegar ao fim da lista, voltar ao início (resto da divisão: <code>próximo = (último + 1) % total</code>). Exige guardar estado entre execuções (planilha, banco, variável estática).</p>`,
 diagrama: {tipo:"fluxo", titulo:"Fluxograma de distribuição de lead", nos:[["Entrada","webhook com lead"],["Validar","telefone ok? senão → revisar"],["Normalizar","+55, minúsculas"],["Deduplicar","existe? atualizar : criar"],["Decidir","região → equipe → rodízio"],["Saída","CRM + aviso ao vendedor + log"]]},
 labsFund: [{n:"js", h:230, code:`// Rodízio de vendedores (round-robin)
const vendedores = ["Ana", "Bruno", "Carla"];
let ultimo = -1; // índice do último que recebeu

const leads = ["Lead 1", "Lead 2", "Lead 3", "Lead 4", "Lead 5"];
for (const lead of leads) {
  ultimo = (ultimo + 1) % vendedores.length;
  console.log(lead, "→", vendedores[ultimo]);
}`}],
 demo: {
  intro: "Do processo descrito pelo cliente ao pseudocódigo pronto para virar workflow.",
  ambiente: "Documento de especificação (simulado)",
  passos: [
   {tela:"Fala do cliente", campos:[["Pedido","\"Quero que o lead chegue rápido no vendedor certo e ninguém fique sem atendimento.\""]], narracao:"Pedido vago. O trabalho é transformá-lo em regras precisas."},
   {tela:"Perguntas de especificação", campos:[["Quem é o vendedor certo?","Por região: Norte (Serra, Vitória) e Sul (Vila Velha, Cariacica)",true],["Como dividir dentro da equipe?","Rodízio"],["E fora do horário?","Mensagem automática e fila para 8h"],["E se o vendedor não responder em 15 min?","Escalar para a coordenadora"]], narracao:"Cada pergunta elimina uma ambiguidade."},
   {tela:"Casos de borda levantados", campos:[["Cidade fora da lista","Equipe Sul (padrão) + marcar para revisão"],["Telefone inválido","Não distribuir; atendimento revisa"],["Lead duplicado em 24 h","Atualizar e manter o mesmo vendedor",true],["CRM fora do ar","Guardar em fila e tentar novamente"]], narracao:"Os casos de borda viram ramos do fluxograma."},
   {tela:"Pseudocódigo final aprovado", campos:[["Status","Revisado com o cliente"],["Próximo passo","Implementar no n8n (Módulo 5)"]], narracao:"Especificação aprovada antes de construir: economia de retrabalho."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — A regra ambígua", html:`<p>Regra recebida: \"Leads quentes vão direto para o gerente\". O que é quente? Após conversa: \"interesse em implante E prazo 'este mês' E cidade atendida\". Sem essa definição, o automatizador teria inventado um critério — e o cliente reclamaria depois.</p>`},
  {t:"Exemplo 2 — Normalizar antes de decidir", html:`<pre>"Serra"      → serra
" SERRA "    → serra
"Serra - ES" → serra (remover " - es")
"Sérra"      → serra (remover acentos)</pre><p>Só depois disso a condição <code>cidade = \"serra\"</code> funciona para todos.</p>`},
  {t:"Exemplo 3 — Fluxo com caminhos de erro", html:`<p>Um fluxo profissional tem pelo menos 3 tipos de saída: <b>sucesso</b> (lead distribuído), <b>dados inválidos</b> (revisão humana) e <b>falha técnica</b> (fila de reprocessamento + alerta). Fluxos que só têm o caminho feliz perdem leads silenciosamente.</p>`}
 ],
 guiada: {
  intro: "Pratique no console (aba Fundamentos) e no papel/ferramenta de diagrama (draw.io, Whimsical, Miro — gratuitos).",
  passos: [
   "Execute o exemplo de rodízio no console da aba Fundamentos e altere para 4 vendedores.",
   "Escreva o pseudocódigo de um fluxo de qualificação: pontos por interesse, prazo e cidade; se pontuação ≥ 7, \"quente\".",
   "Desenhe o fluxograma desse fluxo com caminhos de sucesso, dados inválidos e falha técnica.",
   "Liste 10 casos de borda para um formulário de lead e o comportamento de cada um.",
   "Escreva 5 condições booleanas com E/OU/NÃO e parênteses, testando-as no console com variáveis."
  ],
  check: [
   "Rodízio executado e modificado no console",
   "Pseudocódigo de qualificação escrito",
   "Fluxograma com 3 tipos de saída desenhado",
   "10 casos de borda com comportamento definido",
   "5 condições booleanas testadas no console"
  ]
 },
 independente: {
  cenario: "Uma imobiliária fictícia recebe leads de 3 fontes (Meta Lead Ads, site e portal de imóveis). Regras do gerente: leads de imóveis acima de R$ 800 mil vão para os 2 corretores \"alto padrão\" em rodízio; os demais, para os 5 corretores gerais em rodízio; leads de investidores (campo \"objetivo = investir\") vão sempre para o Paulo; fora do horário (20h–8h) e domingos, os leads entram em fila; se o corretor não marcar \"contatado\" em 20 minutos, o lead passa ao próximo do rodízio e o gerente é avisado.",
  tarefa: "Escreva a especificação completa: entradas (campos e formatos de cada fonte), pseudocódigo com todas as decisões e repetições, tabela de casos de borda (pelo menos 12) com comportamento, estado que precisa ser guardado entre execuções e o fluxograma (descrito em texto ou link).",
  criterios: [
   "Entradas por fonte com normalização para um formato único",
   "Pseudocódigo correto com prioridade de regras (investidor antes do valor?) explicitada",
   "Rodízios separados com estado persistido",
   "Fila de horário e escalonamento por tempo descritos",
   "12+ casos de borda relevantes com comportamento definido"
  ],
  min: 700
 },
 ia: {
  intro: "Use a IA para encontrar casos de borda que você não previu — e para revisar seu pseudocódigo.",
  prompt: "Atue como engenheiro de automação sênior. Revise este pseudocódigo de distribuição de leads (cole o seu). Encontre ambiguidades, conflitos de regras (qual regra tem prioridade), casos de borda não tratados e pontos onde um lead pode ser perdido ou duplicado. Não reescreva tudo: liste os problemas e sugira a correção de cada um.",
  validar: [
   "Os casos de borda sugeridos são realistas para o negócio ou genéricos demais?",
   "A IA identificou conflito entre regras (ex.: investidor com imóvel de R$ 1 milhão)?",
   "Incorpore só o que faz sentido e registre o que você descartou e por quê."
  ],
  armadilha: "IAs tendem a propor soluções complexas (microserviços, filas distribuídas) para problemas que uma planilha de estado e um workflow resolvem."
 },
 agencia: {
  intro: "Mapeie um processo manual da agência que poderia ser automatizado.",
  tarefas: [
   "Escolha um processo repetitivo (ex.: envio de relatório, cadastro de lead, aviso de verba).",
   "Descreva entradas, processamento e saídas.",
   "Escreva o pseudocódigo e os casos de borda."
  ],
  entregavel: "especificação de 1 página de uma automação candidata, para avaliar com o gestor."
 },
 erros: [
  ["Construir antes de especificar", "Retrabalho e regras inventadas. Escreva pseudocódigo e valide com o cliente."],
  ["Só o caminho feliz", "Leads somem em erros. Projete os caminhos de dados inválidos e falha técnica."],
  ["Decidir antes de normalizar", "\"Serra\" ≠ \"serra\". Normalize primeiro."],
  ["Condições sem parênteses", "Precedência ambígua. Use parênteses."],
  ["Esquecer o estado do rodízio", "Sem guardar o último, todo lead vai para o primeiro vendedor."]
 ],
 glossario: [
  ["Algoritmo","Sequência finita e precisa de passos para resolver um problema."],
  ["Pseudocódigo","Descrição da lógica em linguagem estruturada, independente de ferramenta."],
  ["Fluxograma","Diagrama de passos, decisões e caminhos de um processo."],
  ["Condicional","Estrutura que executa caminhos diferentes conforme uma condição."],
  ["Laço (loop)","Estrutura que repete um bloco para cada item ou enquanto uma condição vale."],
  ["Booleano","Valor verdadeiro (true) ou falso (false)."],
  ["Caso de borda","Entrada incomum que pode quebrar a lógica."],
  ["Round-robin (rodízio)","Distribuição sequencial e cíclica entre participantes."],
  ["Estado","Informação guardada entre execuções (ex.: último vendedor que recebeu)."]
 ],
 materiais: [M4_DOCS.mdnjs, ["draw.io (diagramas gratuitos)","https://www.drawio.com","Ferramenta gratuita"]],
 quiz: [
  {n:1, q:"Quais são as três estruturas fundamentais da lógica de programação?", o:["Entrada, saída e banco","Sequência, decisão e repetição","HTML, CSS e JS","Webhook, API e CRM"], c:1, e:"Todo algoritmo combina sequência, decisão e repetição."},
  {n:2, q:"A regra \"cidade = Serra\" falha para \" SERRA \". Correção?", o:["Mudar a regra para SERRA","Normalizar (aparar espaços, minúsculas) antes de comparar","Ignorar o lead","Usar OU com todas as variações possíveis"], c:1, e:"Normalização torna as comparações robustas."},
  {n:2, q:"Com 3 vendedores e último índice = 2, qual o próximo pelo rodízio (0, 1, 2)?", o:["3","0","2","1"], c:1, e:"(2 + 1) % 3 = 0."},
  {n:1, q:"Quando (A E B) é verdadeiro?", o:["Quando A ou B é verdadeiro","Quando A e B são verdadeiros","Quando ambos são falsos","Sempre"], c:1, e:"E exige as duas condições."},
  {n:3, q:"O CRM ficou fora do ar por 10 minutos. Num fluxo bem projetado, o que acontece com os leads?", o:["São perdidos","Vão para uma fila/reprocessamento e um alerta é enviado","São enviados por e-mail ao cliente final","O fluxo é desligado"], c:1, e:"Falhas técnicas precisam de caminho próprio."},
  {n:2, q:"Qual é o principal benefício de escrever pseudocódigo antes de construir no n8n?", o:["Deixar o fluxo mais rápido","Eliminar ambiguidades e validar regras com o cliente antes de construir","Substituir testes","É exigido pelo n8n"], c:1, e:"Especificação reduz retrabalho."}
 ]
};

/* ============================ AULA 2 ============================ */
PA.lessons["m4-l2"] = {
 porque: "JavaScript é a linguagem das automações de marketing: está no n8n (node Code e expressões), no Make, no Google Tag Manager, no Apps Script, nos sites. Saber manipular textos e números resolve 80% dos problemas de dados sujos de leads.",
 objetivos: [
  "Declarar variáveis com const e let e entender os tipos primitivos (string, number, boolean, null, undefined).",
  "Usar operadores aritméticos, de comparação (=== x ==) e lógicos.",
  "Manipular textos com trim, toLowerCase, replace, split, includes, padStart, normalize e template strings.",
  "Converter tipos com segurança (Number, String, parseFloat) e tratar números em formato brasileiro."
 ],
 fundamentos: `
<h3>Variáveis</h3>
<pre>const nome = "Maria";   // não pode ser reatribuída — use por padrão
let tentativas = 0;     // pode mudar
tentativas = tentativas + 1;
// var: forma antiga, evite</pre>

<h3>Tipos primitivos</h3>
<table><tr><th>Tipo</th><th>Exemplo</th><th>Observação</th></tr>
<tr><td>string</td><td><code>"Serra"</code>, <code>'27999990000'</code></td><td>Telefone é texto, não número (zeros à esquerda, +)</td></tr>
<tr><td>number</td><td><code>4800</code>, <code>0.35</code></td><td>Decimal com ponto no código</td></tr>
<tr><td>boolean</td><td><code>true</code>, <code>false</code></td><td>Resultado de comparações</td></tr>
<tr><td>null</td><td><code>null</code></td><td>\"Sem valor\" intencional</td></tr>
<tr><td>undefined</td><td><code>undefined</code></td><td>\"Não definido\" (campo ausente)</td></tr></table>
<p><code>typeof x</code> mostra o tipo. Objetos e arrays (aula 3) são tipos compostos.</p>

<h3>Operadores</h3>
<ul>
<li>Aritméticos: <code>+ - * / %</code> (resto) e <code>**</code> (potência).</li>
<li>Comparação: use <b><code>===</code> e <code>!==</code></b> (comparam valor e tipo). <code>==</code> converte tipos e gera surpresas: <code>"0" == 0</code> é true; <code>"0" === 0</code> é false.</li>
<li>Lógicos: <code>&amp;&amp;</code> (E), <code>||</code> (OU), <code>!</code> (NÃO). E o <b><code>??</code></b>: valor padrão se for null/undefined (<code>lead.cidade ?? "não informada"</code>).</li>
<li>Encadeamento opcional <b><code>?.</code></b>: acessa sem quebrar se não existir (<code>lead.endereco?.cidade</code>).</li>
</ul>

<h3>Strings: o kit do automatizador</h3>
<table><tr><th>Método</th><th>Faz</th><th>Exemplo</th></tr>
<tr><td><code>trim()</code></td><td>remove espaços nas pontas</td><td><code>" Ana ".trim()</code> → \"Ana\"</td></tr>
<tr><td><code>toLowerCase()</code> / <code>toUpperCase()</code></td><td>minúsculas/maiúsculas</td><td>e-mail sempre minúsculo</td></tr>
<tr><td><code>replace(/\\D/g, "")</code></td><td>remove tudo que não é dígito (regex)</td><td>\"(27) 99999-0000\" → \"27999990000\"</td></tr>
<tr><td><code>split(" ")</code></td><td>divide em array</td><td>primeiro nome: <code>nome.split(" ")[0]</code></td></tr>
<tr><td><code>includes()</code>, <code>startsWith()</code></td><td>contém / começa com</td><td><code>url.includes("utm_source")</code></td></tr>
<tr><td><code>padStart(2,"0")</code></td><td>completa à esquerda</td><td>\"7\" → \"07\" (datas)</td></tr>
<tr><td><code>normalize("NFD").replace(/[\\u0300-\\u036f]/g,"")</code></td><td>remove acentos</td><td>\"São José\" → \"Sao Jose\"</td></tr>
<tr><td><code>\`Olá, \${nome}!\`</code></td><td>template string</td><td>mensagens personalizadas</td></tr></table>

<h3>Números brasileiros</h3>
<pre>Number("4800")          // 4800
Number("4.800,50")      // NaN  ← formato BR não é entendido
Number("4.800,50".replace(/\\./g,"").replace(",","."))  // 4800.5
(4800.5).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}) // "R$ 4.800,50"
0.1 + 0.2               // 0.30000000000000004 → arredonde valores monetários</pre>
<p><code>NaN</code> (\"não é número\") aparece quando a conversão falha; teste com <code>Number.isNaN(x)</code>.</p>`,
 funcionamento: `
<h3>Onde o JavaScript aparece no seu trabalho</h3>
<ul>
<li><b>n8n</b>: expressões <code>{{ $json.nome.trim() }}</code> e node Code (JavaScript completo).</li>
<li><b>Make</b>: funções próprias parecidas (lower, trim, replace) — a lógica é a mesma.</li>
<li><b>GTM</b>: variáveis JavaScript personalizadas e tags HTML.</li>
<li><b>Google Apps Script</b>: automações em Planilhas/Gmail.</li>
<li><b>Sites</b>: captura de UTMs, dataLayer, formulários.</li>
</ul>
<h3>Imutabilidade das strings</h3>
<p>Métodos de string <b>retornam uma nova string</b>; não alteram a original. <code>nome.trim()</code> sozinho não faz nada útil: é preciso guardar o resultado (<code>const limpo = nome.trim()</code>).</p>
<h3>Expressões regulares (o básico)</h3>
<p>Regex são padrões de texto. Três que você vai usar sempre: <code>/\\D/g</code> (qualquer não-dígito), <code>/\\s+/g</code> (um ou mais espaços), <code>/^\\S+@\\S+\\.\\S+$/</code> (validação simples de e-mail). O <code>g</code> significa \"todas as ocorrências\".</p>`,
 labsFund: [{n:"js", h:260, code:`// Normalização de lead (rode e depois altere os dados de entrada)
const entrada = { nome: "  maria  DA silva ", email: " Maria.Teste@Exemplo.COM ", telefone: "(27) 99999-0000", cidade: "Sérra - ES" };

const email = entrada.email.trim().toLowerCase();
let fone = entrada.telefone.replace(/\\D/g, "");
if (fone.length === 10 || fone.length === 11) fone = "55" + fone;
const nome = entrada.nome.trim().replace(/\\s+/g, " ").toLowerCase()
  .split(" ").map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
const cidade = entrada.cidade.split(" - ")[0].normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").trim().toLowerCase();
const emailValido = /^\\S+@\\S+\\.\\S+$/.test(email);

console.log({ nome, email, emailValido, fone, cidade });
console.log(\`Olá, \${nome.split(" ")[0]}! Recebemos seu contato.\`);`}],
 diagrama: {tipo:"fluxo", titulo:"Normalização de um campo", nos:[["Valor bruto","\" (27) 99999-0000 \""],["Limpar","trim, remover não-dígitos"],["Padronizar","+55, minúsculas, sem acento"],["Validar","tamanho, regex"],["Valor limpo","\"5527999990000\""]]},
 demo: {
  intro: "Normalização de leads no node Code do n8n (prévia do Módulo 5).",
  ambiente: "n8n · node Code (simulado)",
  passos: [
   {tela:"Entrada do node (JSON)", campos:[["nome","\"  maria  DA silva \""],["email","\" Maria.Teste@Exemplo.COM \""],["telefone","\"(27) 99999-0000\"",true]], narracao:"Dados sujos chegando do formulário."},
   {tela:"node Code · JavaScript", campos:[["Código","const fone = $json.telefone.replace(/\\D/g, '');"],["","return { json: { ...$json, telefone: '55' + fone } };",true]], narracao:"O mesmo JavaScript que você praticou no console, dentro do n8n."},
   {tela:"Saída do node", campos:[["telefone","\"5527999990000\""],["email","\"maria.teste@exemplo.com\""],["nome","\"Maria Da Silva\""]], narracao:"Dados prontos para deduplicação e para o hash da API de Conversões."},
   {tela:"Expressão em outro node", campos:[["Mensagem","{{ `Olá, ${$json.nome.split(' ')[0]}! Recebemos seu contato.` }}",true]], narracao:"Template strings dentro de expressões para mensagens personalizadas."}
  ],
  videos: [{t:"MDN — Guia de JavaScript (em português)", url:"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide", nota:"Referência oficial da linguagem"},{t:"n8n — escrevendo código (expressões e node Code)", url:"https://docs.n8n.io/code/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — == que causou duplicados", html:`<pre>if (lead.id == "0") { ... }   // 0, "0", "" e false podem passar!
if (lead.id === "0") { ... }  // só a string "0"</pre>`},
  {t:"Exemplo 2 — Telefone como número", html:`<p>Uma planilha converteu telefones em número: <code>027999990000</code> virou <code>27999990000</code> e alguns viraram notação científica (<code>2,79E+10</code>). Telefones, CEPs e CPFs são <b>texto</b>, sempre.</p>`},
  {t:"Exemplo 3 — Valor monetário do CRM", html:`<pre>const bruto = "R$ 4.800,50";
const valor = Number(bruto.replace(/[^\\d,]/g, "").replace(",", "."));  // 4800.5
const centavos = Math.round(valor * 100);  // 480050 — guarde valores em centavos</pre>`}
 ],
 guiada: {
  intro: "Pratique no console abaixo. Cada passo deve ser executado e conferido.",
  labs: [{n:"js", h:160, code:`// Seu espaço de prática\nconst x = " Exemplo ";\nconsole.log(typeof x, x.trim().length);`}],
  passos: [
   "Rode o exemplo de normalização da aba Fundamentos e troque os dados de entrada por 3 variações sujas diferentes.",
   "Escreva código que transforma \"R$ 1.234,56\" em número e depois formata de volta para moeda brasileira.",
   "Teste no console: \"0\" == 0, \"0\" === 0, null ?? \"padrão\", undefined?.x e anote os resultados.",
   "Escreva uma função de validação de telefone brasileiro (10 ou 11 dígitos após remover símbolos) e teste com 5 entradas.",
   "Crie uma mensagem de boas-vindas com template string usando o primeiro nome e o serviço de interesse."
  ],
  check: [
   "Normalização testada com 3 variações",
   "Conversão de moeda BR feita nos dois sentidos",
   "Comparações e operadores testados e anotados",
   "Validação de telefone com 5 testes",
   "Mensagem com template string criada"
  ]
 },
 independente: {
  cenario: "Você recebe uma exportação de 6 leads fictícios com problemas: nomes com espaços extras e maiúsculas aleatórias, e-mails com espaços e maiúsculas, telefones em formatos variados (\"27 9 9999-0000\", \"+55 (27) 3333-0000\", \"999990000\", \"\"), cidades com acentos e sufixo \"- ES\", valores de interesse como \"R$ 5 mil\", \"5000\", \"5.000,00\".",
  tarefa: "Escreva (e rode no console) o código JavaScript que normaliza todos os campos de um lead e retorna também uma lista de problemas encontrados (ex.: \"telefone ausente\", \"telefone sem DDD\"). Cole aqui o código final, a saída para os 6 leads e explique as decisões (ex.: o que fazer com telefone de 9 dígitos sem DDD).",
  criterios: [
   "Normaliza nome, e-mail, telefone (+55), cidade e valor corretamente",
   "Usa === e trata null/undefined/strings vazias sem quebrar",
   "Lista de problemas por lead em vez de descartar silenciosamente",
   "Converte valores em formato brasileiro (incluindo \"5 mil\") ou marca como inválido",
   "Código executado com a saída colada"
  ],
  min: 600
 },
 ia: {
  intro: "IA escreve código rápido — você precisa testar e entender cada linha.",
  prompt: "Escreva uma função JavaScript normalizarLead(lead) que receba {nome, email, telefone, cidade, valor} em formatos brasileiros variados e retorne os campos normalizados (telefone com 55, e-mail minúsculo, cidade sem acento em minúsculas, valor numérico) e um array 'problemas'. Explique cada linha e inclua 5 testes com console.log.",
  validar: [
   "Rode o código no console desta aula. Funcionou sem erro?",
   "Teste com entradas que a IA não previu (null, número em vez de string, string vazia).",
   "Há alguma linha que você não entende? Pergunte à IA e anote a explicação.",
   "Compare com o seu código da prática independente."
  ],
  armadilha: "Código de IA frequentemente quebra com null/undefined (\"Cannot read properties of null\") ou trata telefone como número."
 },
 agencia: {
  intro: "Encontre dados sujos reais (sem expor dados pessoais).",
  tarefas: [
   "Em uma exportação de leads autorizada, conte quantos têm telefone/e-mail fora do padrão (não copie os dados para fora do ambiente da agência).",
   "Liste os padrões de sujeira mais comuns.",
   "Proponha as regras de normalização."
  ],
  entregavel: "relatório de qualidade dos campos de contato com regras de normalização propostas."
 },
 erros: [
  ["Usar == em vez de ===", "Conversões implícitas geram bugs. Use === e !==."],
  ["Telefone/CEP como número", "Perde zeros e formato. Trate como texto."],
  ["Chamar trim() sem guardar o resultado", "Strings são imutáveis. Atribua o retorno."],
  ["Number() em valor brasileiro", "\"4.800,50\" vira NaN. Troque separadores antes."],
  ["Não tratar null/undefined", "Erros \"Cannot read properties of undefined\". Use ?. e ??."]
 ],
 glossario: [
  ["const / let","Declaração de variável sem/com reatribuição."],
  ["String","Tipo de dado texto."],
  ["Number","Tipo numérico (inteiro ou decimal)."],
  ["NaN","\"Not a Number\": resultado de conversão numérica inválida."],
  ["=== (igualdade estrita)","Compara valor e tipo sem conversão."],
  ["?? (coalescência nula)","Retorna o valor da direita se o da esquerda for null/undefined."],
  ["?. (encadeamento opcional)","Acessa propriedades sem erro se algo no caminho não existir."],
  ["Template string","Texto entre crases com variáveis ${...}."],
  ["Regex","Expressão regular: padrão para buscar/substituir texto."]
 ],
 materiais: [M4_DOCS.mdnjs, M4_DOCS.mdnstr, M4_DOCS.n8nexpr],
 quiz: [
  {n:1, q:"Qual a diferença entre const e let?", o:["Nenhuma","const não pode ser reatribuída; let pode","let é mais rápido","const só para números"], c:1, e:"Use const por padrão e let quando precisar reatribuir."},
  {n:2, q:"Qual o resultado de \"0\" === 0?", o:["true","false","NaN","erro"], c:1, e:"Tipos diferentes (string × number)."},
  {n:2, q:"Como remover tudo que não é dígito de um telefone?", o:["tel.trim()","tel.replace(/\\D/g, \"\")","tel.split(\"-\")","Number(tel)"], c:1, e:"\\D casa com não-dígitos; g = todas as ocorrências."},
  {n:1, q:"Por que telefone deve ser string e não number?", o:["Strings são mais rápidas","Para preservar zeros, + e evitar notação científica","Exigência do JSON","Não importa"], c:1, e:"Identificadores não são quantidades."},
  {n:3, q:"Number(\"4.800,50\") retorna NaN. Qual código resolve?", o:["parseInt(\"4.800,50\")","Number(\"4.800,50\".replace(/\\./g,\"\").replace(\",\",\".\"))","\"4.800,50\" * 1","Math.round(\"4.800,50\")"], c:1, e:"Remove separador de milhar e troca vírgula decimal por ponto."},
  {n:2, q:"lead.endereco é undefined. O que retorna lead.endereco?.cidade ?? \"n/d\"?", o:["Erro","undefined","\"n/d\"","null"], c:2, e:"?. evita o erro e ?? aplica o padrão."},
  {n:1, q:"O que faz \" Ana \".trim() se não for guardado em variável?", o:["Altera a string original","Nada útil: retorna uma nova string que é descartada","Apaga a variável","Gera erro"], c:1, e:"Strings são imutáveis."}
 ]
};

/* ============================ AULA 3 ============================ */
PA.lessons["m4-l3"] = {
 porque: "leads chegam em listas, cada lead é um objeto, e toda automação percorre, filtra, transforma e resume essas listas. Funções, arrays e objetos são o vocabulário de 90% do código em n8n, Make e integrações.",
 objetivos: [
  "Escrever condicionais (if/else, switch, operador ternário) e laços (for, for...of).",
  "Criar funções puras com parâmetros e retorno, inclusive arrow functions.",
  "Manipular objetos (propriedades, desestruturação, spread) e arrays.",
  "Usar map, filter, reduce, find, some, every e sort para transformar listas de leads."
 ],
 fundamentos: `
<h3>Condicionais</h3>
<pre>if (score >= 8) {
  prioridade = "alta";
} else if (score >= 5) {
  prioridade = "media";
} else {
  prioridade = "baixa";
}

switch (lead.servico) {
  case "implante":  equipe = "cirurgia"; break;
  case "alinhador": equipe = "orto";     break;
  default:          equipe = "geral";
}

const status = lead.telefone ? "contatavel" : "revisar";  // ternário</pre>

<h3>Laços</h3>
<pre>for (let i = 0; i &lt; leads.length; i++) { ... }   // com índice
for (const lead of leads) { ... }                  // cada item (preferido)
for (const [chave, valor] of Object.entries(obj)) { ... }  // percorrer objeto</pre>

<h3>Funções</h3>
<pre>function pontuar(lead) {            // declaração
  let pontos = 0;
  if (lead.servico === "implante") pontos += 4;
  if (lead.prazo === "este_mes")   pontos += 3;
  if (["serra","vitoria"].includes(lead.cidade)) pontos += 2;
  return pontos;                    // sem return → undefined
}
const dobro = x => x * 2;           // arrow function</pre>
<p><b>Função pura</b>: o resultado depende só dos parâmetros e não altera nada fora dela. É fácil de testar e reutilizar — ideal para regras de negócio.</p>

<h3>Objetos</h3>
<pre>const lead = { nome: "Ana", cidade: "serra", utm: { source: "facebook" } };
lead.nome            // "Ana"
lead["cidade"]       // "serra"
lead.utm.source      // "facebook"
const { nome, cidade } = lead;              // desestruturação
const novo = { ...lead, score: 7 };         // spread: copia e acrescenta
Object.keys(lead)    // ["nome","cidade","utm"]</pre>

<h3>Arrays e os métodos que você vai usar todo dia</h3>
<table><tr><th>Método</th><th>Retorna</th><th>Uso típico</th></tr>
<tr><td><code>map(fn)</code></td><td>novo array transformado</td><td>normalizar todos os leads</td></tr>
<tr><td><code>filter(fn)</code></td><td>novo array só com os que passam</td><td>leads qualificados</td></tr>
<tr><td><code>reduce(fn, inicial)</code></td><td>um único valor</td><td>somar valores, agrupar por canal</td></tr>
<tr><td><code>find(fn)</code></td><td>primeiro item que passa</td><td>achar o vendedor por id</td></tr>
<tr><td><code>some</code> / <code>every</code></td><td>booleano</td><td>existe algum inválido? todos válidos?</td></tr>
<tr><td><code>sort((a,b)=&gt;b.score-a.score)</code></td><td>ordena (altera o array)</td><td>ranking por pontuação</td></tr>
<tr><td><code>includes</code>, <code>length</code>, <code>push</code></td><td>—</td><td>verificar, contar, adicionar</td></tr></table>
<pre>const qualificados = leads.filter(l => pontuar(l) >= 5);
const porCanal = leads.reduce((acc, l) => {
  acc[l.source] = (acc[l.source] || 0) + 1;
  return acc;
}, {});   // { facebook: 7, google: 6, instagram: 1 }</pre>`,
 funcionamento: `
<h3>Referência x valor</h3>
<p>Números e strings são copiados por valor. Objetos e arrays são passados por <b>referência</b>: <code>const b = a; b.x = 1</code> altera <code>a</code> também. Para copiar, use spread (<code>{...a}</code>, <code>[...lista]</code>). No n8n, alterar o objeto de entrada diretamente pode causar efeitos inesperados entre itens; prefira criar novos objetos.</p>
<h3>Escopo</h3>
<p>Variáveis declaradas dentro de um bloco <code>{ }</code> com <code>let</code>/<code>const</code> só existem ali. Funções \"enxergam\" variáveis de fora (closure), mas funções puras não deveriam depender delas.</p>
<h3>Como o n8n entrega os dados ao seu código</h3>
<p>No node Code (modo \"Run Once for All Items\"), você recebe <code>$input.all()</code>: um array de itens, cada um com <code>.json</code>. Seu código faz <code>map</code>/<code>filter</code> e devolve um array de objetos <code>{ json: {...} }</code>. É exatamente o que você pratica nesta aula — apenas com esse \"envelope\".</p>
<pre>// n8n — node Code
return $input.all()
  .map(item => item.json)
  .filter(l => l.telefone)
  .map(l => ({ json: { ...l, score: pontuar(l) } }));</pre>`,
 labsFund: [{n:"js", h:300, code:`const leads = [
  { nome: "Ana",   servico: "implante",  prazo: "este_mes", cidade: "serra",     source: "facebook", valor: 4800 },
  { nome: "Bruno", servico: "limpeza",   prazo: "pesquisando", cidade: "cariacica", source: "instagram", valor: 180 },
  { nome: "Carla", servico: "alinhador", prazo: "3_meses",  cidade: "vitoria",   source: "google",   valor: 7900 },
  { nome: "Davi",  servico: "implante",  prazo: "3_meses",  cidade: "vila velha", source: "google",  valor: 4800 }
];

function pontuar(l) {
  let p = 0;
  if (l.servico === "implante" || l.servico === "alinhador") p += 4;
  if (l.prazo === "este_mes") p += 3; else if (l.prazo === "3_meses") p += 2;
  if (["serra", "vitoria"].includes(l.cidade)) p += 2;
  return p;
}

const comScore = leads.map(l => ({ ...l, score: pontuar(l) }));
const quentes = comScore.filter(l => l.score >= 7).map(l => l.nome);
const porCanal = comScore.reduce((acc, l) => { acc[l.source] = (acc[l.source] || 0) + 1; return acc; }, {});
const pipeline = comScore.filter(l => l.score >= 5).reduce((s, l) => s + l.valor, 0);

console.log("Quentes:", quentes);
console.log("Por canal:", porCanal);
console.log("Valor em pipeline (score ≥ 5):", pipeline);
console.table(comScore.sort((a, b) => b.score - a.score));`}],
 diagrama: {tipo:"fluxo", titulo:"Pipeline de transformação de uma lista", nos:[["Array de leads","entrada"],["map","normalizar + score"],["filter","qualificados"],["sort","ranking"],["reduce","totais por canal"],["Saída","CRM / relatório"]]},
 demo: {
  intro: "Pontuação e agrupamento de leads com map/filter/reduce no node Code.",
  ambiente: "n8n · node Code (simulado)",
  passos: [
   {tela:"Entrada · 4 itens", campos:[["Item 1","Ana · implante · este_mes · serra"],["Item 2","Bruno · limpeza · pesquisando · cariacica"],["...","..."]], narracao:"Cada lead é um item com .json."},
   {tela:"node Code · Run Once for All Items", campos:[["1","const leads = $input.all().map(i => i.json);"],["2","const out = leads.map(l => ({ ...l, score: pontuar(l) }));",true],["3","return out.map(l => ({ json: l }));"]], narracao:"A mesma lógica do console, com o envelope de itens do n8n."},
   {tela:"Saída", campos:[["Ana","score 9"],["Carla","score 8"],["Davi","score 6"],["Bruno","score 0"]], narracao:"Itens enriquecidos com a pontuação."},
   {tela:"node IF seguinte", campos:[["Condição","{{ $json.score }} >= 7",true],["Verdadeiro","Avisar gerente"],["Falso","Rodízio normal"]], narracao:"A pontuação alimenta a decisão de distribuição."}
  ],
  videos: [{t:"MDN — Array: map, filter, reduce", url:"https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array", nota:"Referência"},{t:"n8n — Code node", url:"https://docs.n8n.io/code/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Mutação acidental", html:`<pre>const original = { nome: "Ana", score: 0 };
const copia = original;
copia.score = 9;
console.log(original.score); // 9 — mesma referência!
const certo = { ...original, score: 9 }; // cópia nova</pre>`},
  {t:"Exemplo 2 — Agrupar valor por campanha", html:`<pre>const valorPorCampanha = vendas.reduce((acc, v) => {
  acc[v.campanha] = (acc[v.campanha] || 0) + v.valor;
  return acc;
}, {});</pre><p>Base para o relatório de receita por campanha (Módulo 7).</p>`},
  {t:"Exemplo 3 — Validação com every/some", html:`<pre>const camposObrigatorios = ["nome", "telefone"];
const valido = camposObrigatorios.every(c => lead[c] && String(lead[c]).trim() !== "");
const temSpam = ["teste", "asdf"].some(p => lead.nome.toLowerCase().includes(p));</pre>`}
 ],
 guiada: {
  intro: "Use o console abaixo para cada exercício.",
  labs: [{n:"js", h:180, code:`const vendedores = [{ id: 1, nome: "Ana" }, { id: 2, nome: "Bruno" }];\n// Exercício: encontre o vendedor de id 2 com find\n`}],
  passos: [
   "Rode o exemplo da aba Fundamentos e altere as regras de pontuação (ex.: +1 para source google).",
   "Escreva uma função pura validarLead(lead) que retorna {valido, motivos[]}.",
   "Use find para buscar um vendedor por id e some/every para validações.",
   "Use reduce para calcular, a partir de uma lista de vendas, o total e a média por canal.",
   "Reescreva o pipeline no formato do node Code do n8n (com $input.all() e { json })."
  ],
  check: [
   "Regras de pontuação alteradas e testadas",
   "Função validarLead escrita e testada",
   "find, some e every usados",
   "reduce com total e média por canal",
   "Pipeline no formato do n8n escrito"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia quer um \"motor de priorização\" de leads. Campos: curso (inglês, espanhol, programação), idade (número ou vazio), objetivo (trabalho, viagem, escola, outro), urgência (agora, 1-3 meses, pesquisando), origem (google, facebook, indicação), turno desejado. Regras de negócio: indicação vale mais; programação para menores de 14 anos vai para a equipe kids; leads sem telefone não são distribuídos; cada equipe tem seu rodízio.",
  tarefa: "Escreva em JavaScript (e rode no console): funções puras de normalização, validação, pontuação e escolha de equipe; o pipeline que processa uma lista de 8 leads fictícios; o resumo final (quantos por equipe, quantos inválidos e motivos, top 3 por pontuação). Cole o código, a saída e explique as regras de pontuação escolhidas.",
  criterios: [
   "Funções puras separadas (normalizar, validar, pontuar, equipe)",
   "Uso correto de map/filter/reduce/sort/find",
   "Tratamento de campos vazios sem erros",
   "Regras de negócio implementadas (indicação, kids, sem telefone)",
   "Resumo final correto e código executado"
  ],
  min: 700
 },
 ia: {
  intro: "Peça à IA para revisar seu código como um code review.",
  prompt: "Faça um code review do JavaScript abaixo (cole seu código). Aponte bugs, casos que quebram (null, listas vazias), funções que não são puras, mutações acidentais e oportunidades de simplificar com map/filter/reduce. Sugira testes. Não reescreva o código inteiro.",
  validar: [
   "Reproduza no console cada bug apontado antes de corrigir.",
   "A sugestão de \"simplificar\" deixou o código mais legível ou só mais curto?",
   "Escreva os testes sugeridos e rode-os."
  ],
  armadilha: "IAs às vezes apontam \"bugs\" que não existem. Confirme reproduzindo."
 },
 agencia: {
  intro: "Transforme uma regra de negócio da agência em função.",
  tarefas: [
   "Escolha uma regra usada na agência (ex.: classificar leads, calcular comissão, priorizar clientes no relatório).",
   "Escreva a função pura e 5 testes.",
   "Documente entradas e saídas."
  ],
  entregavel: "função documentada e testada, pronta para virar node Code no Módulo 5."
 },
 erros: [
  ["Esquecer o return", "A função retorna undefined."],
  ["Alterar o objeto original", "Efeitos colaterais. Use spread para copiar."],
  ["reduce sem valor inicial", "Erro em listas vazias e resultados estranhos. Sempre passe o inicial."],
  ["sort sem função de comparação em números", "[10, 9, 1].sort() ordena como texto. Use (a,b)=>a-b."],
  ["Funções enormes fazendo tudo", "Difíceis de testar. Separe normalizar, validar, pontuar."]
 ],
 glossario: [
  ["Função pura","Função cujo resultado depende só dos parâmetros e que não altera nada externo."],
  ["Arrow function","Sintaxe curta de função: x => x * 2."],
  ["Objeto","Coleção de pares chave: valor."],
  ["Array","Lista ordenada de valores."],
  ["map / filter / reduce","Transformar, selecionar e resumir arrays."],
  ["Desestruturação","Extrair propriedades em variáveis: const {nome} = lead."],
  ["Spread (...)","Copiar/expandir objetos e arrays."],
  ["Referência","Objetos e arrays são compartilhados, não copiados, ao atribuir."],
  ["Escopo","Região do código onde uma variável existe."]
 ],
 materiais: [M4_DOCS.mdnjs, M4_DOCS.mdnarr, M4_DOCS.n8nexpr],
 quiz: [
  {n:1, q:"O que retorna leads.filter(l => l.score >= 7)?", o:["Um número","Um novo array só com os leads de score ≥ 7","O primeiro lead","true/false"], c:1, e:"filter retorna os itens que passam no teste."},
  {n:2, q:"[3, 10, 1].sort() resulta em:", o:["[1, 3, 10]","[1, 10, 3]","[10, 3, 1]","erro"], c:1, e:"Sem comparador, ordena como texto. Use sort((a,b)=>a-b)."},
  {n:2, q:"const b = a; b.x = 1; o que acontece com a.x?", o:["Continua igual","Também vira 1 (mesma referência)","Vira undefined","Erro"], c:1, e:"Objetos são referências."},
  {n:1, q:"Qual método retorna um único valor a partir de um array?", o:["map","filter","reduce","forEach"], c:2, e:"reduce acumula."},
  {n:3, q:"No n8n (node Code, todos os itens), o que o código deve retornar?", o:["Uma string","Um array de objetos no formato { json: {...} }","Nada","Um número"], c:1, e:"Cada item precisa do envelope json."},
  {n:2, q:"Por que preferir funções puras para regras de negócio?", o:["São mais rápidas","São previsíveis e fáceis de testar e reutilizar","São obrigatórias","Ocupam menos memória"], c:1, e:"Mesma entrada, mesma saída."}
 ]
};
