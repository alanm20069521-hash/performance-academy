// Módulo 7 — Integração de Marketing e Automação · Aulas 6 a 9
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 6 ============================ */
PA.lessons["m7-l6"] = {
 porque: "leads esfriam em minutos. Distribuição inteligente, SLA medido e cadências de follow-up bem desenhadas frequentemente aumentam mais as vendas do que qualquer otimização de anúncio — e são 100% automatizáveis com o que você já sabe.",
 objetivos: [
  "Escolher e combinar regras de distribuição (rodízio, região, especialidade, score, disponibilidade).",
  "Implementar SLA com escalonamento automático e medição.",
  "Desenhar cadências de follow-up multicanal (WhatsApp, ligação, e-mail) respeitando regras e opt-out.",
  "Medir a eficácia do processo comercial (tempo de contato, taxa de contato, conversão por tentativa)."
 ],
 fundamentos: `
<h3>Regras de distribuição</h3>
<table><tr><th>Regra</th><th>Quando usar</th></tr>
<tr><td>Rodízio (round-robin)</td><td>Equipe homogênea</td></tr>
<tr><td>Por região/unidade</td><td>Atendimento presencial</td></tr>
<tr><td>Por especialidade/produto</td><td>Vendedores especializados (alto padrão, B2B)</td></tr>
<tr><td>Por score</td><td>Leads A para os melhores fechadores</td></tr>
<tr><td>Por disponibilidade</td><td>Plantão, escala, férias (status no CRM)</td></tr>
<tr><td>Por carga</td><td>Quem tem menos leads abertos</td></tr>
<tr><td>Dono anterior</td><td>Lead que retorna vai para quem já atendeu</td></tr></table>

<h3>SLA com escalonamento</h3>
<pre>t = 0      lead atribuído a Ana → notificação (WhatsApp/app do CRM)
t = 5 min  sem registro de contato → lembrete à Ana
t = 15 min ainda sem contato → reatribui ao próximo do rodízio + aviso à coordenação
t = 60 min sem contato → alerta crítico ao gestor</pre>
<p>\"Contato registrado\" precisa ser um evento verificável no CRM (atividade, mudança de etapa, mensagem enviada pelo inbox).</p>

<h3>Cadência de follow-up (exemplo para leads de serviço)</h3>
<table><tr><th>Dia</th><th>Ação</th><th>Canal</th></tr>
<tr><td>D0 (min)</td><td>Mensagem automática de boas-vindas + 1ª ligação</td><td>WhatsApp + telefone</td></tr>
<tr><td>D0 (+3 h)</td><td>2ª tentativa</td><td>Ligação</td></tr>
<tr><td>D1</td><td>Mensagem com informação útil (como funciona a avaliação)</td><td>WhatsApp (template se fora da janela)</td></tr>
<tr><td>D3</td><td>Prova social (depoimento)</td><td>WhatsApp/e-mail</td></tr>
<tr><td>D7</td><td>Última tentativa direta + oferta de ajuda</td><td>Ligação + mensagem</td></tr>
<tr><td>D7+</td><td>Nutrição de baixa frequência (mensal) com opt-out</td><td>E-mail</td></tr></table>
<p>A cadência para quando o lead responde, agenda, pede para parar ou é desqualificado. Respeite janela de 24 h, templates, opt-in/opt-out, horário (não enviar à noite) e frequência.</p>

<h3>Medição do processo comercial</h3>
<ul>
<li>Tempo até o 1º contato (mediana) e % dentro do SLA.</li>
<li>Taxa de contato (conseguiu falar) e em qual tentativa.</li>
<li>Conversão por vendedor (com volume suficiente) e por origem.</li>
<li>Leads sem dono e leads parados por etapa.</li>
</ul>`,
 funcionamento: `
<h3>Como implementar o SLA no n8n</h3>
<p>Opção 1 (simples): ao atribuir, gravar <code>atribuido_em</code> e <code>sla_vence_em</code>; um workflow agendado a cada 5 minutos busca leads com SLA vencido sem atividade e executa a regra de escalonamento. Opção 2: Wait de 15 min após atribuir, depois verificar. A opção 1 é mais auditável e resiste a reinícios.</p>
<h3>Cadências: estado e parada</h3>
<p>Cada lead em cadência tem <code>passo_atual</code> e <code>proximo_envio</code>. O workflow agendado envia os vencidos e avança. Webhooks de resposta (WhatsApp/e-mail) e mudanças de etapa no CRM marcam <code>cadencia_parada</code>. Sem condição de parada, a automação continua mandando mensagens para quem já comprou — péssimo para a marca e para a qualidade do número.</p>
<h3>Humano + automação</h3>
<p>Automação faz o que é repetitivo (avisar, lembrar, mandar a mensagem certa na hora certa, registrar); o vendedor faz a conversa. Tarefas automáticas no CRM (\"ligar para Maria agora\") ajudam o vendedor a seguir a cadência.</p>`,
 labsFund: [{n:"js", h:430, code:`// Simulação de SLA com escalonamento + cadência com parada (relógio em minutos)
const vendedores = ["Ana", "Bruno", "Carla"]; let rr = -1;
const proximo = () => vendedores[(rr = (rr + 1) % vendedores.length)];
const leads = [
  { id: "L1", atribuido: 0,  contatoEm: 3 },     // contatado no SLA
  { id: "L2", atribuido: 5,  contatoEm: null },  // ninguém contata
  { id: "L3", atribuido: 10, contatoEm: 22 }     // contato após lembrete
];
leads.forEach(l => l.dono = proximo());
for (let t = 0; t <= 80; t += 5) {
  for (const l of leads) {
    if (l.contatoEm !== null && l.contatoEm <= t) { if (!l.ok) { l.ok = true; console.log("t=" + t, l.id, "contatado por", l.dono); } continue; }
    const espera = t - l.atribuido;
    if (espera === 5) console.log("t=" + t, l.id, "lembrete para", l.dono);
    if (espera === 15) { const antigo = l.dono; l.dono = proximo(); l.atribuido = t; console.log("t=" + t, l.id, "SLA vencido:", antigo, "→", l.dono, "+ aviso coordenação"); }
    if (t - (l.primeiraAtribuicao ??= l.atribuido) >= 60 && !l.critico) { l.critico = true; console.log("t=" + t, l.id, "ALERTA CRÍTICO ao gestor"); }
  }
}
// Cadência com condição de parada
const cadencia = ["D0 boas-vindas", "D1 como funciona", "D3 depoimento", "D7 última tentativa"];
const eventos = { "D3 depoimento": "lead respondeu" };
for (const passo of cadencia) { if (eventos[passo]) { console.log("Cadência parada antes de", passo, "→", eventos[passo]); break; } console.log("Enviar:", passo); }`}],
 diagrama: {tipo:"fluxo", titulo:"Distribuição, SLA e follow-up", nos:[["Lead no CRM","score + origem"],["Regras","exceções → região → score → rodízio"],["Notifica dono","com resumo"],["SLA","lembrete → reatribui → alerta"],["Cadência","multicanal com parada"],["Métricas","tempo, contato, conversão"]]},
 demo: {
  intro: "Implementação de SLA e cadência para uma clínica com 3 atendentes.",
  ambiente: "n8n + CRM + WhatsApp (simulado)",
  passos: [
   {tela:"Atribuição", campos:[["Regra","lead A → coordenadora; demais → rodízio entre disponíveis"],["CRM","dono, atribuido_em, sla_vence_em (+5 min)"],["Notificação","WhatsApp individual com resumo e link do CRM"]], narracao:"Atribuição com prazo gravado."},
   {tela:"Workflow 'sla' (a cada 5 min)", campos:[["Busca","leads com sla_vence_em < agora e sem atividade"],["Ação 1","lembrete (até 15 min)"],["Ação 2","reatribuição + aviso à coordenação",true]], narracao:"Escalonamento automático e auditável."},
   {tela:"Workflow 'cadencia' (a cada 15 min, 8h–20h)", campos:[["Busca","leads com proximo_envio vencido e cadência ativa"],["Envia","template adequado (fora da janela) ou mensagem livre (dentro)"],["Para","se respondeu, agendou, pediu para parar ou foi desqualificado"]], narracao:"Cadência com horário e parada."},
   {tela:"Painel semanal", campos:[["Mediana até 1º contato","4 min"],["% no SLA","88%"],["Contato na 1ª tentativa","52% · até a 3ª: 79%"],["Leads sem dono","0"]], narracao:"Processo comercial medido."}
  ],
  videos: [{t:"HubSpot Academy — vendas e follow-up", url:"https://academy.hubspot.com", nota:"Curso oficial"},{t:"WhatsApp — templates e janela de atendimento", url:"https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Reatribuição que salvou leads", html:`<p>Com reatribuição aos 15 minutos, a taxa de contato no mesmo dia subiu de 61% para 84%. Vendedores passaram a responder mais rápido para não \"perder\" o lead.</p>`},
  {t:"Exemplo 2 — Cadência sem parada", html:`<p>Uma cadência continuou mandando \"ainda tem interesse?\" para pacientes que já tinham fechado. Reclamações e bloqueios derrubaram a qualidade do número. Condições de parada ligadas à etapa do CRM resolveram.</p>`},
  {t:"Exemplo 3 — Contato na 3ª tentativa", html:`<p>Análise mostrou que 27% dos contatos aconteciam só na 2ª ou 3ª tentativa, mas vendedores desistiam após 1. A cadência automatizada com tarefas no CRM aumentou as vendas sem mudar os anúncios.</p>`}
 ],
 guiada: {
  intro: "Implemente SLA e cadência no seu ambiente de teste.",
  passos: [
   "Rode a simulação da aba Funcionamento e mude o SLA para 10 minutos.",
   "Defina as regras de distribuição (ordem) do seu negócio fictício.",
   "Crie no CRM de teste as propriedades dono, atribuido_em, sla_vence_em, cadencia_passo, proximo_envio, cadencia_parada.",
   "Crie o workflow agendado de SLA com lembrete e reatribuição.",
   "Crie a cadência de 4 passos com horário permitido e condições de parada.",
   "Monte as 4 métricas do processo comercial."
  ],
  check: [
   "Simulação alterada",
   "Regras de distribuição definidas",
   "Propriedades criadas",
   "Workflow de SLA",
   "Cadência com parada",
   "Métricas montadas"
  ]
 },
 independente: {
  cenario: "Uma loja fictícia de móveis planejados recebe 500 leads/mês para 6 consultores (2 de alto padrão). Tempo médio até o 1º contato: 5 h; 30% dos leads nunca recebem retorno; consultores escolhem os leads \"bons\" numa planilha compartilhada; não há follow-up estruturado; fins de semana sem atendimento.",
  tarefa: "Projete o processo: regras de distribuição (incluindo alto padrão, carga e ausências), SLA com escalonamento (dias úteis e fim de semana), cadência multicanal de 14 dias com textos-resumo e regras de parada, tarefas no CRM, métricas e metas, e como implantar sem resistência da equipe. Respeite regras do WhatsApp e LGPD.",
  criterios: [
   "Regras de distribuição justas e completas",
   "SLA com escalonamento e tratamento de fim de semana",
   "Cadência com canais, horários, parada e opt-out",
   "Métricas e metas mensuráveis",
   "Plano de implantação considerando a equipe"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para escrever mensagens da cadência — e revise com as regras do canal.",
  prompt: "Escreva as mensagens de uma cadência de follow-up de 7 dias para leads de uma loja de móveis planejados (D0 boas-vindas, D1 como funciona o projeto, D3 depoimento, D7 última tentativa). Mensagens curtas para WhatsApp, tom humano, sem pressão, indicando que a pessoa pode pedir para parar. Indique quais precisariam ser templates (fora da janela de 24 h) e de qual categoria.",
  validar: [
   "As mensagens fora da janela foram indicadas como template, com categoria correta?",
   "Há pressão excessiva, urgência falsa ou promessas?",
   "O opt-out está claro nas mensagens de marketing?"
  ],
  armadilha: "IAs escrevem follow-ups insistentes e com urgência artificial, que prejudicam a marca e a qualidade do número."
 },
 agencia: {
  intro: "Meça o processo comercial de um cliente (com autorização).",
  tarefas: [
   "Calcule tempo até o 1º contato e taxa de contato do último mês.",
   "Mapeie as regras de distribuição reais (formais ou informais).",
   "Proponha SLA e cadência."
  ],
  entregavel: "diagnóstico comercial com SLA e cadência propostos."
 },
 erros: [
  ["Planilha compartilhada para \"pegar\" leads", "Leads bons disputados, ruins abandonados."],
  ["SLA sem medição", "Promessa vazia."],
  ["Cadência sem condição de parada", "Mensagens a clientes e reclamações."],
  ["Mensagens fora da janela sem template", "Falhas de envio."],
  ["Desistir após 1 tentativa", "Perde-se boa parte dos contatos possíveis."]
 ],
 glossario: [
  ["Distribuição de leads","Regras para atribuir leads a vendedores."],
  ["SLA de contato","Prazo máximo para o primeiro contato."],
  ["Escalonamento","Ações automáticas quando o SLA vence (lembrete, reatribuição, alerta)."],
  ["Cadência","Sequência planejada de contatos em vários canais."],
  ["Condição de parada","Evento que encerra a cadência (resposta, agendamento, opt-out)."],
  ["Taxa de contato","Leads com quem se conseguiu falar ÷ leads."]
 ],
 materiais: [["HubSpot Academy","https://academy.hubspot.com","Curso oficial"], ["WhatsApp — templates","https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates","Documentação técnica oficial"], ["n8n — Schedule Trigger","https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/","Documentação oficial"]],
 quiz: [
  {n:1, q:"O que é escalonamento de SLA?", o:["Aumentar a verba","Ações automáticas quando o prazo de contato vence (lembrete, reatribuição, alerta)","Mudar o lead de etapa","Excluir o lead"], c:1, e:"Evita leads esquecidos."},
  {n:2, q:"Melhor forma de implementar SLA no n8n?", o:["Wait de 1 semana","Gravar prazos no CRM e um workflow agendado que verifica vencidos","Planilha manual","Não implementar"], c:1, e:"Auditável e resistente a reinícios."},
  {n:2, q:"Uma cadência deve parar quando:", o:["Nunca","O lead responde, agenda, pede para parar ou é desqualificado","Após 30 mensagens","No fim do mês"], c:1, e:"Condições de parada protegem a marca."},
  {n:1, q:"Qual métrica mostra a agilidade comercial?", o:["CPM","Mediana do tempo até o 1º contato","CTR","ROAS"], c:1, e:"Velocidade é decisiva."},
  {n:3, q:"27% dos contatos acontecem só na 2ª/3ª tentativa, mas vendedores fazem 1. Ação?", o:["Aumentar verba","Cadência com tarefas automáticas de novas tentativas","Trocar anúncios","Reduzir leads"], c:1, e:"Processo antes de mídia."},
  {n:2, q:"Mensagem de follow-up no D3, sem resposta do cliente desde o D0, no WhatsApp:", o:["Mensagem livre","Template aprovado (fora da janela de 24 h)","Áudio","Não pode enviar nada"], c:1, e:"Regra da janela."}
 ]
};

/* ============================ AULA 7 ============================ */
PA.lessons["m7-l7"] = {
 porque: "esta é a peça que fecha o ciclo: ensinar Meta e Google quais leads viram clientes. Com conversões offline, as campanhas passam a buscar pessoas parecidas com quem compra — e o custo por venda cai mesmo quando o CPL sobe.",
 objetivos: [
  "Mapear etapas do CRM em eventos de conversão para Meta (CAPI para CRM) e Google (importação offline/conversões otimizadas para leads).",
  "Montar os payloads com identificadores corretos (lead_id, gclid, dados com hash), data/hora e valores.",
  "Automatizar o envio no n8n a partir de mudanças de etapa, com idempotência e monitoramento.",
  "Usar os eventos para otimização (leads de conversão, metas de conversão primárias, lances por valor)."
 ],
 fundamentos: `
<h3>Mapa de etapas → eventos</h3>
<table><tr><th>Etapa do CRM</th><th>Meta (CAPI para CRM)</th><th>Google Ads</th><th>Valor sugerido</th></tr>
<tr><td>Lead qualificado</td><td>evento de etapa \"qualificado\" (nome da etapa do funil)</td><td>ação \"Lead qualificado\" (importação)</td><td>valor esperado (ex.: R$ 300)</td></tr>
<tr><td>Avaliação/visita realizada</td><td>evento de etapa</td><td>ação \"Oportunidade\"</td><td>maior</td></tr>
<tr><td>Venda</td><td>evento de etapa \"convertido\"/Purchase</td><td>ação \"Venda\"</td><td>valor real</td></tr></table>
<p>Use poucos eventos bem definidos e estáveis. Na Meta, a integração de CRM permite configurar o funil e otimizar para <b>leads de conversão</b>; no Google, defina quais ações são <b>primárias</b> (usadas nos lances) — normalmente o lead qualificado ou a venda, se houver volume.</p>

<h3>Meta — evento de CRM (Lead Ads)</h3>
<pre>{
  "data": [{
    "event_name": "lead_qualificado",          // nome da etapa configurada
    "event_time": 1766428200,                   // momento real da mudança de etapa (segundos)
    "action_source": "system_generated",
    "user_data": { "lead_id": 444555666777888 },   // leadgen_id do formulário instantâneo
    "custom_data": { "event_source": "crm", "lead_event_source": "HubSpot" }
  }]
}</pre>
<p>Para leads de site (sem lead_id), envie dados de correspondência com hash (em, ph), <code>fbc</code>/<code>fbp</code> e <code>external_id</code>, como na M1-L8. Confira na documentação os campos exigidos para cada caso.</p>

<h3>Google — importação offline</h3>
<pre>Google Click ID, Conversion Name, Conversion Time, Conversion Value, Conversion Currency
Cj0KCQ...,     Lead qualificado, 2026-12-22 14:30:00-03:00, 300, BRL</pre>
<p>Sem gclid (ex.: iOS, lead de outra origem), use <b>conversões otimizadas para leads</b> (e-mail/telefone com hash, capturados na conversão inicial). Envio por: integração nativa do CRM, Gerenciador de dados, upload agendado, API do Google Ads (n8n).</p>

<h3>Valores por etapa</h3>
<pre>valor do lead qualificado ≈ P(venda | qualificado) × lucro bruto da venda
Ex.: 25% × R$ 2.160 = R$ 540</pre>
<p>Valores permitem lances por valor (Google: maximizar valor; Meta: otimização por valor quando disponível) e relatórios de \"valor gerado\" por campanha.</p>

<h3>Regras de qualidade</h3>
<ul>
<li>Envie o mais rápido possível após a mudança de etapa (dentro das janelas aceitas por cada plataforma).</li>
<li>Não envie o mesmo evento duas vezes (idempotência por lead + evento).</li>
<li>Defina etapas por fatos (aula M6-L1); etapas subjetivas ensinam errado.</li>
<li>Respeite consentimento e base legal para compartilhar dados com plataformas.</li>
</ul>`,
 funcionamento: `
<h3>Fluxo no n8n</h3>
<ol><li>Gatilho: webhook do CRM (mudança de etapa) ou workflow agendado que busca mudanças desde a última execução.</li><li>Verifica se a etapa está mapeada e se o evento já foi enviado para esse lead (tabela de envios).</li><li>Monta payloads: Meta (lead_id ou user_data com hash) e Google (gclid ou dados para conversões otimizadas).</li><li>Envia (HTTP Request/nós), trata respostas (events_received; erros de linha no Google).</li><li>Registra o envio (lead, evento, plataforma, status) e alerta falhas.</li></ol>
<h3>Atraso e aprendizado</h3>
<p>Eventos que acontecem dias depois do clique ainda ajudam, mas quanto mais rápido e mais volume, melhor o aprendizado. Por isso o \"lead qualificado\" (que acontece em horas) costuma ser um ótimo evento de otimização, enquanto a venda (semanas) é ótima para medir e para lances por valor quando há volume.</p>
<h3>Diagnóstico</h3>
<p>Meta: Gerenciador de Eventos mostra eventos de CRM recebidos e a configuração do funil. Google: resumo de conversões e histórico de uploads (linhas aceitas/rejeitadas e motivos: gclid inválido, fora da janela, ação inexistente).</p>`,
 labsFund: [{n:"js", h:460, code:`// Mapeia uma mudança de etapa do CRM em eventos para Meta e Google, com idempotência (dados fictícios)
const mapa = { "Qualificado": { meta: "lead_qualificado", google: "Lead qualificado", valor: 540 },
               "Avaliação realizada": { meta: "avaliacao_realizada", google: "Oportunidade", valor: 1200 },
               "Ganho": { meta: "venda", google: "Venda", valor: null } };   // venda usa o valor real
const enviados = new Set(["L-901|venda"]);   // tabela de envios

function eventos(mudanca) {
  const m = mapa[mudanca.etapa];
  if (!m) return { ignorado: "etapa não mapeada" };
  const chave = mudanca.lead.id + "|" + m.meta;
  if (enviados.has(chave)) return { ignorado: "já enviado" };
  const ts = Math.floor(new Date(mudanca.quando).getTime() / 1000);
  const valor = m.valor ?? mudanca.valor;
  const saida = {};
  saida.meta = mudanca.lead.meta_lead_id
    ? { event_name: m.meta, event_time: ts, action_source: "system_generated", user_data: { lead_id: mudanca.lead.meta_lead_id },
        custom_data: { event_source: "crm", lead_event_source: "HubSpot", value: valor, currency: "BRL" } }
    : { event_name: m.meta, event_time: ts, action_source: "system_generated",
        user_data: { em: ["(sha256 do e-mail)"], ph: ["(sha256 do telefone)"], external_id: ["(sha256 " + mudanca.lead.id + ")"] },
        custom_data: { value: valor, currency: "BRL" } };
  saida.google = mudanca.lead.gclid
    ? { "Google Click ID": mudanca.lead.gclid, "Conversion Name": m.google, "Conversion Time": mudanca.quando.replace("T", " "), "Conversion Value": valor, "Conversion Currency": "BRL" }
    : { metodo: "conversões otimizadas para leads", identificadores: "e-mail/telefone com hash", "Conversion Name": m.google, valor };
  enviados.add(chave);
  return saida;
}
console.log(eventos({ etapa: "Qualificado", quando: "2026-12-22T14:30:00-03:00", lead: { id: "L-900", meta_lead_id: 444555666777888 } }));
console.log(eventos({ etapa: "Ganho", quando: "2026-12-30T10:00:00-03:00", valor: 4800, lead: { id: "L-902", gclid: "Cj0KCQ_teste" } }));
console.log(eventos({ etapa: "Ganho", quando: "2026-12-30T10:00:00-03:00", valor: 4800, lead: { id: "L-901" } }));
console.log(eventos({ etapa: "Em contato", quando: "2026-12-22T10:00:00-03:00", lead: { id: "L-903" } }));`}],
 diagrama: {tipo:"fluxo", titulo:"Conversões offline", nos:[["CRM","mudança de etapa"],["n8n","mapa etapa → evento + valor"],["Idempotência","já enviado?"],["Meta","CAPI (lead_id ou hash)"],["Google","gclid ou conversões otimizadas"],["Otimização","leads de conversão / valor"]]},
 demo: {
  intro: "Ativação de conversões offline para uma clínica (Meta e Google).",
  ambiente: "Gerenciador de Eventos + Google Ads + n8n (simulado)",
  passos: [
   {tela:"Meta · Gerenciador de Eventos · Conjunto de dados · Integração CRM", campos:[["Fonte","CRM (HubSpot)"],["Etapas do funil","Novo → Qualificado → Avaliação realizada → Venda",true],["Evento de otimização","lead_qualificado"]], narracao:"Funil configurado na Meta."},
   {tela:"Google Ads · Metas · Conversões", campos:[["Lead qualificado (importação)","Primária · valor 540"],["Venda (importação)","Secundária até ter volume"],["Envio de formulário (site)","Secundária"]], narracao:"Primárias de qualidade para o Smart Bidding."},
   {tela:"n8n · Workflow 'conversoes-offline'", campos:[["Gatilho","webhook HubSpot (etapa mudou)"],["Mapa","etapa → eventos/valores"],["Envios","Meta CAPI + Google (API/upload)"],["Registro","tabela de envios + alerta de falhas",true]], narracao:"Automatizado, idempotente e monitorado."},
   {tela:"Diagnóstico (2 semanas)", campos:[["Meta","eventos lead_qualificado recebidos ✓"],["Google","uploads: 96% aceitos (4% gclid ausente)"]], narracao:"Valide nas duas plataformas."},
   {tela:"Resultado (60 dias)", campos:[["CPL","+12%"],["Taxa lead→avaliação","+38%"],["Custo por avaliação","−21%"]], narracao:"O que importa melhorou, mesmo com CPL maior."}
  ],
  videos: [{t:"Meta — API de Conversões para CRM", url:"https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration", nota:"Documentação técnica oficial"},{t:"Google Ads — importação de conversões offline", url:"https://support.google.com/google-ads/answer/2401634", nota:"Documentação oficial"},{t:"Google Ads — conversões otimizadas para leads", url:"https://support.google.com/google-ads/answer/9888656", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Etapa subjetiva ensinou errado", html:`<p>O evento \"lead quente\" era marcado pela impressão do vendedor; cada um usava um critério. As campanhas aprenderam ruído. Trocado por \"avaliação agendada\" (fato), a otimização melhorou.</p>`},
  {t:"Exemplo 2 — Venda enviada duas vezes", html:`<p>Ao mover o negócio Ganho → Proposta → Ganho (correção do vendedor), a venda foi enviada duas vezes, inflando o ROAS. Tabela de envios por lead+evento resolveu.</p>`},
  {t:"Exemplo 3 — Volume para otimizar", html:`<p>Uma clínica com 8 vendas/mês tentou otimizar o Google para \"Venda\". Sem volume, o lance ficou instável. Otimizar para \"Lead qualificado\" (~70/mês) e usar \"Venda\" como secundária para relatório funcionou.</p>`}
 ],
 guiada: {
  intro: "Configure o envio de conversões offline em ambiente de teste.",
  passos: [
   "Rode o mapeador da aba Funcionamento e adicione a etapa \"Proposta\" com valor.",
   "Defina o mapa de etapas → eventos → valores do seu negócio fictício (com cálculo do valor esperado).",
   "Na Meta (conjunto de dados de laboratório), envie um evento de CRM de teste com test_event_code.",
   "No Google Ads (conta de teste), crie as ações de importação e monte um arquivo de upload de teste.",
   "No n8n, crie o workflow: gatilho de mudança de etapa → mapa → idempotência → envio → registro.",
   "Defina qual evento será otimizado em cada plataforma e por quê (volume, rapidez, qualidade)."
  ],
  check: [
   "Mapeador ampliado",
   "Mapa de eventos e valores definido",
   "Evento de CRM de teste na Meta",
   "Ações de importação e arquivo de teste no Google",
   "Workflow com idempotência",
   "Decisão de evento de otimização justificada"
  ]
 },
 independente: {
  cenario: "Uma escola fictícia de idiomas vende cursos anuais (R$ 3.600, margem 60%). Funil: lead → contato → aula experimental agendada → aula realizada → matrícula. Taxas: 45% agendam, 70% comparecem, 35% matriculam. ~600 leads/mês (Meta Lead Ads 60%, Google Pesquisa 40%). CRM: Pipedrive. As campanhas otimizam para formulário e o CPL está ótimo, mas as matrículas caíram.",
  tarefa: "Projete a solução de conversões offline: mapa de etapas → eventos (Meta e Google), cálculo dos valores esperados por etapa, identificadores por fonte, payloads de exemplo, automação (gatilho, idempotência, registro, monitoramento), escolha do evento de otimização em cada plataforma (com justificativa de volume) e como medir o impacto em 60 dias.",
  criterios: [
   "Mapa de eventos por etapas factuais",
   "Valores calculados corretamente a partir das taxas e margem",
   "Identificadores corretos (lead_id para Lead Ads, gclid/hash para Google)",
   "Automação idempotente e monitorada",
   "Escolha de evento de otimização justificada e plano de medição"
  ],
  min: 650
 },
 ia: {
  intro: "Peça à IA os payloads e confira campo a campo na documentação.",
  prompt: "Monte (1) o JSON de um evento da API de Conversões da Meta para CRM informando que um lead de formulário instantâneo (lead_id 444555666777888) chegou à etapa 'aula_realizada' em 22/12/2026 15:00 (São Paulo), com lead_event_source 'Pipedrive'; e (2) a linha CSV de importação offline do Google Ads para a conversão 'Aula realizada' com gclid fictício, valor 680 BRL. Explique cada campo.",
  validar: [
   "event_time em segundos e no fuso correto?",
   "action_source e custom_data conforme a documentação atual da integração de CRM?",
   "Data/hora do CSV com fuso e nome da conversão idêntico ao do Google Ads?"
  ],
  armadilha: "IAs confundem formatos de diferentes versões (ex.: offline conversions API antiga da Meta) — confirme na documentação vigente."
 },
 agencia: {
  intro: "Avalie o retorno de dados às plataformas em um cliente (com autorização).",
  tarefas: [
   "Verifique se há eventos de CRM na Meta e importações no Google.",
   "Verifique quais conversões são primárias e seus volumes.",
   "Proponha o mapa de eventos."
  ],
  entregavel: "proposta de conversões offline com mapa e valores."
 },
 erros: [
  ["Etapas subjetivas como evento", "Ruído no aprendizado."],
  ["Enviar o mesmo evento duas vezes", "Métricas e otimização distorcidas."],
  ["Otimizar para evento sem volume", "Lances instáveis."],
  ["event_time do envio em vez do evento", "Atribuição errada."],
  ["Sem monitorar uploads/recepção", "Falhas silenciosas."]
 ],
 glossario: [
  ["Conversão offline","Evento do CRM/venda enviado às plataformas."],
  ["CAPI para CRM","Integração da Meta para eventos de etapas de leads."],
  ["lead_id","ID do lead do formulário instantâneo usado na CAPI para CRM."],
  ["Leads de conversão","Otimização da Meta para leads que avançam no funil."],
  ["Valor esperado","Probabilidade de venda × lucro, usado como valor de conversão."],
  ["Tabela de envios","Registro para garantir idempotência dos eventos enviados."]
 ],
 materiais: [M7_DOCS.capicrm, M7_DOCS.gadsOffline, M7_DOCS.gadsEC, M7_DOCS.capi],
 quiz: [
  {n:1, q:"Qual identificador liga um evento de CRM a um lead do formulário instantâneo da Meta?", o:["gclid","lead_id (leadgen_id)","utm_source","fbp"], c:1, e:"Usado na CAPI para CRM."},
  {n:2, q:"25% dos qualificados compram; lucro por venda R$ 2.000. Valor do lead qualificado?", o:["R$ 2.000","R$ 500","R$ 250","R$ 8.000"], c:1, e:"0,25 × 2.000."},
  {n:2, q:"Com 8 vendas/mês, qual evento usar para otimizar?", o:["Venda","Um evento mais frequente e factual (lead qualificado/avaliação realizada)","Clique","Visualização"], c:1, e:"Volume para aprender."},
  {n:1, q:"Sem gclid, como enviar a conversão ao Google?", o:["Impossível","Conversões otimizadas para leads (e-mail/telefone com hash)","Pelo fbclid","Por e-mail"], c:1, e:"Identificadores do usuário com hash."},
  {n:3, q:"Venda enviada duas vezes após correção de etapa. Prevenção?", o:["Não corrigir etapas","Tabela de envios por lead+evento (idempotência)","Desligar o webhook","Enviar manualmente"], c:1, e:"Evita duplicidade."},
  {n:2, q:"Após ativar conversões offline, o CPL subiu 12% e o custo por avaliação caiu 21%. Avaliação?", o:["Piorou","Melhorou: a métrica de negócio é o custo por avaliação/venda","Neutro","Desativar"], c:1, e:"Qualidade importa mais que preço do lead."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m7-l8"] = {
 porque: "o relatório integrado responde a pergunta que todo dono faz: \"quanto custa um cliente em cada canal e campanha?\". Juntar gasto de mídia e resultados do CRM num modelo de dados confiável é o que transforma o gestor de tráfego em parceiro de negócio.",
 objetivos: [
  "Modelar os dados de um relatório de receita: gasto diário, leads, oportunidades, vendas e chaves de junção.",
  "Calcular custo por lead, por oportunidade e por venda, receita e ROAS real por campanha e canal.",
  "Escolher a lógica de atribuição do relatório (primeira/última origem) e trabalhar com coortes.",
  "Automatizar a coleta (n8n/conectores) e montar o painel (Looker Studio/planilha)."
 ],
 fundamentos: `
<h3>Modelo de dados</h3>
<table><tr><th>Tabela</th><th>Granularidade</th><th>Campos-chave</th><th>Fonte</th></tr>
<tr><td>midia_diaria</td><td>dia × plataforma × campanha</td><td>data, plataforma, campanha (nome normalizado/ID), gasto, impressões, cliques</td><td>APIs/exports Meta e Google</td></tr>
<tr><td>leads</td><td>1 por lead</td><td>id, criado_em, origem (utm_campaign ou ID), etapa</td><td>CRM</td></tr>
<tr><td>oportunidades/vendas</td><td>1 por negócio</td><td>lead_id, status, valor, fechado_em</td><td>CRM/financeiro</td></tr></table>
<p>A junção é pela <b>campanha</b> (nome padronizado nas UTMs = nome na plataforma, ou ID da campanha via <code>utm_id={{campaign.id}}</code>/ValueTrack). Sem nomenclatura consistente (M1-L2, M3-L6), não há relatório.</p>

<h3>Métricas</h3>
<pre>Custo por lead (CPL)            = gasto ÷ leads
Custo por lead qualificado      = gasto ÷ leads qualificados
Custo por oportunidade          = gasto ÷ oportunidades
Custo por venda (CAC de mídia)  = gasto ÷ vendas
ROAS real                       = receita (CRM) ÷ gasto
Lucro após mídia                = receita × margem − gasto</pre>

<h3>Atribuição no relatório</h3>
<ul>
<li><b>Última origem</b> (do lead/conversão): mais simples, favorece canais de fundo.</li>
<li><b>Primeira origem</b>: favorece quem gerou a demanda.</li>
<li>Escolha uma como padrão, deixe explícita no painel e, se possível, mostre as duas. Lembre: é atribuição, não incrementalidade (M3-L5).</li>
</ul>

<h3>Coortes</h3>
<p>Para ciclos longos, analise por coorte de criação do lead: \"leads de novembro geraram X vendas até hoje\". Comparar gasto de novembro com vendas de novembro (que vieram de leads de outubro) distorce o custo por venda em meses de mudança de verba.</p>

<h3>Automação da coleta</h3>
<ul>
<li>n8n agendado: busca gasto diário (APIs Meta Insights e Google Ads, ou conectores) e grava em planilha/banco; exporta leads/vendas do CRM.</li>
<li>Conectores pagos (ex.: Supermetrics e similares) para quem não quer construir.</li>
<li>Banco (Postgres/BigQuery) quando o volume cresce; Looker Studio por cima.</li>
</ul>`,
 funcionamento: `
<h3>Por que o relatório integrado diverge das plataformas</h3>
<p>Plataformas atribuem conversões pelas suas regras (visualização, janelas); o CRM usa a origem capturada. Leads sem origem (cobertura &lt; 100%) ficam em \"não atribuído\" — mostre essa linha, não a esconda. A meta é aumentar a cobertura de origem (aula 3).</p>
<h3>Qualidade dos dados</h3>
<p>Antes de publicar: totais de gasto batem com as plataformas? Total de leads bate com o CRM? Há campanhas no CRM que não existem na mídia (nomes divergentes)? Um painel de reconciliação evita conclusões erradas.</p>
<h3>SQL para o relatório</h3>
<p>O laboratório desta aula usa o banco do Módulo 4 mais uma tabela de gasto: com CTEs (<code>WITH</code>) você agrega cada fonte separadamente e junta por campanha — evitando a multiplicação de linhas de juntar tabelas de granularidades diferentes diretamente.</p>`,
 labsFund: [{n:"sql", h:330, code:`-- Relatório de receita por campanha (gasto da mídia + leads e vendas do CRM)
CREATE TABLE IF NOT EXISTS midia (data TEXT, plataforma TEXT, campanha TEXT, gasto REAL);
DELETE FROM midia;
INSERT INTO midia VALUES
 ('2026-11-01','meta','sorriso_leads_tofu_202611',2400), ('2026-11-01','meta','sorriso_remarketing_202611',600),
 ('2026-11-01','google','sorriso_pesquisa_implante',1800), ('2026-11-01','google','sorriso_pesquisa_alinhador',900);

WITH g AS (SELECT campanha, plataforma, SUM(gasto) AS gasto FROM midia GROUP BY campanha, plataforma),
     l AS (SELECT utm_campaign AS campanha, COUNT(*) AS leads FROM leads GROUP BY utm_campaign),
     v AS (SELECT l.utm_campaign AS campanha, COUNT(*) AS vendas, SUM(o.valor) AS receita
           FROM oportunidades o JOIN leads l ON l.id = o.lead_id WHERE o.status = 'ganha' GROUP BY l.utm_campaign)
SELECT g.plataforma, g.campanha, g.gasto,
       COALESCE(l.leads,0) AS leads, ROUND(g.gasto / NULLIF(l.leads,0), 2) AS cpl,
       COALESCE(v.vendas,0) AS vendas, ROUND(g.gasto / NULLIF(v.vendas,0), 2) AS custo_por_venda,
       COALESCE(v.receita,0) AS receita, ROUND(COALESCE(v.receita,0) / g.gasto, 2) AS roas_real
FROM g LEFT JOIN l ON l.campanha = g.campanha LEFT JOIN v ON v.campanha = g.campanha
ORDER BY custo_por_venda IS NULL, custo_por_venda;`}],
 diagrama: {tipo:"arvore", titulo:"Modelo do relatório integrado", niveis:[
  [["Painel","custo por venda e ROAS real por campanha"]],
  [["midia_diaria","APIs/exports (gasto)"],["leads","CRM (origem, etapa)"],["vendas","CRM/financeiro (valor)"]],
  [["Chave","campanha padronizada / ID · coortes por data de criação"]]
 ]},
 demo: {
  intro: "Construção do relatório de receita de uma clínica com n8n, planilha/banco e Looker Studio.",
  ambiente: "n8n + Google Planilhas/Postgres + Looker Studio (simulado)",
  passos: [
   {tela:"n8n · Coleta diária 6h", campos:[["Meta","Insights por campanha (ontem) → midia_diaria"],["Google","relatório por campanha (ontem) → midia_diaria"],["CRM","leads e negócios alterados → leads/vendas"]], narracao:"Base atualizada todo dia sem trabalho manual."},
   {tela:"Reconciliação", campos:[["Gasto (base × plataformas)","diferença 0,3% ✓"],["Leads (base × CRM)","✓"],["Leads sem origem","9% (meta < 5%)",true]], narracao:"Confiar antes de apresentar."},
   {tela:"Consulta/visão 'receita_por_campanha'", campos:[["Colunas","gasto, leads, qualificados, oportunidades, vendas, receita, custo por venda, ROAS real"],["Atribuição","última origem (padrão) · aba com primeira origem"]], narracao:"A mesma lógica do laboratório SQL."},
   {tela:"Looker Studio · Página Receita", campos:[["Scorecards","Vendas 18 · Custo por venda R$ 397 · ROAS real 9,1"],["Tabela","campanhas ordenadas por custo por venda"],["Nota","\"Não atribuído: 9% dos leads\""]], narracao:"Painel honesto, com a lacuna de origem visível."}
  ],
  videos: [{t:"Looker Studio — Central de Ajuda", url:"https://support.google.com/looker-studio", nota:"Documentação oficial"},{t:"Meta Marketing API — Insights", url:"https://developers.facebook.com/docs/marketing-api/insights", nota:"Documentação técnica oficial"},{t:"Google Ads API — relatórios", url:"https://developers.google.com/google-ads/api/docs/reporting/overview", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — A campanha \"cara\" que era a melhor", html:`<p>Pesquisa de implante: CPL R$ 60 (o mais caro). No relatório integrado: custo por venda R$ 360 (o menor) e ROAS real 13. A campanha de formulário mais barata tinha custo por venda de R$ 1.200.</p>`},
  {t:"Exemplo 2 — Join que multiplicou receita", html:`<p>Juntar diretamente a tabela de gasto diário (30 linhas por campanha) com vendas multiplicou a receita por 30. Agregar cada tabela antes (CTEs) e depois juntar resolveu.</p>`},
  {t:"Exemplo 3 — Coorte", html:`<p>Em dezembro a verba dobrou. Custo por venda \"de dezembro\" parecia ótimo porque as vendas vinham de leads de novembro. Pela coorte, os leads de dezembro tinham custo por venda 30% maior — informação crucial para decidir manter a verba.</p>`}
 ],
 guiada: {
  intro: "Use o laboratório SQL e depois monte o painel.",
  labs: [{n:"sql", h:110, code:"SELECT utm_campaign, COUNT(*) AS leads, SUM(etapa IN ('Qualificado','Ganho')) AS qualificados_ou_ganhos FROM leads GROUP BY utm_campaign;"}],
  passos: [
   "Rode a consulta da aba Funcionamento e explique cada CTE com suas palavras.",
   "Altere para incluir a coluna de qualificados e o custo por qualificado.",
   "Adicione uma linha de \"não atribuído\" (leads com campanha sem gasto ou origem orgânica).",
   "Escreva a versão por plataforma (soma das campanhas por meta/google).",
   "Monte a base em planilha com dados fictícios e um painel no Looker Studio com scorecards, tabela e nota de atribuição.",
   "Escreva o procedimento de reconciliação diária."
  ],
  check: [
   "CTEs explicadas",
   "Custo por qualificado adicionado",
   "Não atribuído tratado",
   "Visão por plataforma",
   "Painel montado",
   "Reconciliação descrita"
  ]
 },
 independente: {
  cenario: "Uma empresa fictícia de energia solar (ticket R$ 24.000, margem 22%, ciclo de venda de 45 dias) investe em Meta, Google e YouTube. O diretor quer um relatório mensal confiável de custo por venda e lucro após mídia por canal e campanha. Hoje: 30% dos leads sem origem, nomes de campanha diferentes entre UTMs e plataformas, vendas registradas pelo financeiro numa planilha separada do CRM.",
  tarefa: "Projete o relatório: modelo de dados (tabelas, chaves, granularidade), coleta automatizada, padronização de nomes/IDs, regras de atribuição e coorte (considerando o ciclo de 45 dias), métricas e fórmulas (inclusive lucro após mídia), reconciliações, o painel (páginas e elementos) e um SQL de exemplo para custo por venda por campanha por coorte.",
  criterios: [
   "Modelo de dados com chaves e granularidade corretas",
   "Padronização de campanhas (nomes ou IDs) e integração com financeiro",
   "Coortes adequadas ao ciclo de venda",
   "Métricas corretas incluindo lucro após mídia",
   "SQL de exemplo correto e reconciliações"
  ],
  min: 650
 },
 ia: {
  intro: "Peça SQL à IA e teste no laboratório.",
  prompt: "Com as tabelas midia(data, plataforma, campanha, gasto), leads(id, criado_em, utm_campaign, etapa) e oportunidades(lead_id, valor, status, fechado_em), escreva SQL (SQLite) para: (1) custo por venda e ROAS real por plataforma; (2) por coorte mensal de criação do lead: leads, vendas até hoje e receita. Use CTEs e evite multiplicação de linhas.",
  validar: [
   "Rode no laboratório (crie a tabela midia como na aba Funcionamento).",
   "Os totais de gasto e receita batem com somas simples de cada tabela?",
   "A coorte usa a data de criação do lead (não a de fechamento)?"
  ],
  armadilha: "SQL gerado por IA frequentemente junta tabelas de granularidades diferentes antes de agregar, inflando valores."
 },
 agencia: {
  intro: "Monte (ou avalie) o relatório integrado de um cliente (com autorização).",
  tarefas: [
   "Verifique se nomes de campanha nas UTMs batem com as plataformas.",
   "Calcule o custo por venda por campanha do último mês (mesmo que manualmente).",
   "Compare com o que o cliente achava ser a melhor campanha."
  ],
  entregavel: "relatório integrado de 1 mês com insights."
 },
 erros: [
  ["Juntar tabelas antes de agregar", "Valores multiplicados."],
  ["Nomes de campanha inconsistentes", "Junções falham."],
  ["Esconder leads não atribuídos", "Conclusões enviesadas."],
  ["Misturar meses em ciclos longos", "Custo por venda distorcido; use coortes."],
  ["Somar conversões das plataformas", "Dupla contagem; use CRM."]
 ],
 glossario: [
  ["Relatório integrado","Relatório que une gasto de mídia e resultados do CRM/vendas."],
  ["Granularidade","Nível de detalhe de uma tabela (dia × campanha, lead, venda)."],
  ["CTE (WITH)","Consulta nomeada usada como etapa em SQL."],
  ["ROAS real","Receita do CRM/financeiro ÷ gasto."],
  ["Coorte","Grupo de leads criados no mesmo período."],
  ["Não atribuído","Leads/vendas sem origem identificada."],
  ["Reconciliação","Conferência de totais entre fontes."]
 ],
 materiais: [M7_DOCS.looker, ["Meta Marketing API — Insights","https://developers.facebook.com/docs/marketing-api/insights","Documentação técnica oficial"], ["Google Ads API — relatórios","https://developers.google.com/google-ads/api/docs/reporting/overview","Documentação técnica oficial"]],
 quiz: [
  {n:1, q:"Qual a chave para juntar gasto e leads?", o:["Nome do vendedor","Campanha padronizada (nome igual na UTM e na plataforma) ou ID","Data de nascimento","Cidade"], c:1, e:"Nomenclatura/IDs consistentes."},
  {n:2, q:"Por que agregar cada tabela antes de juntar?", o:["Estética","Evitar multiplicação de linhas por granularidades diferentes","Exigência do Looker","Reduzir custo"], c:1, e:"CTEs por fonte, depois junção."},
  {n:2, q:"Gasto R$ 3.000, 6 vendas, receita R$ 28.800. Custo por venda e ROAS real?", o:["R$ 500 e 9,6","R$ 300 e 9,6","R$ 500 e 0,1","R$ 4.800 e 6"], c:0, e:"3.000/6 = 500; 28.800/3.000 = 9,6."},
  {n:1, q:"Leads sem origem devem:", o:["Ser excluídos do relatório","Aparecer como \"não atribuído\" e ter meta de redução","Ir para o Google","Ir para a Meta"], c:1, e:"Transparência."},
  {n:3, q:"Ciclo de venda de 45 dias e verba dobrada no mês. Como avaliar custo por venda?", o:["Vendas do mês ÷ gasto do mês","Por coorte de criação do lead, acompanhando vendas ao longo do tempo","Pelo CPL","Pelo ROAS da plataforma"], c:1, e:"Coortes evitam distorção."},
  {n:2, q:"Qual fórmula calcula o lucro após mídia?", o:["receita − gasto","receita × margem − gasto","gasto ÷ receita","receita ÷ margem"], c:1, e:"Margem antes de descontar a mídia."}
 ]
};

/* ============================ AULA 9 ============================ */
PA.lessons["m7-l9"] = {
 porque: "operações integradas têm muitas peças; quando o resultado cai, o problema pode estar em qualquer uma. Esta aula fecha o módulo com um método de auditoria de ponta a ponta e um plano de 30 dias — exatamente o que um consultor ou analista sênior entrega.",
 objetivos: [
  "Auditar a operação de ponta a ponta: mídia, página, captura, CRM, atendimento, conversões offline e relatório.",
  "Quantificar o gargalo e o impacto de cada melhoria.",
  "Priorizar um plano de 30 dias (ICE) com donos, métricas e marcos.",
  "Apresentar o diagnóstico e o plano à gestão."
 ],
 fundamentos: `
<h3>Checklist de auditoria (por camada)</h3>
<table><tr><th>Camada</th><th>Verificar</th></tr>
<tr><td>Mídia</td><td>Estrutura, objetivos/eventos, públicos, criativos, termos/negativas, lances, frequência (Módulos 1–2)</td></tr>
<tr><td>Página</td><td>Coerência, velocidade, formulário, conversão por canal/dispositivo (aula 2)</td></tr>
<tr><td>Rastreamento</td><td>Pixel/CAPI/tag, deduplicação, consentimento, cobertura de origem no CRM (aulas 3–4)</td></tr>
<tr><td>Integração</td><td>Leads de todas as fontes no CRM em tempo real, duplicados, reconciliação (aula 5, Módulo 5)</td></tr>
<tr><td>Atendimento</td><td>Tempo até contato, taxa de contato, SLA, cadência, bot/IA (aula 6, Módulo 6)</td></tr>
<tr><td>Retorno</td><td>Conversões offline ativas e primárias corretas (aula 7)</td></tr>
<tr><td>Relatório</td><td>Custo por venda por campanha, coortes, não atribuído (aula 8)</td></tr>
<tr><td>Governança</td><td>Acessos, credenciais, LGPD, documentação, monitoramento</td></tr></table>

<h3>Quantificar o impacto</h3>
<p>Para cada problema, estime o efeito em vendas: \"taxa de contato de 55% para 80% = +45% de vendas com o mesmo investimento\"; \"cobertura de origem de 60% para 95% = relatório confiável para realocar R$ 8 mil/mês\". Use a calculadora de funil (aba Funcionamento) e a matemática do Módulo 3.</p>

<h3>Plano de 30 dias</h3>
<pre>Semana 1  Correções críticas: rastreamento quebrado, leads perdidos, credenciais, SLA básico
Semana 2  Integração e atendimento: CRM em tempo real, distribuição, cadência
Semana 3  Conversões offline e ajuste de otimização das campanhas
Semana 4  Relatório integrado, testes priorizados, revisão de resultados</pre>
<p>Cada ação com dono (agência × cliente), prazo, métrica de sucesso e dependências. Comunique quick wins cedo.</p>

<h3>Apresentação à gestão</h3>
<ol><li>Resultado atual × meta (em vendas e custo por venda).</li><li>Onde está o gargalo (com números).</li><li>O que faremos (plano com donos) e o impacto esperado (faixa).</li><li>O que precisamos do cliente (decisões, acessos, equipe).</li><li>Como vamos medir.</li></ol>`,
 funcionamento: `
<h3>O efeito multiplicador</h3>
<p>Melhorias em etapas diferentes se multiplicam: +20% na conversão da página × +30% na taxa de contato × +15% no fechamento ≈ +79% em vendas com o mesmo investimento. Por isso a operação integrada costuma superar qualquer ajuste isolado de mídia.</p>
<h3>Cuidado com mudanças simultâneas</h3>
<p>No plano de 30 dias, várias mudanças acontecem; separe o que é correção (não precisa teste — está quebrado) do que é hipótese (precisa teste controlado). Registre datas no histórico para interpretar os resultados.</p>
<h3>Sustentação</h3>
<p>Depois dos 30 dias: rotina semanal (funil, SLA, alertas), mensal (relatório integrado, testes, unit economics) e trimestral (calibração de score, revisão de eventos e estrutura).</p>`,
 tool: "funil",
 diagrama: {tipo:"fluxo", titulo:"Auditoria de ponta a ponta", nos:[["Mídia",""],["Página",""],["Rastreamento",""],["CRM e integração",""],["Atendimento",""],["Retorno + relatório","→ plano de 30 dias"]]},
 demo: {
  intro: "Auditoria e plano de 30 dias para uma escola de idiomas.",
  ambiente: "Documento de auditoria (simulado)",
  passos: [
   {tela:"Números do mês", campos:[["Gasto","R$ 18.000"],["Leads","720 · CPL R$ 25"],["Matrículas","22 · custo por matrícula R$ 818 (meta R$ 600)"]], narracao:"Resultado abaixo da meta apesar do CPL bom."},
   {tela:"Achados por camada", campos:[["Rastreamento","origem em 58% dos leads"],["Atendimento","mediana até contato 3 h; taxa de contato 49%",true],["Retorno","campanhas otimizando para formulário"],["Página","conversão mobile 3,1% (desktop 7%)"]], narracao:"Gargalos fora da mídia."},
   {tela:"Impacto estimado", campos:[["Contato 49% → 75%","+53% matrículas"],["Mobile 3,1% → 5%","+40% leads"],["Conversões offline","melhor qualidade em 4–8 semanas"]], narracao:"Quantificar orienta a prioridade."},
   {tela:"Plano de 30 dias", campos:[["S1","SLA + mensagem automática + corrigir captura de origem (agência + escola)"],["S2","página mobile + cadência"],["S3","conversões offline (aula experimental e matrícula)"],["S4","relatório integrado + revisão"]], narracao:"Ações com donos e métricas."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — O gargalo não era a mídia", html:`<p>O cliente pediu \"novos anúncios\". A auditoria mostrou 41% de leads nunca contatados. SLA e cadência aumentaram as vendas em 36% em 30 dias com os mesmos anúncios.</p>`},
  {t:"Exemplo 2 — Quick win de rastreamento", html:`<p>Um redirecionamento removia o gclid. Corrigido no dia 2, o relatório passou a mostrar o Google como melhor canal por custo por venda, e a verba foi realocada no fim do mês.</p>`},
  {t:"Exemplo 3 — Apresentação que gerou decisão", html:`<pre>Resultado: 22 matrículas (meta 30) · custo por matrícula R$ 818 (meta R$ 600)
Gargalo: 51% dos leads não são contatados; mediana de 3 h até o 1º contato
Plano: SLA de 5 min + reatribuição + mensagem automática (S1), cadência (S2)
Impacto esperado: +30 a +50% de matrículas com a mesma verba
Precisamos: escala de atendimento aos sábados e acesso ao Pipedrive (admin)</pre>`}
 ],
 guiada: {
  intro: "Faça uma auditoria completa de um caso fictício (ou cliente com autorização).",
  passos: [
   "Use a calculadora de funil (aba Funcionamento) com os números de um caso e identifique o gargalo.",
   "Preencha o checklist de auditoria por camada com achados e evidências.",
   "Quantifique o impacto de 3 melhorias.",
   "Priorize com ICE e monte o plano de 30 dias com donos e métricas.",
   "Escreva a apresentação de 5 partes para a gestão.",
   "Defina a rotina de sustentação (semanal, mensal, trimestral)."
  ],
  check: [
   "Gargalo identificado com a calculadora",
   "Checklist de auditoria preenchido",
   "Impacto quantificado",
   "Plano de 30 dias priorizado",
   "Apresentação escrita",
   "Rotina de sustentação definida"
  ]
 },
 independente: {
  cenario: "Uma clínica fictícia de estética (3 unidades) investe R$ 25.000/mês: Meta (Lead Ads e mensagens) e Google (Pesquisa e PMax). Dados do mês: 1.100 leads (CPL R$ 22,7), 380 agendamentos, 210 comparecimentos, 52 vendas (ticket médio R$ 2.900, margem 50%). Achados: PMax sem exclusão de marca; 35% dos leads sem origem; tempo até contato de 2 h; cadência inexistente; Lead Ads de volume; nenhuma conversão offline; relatório só com métricas das plataformas; credenciais do n8n em conta pessoal de ex-funcionário; bot no WhatsApp sem transbordo.",
  tarefa: "Entregue a auditoria completa: achados por camada com evidência e risco, quantificação do impacto (use o funil e unit economics: custo por venda, lucro após mídia), priorização ICE, plano de 30 dias com donos/métricas/marcos, plano de sustentação e a apresentação para os sócios.",
  criterios: [
   "Achados organizados por camada com risco",
   "Cálculos corretos (custo por venda ≈ R$ 481, lucro após mídia) e impacto estimado",
   "Priorização coerente (correções críticas e segurança primeiro)",
   "Plano de 30 dias com donos e métricas",
   "Apresentação executiva clara"
  ],
  min: 700
 },
 ia: {
  intro: "Use a IA como \"segundo auditor\".",
  prompt: "Atue como consultor sênior de marketing e operações comerciais. Revise esta auditoria e plano de 30 dias (cole os seus). Aponte achados que eu não considerei, prioridades fora de ordem, estimativas de impacto otimistas demais, riscos (técnicos, LGPD, equipe) e como eu poderia apresentar com mais clareza para os sócios.",
  validar: [
   "As estimativas de impacto sugeridas têm base nos números do caso?",
   "A IA manteve a prioridade de correções críticas (segurança, leads perdidos)?",
   "Incorpore apenas o que tem evidência."
  ],
  armadilha: "IAs tendem a propor planos com ações demais para 30 dias. Foco é parte da qualidade."
 },
 agencia: {
  intro: "Faça a auditoria de ponta a ponta de um cliente real (com autorização).",
  tarefas: [
   "Aplique o checklist por camada.",
   "Quantifique o gargalo principal.",
   "Proponha o plano de 30 dias ao gestor."
  ],
  entregavel: "auditoria completa + plano de 30 dias."
 },
 erros: [
  ["Auditar só a mídia", "Gargalos fora da mídia passam despercebidos."],
  ["Achados sem evidência", "Baixa credibilidade."],
  ["Plano sem donos", "Nada acontece."],
  ["Prometer número exato", "Use faixas e premissas."],
  ["Esquecer segurança/governança", "Riscos que podem parar a operação."]
 ],
 glossario: [
  ["Auditoria de ponta a ponta","Revisão de todas as camadas da operação de aquisição."],
  ["Quick win","Melhoria rápida e de alto impacto."],
  ["Plano de 30 dias","Sequência priorizada de ações com donos e métricas."],
  ["Sustentação","Rotinas para manter e melhorar a operação depois da implantação."],
  ["Efeito multiplicador","Ganho composto de melhorias em várias etapas do funil."]
 ],
 materiais: [M7_DOCS.looker, M7_DOCS.capicrm, M7_DOCS.gadsOffline],
 quiz: [
  {n:1, q:"O que uma auditoria de ponta a ponta inclui além da mídia?", o:["Nada","Página, rastreamento, CRM/integração, atendimento, conversões offline, relatório e governança","Só criativos","Só o site"], c:1, e:"Todas as camadas."},
  {n:2, q:"Taxa de contato vai de 50% para 75%, o resto igual. Vendas:", o:["+25%","+50%","+5%","Iguais"], c:1, e:"75/50 = 1,5."},
  {n:2, q:"Gasto R$ 25.000, 52 vendas. Custo por venda?", o:["R$ 481","R$ 22,7","R$ 2.900","R$ 1.300"], c:0, e:"25.000 ÷ 52 ≈ R$ 481."},
  {n:1, q:"O que vem primeiro no plano de 30 dias?", o:["Novos criativos","Correções críticas (leads perdidos, rastreamento quebrado, credenciais/segurança)","Dashboard bonito","Teste de lift"], c:1, e:"Pare de perder antes de otimizar."},
  {n:3, q:"+20% página, +30% contato e +15% fechamento. Efeito aproximado em vendas?", o:["+65%","+79%","+20%","+30%"], c:1, e:"1,2 × 1,3 × 1,15 ≈ 1,79."},
  {n:2, q:"Na apresentação à gestão, o impacto esperado deve ser:", o:["Um número exato garantido","Uma faixa com premissas","Omitido","O dobro do real"], c:1, e:"Honestidade e premissas."}
 ]
};
