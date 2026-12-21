// Módulo 8 — Mercado de Trabalho e Profissionalização · Aulas 6 a 9 (portfólio, carreira e projeto final)
window.PA = window.PA || {}; PA.lessons = PA.lessons || {};

/* ============================ AULA 6 ============================ */
PA.lessons["m8-l6"] = {
 porque: "o portfólio é a sua prova de execução. Um bom estudo de caso mostra como você pensa — problema, diagnóstico, decisões, implementação, resultado e aprendizado — e responde antes da entrevista a pergunta que todo contratante tem: \"essa pessoa resolve o meu problema?\".",
 objetivos: [
  "Estruturar estudos de caso no formato problema → diagnóstico → solução → resultado → aprendizado.",
  "Selecionar e anonimizar projetos (reais com autorização ou simulados identificados).",
  "Apresentar números com contexto e honestidade (período, base, limitações).",
  "Publicar o portfólio (página, PDF, Notion, GitHub) com 3 a 5 casos fortes."
 ],
 fundamentos: `
<h3>Estrutura de um estudo de caso</h3>
<ol>
<li><b>Contexto</b>: segmento, porte, objetivo (sem identificar o cliente sem autorização).</li>
<li><b>Problema</b>: o que estava errado, com números (\"38% dos leads nunca eram contatados\").</li>
<li><b>Diagnóstico</b>: como você descobriu (auditoria, funil, dados).</li>
<li><b>Solução</b>: decisões e por quê; arquitetura; o que foi descartado.</li>
<li><b>Implementação</b>: etapas, ferramentas, testes, dificuldades.</li>
<li><b>Resultado</b>: antes × depois, período, base de comparação; o que é incremental e o que não se pode afirmar.</li>
<li><b>Aprendizados</b>: o que faria diferente.</li>
<li><b>Evidências</b>: prints anonimizados, diagramas, trechos de README, dashboards.</li>
</ol>

<h3>Ética e confidencialidade</h3>
<ul>
<li>Projetos reais: <b>autorização escrita</b> do cliente/empregador, ou anonimização completa (segmento genérico, números em índice/percentual).</li>
<li>Nunca mostre dados pessoais de leads, IDs de contas, tokens ou nomes de clientes sem permissão.</li>
<li>Projetos da formação: indique claramente \"projeto simulado com dados fictícios\". Honestidade é diferencial; inventar resultados destrói a credibilidade numa única pergunta da entrevista.</li>
</ul>

<h3>Números com honestidade</h3>
<table><tr><th>Fraco</th><th>Forte</th></tr>
<tr><td>\"Aumentei as vendas em 300%\"</td><td>\"Vendas atribuídas a mídia passaram de 3 para 8/mês em 90 dias (mesma verba). Parte do ganho veio do SLA comercial implantado junto.\"</td></tr>
<tr><td>\"ROAS 12\"</td><td>\"ROAS de plataforma 12 em Pesquisa de marca; sem marca, ROAS 3,1 — foco da otimização.\"</td></tr></table>

<h3>Formato e seleção</h3>
<ul>
<li>3 a 5 casos que mostrem o perfil completo: 1 de mídia, 1 de mensuração, 1 de automação/CRM/IA, 1 integrado (projeto final).</li>
<li>Resumo de uma página por caso + versão detalhada.</li>
<li>Onde: página pessoal, Notion público, PDF, LinkedIn (Destaques), GitHub (workflows JSON sem credenciais e READMEs).</li>
</ul>`,
 funcionamento: `
<h3>Por que estudo de caso vence lista de resultados</h3>
<p>O contratante sabe que números dependem de contexto (verba, oferta, mercado). O que ele quer avaliar é o raciocínio: você diagnosticou certo? Escolheu com critério? Mediu direito? Aprendeu? O caso torna isso visível e vira roteiro natural de entrevista.</p>
<h3>Transformando os projetos da formação</h3>
<table><tr><th>Projeto</th><th>Caso de portfólio</th></tr>
<tr><td>Módulo 1/2 — campanhas Meta e Google</td><td>Estrutura, públicos, criativos, testes e mensuração</td></tr>
<tr><td>Módulo 3 — dashboard e diagnóstico</td><td>Unit economics e decisão baseada em dados</td></tr>
<tr><td>Módulo 5 — automação n8n</td><td>Captura → CRM → WhatsApp com tratamento de erros</td></tr>
<tr><td>Módulo 6 — assistente de IA</td><td>Qualificação com avaliação e segurança</td></tr>
<tr><td>Módulo 7/8 — operação integrada</td><td>Caso principal: do anúncio à venda medida</td></tr></table>
<h3>Teste dos 60 segundos</h3>
<p>Alguém que lê só o título e o resumo em 60 segundos entende o problema, o que você fez e o resultado? Se não, reescreva o resumo.</p>`,
 labsFund: [{n:"json", h:340, path:"resultado.comparacao", code:`{
  "titulo": "Do anúncio à matrícula medida: operação integrada para escola de idiomas (projeto simulado)",
  "resumo": "Leads chegavam sem origem e 38% nunca eram contatados. Implantei captura de origem, CRM, SLA com WhatsApp e conversões offline. Em 90 dias simulados, custo por matrícula caiu de R$ 1.150 para R$ 640.",
  "contexto": { "segmento": "escola de idiomas", "verba_mensal": 8000, "dados": "fictícios" },
  "problema": ["38% dos leads sem contato", "origem perdida em 60% dos registros", "plataformas otimizando para volume"],
  "diagnostico": "auditoria de 30 itens + funil por etapa + conciliação plataforma × CRM",
  "solucao": ["captura de UTMs/gclid/fbclid", "n8n: normalização, dedup, distribuição", "SLA 5 min com escalonamento", "conversões offline Meta e Google"],
  "resultado": {
    "comparacao": { "custo_por_matricula": ["R$ 1.150", "R$ 640"], "taxa_de_contato": ["62%", "91%"], "periodo": "90 dias simulados" },
    "limitacoes": "dados simulados; sem grupo de controle; parte do ganho vem do SLA comercial"
  },
  "aprendizados": ["começar pela mensuração antes de escalar", "definir dono do SLA no comercial"],
  "evidencias": ["diagrama da arquitetura", "README", "dashboard (print)", "relatório SQL"]
}`}],
 diagrama: {tipo:"fluxo", titulo:"Estrutura do estudo de caso", nos:[["Contexto",""],["Problema","com números"],["Diagnóstico","como descobriu"],["Solução","decisões e porquês"],["Resultado","antes × depois, limitações"],["Aprendizados",""]]},
 demo: {
  intro: "Reescrita de um caso fraco em um caso forte.",
  ambiente: "Página de portfólio (simulada)",
  passos: [
   {tela:"Versão fraca", campos:[["Título","Campanha de sucesso para clínica"],["Texto","Fiz campanhas no Meta e Google e os resultados foram ótimos!"],["Evidência","print com nome do cliente e leads visíveis",true]], narracao:"Sem problema, sem número, com dado exposto."},
   {tela:"Versão forte · Resumo", campos:[["Título","Clínica odontológica: +62% de avaliações com a mesma verba (dados anonimizados, com autorização)"],["Resumo","Leads esperavam 20 h por contato; implantei distribuição e SLA, troquei a otimização para lead qualificado."]], narracao:"Problema e resultado no título."},
   {tela:"Versão forte · Resultado", campos:[["Antes","42 avaliações/mês, custo R$ 190"],["Depois","68 avaliações/mês, custo R$ 118 (60 dias)"],["Limitações","sazonalidade de início de ano pode ter contribuído"]], narracao:"Números com contexto e honestidade."},
   {tela:"Evidências", campos:[["Diagrama","arquitetura"],["Prints","anonimizados"],["README","link"]], narracao:"Prova de execução."}
  ],
  videos: [{t:"LinkedIn — seção Destaques do perfil", url:"https://www.linkedin.com/help/linkedin", nota:"Central de Ajuda oficial"},{t:"GitHub Docs — README de perfil", url:"https://docs.github.com/pt", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Honestidade que contratou", html:`<p>Na entrevista, perguntaram \"quanto desse resultado foi a sua campanha e quanto foi o comercial?\". O candidato tinha escrito as limitações no caso e explicou com tranquilidade. O entrevistador disse que foi a melhor resposta do processo.</p>`},
  {t:"Exemplo 2 — Resultado inventado", html:`<p>Um candidato afirmou \"ROAS 25\" num e-commerce. O entrevistador pediu a decomposição (CPC, taxa de conversão, ticket); os números não fechavam. Fim do processo.</p>`},
  {t:"Exemplo 3 — Projeto simulado bem apresentado", html:`<p>Sem clientes próprios, uma candidata publicou o projeto final da formação identificado como simulado, com arquitetura, README, dashboard e o relatório SQL. Conseguiu vaga de marketing ops júnior porque mostrou execução de ponta a ponta.</p>`}
 ],
 guiada: {
  intro: "Monte seu portfólio inicial.",
  passos: [
   "Escolha 3 a 5 projetos (da formação e/ou reais autorizados).",
   "Escreva o primeiro caso completo na estrutura de 8 partes (use o JSON da aba Fundamentos como roteiro).",
   "Anonimize: remova nomes, IDs, dados pessoais; marque projetos simulados.",
   "Escreva números com período, base e limitações.",
   "Reúna evidências (diagramas, prints anonimizados, READMEs).",
   "Publique (Notion/página/PDF) e faça o teste dos 60 segundos com alguém."
  ],
  check: [
   "Projetos selecionados",
   "Primeiro caso completo",
   "Anonimização verificada",
   "Números com contexto",
   "Evidências reunidas",
   "Portfólio publicado e testado"
  ]
 },
 independente: {
  cenario: "Você tem os projetos dos Módulos 1 a 7 (simulados) e 1 trabalho real na agência (clínica de estética, autorização do cliente apenas para dados percentuais).",
  tarefa: "Escreva 2 estudos de caso completos: (1) o projeto integrado do Módulo 7 (simulado, identificado como tal) e (2) o caso real da clínica respeitando a autorização (percentuais, sem nome). Para cada um: título com problema e resultado, resumo de 60 segundos, as 8 partes, limitações e lista de evidências. Explique onde vai publicar e como organizou o portfólio.",
  criterios: [
   "Estrutura completa nos dois casos",
   "Resumo claro em 60 segundos",
   "Números com período, base e limitações",
   "Confidencialidade respeitada e simulado identificado",
   "Evidências e local de publicação definidos"
  ],
  min: 700
 },
 ia: {
  intro: "Use a IA como entrevistadora cética do seu caso.",
  prompt: "Leia este estudo de caso (cole, sem dados pessoais nem nome de cliente). Atue como um head de performance cético: faça 8 perguntas difíceis sobre os números, a atribuição, as decisões e o que foi mérito meu. Depois aponte pontos fracos do texto e sugestões para deixá-lo mais claro e honesto.",
  validar: [
   "Você consegue responder todas as perguntas com dados?",
   "As limitações estão escritas no caso?",
   "A IA sugeriu exagerar algum número? Não aceite."
  ],
  armadilha: "IAs tendem a \"embelezar\" textos com superlativos. Prefira números com contexto."
 },
 agencia: {
  intro: "Construa casos com os clientes da agência (com autorização).",
  tarefas: [
   "Peça ao gestor quais casos podem ser divulgados e em que nível de detalhe.",
   "Escreva 1 caso para o site da agência (útil para os dois).",
   "Registre a autorização por escrito."
  ],
  entregavel: "estudo de caso aprovado para divulgação."
 },
 erros: [
  ["Lista de resultados sem contexto", "Não mostra raciocínio."],
  ["Expor dados de clientes/leads", "Quebra de confiança e LGPD."],
  ["Inventar ou inflar números", "Desmonte na entrevista."],
  ["Esconder que o projeto é simulado", "Desonestidade."],
  ["Portfólio com 15 casos rasos", "Melhor 3 a 5 profundos."]
 ],
 glossario: [
  ["Estudo de caso","Narrativa estruturada de problema, solução e resultado."],
  ["Anonimização","Remoção de informações que identificam cliente ou pessoas."],
  ["Evidência","Material que comprova a execução (diagrama, print, README)."],
  ["Limitações","O que não se pode afirmar a partir dos dados."],
  ["Teste dos 60 segundos","Verificação se o resumo comunica problema, ação e resultado rapidamente."]
 ],
 materiais: [M8_DOCS.linkedin, M8_DOCS.github, M8_DOCS.lgpd],
 quiz: [
  {n:1, q:"O que um estudo de caso mostra além do resultado?", o:["Nada","O raciocínio: diagnóstico, decisões e aprendizados","Só prints","O salário"], c:1, e:"Como você pensa."},
  {n:2, q:"Projeto real sem autorização do cliente:", o:["Publicar mesmo assim","Anonimizar completamente ou pedir autorização escrita","Mudar só o logo","Publicar com nome"], c:1, e:"Confidencialidade."},
  {n:2, q:"Como apresentar números de forma honesta?", o:["Só percentuais grandes","Período, base de comparação e limitações","Arredondar para cima","Sem números"], c:1, e:"Contexto."},
  {n:1, q:"Projeto da formação no portfólio deve:", o:["Parecer cliente real","Ser identificado como simulado com dados fictícios","Ser escondido","Ter números inventados como reais"], c:1, e:"Honestidade."},
  {n:3, q:"O entrevistador pergunta quanto do resultado veio da campanha e quanto do comercial. Melhor resposta?", o:["Tudo foi a campanha","Explicar os fatores, o que os dados permitem afirmar e as limitações já descritas","Mudar de assunto","Não sei"], c:1, e:"Atribuição honesta."},
  {n:2, q:"Quantos casos ter no portfólio?", o:["1","3 a 5 profundos cobrindo mídia, mensuração, automação e integração","30","Nenhum"], c:1, e:"Qualidade sobre quantidade."}
 ]
};

/* ============================ AULA 7 ============================ */
PA.lessons["m8-l7"] = {
 porque: "currículo e LinkedIn abrem a porta; a entrevista e o teste prático decidem. Saber traduzir o que você fez em resultados, se preparar para perguntas técnicas e executar um teste prático com método aumenta muito sua taxa de aprovação.",
 objetivos: [
  "Escrever um currículo objetivo com realizações (ação + contexto + resultado).",
  "Otimizar o perfil do LinkedIn (título, sobre, experiência, destaques, competências).",
  "Preparar respostas para entrevistas comportamentais (método STAR) e técnicas.",
  "Executar testes práticos comuns (diagnóstico de conta, estrutura de campanha, fluxo de automação, análise de dados)."
 ],
 fundamentos: `
<h3>Currículo</h3>
<ul>
<li>1 a 2 páginas; título alinhado à vaga; resumo de 3 linhas com posicionamento.</li>
<li>Experiências com <b>realizações</b>: verbo + o quê + contexto + resultado. \"Implantei distribuição automática de leads com SLA de 5 min (n8n + HubSpot), elevando a taxa de contato de 62% para 91%.\"</li>
<li>Competências técnicas agrupadas (Mídia · Mensuração · Automação · Dados · IA).</li>
<li>Certificações e formação; link para portfólio.</li>
<li>Adapte as palavras-chave a cada vaga (sistemas de triagem filtram por termos), sem mentir.</li>
</ul>

<h3>LinkedIn</h3>
<table><tr><th>Seção</th><th>Como</th></tr>
<tr><td>Título</td><td>Posicionamento + especialidades: \"Tráfego pago e automação de marketing | Meta, Google, n8n, CRM | Do anúncio à venda medida\"</td></tr>
<tr><td>Sobre</td><td>Problema que resolve, como, provas (casos), chamada para contato</td></tr>
<tr><td>Experiência</td><td>Realizações com números (como no currículo)</td></tr>
<tr><td>Destaques</td><td>Estudos de caso, portfólio, certificações</td></tr>
<tr><td>Atividade</td><td>Publicar aprendizados e casos anonimizados com regularidade constrói autoridade</td></tr></table>

<h3>Entrevistas</h3>
<p><b>Comportamentais</b> — método STAR: Situação, Tarefa, Ação, Resultado. Prepare 6 histórias: um problema difícil resolvido, um erro e o que aprendeu, um conflito com cliente, uma decisão com dados, um projeto entregue sob prazo, uma melhoria de processo.</p>
<p><b>Técnicas</b> (perguntas frequentes):</p>
<ul>
<li>\"Como estruturaria uma conta Meta para um negócio local com R$ 3 mil/mês?\"</li>
<li>\"O CPA subiu 40% em uma semana. Como investiga?\" (decomposição — M3-L9)</li>
<li>\"Como garantir que o Google otimize para vendas e não para leads?\" (conversões offline)</li>
<li>\"Diferença entre Pixel e API de Conversões; como deduplicar?\"</li>
<li>\"Desenhe um fluxo do formulário ao CRM com tratamento de erros.\"</li>
<li>\"Como evitar que um assistente de IA invente preços?\"</li>
<li>\"Como você trata dados pessoais nesse fluxo (LGPD)?\"</li>
</ul>

<h3>Testes práticos: método</h3>
<ol><li>Leia tudo e liste premissas e dúvidas (pergunte se puder).</li><li>Comece pelo objetivo de negócio e pela mensuração.</li><li>Estruture a resposta (diagnóstico → plano → métricas → riscos).</li><li>Mostre números e cálculos.</li><li>Entregue no prazo, com resumo executivo no topo.</li></ol>`,
 funcionamento: `
<h3>O que o entrevistador avalia</h3>
<p>Raciocínio estruturado, fundamentos sólidos (não decoreba de menus), honestidade sobre o que não sabe (\"não usei X, mas faria assim e validaria em…\"), comunicação clara e cuidado com dados e segurança.</p>
<h3>Perguntas para você fazer</h3>
<p>\"Como vocês medem sucesso nesta função?\", \"Qual a fonte da verdade de vendas?\", \"Como marketing e comercial se alinham?\", \"Que ferramentas e acessos eu teria?\". Elas mostram maturidade e ajudam a avaliar a empresa.</p>
<h3>Negociação</h3>
<p>Pesquise faixa com dados reais (aula 1), considere o pacote total (benefícios, modelo de trabalho, desenvolvimento) e negocie com base no valor que você demonstrou nos casos.</p>`,
 labsFund: [{n:"js", h:330, code:`// Transforme tarefas em realizações (ação + contexto + resultado). Complete os seus!
const itens = [
  { acao: "Implantei distribuição automática de leads com SLA de 5 min", contexto: "n8n + HubSpot, 2 unidades", antes: "62% de contato", depois: "91% de contato" },
  { acao: "Configurei conversões offline no Google Ads e Meta", contexto: "importação diária via API a partir do CRM", antes: "otimização por lead", depois: "custo por matrícula -44%" },
  { acao: "Criei relatório de receita por origem em SQL e Looker Studio", contexto: "conciliação plataforma × CRM", antes: "", depois: "decisão de verba semanal por canal" }
];
const verbosFracos = /^(responsável|ajudei|participei|auxiliei)/i;
for (const i of itens) {
  if (verbosFracos.test(i.acao)) console.warn("Use verbo de ação forte:", i.acao);
  const resultado = i.antes ? \`de \${i.antes} para \${i.depois}\` : i.depois;
  console.log("• " + i.acao + " (" + i.contexto + "), " + resultado + ".");
}`}],
 diagrama: {tipo:"fluxo", titulo:"Funil da sua busca", nos:[["Perfil","currículo + LinkedIn + portfólio"],["Candidaturas/prospecção","metas semanais"],["Entrevista RH","STAR"],["Entrevista técnica","fundamentos"],["Teste prático","método"],["Proposta","negociação"]]},
 demo: {
  intro: "Teste prático real (simulado): diagnóstico de uma conta em 48 h.",
  ambiente: "Teste prático (simulado)",
  passos: [
   {tela:"Enunciado", campos:[["Dados","export de 60 dias Meta + planilha de leads com status"],["Pedido","diagnóstico e plano de 30 dias, máx. 5 páginas"]], narracao:"Leia tudo; liste premissas."},
   {tela:"Resumo executivo (página 1)", campos:[["Achado 1","CPL estável, mas taxa de qualificação caiu de 30% para 14% (formulário instantâneo de volume)",true],["Achado 2","frequência 4,8 no público de remarketing"],["Plano","formulário de maior intenção, enviar qualificados via CAPI, renovar criativos"]], narracao:"Conclusão primeiro."},
   {tela:"Análise", campos:[["Decomposição","custo por qualificado subiu de R$ 60 para R$ 128"],["Gráfico","qualificação por semana e por formulário"]], narracao:"Números sustentam o achado."},
   {tela:"Riscos e métricas", campos:[["Risco","CPL sobe no curto prazo"],["Métrica de sucesso","custo por lead qualificado ≤ R$ 75 em 30 dias"]], narracao:"Mostra maturidade."}
  ],
  videos: [{t:"LinkedIn — Central de Ajuda (perfil)", url:"https://www.linkedin.com/help/linkedin", nota:"Documentação oficial"}]
 },
 exemplos: [
  {t:"Exemplo 1 — Tarefa × realização", html:`<p>Antes: \"Responsável por campanhas de Google Ads\". Depois: \"Reestruturei 6 campanhas de Pesquisa com negativação e lances por valor, reduzindo o custo por agendamento em 31% em 60 dias\".</p>`},
  {t:"Exemplo 2 — Resposta STAR", html:`<p><b>S</b>: cliente ameaçou cancelar por queda de leads. <b>T</b>: mostrar o efeito real e recuperar a confiança. <b>A</b>: preparei custo por visita e por venda antes/depois, expliquei a troca por qualidade e propus SLA aos corretores. <b>R</b>: renovou por 12 meses; vendas de 3 para 5/mês.</p>`},
  {t:"Exemplo 3 — \"Não sei\" bem dito", html:`<p>\"Ainda não usei o Salesforce. Usei HubSpot e Pipedrive; os conceitos (objetos, etapas, API, webhooks) são os mesmos. Eu começaria pela documentação de API e por um ambiente de teste.\" Honesto e com caminho.</p>`}
 ],
 guiada: {
  intro: "Prepare seus materiais e treine.",
  passos: [
   "Reescreva suas experiências como realizações (console da aba Fundamentos).",
   "Monte o currículo de 1–2 páginas e adapte para uma vaga real.",
   "Atualize o LinkedIn: título, sobre, experiência, destaques.",
   "Escreva 6 histórias STAR.",
   "Responda por escrito as 7 perguntas técnicas desta aula.",
   "Faça um teste prático simulado em até 3 h com o método de 5 passos."
  ],
  check: [
   "Realizações escritas",
   "Currículo adaptado",
   "LinkedIn atualizado",
   "6 histórias STAR",
   "7 respostas técnicas",
   "Teste prático simulado"
  ]
 },
 independente: {
  cenario: "Vaga fictícia: \"Analista de Performance & Automação Pleno — empresa de educação. Responsabilidades: gerir Meta e Google (R$ 120 mil/mês), integrar CRM e WhatsApp, automatizar com n8n, relatórios de CAC por canal. Requisitos: GA4/GTM, conversões offline, SQL básico, LGPD.\" Teste prático: \"O CAC subiu 25% no último mês, com leads estáveis. Explique como investigaria e o que faria nas próximas 4 semanas.\"",
  tarefa: "Entregue: (1) resumo do currículo (3 linhas) e 4 realizações adaptadas à vaga; (2) título e \"sobre\" do LinkedIn; (3) 2 histórias STAR relevantes; (4) a resposta completa ao teste prático (resumo executivo, hipóteses em ordem, dados que pediria, análises, plano de 4 semanas, métricas e riscos); (5) 3 perguntas que você faria ao entrevistador.",
  criterios: [
   "Realizações com ação, contexto e resultado",
   "LinkedIn alinhado ao posicionamento",
   "STAR completo",
   "Teste com decomposição do CAC (taxas do funil, não só mídia)",
   "Perguntas maduras ao entrevistador"
  ],
  min: 700
 },
 ia: {
  intro: "Faça uma entrevista técnica simulada com a IA.",
  prompt: "Atue como entrevistador técnico para uma vaga de Analista de Performance & Automação Pleno. Faça 10 perguntas, uma por vez, misturando Meta, Google, mensuração (CAPI, conversões offline, GA4), n8n/CRM, IA aplicada e LGPD. Espere minha resposta antes da próxima. No final, dê nota de 0 a 10 por pergunta com justificativa e indique o que estudar.",
  validar: [
   "Confira as correções da IA com a documentação oficial e com as aulas.",
   "Repita as perguntas em que tirou menos de 7.",
   "Treine em voz alta: entrevistas são faladas."
  ],
  armadilha: "A IA pode aceitar respostas vagas como corretas. Peça a ela que seja exigente e cobre números e exemplos."
 },
 agencia: {
  intro: "Use o ambiente da agência para crescer.",
  tarefas: [
   "Peça para participar de entrevistas de novos membros (como observador) e aprenda o outro lado.",
   "Atualize seu LinkedIn com realizações reais (autorizadas).",
   "Peça uma recomendação no LinkedIn ao gestor ou a um cliente."
  ],
  entregavel: "perfil atualizado com realizações e 1 recomendação."
 },
 erros: [
  ["Currículo com lista de tarefas", "Não mostra impacto."],
  ["Mentir sobre ferramentas", "O teste prático revela."],
  ["Responder técnico sem estrutura", "Parece insegurança."],
  ["Teste prático sem resumo executivo", "Avaliador não encontra a conclusão."],
  ["Não fazer perguntas ao entrevistador", "Parece desinteresse."]
 ],
 glossario: [
  ["STAR","Situação, Tarefa, Ação, Resultado — estrutura de resposta comportamental."],
  ["Realização","Ação com contexto e resultado mensurável."],
  ["ATS","Sistema de triagem de candidaturas que filtra por palavras-chave."],
  ["Teste prático","Desafio técnico (case) usado na seleção."],
  ["Resumo executivo","Conclusões e recomendações no início do documento."]
 ],
 materiais: [M8_DOCS.linkedin, M8_DOCS.blueprint, M8_DOCS.skillshop],
 quiz: [
  {n:1, q:"Qual linha de currículo é mais forte?", o:["Responsável por campanhas","Reestruturei 6 campanhas de Pesquisa, reduzindo o custo por agendamento em 31% em 60 dias","Conhecimento em Google","Ajudei em projetos"], c:1, e:"Ação + contexto + resultado."},
  {n:1, q:"O que significa STAR?", o:["Estrelas no LinkedIn","Situação, Tarefa, Ação, Resultado","Sigla de ferramenta","Nível de senioridade"], c:1, e:"Estrutura comportamental."},
  {n:2, q:"Num teste prático, o que vem primeiro no documento?", o:["Bibliografia","Resumo executivo com conclusões e plano","Prints","Sua biografia"], c:1, e:"Conclusão primeiro."},
  {n:3, q:"\"O CAC subiu 25% com leads estáveis.\" Primeira linha de investigação?", o:["Trocar criativos","Decompor: taxas do funil após o lead (qualificação, contato, fechamento) e ticket/mix","Aumentar verba","Culpar a plataforma"], c:1, e:"Se leads estão estáveis, o problema provavelmente está depois do lead."},
  {n:2, q:"Perguntado sobre uma ferramenta que você não usou:", o:["Dizer que usou","Ser honesto e mostrar como aplicaria conceitos equivalentes","Mudar de assunto","Desistir"], c:1, e:"Honestidade + caminho."},
  {n:2, q:"Por que adaptar o currículo a cada vaga?", o:["Inventar experiências","Usar os termos da vaga e destacar realizações relevantes (sem mentir)","Ficar mais longo","Não é necessário"], c:1, e:"Triagem e relevância."}
 ]
};

/* ============================ AULA 8 ============================ */
PA.lessons["m8-l8"] = {
 porque: "o projeto final é a síntese da formação e o caso principal do seu portfólio. Planejar bem — escopo, arquitetura, cronograma, critérios de aceite e riscos — é o que separa um projeto concluído com qualidade de um amontoado de partes que não conversam.",
 objetivos: [
  "Escolher o cenário do projeto final e definir objetivo de negócio e metas.",
  "Planejar as 12 etapas: estratégia, campanhas Meta e Google, landing page, rastreamento, CRM, automações, WhatsApp, assistente de IA, comercial, dashboard, otimização e apresentação.",
  "Desenhar a arquitetura integrada e o contrato de dados.",
  "Montar cronograma, critérios de aceite por etapa, riscos e plano de testes."
 ],
 fundamentos: `
<h3>Escolha do cenário</h3>
<p>Escolha um negócio fictício (ou real com autorização e só com dados de teste) de serviço com venda consultiva: clínica, escola, imobiliária, B2B, curso. Defina: oferta, ticket, margem, capacidade de atendimento, praça, verba (ex.: R$ 10 mil/mês) e meta (ex.: 40 vendas/mês).</p>

<h3>As 12 etapas do projeto final</h3>
<table><tr><th>#</th><th>Etapa</th><th>Entregável</th><th>Módulos</th></tr>
<tr><td>1</td><td>Planejar a estratégia</td><td>Diagnóstico, unit economics, funil reverso, plano de mídia</td><td>3, 7</td></tr>
<tr><td>2</td><td>Campanhas Meta</td><td>Estrutura, públicos, criativos, nomenclatura, regras</td><td>1</td></tr>
<tr><td>3</td><td>Campanhas Google</td><td>Pesquisa (+ PMax/Demand Gen se justificável), palavras, anúncios, conversões</td><td>2</td></tr>
<tr><td>4</td><td>Landing page</td><td>Página com mensagem alinhada, formulário, campos ocultos, LGPD</td><td>4, 7</td></tr>
<tr><td>5</td><td>Rastreamento</td><td>Plano de mensuração, GTM, GA4, Pixel + CAPI, dedup, UTMs</td><td>1, 2, 7</td></tr>
<tr><td>6</td><td>Formulários → CRM</td><td>Contrato de dados, pipeline, campos de origem</td><td>4, 6</td></tr>
<tr><td>7</td><td>Automações n8n</td><td>Captação, normalização, dedup, distribuição, erros, alertas</td><td>5</td></tr>
<tr><td>8</td><td>WhatsApp</td><td>Templates, primeiro contato, opt-out, janela de 24 h</td><td>6</td></tr>
<tr><td>9</td><td>Assistente de IA qualificador</td><td>Prompt, base de conhecimento, ferramentas, avaliação, segurança</td><td>6</td></tr>
<tr><td>10</td><td>Distribuição e comercial</td><td>SLA, escalonamento, motivos de perda, conversões offline</td><td>6, 7</td></tr>
<tr><td>11</td><td>Dashboard</td><td>Mídia → receita por origem, alertas, SQL/Looker</td><td>3, 7</td></tr>
<tr><td>12</td><td>Problemas, otimizações e apresentação</td><td>Auditoria, plano de otimização, apresentação à gestão</td><td>7, 8</td></tr></table>

<h3>Arquitetura e contrato de dados</h3>
<p>Desenhe o fluxo completo (anúncio → página → formulário → n8n → CRM → WhatsApp/IA → vendedor → venda → conversões offline → dashboard) e o contrato de dados do lead (campos, tipos, obrigatórios, origem, consentimento, IDs de evento). Tudo deriva disso.</p>

<h3>Critérios de aceite (exemplos)</h3>
<ul>
<li>Lead de teste aparece no CRM em até 60 s com UTMs, gclid/fbclid e consentimento.</li>
<li>Evento Lead chega a Meta (navegador e servidor) com o mesmo event_id, deduplicado.</li>
<li>Lead sem contato em 5 min gera escalonamento.</li>
<li>Assistente de IA aprova ≥ 90% do conjunto de avaliação e 100% dos testes de segurança.</li>
<li>Venda marcada no CRM gera conversão offline (teste) em Meta e Google.</li>
<li>Dashboard mostra custo por venda por origem e concilia com o CRM (diferença explicada).</li>
</ul>

<h3>Segurança e LGPD (transversal)</h3>
<p>Dados fictícios ou de teste; credenciais no cofre/credenciais do n8n; minimização; consentimento; retenção; mascaramento em logs e no assistente; acessos por papel.</p>`,
 funcionamento: `
<h3>Cronograma sugerido (≈ 4 semanas de dedicação parcial)</h3>
<table><tr><th>Semana</th><th>Etapas</th><th>Marco</th></tr>
<tr><td>1</td><td>1 (estratégia), 4 (página), 5 (rastreamento), 6 (contrato de dados e CRM)</td><td>Lead de teste no CRM com origem completa</td></tr>
<tr><td>2</td><td>7 (n8n), 8 (WhatsApp), 10 (SLA/distribuição)</td><td>Fluxo ponta a ponta com erro tratado</td></tr>
<tr><td>3</td><td>2 e 3 (campanhas), 9 (assistente de IA), conversões offline</td><td>Campanhas montadas (rascunho/pausadas) + IA avaliada</td></tr>
<tr><td>4</td><td>11 (dashboard), 12 (auditoria, otimização, apresentação)</td><td>Apresentação à banca</td></tr></table>
<p>Ordem importa: mensuração e dados antes de mídia (\"não escalar no escuro\").</p>
<h3>Riscos do projeto</h3>
<p>Ferramentas sem acesso (use contas de teste/versões gratuitas e documente simulações), tempo (corte escopo opcional, nunca a mensuração), integração que falha (plano B: planilha/webhook simulado), excesso de perfeccionismo (critérios de aceite definem \"pronto\").</p>
<h3>Simulações permitidas</h3>
<p>Se não houver conta de anúncios com verba, as campanhas são montadas e documentadas (estrutura, prints de rascunho, planilha) com dados de desempenho simulados — sempre identificados como tal.</p>`,
 labsFund: [{n:"js", h:380, code:`// Plano do projeto final: unit economics + funil reverso + verba por canal (altere o cenário)
const cenario = { negocio: "Escola de idiomas (fictícia)", ticket: 3600, margem: 0.60, metaVendas: 40, verba: 10000 };
const taxas = { qualificacao: 0.45, contato: 0.85, agendamento: 0.55, comparecimento: 0.75, fechamento: 0.40 };

const lucroPorVenda = cenario.ticket * cenario.margem;
const cpaMax = lucroPorVenda;                         // CPA de equilíbrio (sem LTV)
const conversaoLeadVenda = Object.values(taxas).reduce((a, b) => a * b, 1);
const leadsNecessarios = Math.ceil(cenario.metaVendas / conversaoLeadVenda);
const cplMax = cenario.verba / leadsNecessarios;
console.log({ lucroPorVenda, cpaMax, conversaoLeadVenda: (conversaoLeadVenda * 100).toFixed(1) + "%", leadsNecessarios, cplMaximoComEssaVerba: cplMax.toFixed(2) });
console.log("CPA planejado:", (cenario.verba / cenario.metaVendas).toFixed(2), cenario.verba / cenario.metaVendas <= cpaMax ? "≤ CPA máximo ✔" : "> CPA máximo ✘ (rever meta, verba ou taxas)");

const divisao = { "Google Pesquisa": 0.45, "Meta Cadastros/Lead Ads": 0.40, "Remarketing/teste": 0.15 };
for (const [canal, p] of Object.entries(divisao)) console.log(canal.padEnd(26), "R$", (cenario.verba * p).toFixed(0), "→ leads esperados ~", Math.round(leadsNecessarios * p));`}],
 diagrama: {tipo:"fluxo", titulo:"Arquitetura do projeto final", nos:[["Anúncios","Meta + Google"],["Landing page","UTMs, gclid/fbclid, consentimento"],["n8n","normalizar, dedup, distribuir"],["CRM","pipeline e origem"],["WhatsApp + IA","contato e qualificação"],["Comercial","SLA, venda"],["Conversões offline + dashboard","otimização por receita"]]},
 demo: {
  intro: "Documento de planejamento do projeto final (página de abertura).",
  ambiente: "Plano do projeto (simulado)",
  passos: [
   {tela:"Cenário", campos:[["Negócio","Escola de idiomas Fluent (fictícia), 2 unidades"],["Ticket/margem","R$ 3.600/ano, 60%"],["Meta","40 matrículas/mês com R$ 10 mil"]], narracao:"Base de todas as decisões."},
   {tela:"Unit economics", campos:[["Lucro/venda","R$ 2.160"],["CPA planejado","R$ 250",true],["Leads necessários","~639/mês"]], narracao:"Viabilidade antes de tudo."},
   {tela:"Arquitetura", campos:[["Fluxo","anúncio → página → n8n → CRM → WhatsApp/IA → vendedor → offline"],["Contrato de dados","link"]], narracao:"Um desenho guia o projeto."},
   {tela:"Cronograma e aceite", campos:[["Semana 1","lead de teste no CRM com origem"],["Semana 2","fluxo ponta a ponta"],["Semana 3","campanhas + IA avaliada"],["Semana 4","dashboard + banca"]], narracao:"Marcos verificáveis."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — Projeto que começou pelos anúncios", html:`<p>Um aluno montou criativos e campanhas primeiro; na semana 3 descobriu que o formulário não guardava UTMs. Teve de refazer a página e os testes. Ordem: estratégia → mensuração/dados → automação → mídia.</p>`},
  {t:"Exemplo 2 — Critério de aceite que salvou tempo", html:`<p>\"Lead de teste no CRM em até 60 s com origem completa\" virou o teste diário. Quando uma mudança no formulário quebrou o campo gclid, o teste falhou no mesmo dia.</p>`},
  {t:"Exemplo 3 — Corte de escopo inteligente", html:`<p>Sem tempo, a aluna removeu a campanha de Demand Gen (opcional) e manteve conversões offline (essencial). Na banca, justificou a decisão — e isso contou a favor.</p>`}
 ],
 guiada: {
  intro: "Planeje seu projeto final.",
  passos: [
   "Escolha o cenário e preencha o console da aba Fundamentos (unit economics, funil reverso, verba).",
   "Escreva o objetivo de negócio e as metas.",
   "Desenhe a arquitetura integrada.",
   "Escreva o contrato de dados do lead.",
   "Liste as 12 etapas com entregáveis e critérios de aceite.",
   "Monte o cronograma de 4 semanas, riscos e o que será simulado."
  ],
  check: [
   "Cenário e números definidos",
   "Objetivo e metas",
   "Arquitetura desenhada",
   "Contrato de dados",
   "12 etapas com critérios de aceite",
   "Cronograma, riscos e simulações"
  ]
 },
 independente: {
  cenario: "Este é o seu projeto final. Escolha o negócio (fictício ou real com autorização, apenas com dados de teste).",
  tarefa: "Escreva o plano completo do projeto final: cenário e unit economics; objetivo e metas; funil reverso e plano de mídia por canal; arquitetura (descreva o diagrama); contrato de dados; as 12 etapas com entregável e critério de aceite de cada uma; cronograma de 4 semanas com marcos; riscos e mitigação; o que será simulado e como será identificado; cuidados de segurança e LGPD.",
  criterios: [
   "Unit economics e metas viáveis",
   "Arquitetura e contrato de dados coerentes",
   "12 etapas com critérios de aceite verificáveis",
   "Ordem correta (mensuração antes de mídia) e cronograma realista",
   "Riscos, simulações e LGPD tratados"
  ],
  min: 900
 },
 ia: {
  intro: "Use a IA como revisora do plano.",
  prompt: "Revise o plano do meu projeto final de tráfego pago + automação (cole, sem dados pessoais). Verifique: viabilidade dos números (CPA, leads, verba), lacunas na arquitetura, critérios de aceite que não são verificáveis, riscos não tratados, ordem das etapas e pontos de LGPD/segurança. Liste problemas por prioridade e sugira correções.",
  validar: [
   "Refaça as contas apontadas no console.",
   "Os critérios de aceite agora são testáveis?",
   "As sugestões respeitam o tempo disponível?"
  ],
  armadilha: "A IA tende a ampliar o escopo (\"adicione também…\"). Mantenha o essencial e registre extras como \"fase 2\"."
 },
 agencia: {
  intro: "Se possível, faça o projeto com um caso real da agência (com autorização e dados de teste).",
  tarefas: [
   "Apresente o plano ao gestor.",
   "Combine o que pode ser implantado em ambiente real e o que fica simulado.",
   "Defina quem participa da banca (gestor, comercial)."
  ],
  entregavel: "plano aprovado e banca agendada."
 },
 erros: [
  ["Começar pelos anúncios", "Retrabalho na mensuração."],
  ["Critérios de aceite vagos (\"funcionar bem\")", "Nunca fica pronto."],
  ["Escopo grande demais", "Projeto inacabado."],
  ["Dados pessoais reais no projeto", "Risco de LGPD."],
  ["Não identificar simulações", "Desonestidade no portfólio."]
 ],
 glossario: [
  ["Projeto final","Síntese prática da formação com as 12 etapas."],
  ["Critério de aceite","Condição verificável que define quando uma etapa está pronta."],
  ["Marco","Ponto de verificação no cronograma."],
  ["Funil reverso","Cálculo de leads e verba a partir da meta de vendas."],
  ["Fase 2","Escopo adiado conscientemente."]
 ],
 materiais: [M8_DOCS.lgpd, M8_DOCS.n8ncourses],
 quiz: [
  {n:1, q:"Qual etapa deve vir antes das campanhas?", o:["Dashboard final","Estratégia, mensuração e dados (página, rastreamento, CRM)","Apresentação","Nenhuma"], c:1, e:"Não escalar no escuro."},
  {n:2, q:"Qual é um critério de aceite verificável?", o:["Automação funcionando bem","Lead de teste no CRM em até 60 s com UTMs, gclid/fbclid e consentimento","Cliente feliz","Campanhas bonitas"], c:1, e:"Testável."},
  {n:2, q:"Ticket R$ 3.600, margem 60%. CPA de equilíbrio (sem LTV)?", o:["R$ 3.600","R$ 2.160","R$ 1.440","R$ 600"], c:1, e:"3.600 × 0,60."},
  {n:3, q:"Falta tempo. O que cortar?", o:["Conversões offline","Um canal opcional (ex.: Demand Gen), registrando como fase 2","Rastreamento","Contrato de dados"], c:1, e:"Nunca corte mensuração."},
  {n:2, q:"Sem verba real para anúncios, o projeto deve:", o:["Inventar resultados como reais","Montar e documentar as campanhas, com desempenho simulado identificado","Pular as campanhas","Usar conta de cliente sem autorização"], c:1, e:"Simulação honesta."},
  {n:1, q:"O contrato de dados do lead define:", o:["O preço","Campos, tipos, obrigatórios, origem, consentimento e IDs","A cor da página","O salário"], c:1, e:"Base das integrações."}
 ]
};

/* ============================ AULA 9 ============================ */
PA.lessons["m8-l9"] = {
 porque: "executar, testar, otimizar e defender o projeto diante de uma banca é o ensaio mais fiel do trabalho real: apresentar a uma direção, responder perguntas difíceis e provar com evidências que a operação funciona. Aqui você fecha a formação.",
 objetivos: [
  "Executar as etapas com testes de ponta a ponta e registrar evidências.",
  "Identificar problemas e propor otimizações priorizadas (auditoria final).",
  "Estruturar e apresentar o projeto à gestão em 15–20 minutos.",
  "Responder perguntas da banca e transformar o projeto em caso de portfólio."
 ],
 fundamentos: `
<h3>Execução com evidências</h3>
<p>Para cada etapa, registre: o que foi feito, prints (anonimizados), o teste do critério de aceite (passou/falhou, data) e links (README, workflow JSON sem credenciais, dashboard). A pasta de evidências é o que permite à banca — e a futuros contratantes — confiar no trabalho.</p>

<h3>Teste de ponta a ponta (roteiro)</h3>
<ol>
<li>Clique num link com UTMs e gclid/fbclid de teste → envie o formulário com dados fictícios.</li>
<li>Verifique: evento no GTM/GA4 e Meta (navegador + servidor, dedup), lead no CRM com origem e consentimento.</li>
<li>Verifique a distribuição e a mensagem de WhatsApp (template) e o assistente de IA qualificando.</li>
<li>Não contate por 5 min → escalonamento.</li>
<li>Marque como venda → conversão offline (modo de teste/validação) e atualização do dashboard.</li>
<li>Simule falha (credencial inválida/API fora) → erro tratado e alerta.</li>
</ol>

<h3>Auditoria final e otimizações</h3>
<p>Aplique a auditoria do M7-L9 ao seu próprio projeto. Liste problemas encontrados (sempre há), impacto e prioridade. Proponha um plano de otimização de 30/60/90 dias (testes de criativo, lances por valor, ajuste de score, novos canais) com métricas de sucesso.</p>

<h3>Estrutura da apresentação à gestão (15–20 min)</h3>
<table><tr><th>Parte</th><th>Conteúdo</th><th>Tempo</th></tr>
<tr><td>1. Resumo</td><td>Problema, solução, resultado esperado/simulado em 3 frases</td><td>1 min</td></tr>
<tr><td>2. Estratégia</td><td>Unit economics, funil reverso, plano de mídia</td><td>3 min</td></tr>
<tr><td>3. Operação</td><td>Arquitetura, demonstração ao vivo do fluxo (lead de teste)</td><td>5 min</td></tr>
<tr><td>4. Mensuração e dashboard</td><td>Como se mede receita por origem; conciliação</td><td>3 min</td></tr>
<tr><td>5. Riscos, LGPD e segurança</td><td>Controles e limitações</td><td>2 min</td></tr>
<tr><td>6. Otimizações e próximos passos</td><td>Plano 30/60/90 e decisões pedidas à gestão</td><td>2 min</td></tr>
<tr><td>Perguntas</td><td>Banca</td><td>10 min</td></tr></table>

<h3>Perguntas típicas da banca</h3>
<ul>
<li>\"Por que esse CPA é viável? E se a taxa de fechamento for metade?\"</li>
<li>\"O que acontece se o n8n cair às 22h de sexta?\"</li>
<li>\"Como você sabe que a venda veio do anúncio?\" (atribuição × incrementalidade)</li>
<li>\"O assistente pode prometer desconto?\" (guardrails, testes)</li>
<li>\"Que dados pessoais circulam e onde ficam?\"</li>
<li>\"Se tivesse metade da verba, o que cortaria?\"</li>
</ul>`,
 funcionamento: `
<h3>Demonstração ao vivo: como não falhar</h3>
<p>Ensaie 3 vezes; tenha um vídeo gravado como plano B; use dados de teste preparados; deixe as abas abertas na ordem; explique o que vai acontecer antes de clicar.</p>
<h3>Responder à banca</h3>
<p>Escute a pergunta inteira; responda com dado ou raciocínio; admita limitações (\"os dados são simulados; numa operação real eu validaria com teste de incrementalidade\"); se não souber, diga como descobriria. Defesa não é defensividade.</p>
<h3>Do projeto ao portfólio</h3>
<p>Depois da banca, transforme o projeto no caso principal (aula 6): resumo de 60 segundos, arquitetura, evidências e aprendizados, incluindo o feedback da banca.</p>
<h3>Critérios de aprovação da formação</h3>
<p>Aulas concluídas + prova ≥ 70% + projeto aprovado pela rubrica + demonstração/defesa. Na plataforma: entregáveis marcados, evidências por critério, defesa escrita e caso da banca final.</p>`,
 labsFund: [{n:"js", h:400, code:`// Checklist de testes de ponta a ponta do projeto final: marque o resultado de cada teste
const testes = [
  { etapa: "Página + rastreamento", teste: "UTMs, gclid e fbclid salvos no formulário", passou: true },
  { etapa: "Meta Pixel + CAPI",     teste: "Lead com mesmo event_id (navegador + servidor), deduplicado", passou: true },
  { etapa: "CRM",                   teste: "Lead de teste no CRM em < 60 s com origem e consentimento", passou: true },
  { etapa: "n8n",                   teste: "Duplicado em 24 h é mesclado, não recriado", passou: true },
  { etapa: "n8n · erros",           teste: "Credencial inválida → pendência + alerta", passou: false },
  { etapa: "WhatsApp",              teste: "Template de primeiro contato enviado; opt-out respeitado", passou: true },
  { etapa: "IA",                    teste: "≥ 90% no conjunto de avaliação e 100% nos testes de segurança", passou: true },
  { etapa: "SLA",                   teste: "Sem contato em 5 min → escalonamento", passou: true },
  { etapa: "Conversões offline",    teste: "Venda no CRM → conversão (teste) em Meta e Google", passou: false },
  { etapa: "Dashboard",             teste: "Custo por venda por origem concilia com CRM", passou: true }
];
const falhas = testes.filter(t => !t.passou);
console.log("Aprovados:", testes.length - falhas.length, "/", testes.length);
if (falhas.length) { console.log("Corrigir antes da banca:"); falhas.forEach(f => console.log(" ✘", f.etapa, "—", f.teste)); }
else console.log("Tudo pronto para a demonstração ✔");`}],
 diagrama: {tipo:"fluxo", titulo:"Fechamento da formação", nos:[["Execução","12 etapas com evidências"],["Teste ponta a ponta","critérios de aceite"],["Auditoria final","problemas e otimizações"],["Apresentação","15–20 min + demo"],["Banca","perguntas e defesa"],["Portfólio","caso principal"]]},
 demo: {
  intro: "Apresentação do projeto final à banca (gestão de uma escola fictícia).",
  ambiente: "Banca final (simulada)",
  passos: [
   {tela:"Slide 1 · Resumo", campos:[["Problema","leads sem origem e 38% sem contato"],["Solução","operação integrada do anúncio à matrícula"],["Resultado (simulado)","custo por matrícula de R$ 1.150 → R$ 640"]], narracao:"Três frases que a direção entende."},
   {tela:"Demonstração ao vivo", campos:[["1","formulário com UTMs de teste"],["2","lead no CRM em 14 s com origem",true],["3","WhatsApp + IA qualificando"],["4","venda → conversão offline (validação)"]], narracao:"Prova de que funciona."},
   {tela:"Pergunta da banca", campos:[["Banca","\"Se o n8n cair na sexta à noite?\""],["Resposta","webhook com fila de pendências, alerta no plantão, reprocessamento automático; runbook documentado"]], narracao:"Resposta com mecanismo, não promessa."},
   {tela:"Próximos passos", campos:[["30 dias","teste de criativos por objeção"],["60 dias","lances por valor com score"],["Decisão pedida","aprovar SLA de 5 min no comercial"]], narracao:"Fecha com decisão."}
  ],
  videos: []
 },
 exemplos: [
  {t:"Exemplo 1 — Demo que falhou, defesa que salvou", html:`<p>Na banca, a internet caiu. O aluno abriu o vídeo gravado de 90 segundos do fluxo e seguiu. A banca elogiou o plano B — exatamente o que se espera numa operação real.</p>`},
  {t:"Exemplo 2 — Limitação assumida", html:`<p>\"Os resultados são simulados. Numa operação real, eu validaria a incrementalidade com teste de conversão (lift) ou com geografias de controle antes de afirmar o ganho.\" A banca valorizou a maturidade.</p>`},
  {t:"Exemplo 3 — Auditoria do próprio projeto", html:`<p>A aluna mostrou 4 problemas que encontrou no próprio projeto (ex.: conversão offline sem valor) e como corrigiu. Mostrar a autocrítica com método aumentou a confiança da banca.</p>`}
 ],
 guiada: {
  intro: "Execute, teste e apresente.",
  passos: [
   "Execute as 12 etapas registrando evidências por etapa.",
   "Rode o roteiro de teste de ponta a ponta e preencha o checklist no console da aba Fundamentos.",
   "Faça a auditoria final do seu projeto e o plano 30/60/90.",
   "Monte a apresentação (6 partes) e grave um vídeo de backup da demonstração.",
   "Ensaie 3 vezes e responda por escrito às 6 perguntas típicas da banca.",
   "Apresente (mentor, colega ou IA no papel da banca) e transforme o projeto em caso de portfólio."
  ],
  check: [
   "12 etapas com evidências",
   "Testes de ponta a ponta aprovados",
   "Auditoria final e plano 30/60/90",
   "Apresentação e vídeo de backup",
   "Ensaios e respostas às perguntas",
   "Banca realizada e caso de portfólio escrito"
  ]
 },
 independente: {
  cenario: "Seu projeto final está executado. A banca (diretor da empresa, gerente comercial e um especialista técnico) tem 20 minutos para a apresentação e 10 para perguntas.",
  tarefa: "Escreva: o roteiro da apresentação (6 partes, com o que mostra em cada uma e o tempo), o resultado dos testes de ponta a ponta (o que passou, o que falhou e como corrigiu), a auditoria final com 5 problemas/otimizações priorizados, o plano 30/60/90 com métricas, as respostas às 6 perguntas típicas da banca e o resumo de 60 segundos para o portfólio.",
  criterios: [
   "Roteiro claro, no tempo, com demonstração",
   "Testes com resultado honesto e correções",
   "Auditoria e otimizações priorizadas",
   "Respostas à banca com dados e limitações",
   "Resumo de portfólio forte"
  ],
  min: 900
 },
 ia: {
  intro: "Use a IA como banca examinadora.",
  prompt: "Atue como uma banca de 3 pessoas — diretor (foco em negócio e retorno), gerente comercial (foco em leads, SLA e processo) e especialista técnico (foco em rastreamento, automação, IA e LGPD). Leia o resumo do meu projeto final (cole, sem dados pessoais) e faça 9 perguntas, 3 de cada pessoa, uma por vez. Depois avalie minhas respostas de 0 a 10 e dê um parecer final: aprovado, aprovado com ressalvas ou reprovado, com justificativa.",
  validar: [
   "As perguntas cobriram negócio, processo e técnica?",
   "Você respondeu com dados e reconheceu limitações?",
   "Use o parecer para revisar antes da banca real."
  ],
  armadilha: "Uma banca de IA costuma ser branda. Peça explicitamente que seja rigorosa e aponte falhas."
 },
 agencia: {
  intro: "Apresente na agência.",
  tarefas: [
   "Apresente o projeto à equipe/gestão como banca.",
   "Colete feedback por escrito.",
   "Proponha aplicar a operação (ou partes dela) a um cliente real."
  ],
  entregavel: "apresentação realizada + feedback + proposta de aplicação."
 },
 erros: [
  ["Demonstração sem ensaio nem plano B", "Falha ao vivo."],
  ["Esconder testes que falharam", "Perde credibilidade."],
  ["Apresentação técnica demais para a direção", "Mensagem perdida."],
  ["Responder à banca na defensiva", "Parece insegurança."],
  ["Não transformar o projeto em portfólio", "Desperdiça a principal prova."]
 ],
 glossario: [
  ["Banca","Grupo que avalia a apresentação e a defesa do projeto."],
  ["Teste de ponta a ponta","Verificação do fluxo completo do clique à venda."],
  ["Plano 30/60/90","Ações e metas para 30, 60 e 90 dias."],
  ["Plano B","Alternativa preparada para falhas (ex.: vídeo da demo)."],
  ["Defesa","Resposta fundamentada às perguntas da banca."]
 ],
 materiais: [M8_DOCS.lgpd],
 quiz: [
  {n:1, q:"O que é um teste de ponta a ponta?", o:["Testar só o anúncio","Verificar o fluxo completo do clique ao registro da venda e à conversão offline","Testar o dashboard","Teste A/B"], c:1, e:"Fluxo inteiro."},
  {n:2, q:"Um teste falhou antes da banca. O que fazer?", o:["Esconder","Corrigir se possível; se não, apresentar a falha, o impacto e o plano de correção","Cancelar a banca","Culpar a ferramenta"], c:1, e:"Honestidade."},
  {n:2, q:"Primeiro slide para a direção:", o:["Lista de nós do n8n","Problema, solução e resultado em 3 frases","Bibliografia","Glossário"], c:1, e:"Negócio primeiro."},
  {n:3, q:"Banca pergunta: \"como sabe que a venda veio do anúncio?\". Melhor resposta?", o:["\"Porque a plataforma disse\"","Explicar a captura de origem/conversões offline e reconhecer que incrementalidade exige teste de lift ou controle","\"Tenho certeza\"","Mudar de assunto"], c:1, e:"Atribuição × incrementalidade."},
  {n:2, q:"Plano B para a demonstração ao vivo:", o:["Nenhum","Vídeo gravado do fluxo e dados de teste preparados","Pular a demo","Improvisar"], c:1, e:"Prevenção."},
  {n:1, q:"Para ser aprovado na formação é preciso:", o:["Só assistir às aulas","Aulas concluídas, prova ≥ 70%, projeto aprovado pela rubrica e defesa","Só a prova","Só o projeto"], c:1, e:"Critérios da formação."}
 ]
};
