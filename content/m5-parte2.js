// Módulo 5 — n8n e Make · Aulas 5 a 8
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 5 ============================ */
PA.lessons["m5-l5"] = {
 porque: "dados chegam sujos e cada sistema quer um formato diferente. Expressões e o node Code são onde o JavaScript do Módulo 4 vira produtividade: normalizar, enriquecer, pontuar e mapear dados sem dezenas de nós.",
 objetivos: [
  "Escrever expressões {{ }} com $json, $('Nó').item.json, $now, $today e métodos JavaScript.",
  "Usar o Edit Fields (Set) para mapear e limpar campos.",
  "Escrever node Code nos modos \"todos os itens\" e \"cada item\", devolvendo itens no formato correto.",
  "Trabalhar com datas e fuso (Luxon/DateTime) e escolher entre expressão, Set e Code."
 ],
 fundamentos: `
<h3>Expressões</h3>
<p>Qualquer campo de nó pode usar uma expressão entre <code>{{ }}</code>, avaliada para cada item:</p>
<table><tr><th>Expressão</th><th>Resultado</th></tr>
<tr><td><code>{{ $json.nome }}</code></td><td>campo do item atual</td></tr>
<tr><td><code>{{ $json.body.telefone.replace(/\\D/g, '') }}</code></td><td>JavaScript dentro da expressão</td></tr>
<tr><td><code>{{ $('Webhook').item.json.body.email }}</code></td><td>dado de um nó anterior, mesmo item</td></tr>
<tr><td><code>{{ $json.cidade ?? 'não informada' }}</code></td><td>valor padrão</td></tr>
<tr><td><code>{{ $now.setZone('America/Sao_Paulo').toFormat('dd/MM/yyyy HH:mm') }}</code></td><td>data/hora atual formatada</td></tr>
<tr><td><code>{{ $today.minus({ days: 1 }).toISODate() }}</code></td><td>ontem (AAAA-MM-DD)</td></tr>
<tr><td><code>{{ $json.score >= 7 ? 'quente' : 'normal' }}</code></td><td>ternário</td></tr></table>
<p>O n8n usa a biblioteca <b>Luxon</b> para datas (<code>$now</code>, <code>$today</code>, <code>DateTime</code>). Ex.: <code>DateTime.fromISO($json.created_time).setZone('America/Sao_Paulo')</code>. Também há métodos auxiliares próprios do n8n (ex.: para strings e arrays) — consulte a referência de expressões da sua versão.</p>

<h3>Edit Fields (Set)</h3>
<p>Ideal para mapeamentos simples: renomear, criar campos com expressões, manter só os campos necessários (\"Keep Only Set\"/incluir campos) — o que também ajuda na minimização de dados (LGPD).</p>

<h3>node Code</h3>
<table><tr><th>Modo</th><th>Recebe</th><th>Retorna</th><th>Use para</th></tr>
<tr><td>Run Once for All Items</td><td><code>$input.all()</code> (array de itens)</td><td>array de <code>{ json: {...} }</code></td><td>agregar, ordenar, deduplicar, transformar listas</td></tr>
<tr><td>Run Once for Each Item</td><td><code>$input.item</code> / <code>$json</code></td><td>um <code>{ json: {...} }</code></td><td>transformar item a item</td></tr></table>
<pre>// Todos os itens
const leads = $input.all().map(i => i.json);
const unicos = [...new Map(leads.map(l => [l.telefone, l])).values()];
return unicos.map(l => ({ json: l }));

// Cada item
const t = $json.telefone.replace(/\\D/g, '');
return { json: { ...$json, telefone: t.length >= 10 ? '55' + t : null } };</pre>
<p>Também é possível usar Python no node Code (dependendo da versão/configuração). Na formação, usamos JavaScript.</p>

<h3>Quando usar o quê</h3>
<ul>
<li><b>Expressão</b>: 1 valor calculado num campo.</li>
<li><b>Edit Fields</b>: mapeamento de vários campos, legível para quem não programa.</li>
<li><b>Code</b>: lógica com várias regras, listas, deduplicação, funções reutilizadas.</li>
</ul>
<p>Regra de manutenção: se a expressão não cabe numa linha legível, mova para um Code com comentário.</p>`,
 funcionamento: `
<h3>Avaliação por item</h3>
<p>Expressões são avaliadas uma vez para cada item que passa pelo nó. Se a expressão depende de um campo que não existe em algum item, o resultado é vazio ou erro — use <code>?.</code> e <code>??</code>.</p>
<h3>Isolamento do Code</h3>
<p>O código roda num ambiente isolado (em versões recentes, em \"task runners\"). Bibliotecas externas e acesso a variáveis de ambiente podem ser restritos por configuração (ex.: bloqueio de <code>$env</code> nos nós). Não conte com <code>require</code> de qualquer pacote — verifique a configuração da instância.</p>
<h3>Dados estáticos do workflow</h3>
<p><code>$getWorkflowStaticData('global')</code> permite guardar pequenos estados entre execuções (ex.: índice do rodízio, último timestamp processado). Atenção: só persiste em execuções de produção (workflow ativo), não em testes manuais. Para estados importantes, prefira banco/tabela.</p>`,
 labsFund: [{n:"js", h:380, code:`// Simulação do node Code (Run Once for All Items) — rode e altere
const $input = { all: () => [
  { json: { nome: "  maria TESTE ", telefone: "(27) 99999-0000", cidade: "Serra - ES", created_time: "2026-12-21T17:05:00+0000", servico: "Implante" } },
  { json: { nome: "Bruno",          telefone: "27 98888-0000",   cidade: "vitória",    created_time: "2026-12-21T23:40:00+0000", servico: "alinhador" } },
  { json: { nome: "Maria Teste",    telefone: "27999990000",     cidade: "Serra",      created_time: "2026-12-21T17:06:00+0000", servico: "implante" } }
]};

// ---- código que você colaria no n8n ----
const semAcento = s => (s ?? "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
const leads = $input.all().map(i => i.json).map(l => {
  const dig = (l.telefone ?? "").replace(/\\D/g, "");
  const quando = new Date(l.created_time);
  return {
    nome: l.nome.trim().replace(/\\s+/g, " ").toLowerCase().replace(/(^|\\s)\\S/g, c => c.toUpperCase()),
    telefone: dig.length >= 10 ? "55" + dig.slice(-11) : null,
    cidade: semAcento(l.cidade.split(" - ")[0]).trim().toLowerCase(),
    servico: semAcento(l.servico).toLowerCase(),
    criado_sp: quando.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })
  };
});
const unicos = [...new Map(leads.map(l => [l.telefone, l])).values()];   // dedup por telefone
const saida = unicos.map(l => ({ json: l }));
// return saida;   ← no n8n
console.log(saida);`}],
 diagrama: {tipo:"arvore", titulo:"Expressão, Edit Fields ou Code?", niveis:[
  [["Transformação necessária",""]],
  [["1 valor simples","Expressão {{ }}"],["Vários campos, mapeamento","Edit Fields (Set)"],["Regras, listas, dedup, funções","Code"]]
 ]},
 demo: {
  intro: "Normalização e mapeamento de leads com Edit Fields e Code.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Edit Fields · Mapeamento", campos:[["nome","{{ $json.body.nome.trim() }}"],["telefone_bruto","{{ $json.body.telefone }}"],["origem","{{ $json.body.utm_source ?? 'desconhecida' }}"],["Incluir somente os campos definidos","Sim (minimização)",true]], narracao:"Mapeia e descarta campos desnecessários."},
   {tela:"Code · Run Once for All Items", campos:[["Função","normalizar telefone, cidade, serviço; deduplicar por telefone"],["Retorno","return unicos.map(l => ({ json: l }))",true]], narracao:"Regras e dedup em um só lugar, testável."},
   {tela:"Expressão de data", campos:[["data_lead","{{ DateTime.fromISO($json.created_time).setZone('America/Sao_Paulo').toFormat('dd/MM/yyyy HH:mm') }}"]], narracao:"Datas sempre convertidas para o fuso do cliente."},
   {tela:"Saída", campos:[["Itens de entrada","3"],["Itens de saída","2 (1 duplicado removido)"]], narracao:"Confirme a contagem de itens antes de seguir para o CRM."}
  ],
  videos: [{t:"n8n — expressões e node Code", url:"https://docs.n8n.io/code/", nota:"Documentação oficial"},{t:"Luxon — documentação (datas)", url:"https://moment.github.io/luxon/#/", nota:"Documentação da biblioteca"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Expressão ilegível", html:`<pre>{{ $json.body.telefone ? ($json.body.telefone.replace(/\\D/g,'').length===11 ? '55'+$json.body.telefone.replace(/\\D/g,'') : ($json.body.telefone.replace(/\\D/g,'').length===10 ? '55'+... : null)) : null }}</pre><p>Movida para um Code com função <code>normalizarTelefone()</code> comentada e testada.</p>`},
  {t:"Exemplo 2 — Fuso na mensagem", html:`<p>A mensagem \"seu horário: 17:00\" saía 3 horas adiantada porque a data vinha em UTC. Com <code>setZone('America/Sao_Paulo')</code>, os horários ficaram corretos.</p>`},
  {t:"Exemplo 3 — Retorno errado do Code", html:`<pre>return leads;               // ✗ erro: itens precisam de { json }
return leads.map(l => ({ json: l }));   // ✓</pre>`}
 ],
 guiada: {
  intro: "Pratique no simulador e no n8n.",
  labs: [{n:"js", h:170, code:`// Monte aqui sua função de pontuação e teste com 3 leads fictícios\nfunction pontuar(l) { let p = 0; /* suas regras */ return p; }\nconsole.log(pontuar({ servico: "implante", prazo: "este_mes", cidade: "serra" }));`}],
  passos: [
   "Rode o simulador da aba Fundamentos, adicione um 4º lead com telefone inválido e verifique a saída.",
   "No n8n, crie Edit Fields com 4 campos por expressão (incluindo valor padrão com ??) e \"somente campos definidos\".",
   "Cole o código do simulador num node Code (modo todos os itens), trocando a parte de console.log por return.",
   "Crie expressões de data: agora em São Paulo, ontem em ISO e a data do lead formatada.",
   "Escreva sua função de pontuação no console acima e depois num Code \"cada item\".",
   "Documente no README quando a equipe deve usar expressão, Set ou Code."
  ],
  check: [
   "Simulador alterado e testado",
   "Edit Fields com expressões e minimização",
   "Code com o mesmo resultado do simulador",
   "Expressões de data funcionando",
   "Pontuação testada no console e no n8n",
   "Regra de uso documentada"
  ]
 },
 independente: {
  cenario: "O Lead Ads da Meta (via Graph API) entrega cada lead como {id, created_time (ISO UTC), ad_id, campaign_name, field_data:[{name:'full_name',values:['...']},{name:'phone_number',values:['...']},{name:'cidade',values:['...']},{name:'quando_pretende_iniciar',values:['este_mês'|'em_até_3_meses'|'só_pesquisando']}]}. O CRM espera {firstname, lastname, phone (55...), city (minúsculas, sem acento), urgencia (alta|media|baixa), origem:'meta_lead_ads', meta_lead_id, campanha, data_lead (dd/MM/yyyy HH:mm em SP)}.",
  tarefa: "Escreva o código do node Code (modo todos os itens) que faz essa transformação, deduplica por telefone mantendo o lead mais recente, marca itens inválidos (sem telefone) com um campo erro em vez de descartar e retorna os itens no formato do n8n. Teste no console com pelo menos 4 leads fictícios (simule $input) e cole código e saída.",
  criterios: [
   "Converte field_data em objeto corretamente",
   "Normaliza telefone, cidade e divide nome",
   "Mapeia urgência e converte data para São Paulo",
   "Dedup mantendo o mais recente e marca inválidos",
   "Retorno no formato { json } e teste executado"
  ],
  min: 650
 },
 ia: {
  intro: "Peça código de node Code à IA e teste no simulador antes de colar no n8n.",
  prompt: "Escreva o código de um node Code do n8n (JavaScript, modo 'Run Once for All Items') que recebe itens de leads com field_data da Meta (array de {name, values}) e retorna itens com campos normalizados (telefone com 55, cidade sem acento em minúsculas, data em America/Sao_Paulo). Use apenas JavaScript padrão (sem bibliotecas externas) e explique cada parte.",
  validar: [
   "Simule $input no console desta aula e rode o código. Funcionou?",
   "O retorno é um array de { json }?",
   "O código usa require de pacotes externos? Isso pode não funcionar na sua instância."
  ],
  armadilha: "IAs usam sintaxe antiga do node Function (items[0].json) ou esquecem o envelope { json }."
 },
 agencia: {
  intro: "Refatore uma transformação de dados de uma automação da agência (cópia, com autorização).",
  tarefas: [
   "Encontre expressões longas ou cadeias de muitos nós Set.",
   "Proponha a versão com Code (ou Set) mais legível.",
   "Teste com dados fixados."
  ],
  entregavel: "antes × depois da transformação com explicação."
 },
 erros: [
  ["Código Code sem { json }", "Erro de formato. Retorne [{ json: ... }]."],
  ["Expressões gigantes", "Ilegíveis e difíceis de manter. Use Code com funções."],
  ["Datas sem fuso", "Horários errados em mensagens e relatórios."],
  ["Não tratar campos ausentes", "Erros em itens específicos. Use ?. e ??."],
  ["Guardar estado importante em static data", "Não persiste em testes e é limitado. Use banco/tabela."]
 ],
 glossario: [
  ["Expressão","Código entre {{ }} avaliado por item em campos do n8n."],
  ["$json","Dados do item atual."],
  ["$('Nó').item","Item correspondente de um nó anterior."],
  ["$input.all()","Todos os itens de entrada (node Code)."],
  ["Edit Fields (Set)","Nó para criar, renomear e filtrar campos."],
  ["node Code","Nó para executar JavaScript (ou Python)."],
  ["Luxon / DateTime","Biblioteca de datas usada nas expressões do n8n."],
  ["Static data","Pequeno estado persistido entre execuções de produção."]
 ],
 materiais: [M5_DOCS.n8ncode, M5_DOCS.n8ndata, ["Luxon","https://moment.github.io/luxon/#/","Documentação da biblioteca"]],
 quiz: [
  {n:1, q:"Como acessar o campo telefone de um nó chamado \"Webhook\" no mesmo item?", o:["{{ $json.Webhook.telefone }}","{{ $('Webhook').item.json.body.telefone }}","{{ Webhook.telefone }}","{{ $node.telefone }}"], c:1, e:"Referência por nome do nó com item pareado."},
  {n:2, q:"O que um node Code (todos os itens) deve retornar?", o:["Uma string","Um array de objetos { json: {...} }","Um número","Nada"], c:1, e:"Formato de itens do n8n."},
  {n:1, q:"Qual expressão retorna \"não informada\" se cidade for null/undefined?", o:["{{ $json.cidade || 0 }}","{{ $json.cidade ?? 'não informada' }}","{{ cidade }}","{{ $json.cidade === null }}"], c:1, e:"?? aplica o padrão."},
  {n:2, q:"Quando preferir Code a Edit Fields?", o:["Sempre","Quando há várias regras, listas, deduplicação ou funções reutilizáveis","Nunca","Só para datas"], c:1, e:"Set é melhor para mapeamentos simples."},
  {n:3, q:"Mensagens mostram horários 3 h adiantados. Correção?", o:["Somar 3 manualmente","Converter com setZone('America/Sao_Paulo') e configurar o fuso da instância","Usar Make","Remover a data"], c:1, e:"Datas vêm em UTC."},
  {n:2, q:"Static data do workflow:", o:["Persiste também em execuções manuais","Persiste entre execuções de produção e é adequado só para estados pequenos","É um banco de dados completo","Não existe"], c:1, e:"Para estados críticos, use banco/tabela."}
 ]
};

/* ============================ AULA 6 ============================ */
PA.lessons["m5-l6"] = {
 porque: "regras de negócio viram caminhos: lead quente vai para o gerente, fora do horário vai para a fila, de outra cidade vai para outra equipe. Dominar IF, Switch, Merge e laços — e processar em lotes respeitando limites — é o que transforma regras em automação.",
 objetivos: [
  "Usar IF e Switch para criar caminhos com condições combinadas.",
  "Usar Filter, Merge (append, combinar por campo/posição) e Aggregate/Split Out.",
  "Processar listas com Loop Over Items em lotes, com Wait para respeitar limites.",
  "Implementar distribuição por rodízio e por região com estado persistido."
 ],
 fundamentos: `
<h3>Nós de lógica</h3>
<table><tr><th>Nó</th><th>Faz</th><th>Exemplo</th></tr>
<tr><td><b>IF</b></td><td>Divide em verdadeiro/falso</td><td>score ≥ 7</td></tr>
<tr><td><b>Switch</b></td><td>Várias saídas por regra ou valor</td><td>serviço: implante / alinhador / outros</td></tr>
<tr><td><b>Filter</b></td><td>Deixa passar só os que atendem</td><td>só leads com telefone</td></tr>
<tr><td><b>Merge</b></td><td>Junta dois fluxos</td><td>append; combinar lead + dados do CRM pelo telefone</td></tr>
<tr><td><b>Aggregate</b></td><td>Junta itens em 1 (lista)</td><td>resumo diário</td></tr>
<tr><td><b>Split Out</b></td><td>Separa uma lista em itens</td><td>resposta da API com array</td></tr>
<tr><td><b>Loop Over Items</b></td><td>Processa em lotes de N</td><td>10 contatos por vez</td></tr>
<tr><td><b>Wait</b></td><td>Pausa por tempo, até horário ou até um webhook</td><td>esperar 1 s entre lotes; esperar 24 h para follow-up</td></tr>
<tr><td><b>Remove Duplicates</b></td><td>Remove repetidos por campo</td><td>telefone</td></tr></table>

<h3>Condições bem escritas</h3>
<ul>
<li>Normalize antes (minúsculas, sem acento) e compare com o tipo certo (número com número; o IF permite escolher o tipo de comparação).</li>
<li>Combine com AND/OR e documente a regra no nome do nó (\"IF score ≥ 7 e cidade atendida\").</li>
<li>Sempre trate o caminho \"senão\": no Switch, ative a saída de fallback para valores inesperados.</li>
</ul>

<h3>Merge: os modos que você vai usar</h3>
<ul>
<li><b>Append</b>: junta os itens dos dois fluxos (ex.: leads do site + leads da Meta).</li>
<li><b>Combinar por campos correspondentes</b>: junta item A com item B quando um campo bate (telefone) — como um JOIN do SQL.</li>
<li><b>Combinar por posição</b>: item 1 com item 1, item 2 com item 2.</li>
<li>Existe também modo de consulta SQL sobre os fluxos (em versões recentes) — útil para quem domina o Módulo 4.</li>
</ul>

<h3>Lotes e limites</h3>
<pre>Loop Over Items (batch size 10) → HTTP Request (CRM) → Wait (1 s) → volta ao Loop
                     └── done → resumo</pre>
<p>Use quando há muitos itens e a API tem limite. Muitos nós também têm batching interno (HTTP Request). Não use Loop quando o nó já processa por item e não há limite — complica sem ganho.</p>

<h3>Distribuição de leads</h3>
<ol>
<li>Switch por região (normalizada) → equipe.</li>
<li>Rodízio dentro da equipe com estado persistido (static data ou tabela).</li>
<li>Regras de exceção antes (ex.: investidor → corretor X) e fallback (sem região → equipe padrão + revisão).</li>
</ol>`,
 funcionamento: `
<h3>Como os itens seguem os caminhos</h3>
<p>IF e Switch não \"param\" o fluxo: eles distribuem cada item para uma saída. Se 10 itens entram e 3 são quentes, 3 seguem pela saída verdadeira e 7 pela falsa — e ambos os ramos executam (cada um com seus itens). Um ramo sem itens não executa.</p>
<h3>Merge espera os dois lados</h3>
<p>O Merge precisa de dados das entradas conforme o modo; se um ramo não produziu itens, o resultado pode ser vazio ou parcial. Planeje o que acontece quando um lado vem vazio (ex.: lead novo sem registro no CRM no modo combinar).</p>
<h3>Wait e execuções longas</h3>
<p>Waits longos (horas/dias) fazem a execução ficar pausada e ser retomada depois; para follow-ups de vários dias, muitas equipes preferem gravar a tarefa em tabela e ter um workflow agendado que verifica \"o que vence agora\" — mais fácil de auditar e alterar.</p>`,
 labsFund: [{n:"js", h:400, code:`// Simulação: Switch por região + rodízio por equipe com estado persistido
const estado = { norte: -1, sul: -1 };               // no n8n: $getWorkflowStaticData('global') ou tabela
const equipes = { norte: ["Ana", "Bruno"], sul: ["Carla", "Davi", "Eva"] };
const regiaoPorCidade = { serra: "norte", vitoria: "norte", "vila velha": "sul", cariacica: "sul" };

const leads = [
  { nome: "L1", cidade: "serra",     objetivo: "morar" },
  { nome: "L2", cidade: "cariacica", objetivo: "morar" },
  { nome: "L3", cidade: "vitoria",   objetivo: "investir" },
  { nome: "L4", cidade: "guarapari", objetivo: "morar" },
  { nome: "L5", cidade: "vila velha", objetivo: "morar" },
  { nome: "L6", cidade: "serra",     objetivo: "morar" }
];

for (const l of leads) {
  let destino, motivo;
  if (l.objetivo === "investir") { destino = "Paulo"; motivo = "regra de exceção (investidor)"; }   // exceções primeiro
  else {
    const regiao = regiaoPorCidade[l.cidade] ?? "sul";                                            // fallback
    estado[regiao] = (estado[regiao] + 1) % equipes[regiao].length;
    destino = equipes[regiao][estado[regiao]];
    motivo = regiaoPorCidade[l.cidade] ? "rodízio " + regiao : "cidade fora da lista → sul + revisar";
  }
  console.log(l.nome, l.cidade, "→", destino, "(" + motivo + ")");
}
console.log("Estado final:", estado);`}],
 diagrama: {tipo:"fluxo", titulo:"Distribuição de leads", nos:[["Lead normalizado",""],["IF exceções","investidor → Paulo"],["Switch região","norte / sul / fallback"],["Rodízio","estado persistido"],["Merge","junta os ramos"],["Notificar + registrar",""]]},
 demo: {
  intro: "Workflow de distribuição com IF, Switch, rodízio e Merge.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"IF · Exceções", campos:[["Condição","{{ $json.objetivo }} é igual a investir"],["Verdadeiro","Atribuir Paulo"],["Falso","Switch região",true]], narracao:"Exceções antes das regras gerais."},
   {tela:"Switch · Região", campos:[["Regra 1","cidade em [serra, vitoria] → saída 'norte'"],["Regra 2","cidade em [vila velha, cariacica] → saída 'sul'"],["Fallback","saída 'revisar' (ativada)",true]], narracao:"Valores inesperados não somem: vão para revisão."},
   {tela:"Code · Rodízio (cada equipe)", campos:[["Estado","$getWorkflowStaticData('global').norte"],["Observação","Persiste só com workflow ativo; em teste manual não guarda"]], narracao:"Estado do rodízio entre execuções."},
   {tela:"Merge · Append", campos:[["Entradas","Paulo + norte + sul + revisar"],["Saída","Todos os leads com campo 'vendedor'"]], narracao:"Junta os ramos para notificar e registrar num único caminho."},
   {tela:"Loop Over Items · Envio ao CRM", campos:[["Batch size","10"],["Wait","1 s entre lotes",true]], narracao:"Ritmo controlado para a API do CRM."}
  ],
  videos: [{t:"n8n — lógica de fluxo (IF, Switch, Merge, loops)", url:"https://docs.n8n.io/flow-logic/", nota:"Documentação oficial"},{t:"n8n — templates de distribuição de leads (galeria)", url:"https://n8n.io/workflows/", nota:"Galeria oficial — use como inspiração, revise antes de usar"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Switch sem fallback", html:`<p>Leads com cidade \"Vitória \" (espaço no fim) não casavam com nenhuma regra e não iam para lugar nenhum. 12% dos leads ficaram sem vendedor por 3 semanas. Normalização + fallback para revisão resolveram.</p>`},
  {t:"Exemplo 2 — Merge para enriquecer", html:`<p>Fluxo A: leads novos. Fluxo B: busca no CRM pelo telefone. Merge \"combinar por telefone\" (mantendo todos de A) → leads que já são clientes recebem tag e vão para o atendimento de clientes, não para vendas.</p>`},
  {t:"Exemplo 3 — Loop desnecessário", html:`<p>Um workflow usava Loop Over Items com lote de 1 para enviar e-mails, sem limite de API. Ficou 10× mais lento e difícil de ler. O nó de e-mail já processa por item.</p>`}
 ],
 guiada: {
  intro: "Construa a distribuição no n8n com dados fixados.",
  passos: [
   "Rode o simulador da aba Fundamentos e acrescente a regra: leads com score ≥ 9 vão direto ao gerente.",
   "No n8n, monte IF (exceção) → Switch (região, com fallback) → Code de rodízio por equipe → Merge (append).",
   "Use os 6 leads do simulador como dados fixados e confira o destino de cada um.",
   "Adicione Filter para remover leads sem telefone antes da distribuição e um ramo para registrá-los em revisão.",
   "Adicione Loop Over Items (lote 2) + Wait (1 s) antes de um nó de envio fictício.",
   "Ative o workflow (com webhook de teste) e verifique se o rodízio persiste entre duas execuções reais."
  ],
  check: [
   "Regra do gerente adicionada no simulador",
   "Fluxo IF → Switch → rodízio → Merge montado",
   "Destinos conferidos com dados fixados",
   "Filtro e ramo de revisão criados",
   "Lotes com Wait configurados",
   "Persistência do rodízio verificada em produção"
  ]
 },
 independente: {
  cenario: "Distribuição fictícia para uma rede de clínicas: 3 unidades (Serra, Vitória, Vila Velha), cada uma com 2–3 atendentes em rodízio; leads de implante com urgência \"este mês\" vão para a coordenadora da unidade; pacientes existentes (telefone já no CRM) vão para o atendimento de pacientes, não para vendas; leads de cidades não atendidas recebem mensagem educada e não são distribuídos; fora do horário (seg–sex 8h–19h, sáb 8h–12h) os leads entram numa fila processada às 8h.",
  tarefa: "Desenhe o workflow nó a nó (tipos de nó, condições, saídas, Merge, onde fica o estado, lotes), escreva o código do rodízio por unidade e teste a lógica completa no console com pelo menos 10 leads fictícios cobrindo todos os casos. Cole código e saída.",
  criterios: [
   "Ordem correta das regras (paciente existente, exceções, região, rodízio)",
   "Fallback e tratamento de cidade não atendida",
   "Lógica de horário e fila",
   "Rodízio por unidade com estado persistido",
   "Teste com 10+ leads cobrindo todos os caminhos"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para revisar a ordem das regras.",
  prompt: "Revise estas regras de distribuição de leads (cole suas regras) e o pseudocódigo do workflow. Encontre conflitos de prioridade, casos que caem em nenhuma regra, casos que caem em duas, e problemas de estado do rodízio (ex.: duas execuções simultâneas). Sugira a ordem ideal de avaliação.",
  validar: [
   "Teste no console os casos de conflito apontados.",
   "A IA identificou o risco de concorrência no rodízio (duas execuções ao mesmo tempo)? Como mitigar?",
   "Aplique só o que melhora a clareza e a robustez."
  ],
  armadilha: "Sugestões de IA podem reordenar regras de forma que contraria a regra de negócio do cliente. A ordem é decisão do negócio."
 },
 agencia: {
  intro: "Analise uma distribuição de leads real (com autorização).",
  tarefas: [
   "Mapeie as regras atuais e onde estão implementadas.",
   "Verifique fallback, normalização e persistência do rodízio.",
   "Meça quantos leads caíram em revisão/sem dono no último mês."
  ],
  entregavel: "mapa de regras com falhas e melhorias."
 },
 erros: [
  ["Switch sem fallback", "Itens inesperados somem. Ative a saída padrão."],
  ["Comparar sem normalizar", "\"Vitória \" ≠ \"vitória\"."],
  ["Exceções depois das regras gerais", "Exceção nunca aplicada."],
  ["Loop sem necessidade", "Lento e complexo. Use só para limites/lotes."],
  ["Rodízio em memória/teste", "Sempre começa do zero. Persista o estado."]
 ],
 glossario: [
  ["IF","Nó que divide itens em verdadeiro/falso."],
  ["Switch","Nó com várias saídas por regras ou valores, com fallback."],
  ["Filter","Nó que deixa passar apenas itens que atendem à condição."],
  ["Merge","Nó que junta dois fluxos (append, por campo, por posição)."],
  ["Aggregate / Split Out","Juntar itens em uma lista / separar lista em itens."],
  ["Loop Over Items","Nó que processa itens em lotes."],
  ["Wait","Nó que pausa por tempo, até data ou até um evento."],
  ["Fallback","Caminho padrão para casos não previstos."]
 ],
 materiais: [M5_DOCS.n8nflow, M5_DOCS.n8n, M5_DOCS.n8ntemplates],
 quiz: [
  {n:1, q:"10 itens entram num IF; 3 são verdadeiros. O que acontece?", o:["Só o ramo verdadeiro executa","3 seguem pelo verdadeiro e 7 pelo falso; ambos executam","O fluxo para","Todos vão para o verdadeiro"], c:1, e:"IF distribui itens."},
  {n:2, q:"Para juntar leads novos com dados do CRM pelo telefone, use:", o:["Append","Merge combinando por campo (telefone)","Wait","Split Out"], c:1, e:"Equivalente a um JOIN."},
  {n:2, q:"Por que ativar a saída de fallback no Switch?", o:["Estética","Para que valores inesperados não sumam","Para acelerar","Obrigatório por lei"], c:1, e:"Casos não previstos precisam de destino."},
  {n:1, q:"Quando usar Loop Over Items?", o:["Sempre","Para processar em lotes, principalmente com limites de API","Para criar condições","Nunca"], c:1, e:"Não use sem necessidade."},
  {n:3, q:"A regra \"investidor → Paulo\" nunca é aplicada. Causa provável?", o:["Bug do n8n","A regra de região é avaliada antes da exceção","Falta de credencial","Wait"], c:1, e:"Exceções primeiro."},
  {n:2, q:"Follow-up 3 dias depois: alternativa mais auditável ao Wait longo?", o:["Não fazer","Gravar a tarefa em tabela e ter um workflow agendado que processa as vencidas","Usar 3 Waits","Enviar na hora"], c:1, e:"Mais fácil de consultar e alterar."}
 ]
};

/* ============================ AULA 7 ============================ */
PA.lessons["m5-l7"] = {
 porque: "agências repetem as mesmas peças em todos os clientes: normalizar lead, enviar CAPI, notificar no WhatsApp, registrar log. Sub-workflows e versionamento transformam essas peças em componentes reutilizáveis e seguros de alterar.",
 objetivos: [
  "Criar sub-workflows com Execute Workflow / \"When Executed by Another Workflow\" e contratos de entrada/saída.",
  "Organizar uma biblioteca de componentes da agência.",
  "Versionar workflows (exportação JSON + Git) e documentar mudanças.",
  "Separar ambientes (teste × produção) e configurar por cliente sem duplicar lógica."
 ],
 fundamentos: `
<h3>Sub-workflows</h3>
<p>Um workflow pode chamar outro com o nó <b>Execute Workflow</b> (\"Execute Sub-workflow\"). O workflow chamado começa com o gatilho <b>When Executed by Another Workflow</b> (Execute Workflow Trigger), onde você define os campos de entrada esperados. Ele processa e devolve os itens do último nó ao chamador.</p>
<pre>[Webhook leads Sorriso] → [Execute: normalizar-lead] → [Execute: distribuir] → [Execute: notificar-whatsapp]
[Webhook leads Academia] → [Execute: normalizar-lead] → ...       (mesmo componente, outro cliente)</pre>

<h3>Contrato do componente</h3>
<table><tr><th>Componente</th><th>Entrada</th><th>Saída</th></tr>
<tr><td>normalizar-lead</td><td>nome, telefone, email, cidade, origem</td><td>mesmos campos normalizados + <code>valido</code> + <code>problemas[]</code></td></tr>
<tr><td>enviar-capi</td><td>dataset_id (config), event_name, event_id, user_data bruto, custom_data</td><td><code>enviado</code>, <code>events_received</code>, erro</td></tr>
<tr><td>log-execucao</td><td>cliente, workflow, id_registro, status, detalhe (sem dados pessoais)</td><td>ok</td></tr></table>
<p>Documente o contrato no próprio workflow (nota/sticky) e no README. Mudanças de contrato são mudanças que podem quebrar todos os chamadores: versione.</p>

<h3>Configuração por cliente</h3>
<p>Não duplique lógica para cada cliente. Passe configurações como parâmetros (dataset da Meta, IDs de pipeline, equipes) a partir de: um nó de configuração no workflow do cliente, uma tabela de configuração (planilha/banco/tabela de dados do n8n) ou variáveis de ambiente. Credenciais continuam por cliente (separadas).</p>

<h3>Versionamento</h3>
<ul>
<li>O n8n guarda versões/histórico do workflow na própria interface (recursos variam por versão e plano).</li>
<li>Para controle real: <b>exportar workflows em JSON</b> (menu \"Download\" ou CLI <code>n8n export:workflow --all --separate --output=./workflows</code>) e versionar no Git (Módulo 4). Credenciais não vão no JSON exportado do workflow.</li>
<li>Planos empresariais oferecem integração nativa com Git e ambientes; em instâncias comuns, rotina de exportação diária + commit resolve.</li>
<li>Cada mudança relevante: commit com mensagem clara + nota no README (changelog).</li>
</ul>

<h3>Ambientes</h3>
<p>Ideal: instância (ou projeto) de teste separada da produção, com credenciais de teste. Mínimo: workflows de teste duplicados com sufixo <code>[TESTE]</code>, webhooks de teste e contas sandbox, nunca apontando para o CRM real.</p>`,
 funcionamento: `
<h3>Como os dados vão e voltam</h3>
<p>O Execute Workflow envia os itens atuais (ou campos definidos) ao sub-workflow; o sub-workflow roda como uma execução própria (aparece no histórico, vinculada) e retorna os itens finais. Você pode escolher esperar o resultado (padrão) ou disparar sem esperar (\"fire and forget\") para tarefas paralelas como logs.</p>
<h3>Erros em sub-workflows</h3>
<p>Se o sub-workflow falha, o nó Execute Workflow no chamador falha também (a menos que você configure para continuar). Isso permite um único fluxo de erro no chamador (aula 8). Componentes devem preferir devolver <code>valido:false</code> com motivo para erros de dados, e falhar só em erros técnicos.</p>
<h3>Testabilidade</h3>
<p>Componentes com contrato claro podem ser testados isoladamente com dados fixados no gatilho de execução: um conjunto padrão de casos (lead normal, sem telefone, cidade com acento, duplicado) — como os testes de função do Módulo 4.</p>`,
 diagrama: {tipo:"arvore", titulo:"Biblioteca de componentes da agência", niveis:[
  [["Workflows por cliente","gatilhos + configuração"]],
  [["normalizar-lead","contrato v2"],["distribuir","regras via config"],["enviar-capi","dataset por parâmetro"],["notificar-whatsapp","template por parâmetro"],["log-execucao","sem dados pessoais"]],
  [["Git","export diário + changelog"]]
 ]},
 labsFund: [{n:"json", h:240, path:"entrada.telefone", code:`{
  "componente": "normalizar-lead",
  "versao": "2.1.0",
  "entrada": { "nome": "string", "telefone": "string", "email": "string|null", "cidade": "string|null", "origem": "string" },
  "saida": { "nome": "string", "telefone": "string|null (55...)", "email": "string|null", "cidade": "string|null", "origem": "string", "valido": "boolean", "problemas": "string[]" },
  "changelog": [
    { "versao": "2.1.0", "data": "2026-12-10", "mudanca": "Remove acentos da cidade" },
    { "versao": "2.0.0", "data": "2026-11-02", "mudanca": "QUEBRA: telefone passa a incluir 55" }
  ]
}`}],
 demo: {
  intro: "Extração da normalização para um sub-workflow reutilizado por dois clientes.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Sub-workflow · When Executed by Another Workflow", campos:[["Modo de entrada","Definir campos: nome, telefone, email, cidade, origem",true],["Nota no canvas","Contrato v2.1.0 — ver README"]], narracao:"O gatilho declara o contrato de entrada."},
   {tela:"Sub-workflow · Code", campos:[["Função","normalizar + valido + problemas[]"],["Último nó","Retorna itens normalizados"]], narracao:"A mesma lógica testada na aula 5, agora reutilizável."},
   {tela:"Workflow Cliente A · Execute Workflow", campos:[["Workflow","normalizar-lead (por ID/da lista)"],["Esperar término","Sim"],["Mapeamento","nome ← {{ $json.body.nome }} ..."]], narracao:"Cliente A chama o componente."},
   {tela:"Workflow Cliente B · Execute Workflow", campos:[["Workflow","normalizar-lead"],["Mapeamento","nome ← {{ $json.field_data.full_name }} ..."]], narracao:"Cliente B, com outra origem de dados, usa o mesmo componente."},
   {tela:"Git · Commit", campos:[["Arquivos","workflows/normalizar-lead.json, README.md"],["Mensagem","normalizar-lead 2.1.0: remove acentos da cidade",true]], narracao:"Versão exportada e registrada."}
  ],
  videos: [{t:"n8n — sub-workflows", url:"https://docs.n8n.io/flow-logic/subworkflows/", nota:"Documentação oficial"},{t:"n8n — CLI (exportar workflows)", url:"https://docs.n8n.io/hosting/cli-commands/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Correção em 1 lugar", html:`<p>A regra de telefone mudou (números de 8 dígitos antigos). Com a normalização copiada em 14 workflows, a correção levou 2 dias e esqueceram 3. Com o componente, foi 1 alteração, 1 commit e 1 teste.</p>`},
  {t:"Exemplo 2 — Quebra de contrato", html:`<p>O componente passou a retornar <code>phone</code> em vez de <code>telefone</code>; 6 workflows quebraram. Regra: mudança de contrato = nova versão maior, aviso, período de transição (retornar os dois campos) e checklist dos chamadores.</p>`},
  {t:"Exemplo 3 — Tabela de configuração", html:`<table><tr><th>cliente</th><th>dataset_meta</th><th>pipeline_crm</th><th>equipes</th></tr><tr><td>sorriso</td><td>(id)</td><td>vendas-implante</td><td>norte:Ana,Bruno; sul:Carla</td></tr><tr><td>academia</td><td>(id)</td><td>matriculas</td><td>centro:Davi,Eva</td></tr></table><p>Os workflows leem a configuração do cliente; a lógica é a mesma.</p>`}
 ],
 guiada: {
  intro: "Crie seu primeiro componente reutilizável.",
  passos: [
   "Escreva o contrato do componente normalizar-lead (use o validador da aba Funcionamento como modelo).",
   "Crie o sub-workflow com o gatilho de execução por outro workflow e campos de entrada definidos.",
   "Mova para ele o Code de normalização da aula 5, retornando valido e problemas.",
   "Crie dois workflows chamadores com origens diferentes (webhook do site e dados no formato da Meta) e chame o componente.",
   "Exporte os 3 workflows em JSON e faça commit no repositório do Módulo 4 com mensagem clara.",
   "Crie uma versão [TESTE] do workflow chamador apontando só para destinos fictícios."
  ],
  check: [
   "Contrato do componente escrito",
   "Sub-workflow com entradas definidas",
   "Normalização movida para o componente",
   "Dois chamadores funcionando",
   "Exportação e commit feitos",
   "Versão de teste separada"
  ]
 },
 independente: {
  cenario: "A agência fictícia tem 12 clientes com workflows copiados uns dos outros, cada um com pequenas diferenças: normalização de lead, envio de CAPI, notificação no WhatsApp do vendedor, registro em planilha. Ninguém sabe qual versão é a \"certa\". O sócio quer padronizar sem parar nenhum cliente.",
  tarefa: "Proponha a biblioteca de componentes (lista, contrato de cada um, parâmetros de configuração por cliente), a estratégia de migração gradual (sem downtime), o versionamento (Git, nomes, changelog, versões que quebram contrato) e a separação teste × produção. Inclua o contrato completo de 2 componentes em JSON.",
  criterios: [
   "Componentes coesos com contratos claros",
   "Configuração por cliente sem duplicar lógica",
   "Migração gradual com testes e rollback",
   "Versionamento com regras para mudanças incompatíveis",
   "Ambientes e credenciais separados"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para revisar contratos de componentes.",
  prompt: "Revise estes contratos de sub-workflows (cole seus contratos em JSON). Verifique: campos ambíguos, tipos indefinidos, ausência de campos de erro/validação, dados pessoais desnecessários na saída (LGPD) e riscos de mudanças incompatíveis. Sugira melhorias e uma política de versionamento semântico.",
  validar: [
   "Os contratos revisados continuam JSON válido? Use o validador.",
   "As sugestões de minimização fazem sentido para o uso real?",
   "A política de versão é simples o bastante para a equipe seguir?"
  ],
  armadilha: "IAs adicionam muitos campos \"para o futuro\", aumentando dados pessoais trafegados sem necessidade."
 },
 agencia: {
  intro: "Identifique componentes candidatos na agência (com autorização).",
  tarefas: [
   "Liste trechos repetidos em vários workflows.",
   "Escolha 1 para virar componente e escreva o contrato.",
   "Verifique se os workflows estão versionados."
  ],
  entregavel: "proposta de componente + diagnóstico de versionamento."
 },
 erros: [
  ["Copiar e colar lógica entre clientes", "Correções viram caça ao tesouro. Use componentes."],
  ["Mudar contrato sem aviso", "Quebra todos os chamadores. Versione e faça transição."],
  ["Sem exportação/Git", "Sem histórico para reverter."],
  ["Testar no workflow de produção", "Efeitos em clientes reais. Separe ambientes."],
  ["Configuração fixa dentro da lógica", "Duplicação. Use parâmetros/tabela de configuração."]
 ],
 glossario: [
  ["Sub-workflow","Workflow chamado por outro via Execute Workflow."],
  ["Execute Workflow Trigger","Gatilho \"When Executed by Another Workflow\"."],
  ["Componente","Sub-workflow reutilizável com contrato definido."],
  ["Contrato de entrada/saída","Campos e tipos esperados e devolvidos."],
  ["Versionamento semântico","MAIOR.MENOR.CORREÇÃO; maior = mudança incompatível."],
  ["Exportação de workflow","Arquivo JSON do workflow (sem credenciais)."],
  ["Ambiente de teste","Instância/projeto separado com credenciais e dados de teste."],
  ["Tabela de configuração","Dados de parâmetros por cliente lidos pelos workflows."]
 ],
 materiais: [["n8n — sub-workflows","https://docs.n8n.io/flow-logic/subworkflows/","Documentação oficial"], ["n8n — comandos CLI","https://docs.n8n.io/hosting/cli-commands/","Documentação oficial"], ["Versionamento semântico (SemVer)","https://semver.org/lang/pt-BR/","Especificação"]],
 quiz: [
  {n:1, q:"Qual gatilho inicia um sub-workflow chamado por outro?", o:["Webhook","When Executed by Another Workflow (Execute Workflow Trigger)","Schedule","Manual"], c:1, e:"É o gatilho próprio de sub-workflows."},
  {n:2, q:"Por que definir um contrato de entrada/saída do componente?", o:["Exigência do n8n","Para que chamadores saibam o que enviar/receber e mudanças sejam controladas","Para economizar execuções","Para criptografar"], c:1, e:"Contratos evitam quebras silenciosas."},
  {n:2, q:"Como versionar workflows numa instância comum do n8n?", o:["Prints","Exportar JSON (UI ou CLI) e versionar no Git","Copiar o workflow","Não é possível"], c:1, e:"Credenciais não vão no JSON."},
  {n:3, q:"O componente passará a retornar phone em vez de telefone. Melhor forma?", o:["Mudar e avisar depois","Nova versão maior, período de transição retornando os dois, atualizar chamadores com checklist","Não mudar nunca","Duplicar o componente sem documentar"], c:1, e:"Mudança incompatível exige transição."},
  {n:1, q:"Como configurar o mesmo componente para clientes diferentes?", o:["Duplicar a lógica","Passar parâmetros/ler tabela de configuração por cliente","Usar o mesmo token","Não é possível"], c:1, e:"Lógica única, configuração separada."},
  {n:2, q:"Um sub-workflow falhou. O que acontece no chamador (padrão)?", o:["Nada","O nó Execute Workflow também falha, permitindo tratar o erro no chamador","O n8n reinicia","O sub-workflow é apagado"], c:1, e:"Erros propagam, salvo configuração."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m5-l8"] = {
 porque: "toda automação falha um dia: API fora do ar, token expirado, dado inesperado. A diferença profissional é que nenhum lead se perde, alguém é avisado em minutos e o reprocessamento é seguro. Esta é a aula mais importante para a confiança do cliente.",
 objetivos: [
  "Configurar Retry On Fail, On Error (parar, continuar, saída de erro) e Stop and Error.",
  "Criar um Error Workflow (Error Trigger) que registra e alerta.",
  "Implementar fila de falhas (dead-letter) e reprocessamento seguro.",
  "Garantir idempotência: deduplicação na entrada e upsert/verificação nas ações."
 ],
 fundamentos: `
<h3>Os tipos de erro e a resposta certa</h3>
<table><tr><th>Tipo</th><th>Exemplo</th><th>Resposta</th></tr>
<tr><td>Transitório</td><td>429, 503, timeout</td><td>Retry com espera</td></tr>
<tr><td>De dados</td><td>telefone inválido, 422</td><td>Não repetir; enviar para revisão com motivo</td></tr>
<tr><td>De configuração/credencial</td><td>401, 403, campo inexistente no CRM</td><td>Alerta imediato ao responsável; pausar se necessário</td></tr>
<tr><td>De lógica</td><td>bug no Code, expressão errada</td><td>Alerta; corrigir; reprocessar</td></tr></table>

<h3>Ferramentas do n8n</h3>
<ul>
<li><b>Retry On Fail</b> (Settings do nó): tentativas e espera entre elas. Use em nós de API.</li>
<li><b>On Error</b> (Settings do nó): <i>Stop Workflow</i> (padrão), <i>Continue</i> (segue com o erro no item) ou <i>Continue (using error output)</i> — cria uma saída de erro para tratar os itens que falharam num ramo próprio.</li>
<li><b>Stop and Error</b>: força um erro com mensagem clara quando uma regra é violada (ex.: \"configuração do cliente ausente\").</li>
<li><b>Error Workflow</b>: nas configurações do workflow, escolha um workflow de erros; ele começa com <b>Error Trigger</b> e recebe dados da falha (workflow, nó, mensagem, ID da execução, URL).</li>
</ul>

<h3>Error Workflow padrão da agência</h3>
<pre>Error Trigger
  → Edit Fields (cliente, workflow, nó, mensagem, link da execução, horário SP)
  → Registrar em tabela "erros" (sem dados pessoais completos)
  → Switch por gravidade (401/403 → crítico; outros → normal)
  → Notificar (Slack/Telegram/e-mail) com link da execução</pre>

<h3>Fila de falhas e reprocessamento</h3>
<p>Itens que não puderam ser processados vão para uma tabela/planilha \"pendências\" com: ID do registro, etapa, motivo, tentativas, data. Um workflow de reprocessamento (manual ou agendado) lê as pendências, tenta de novo e marca o resultado. Assim, uma queda de 2 horas do CRM não perde nenhum lead.</p>

<h3>Idempotência na prática</h3>
<ol>
<li><b>Na entrada</b>: guardar IDs de eventos processados (leadgen_id, event_id, telefone + janela) e ignorar repetidos.</li>
<li><b>Nas ações</b>: buscar antes de criar, usar upsert, chaves de idempotência, <code>event_id</code> na CAPI (a Meta deduplica), <code>order_id</code>/transaction_id em conversões.</li>
<li><b>Nas notificações</b>: registrar \"notificado em\" para não avisar o vendedor duas vezes no reprocessamento.</li>
</ol>`,
 funcionamento: `
<h3>O que acontece quando um nó falha</h3>
<p>Com a configuração padrão, o nó falha, a execução para e fica marcada como erro; se houver Error Workflow configurado (e o workflow estiver ativo), ele é disparado. Itens que já passaram por nós anteriores (ex.: lead já criado no CRM) não são desfeitos — por isso o reprocessamento precisa ser idempotente.</p>
<h3>Retry dentro x fora</h3>
<p>Retry On Fail resolve oscilações de segundos. Quedas longas (minutos/horas) precisam da fila + reprocessamento agendado. Combine os dois.</p>
<h3>Erros silenciosos</h3>
<p>O pior erro é o que não aparece: um IF que manda tudo para o ramo errado, uma API que responde 200 com <code>{\"success\":false}</code>, \"Continue on fail\" sem tratamento. Controles: validar respostas (não só o status), contadores (leads recebidos × enviados), alerta de \"zero eventos em X horas\" (aula 11).</p>`,
 labsFund: [{n:"js", h:400, code:`// Simulação: processamento com retry, classificação de erros, fila de falhas e idempotência
const processados = new Set(["L-002"]);             // IDs já processados (tabela)
const fila = [];                                     // dead-letter
let chamadasCRM = 0;
async function crmCriar(lead) {                      // API falsa
  chamadasCRM++;
  if (lead.id === "L-003" && chamadasCRM < 5) return { status: 503 };
  if (!lead.telefone) return { status: 422, erro: "phone required" };
  if (lead.id === "L-005") return { status: 401, erro: "token expired" };
  return { status: 201, id: "c_" + lead.id };
}
async function comRetry(fn, max = 3) {
  for (let t = 0; t < max; t++) {
    const r = await fn();
    if (r.status < 400 || (r.status !== 429 && r.status < 500)) return r;
    await new Promise(res => setTimeout(res, 100 * 2 ** t));
  }
  return { status: 599, erro: "esgotou tentativas" };
}
const leads = [{ id: "L-001", telefone: "5527990000001" }, { id: "L-002", telefone: "5527990000002" },
               { id: "L-003", telefone: "5527990000003" }, { id: "L-004", telefone: "" }, { id: "L-005", telefone: "5527990000005" }];
for (const l of leads) {
  if (processados.has(l.id)) { console.log(l.id, "→ já processado (ignorado)"); continue; }
  const r = await comRetry(() => crmCriar(l));
  if (r.status < 300) { processados.add(l.id); console.log(l.id, "→ ok", r.id); }
  else if (r.status === 401 || r.status === 403) { fila.push({ ...l, motivo: r.erro }); console.log(l.id, "→ CRÍTICO: alerta imediato", r.erro); }
  else if (r.status >= 400 && r.status < 500) { fila.push({ ...l, motivo: "dados: " + r.erro }); console.log(l.id, "→ revisão humana", r.erro); }
  else { fila.push({ ...l, motivo: r.erro }); console.log(l.id, "→ fila de reprocessamento", r.erro); }
}
console.log("Fila de falhas:", fila, "· chamadas ao CRM:", chamadasCRM);`}],
 diagrama: {tipo:"fluxo", titulo:"Estratégia de erros", nos:[["Nó de API","Retry On Fail (transitórios)"],["Saída de erro","itens que falharam"],["Classificar","dados / credencial / técnico"],["Fila de falhas","pendências com motivo"],["Error Workflow","registro + alerta"],["Reprocessar","idempotente"]]},
 demo: {
  intro: "Configuração de retry, saída de erro, fila de falhas e Error Workflow.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"HTTP Request (CRM) · Settings", campos:[["Retry On Fail","Ativado · 3 tentativas · 5000 ms"],["On Error","Continue (using error output)",true]], narracao:"Transitórios são repetidos; o que ainda falhar sai pela saída de erro."},
   {tela:"Saída de erro → Code · Classificar", campos:[["401/403","gravidade crítica"],["4xx","revisão (dados)"],["5xx/timeout","reprocessar"]], narracao:"Cada tipo de erro tem destino."},
   {tela:"Tabela 'pendencias'", campos:[["Colunas","id_registro, cliente, etapa, motivo, tentativas, criado_em, resolvido_em"],["Dados pessoais","Não (só IDs)",true]], narracao:"Fila de falhas auditável."},
   {tela:"Workflow 'erros-agencia' · Error Trigger", campos:[["Recebe","workflow, nó, mensagem, execution.url"],["Ações","registrar + notificar no canal #alertas"]], narracao:"Configurado como Error Workflow em todos os workflows de produção."},
   {tela:"Workflow 'reprocessar-pendencias' · Schedule a cada 30 min", campos:[["Lê","pendências não resolvidas com motivo técnico"],["Ação","chama o mesmo componente (idempotente)"],["Marca","resolvido_em ou tentativas+1"]], narracao:"Recuperação automática após quedas."}
  ],
  videos: [{t:"n8n — tratamento de erros", url:"https://docs.n8n.io/flow-logic/error-handling/", nota:"Documentação oficial"},{t:"n8n — Error Trigger", url:"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Queda do CRM sem perda", html:`<p>O CRM ficou fora do ar das 14h às 15h40. 23 leads foram para a fila de pendências; o reprocessamento das 16h os enviou; o log mostrou zero perdas. O cliente só soube pelo relatório, com transparência.</p>`},
  {t:"Exemplo 2 — 200 com erro dentro", html:`<p>Uma API de WhatsApp de terceiros respondia 200 com <code>{\"status\":\"error\",\"message\":\"number not on whatsapp\"}</code>. O fluxo considerava sucesso. Validar o corpo da resposta (IF status == 'sent') revelou 9% de falhas.</p>`},
  {t:"Exemplo 3 — Reprocessamento duplicando mensagens", html:`<p>Ao reprocessar, o fluxo reenviava o WhatsApp ao vendedor mesmo para leads cuja notificação já tinha saído antes da falha no CRM. Correção: gravar \"notificado_em\" e verificar antes de enviar.</p>`}
 ],
 guiada: {
  intro: "Implemente a estratégia de erros no seu n8n.",
  passos: [
   "Rode o simulador da aba Fundamentos e altere para que L-003 nunca se recupere; veja onde ele termina.",
   "Crie o workflow 'erros-estudos' com Error Trigger → Edit Fields → registro (planilha/tabela) → notificação (e-mail/Telegram).",
   "Configure-o como Error Workflow do seu workflow de leads e force um erro (Stop and Error) para testar.",
   "No nó de API do seu workflow, ative Retry On Fail e a saída de erro; classifique os erros num Code.",
   "Crie a tabela de pendências e um workflow de reprocessamento agendado que use deduplicação.",
   "Teste o cenário: \"API fora do ar\" (URL errada) → pendência → corrigir URL → reprocessar sem duplicar."
  ],
  check: [
   "Simulador alterado e analisado",
   "Error Workflow criado",
   "Error Workflow configurado e testado",
   "Retry e saída de erro com classificação",
   "Pendências e reprocessamento implementados",
   "Cenário de queda testado sem duplicidade"
  ]
 },
 independente: {
  cenario: "Workflow fictício: Webhook (Lead Ads) → buscar lead na Graph API → normalizar → upsert no CRM → enviar WhatsApp ao vendedor → enviar evento Lead à CAPI → registrar log. Histórico do mês: 2 quedas da Graph API (10 min cada), token do CRM expirou num sábado (ninguém percebeu até segunda), 3% dos leads sem telefone, uma reexecução manual mandou WhatsApp duplicado para 40 vendedores, e a CAPI respondeu 400 por event_time em milissegundos durante 1 dia.",
  tarefa: "Projete o tratamento de erros completo: configuração de retry e On Error por nó, classificação de erros, fila de pendências (estrutura), Error Workflow (campos, gravidade, canais e horários de alerta), reprocessamento idempotente (o que verificar antes de cada ação), alertas de \"silêncio\" e o runbook de resposta para o token expirado no fim de semana.",
  criterios: [
   "Retry só para transitórios e On Error adequado por nó",
   "Fila de pendências com campos úteis e sem dados pessoais desnecessários",
   "Error Workflow com gravidade e canal que alcance alguém no fim de semana",
   "Reprocessamento idempotente (upsert, notificado_em, event_id)",
   "Validação de resposta (CAPI 400) e alerta de silêncio"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para gerar a matriz de erros — e revise cada linha.",
  prompt: "Monte uma matriz de tratamento de erros para um workflow n8n de leads (Webhook → Graph API → CRM → WhatsApp → CAPI): para cada nó, liste erros prováveis (com status HTTP), se deve haver retry, quantas tentativas e espera, o destino dos itens que falharem e o tipo de alerta. Considere idempotência no reprocessamento.",
  validar: [
   "A IA recomendou retry para 4xx de dados (erro)?",
   "Ela considerou que ações já executadas não são desfeitas quando um nó posterior falha?",
   "Os nomes das opções do n8n citadas existem na sua versão?"
  ],
  armadilha: "Matrizes genéricas recomendam \"retry 5x em tudo\", o que agrava rate limits e duplica ações não idempotentes."
 },
 agencia: {
  intro: "Avalie o tratamento de erros da agência (com autorização).",
  tarefas: [
   "Verifique quantos workflows de produção têm Error Workflow configurado.",
   "Liste falhas do último mês e quantas resultaram em perda de dados.",
   "Proponha o Error Workflow padrão."
  ],
  entregavel: "diagnóstico + Error Workflow padrão proposto."
 },
 erros: [
  ["Sem Error Workflow", "Falhas silenciosas por dias."],
  ["Retry em erros de dados", "Repete o erro e desperdiça execuções."],
  ["\"Continue\" sem tratar o erro", "Itens com falha seguem como se estivessem certos."],
  ["Reprocessamento não idempotente", "Mensagens e registros duplicados."],
  ["Alertas só no horário comercial", "Incidentes de fim de semana passam despercebidos."]
 ],
 glossario: [
  ["Retry On Fail","Repetição automática de um nó após falha."],
  ["On Error","Configuração de comportamento do nó em falha (parar, continuar, saída de erro)."],
  ["Error Workflow","Workflow executado quando outro falha."],
  ["Error Trigger","Gatilho do Error Workflow."],
  ["Stop and Error","Nó que força erro com mensagem definida."],
  ["Dead-letter (fila de falhas)","Local onde ficam itens não processados para tratamento posterior."],
  ["Reprocessamento","Nova tentativa controlada de itens que falharam."],
  ["Idempotência","Repetir sem efeito duplicado."]
 ],
 materiais: [M5_DOCS.n8nerr, ["n8n — Error Trigger","https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/","Documentação oficial"], M5_DOCS.n8n],
 quiz: [
  {n:1, q:"Para que serve o Error Workflow?", o:["Excluir erros","Ser executado quando um workflow falha, para registrar e alertar","Repetir nós","Criar credenciais"], c:1, e:"Começa com Error Trigger."},
  {n:2, q:"422 \"telefone inválido\". Melhor tratamento?", o:["Retry 5x","Enviar para revisão com o motivo, sem repetir","Ignorar","Parar o n8n"], c:1, e:"Erro de dados não se resolve repetindo."},
  {n:2, q:"O CRM caiu por 2 horas. Como não perder leads?", o:["Retry On Fail de 2 horas","Fila de pendências + reprocessamento agendado idempotente","Desativar o workflow","Pedir ao cliente para reenviar"], c:1, e:"Retry cobre segundos; fila cobre horas."},
  {n:3, q:"Ao reprocessar, vendedores receberam o WhatsApp duas vezes. Correção?", o:["Desligar WhatsApp","Registrar notificado_em e verificar antes de enviar (idempotência)","Mais retry","Trocar o CRM"], c:1, e:"Ações anteriores à falha não são desfeitas."},
  {n:1, q:"\"Continue (using error output)\" faz o quê?", o:["Ignora o erro","Cria uma saída de erro para tratar os itens que falharam em um ramo próprio","Apaga o item","Reinicia a execução"], c:1, e:"Permite classificar e encaminhar."},
  {n:3, q:"API responde 200 com {\"status\":\"error\"}. Como detectar?", o:["Não é possível","Validar o corpo da resposta (IF) além do status","Retry","Aumentar timeout"], c:1, e:"Status 200 nem sempre é sucesso."}
 ]
};
