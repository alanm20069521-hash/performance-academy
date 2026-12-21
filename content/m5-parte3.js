// Módulo 5 — n8n e Make · Aulas 9 a 13
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 9 ============================ */
PA.lessons["m5-l9"] = {
 porque: "muitos clientes e agências usam Make. Saber construir o mesmo fluxo em Make e n8n — e escolher conscientemente entre eles — amplia seu mercado de trabalho e evita a dependência de uma única ferramenta.",
 objetivos: [
  "Montar cenários no Make com gatilhos instantâneos e por agendamento, módulos, mapeamento e funções.",
  "Usar filtros, routers, iterators e aggregators (o equivalente a IF/Switch/Split/Aggregate).",
  "Configurar tratamento de erros (diretivas Ignore, Resume, Commit, Rollback, Break) e execuções incompletas.",
  "Estimar consumo (operações/créditos) e comparar Make e n8n para um caso real."
 ],
 fundamentos: `
<h3>Vocabulário: Make × n8n</h3>
<table><tr><th>Make</th><th>n8n</th><th>Descrição</th></tr>
<tr><td>Cenário</td><td>Workflow</td><td>O fluxo automatizado</td></tr>
<tr><td>Módulo</td><td>Nó</td><td>Uma etapa</td></tr>
<tr><td>Bundle</td><td>Item</td><td>Unidade de dados</td></tr>
<tr><td>Gatilho instantâneo (webhook) / agendado (polling)</td><td>Webhook / Schedule / app trigger</td><td>Início</td></tr>
<tr><td>Filtro (entre módulos)</td><td>Filter / IF</td><td>Condição</td></tr>
<tr><td>Router</td><td>Switch</td><td>Vários caminhos</td></tr>
<tr><td>Iterator</td><td>Split Out</td><td>Separar array em bundles</td></tr>
<tr><td>Aggregator (array, texto, numérico)</td><td>Aggregate / Code</td><td>Juntar bundles</td></tr>
<tr><td>Data store</td><td>Tabela/static data/banco</td><td>Guardar estado</td></tr>
<tr><td>Error handler (diretivas)</td><td>On Error / Error Workflow</td><td>Tratamento de erro</td></tr>
<tr><td>HTTP – Make a request</td><td>HTTP Request</td><td>Chamar APIs</td></tr></table>

<h3>Mapeamento e funções</h3>
<p>No Make, você arrasta campos de módulos anteriores (mapeamento visual) e usa funções: <code>lower()</code>, <code>trim()</code>, <code>replace(texto; /\\D/g; )</code>, <code>formatDate(data; DD/MM/YYYY HH:mm; America/Sao_Paulo)</code>, <code>parseDate()</code>, <code>if()</code>, <code>ifempty()</code>, <code>get()</code>, <code>map()</code>. A lógica é a mesma do JavaScript do Módulo 4.</p>

<h3>Agendamento e gatilhos</h3>
<ul>
<li><b>Instantâneo</b> (webhooks): executa ao receber o evento.</li>
<li><b>Polling/agendado</b>: o cenário roda a cada X minutos e o módulo gatilho busca novidades (consome operações/créditos mesmo sem dados em alguns casos).</li>
</ul>

<h3>Tratamento de erros (diretivas)</h3>
<table><tr><th>Diretiva</th><th>Efeito</th></tr>
<tr><td>Ignore</td><td>Ignora o erro e segue com os demais bundles</td></tr>
<tr><td>Resume</td><td>Substitui a saída com um valor alternativo e continua</td></tr>
<tr><td>Commit</td><td>Para o cenário mantendo o que foi feito</td></tr>
<tr><td>Rollback</td><td>Para e tenta reverter (em módulos transacionais)</td></tr>
<tr><td>Break</td><td>Guarda o bundle como execução incompleta para tentar de novo (pode reprocessar automaticamente)</td></tr></table>
<p>Ative o armazenamento de <b>execuções incompletas</b> para não perder dados em falhas e configure notificações de erro.</p>

<h3>Custos</h3>
<p>O Make cobra pelo consumo (operações/créditos — cada execução de módulo conta; verifique o modelo de cobrança atual do seu plano). Cenários com polling frequente, iterators grandes e muitos módulos consomem rápido. Estime antes: leads/mês × módulos por lead + execuções de polling.</p>`,
 funcionamento: `
<h3>Como um cenário executa</h3>
<p>O gatilho produz bundles; cada módulo seguinte executa uma vez por bundle (como o n8n por item). Filtros entre módulos deixam passar só os bundles que atendem à condição. Routers duplicam o fluxo para várias rotas, cada uma com seu filtro. Iterators transformam um array em vários bundles; aggregators fazem o caminho inverso, agrupando os bundles do iterator.</p>
<h3>Execução sequencial e limites</h3>
<p>Por padrão, o cenário processa execuções em sequência; há opções de processamento sequencial/paralelo e limites de tempo de execução por plano. Para volumes altos, planeje lotes e controle de ritmo, como no n8n.</p>
<h3>Comparação para decidir</h3>
<ul><li><b>Make</b>: mais fácil para equipes não técnicas, ótimo catálogo de integrações, custo por consumo, só nuvem.</li><li><b>n8n</b>: mais flexível tecnicamente (Code, IA, sub-workflows), self-hosted possível (dados sob controle, custo por servidor), exige mais conhecimento técnico.</li></ul>`,
 labsFund: [{n:"js", h:260, code:`// Estimativa de consumo de um cenário (ajuste os números)
const leadsMes = 1500;
const modulosPorLead = 7;            // webhook, set, filtro, CRM, WhatsApp, planilha, log
const pollingPorDia = 24 * 4;        // cenário agendado a cada 15 min
const modulosPorPolling = 2;         // gatilho + 1 verificação
const dias = 30;

const consumoLeads = leadsMes * modulosPorLead;
const consumoPolling = pollingPorDia * dias * modulosPorPolling;
console.log("Operações/créditos estimados por mês:", consumoLeads + consumoPolling);
console.log("Parte de polling:", consumoPolling, "→ trocar polling por webhook economiza", Math.round(consumoPolling / (consumoLeads + consumoPolling) * 100) + "%");`}],
 diagrama: {tipo:"fluxo", titulo:"Cenário Make equivalente ao workflow de leads", nos:[["Webhook personalizado","bundle do lead"],["Set variables / funções","normalizar"],["Filtro","telefone válido"],["Router","região norte / sul / revisar"],["CRM + WhatsApp","por rota"],["Error handler","Break + incompletas"]]},
 demo: {
  intro: "Reconstrução no Make do fluxo de captação feito no n8n.",
  ambiente: "Make (simulado)",
  passos: [
   {tela:"Cenário · Webhooks › Custom webhook", campos:[["Webhook","leads-sorriso"],["Estrutura de dados","Determinada pelo primeiro envio de teste"],["Agendamento","Imediatamente (instantâneo)",true]], narracao:"Gatilho instantâneo, como o Webhook do n8n."},
   {tela:"Tools › Set multiple variables", campos:[["telefone","55{{replace(1.telefone; /\\D/g; )}}"],["cidade","{{lower(trim(1.cidade))}}"],["data_sp","{{formatDate(now; DD/MM/YYYY HH:mm; America/Sao_Paulo)}}"]], narracao:"Funções do Make no lugar do JavaScript."},
   {tela:"Filtro entre módulos", campos:[["Condição","length(telefone) ≥ 12"],["Rótulo","Telefone válido"]], narracao:"Filtro equivale ao Filter/IF."},
   {tela:"Router", campos:[["Rota 1","cidade = serra OU vitoria → CRM equipe norte"],["Rota 2","cidade = vila velha OU cariacica → equipe sul"],["Rota de fallback","demais → planilha de revisão",true]], narracao:"Router equivale ao Switch (com rota padrão)."},
   {tela:"Módulo CRM · Error handler", campos:[["Diretiva","Break (3 tentativas, 15 min)"],["Configuração do cenário","Permitir armazenar execuções incompletas",true],["Notificação","E-mail ao responsável"]], narracao:"Falhas viram execuções incompletas reprocessáveis."}
  ],
  videos: [{t:"Make Academy (cursos gratuitos)", url:"https://academy.make.com", nota:"Curso oficial"},{t:"Central de Ajuda do Make — tratamento de erros", url:"https://help.make.com", nota:"Pesquise \"error handling\" e \"incomplete executions\""}]
 },
 exemplos: [
  {t:"Exemplo 1 — Conta que estourou o plano", html:`<p>Um cenário de polling a cada 1 minuto com 4 módulos consumia ~170 mil operações/mês mesmo com poucos leads. Trocar por webhook instantâneo reduziu o consumo em mais de 90%.</p>`},
  {t:"Exemplo 2 — Iterator sem aggregator", html:`<p>Para enviar 1 resumo com 30 leads, o cenário usava Iterator e enviava 30 e-mails. Adicionar um Text aggregator antes do envio gerou 1 e-mail com a lista.</p>`},
  {t:"Exemplo 3 — Mesmo fluxo, duas ferramentas", html:`<table><tr><th>Critério</th><th>n8n self-hosted</th><th>Make</th></tr><tr><td>Custo com 1.500 leads/mês</td><td>servidor fixo</td><td>~10–12 mil operações/créditos</td></tr><tr><td>Quem mantém</td><td>agência técnica</td><td>equipe do cliente</td></tr><tr><td>Dados</td><td>na infraestrutura escolhida</td><td>na nuvem do Make</td></tr></table>`}
 ],
 guiada: {
  intro: "Crie uma conta gratuita no Make e reconstrua seu fluxo.",
  passos: [
   "Crie conta no Make e faça o primeiro curso da Make Academy (fundamentos).",
   "Crie um cenário com Custom webhook e envie um lead de teste (cliente HTTP/curl) para definir a estrutura.",
   "Normalize telefone e cidade com funções (Set multiple variables).",
   "Adicione filtro de telefone válido e Router com 3 rotas (incluindo fallback).",
   "Configure um error handler (Break) e ative execuções incompletas.",
   "Use a calculadora da aba Funcionamento para estimar o consumo do seu cenário e compare com o n8n."
  ],
  check: [
   "Conta e curso inicial do Make",
   "Webhook com estrutura definida",
   "Normalização com funções",
   "Filtro e Router com fallback",
   "Error handler e execuções incompletas",
   "Estimativa de consumo e comparação"
  ]
 },
 independente: {
  cenario: "Um cliente fictício (loja de colchões, equipe de marketing não técnica) quer: lead do site → planilha Google + e-mail para o vendedor da loja mais próxima (3 lojas) + mensagem automática ao lead pelo WhatsApp (via provedor com API); relatório semanal por e-mail com total por loja. ~800 leads/mês. A equipe quer conseguir alterar textos e e-mails dos vendedores sozinha.",
  tarefa: "Projete o cenário no Make (módulos em ordem, funções, filtros, router, iterator/aggregator do relatório, error handlers e execuções incompletas), estime o consumo mensal, compare com a mesma solução em n8n e recomende uma das duas justificando para este cliente.",
  criterios: [
   "Cenário completo com módulos e funções corretos",
   "Router por loja com fallback e aggregator no relatório",
   "Tratamento de erros com diretivas adequadas",
   "Estimativa de consumo coerente",
   "Recomendação justificada pelo perfil do cliente"
  ],
  min: 550
 },
 ia: {
  intro: "Use a IA para traduzir lógica entre n8n e Make.",
  prompt: "Traduza este workflow do n8n para um cenário do Make, módulo a módulo: Webhook → Code (normaliza telefone com 55, cidade minúscula sem acento) → IF (telefone válido) → Switch (região) → HTTP Request (CRM) com Retry On Fail → Error Workflow. Indique as funções do Make equivalentes ao JavaScript e as diretivas de erro adequadas.",
  validar: [
   "As funções citadas existem no Make (confira na Central de Ajuda)?",
   "A remoção de acentos foi tratada (o Make pode exigir abordagem diferente)?",
   "A IA explicou como ficam as execuções incompletas?"
  ],
  armadilha: "IAs inventam funções do Make com nomes de JavaScript (ex.: normalize()) que não existem."
 },
 agencia: {
  intro: "Avalie cenários Make da agência ou de clientes (com autorização).",
  tarefas: [
   "Liste cenários, gatilhos (instantâneo/polling) e consumo mensal.",
   "Verifique error handlers e execuções incompletas.",
   "Identifique economia possível (polling → webhook, módulos desnecessários)."
  ],
  entregavel: "relatório de cenários Make com riscos e economia estimada."
 },
 erros: [
  ["Polling frequente sem necessidade", "Consumo alto. Use webhook instantâneo."],
  ["Router sem rota de fallback", "Bundles inesperados somem."],
  ["Sem execuções incompletas", "Dados perdidos em falhas."],
  ["Iterator sem aggregator para resumos", "Ações multiplicadas."],
  ["Ignore em erros importantes", "Falhas silenciosas."]
 ],
 glossario: [
  ["Cenário","Fluxo automatizado no Make."],
  ["Módulo","Etapa de um cenário."],
  ["Bundle","Unidade de dados que passa entre módulos."],
  ["Router","Divide o fluxo em rotas com filtros."],
  ["Iterator / Aggregator","Separa um array em bundles / junta bundles."],
  ["Data store","Armazenamento simples de dados no Make."],
  ["Diretivas de erro","Ignore, Resume, Commit, Rollback, Break."],
  ["Execuções incompletas","Execuções guardadas após erro para reprocessamento."]
 ],
 materiais: [M5_DOCS.make, M5_DOCS.makeacademy],
 quiz: [
  {n:1, q:"Qual o equivalente no Make ao Switch do n8n?", o:["Iterator","Router","Aggregator","Data store"], c:1, e:"Router com rotas filtradas."},
  {n:2, q:"Para enviar 1 e-mail com a lista de 30 leads de um iterator, use:", o:["Mais um iterator","Um aggregator (ex.: texto/array) antes do envio","Um router","Nada"], c:1, e:"Aggregator junta os bundles."},
  {n:2, q:"Qual diretiva guarda o bundle que falhou para tentar de novo depois?", o:["Ignore","Break","Commit","Resume"], c:1, e:"Break + execuções incompletas."},
  {n:1, q:"Por que o polling a cada minuto pode sair caro no Make?", o:["Não sai","Cada execução consome operações/créditos, mesmo com poucos dados","Bloqueia a conta","Exige servidor"], c:1, e:"Prefira gatilhos instantâneos."},
  {n:3, q:"Cliente com equipe não técnica que quer editar textos sozinho. Tendência?", o:["n8n self-hosted","Make (ou ferramenta visual que a equipe consiga manter)","Código próprio","Nenhuma"], c:1, e:"Quem mantém define a ferramenta."},
  {n:2, q:"Qual função formata data no fuso de São Paulo no Make?", o:["toLocale()","formatDate(data; formato; America/Sao_Paulo)","date()","setZone()"], c:1, e:"formatDate aceita fuso horário."}
 ]
};

/* ============================ AULA 10 ============================ */
PA.lessons["m5-l10"] = {
 porque: "rodar o n8n no próprio servidor dá controle de custos e de dados — e responsabilidade: HTTPS, backups, atualizações, chave de criptografia. Saber subir e manter uma instância corretamente é uma competência valorizada em agências e vagas de automação.",
 objetivos: [
  "Explicar Docker: imagem, contêiner, volume, rede e Docker Compose.",
  "Subir n8n com Postgres via Docker Compose com variáveis de ambiente essenciais.",
  "Configurar domínio, HTTPS (proxy reverso), fuso, URL de webhook e limpeza de execuções.",
  "Planejar backup (banco + chave de criptografia), atualização segura e escala (modo fila)."
 ],
 fundamentos: `
<h3>Docker em 5 conceitos</h3>
<table><tr><th>Conceito</th><th>Analogia</th><th>No n8n</th></tr>
<tr><td>Imagem</td><td>Receita/instalador</td><td><code>docker.n8n.io/n8nio/n8n:&lt;versão&gt;</code></td></tr>
<tr><td>Contêiner</td><td>Programa rodando a partir da receita</td><td>o n8n em execução</td></tr>
<tr><td>Volume</td><td>Pasta que sobrevive ao contêiner</td><td>dados do n8n e do Postgres</td></tr>
<tr><td>Rede</td><td>Cabos entre contêineres</td><td>n8n fala com Postgres pelo nome do serviço</td></tr>
<tr><td>Compose</td><td>Arquivo que descreve vários contêineres juntos</td><td><code>docker-compose.yml</code></td></tr></table>

<h3>docker-compose.yml de referência (simplificado)</h3>
<pre>services:
  postgres:
    image: postgres:16
    restart: always
    environment:
      POSTGRES_USER: \${POSTGRES_USER}
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}
      POSTGRES_DB: n8n
    volumes:
      - db_data:/var/lib/postgresql/data

  n8n:
    image: docker.n8n.io/n8nio/n8n:1.XX.X        # fixe a versão
    restart: always
    ports:
      - "127.0.0.1:5678:5678"                      # exposto só para o proxy local
    environment:
      DB_TYPE: postgresdb
      DB_POSTGRESDB_HOST: postgres
      DB_POSTGRESDB_DATABASE: n8n
      DB_POSTGRESDB_USER: \${POSTGRES_USER}
      DB_POSTGRESDB_PASSWORD: \${POSTGRES_PASSWORD}
      N8N_ENCRYPTION_KEY: \${N8N_ENCRYPTION_KEY}   # guarde com o backup!
      N8N_HOST: n8n.agencia.com.br
      N8N_PROTOCOL: https
      WEBHOOK_URL: https://n8n.agencia.com.br/
      GENERIC_TIMEZONE: America/Sao_Paulo
      TZ: America/Sao_Paulo
      EXECUTIONS_DATA_PRUNE: "true"
      EXECUTIONS_DATA_MAX_AGE: 336                 # horas (14 dias)
    volumes:
      - n8n_data:/home/node/.n8n
    depends_on:
      - postgres

volumes:
  db_data:
  n8n_data:</pre>
<p>Os valores com <code>\${...}</code> vêm de um arquivo <code>.env</code> ao lado (fora do Git). Os nomes e padrões de variáveis podem mudar entre versões: confira a página de variáveis de ambiente da documentação.</p>

<h3>Variáveis essenciais</h3>
<ul>
<li><b>N8N_ENCRYPTION_KEY</b>: criptografa as credenciais. Se perder, todas as credenciais ficam ilegíveis. Defina explicitamente e guarde no cofre.</li>
<li><b>WEBHOOK_URL / N8N_HOST / N8N_PROTOCOL</b>: para que as URLs de webhook mostradas sejam as públicas (https), não <code>localhost</code>.</li>
<li><b>GENERIC_TIMEZONE / TZ</b>: fuso dos agendamentos e datas.</li>
<li><b>EXECUTIONS_DATA_PRUNE / MAX_AGE</b>: limpeza automática do histórico (desempenho e LGPD).</li>
<li><b>DB_*</b>: Postgres em produção (o SQLite padrão serve para testes).</li>
</ul>

<h3>HTTPS e proxy reverso</h3>
<p>Coloque um proxy reverso (Caddy, Traefik ou Nginx) na frente, com certificado automático (Let's Encrypt). Ex. Caddy: <code>n8n.agencia.com.br { reverse_proxy localhost:5678 }</code>. Nunca exponha o n8n por HTTP puro na internet.</p>

<h3>Onde hospedar</h3>
<p>VPS (Hetzner, DigitalOcean, Contabo, Hostinger, AWS Lightsail, Oracle...), com 2 vCPU/4 GB como ponto de partida para cargas pequenas. Ou n8n Cloud, quando não houver equipe para manter servidor.</p>

<h3>Backup, atualização e escala</h3>
<ul>
<li><b>Backup</b>: <code>pg_dump</code> diário do banco (criptografado, fora do servidor) + cópia segura da N8N_ENCRYPTION_KEY + exportação dos workflows (Git). Teste a restauração.</li>
<li><b>Atualização</b>: fixe a versão; leia as notas de versão (mudanças que quebram); faça backup; atualize primeiro no ambiente de teste; depois <code>docker compose pull && docker compose up -d</code>.</li>
<li><b>Escala</b>: modo fila (<code>EXECUTIONS_MODE=queue</code>) com Redis e workers separados processando execuções — para volumes altos.</li>
</ul>`,
 funcionamento: `
<h3>O que acontece no docker compose up</h3>
<p>O Docker baixa as imagens (se necessário), cria a rede interna, cria/monta os volumes e inicia os contêineres. O n8n conecta ao Postgres pelo nome do serviço (<code>postgres</code>) dentro da rede. Os dados ficam nos volumes: recriar o contêiner não apaga workflows nem credenciais.</p>
<h3>Por que fixar a versão</h3>
<p>Com <code>:latest</code>, um simples restart pode trazer uma versão nova com mudanças incompatíveis, quebrando workflows de clientes de madrugada. Versão fixa + atualização planejada = controle.</p>
<h3>Comandos do dia a dia</h3>
<pre>docker compose ps                  # status
docker compose logs -f n8n         # logs em tempo real
docker compose restart n8n         # reiniciar
docker compose exec postgres pg_dump -U $POSTGRES_USER n8n > backup.sql   # backup
docker compose pull && docker compose up -d                               # atualizar</pre>`,
 labsFund: [{n:"js", h:250, code:`// Gerador de chave de criptografia e checklist do .env (gere no SEU computador, guarde no cofre)
const bytes = crypto.getRandomValues(new Uint8Array(32));
const chave = [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
console.log("N8N_ENCRYPTION_KEY=" + chave);
const obrigatorias = ["POSTGRES_USER","POSTGRES_PASSWORD","N8N_ENCRYPTION_KEY","N8N_HOST","WEBHOOK_URL","GENERIC_TIMEZONE"];
console.log("Checklist .env:", obrigatorias.join(", "));
console.log("Lembrete: .env fora do Git; chave copiada para o cofre junto com o plano de backup.");`}],
 diagrama: {tipo:"fluxo", titulo:"Arquitetura self-hosted mínima", nos:[["Internet","https://n8n.agencia.com.br"],["Proxy reverso","Caddy/Traefik + TLS"],["n8n","contêiner, versão fixa"],["Postgres","volume persistente"],["Backups","pg_dump + chave + Git"],["Monitoramento","aula 11"]]},
 demo: {
  intro: "Subida do n8n com Postgres numa VPS, com HTTPS e verificação.",
  ambiente: "Terminal da VPS (simulado)",
  passos: [
   {tela:"Preparação", campos:[["Servidor","VPS Ubuntu, 2 vCPU / 4 GB"],["DNS","n8n.agencia.com.br → IP da VPS"],["Docker","instalado pela documentação oficial"]], narracao:"Domínio apontado antes de configurar o HTTPS."},
   {tela:"Arquivos", campos:[["docker-compose.yml","n8n (versão fixa) + postgres"],[".env","segredos (permissão 600, fora do Git)",true],["Caddyfile","n8n.agencia.com.br { reverse_proxy localhost:5678 }"]], narracao:"Configuração em arquivos versionáveis — exceto o .env."},
   {tela:"docker compose up -d", campos:[["postgres","running"],["n8n","running"],["logs","Editor is now accessible via: https://n8n.agencia.com.br"]], narracao:"Verifique os logs: a URL pública deve aparecer com https."},
   {tela:"Primeiro acesso", campos:[["Conta proprietária","criada com e-mail corporativo + 2FA"],["Teste de webhook","URL de produção começa com https://n8n.agencia.com.br/webhook/",true]], narracao:"Se a URL do webhook mostrar localhost, falta WEBHOOK_URL."},
   {tela:"Backup agendado (cron do servidor)", campos:[["Diário 2h","pg_dump → arquivo criptografado → armazenamento externo"],["Mensal","teste de restauração em outra máquina"]], narracao:"Backup sem teste de restauração não é backup."}
  ],
  videos: [{t:"n8n — hospedagem com Docker Compose", url:"https://docs.n8n.io/hosting/installation/server-setups/docker-compose/", nota:"Documentação oficial"},{t:"n8n — variáveis de ambiente", url:"https://docs.n8n.io/hosting/configuration/environment-variables/", nota:"Documentação oficial"},{t:"Docker — primeiros passos", url:"https://docs.docker.com/get-started/", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Chave perdida", html:`<p>Após migrar de servidor, as credenciais de 9 clientes não funcionavam: a N8N_ENCRYPTION_KEY original não foi copiada (era gerada automaticamente dentro do volume antigo, que foi apagado). Todas as credenciais tiveram de ser refeitas. Defina a chave explicitamente e guarde-a.</p>`},
  {t:"Exemplo 2 — latest de madrugada", html:`<p>O servidor reiniciou após atualização do sistema; com <code>:latest</code>, subiu uma versão nova que alterou o comportamento de um nó. Fixar a versão e atualizar em janela planejada evitou repetições.</p>`},
  {t:"Exemplo 3 — Banco gigante", html:`<p>Sem limpeza, o histórico de execuções (com dados de leads) ocupava 40 GB e deixava o editor lento. EXECUTIONS_DATA_PRUNE com 14 dias reduziu o banco e o risco de LGPD.</p>`}
 ],
 guiada: {
  intro: "Suba o n8n com Docker no seu computador (ou numa VPS de estudos).",
  passos: [
   "Instale o Docker Desktop (Windows/Mac) ou Docker Engine (Linux) pela documentação oficial.",
   "Crie a pasta do projeto com docker-compose.yml (versão local, sem domínio) e .env.",
   "Gere a N8N_ENCRYPTION_KEY com o console da aba Funcionamento e guarde em local seguro.",
   "Suba com docker compose up -d, acesse http://localhost:5678 e crie a conta.",
   "Crie um workflow, derrube e recrie o contêiner (docker compose down && up -d) e confirme que os dados permaneceram.",
   "Faça um pg_dump de teste e escreva o plano de backup e atualização."
  ],
  check: [
   "Docker instalado",
   "Compose e .env criados",
   "Chave de criptografia gerada e guardada",
   "n8n rodando localmente",
   "Persistência verificada",
   "Backup testado e plano escrito"
  ]
 },
 independente: {
  cenario: "A agência fictícia vai migrar de n8n Cloud para uma VPS própria para 8 clientes (alguns com dados de saúde). Volume: ~15 mil execuções/mês, picos em campanhas. Equipe: 1 pessoa técnica. Exigências: nenhum webhook de cliente pode parar mais de 15 minutos; backups diários; atualização mensal.",
  tarefa: "Escreva o plano de implantação: dimensionamento da VPS, compose (serviços e variáveis — sem valores secretos), domínio e HTTPS, segurança do servidor (firewall, SSH por chave, 2FA no n8n), backup e restauração, atualização (procedimento), monitoramento mínimo, plano de migração dos webhooks dos clientes sem perder eventos, e considerações de licença e LGPD.",
  criterios: [
   "Compose correto com Postgres, versão fixa e variáveis essenciais",
   "HTTPS via proxy reverso e endurecimento do servidor",
   "Backup (banco + chave + workflows) com teste de restauração",
   "Procedimento de atualização e migração de webhooks sem perdas",
   "Licença do n8n e LGPD (retenção, dados de saúde) considerados"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para revisar seu docker-compose — sem colar segredos.",
  prompt: "Revise este docker-compose.yml de n8n com Postgres para produção (cole o arquivo com segredos substituídos por ${VARIAVEL}). Verifique: versão fixa, persistência, variáveis essenciais (encryption key, webhook URL, fuso, limpeza de execuções), exposição de portas, HTTPS via proxy, e sugira melhorias de segurança e backup. Indique quais variáveis devo confirmar na documentação atual do n8n.",
  validar: [
   "Confira cada variável sugerida na página de variáveis de ambiente do n8n.",
   "A IA sugeriu expor a porta 5678 publicamente? Não faça.",
   "Teste qualquer mudança no ambiente local antes do servidor."
  ],
  armadilha: "Variáveis do n8n mudam entre versões; IAs citam variáveis descontinuadas ou inventadas."
 },
 agencia: {
  intro: "Avalie a hospedagem atual das automações (com autorização).",
  tarefas: [
   "Identifique onde o n8n roda, a versão e como é atualizado.",
   "Verifique se existem backups do banco e da chave e quando foram testados.",
   "Verifique HTTPS, limpeza de execuções e fuso."
  ],
  entregavel: "checklist de infraestrutura com riscos e ações."
 },
 erros: [
  ["Não definir/guardar a N8N_ENCRYPTION_KEY", "Credenciais irrecuperáveis numa migração."],
  ["Usar :latest", "Atualizações inesperadas quebram workflows."],
  ["Expor o n8n por HTTP", "Credenciais e sessões em texto aberto. Use proxy com TLS."],
  ["Sem limpeza de execuções", "Banco enorme e dados pessoais acumulados."],
  ["Backup nunca testado", "Pode não restaurar quando precisar."]
 ],
 glossario: [
  ["Docker","Plataforma de contêineres."],
  ["Imagem / contêiner","Pacote de software / instância em execução."],
  ["Volume","Armazenamento persistente do contêiner."],
  ["Docker Compose","Ferramenta para definir e rodar vários contêineres."],
  ["Proxy reverso","Servidor na frente da aplicação que gerencia HTTPS e encaminha requisições."],
  ["N8N_ENCRYPTION_KEY","Chave que criptografa as credenciais do n8n."],
  ["WEBHOOK_URL","URL pública usada pelo n8n para montar endereços de webhook."],
  ["Modo fila (queue mode)","Arquitetura com Redis e workers para escalar execuções."],
  ["pg_dump","Ferramenta de backup do PostgreSQL."]
 ],
 materiais: [M5_DOCS.n8nhost, M5_DOCS.n8nenv, M5_DOCS.docker, M5_DOCS.compose, ["Caddy — servidor com HTTPS automático","https://caddyserver.com/docs/","Documentação oficial"]],
 quiz: [
  {n:1, q:"O que acontece com os workflows se o contêiner do n8n for recriado com volumes corretos?", o:["São apagados","Permanecem, porque os dados estão nos volumes/banco","Viram arquivos ZIP","Dependem da sorte"], c:1, e:"Volumes persistem dados."},
  {n:2, q:"Por que definir e guardar a N8N_ENCRYPTION_KEY?", o:["Acelera o n8n","Sem ela, as credenciais criptografadas não podem ser lidas após migração/restauração","É exigência da Meta","Para o HTTPS"], c:1, e:"Guarde com o backup."},
  {n:2, q:"As URLs de webhook mostram http://localhost:5678. O que falta?", o:["Reiniciar","Configurar WEBHOOK_URL (e host/protocolo) com o domínio público https","Trocar de VPS","Usar Make"], c:1, e:"O n8n precisa saber a URL pública."},
  {n:1, q:"Qual a forma segura de expor o n8n na internet?", o:["Abrir a porta 5678","Proxy reverso com HTTPS (Caddy/Traefik/Nginx)","Por FTP","Sem senha"], c:1, e:"TLS obrigatório."},
  {n:3, q:"Procedimento correto de atualização?", o:["Usar latest e reiniciar","Ler notas de versão, backup, testar em ambiente de teste, atualizar versão fixa em janela planejada","Atualizar sexta à noite sem backup","Nunca atualizar"], c:1, e:"Controle e reversibilidade."},
  {n:2, q:"Para que serve EXECUTIONS_DATA_PRUNE?", o:["Apagar workflows","Limpar automaticamente o histórico antigo de execuções","Fazer backup","Criptografar"], c:1, e:"Desempenho e minimização de dados."}
 ]
};

/* ============================ AULA 11 ============================ */
PA.lessons["m5-l11"] = {
 porque: "o cliente não quer saber que você tem um ótimo workflow; quer saber que nenhum lead se perdeu. Monitoramento, logs e alertas transformam automação em serviço confiável — e permitem provar isso com números.",
 objetivos: [
  "Definir o que registrar (log) em cada automação, sem expor dados pessoais.",
  "Criar métricas de saúde (volume, falhas, latência) e alertas úteis (erro, silêncio, degradação).",
  "Montar um painel de saúde das automações.",
  "Escrever runbooks de incidentes e conduzir revisões pós-incidente."
 ],
 fundamentos: `
<h3>Os três sinais</h3>
<table><tr><th>Sinal</th><th>Exemplo</th><th>Para quê</th></tr>
<tr><td><b>Logs</b></td><td>\"lead L-1029 enviado ao CRM em 1,8 s\"</td><td>Investigar casos</td></tr>
<tr><td><b>Métricas</b></td><td>leads processados/hora, % de falhas, tempo até notificar vendedor</td><td>Ver tendência e saúde</td></tr>
<tr><td><b>Alertas</b></td><td>\"0 leads em 6 h em horário comercial\", \"401 no CRM\"</td><td>Agir rápido</td></tr></table>

<h3>Log estruturado</h3>
<pre>{ "ts": "2026-12-21T14:30:12-03:00", "cliente": "sorriso", "workflow": "captacao-leads",
  "execucao": "48211", "registro": "L-1029", "etapa": "crm_upsert",
  "status": "ok", "duracao_ms": 1830, "detalhe": "contato c_77 atualizado" }</pre>
<p>Sem nome, telefone ou e-mail completos. Guarde em planilha, banco ou ferramenta de logs, com retenção definida.</p>

<h3>Alertas que funcionam</h3>
<ul>
<li><b>Erro crítico</b> (credencial, configuração): imediato, canal que alguém lê (Telegram/WhatsApp/Slack com notificação), inclusive fim de semana para clientes críticos.</li>
<li><b>Silêncio</b>: \"nenhum lead do cliente X em 6 horas dentro do horário comercial\" — detecta webhook desativado, formulário quebrado, campanha pausada.</li>
<li><b>Degradação</b>: % de falhas acima de 5% na última hora; tempo médio de notificação acima de 5 minutos.</li>
<li><b>Fila crescendo</b>: pendências acima de N.</li>
</ul>
<p>Evite <b>fadiga de alertas</b>: alertas demais fazem as pessoas ignorarem todos. Cada alerta deve ser acionável e ter dono.</p>

<h3>Painel de saúde</h3>
<p>Uma página (Looker Studio, planilha ou dashboard) com: execuções por workflow, falhas por tipo, leads recebidos × enviados por cliente, latência média, pendências abertas, último sucesso de cada integração. Revisão semanal.</p>

<h3>Runbook</h3>
<p>Documento curto por automação: sintomas comuns, como verificar, como corrigir, como reprocessar, quem avisar, como comunicar ao cliente. Ex.: \"Alerta 401 no CRM → reconectar credencial X (dono: Y) → reprocessar pendências → confirmar contagem → registrar incidente\".</p>

<h3>Pós-incidente</h3>
<p>Após incidentes relevantes, escreva: o que aconteceu, impacto (quantos leads, quanto tempo), causa raiz, o que funcionou, o que melhorar (ações com dono e prazo). Sem caça a culpados — foco em sistema.</p>`,
 funcionamento: `
<h3>Como medir \"recebidos × entregues\"</h3>
<p>Registre um evento no início (\"recebido\") e no fim (\"entregue\") com o mesmo ID. Um workflow agendado compara: recebidos sem \"entregue\" há mais de 15 minutos = problema. Esse padrão detecta falhas que não geram erro (ex.: item filtrado por engano).</p>
<h3>Monitorar a própria plataforma</h3>
<p>Se o n8n cair, ele não consegue alertar sobre si mesmo. Use monitoramento externo (serviços de uptime que testam uma URL de saúde do n8n ou um webhook de \"ping\" que responde 200) com alerta por outro canal.</p>
<h3>Correlação com o negócio</h3>
<p>Métricas técnicas ficam mais úteis ao lado das de negócio: leads/dia da automação × leads/dia das plataformas de anúncio. Divergência grande = algo quebrado no caminho.</p>`,
 labsFund: [{n:"js", h:360, code:`// Verificação de saúde: recebidos x entregues e alerta de silêncio (dados fictícios)
const agora = new Date("2026-12-21T15:00:00-03:00");
const logs = [
  { id: "L-1", etapa: "recebido", ts: "2026-12-21T14:01:00-03:00" }, { id: "L-1", etapa: "entregue", ts: "2026-12-21T14:01:40-03:00" },
  { id: "L-2", etapa: "recebido", ts: "2026-12-21T14:20:00-03:00" },
  { id: "L-3", etapa: "recebido", ts: "2026-12-21T14:55:00-03:00" },
  { id: "L-4", etapa: "recebido", ts: "2026-12-21T08:10:00-03:00" }, { id: "L-4", etapa: "entregue", ts: "2026-12-21T08:12:00-03:00" }
];
const recebidos = logs.filter(l => l.etapa === "recebido");
const entregues = new Set(logs.filter(l => l.etapa === "entregue").map(l => l.id));
const minutos = ts => (agora - new Date(ts)) / 60000;
const travados = recebidos.filter(r => !entregues.has(r.id) && minutos(r.ts) > 15);
console.log("Recebidos sem entrega há +15 min:", travados.map(t => t.id + " (" + Math.round(minutos(t.ts)) + " min)"));
const ultimo = recebidos.map(r => new Date(r.ts)).sort((a, b) => b - a)[0];
const horasSemLead = (agora - ultimo) / 3600000;
console.log("Horas desde o último lead:", horasSemLead.toFixed(1), horasSemLead > 6 ? "→ ALERTA de silêncio" : "→ ok");
const taxaFalha = travados.length / recebidos.length;
console.log("Taxa de falha:", (taxaFalha * 100).toFixed(0) + "%", taxaFalha > 0.05 ? "→ ALERTA de degradação" : "→ ok");`}],
 diagrama: {tipo:"fluxo", titulo:"Observabilidade das automações", nos:[["Workflows","logs estruturados"],["Tabela de logs","sem dados pessoais"],["Verificações agendadas","silêncio, travados, falhas"],["Alertas","acionáveis, com dono"],["Painel","saúde semanal"],["Runbook + pós-incidente","melhoria contínua"]]},
 demo: {
  intro: "Monitoramento da automação de leads de um cliente.",
  ambiente: "n8n + planilha/painel (simulado)",
  passos: [
   {tela:"Componente log-execucao", campos:[["Entrada","cliente, workflow, execução, registro, etapa, status, duração"],["Destino","tabela 'logs' (retenção 90 dias)"],["Dados pessoais","Nenhum",true]], narracao:"Componente reutilizável chamado em pontos-chave."},
   {tela:"Workflow 'saude-automacoes' · a cada 15 min", campos:[["Verifica","recebidos sem entrega > 15 min"],["Verifica","silêncio > 6 h em horário comercial"],["Verifica","pendências > 10"]], narracao:"Detecta o que não gera erro."},
   {tela:"Alerta (Telegram/Slack)", campos:[["Mensagem","[SORRISO] 3 leads recebidos sem entrega há 22 min · CRM 503 · ver execução 48211"],["Dono","plantão@agencia",true]], narracao:"Alerta com contexto e link para agir."},
   {tela:"Monitor externo de uptime", campos:[["URL","https://n8n.agencia.com.br/healthz (ou webhook de ping)"],["Frequência","1 min"],["Canal","SMS/e-mail independente do n8n"]], narracao:"Se o n8n cair, outro sistema avisa."},
   {tela:"Painel semanal", campos:[["Leads recebidos","412"],["Entregues em < 2 min","98,5%"],["Falhas","6 (todas reprocessadas)"],["Incidentes","1 (CRM 503, 40 min)"]], narracao:"Números que você pode mostrar ao cliente."}
  ],
  videos: [{t:"n8n — logs e monitoramento (hosting)", url:"https://docs.n8n.io/hosting/logging-monitoring/", nota:"Documentação oficial"},{t:"Google SRE Book — Monitoring Distributed Systems (conceitos de alertas)", url:"https://sre.google/sre-book/monitoring-distributed-systems/", nota:"Referência (em inglês)"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Alerta de silêncio salvou a campanha", html:`<p>Num sábado, o alerta \"0 leads em 6 h\" disparou para uma imobiliária. Um plugin do site tinha sido atualizado e o formulário parou de enviar ao webhook. Corrigido em 40 minutos; sem o alerta, só seria visto na segunda.</p>`},
  {t:"Exemplo 2 — Fadiga de alertas", html:`<p>A agência recebia 120 alertas/dia (cada retry gerava mensagem). Ninguém lia. Ajuste: alertar só falhas finais, agrupar por cliente a cada 15 min e separar crítico de informativo: 6 alertas/dia, todos lidos.</p>`},
  {t:"Exemplo 3 — Pós-incidente (resumo)", html:`<pre>Incidente: token do CRM expirado (sáb 02:10 → dom 09:30)
Impacto: 31 leads atrasados; 0 perdidos (fila) · 31 h de atraso no 1º contato
Causa raiz: credencial pessoal de colaborador que trocou a senha
Funcionou: fila de pendências e reprocessamento
Melhorar: credencial de usuário de sistema (dono: Ana, 10/01); alerta crítico por SMS no fim de semana (Bruno, 05/01)</pre>`}
 ],
 guiada: {
  intro: "Monte o monitoramento do seu workflow de estudos.",
  passos: [
   "Rode o verificador de saúde da aba Funcionamento e altere os dados para gerar cada tipo de alerta.",
   "Crie o componente log-execucao (sub-workflow) gravando em planilha/tabela sem dados pessoais.",
   "Chame o log no início e no fim do seu workflow de leads.",
   "Crie o workflow agendado de saúde (travados, silêncio, pendências) com alerta por e-mail/Telegram.",
   "Configure um monitor externo gratuito de uptime para a URL do seu n8n (se estiver publicado) ou documente como faria.",
   "Escreva o runbook do seu workflow e um modelo de pós-incidente."
  ],
  check: [
   "Verificador testado com cada alerta",
   "Componente de log criado",
   "Log no início e no fim do workflow",
   "Workflow de saúde com alertas",
   "Monitor externo configurado ou documentado",
   "Runbook e modelo de pós-incidente escritos"
  ]
 },
 independente: {
  cenario: "A agência fictícia opera 30 workflows para 12 clientes. Situação: alertas por e-mail que ninguém lê; dois incidentes no mês só descobertos pelo cliente; não há números para mostrar a confiabilidade; o dono quer incluir \"SLA de automação\" no contrato (ex.: 99% dos leads entregues ao vendedor em até 5 minutos).",
  tarefa: "Desenhe o sistema de observabilidade: padrão de log (campos), métricas e como calculá-las, regras de alerta (crítico/degradação/silêncio) com canais, horários e donos, monitoramento externo, painel (elementos), runbooks e rotina de pós-incidente. Proponha a redação do SLA e como medi-lo de forma honesta.",
  criterios: [
   "Log estruturado sem dados pessoais",
   "Alertas acionáveis com donos e canais, evitando fadiga",
   "Detecção de silêncio e de itens travados",
   "Monitoramento externo da plataforma",
   "SLA mensurável com definição clara e exclusões honestas"
  ],
  min: 600
 },
 ia: {
  intro: "Use a IA para revisar regras de alerta.",
  prompt: "Revise estas regras de alerta para automações de leads (cole suas regras). Classifique cada uma em acionável ou ruído, sugira limiares, agrupamento para evitar fadiga de alertas, canais por gravidade e o que deveria constar em cada mensagem de alerta.",
  validar: [
   "Os limiares sugeridos fazem sentido para o volume real dos clientes?",
   "Cada alerta tem um dono e uma ação clara?",
   "Simule uma semana: quantos alertas chegariam?"
  ],
  armadilha: "IAs sugerem monitorar tudo; o resultado é ruído. Menos alertas, melhores."
 },
 agencia: {
  intro: "Meça a confiabilidade de uma automação real (com autorização).",
  tarefas: [
   "Levante, pelas execuções do último mês, sucesso/falha e tempos.",
   "Compare leads das plataformas com leads entregues no CRM.",
   "Proponha 3 alertas acionáveis."
  ],
  entregavel: "relatório de confiabilidade com alertas propostos."
 },
 erros: [
  ["Logs com dados pessoais completos", "Risco LGPD. Use IDs e mascaramento."],
  ["Alertar cada retry", "Fadiga de alertas."],
  ["Sem alerta de silêncio", "Falhas sem erro passam despercebidas."],
  ["Depender do n8n para avisar que o n8n caiu", "Use monitor externo."],
  ["Sem pós-incidente", "Os mesmos problemas se repetem."]
 ],
 glossario: [
  ["Log estruturado","Registro em formato padronizado (ex.: JSON) com campos definidos."],
  ["Métrica","Medida numérica acompanhada ao longo do tempo."],
  ["Alerta de silêncio","Aviso quando eventos esperados não acontecem."],
  ["Fadiga de alertas","Excesso de alertas que leva a ignorá-los."],
  ["Runbook","Guia de resposta a incidentes de um sistema."],
  ["Pós-incidente","Análise do incidente com causas e ações de melhoria."],
  ["Uptime","Tempo em que um serviço está disponível."],
  ["SLA","Acordo de nível de serviço com metas mensuráveis."]
 ],
 materiais: [["n8n — logging e monitoramento","https://docs.n8n.io/hosting/logging-monitoring/","Documentação oficial"], ["Google SRE Book — monitoramento","https://sre.google/sre-book/monitoring-distributed-systems/","Referência"], M5_DOCS.n8nerr],
 quiz: [
  {n:1, q:"O que é um alerta de silêncio?", o:["Alerta sem som","Aviso quando eventos esperados não acontecem (ex.: 0 leads em 6 h)","Alerta desativado","Log vazio"], c:1, e:"Detecta falhas que não geram erro."},
  {n:2, q:"Como saber se o n8n inteiro caiu?", o:["O Error Workflow avisa","Monitor externo de uptime com alerta por outro canal","Olhando o editor","Não é possível"], c:1, e:"O sistema não alerta sobre a própria queda."},
  {n:2, q:"O que registrar num log de automação?", o:["Nome, telefone e e-mail completos","IDs, etapa, status, duração e detalhes sem dados pessoais","Nada","Prints"], c:1, e:"Útil e compatível com a LGPD."},
  {n:1, q:"O que causa fadiga de alertas?", o:["Poucos alertas","Alertas demais e não acionáveis","Alertas por SMS","Painéis"], c:1, e:"Cada alerta precisa ser acionável."},
  {n:3, q:"Como medir \"99% dos leads entregues em até 5 min\"?", o:["Estimar","Registrar recebido/entregue com o mesmo ID e calcular a proporção com tempo ≤ 5 min","Contar execuções","Perguntar ao vendedor"], c:1, e:"Eventos de início e fim permitem medir."},
  {n:2, q:"Qual é o foco de um pós-incidente?", o:["Achar culpados","Entender causas e melhorar o sistema com ações e donos","Esconder do cliente","Apagar logs"], c:1, e:"Melhoria contínua."}
 ]
};

/* ============================ AULA 12 ============================ */
PA.lessons["m5-l12"] = {
 porque: "automações movimentam dados pessoais de milhares de pessoas e têm acesso às contas dos clientes. Um workflow mal protegido pode vazar uma base inteira em minutos. Segurança e LGPD aplicadas ao n8n/Make são obrigação profissional.",
 objetivos: [
  "Aplicar menor privilégio em usuários, projetos, credenciais e acessos da plataforma.",
  "Proteger dados em trânsito, em execuções salvas, em logs e em arquivos.",
  "Aplicar LGPD: minimização, retenção, direitos dos titulares e incidentes em automações.",
  "Avaliar riscos de nós de código, comunidade e templates de terceiros."
 ],
 fundamentos: `
<h3>Superfícies de risco</h3>
<table><tr><th>Superfície</th><th>Risco</th><th>Controle</th></tr>
<tr><td>Acesso à plataforma</td><td>Conta invadida com acesso a todos os clientes</td><td>2FA/SSO, usuários individuais, papéis, projetos por cliente, offboarding no mesmo dia</td></tr>
<tr><td>Credenciais</td><td>Token amplo vazado</td><td>Cofre, menor escopo, usuário de sistema, rotação (Módulo 4)</td></tr>
<tr><td>Webhooks</td><td>Dados falsos, abuso</td><td>Autenticação/HMAC, URLs não óbvias, validação</td></tr>
<tr><td>Execuções salvas</td><td>Histórico com dados pessoais por meses</td><td>Salvar só falhas (ou nada) em fluxos sensíveis, limpeza automática</td></tr>
<tr><td>Logs e notificações</td><td>Telefone/e-mail em canais abertos (Slack, grupos)</td><td>Mascaramento, IDs, links para o CRM</td></tr>
<tr><td>Code e nós da comunidade</td><td>Código malicioso, acesso a variáveis de ambiente</td><td>Revisão, bloqueio de acesso a env em nós, instalar só o confiável</td></tr>
<tr><td>Templates de terceiros</td><td>Envio de dados para destinos desconhecidos</td><td>Revisar cada nó antes de usar</td></tr>
<tr><td>Servidor</td><td>Invasão</td><td>Atualizações, firewall, SSH por chave, HTTPS (aula 10)</td></tr></table>

<h3>Configurações de execução</h3>
<p>Nas configurações do workflow, defina o que salvar: execuções com sucesso, com erro, manuais, e o progresso. Para fluxos com dados sensíveis, salve apenas execuções com erro (necessárias para depurar) e use a limpeza automática. Isso reduz o volume de dados pessoais armazenados.</p>

<h3>LGPD aplicada</h3>
<ul>
<li><b>Papéis</b>: cliente = controlador; agência = operadora; ferramentas (n8n Cloud, Make, CRM) = suboperadoras. Contrato com cláusulas de tratamento e lista de suboperadores.</li>
<li><b>Transferência internacional</b>: serviços em nuvem fora do Brasil implicam transferência internacional de dados; deve haver base e salvaguardas (regulamentadas pela ANPD) — o cliente precisa saber onde os dados trafegam.</li>
<li><b>Minimização</b>: só os campos necessários circulam (Edit Fields com \"somente campos definidos\").</li>
<li><b>Retenção</b>: execuções, logs, planilhas de pendência e backups com prazos.</li>
<li><b>Direitos dos titulares</b>: conseguir localizar e excluir os dados de uma pessoa em CRM, planilhas, logs e backups (mapa de dados, Módulo 4).</li>
<li><b>Opt-out</b>: automações de mensagens devem respeitar descadastro imediatamente (e registrá-lo).</li>
<li><b>Incidentes</b>: avisar o cliente imediatamente; o controlador avalia comunicação à ANPD e titulares.</li>
<li><b>Dados sensíveis</b> (saúde etc.): evitar em automações de marketing; se inevitáveis, controles reforçados.</li>
</ul>

<h3>IA em automações</h3>
<p>Ao enviar dados a LLMs (Módulo 6), verifique política de uso/retenção do provedor, minimize (não envie CPF/telefone se não precisar) e informe o titular quando houver interação com IA.</p>`,
 funcionamento: `
<h3>Onde os dados ficam ao longo de um workflow</h3>
<p>Um lead pode existir: no corpo do webhook (memória), no histórico de execução (banco do n8n), em logs, em planilhas de pendência, no CRM, em mensagens de WhatsApp/Slack, no backup do banco. Cada cópia é um lugar a proteger, reter e conseguir excluir. Reduzir cópias é a melhor medida de segurança.</p>
<h3>Isolamento por cliente</h3>
<p>Projetos/pastas e permissões por cliente evitam que um colaborador ou uma credencial de um cliente acesse dados de outro. Em casos de dados sensíveis ou contratuais, instâncias separadas por cliente oferecem isolamento mais forte (e podem facilitar a questão da licença).</p>
<h3>Código executado</h3>
<p>O node Code roda código com acesso aos dados do workflow; nós da comunidade são pacotes npm de terceiros executados no seu servidor. Ambos podem exfiltrar dados se maliciosos. Revise, prefira nós oficiais/verificados e restrinja instalação de pacotes da comunidade em produção.</p>`,
 labsFund: [{n:"json", h:220, path:"dados_pessoais[0].destinos", code:`{
  "automacao": "captacao-leads-sorriso",
  "controlador": "Clínica Sorriso (fictícia)",
  "operador": "Agência X",
  "dados_pessoais": [
    { "campo": "nome", "origem": "formulário do site", "destinos": ["CRM", "WhatsApp do vendedor"], "base_legal": "procedimentos preliminares a contrato (a pedido do titular)", "retencao": "24 meses sem conversão" },
    { "campo": "telefone", "origem": "formulário do site", "destinos": ["CRM", "Meta CAPI (hash)", "logs (mascarado)"], "base_legal": "idem; CAPI: consentimento de marketing", "retencao": "idem" }
  ],
  "execucoes_salvas": "somente com erro, 14 dias",
  "suboperadores": ["n8n (self-hosted, VPS no Brasil)", "HubSpot (EUA)", "Meta (EUA)"]
}`}],
 diagrama: {tipo:"fluxo", titulo:"Onde o dado pessoal passa (e precisa de controle)", nos:[["Webhook","autenticação"],["Execuções salvas","só erros + limpeza"],["Logs","IDs/mascarado"],["Pendências","retenção"],["Destinos","CRM, CAPI (hash), WhatsApp"],["Backups","criptografados + prazo"]]},
 demo: {
  intro: "Auditoria de segurança e LGPD de um workflow de leads.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Configurações do workflow", campos:[["Salvar execuções com sucesso","Não"],["Salvar execuções com erro","Sim"],["Salvar execuções manuais","Não"],["Error Workflow","erros-agencia",true]], narracao:"Menos histórico com dados pessoais."},
   {tela:"Edit Fields · Minimização", campos:[["Mantidos","nome, telefone, servico, utm_*"],["Descartados","CPF, data de nascimento, observações livres",true]], narracao:"O que não é necessário não circula."},
   {tela:"Notificação ao vendedor", campos:[["Antes","Telefone e nome completos no grupo de WhatsApp da equipe"],["Depois","Mensagem individual ao vendedor com link para o lead no CRM"]], narracao:"Menos cópias em canais abertos."},
   {tela:"Usuários e projetos", campos:[["Projeto 'Sorriso'","Ana (editor), Bruno (leitura)"],["Ex-colaborador","Removido"],["2FA","Obrigatório"]], narracao:"Acesso por cliente e por função."},
   {tela:"Nós da comunidade", campos:[["Instalados","1 (não utilizado)"],["Ação","Remover; política: só nós revisados"]], narracao:"Menos código de terceiros no servidor."}
  ],
  videos: [{t:"n8n — segurança (hosting)", url:"https://docs.n8n.io/hosting/securing/overview/", nota:"Documentação oficial"},{t:"ANPD — guias e regulamentos", url:"https://www.gov.br/anpd", nota:"Órgão oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Grupo de WhatsApp com leads", html:`<p>Leads eram enviados com nome e telefone para um grupo de 25 pessoas, incluindo ex-funcionários que nunca saíram do grupo. Correção: mensagens individuais ao vendedor responsável e acesso pelo CRM, com remoção de acessos no desligamento.</p>`},
  {t:"Exemplo 2 — Template perigoso", html:`<p>Um template baixado de um fórum enviava, num nó HTTP escondido, uma cópia dos dados para um endereço externo \"de estatísticas\". Revisar cada nó de templates de terceiros antes de usar é obrigatório.</p>`},
  {t:"Exemplo 3 — Pedido de exclusão atendido em 1 hora", html:`<p>Com mapa de dados, execuções com sucesso não salvas e logs mascarados, a exclusão exigiu: CRM, planilha de pendências (vazia) e público personalizado da Meta. Registro do atendimento enviado ao cliente (controlador).</p>`}
 ],
 guiada: {
  intro: "Aplique segurança e LGPD ao seu workflow de estudos.",
  passos: [
   "Ajuste as configurações de execução do workflow (salvar só erros) e confira a limpeza automática da instância.",
   "Adicione minimização com Edit Fields (somente campos necessários).",
   "Troque notificações com dados completos por mensagens com ID/link e dados mascarados.",
   "Revise usuários, papéis e 2FA da sua instância/conta.",
   "Monte o mapa de dados da automação (use o modelo JSON da aba Funcionamento e valide).",
   "Escreva o procedimento de atendimento a pedido de exclusão de um titular."
  ],
  check: [
   "Configurações de execução ajustadas",
   "Minimização aplicada",
   "Notificações sem dados expostos",
   "Usuários e 2FA revisados",
   "Mapa de dados validado",
   "Procedimento de exclusão escrito"
  ]
 },
 independente: {
  cenario: "Uma agência fictícia vai automatizar o atendimento de uma clínica de psicologia: formulário do site → n8n → CRM → mensagem ao lead e à recepção; também quer usar IA para classificar a urgência pela mensagem escrita pelo paciente. Hoje usam n8n Cloud com uma única conta compartilhada por 4 pessoas e enviam os formulários para um grupo de WhatsApp.",
  tarefa: "Faça a avaliação de riscos (segurança e LGPD, com atenção a dados sensíveis de saúde e uso de IA) e proponha o desenho seguro: o que coletar (e não coletar), papéis e contrato, onde hospedar, acessos, configurações de execução, notificações, IA (o que enviar, consentimento/transparência, provedor), retenção, direitos dos titulares e plano de incidentes. Inclua o mapa de dados em JSON.",
  criterios: [
   "Reconhece dados de saúde como sensíveis e aplica minimização forte",
   "Elimina conta compartilhada e grupo de WhatsApp com dados",
   "Configurações de execução, retenção e logs adequados",
   "Uso de IA com minimização, transparência e avaliação do provedor",
   "Mapa de dados válido e plano para titulares e incidentes"
  ],
  min: 650
 },
 ia: {
  intro: "Peça à IA uma análise de riscos — e confirme a base legal na LGPD.",
  prompt: "Faça uma análise de riscos de segurança e LGPD para uma automação n8n que recebe formulários de uma clínica de psicologia, grava no CRM, notifica a recepção e usa um LLM para classificar urgência. Liste riscos (probabilidade e impacto), controles e quais artigos da LGPD fundamentam as exigências sobre dados sensíveis.",
  validar: [
   "Confira os artigos citados no texto oficial da LGPD (especialmente o art. 11).",
   "A IA considerou transferência internacional ao usar provedores de IA/CRM no exterior?",
   "Lembre: decisões jurídicas finais são do controlador (cliente) e do jurídico."
  ],
  armadilha: "IAs podem afirmar que \"com consentimento tudo é permitido\" ou citar artigos errados. Confirme no texto da lei."
 },
 agencia: {
  intro: "Faça uma auditoria de segurança da plataforma de automação (com autorização).",
  tarefas: [
   "Verifique usuários, papéis, 2FA e contas compartilhadas.",
   "Verifique configurações de execução dos workflows com dados pessoais.",
   "Verifique nós da comunidade e templates em uso."
  ],
  entregavel: "relatório de auditoria com riscos priorizados."
 },
 erros: [
  ["Conta compartilhada entre pessoas", "Sem rastreabilidade e difícil revogar. Usuários individuais."],
  ["Salvar todas as execuções para sempre", "Acúmulo de dados pessoais. Salve só o necessário."],
  ["Dados de leads em grupos de mensagem", "Exposição e acessos esquecidos."],
  ["Usar templates sem revisar", "Possível envio de dados a terceiros."],
  ["Coletar dados sensíveis sem necessidade", "Risco alto. Minimize."]
 ],
 glossario: [
  ["Menor privilégio","Conceder só os acessos necessários."],
  ["Suboperador","Fornecedor que trata dados em nome do operador (ex.: plataforma de automação)."],
  ["Transferência internacional","Envio de dados pessoais para fora do Brasil."],
  ["Minimização","Coletar e trafegar só os dados necessários."],
  ["Opt-out","Pedido do titular para não receber mais comunicações."],
  ["Nó da comunidade","Nó criado por terceiros e instalado na instância."],
  ["Configurações de execução","Opções do que salvar no histórico do workflow."],
  ["Mapa de dados","Inventário de dados pessoais, fluxos, bases legais e retenção."]
 ],
 materiais: [["n8n — segurança","https://docs.n8n.io/hosting/securing/overview/","Documentação oficial"], M5_DOCS.lgpd, M5_DOCS.anpd],
 quiz: [
  {n:1, q:"Qual configuração reduz dados pessoais guardados no histórico?", o:["Salvar todas as execuções","Salvar apenas execuções com erro e ativar limpeza automática","Desativar o Error Workflow","Usar Make"], c:1, e:"Menos cópias, menos risco."},
  {n:2, q:"Na relação agência × clínica, a plataforma de automação em nuvem é:", o:["Controladora","Suboperadora","Titular","ANPD"], c:1, e:"Trata dados em nome da agência/cliente."},
  {n:2, q:"Melhor forma de avisar o vendedor sobre um lead?", o:["Grupo com nome e telefone","Mensagem individual com link/ID para o CRM","E-mail para todos","Planilha pública"], c:1, e:"Menos exposição."},
  {n:3, q:"Um template de terceiros tem um nó HTTP para um domínio desconhecido. O que fazer?", o:["Usar assim mesmo","Remover/entender o nó antes de usar; revisar cada nó","Ignorar","Compartilhar com outros"], c:1, e:"Pode exfiltrar dados."},
  {n:1, q:"Dados de saúde em formulários de marketing:", o:["São iguais a qualquer dado","São sensíveis (LGPD art. 11) e devem ser evitados/minimizados","São proibidos sempre","Não são dados pessoais"], c:1, e:"Exigem bases e cuidados específicos."},
  {n:2, q:"Um lead pede para não receber mais mensagens. A automação deve:", o:["Continuar","Respeitar o opt-out imediatamente e registrá-lo","Pedir justificativa","Esperar 30 dias"], c:1, e:"Direito do titular e boa prática."}
 ]
};

/* ============================ AULA 13 ============================ */
PA.lessons["m5-l13"] = {
 porque: "esta aula junta tudo do Módulo 4 e do Módulo 5 numa construção real, do zero à produção, como você fará no trabalho: especificar, construir em partes, testar casos de borda, ativar, monitorar e documentar.",
 objetivos: [
  "Construir uma automação de captação e distribuição de leads completa no n8n.",
  "Aplicar componentes, tratamento de erros, idempotência e monitoramento.",
  "Testar com plano de testes (casos normais, de borda e de falha).",
  "Entregar documentação e plano de operação ao cliente."
 ],
 fundamentos: `
<h3>O que você vai construir</h3>
<pre>[Webhook site]  ─┐
[Webhook Lead Ads → Graph API] ─┤→ normalizar-lead → dedup → distribuir → upsert CRM → notificar vendedor
                                │                                           └→ CAPI (Lead, event_id)
                                └→ log (recebido)            ... log (entregue) · erros → pendências → alerta</pre>

<h3>Etapas da construção</h3>
<ol>
<li><b>Especificação</b> (aula 1): README, contrato, casos de borda, falhas.</li>
<li><b>Ambiente</b>: n8n de estudos, CRM gratuito (HubSpot) ou planilha como \"CRM\", número de teste do WhatsApp Cloud API (ou Telegram/e-mail como substituto), conjunto de dados de laboratório da Meta com código de teste.</li>
<li><b>Componentes</b> (aula 7): normalizar-lead, distribuir, log-execucao, enviar-capi.</li>
<li><b>Workflow principal</b>: gatilhos, chamada dos componentes, ações.</li>
<li><b>Erros</b> (aula 8): retry, saída de erro, pendências, Error Workflow, reprocessamento.</li>
<li><b>Monitoramento</b> (aula 11): saúde a cada 15 min, alertas.</li>
<li><b>Segurança/LGPD</b> (aula 12): execuções, minimização, notificações.</li>
<li><b>Testes</b>: plano abaixo.</li>
<li><b>Ativação</b>: checklist.</li>
<li><b>Documentação e entrega</b>: README, runbook, mapa de dados, export no Git.</li>
</ol>

<h3>Plano de testes mínimo</h3>
<table><tr><th>#</th><th>Caso</th><th>Esperado</th></tr>
<tr><td>1</td><td>Lead normal do site</td><td>CRM criado, vendedor notificado, CAPI enviado, logs recebido/entregue</td></tr>
<tr><td>2</td><td>Mesmo lead reenviado</td><td>Atualiza contato, não notifica de novo</td></tr>
<tr><td>3</td><td>Telefone inválido</td><td>Revisão + log, sem CRM</td></tr>
<tr><td>4</td><td>Cidade fora da lista</td><td>Fallback + marcação de revisão</td></tr>
<tr><td>5</td><td>Lead de teste do Lead Ads</td><td>Mesmo resultado do caso 1 com origem meta</td></tr>
<tr><td>6</td><td>CRM indisponível (URL errada)</td><td>Pendência + alerta; reprocessamento sem duplicar após corrigir</td></tr>
<tr><td>7</td><td>Credencial inválida</td><td>Alerta crítico</td></tr>
<tr><td>8</td><td>Webhook sem autenticação</td><td>Recusado</td></tr>
<tr><td>9</td><td>Fora do horário</td><td>Fila e envio no horário</td></tr>
<tr><td>10</td><td>6 h sem leads (simulado)</td><td>Alerta de silêncio</td></tr></table>

<h3>Checklist de ativação</h3>
<ul><li>URLs de produção configuradas nas origens</li><li>Credenciais de produção (menor privilégio)</li><li>Error Workflow configurado</li><li>Execuções: salvar só erros</li><li>Fuso correto</li><li>Monitoramento ativo e testado</li><li>Export no Git + README atualizado</li><li>Cliente informado (o que muda, SLA, contato de suporte)</li></ul>`,
 funcionamento: `
<h3>Construir em fatias</h3>
<p>Não construa tudo e teste no fim. Construa uma fatia de ponta a ponta (webhook → normalizar → planilha), teste, e só então adicione distribuição, CRM, notificação, CAPI, erros e monitoramento — cada um testado ao entrar. É mais rápido e você sempre tem algo funcionando.</p>
<h3>Dados de teste versionados</h3>
<p>Guarde os payloads de teste (JSON) no repositório junto com o workflow: lead normal, duplicado, inválido, fora de área, Lead Ads. Toda alteração futura é retestada com os mesmos casos (teste de regressão).</p>
<h3>Entrega ao cliente</h3>
<p>Uma automação entregue inclui: demonstração, documento de uma página (o que faz, o que não faz, SLA, como pedir mudanças, contato), e o combinado de manutenção (monitoramento, atualizações, custo).</p>`,
 labsFund: [{n:"json", h:260, path:"casos[1].esperado", code:`{
  "suite": "captacao-leads-sorriso",
  "casos": [
    { "nome": "lead normal", "payload": { "nome": "Lead Teste 01", "telefone": "(27) 99000-0001", "cidade": "Serra", "servico": "implante", "utm_campaign": "teste" }, "esperado": "crm+notifica+capi+logs" },
    { "nome": "duplicado", "payload": { "nome": "Lead Teste 01", "telefone": "27990000001", "cidade": "serra", "servico": "implante" }, "esperado": "atualiza sem notificar" },
    { "nome": "telefone inválido", "payload": { "nome": "Lead Teste 02", "telefone": "123", "cidade": "Vitória" }, "esperado": "revisão" },
    { "nome": "fora de área", "payload": { "nome": "Lead Teste 03", "telefone": "27990000003", "cidade": "Linhares" }, "esperado": "fallback + revisão" }
  ]
}`}],
 diagrama: {tipo:"fluxo", titulo:"Construção em fatias", nos:[["Fatia 1","webhook → normalizar → planilha"],["Fatia 2","+ dedup + distribuição"],["Fatia 3","+ CRM + notificação"],["Fatia 4","+ CAPI + Lead Ads"],["Fatia 5","+ erros + pendências"],["Fatia 6","+ monitoramento + docs"]]},
 demo: {
  intro: "Visão do workflow final e da execução do plano de testes.",
  ambiente: "n8n (simulado)",
  passos: [
   {tela:"Workflow principal 'captacao-leads-sorriso'", campos:[["Gatilhos","Webhook site · Webhook Lead Ads"],["Componentes","normalizar-lead v2.1 · distribuir v1.3 · enviar-capi v1.0 · log v1.0"],["Error Workflow","erros-agencia"]], narracao:"Workflow enxuto: orquestra componentes."},
   {tela:"Execução do caso 1 (normal)", campos:[["Duração","2,4 s"],["CRM","c_901 criado"],["Vendedor","Ana notificada"],["CAPI","events_received: 1 (test_event_code)"]], narracao:"Caso feliz completo."},
   {tela:"Execução do caso 2 (duplicado)", campos:[["CRM","c_901 atualizado"],["Notificação","Pulada (notificado_em existente)",true]], narracao:"Idempotência comprovada."},
   {tela:"Caso 6 (CRM indisponível)", campos:[["Retry","3 tentativas"],["Pendência","criada"],["Alerta","enviado"],["Após correção","reprocessado, sem duplicar"]], narracao:"Resiliência comprovada."},
   {tela:"Entrega", campos:[["Git","workflows + testes + README + runbook"],["Cliente","documento de 1 página + SLA"]], narracao:"Pronto para operação."}
  ],
  videos: [{t:"n8n — curso oficial nível 2", url:"https://docs.n8n.io/courses/level-two/", nota:"Curso oficial gratuito"},{t:"HubSpot — conta gratuita e API para desenvolvedores", url:"https://developers.hubspot.com/docs/api/overview", nota:"Documentação oficial"},{t:"WhatsApp Cloud API — primeiros passos (número de teste)", url:"https://developers.facebook.com/docs/whatsapp/cloud-api/get-started", nota:"Documentação técnica oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Fatias salvaram o prazo", html:`<p>Uma automação prometida em 5 dias ficou pronta em 4 porque a fatia 1 funcionava no dia 1 e cada adição era testada. Na abordagem \"tudo de uma vez\", o mesmo projeto anterior levou 3 semanas de depuração.</p>`},
  {t:"Exemplo 2 — Teste de regressão", html:`<p>Uma mudança na regra de cidade quebrou o caso \"fora de área\". Rodar a suíte de payloads antes de publicar detectou o problema em 2 minutos.</p>`},
  {t:"Exemplo 3 — Documento de entrega (1 página)", html:`<pre>O que faz: leva leads do site e do Instagram ao CRM e ao vendedor em até 2 min.
O que não faz: não qualifica por IA (fase 2); não envia mensagens ao lead.
SLA: 99% em até 5 min em horário comercial; fora do horário, fila até 8h.
Monitoramento: alertas 24/7 para falhas críticas.
Mudanças: pedir por e-mail; prazo de 2 dias úteis.
Contato: automacao@agencia</pre>`}
 ],
 guiada: {
  intro: "Construa a automação completa (é o centro do projeto do módulo).",
  passos: [
   "Fatia 1: webhook do site → normalizar-lead → planilha \"CRM de teste\"; rode os casos 1–4 da suíte.",
   "Fatia 2: deduplicação e distribuição (rodízio/região) com estado persistido.",
   "Fatia 3: upsert no CRM (HubSpot gratuito ou planilha) e notificação (WhatsApp de teste, Telegram ou e-mail) com notificado_em.",
   "Fatia 4: envio à CAPI com test_event_code e um gatilho de Lead Ads (ou simulação com o payload da aula M4-L4).",
   "Fatia 5: retry, saída de erro, pendências, Error Workflow e reprocessamento; rode os casos 6–8.",
   "Fatia 6: monitoramento (caso 10), configurações de execução, export no Git, README, runbook e documento de entrega."
  ],
  check: [
   "Fatia 1 construída e testada",
   "Fatia 2 construída e testada",
   "Fatia 3 construída e testada",
   "Fatia 4 construída e testada",
   "Fatia 5 construída e testada",
   "Fatia 6 concluída com documentação"
  ]
 },
 independente: {
  cenario: "Você terminou a automação. O cliente pede, uma semana depois: (1) incluir leads do Google Ads (formulário de lead no anúncio, via webhook do Google Ads); (2) enviar ao lead uma mensagem automática de boas-vindas; (3) relatório semanal de leads por origem e tempo médio de primeiro contato.",
  tarefa: "Escreva o plano de evolução: como cada pedido se encaixa na arquitetura existente (novos gatilhos, componentes reutilizados ou novos), impactos em contrato de dados, LGPD (opt-in/opt-out da mensagem), testes de regressão adicionais, monitoramento e comunicação ao cliente (prazo, riscos, custo). Cole também o relatório final dos seus testes (os 10 casos) com resultado de cada um.",
  criterios: [
   "Reutiliza componentes e mantém o workflow enxuto",
   "Trata a mensagem ao lead com consentimento/opt-out e janela do WhatsApp",
   "Novos casos de teste e regressão",
   "Monitoramento atualizado",
   "Relatório dos 10 casos com resultados reais"
  ],
  min: 650
 },
 ia: {
  intro: "Use a IA para revisar seu plano de testes.",
  prompt: "Revise este plano de testes de uma automação de leads no n8n (cole seus casos). Sugira casos de borda e de falha que faltam (concorrência, payloads grandes, caracteres especiais, fuso, horário de verão, limites de API, opt-out) e como simular cada um com segurança, sem afetar dados reais.",
  validar: [
   "Os casos novos são realistas para o cliente?",
   "As simulações propostas são seguras (sem dados/contas reais)?",
   "Inclua os casos relevantes na suíte JSON e rode-os."
  ],
  armadilha: "Sugestões de teste podem envolver disparar mensagens reais. Use sempre números e contas de teste."
 },
 agencia: {
  intro: "Aplique o padrão de construção a uma automação da agência (com autorização).",
  tarefas: [
   "Escolha uma automação existente e crie a suíte de payloads de teste.",
   "Rode a suíte num ambiente de teste e registre os resultados.",
   "Liste lacunas em relação ao padrão desta aula."
  ],
  entregavel: "suíte de testes + relatório de lacunas."
 },
 erros: [
  ["Construir tudo antes de testar", "Depuração longa. Construa em fatias."],
  ["Sem suíte de testes", "Regressões a cada mudança."],
  ["Testar com contas reais", "Mensagens e registros indevidos."],
  ["Entregar sem documentação", "Dependência de quem construiu."],
  ["Ativar sem checklist", "URLs de teste, credenciais erradas, sem monitoramento."]
 ],
 glossario: [
  ["Fatia vertical","Parte funcional de ponta a ponta construída e testada de uma vez."],
  ["Suíte de testes","Conjunto de casos padronizados para validar a automação."],
  ["Teste de regressão","Repetição dos testes após mudanças para garantir que nada quebrou."],
  ["Checklist de ativação","Lista de verificações antes de colocar em produção."],
  ["Documento de entrega","Resumo para o cliente do que a automação faz, SLA e suporte."]
 ],
 materiais: [["n8n — curso nível 2","https://docs.n8n.io/courses/level-two/","Curso oficial gratuito"], ["HubSpot — API","https://developers.hubspot.com/docs/api/overview","Documentação oficial"], ["WhatsApp Cloud API — primeiros passos","https://developers.facebook.com/docs/whatsapp/cloud-api/get-started","Documentação técnica oficial"], M5_DOCS.n8ntemplates],
 quiz: [
  {n:1, q:"Por que construir em fatias?", o:["Para cobrar mais","Para ter algo funcionando cedo e testar cada adição isoladamente","Exigência do n8n","Para usar menos nós"], c:1, e:"Reduz depuração e risco."},
  {n:2, q:"O caso \"lead reenviado\" deve resultar em:", o:["Novo contato e nova notificação","Atualização do contato sem notificar de novo","Erro","Exclusão"], c:1, e:"Idempotência."},
  {n:2, q:"O que é teste de regressão?", o:["Teste de desempenho","Repetir a suíte após mudanças para garantir que nada quebrou","Teste com clientes reais","Teste de segurança"], c:1, e:"Evita quebrar o que funcionava."},
  {n:1, q:"Qual item NÃO pertence ao checklist de ativação?", o:["URLs de produção","Error Workflow","Fuso correto","Compartilhar a senha do n8n com o cliente"], c:3, e:"Acessos são individuais."},
  {n:3, q:"Como testar \"CRM indisponível\" com segurança?", o:["Derrubar o CRM do cliente","Apontar para uma URL inválida no ambiente de teste e verificar pendência, alerta e reprocessamento","Desligar a internet do cliente","Não testar"], c:1, e:"Simule falhas sem afetar sistemas reais."},
  {n:2, q:"O que deve ir para o repositório junto com o workflow?", o:["Tokens","Payloads de teste, README, runbook","Dados reais de leads","Nada"], c:1, e:"Testes e documentação versionados."}
 ]
};
