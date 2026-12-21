// Performance Academy — currículo reconstruído (375h)
// Cada aula tem um id. Se existir PA.lessons[id] (conteúdo aprofundado), a plataforma usa a aula completa.
// Caso contrário, mostra a "aula estrutural": objetivos, tópicos, prática e materiais oficiais.
window.PA = window.PA || {};
PA.lessons = PA.lessons || {};

PA.curriculum = [
{
 id: "m1", name: "Meta Ads", hours: 45, status: "completo",
 goal: "Planejar, criar, gerenciar, diagnosticar e otimizar campanhas no ecossistema Meta com mensuração confiável.",
 desc: "Portfólio empresarial, estrutura de conta, objetivos, públicos, leilão, orçamento, criativos, Pixel, API de Conversões, Lead Ads, testes, diagnóstico, escala e políticas.",
 lessons: [
  {id:"m1-l1", t:"Ecossistema Meta, Portfólio Empresarial e governança de acessos", h:2.5},
  {id:"m1-l2", t:"Estrutura da conta: campanha, conjunto, anúncio e nomenclatura", h:2.5},
  {id:"m1-l3", t:"Objetivos de campanha, eventos de otimização e o leilão", h:3},
  {id:"m1-l4", t:"Públicos: amplo, personalizados, semelhantes e Advantage+", h:3},
  {id:"m1-l5", t:"Orçamento, lances, posicionamentos e fase de aprendizado", h:3},
  {id:"m1-l6", t:"Criativos e copy: formatos, ângulos, ganchos e especificações", h:3.5},
  {id:"m1-l7", t:"Pixel da Meta: eventos, parâmetros e diagnóstico", h:3},
  {id:"m1-l8", t:"API de Conversões, deduplicação, qualidade de correspondência e LGPD", h:3.5},
  {id:"m1-l9", t:"Anúncios de cadastro (Lead Ads), qualidade de leads e integração com CRM", h:3},
  {id:"m1-l10", t:"Testes estruturados: hipóteses, Teste A/B e leitura de resultados", h:2.5},
  {id:"m1-l11", t:"Relatórios, atribuição e diagnóstico no Gerenciador de Anúncios", h:3},
  {id:"m1-l12", t:"Otimização, remarketing e escala", h:2.5},
  {id:"m1-l13", t:"Políticas de anúncios, categorias especiais e segurança da conta", h:1.5}
 ],
 project: {
  title: "Operação Meta Ads completa para uma clínica fictícia",
  h: 6,
  scenario: "A Clínica Sorriso Serra (fictícia) oferece implantes e alinhadores em Serra/ES. Ticket médio de implante: R$ 4.800; margem bruta: 45%; a equipe comercial fecha 1 a cada 8 avaliações realizadas e 60% dos leads agendados comparecem. Verba: R$ 6.000/mês. Hoje a clínica recebe leads por formulário instantâneo, mas reclama que \"metade não atende o telefone\". O Pixel está instalado só com PageView e não há API de Conversões.",
  deliver: [
   "Diagnóstico inicial: governança de acessos, rastreamento atual e problemas prováveis na qualidade dos leads (máx. 1 página)",
   "Cálculo do CPL máximo e do custo por avaliação máximo a partir do ticket, margem e taxas do funil (mostre a conta)",
   "Plano de mensuração: eventos do Pixel, eventos via API de Conversões (incluindo eventos offline/CRM), deduplicação e parâmetros",
   "Estrutura de campanhas, conjuntos e anúncios com nomenclatura padronizada e justificativa de objetivo, público e orçamento",
   "Matriz de criativos: 3 ângulos × 2 formatos, com gancho, copy principal, título e CTA de cada peça",
   "Plano de teste A/B com hipótese, variável, métrica de decisão, orçamento e duração mínima",
   "Fluxo de qualificação: formulário (perguntas e tipo), integração com CRM e SLA de contato",
   "Rotina de otimização semanal e critérios objetivos de escala e de pausa",
   "Checklist de políticas, categoria especial (se houver) e LGPD aplicável ao caso"
  ],
  rubric: [
   ["Diagnóstico e governança", 10, "Identifica propriedade dos ativos, acessos e lacunas de rastreamento com clareza."],
   ["Unit economics e metas", 15, "Calcula CPL e custo por avaliação máximos corretamente e explica as premissas."],
   ["Mensuração (Pixel + CAPI + CRM)", 20, "Eventos corretos, deduplicação por event_id, dados de correspondência e eventos de qualidade de lead."],
   ["Estrutura e segmentação", 15, "Estrutura simples, coerente com o volume de conversões e com nomenclatura padrão."],
   ["Criativos e copy", 15, "Ângulos distintos, ganchos claros, especificações corretas e alinhamento com política de saúde."],
   ["Testes e otimização", 15, "Hipóteses testáveis, uma variável por teste, regras de decisão e de escala objetivas."],
   ["Qualificação, LGPD e comunicação", 10, "Formulário qualificador, SLA definido, base legal e aviso de privacidade adequados."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — a campanha que \"parou de funcionar\"",
  text: "Uma escola de idiomas fictícia investia R$ 150/dia em uma campanha de Cadastros com CPL estável de R$ 18. Na segunda-feira, o gestor anterior: (1) duplicou o conjunto vencedor 4 vezes com públicos de interesse diferentes, cada um com R$ 150/dia; (2) trocou o evento de otimização de Lead para CompleteRegistration, que acontece ~12 vezes por semana; (3) subiu 9 criativos novos e pausou os antigos. Sete dias depois o CPL está em R$ 41, os conjuntos mostram \"Aprendizado limitado\", a frequência caiu e o CPM subiu 35%. O cliente quer saber o que aconteceu e o que fazer.",
  ask: "Explique as causas prováveis (com o mecanismo de cada uma: leilão, aprendizado, sobreposição, volume de eventos), o que você verificaria primeiro no Gerenciador, quais dados pediria e um plano de recuperação em etapas, com critérios de decisão. Escreva como se fosse enviar ao cliente e ao seu gestor.",
  criteria: [
   "Relaciona a troca de evento com a perda de volume (≈12/semana vs. ~50 necessários) e o aprendizado limitado",
   "Explica a sobreposição/competição entre conjuntos duplicados e a fragmentação de orçamento",
   "Reconhece que trocar todos os criativos de uma vez zerou o histórico de entrega e impediu comparação",
   "Propõe verificação ordenada (histórico de alterações, colunas de entrega, sobreposição de públicos, CPM/CTR/CVR)",
   "Plano de recuperação em etapas, com uma mudança por vez e critério numérico de decisão",
   "Comunicação clara, sem jargão desnecessário, com expectativas realistas de prazo"
  ]
 }
},
{
 id: "m2", name: "Google Ads", hours: 40, status: "completo",
 goal: "Dominar campanhas de aquisição no Google: Pesquisa, Performance Max, YouTube/Demand Gen e mensuração com GA4 e GTM.",
 desc: "Leilão e Índice de Qualidade, palavras-chave e correspondências, termos de pesquisa e negativas, RSA, recursos, lances inteligentes, PMax, YouTube, conversões, GA4, GTM e otimização.",
 lessons: [
  {id:"m2-l1", t:"Como o Google Ads funciona: leilão, Ad Rank e Índice de Qualidade", h:3, obj:["Explicar os fatores do Ad Rank","Interpretar os três componentes do Índice de Qualidade","Relacionar CPC real com qualidade e concorrência"], top:["Leilão a cada pesquisa","Ad Rank: lance, qualidade, limites, contexto e recursos","Índice de Qualidade: CTR esperada, relevância do anúncio, experiência na página","CPC real vs. CPC máximo","Estrutura conta > campanha > grupo > anúncio/palavra-chave"], pr:"Em uma conta de teste (ou com dados fictícios), descreva 3 grupos de anúncios e explique o que melhoraria o Índice de Qualidade de cada um.", docs:[["Central de Ajuda Google Ads","https://support.google.com/google-ads"],["Google Skillshop","https://skillshop.withgoogle.com"]]},
  {id:"m2-l2", t:"Pesquisa de palavras-chave e mapa de intenção", h:3.5, obj:["Classificar intenção (informacional, comparação, transacional, local)","Usar o Planejador de palavras-chave","Agrupar termos por intenção e serviço"], top:["Funil de intenção","Planejador de palavras-chave: volume, faixa de lance, concorrência","Termos de marca, concorrente e genéricos","Clusterização e temas de grupo","Previsões e sazonalidade"], pr:"Monte uma planilha com 60 termos para uma assistência técnica fictícia, classificados por intenção e agrupados em 5 grupos.", docs:[["Planejador de palavras-chave","https://ads.google.com/intl/pt-BR_br/home/tools/keyword-planner/"]]},
  {id:"m2-l3", t:"Correspondências, termos de pesquisa e negativas", h:3, obj:["Diferenciar ampla, frase e exata","Ler o relatório de termos de pesquisa","Construir listas de negativas compartilhadas"], top:["Tipos de correspondência atuais","Ampla + lances inteligentes","Relatório de termos de pesquisa","Negativas por nível e listas compartilhadas","Conflitos de negativas"], pr:"Analise uma lista fictícia de 40 termos de pesquisa e decida: adicionar como palavra-chave, negativar ou manter.", docs:[["Opções de correspondência","https://support.google.com/google-ads/answer/7478529"]]},
  {id:"m2-l4", t:"Anúncios responsivos de pesquisa e recursos (extensões)", h:3, obj:["Escrever títulos e descrições com variedade real","Interpretar a força do anúncio","Configurar recursos: sitelinks, frases de destaque, chamada, local"], top:["RSA: 15 títulos e 4 descrições","Fixação e seus custos","Força do anúncio","Recursos de anúncio e Ad Rank","Alinhamento com a página de destino"], pr:"Escreva 2 RSAs completos para um grupo de anúncios e 4 sitelinks com descrições.", docs:[["Sobre anúncios responsivos de pesquisa","https://support.google.com/google-ads/answer/7684791"]]},
  {id:"m2-l5", t:"Estratégias de lance, orçamento e aprendizagem", h:3.5, obj:["Escolher entre maximizar cliques, conversões, CPA desejado e ROAS desejado","Definir orçamento compatível com a meta","Evitar mudanças que reiniciam o aprendizado"], top:["Lances manuais vs. Smart Bidding","Maximizar conversões e CPA desejado","Valor de conversão e ROAS desejado","Período de aprendizagem","Orçamento diário médio e gasto até 2×"], pr:"Para 3 cenários fictícios (sem histórico, 15 conv/mês, 80 conv/mês) escolha e justifique a estratégia de lance.", docs:[["Lances inteligentes","https://support.google.com/google-ads/answer/7065882"]]},
  {id:"m2-l6", t:"Performance Max: grupos de recursos, sinais e controles", h:3.5, obj:["Entender como a PMax distribui verba entre redes","Montar grupos de recursos e sinais de público","Aplicar exclusões e controles de marca"], top:["Canais cobertos pela PMax","Grupos de recursos e sinais de público","Valor de novo cliente","Exclusões de marca e de palavras-chave","Relatórios de insights e canais"], pr:"Desenhe 2 grupos de recursos (textos, imagens, vídeo) e os sinais de público para uma loja fictícia.", docs:[["Sobre Performance Max","https://support.google.com/google-ads/answer/10724817"]]},
  {id:"m2-l7", t:"YouTube e Demand Gen: vídeo, criativos e públicos", h:3, obj:["Escolher formatos de vídeo por objetivo","Estruturar campanhas Demand Gen","Avaliar visualização e conversão"], top:["Formatos in-stream, in-feed e Shorts","Demand Gen: imagem e vídeo","Públicos: segmentos personalizados e semelhantes","Estrutura de roteiro para anúncio de vídeo","Métricas de vídeo"], pr:"Escreva o roteiro de um vídeo de 20 s com gancho nos 5 primeiros segundos e defina os públicos.", docs:[["Campanhas Demand Gen","https://support.google.com/google-ads/answer/13695777"]]},
  {id:"m2-l8", t:"Conversões: tag do Google, conversões otimizadas e importação offline", h:4, obj:["Criar ações de conversão primárias e secundárias","Configurar conversões otimizadas","Importar conversões offline a partir do CRM (GCLID)"], top:["Ações primárias x secundárias","Tag do Google e GTM","Conversões otimizadas para leads","GCLID e importação offline","Modo de consentimento"], pr:"Monte o plano de conversões de um gerador de leads: o que é primário, secundário e o que vem do CRM.", docs:[["Conversões otimizadas","https://support.google.com/google-ads/answer/9888656"],["Importação de conversões offline","https://support.google.com/google-ads/answer/2401634"]]},
  {id:"m2-l9", t:"GA4 e Google Tag Manager para gestores de tráfego", h:4.5, obj:["Entender o modelo de eventos do GA4","Configurar tags, acionadores e variáveis no GTM","Criar eventos-chave e vincular ao Google Ads"], top:["Modelo de dados do GA4","Eventos automáticos, recomendados e personalizados","GTM: tags, acionadores, variáveis, modo de visualização","Camada de dados (dataLayer)","Modo de consentimento v2","UTMs e agrupamento de canais"], pr:"No contêiner de demonstração do GTM, crie um acionador de envio de formulário e um evento generate_lead com parâmetros.", docs:[["Ajuda do Google Analytics","https://support.google.com/analytics"],["Ajuda do Tag Manager","https://support.google.com/tagmanager"]]},
  {id:"m2-l10", t:"Otimização, experimentos e relatórios", h:4, obj:["Executar rotina diária/semanal/mensal","Usar experimentos de campanha","Montar relatório para cliente"], top:["Checklist de otimização","Parcela de impressões e perdas por orçamento/classificação","Experimentos","Recomendações: quais aceitar","Relatório executivo"], pr:"Com dados fictícios, identifique perda por classificação vs. orçamento e proponha 3 ações priorizadas.", docs:[["Experimentos","https://support.google.com/google-ads/answer/6261395"]]},
  {id:"m2-l11", t:"Campanhas locais, políticas e segurança de conta", h:1.5, obj:["Usar recursos de local e chamada","Conhecer políticas e verificação de anunciante","Organizar acessos e MCC"], top:["Perfil da Empresa e recursos de local","Políticas e reprovações","Verificação de anunciante","Conta de administrador (MCC)"], pr:"Liste os acessos e verificações necessárias para assumir a conta de um novo cliente com segurança.", docs:[["Políticas do Google Ads","https://support.google.com/adspolicy"]]}
 ],
 project: {
  title: "Operação Google Ads completa para uma assistência técnica",
  h: 2.5,
  scenario: "A Assistec (fictícia) conserta notebooks na Serra/ES e cidades vizinhas (raio de 25 km). Serviços: troca de tela (ticket R$ 520), bateria (R$ 380), teclado (R$ 290) e formatação (R$ 150). Margem bruta média: 50%. 35% dos orçamentos fecham. Verba: R$ 1.800/mês. Hoje existe uma campanha de Pesquisa com 1 grupo, palavras em ampla, Maximizar cliques, conversão = clique no WhatsApp, cliques indo para a home e conta criada no e-mail de um ex-funcionário. O CRM (planilha + WhatsApp) não guarda gclid.",
  deliver: [
   "Diagnóstico da conta atual (governança, estrutura, termos, conversões, página) com riscos priorizados",
   "Unit economics: CPA alvo e CPC máximo por serviço (mostre as contas)",
   "Mapa de intenção com pelo menos 60 termos, grupos por serviço × intenção e páginas de destino",
   "Listas de negativas compartilhadas (mínimo 40 termos, com variações)",
   "Estrutura completa: campanhas (incluindo marca), grupos, correspondências, segmentação geográfica e orçamento",
   "2 RSAs completos por grupo (15 títulos + 4 descrições) e todos os recursos de campanha",
   "Plano de mensuração: ações de conversão (primárias/secundárias), GTM, dataLayer, GA4, conversões otimizadas, captura de gclid e importação offline",
   "Estratégia de lances por fase (escada) com critérios de mudança",
   "Decisão fundamentada sobre Performance Max e/ou Demand Gen (usar, testar ou não usar agora)",
   "Rotina de otimização, plano de 1 experimento e modelo de relatório mensal"
  ],
  rubric: [
   ["Diagnóstico e governança", 10, "Identifica propriedade da conta, conversão errada, estrutura e página como problemas centrais."],
   ["Unit economics e metas", 10, "CPA e CPC alvo corretos por serviço, com premissas explícitas."],
   ["Palavras-chave, intenção e negativas", 20, "Mapa coerente, grupos temáticos, negativas com variações e sem bloquear termos bons."],
   ["Anúncios, recursos e páginas", 15, "RSAs variados dentro dos limites, recursos completos, coerência termo → anúncio → página."],
   ["Mensuração", 20, "Conversões primárias de qualidade, GTM/dataLayer, GA4, conversões otimizadas e importação offline com gclid."],
   ["Lances e canais", 15, "Escada de lances adequada e decisão sobre PMax/Demand Gen justificada."],
   ["Otimização e comunicação", 10, "Rotina, experimento bem desenhado e relatório com resultado de negócio."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — o CPA dobrou depois da \"modernização\"",
  text: "Uma clínica fictícia de fisioterapia tinha Pesquisa com frase/exata, CPA desejado R$ 60 e ~45 conversões/mês (formulários). Em 1º de novembro, outro gestor: (1) migrou todas as palavras para correspondência ampla; (2) aceitou recomendações automáticas, incluindo novos títulos gerados e expansão de URL; (3) importou do GA4 o evento form_submit como conversão primária, mantendo a tag do Google Ads também primária; (4) criou uma Performance Max sem exclusão de marca com R$ 50/dia tirados da Pesquisa. Em 30 dias: o Google Ads mostra 96 conversões e CPA R$ 31, mas o CRM registra 28 agendamentos (antes eram 39). Termos novos incluem \"fisioterapia sus\", \"curso de fisioterapia\" e \"exercícios para dor nas costas\". A PMax reporta ROAS alto em buscas pela marca da clínica.",
  ask: "Explique o que realmente aconteceu (por que o Google Ads mostra melhora e o negócio piorou), o mecanismo de cada mudança, o que verificar e em que ordem, e um plano de recuperação em etapas com critérios de decisão e uso de exclusão de dados/experimentos. Escreva para o cliente e para o seu gestor.",
  criteria: [
   "Identifica a contagem dupla (form_submit do GA4 + tag) e o form_submit inflado como causa do CPA \"falso\"",
   "Explica que o Smart Bidding passou a otimizar para conversões erradas",
   "Relaciona ampla sem negativas/conversões confiáveis aos termos irrelevantes",
   "Aponta a canibalização de marca pela PMax sem exclusão",
   "Plano ordenado: corrigir conversões (e exclusão de dados) antes de lances/estrutura; testar ampla via experimento",
   "Usa o CRM (agendamentos) como métrica de decisão e comunica com clareza"
  ]
 }
},
{
 id: "m3", name: "Métricas e Performance", hours: 30, status: "completo",
 goal: "Interpretar resultados, conectar mídia a resultado de negócio e tomar decisões fundamentadas.",
 desc: "Indicadores de mídia e de negócio, unit economics, funil, atribuição, incrementalidade, qualidade de dados, dashboards e diagnóstico.",
 lessons: [
  {id:"m3-l1", t:"Métricas de mídia: CPM, CPC, CTR, frequência e taxa de conversão", h:3, obj:["Calcular e interpretar cada métrica","Saber o que cada métrica NÃO diz"], top:["Fórmulas e unidades","Métricas de entrega vs. de resposta","Relação CPM × CTR × CVR = CPA","Benchmarks com cautela"], pr:"Resolva 10 exercícios de cálculo com dados fictícios e explique o que cada variação sugere.", docs:[["Glossário Meta (Central de Ajuda)","https://www.facebook.com/business/help"]]},
  {id:"m3-l2", t:"Métricas de negócio: CPL, CPA, CAC, ROAS, ROI, LTV e margem", h:3.5, obj:["Diferenciar ROAS de ROI","Calcular CAC completo","Calcular LTV com margem e retenção"], top:["CAC de mídia vs. CAC total","ROAS de equilíbrio = 1/margem","LTV = ticket × margem × compras no ciclo","Payback","LTV:CAC"], pr:"Calcule o ROAS de equilíbrio e o CPA máximo para 3 negócios fictícios com margens diferentes.", docs:[]},
  {id:"m3-l3", t:"Unit economics e metas de campanha", h:3, obj:["Derivar CPL máximo a partir do funil","Definir metas realistas"], top:["Engenharia reversa da meta: receita → vendas → leads → verba","Taxas de conversão por etapa","Margem de contribuição","Previsibilidade comercial"], pr:"Monte a planilha de metas de um mês para uma empresa de serviços fictícia.", docs:[]},
  {id:"m3-l4", t:"Leitura de funil e identificação de gargalos", h:3, obj:["Localizar o gargalo pela queda entre etapas","Priorizar ações por impacto"], top:["Funil de mídia → site → lead → venda","Diagnóstico por etapa","Velocidade de atendimento","Qualidade do lead"], pr:"Com um funil fictício, identifique o gargalo e proponha 3 testes priorizados (ICE).", docs:[]},
  {id:"m3-l5", t:"Atribuição, janelas e incrementalidade", h:3.5, obj:["Entender por que plataformas \"somam mais de 100%\"","Comparar modelos de atribuição","Conhecer testes de incrementalidade"], top:["Janelas de clique e visualização","Último clique vs. baseado em dados","Dupla contagem entre plataformas","Testes geográficos e de holdout","Marketing Mix Modeling (visão geral)"], pr:"Explique a um cliente fictício por que Meta + Google reportam 140 vendas quando o CRM tem 90.", docs:[["Atribuição no GA4","https://support.google.com/analytics/answer/10596866"]]},
  {id:"m3-l6", t:"UTMs, qualidade de dados e consentimento", h:3, obj:["Padronizar UTMs","Auditar a qualidade dos dados","Entender impacto do consentimento"], top:["Padrão de UTMs da agência","Parâmetros dinâmicos","Dados ausentes, duplicados e (not set)","Consentimento e modelagem"], pr:"Crie o padrão de UTMs da agência e um validador simples em planilha.", docs:[["Construtor de URL de campanha","https://ga-dev-tools.google/campaign-url-builder/"]]},
  {id:"m3-l7", t:"Planilhas para análise: fórmulas, tabelas dinâmicas e procv/xlookup", h:3, obj:["Usar SOMASES, PROCX, tabela dinâmica","Montar base de dados analítica"], top:["Dados em formato tabular","Fórmulas essenciais","Tabelas dinâmicas","Gráficos corretos para cada pergunta"], pr:"Monte uma análise semanal com tabela dinâmica a partir de export fictício de campanhas.", docs:[["Funções do Google Planilhas","https://support.google.com/docs/table/25273"]]},
  {id:"m3-l8", t:"Dashboards e relatórios executivos (Looker Studio)", h:3.5, obj:["Desenhar dashboard por pergunta de negócio","Escrever relatório com insight e ação"], top:["Hierarquia: resultado → eficiência → diagnóstico","Conectores e mesclagem","Narrativa: o que aconteceu, por quê, o que faremos","Erros comuns de visualização"], pr:"Monte um dashboard em Looker Studio com dados fictícios e um relatório de 1 página.", docs:[["Ajuda do Looker Studio","https://support.google.com/looker-studio"]]},
  {id:"m3-l9", t:"Diagnóstico de performance: método e testes", h:2, obj:["Aplicar um método de diagnóstico em etapas","Separar ruído de sinal"], top:["Árvore de métricas","Comparação de períodos","Significância e tamanho de amostra","Registro de hipóteses"], pr:"Resolva 3 casos curtos de queda de performance com o método aprendido.", docs:[]}
 ],
 project: {
  title: "Central de performance de uma empresa de energia solar",
  h: 1.5,
  scenario: "A SolarSerra (fictícia) vende sistemas fotovoltaicos residenciais (ticket R$ 24.000, margem de contribuição 22%). Investe R$ 20.000/mês (Meta R$ 12.000, Google R$ 8.000). O CRM registra leads, visitas técnicas, propostas e contratos, mas 35% dos leads estão sem origem. Meta reporta 46 'compras' (evento Lead mal configurado como Purchase), Google 31 conversões, o CRM 11 contratos no mês. A diretoria quer saber se deve dobrar a verba para atingir 25 contratos/mês e recebe hoje um PDF de prints.",
  deliver: [
   "Unit economics: CPA máximo e alvo por contrato e por lead, LTV (considere indicação: 15% dos clientes indicam 1 novo cliente) e ROAS de equilíbrio",
   "Plano de metas por engenharia reversa para 25 contratos (com cenários e restrições de capacidade)",
   "Diagnóstico de funil por canal (taxas, custo por etapa, gargalo, ICE)",
   "Conciliação de atribuição (plataformas × CRM) com explicação das diferenças e correção do evento errado",
   "Padrão de UTMs, plano para reduzir leads sem origem e dicionário de dados",
   "Planilha de análise (base, parâmetros, cálculos, relatório) com dados fictícios",
   "Dashboard (Looker Studio ou planilha) com páginas de visão geral, canais e funil",
   "Proposta de teste de incrementalidade para decidir sobre dobrar a verba",
   "Relatório executivo narrativo para a diretoria"
  ],
  rubric: [
   ["Unit economics e metas", 15, "Cálculos corretos com premissas explícitas e cenários."],
   ["Funil e priorização", 15, "Gargalo identificado com números e ações priorizadas (ICE) com donos."],
   ["Atribuição e incrementalidade", 15, "Conciliação honesta e teste bem desenhado."],
   ["Qualidade de dados", 15, "UTMs, origem no CRM, dicionário e correção de eventos."],
   ["Planilha e dashboard", 20, "Estrutura correta, razão de somas, hierarquia resultado → diagnóstico."],
   ["Comunicação executiva", 20, "Relatório claro, honesto, com recomendação sobre a verba e próximos passos."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — o ROAS subiu e o caixa caiu",
  text: "Uma loja fictícia de cosméticos naturais comemora: o ROAS da Meta subiu de 3,1 para 4,6 em dois meses e a verba foi de R$ 30.000 para R$ 55.000. Mas o financeiro aponta que o lucro caiu e o caixa está apertado. Fatos: (1) a configuração de atribuição foi trocada de 7 dias clique para 7 dias clique + 1 dia visualização; (2) uma campanha de alcance com vídeo passou a ter 40% das compras atribuídas por visualização; (3) cupons de 25% foram usados em 60% dos pedidos (antes 20%); (4) devoluções subiram de 4% para 11% após um lançamento; (5) as vendas totais da loja subiram apenas 12%, enquanto as compras atribuídas pela Meta subiram 70%; (6) a margem de contribuição sem cupom é 45%.",
  ask: "Explique, com números e mecanismos, por que o ROAS subiu e o lucro caiu (atribuição, incrementalidade, cupons, devoluções, margem). Recalcule o ROAS de equilíbrio considerando cupons e devoluções, diga quais métricas a empresa deveria acompanhar e proponha um plano (medições, testes e decisões de verba) para os próximos 60 dias. Escreva para o sócio e para o financeiro.",
  criteria: [
   "Identifica a mudança de janela/visualização como inflação do ROAS atribuído",
   "Contrasta +70% atribuído com +12% de vendas reais (incrementalidade baixa)",
   "Recalcula margem com cupons e devoluções e o novo ROAS de equilíbrio",
   "Propõe métricas de negócio (lucro após mídia, vendas totais, iCPA, LTV por coorte)",
   "Plano com teste de incrementalidade, revisão de cupons e decisão de verba com critérios",
   "Comunicação equilibrada para sócio e financeiro"
  ]
 }
},
{
 id: "m4", name: "Fundamentos Técnicos", hours: 45, status: "completo",
 goal: "Entender a tecnologia por trás das automações: lógica, JavaScript, JSON, HTTP, APIs, autenticação e bancos de dados.",
 desc: "Lógica, variáveis, condicionais, funções, JavaScript, JSON, HTTP, REST, OAuth 2.0, paginação, rate limits, webhooks, SQL, Git e segurança.",
 lessons: [
  {id:"m4-l1", t:"Lógica de programação e pensamento computacional", h:3.5, obj:["Decompor problemas em passos","Escrever pseudocódigo"], top:["Algoritmos","Entrada → processamento → saída","Fluxogramas","Casos de borda"], pr:"Escreva o pseudocódigo de distribuição de leads por rodízio entre 3 vendedores.", docs:[]},
  {id:"m4-l2", t:"JavaScript: variáveis, tipos, operadores e strings", h:4.5, obj:["Usar let/const e tipos primitivos","Manipular textos e números"], top:["Tipos de dados","Coerção e comparação estrita","Template strings","Métodos de string úteis (trim, toLowerCase, replace)"], pr:"Normalize nomes, e-mails e telefones de 10 leads fictícios.", docs:[["Guia JavaScript (MDN)","https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide"]]},
  {id:"m4-l3", t:"Condicionais, laços, funções, arrays e objetos", h:5.5, obj:["Escrever funções puras","Usar map, filter, reduce"], top:["if/else e switch","for e for...of","Funções e retorno","Arrays e objetos","map/filter/reduce"], pr:"Escreva uma função que pontua leads (lead scoring) a partir de um array de objetos.", docs:[["Arrays (MDN)","https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array"]]},
  {id:"m4-l4", t:"JSON: estrutura, validação e transformação", h:3, obj:["Ler e escrever JSON","Navegar em objetos aninhados"], top:["Sintaxe JSON","Objetos aninhados e arrays","JSON.parse/stringify","Schemas e validação"], pr:"Transforme o payload de um webhook de formulário no formato exigido por um CRM.", docs:[["JSON","https://www.json.org/json-pt.html"]]},
  {id:"m4-l5", t:"HTTP: métodos, status, cabeçalhos e corpo", h:4, obj:["Interpretar requisições e respostas","Diagnosticar erros por status"], top:["GET, POST, PUT, PATCH, DELETE","Status 2xx/3xx/4xx/5xx","Headers e Content-Type","Query string vs. body","Ferramentas: curl, Postman/Insomnia"], pr:"Faça 5 requisições a uma API pública de teste e documente método, status e corpo.", docs:[["HTTP (MDN)","https://developer.mozilla.org/pt-BR/docs/Web/HTTP"]]},
  {id:"m4-l6", t:"APIs REST: documentação, paginação, rate limits e erros", h:4.5, obj:["Ler documentação de API","Tratar paginação e limites"], top:["Recursos e endpoints","Paginação por cursor e por página","Rate limit e backoff exponencial","Idempotência","Versionamento"], pr:"Leia a documentação de uma API e escreva o plano de chamadas com paginação e retries.", docs:[]},
  {id:"m4-l7", t:"Autenticação: API keys, Bearer tokens e OAuth 2.0", h:3.5, obj:["Escolher o tipo de autenticação","Proteger credenciais"], top:["API key","Bearer token","OAuth 2.0: authorization code, refresh token, escopos","Tokens de sistema (Meta)","Princípio do menor privilégio"], pr:"Desenhe o fluxo OAuth de uma integração com Google e liste os escopos mínimos.", docs:[["OAuth 2.0","https://oauth.net/2/"]]},
  {id:"m4-l8", t:"Webhooks: recebimento, validação de assinatura e reprocessamento", h:3.5, obj:["Receber e validar webhooks","Evitar duplicidade"], top:["Push vs. polling","Verificação de assinatura (HMAC)","Respostas rápidas e processamento assíncrono","Idempotência e chaves de deduplicação"], pr:"Desenhe o tratamento de um webhook que pode chegar duplicado ou fora de ordem.", docs:[]},
  {id:"m4-l9", t:"Bancos de dados e SQL essencial", h:5, obj:["Modelar tabelas de leads e oportunidades","Escrever SELECT, JOIN, GROUP BY"], top:["Tabelas, chaves e relacionamentos","SELECT, WHERE, ORDER BY","JOIN","GROUP BY e agregações","Postgres/Supabase"], pr:"Modele leads, oportunidades e vendedores e escreva 6 consultas de relatório.", docs:[["Tutorial PostgreSQL","https://www.postgresql.org/docs/current/tutorial.html"],["Supabase Docs","https://supabase.com/docs"]]},
  {id:"m4-l10", t:"Git, variáveis de ambiente e segurança da informação", h:3.5, obj:["Versionar workflows e scripts","Nunca expor segredos"], top:["Git básico: commit, branch, histórico","Arquivos .env e cofres de segredos","Princípio do menor privilégio","LGPD: dados pessoais, minimização e retenção"], pr:"Crie um repositório com um script e um .env.example sem segredos.", docs:[["Pro Git (pt-BR)","https://git-scm.com/book/pt-br/v2"],["LGPD — Lei 13.709","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"]]}
 ],
 project: {
  title: "Integração de leads ponta a ponta (código + API + banco)",
  h: 3,
  scenario: "A Clínica Sorriso (fictícia) recebe leads do site (webhook com JSON próprio) e do Meta Lead Ads (webhook leadgen + busca na Graph API, com field_data). Você deve construir o núcleo técnico que o n8n usará no Módulo 5: receber, validar, normalizar, deduplicar, pontuar, gravar em banco e enviar ao CRM por API, com tratamento de erros, segurança e LGPD. Use apenas dados fictícios e APIs/ambientes de teste.",
  deliver: [
   "Especificação: pseudocódigo, fluxograma e tabela de 12+ casos de borda",
   "Contrato de dados interno (tabela + JSON Schema) e exemplos de JSON das 2 fontes",
   "Código JavaScript testado: normalização, validação, conversão do field_data, pontuação e distribuição em rodízio (funções puras + testes com console.log)",
   "Plano de chamadas HTTP ao CRM: endpoints, métodos, cabeçalhos, corpo, status esperados e upsert/idempotência",
   "Política de erros: o que repetir (backoff/jitter/Retry-After), o que alertar, fila de reprocessamento",
   "Receptor de webhook: validação HMAC sobre corpo bruto, resposta rápida, deduplicação e ordem",
   "Modelo de banco (SQL de criação com PK, FK, UNIQUE) e 5 consultas de relatório testadas no laboratório",
   "Gestão de credenciais: tipos, escopos mínimos, onde ficam e inventário (sem valores)",
   "Repositório Git com README, .gitignore, .env.example, scripts e SQL",
   "Mapa de dados LGPD, logs mascarados e retenção"
  ],
  rubric: [
   ["Especificação e casos de borda", 10, "Regras sem ambiguidade e casos de borda realistas com comportamento definido."],
   ["Contrato e JSON", 10, "Contrato claro, schema válido e conversão correta das fontes."],
   ["Código JavaScript", 20, "Funções puras, sem erros com campos vazios, testes executados."],
   ["HTTP, APIs e erros", 20, "Métodos e status corretos, upsert/idempotência, retry só quando cabe."],
   ["Webhooks e segurança", 15, "HMAC no corpo bruto, deduplicação, credenciais com menor privilégio."],
   ["Banco de dados", 15, "Modelo normalizado, restrições e consultas corretas."],
   ["Versionamento e LGPD", 10, "Repositório organizado sem segredos, mapa de dados e logs mascarados."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — a integração que \"funciona às vezes\"",
  text: "Uma integração fictícia (site → n8n → CRM → WhatsApp do vendedor) tem os seguintes sintomas na última semana: (1) cerca de 8% dos leads chegam duplicados ao CRM e o vendedor recebe a mesma mensagem 2 ou 3 vezes; (2) leads com telefone \"+55 (27) 9 9999-0000\" são rejeitados com 422; (3) todo dia por volta das 19h há uma série de erros 429 e alguns leads nunca chegam; (4) na quinta, todas as chamadas ao CRM passaram a responder 401 às 03h; (5) um vendedor recebeu um \"lead\" com link suspeito que não veio de nenhum formulário; (6) o log do n8n guarda o JSON completo de cada lead há 14 meses. O cliente pergunta se precisa \"trocar de ferramenta\".",
  ask: "Para cada sintoma, explique a causa técnica mais provável (com o mecanismo: HTTP, idempotência, normalização, rate limit, OAuth/tokens, webhooks, LGPD), como confirmar e a correção definitiva. Depois proponha a ordem de execução das correções, os testes de verificação e responda ao cliente se trocar de ferramenta resolve.",
  criteria: [
   "Duplicados: resposta lenta ao webhook/retry de POST sem idempotência → resposta imediata, deduplicação e upsert",
   "422: falta de normalização do telefone antes do envio → normalizar e validar contra o contrato",
   "429 às 19h: pico sem controle de ritmo e sem retry/fila → lotes, backoff, Retry-After e reprocessamento",
   "401 às 03h: token expirado/revogado ou falha no refresh OAuth → credencial correta e alerta",
   "Lead falso: webhook sem validação (URL exposta) → assinatura/token e nova URL; logs com dados pessoais → mascarar e definir retenção",
   "Ordem de correção por risco, testes de verificação e resposta fundamentada sobre a ferramenta"
  ]
 }
},
{
 id: "m5", name: "n8n e Make", hours: 65, status: "completo",
 goal: "Construir automações robustas, monitoradas, seguras e prontas para produção.",
 desc: "Arquitetura de workflows, n8n e Make, gatilhos, HTTP, expressões, loops, sub-workflows, erros, filas, Docker, deploy, logs, versionamento e segurança.",
 lessons: [
  {id:"m5-l1", t:"Arquitetura de automação: gatilho, processamento, saída e falhas", h:3.5, obj:["Desenhar workflows antes de construir","Mapear falhas possíveis"], top:["Desenho de processo","Síncrono vs. assíncrono","Pontos de falha","Documentação do fluxo"], pr:"Desenhe (diagrama) o fluxo de captura de lead com todos os caminhos de erro.", docs:[["Documentação n8n","https://docs.n8n.io"]]},
  {id:"m5-l2", t:"n8n: instalação, interface, itens e execução", h:4.5, obj:["Instalar n8n (cloud ou Docker)","Entender o modelo de itens"], top:["n8n Cloud vs. self-hosted","Editor, nodes e conexões","Itens e dados entre nodes","Execuções e histórico","Fixar dados para testes"], pr:"Instale o n8n e crie um workflow que recebe dados de teste e grava em planilha.", docs:[["Instalação n8n","https://docs.n8n.io/hosting/"]]},
  {id:"m5-l3", t:"Gatilhos: Webhook, Schedule, eventos de apps e formulários", h:4.5, obj:["Escolher o gatilho adequado","Testar com URLs de teste e produção"], top:["Webhook (teste vs. produção)","Schedule/Cron","Triggers de apps","Polling vs. push"], pr:"Crie um webhook que recebe um lead e responde com 200 e um ID.", docs:[]},
  {id:"m5-l4", t:"HTTP Request, credenciais e APIs no n8n", h:5, obj:["Chamar qualquer API","Gerenciar credenciais com segurança"], top:["Node HTTP Request","Autenticação genérica e predefinida","Paginação no node","Importar cURL"], pr:"Integre uma API pública com paginação e salve os resultados.", docs:[]},
  {id:"m5-l5", t:"Expressões, transformação de dados e node Code", h:5, obj:["Usar expressões {{ }}","Transformar dados com Code (JS)"], top:["Expressões e $json","Edit Fields (Set)","Code node em JavaScript","Datas e fuso horário"], pr:"Normalize e enriqueça leads com expressões e um node Code.", docs:[]},
  {id:"m5-l6", t:"Lógica: IF, Switch, Merge, loops e lotes", h:4.5, obj:["Criar ramificações","Processar em lotes respeitando rate limits"], top:["IF e Switch","Merge","Loop Over Items","Wait e lotes"], pr:"Distribua leads por região e porte, processando em lotes de 10.", docs:[]},
  {id:"m5-l7", t:"Sub-workflows, modularização e versionamento", h:4, obj:["Reutilizar lógica","Versionar workflows"], top:["Execute Workflow","Contratos entre workflows","Exportar JSON e Git","Ambientes dev/prod"], pr:"Extraia a normalização de lead para um sub-workflow reutilizável.", docs:[]},
  {id:"m5-l8", t:"Tratamento de erros, retries, filas e idempotência", h:5.5, obj:["Construir Error Workflow","Garantir reprocessamento seguro"], top:["Retry on fail","Continue on fail","Error Trigger","Dead-letter (fila de falhas)","Chaves de idempotência"], pr:"Crie um Error Workflow que registra a falha e avisa no Slack/e-mail.", docs:[["Tratamento de erros n8n","https://docs.n8n.io/flow-logic/error-handling/"]]},
  {id:"m5-l9", t:"Make: cenários, módulos, filtros, routers e iteradores", h:5, obj:["Construir cenários no Make","Comparar Make e n8n"], top:["Cenários e módulos","Filtros e routers","Iterator e Aggregator","Operações e custos","Error handlers"], pr:"Reconstrua no Make o workflow de captação de leads feito no n8n.", docs:[["Ajuda Make","https://help.make.com"]]},
  {id:"m5-l10", t:"Docker, variáveis de ambiente e deploy do n8n", h:5, obj:["Subir n8n com Docker Compose","Configurar domínio, HTTPS e backup"], top:["Docker e Docker Compose","Variáveis de ambiente","Banco Postgres","Modo fila (queue mode) e workers","Backup e atualização"], pr:"Suba o n8n com Docker Compose e Postgres localmente.", docs:[["Docker — primeiros passos","https://docs.docker.com/get-started/"]]},
  {id:"m5-l11", t:"Monitoramento, logs, alertas e manutenção", h:3.5, obj:["Monitorar execuções","Criar alertas úteis"], top:["Logs e níveis","Alertas e SLAs","Painel de saúde","Runbook de incidentes"], pr:"Escreva o runbook de uma automação crítica.", docs:[]},
  {id:"m5-l12", t:"Segurança e LGPD em automações", h:3.5, obj:["Proteger credenciais e dados","Aplicar minimização"], top:["Credenciais e permissões","Dados pessoais em logs","Retenção","Acesso por função"], pr:"Audite um workflow e liste 8 riscos e correções.", docs:[]},
  {id:"m5-l13", t:"Projeto guiado: automação de leads ponta a ponta", h:4, obj:["Integrar formulário, CRM, WhatsApp e alertas"], top:["Requisitos","Construção","Testes","Documentação"], pr:"Construa e documente a automação completa com dados fictícios.", docs:[]}
 ],
 project: {
  title: "Automação robusta de captação e distribuição para uma imobiliária",
  h: 5,
  scenario: "A Imobiliária Horizonte (fictícia) recebe leads do Meta Lead Ads, do site (WordPress/Elementor) e de um portal de imóveis (que envia e-mail com os dados). Tem 2 equipes (Norte: Serra/Vitória; Sul: Vila Velha/Cariacica), corretores de alto padrão para imóveis acima de R$ 800 mil, e um corretor exclusivo para investidores. Exigências: lead no CRM e no WhatsApp do corretor em até 2 minutos em horário comercial; fila fora do horário; nenhum lead perdido em falhas; evento Lead na CAPI da Meta; relatório diário às 8h. Use n8n (Cloud ou self-hosted) e apenas dados/contas de teste.",
  deliver: [
   "README completo (objetivo, arquitetura, sistemas, credenciais por nome, regras, falhas, monitoramento, responsáveis) e diagrama",
   "Workflows exportados em JSON (principal + componentes: normalizar, distribuir, log, CAPI) versionados no Git",
   "Gatilhos configurados: webhook do site (autenticado), Lead Ads (ou simulação documentada), e-mail do portal ou alternativa justificada, agendamentos com fuso correto",
   "Normalização e deduplicação (Code testado) com contrato de dados",
   "Distribuição com exceções, região, alto padrão e rodízio persistido, com fallback",
   "Tratamento de erros: retry, saída de erro, pendências, Error Workflow, reprocessamento idempotente",
   "Monitoramento: logs sem dados pessoais, alertas (crítico, silêncio, travados), monitor externo ou plano",
   "Segurança e LGPD: configurações de execução, minimização, notificações seguras, mapa de dados",
   "Suíte de testes (mínimo 10 casos) com resultados e evidências (prints/IDs de execução)",
   "Estudo comparativo: mesma automação (ou fatia 1–3) no Make, com estimativa de consumo e recomendação"
  ],
  rubric: [
   ["Arquitetura e documentação", 15, "README, diagrama e contratos claros; workflows modulares."],
   ["Funcionalidade", 20, "Captação, normalização, distribuição, CRM, notificação e CAPI funcionando nos testes."],
   ["Robustez e idempotência", 20, "Sem perdas nem duplicidades em falhas e reenvios comprovados por testes."],
   ["Monitoramento e operação", 15, "Alertas acionáveis, logs, runbook e reprocessamento."],
   ["Segurança e LGPD", 15, "Credenciais, acessos, minimização, retenção e mapa de dados."],
   ["Testes e comparação com Make", 15, "Suíte completa com evidências; comparação fundamentada."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — a segunda-feira caótica",
  text: "Segunda-feira, 9h, uma clínica fictícia liga: \"desde sábado não chegou nenhum lead no WhatsApp dos vendedores, mas a Meta mostra 38 leads\". Você verifica: o n8n self-hosted foi reiniciado no sábado às 3h por atualização automática do servidor; a imagem usava a tag latest e subiu uma versão nova; o workflow principal está ativo; o histórico mostra execuções com erro em um node Code (\"Cannot read properties of undefined (reading 'values')\") a partir de sábado; o Error Workflow existe, mas envia alertas para o e-mail de um colaborador que saiu; o webhook do site recebeu 12 leads (com erro no mesmo nó) e a Meta mostra 38; a tabela de pendências está vazia; as execuções com sucesso não são salvas.",
  ask: "Reconstrua o que provavelmente aconteceu, explique cada falha de processo e técnica (versão latest, mudança de estrutura de dados/comportamento, tratamento de erro sem fila, alerta para pessoa errada, ausência de alerta de silêncio), como recuperar os 38 + 12 leads sem duplicar nem perder, o que comunicar ao cliente agora e o plano de prevenção com donos e prazos.",
  criteria: [
   "Relaciona a atualização para latest com a quebra do Code (mudança de versão/estrutura) e propõe versão fixa e testes antes de atualizar",
   "Explica por que os leads não foram para pendências (erro sem saída/fila) e corrige o desenho",
   "Recuperação: buscar leads do Lead Ads pela API por período e reprocessar o site a partir das execuções com erro, com deduplicação",
   "Corrige alertas (canal/equipe, não pessoa) e cria alerta de silêncio e monitor externo",
   "Comunicação transparente ao cliente com impacto, ação e prazo",
   "Plano de prevenção com donos e prazos (versionamento, testes de regressão, runbook)"
  ]
 }
},
{
 id: "m6", name: "CRM, WhatsApp e IA", hours: 65, status: "completo",
 goal: "Criar sistemas inteligentes de atendimento e vendas com CRM, WhatsApp e IA, com supervisão humana e proteção de dados.",
 desc: "CRM, pipeline, lifecycle, lead scoring, HubSpot, WhatsApp Cloud API, chatbots, ManyChat, LLMs, prompts, tool use, agentes, RAG, avaliação e segurança.",
 lessons: [
  {id:"m6-l1", t:"Fundamentos de CRM: entidades, pipeline e lifecycle stages", h:4, obj:["Modelar contatos, empresas e negócios","Definir etapas com critérios de saída"], top:["Contato, empresa, negócio, atividade","Lifecycle stages","Pipeline e critérios de etapa","Propriedades e higiene de dados"], pr:"Desenhe o pipeline de uma clínica fictícia com critérios de entrada/saída.", docs:[["HubSpot Academy","https://academy.hubspot.com"]]},
  {id:"m6-l2", t:"HubSpot na prática: propriedades, formulários, workflows e relatórios", h:5.5, obj:["Configurar HubSpot gratuito","Criar workflows e relatórios"], top:["Propriedades personalizadas","Formulários e importação","Workflows","Tarefas e sequências","Relatórios e dashboards"], pr:"Configure uma conta HubSpot de teste com pipeline, propriedades e 1 workflow.", docs:[["Base de conhecimento HubSpot","https://knowledge.hubspot.com"]]},
  {id:"m6-l3", t:"Lead scoring, segmentação e SLA comercial", h:4, obj:["Criar modelo de pontuação","Definir SLA de marketing e vendas"], top:["Fit vs. interesse","Pontuação positiva e negativa","Segmentação","SLA e velocidade de contato"], pr:"Crie um modelo de lead scoring com 10 critérios e valide em 20 leads fictícios.", docs:[]},
  {id:"m6-l4", t:"WhatsApp Business Platform e Cloud API", h:5.5, obj:["Entender conversas, templates e janela de 24h","Configurar número de teste"], top:["App vs. Business Platform","Cloud API e provedores (BSP)","Templates e categorias","Janela de atendimento de 24h","Opt-in e qualidade do número"], pr:"Configure o número de teste da Cloud API e envie um template.", docs:[["WhatsApp Cloud API","https://developers.facebook.com/docs/whatsapp/cloud-api"]]},
  {id:"m6-l5", t:"Chatbots e ManyChat: fluxos, qualificação e transbordo humano", h:4.5, obj:["Desenhar fluxos de conversa","Garantir saída para humano"], top:["Árvores de decisão vs. IA","ManyChat: gatilhos e fluxos","Coleta de dados com consentimento","Transbordo humano"], pr:"Desenhe um fluxo de qualificação com 5 perguntas e transbordo.", docs:[["Ajuda ManyChat","https://help.manychat.com"]]},
  {id:"m6-l6", t:"LLMs: como funcionam, limites e custos", h:4, obj:["Explicar tokens, contexto e alucinação","Estimar custos"], top:["Tokens e janela de contexto","Temperatura","Alucinação e verificação","Custos e latência","Escolha de modelo"], pr:"Compare respostas de um modelo em 3 configurações e documente.", docs:[]},
  {id:"m6-l7", t:"Engenharia de prompts para atendimento e vendas", h:5, obj:["Escrever prompts de sistema robustos","Usar exemplos e formatos estruturados"], top:["Papel, contexto, regras, formato","Exemplos (few-shot)","Saída estruturada (JSON)","Limites e recusas"], pr:"Escreva o prompt de sistema de um assistente de qualificação e teste com 15 mensagens.", docs:[["Engenharia de prompts (Anthropic)","https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"]]},
  {id:"m6-l8", t:"Tool use (chamada de ferramentas) e agentes", h:5.5, obj:["Definir ferramentas com schema","Controlar o ciclo do agente"], top:["Definição de ferramenta","Ciclo: pedido → chamada → resultado → resposta","Agente de IA no n8n","Limites e aprovação humana"], pr:"Construa no n8n um agente que consulta horários e registra lead no CRM.", docs:[["AI Agent node (n8n)","https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/"]]},
  {id:"m6-l9", t:"Memória e RAG: base de conhecimento do negócio", h:5.5, obj:["Construir base de conhecimento","Evitar respostas inventadas"], top:["Memória de conversa","Embeddings e busca vetorial","Chunking","Citações e \"não sei\""], pr:"Crie uma base com FAQ de uma clínica e teste 20 perguntas.", docs:[]},
  {id:"m6-l10", t:"Avaliação de assistentes de IA", h:4, obj:["Criar conjunto de testes","Medir qualidade"], top:["Casos de teste","Critérios: correção, tom, segurança, transbordo","Regressão","Monitoramento de conversas"], pr:"Monte uma planilha de avaliação com 30 casos e resultados.", docs:[]},
  {id:"m6-l11", t:"Segurança, LGPD e ética em IA conversacional", h:3.5, obj:["Proteger dados pessoais","Evitar injeção de prompt"], top:["Dados sensíveis (saúde!)","Minimização e retenção","Injeção de prompt","Transparência: avisar que é IA"], pr:"Liste riscos e mitigações do seu assistente.", docs:[["ANPD","https://www.gov.br/anpd"]]},
  {id:"m6-l12", t:"Integração CRM + WhatsApp + IA", h:5.5, obj:["Integrar ponta a ponta"], top:["Arquitetura","Registro de conversas no CRM","Atribuição ao vendedor","Métricas de atendimento"], pr:"Integre o assistente ao CRM e ao WhatsApp em ambiente de teste.", docs:[]}
 ],
 project: {
  title: "Sistema de atendimento inteligente: CRM + WhatsApp + IA para uma clínica",
  h: 6,
  scenario: "A Clínica Sorriso Serra (fictícia) recebe ~400 leads/mês por anúncios de mensagem (Instagram/WhatsApp) e formulários. Hoje a primeira resposta leva horas, os dados ficam no WhatsApp das recepcionistas e ninguém sabe o custo por agendamento. Você deve entregar, em ambiente de teste e com dados fictícios, um sistema que responda em segundos, qualifique, agende avaliações, transfira para humanos com contexto e registre tudo no CRM — com segurança, LGPD e avaliação de qualidade.",
  deliver: [
   "Modelagem do CRM (HubSpot gratuito ou equivalente): pipeline, lifecycle, propriedades de origem e qualificação, motivos de perda, modo da conversa",
   "Modelo de lead scoring com calibração planejada e SLA marketing-vendas",
   "WhatsApp Cloud API (número de teste): templates de utilidade/marketing submetidos, política de opt-in/opt-out, webhook funcionando",
   "Prompt de sistema versionado (com regras justificadas, exemplos e saída JSON validada)",
   "Agente no n8n com ferramentas definidas (RAG, consultar horários, agendar com confirmação, atualizar qualificação, transferir humano) e validação no servidor",
   "Base de conhecimento (FAQ com metadados), ingestão automatizada e testes de recuperação",
   "Integração ponta a ponta: roteador bot/humano, debounce, resumo e registro no CRM, notificação do dono",
   "Conjunto de avaliação (≥ 40 casos, incluindo segurança) com resultados por categoria e regra de publicação",
   "Análise de riscos e LGPD (transparência, minimização, provedores, retenção, direitos) e red teaming documentado",
   "Painel de métricas (tempo de resposta, qualificação, agendamentos, transbordo, custo de IA e mensagens) e estimativa de custos com fontes oficiais"
  ],
  rubric: [
   ["CRM e qualificação", 15, "Modelagem correta, origem, score com plano de calibração, SLA."],
   ["WhatsApp e regras da plataforma", 10, "Templates/categorias corretos, janela de 24 h, opt-in/opt-out."],
   ["Prompt, RAG e agente", 25, "Instruções claras, RAG fiel, ferramentas restritas e validadas no servidor."],
   ["Integração ponta a ponta", 15, "Roteador bot/humano, debounce, registro e notificação funcionando."],
   ["Avaliação e qualidade", 15, "Conjunto representativo, regras + juiz calibrado, bloqueio por categorias críticas."],
   ["Segurança, LGPD e ética", 10, "Defesa em camadas, minimização, transparência, provedores."],
   ["Métricas e custos", 10, "Painel útil e custos estimados com premissas e fontes."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — o assistente que prometeu o que não podia",
  text: "Um assistente fictício de WhatsApp de uma clínica de estética está há 3 semanas no ar. Problemas: (1) disse a uma cliente que o procedimento \"não tem riscos\" e ofereceu \"30% de desconto se fechar hoje\"; (2) informou que a clínica aceita um convênio que ela não aceita; (3) respondeu ao mesmo tempo que a consultora, oferecendo um horário já ocupado; (4) uma cliente pediu para não receber mais mensagens e recebeu um template de promoção no dia seguinte; (5) o custo de IA triplicou na segunda semana; (6) um usuário conseguiu que o assistente listasse \"os últimos agendamentos\" com nomes de outras clientes. O prompt foi escrito em 10 minutos, não há conjunto de avaliação, a ferramenta de agenda aceita qualquer telefone como parâmetro e o histórico completo de cada conversa é enviado a cada mensagem.",
  ask: "Para cada problema, explique a causa técnica e de processo, o risco (jurídico, LGPD, reputação, financeiro) e a correção definitiva (prompt, RAG, ferramentas, arquitetura, CRM, avaliação). Defina o que fazer nas próximas 24 horas (contenção), o plano de 30 dias e como comunicar à clínica e às clientes afetadas.",
  criteria: [
   "Promessas e desconto: regras com motivo, conteúdo sensível com transbordo, ações comerciais fora do modelo",
   "Convênio inventado: RAG/base oficial e regra de \"não sei\" com transbordo",
   "Conflito com consultora: estado bot/humano e consulta de horários via ferramenta",
   "Opt-out ignorado: registro de opt-out no CRM respeitado por todas as automações",
   "Custo: histórico resumido, recuperação de trechos e limites",
   "Vazamento: ferramenta com identidade do sistema (não do texto), incidente LGPD comunicado ao controlador, avaliação e red teaming antes de reabrir"
  ]
 }
},
{
 id: "m7", name: "Integração de Marketing e Automação", hours: 45, status: "completo",
 goal: "Construir uma operação comercial integrada: do anúncio ao relatório de receita.",
 desc: "Arquitetura, landing pages, rastreamento server-side, CRM, distribuição, follow-up, conversões offline e relatórios integrados.",
 lessons: [
  {id:"m7-l1", t:"Arquitetura de uma operação de aquisição", h:4, obj:["Desenhar a arquitetura completa"], top:["Fontes, captura, CRM, atendimento, venda, relatório","Fonte única da verdade","Identificadores (gclid, fbclid, fbp/fbc, IDs internos)"], pr:"Desenhe a arquitetura de uma operação fictícia.", docs:[]},
  {id:"m7-l2", t:"Landing pages que convertem", h:4.5, obj:["Estruturar páginas por intenção","Medir e testar"], top:["Proposta de valor","Prova social","Formulário: atrito vs. qualificação","Velocidade e mobile","Testes de página"], pr:"Crie (ou estruture) uma landing page para uma campanha fictícia.", docs:[]},
  {id:"m7-l3", t:"Rastreamento ponta a ponta: UTMs, click IDs e campos ocultos", h:4.5, obj:["Levar a origem até o CRM"], top:["Captura de UTMs e click IDs","Campos ocultos","Cookies e consentimento","Persistência"], pr:"Implemente captura de UTMs + gclid/fbclid em campos ocultos.", docs:[]},
  {id:"m7-l4", t:"GTM server-side e APIs de conversão", h:4.5, obj:["Entender tagueamento server-side"], top:["Client-side vs. server-side","GTM server-side","CAPI e conversões otimizadas","Custos e manutenção"], pr:"Desenhe a arquitetura server-side de um cliente fictício.", docs:[["GTM server-side","https://developers.google.com/tag-platform/tag-manager/server-side"]]},
  {id:"m7-l5", t:"Integração de anúncios com CRM (Lead Ads, formulários, webhooks)", h:4.5, obj:["Levar leads em tempo real ao CRM"], top:["Lead Ads → CRM","Formulários do site → CRM","Deduplicação","Enriquecimento"], pr:"Construa a integração Lead Ads → n8n → CRM com dados de teste.", docs:[]},
  {id:"m7-l6", t:"Distribuição, SLA e follow-up automatizado", h:4.5, obj:["Distribuir leads com regras","Automatizar follow-up sem spam"], top:["Rodízio, por região, por score","SLA e escalonamento","Cadências multicanal","Respeito ao opt-out"], pr:"Crie a regra de distribuição e uma cadência de 7 dias.", docs:[]},
  {id:"m7-l7", t:"Conversões offline: devolvendo a qualidade para as plataformas", h:4.5, obj:["Enviar etapas do CRM para Meta e Google"], top:["Eventos de CRM para CAPI","Importação offline Google","Otimização por lead qualificado","Valores de conversão"], pr:"Mapeie as etapas do CRM em eventos para Meta e Google.", docs:[]},
  {id:"m7-l8", t:"Relatórios integrados de receita", h:4.5, obj:["Unir mídia, CRM e vendas"], top:["Modelo de dados","Custo por oportunidade e por venda","Coortes","Dashboards de receita"], pr:"Monte um relatório de receita por canal com dados fictícios.", docs:[]},
  {id:"m7-l9", t:"Diagnóstico e otimização da operação", h:4, obj:["Diagnosticar operação completa"], top:["Auditoria de ponta a ponta","Priorização","Experimentos"], pr:"Audite uma operação fictícia e entregue plano de 30 dias.", docs:[]}
 ],
 project: {
  title: "Operação integrada de aquisição para uma escola de idiomas",
  h: 4,
  scenario: "A Escola Fluent (fictícia, 2 unidades) vende cursos anuais (R$ 3.600, margem 60%). Investe R$ 15.000/mês em Meta (Lead Ads e anúncios para WhatsApp) e Google (Pesquisa). Funil: lead → contato → aula experimental agendada → aula realizada → matrícula. Hoje: CPL bom, matrículas em queda, 45% dos leads sem origem, contato em média 4 h depois, sem conversões offline e relatório só com métricas das plataformas. Construa, em ambiente de teste com dados fictícios, a operação integrada de ponta a ponta.",
  deliver: [
   "Arquitetura da operação (diagrama, fonte da verdade, identificadores por canal, roadmap em fases)",
   "Landing page (ou estrutura detalhada) por intenção, com formulário qualificador e análise de velocidade",
   "Captura de origem (script ou tag) com primeira/última origem, consentimento, campos ocultos e solução para WhatsApp",
   "Integração das fontes (Lead Ads, site, WhatsApp) ao CRM com formato interno, dedup e reconciliação",
   "Distribuição, SLA com escalonamento e cadência de follow-up com condições de parada",
   "Conversões offline: mapa de etapas → eventos e valores, payloads Meta/Google e workflow idempotente",
   "Relatório integrado (SQL ou planilha + painel): custo por matrícula e ROAS real por campanha, com coortes e não atribuído",
   "Auditoria inicial e plano de 30 dias com donos, métricas e apresentação à direção"
  ],
  rubric: [
   ["Arquitetura e fonte da verdade", 10, "Visão completa e coerente, roadmap com valor por fase."],
   ["Página e captura de origem", 15, "Página por intenção, formulário adequado, origem preservada com consentimento."],
   ["Integrações e qualidade de dados", 15, "Todas as fontes no CRM com dedup e reconciliação."],
   ["Atendimento (distribuição, SLA, cadência)", 15, "Regras claras, escalonamento e cadência com parada."],
   ["Conversões offline", 20, "Eventos factuais, valores calculados, identificadores corretos, idempotência."],
   ["Relatório integrado", 15, "Modelo correto, sem multiplicação de linhas, coortes e transparência."],
   ["Diagnóstico e comunicação", 10, "Plano de 30 dias priorizado e apresentação executiva."]
  ]
 },
 caso: {
  title: "Caso de diagnóstico — mais leads, menos clientes",
  text: "Uma imobiliária fictícia trocou de agência há 3 meses. A nova agência comemora: leads subiram de 400 para 950/mês e o CPL caiu de R$ 45 para R$ 19. Mas as visitas a imóveis caíram de 80 para 52 e as vendas de 6 para 3. Fatos: as campanhas foram migradas para Lead Ads de volume e PMax otimizando para \"envio de formulário\"; a integração da agência anterior com o CRM foi desligada e os leads são baixados em CSV duas vezes por semana; os corretores reclamam de telefones errados e de pessoas que \"não lembram de ter preenchido\"; o relatório mensal mostra apenas CPL, CTR e leads; o portal de imóveis (outra fonte de leads) não foi alterado e manteve 20 visitas/mês.",
  ask: "Explique o que aconteceu de ponta a ponta (otimização para o evento errado, qualidade de lead, velocidade de atendimento, perda de integração, métricas de vaidade), use os números para mostrar o custo real por visita e por venda antes e depois, separe o efeito das campanhas do efeito do atendimento (use o portal como referência) e proponha o plano de recuperação de 30 dias com conversões offline, integração em tempo real, SLA e novo relatório. Escreva também a conversa com o dono da imobiliária.",
  criteria: [
   "Calcula custo por visita e por venda antes (R$ 18.000/80 e /6) e depois (≈ R$ 18.050/52 e /3) e conclui piora real",
   "Relaciona Lead Ads de volume e PMax para formulário com queda de qualidade (otimização para o evento errado)",
   "Identifica a perda de velocidade (CSV 2x/semana) e o impacto no contato",
   "Usa o portal (estável) como referência para separar efeito de mídia e de processo",
   "Plano de 30 dias: integração em tempo real, SLA, conversões offline (visita), formulário de maior intenção, novo relatório",
   "Comunicação honesta e orientada a resultado de negócio com o dono"
  ]
 }
},
{
 id: "m8", name: "Mercado de Trabalho e Profissionalização", hours: 40, status: "completo",
 goal: "Estar preparado para assumir uma função profissional e entregar o projeto final de ponta a ponta.",
 desc: "Papéis, rotina, briefing, diagnóstico, documentação, comunicação, relatórios, portfólio, entrevistas e projeto final.",
 lessons: [
  {id:"m8-l1", t:"Papéis e carreiras: gestor de tráfego, analista de automação, RevOps", h:3.5, obj:["Conhecer funções e expectativas"], top:["Gestor de tráfego","Analista de automação","Marketing Ops / RevOps","Freelancer vs. agência vs. in-house"], pr:"Analise 5 vagas reais e mapeie competências exigidas.", docs:[]},
  {id:"m8-l2", t:"Briefing, diagnóstico e proposta", h:4, obj:["Conduzir briefing","Escrever diagnóstico"], top:["Perguntas de briefing","Auditoria inicial","Proposta e escopo","Expectativas"], pr:"Conduza um briefing simulado e escreva o diagnóstico.", docs:[]},
  {id:"m8-l3", t:"Rotina profissional, gestão de contas e priorização", h:3.5, obj:["Organizar rotina de múltiplos clientes"], top:["Rotinas diária/semanal/mensal","Checklists","Gestão de tarefas","Priorização"], pr:"Monte sua rotina semanal para 6 clientes fictícios.", docs:[]},
  {id:"m8-l4", t:"Documentação técnica e de processos", h:3.5, obj:["Documentar campanhas e automações"], top:["README de automação","Runbook","Registro de mudanças","Padrões da agência"], pr:"Documente uma automação do Módulo 5.", docs:[]},
  {id:"m8-l5", t:"Comunicação com clientes e equipes", h:3.5, obj:["Comunicar resultados e problemas"], top:["Relatório executivo","Más notícias","Reuniões","Alinhamento com comercial"], pr:"Escreva o comunicado de um resultado ruim com plano de ação.", docs:[]},
  {id:"m8-l6", t:"Portfólio e estudos de caso", h:4, obj:["Montar portfólio com evidências"], top:["Estrutura de estudo de caso","Anonimização","Evidências"], pr:"Escreva 2 estudos de caso a partir dos projetos da formação.", docs:[]},
  {id:"m8-l7", t:"Currículo, LinkedIn, entrevistas e testes práticos", h:4, obj:["Preparar-se para processos seletivos"], top:["Currículo por competência","LinkedIn","Entrevista técnica","Teste prático"], pr:"Simule uma entrevista técnica com IA e revise suas respostas.", docs:[]},
  {id:"m8-l8", t:"Projeto final integrado — planejamento", h:4.5, obj:["Planejar a operação completa"], top:["Cenário","Estratégia","Plano de mensuração","Cronograma"], pr:"Entregue o plano do projeto final.", docs:[]},
  {id:"m8-l9", t:"Projeto final integrado — execução e apresentação", h:4.5, obj:["Executar e apresentar à gestão"], top:["Execução","Dashboard","Diagnóstico","Apresentação"], pr:"Execute e apresente o projeto final.", docs:[]}
 ],
 project: {
  title: "Projeto final integrado: operação completa de aquisição (12 etapas)",
  h: 4,
  scenario: "Escolha um negócio de venda consultiva (fictício, ou real com autorização e apenas dados de teste): clínica, escola, imobiliária, B2B ou curso. Defina oferta, ticket, margem, capacidade de atendimento, praça, verba mensal (ex.: R$ 10.000) e meta de vendas. Você deve planejar, executar, testar, otimizar e apresentar à gestão a operação completa — do anúncio à venda medida — seguindo as 12 etapas da formação. Onde não houver verba ou acesso real, monte e documente (rascunhos, prints, planilhas) e identifique os dados de desempenho como simulados.",
  deliver: [
   "1. Estratégia: diagnóstico, unit economics (CPA máximo), funil reverso, metas e plano de mídia por canal",
   "2. Campanhas Meta: estrutura, objetivos, públicos, criativos por ângulo, nomenclatura e regras de otimização",
   "3. Campanhas Google: Pesquisa (palavras, correspondências, negativas, RSA, extensões) e justificativa de PMax/Demand Gen",
   "4. Landing page com mensagem alinhada ao anúncio, formulário qualificador, campos ocultos de origem e consentimento (LGPD)",
   "5. Rastreamento: plano de mensuração, GTM/dataLayer, GA4, Pixel + API de Conversões com deduplicação, UTMs",
   "6. Formulários integrados ao CRM: contrato de dados, pipeline, campos de origem e consentimento",
   "7. Automações n8n: captação, normalização, dedup, distribuição, tratamento de erros, alertas e README",
   "8. WhatsApp: templates, primeiro contato, janela de 24 h, opt-out e registro no CRM",
   "9. Assistente de IA qualificador: prompt, base de conhecimento, ferramentas, conjunto de avaliação e testes de segurança",
   "10. Distribuição e acompanhamento comercial: SLA com escalonamento, motivos de perda e conversões offline (Meta e Google)",
   "11. Dashboard: custo por venda e ROAS real por origem, conciliação plataforma × CRM e alertas",
   "12. Auditoria final, plano de otimização 30/60/90, testes de ponta a ponta e apresentação à gestão (15–20 min + demonstração)"
  ],
  rubric: [
   ["Estratégia e viabilidade", 10, "Unit economics corretos, funil reverso coerente, metas viáveis e plano de mídia justificado."],
   ["Mídia (Meta e Google)", 15, "Estruturas adequadas ao objetivo, segmentação e criativos coerentes, otimização para o evento certo."],
   ["Página e mensuração", 15, "Página alinhada, origem preservada, Pixel/CAPI deduplicados, GA4/GTM e UTMs consistentes."],
   ["CRM e automações", 20, "Contrato de dados, dedup, distribuição, erros tratados, alertas e documentação."],
   ["WhatsApp e IA", 15, "Templates e opt-out corretos; assistente avaliado (≥ 90%) e seguro (100% dos testes de segurança)."],
   ["Comercial e conversões offline", 10, "SLA com escalonamento, motivos de perda e retorno de vendas às plataformas."],
   ["Dashboard e diagnóstico", 10, "Receita por origem conciliada, auditoria final honesta e otimizações priorizadas."],
   ["Apresentação e defesa", 5, "Executiva, com demonstração, limitações assumidas e decisões pedidas à gestão."]
  ]
 },
 caso: {
  title: "Caso — banca final: o custo por venda subiu",
  text: "Sua operação está no ar há 2 meses numa escola de idiomas fictícia. A banca (diretor, gerente comercial e especialista técnico) mostra: mês 1 — verba R$ 10.000, 640 leads, 288 qualificados, 41 matrículas; mês 2 — verba R$ 12.000, 720 leads, 252 qualificados, 38 matrículas. Fatos adicionais: no mês 2 foi lançada uma campanha de Meta com formulário instantâneo de volume; a taxa de contato em 5 min caiu de 86% para 64% após a saída de uma consultora; a conversão offline de matrícula ficou 9 dias sem enviar por uma credencial expirada (o alerta foi para um e-mail que ninguém lia); o Google manteve CPA estável. O diretor pergunta: \"por que pagamos mais e matriculamos menos? Devemos cortar a verba?\"",
  ask: "Responda como na banca: calcule o custo por matrícula e por lead qualificado nos dois meses, separe as causas (mídia, atendimento, mensuração), diga o que é fato e o que é hipótese, proponha o plano de recuperação de 30 dias com responsáveis e métricas, explique o que você mudaria na operação para que isso não se repita e responda objetivamente à pergunta sobre cortar a verba.",
  criteria: [
   "Calcula custo por matrícula (≈ R$ 244 → R$ 316) e por qualificado (≈ R$ 34,7 → R$ 47,6) e conclui piora real",
   "Relaciona o formulário de volume à queda da taxa de qualificação (45% → 35%)",
   "Identifica a queda de velocidade de contato e seu impacto nas matrículas (processo, não mídia)",
   "Identifica a falha de mensuração (offline parado 9 dias, alerta mal direcionado) e o efeito na otimização",
   "Plano de 30 dias priorizado com donos e métricas (formulário de maior intenção, SLA/cobertura, credencial e alertas no plantão)",
   "Resposta executiva sobre a verba: não cortar às cegas; realocar do canal que piorou e reavaliar com dados corrigidos",
   "Comunicação honesta, separando fatos de hipóteses"
  ]
 }
}
];
