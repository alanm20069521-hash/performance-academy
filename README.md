# Performance Academy — v2 (reconstrução)

Abra `index.html` no navegador (Chrome/Edge/Firefox). Não precisa de servidor nem de internet, exceto para vídeos e links externos.

## O que mudou em relação à versão anterior

| Antes (v1) | Agora (v2) |
|---|---|
| 49 aulas com texto gerado por modelo genérico (o mesmo parágrafo trocando palavras) | 86 aulas no novo currículo; **todas as 86 aulas dos 8 módulos foram escritas por completo** |
| Aula = texto curto + 1 pergunta | Aula em **10 partes**: objetivos, fundamentos, funcionamento, demonstração, exemplos, prática guiada, prática independente, laboratório de IA, aplicação na agência e avaliação, além de erros comuns, glossário e materiais oficiais |
| "Marcar como concluída" | A aula só conclui com: checklist da prática guiada, prática independente escrita (mín. 400–700 caracteres), registro do laboratório de IA e avaliação ≥ 70% |
| Projeto = caixa de "declaro que fiz" | Entregáveis + rubrica com **evidência obrigatória por critério** + defesa escrita + pacote pronto para avaliação por IA ou mentor |
| Prova fixa de 8 questões | Prova de 20 questões **sorteadas** de um banco de ~90, com alternativas embaralhadas (Módulo 1) |
| Não existia | **Nível 3 — caso de diagnóstico** em cada módulo (resolução de problemas) |
| Não existia | 12 calculadoras: métricas de mídia, fase de aprendizado, unit economics (CPL máximo), nomenclatura, amostra para teste A/B, hash SHA-256, CPA/CPC máximo (Google), parcela de impressões, construtor de UTM, ROAS/LTV/CAC, diagnóstico de funil e teste de significância |
| Não existia | Demonstrações interativas passo a passo (telas simuladas) em todas as aulas do Módulo 1 |
| Não existia | Glossário com busca, plano de estudos com previsão de término, backup/restauração do progresso em JSON |
| 240h | 375h, distribuídas conforme a tabela do plano |

## Regras de aprovação de um módulo

1. Todas as aulas concluídas (requisitos de cada aula).
2. Projeto: todos os entregáveis, evidência em todos os critérios da rubrica, defesa ≥ 400 caracteres e pontuação ≥ 70.
3. Caso de Nível 3: resposta ≥ 600 caracteres e pelo menos 70% dos critérios atendidos.
4. Prova final ≥ 70%.

O próximo módulo só abre depois disso. As ementas de todos os módulos podem ser consultadas a qualquer momento.

## Auditoria do currículo (etapa 1 do plano)

- **Lacunas corrigidas no Módulo 1**: governança e propriedade de ativos, leilão e diagnósticos de relevância, públicos Advantage+, fase de aprendizado com cálculo de orçamento, matriz de ângulos criativos, API de Conversões com deduplicação e EMQ, Lead Ads com integração ao CRM e leads de conversão, testes com hipótese e amostra, atribuição e árvore de diagnóstico, custo marginal na escala, políticas e categorias especiais.
- **Conteúdos novos distribuídos nos módulos 2 a 8** (conforme a seção 5 do plano): GA4/GTM avançado, consentimento, conversões offline, unit economics, incrementalidade, OAuth 2.0, paginação e limites de requisição (rate limits), idempotência, SQL, Git, Docker/deploy do n8n, filas e reprocessamento, lead scoring, lifecycle, WhatsApp Cloud API, tool use, RAG, avaliação de IA, GTM server-side, portfólio e entrevistas.
- **LGPD e segurança** aparecem nas aulas em que são relevantes: acessos, listas de clientes, Pixel, CAPI, formulários, automações e IA.

## Estado atual

- **Módulo 1 — Meta Ads:** conteúdo aprofundado completo (13 aulas, projeto, caso e prova).
- **Módulo 2 — Google Ads:** conteúdo aprofundado completo (11 aulas: leilão e Índice de Qualidade, palavras-chave, correspondências e negativas, RSA e recursos, lances, Performance Max, YouTube/Demand Gen, conversões e importação offline, GA4 + GTM, otimização e experimentos, local/políticas/segurança), projeto, caso e prova.
- **Módulo 3 — Métricas e Performance:** conteúdo aprofundado completo (9 aulas: métricas de mídia e decomposição do CPA, métricas de negócio e LTV, unit economics e metas, funil e gargalos, atribuição e incrementalidade, UTMs e qualidade de dados, planilhas, dashboards no Looker Studio e método de diagnóstico), projeto, caso e prova.
- **Módulo 4 — Fundamentos Técnicos:** conteúdo aprofundado completo (10 aulas: lógica, JavaScript, funções/arrays/objetos, JSON, HTTP, APIs REST, autenticação/OAuth, webhooks, SQL e Git/segurança/LGPD), com laboratórios práticos dentro da plataforma: console de JavaScript, validador de JSON, cliente HTTP real e banco SQL (SQLite) rodando no navegador.
- **Módulo 5 — n8n e Make:** conteúdo aprofundado completo (13 aulas: arquitetura, itens e execuções, gatilhos, HTTP Request, expressões e Code, lógica e lotes, sub-workflows e versionamento, erros/filas/idempotência, Make, Docker e deploy, monitoramento, segurança/LGPD e projeto guiado), com simuladores do ambiente do n8n em JavaScript.
- **Módulo 6 — CRM, WhatsApp e IA:** conteúdo aprofundado completo (12 aulas: CRM e pipeline, HubSpot, lead scoring e SLA, WhatsApp Cloud API, chatbots e transbordo, LLMs, engenharia de prompts, agentes e ferramentas, RAG, avaliação, segurança/LGPD/ética e integração ponta a ponta), com simuladores de previsão, score, janela de 24 h, bot, custo de tokens, validação de saída, ciclo de agente, RAG, avaliação, defesas e roteador bot/humano.
- **Módulo 7 — Integração de Marketing e Automação:** conteúdo aprofundado completo (9 aulas: arquitetura da operação, landing pages, captura de origem, GTM server-side, integração de leads de plataformas, distribuição/SLA/cadência, conversões offline, relatório integrado em SQL e auditoria de ponta a ponta).
- **Módulo 8 — Mercado de Trabalho e Projeto Final:** conteúdo aprofundado completo (9 aulas: funções e carreira, briefing/diagnóstico/proposta e precificação, rotina e capacidade, documentação técnica, comunicação com clientes e equipes, portfólio e estudos de caso, currículo/LinkedIn/entrevistas/testes práticos, planejamento e execução/apresentação do projeto final), projeto final integrado com as 12 etapas e rubrica de 8 critérios, caso da banca final e prova.

## Estrutura de arquivos

```
index.html              página principal
assets/app.css          estilos
assets/app.js           plataforma (navegação, regras, provas, calculadoras)
content/curriculo.js    currículo dos 8 módulos, projetos e casos
content/m1-parte1..4.js aulas completas do Módulo 1
content/m2-parte1..3.js aulas completas do Módulo 2
content/m3-parte1..2.js aulas completas do Módulo 3
content/m4-parte1..3.js aulas completas do Módulo 4
content/m5-parte1..3.js aulas completas do Módulo 5
content/m6-parte1..3.js aulas completas do Módulo 6
content/m7-parte1..2.js aulas completas do Módulo 7
content/m8-parte1..2.js aulas completas do Módulo 8 (inclui o projeto final)
assets/vendor/sql-asm.js sql.js (SQLite em JavaScript, licença MIT) usado no laboratório de SQL
assets/vendor/supabase.js supabase-js 2.121.0 (licença MIT) para login e sincronização
assets/config.js        URL e chave pública do Supabase (vazio = uso só no navegador)
assets/cloud.js         login, cadastro, recuperação de senha e sincronização do progresso
supabase/schema.sql     tabela de progresso e regras de segurança (RLS)
_headers                cabeçalhos de segurança para o Cloudflare Pages
content/legado.js       questões de prova da v1 (não usadas mais: todos os módulos têm prova própria)
```

Para aprofundar um módulo, crie `content/mX-parteN.js` no mesmo formato de `PA.lessons["m1-l1"]` e inclua o script no `index.html`. Depois marque `status: "completo"` no `curriculo.js`.

## Login e site online

**Site:** Cloudflare Pages ligado ao repositório GitHub. Cada envio (push) para a branch `main` publica sozinho.

**Login (Supabase), uma vez só:**
1. Crie um projeto grátis em supabase.com (região South America – São Paulo).
2. SQL Editor → New query → cole `supabase/schema.sql` → Run.
3. Authentication → URL Configuration: em *Site URL* e *Redirect URLs* coloque o endereço do site (ex.: `https://performance-academy.pages.dev`).
4. Project Settings → API: copie a *Project URL* e a chave *anon/publishable* para `assets/config.js`. Nunca use a chave *service_role/secret*.
5. Envie a alteração; o site passa a pedir login.

Como funciona: o progresso continua salvo no navegador e é enviado à nuvem 1,5 s após cada mudança (e ao fechar a aba). Ao entrar em outro aparelho, a versão mais recente é carregada; ao voltar para a aba, mudanças feitas em outro aparelho são puxadas. No primeiro login, o progresso feito sem conta vai para a conta. Sem internet, salva localmente e sincroniza quando a conexão volta. *Sair da conta* limpa o progresso do navegador (fica na nuvem). Ainda é possível *usar só neste navegador*, sem conta.

Limite: se dois aparelhos forem usados **ao mesmo tempo**, vale a última gravação.

## Limitações

- Sem login configurado, o progresso fica salvo apenas neste navegador (`localStorage`, chave `pa_state_v2`). Use **Meus dados → Exportar** com frequência.
- O conteúdo das aulas fica em arquivos públicos do site: o login protege o **progresso** de cada aluno, não o material.
- A avaliação de projetos e casos é uma autoavaliação com evidências. Avaliação formal por instrutor e envio de arquivos dependem do backend (Supabase).
- As telas das demonstrações são simulações didáticas. Os nomes de menus da Meta mudam com frequência; em caso de divergência, vale a documentação oficial.
- Certificados internos não equivalem a certificações oficiais da Meta ou do Google.
- O cliente HTTP do Módulo 4 só funciona com APIs que aceitam chamadas do navegador (CORS), como ViaCEP e JSONPlaceholder. Nunca cole tokens reais nele.
- Use apenas dados fictícios ou autorizados nos exercícios. Nunca cole dados pessoais de clientes ou tokens em ferramentas de IA.
