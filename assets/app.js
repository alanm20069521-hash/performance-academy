/* Performance Academy — plataforma de estudos (v2)
   Funciona abrindo index.html direto no navegador (sem servidor).
   Progresso salvo em localStorage (chave pa_state_v2) com exportação/importação em JSON. */
PA.boot = function(){
"use strict";
const C = PA.curriculum;
const KEY = "pa_state_v2";
const PASS = 70;
const $ = id => document.getElementById(id);
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = (n,d=2) => isFinite(n) ? Number(n).toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d}) : "—";
const brl = n => isFinite(n) ? "R$ " + fmt(n) : "—";

/* ---------- Estado ---------- */
let S = load();
function blank(){ return {v:2, lessons:{}, modules:{}, prefs:{hoursPerWeek:10}, created:new Date().toISOString()}; }
function load(){ try{ const s = JSON.parse(localStorage.getItem(KEY)); if(s && s.v===2) return s; }catch(e){} return blank(); }
function save(msg){ S.savedAt=new Date().toISOString(); try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} $("saveStatus").textContent = (PA.account?"Salvo · sincronizando…":"Salvo neste navegador · ") + (PA.account?"":new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})); if(PA.onSave) PA.onSave(S); if(msg) toast(msg); }
function L(id){ return S.lessons[id] || (S.lessons[id] = {guided:{}, quiz:null, indep:"", ia:"", agencia:"", practice:"", seen:{}}); }
function M(id){ return S.modules[id] || (S.modules[id] = {project:{deliver:{}, scores:{}, evidence:{}, defense:""}, exam:null, caso:{text:"", crit:{}}, approved:false}); }
function toast(t){ const d=document.createElement("div"); d.className="toast"; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),2600); }

/* ---------- Regras de conclusão ---------- */
const deep = id => !!PA.lessons[id];
function lessonReqs(mod, les){
  const id = les.id, st = L(id);
  if(!deep(id)){
    return [{k:"practice", ok:(st.practice||"").trim().length>=200, t:"Registrar a prática da aula (mín. 200 caracteres)"}];
  }
  const d = PA.lessons[id];
  const g = (d.guiada && d.guiada.check) || [];
  const reqs = [];
  if(g.length) reqs.push({k:"guiada", ok:g.every((_,i)=>st.guided[i]), t:"Concluir todos os passos da prática guiada"});
  if(d.independente) reqs.push({k:"independente", ok:(st.indep||"").trim().length >= (d.independente.min||400), t:`Entregar a prática independente (mín. ${d.independente.min||400} caracteres)`});
  if(d.ia) reqs.push({k:"ia", ok:(st.ia||"").trim().length >= 150, t:"Registrar a validação do Laboratório de IA (mín. 150 caracteres)"});
  if(d.quiz && d.quiz.length) reqs.push({k:"avaliacao", ok:!!(st.quiz && st.quiz.score>=PASS), t:`Avaliação da aula com nota mínima de ${PASS}%`});
  return reqs;
}
const lessonDone = (mod, les) => lessonReqs(mod, les).every(r=>r.ok);
const modLessonsDone = m => m.lessons.every(l=>lessonDone(m,l));
const modUnlocked = i => i===0 || M(C[i-1].id).approved;
function projectScore(m){ const p=M(m.id).project; return m.project.rubric.reduce((a,r,k)=>a+Math.min(r[1],Number(p.scores[k]||0)),0); }
function projectOk(m){ const p=M(m.id).project; return m.project.deliver.every((_,k)=>p.deliver[k]) && m.project.rubric.every((_,k)=>(p.evidence[k]||"").trim().length>=20) && (p.defense||"").trim().length>=400 && projectScore(m)>=PASS; }
function casoOk(m){ const c=M(m.id).caso; const n=m.caso.criteria.filter((_,k)=>c.crit[k]).length; return (c.text||"").trim().length>=600 && n/m.caso.criteria.length>=0.7; }
function examOk(m){ const e=M(m.id).exam; return !!(e && e.score>=PASS); }
function recomputeApproval(m){ const st=M(m.id); st.approved = modLessonsDone(m) && projectOk(m) && casoOk(m) && examOk(m); if(st.approved && !st.approvedAt) st.approvedAt=new Date().toISOString(); }

/* ---------- Navegação ---------- */
let cur = {page:"dashboard", mi:0, li:0, tab:"objetivos", view:"lesson"};
const PAGES = ["dashboard","courses","study","glossary","achievements","certificates","data"];
const TITLES = {
  dashboard:["Bem-vindo à sua formação.","Tráfego pago + automação de marketing, do fundamento à operação completa."],
  courses:["Minha formação","8 módulos · 375 horas de estudo e prática · domínio demonstrado vale mais que tempo gasto."],
  study:["Sala de estudos","Aprenda, pratique, valide com IA e comprove."],
  glossary:["Glossário","Todos os termos técnicos da formação em um só lugar."],
  achievements:["Conquistas","Cada etapa concluída representa uma habilidade comprovada."],
  certificates:["Certificados","Reconhecimentos internos da Performance Academy."],
  data:["Meus dados","Backup, restauração e plano de estudos."]
};
function show(page){
  cur.page = page;
  PAGES.forEach(p => $(p).classList.toggle("hidden", p!==page));
  document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active", b.dataset.page===page || (page==="study" && b.dataset.page==="courses")));
  $("pageTitle").textContent = TITLES[page][0]; $("pageSub").textContent = TITLES[page][1];
  ({dashboard:renderDashboard, courses:renderCourses, study:renderStudy, glossary:renderGlossary, achievements:renderAchievements, certificates:renderCertificates, data:renderData})[page]();
  window.scrollTo(0,0);
}
document.querySelectorAll(".nav button").forEach(b => b.onclick = () => show(b.dataset.page));

/* ---------- Painel ---------- */
function totals(){
  let all=0, done=0, hDone=0;
  C.forEach(m=>m.lessons.forEach(l=>{ all++; if(lessonDone(m,l)){ done++; hDone+=l.h; } }));
  C.forEach(m=>{ if(M(m.id).approved) hDone += Math.max(0, m.hours - m.lessons.reduce((a,l)=>a+l.h,0)); });
  return {all, done, pct: Math.round(done/all*100), hDone: Math.round(hDone*10)/10, approved: C.filter(m=>M(m.id).approved).length};
}
function nextTarget(){
  for(let i=0;i<C.length;i++){
    const m=C[i]; if(!modUnlocked(i)) break; if(M(m.id).approved) continue;
    const j=m.lessons.findIndex(l=>!lessonDone(m,l));
    if(j>=0) return {mi:i, li:j, view:"lesson", label:`Módulo ${i+1} · Aula ${j+1}: ${m.lessons[j].t}`};
    if(!projectOk(m)) return {mi:i, view:"project", label:`Módulo ${i+1} · Projeto prático: ${m.project.title}`};
    if(!casoOk(m)) return {mi:i, view:"caso", label:`Módulo ${i+1} · Resolução de problemas (Nível 3)`};
    return {mi:i, view:"exam", label:`Módulo ${i+1} · Prova final`};
  }
  return null;
}
function renderDashboard(){
  const t = totals(), n = nextTarget();
  $("dashboard").innerHTML = `
  <div class="grid4">
    <div class="card"><div class="stat">${t.pct}%</div><div class="statlabel">Aulas concluídas (${t.done}/${t.all})</div><div class="progress" style="margin-top:12px"><span style="width:${t.pct}%"></span></div></div>
    <div class="card"><div class="stat">${t.approved}/8</div><div class="statlabel">Módulos aprovados</div></div>
    <div class="card"><div class="stat">${t.hDone}h</div><div class="statlabel">de 375h de estudo e prática (estimativa)</div></div>
    <div class="card"><div class="stat">${weeksLeft()}</div><div class="statlabel">semanas restantes no seu ritmo (${S.prefs.hoursPerWeek}h/semana)</div></div>
  </div>
  <div class="sectionhead"><div><h2>Continue de onde parou</h2><p>A próxima etapa que falta para você avançar.</p></div></div>
  <div class="card"><div class="module"><div class="number">→</div><div style="flex:1"><h3>${n?esc(n.label):"Formação concluída. Parabéns!"}</h3>
   <p>${n?"Para aprovar um módulo: todas as aulas concluídas, projeto entregue com rubrica ≥ 70, caso de Nível 3 resolvido e prova final ≥ 70%.":"Você comprovou domínio nos oito módulos."}</p>
   ${n?`<button id="goNext">Continuar estudos</button>`:""}</div></div></div>
  <div class="sectionhead"><div><h2>Como você será avaliado</h2><p>Não basta acertar múltipla escolha.</p></div></div>
  <div class="grid">
   <div class="card"><span class="tag">Nível 1</span><h3>Conhecimento</h3><p class="muted">Explicar conceitos e o funcionamento interno; saber quando usar cada recurso. <b>Avaliado nas questões das aulas e na prova.</b></p></div>
   <div class="card"><span class="tag">Nível 2</span><h3>Execução</h3><p class="muted">Configurar, criar e construir sozinho. <b>Avaliado nas práticas guiada e independente e no projeto com rubrica.</b></p></div>
   <div class="card"><span class="tag">Nível 3</span><h3>Resolução de problemas</h3><p class="muted">Receber um cenário com problemas, achar causas, propor e justificar soluções. <b>Avaliado no caso de diagnóstico de cada módulo.</b></p></div>
  </div>
  <div class="sectionhead"><div><h2>Sua trilha</h2><p>O próximo módulo é liberado após a aprovação no anterior. Ementas podem ser consultadas a qualquer momento.</p></div></div>
  <div class="grid">${C.map((m,i)=>moduleCard(i)).join("")}</div>`;
  if(n) $("goNext").onclick = () => { cur.mi=n.mi; cur.li=n.li||0; cur.view=n.view; cur.tab="objetivos"; show("study"); };
  bindModuleCards($("dashboard"));
}
function weeksLeft(){
  let left=0; C.forEach(m=>{ if(M(m.id).approved) return; m.lessons.forEach(l=>{ if(!lessonDone(m,l)) left+=l.h; }); left += Math.max(0, m.hours - m.lessons.reduce((a,l)=>a+l.h,0)); });
  return Math.ceil(left / Math.max(1, S.prefs.hoursPerWeek));
}
function moduleCard(i){
  const m=C[i], un=modUnlocked(i), st=M(m.id), done=m.lessons.filter(l=>lessonDone(m,l)).length;
  const badge = st.approved ? `<span class="badge">✓ Aprovado</span>` : !un ? `<span class="tag">🔒 Bloqueado</span>` : "";
  const level = m.status==="completo" ? `<span class="tag ok">Conteúdo aprofundado</span>` : `<span class="tag warn">Ementa estrutural · aprofundamento em produção</span>`;
  return `<div class="card ${un?"":"locked"}"><div class="module"><div class="number">${String(i+1).padStart(2,"0")}</div><div style="flex:1">
   <h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><span class="tag">${m.hours}h</span> <span class="tag">${m.lessons.length} aulas</span> ${level} ${badge}
   <div class="modulefoot"><span class="small">${done}/${m.lessons.length} aulas</span>
    <span><button class="ghost" data-syl="${i}">Ementa</button> <button class="${un?"":"secondary"}" ${un?"":"disabled"} data-open="${i}">${st.approved?"Revisar":un?"Estudar":"Bloqueado"}</button></span></div>
   <div class="progress" style="margin-top:12px"><span style="width:${done/m.lessons.length*100}%"></span></div></div></div></div>`;
}
function bindModuleCards(root){
  root.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{ const i=+b.dataset.open; cur.mi=i; const m=C[i]; const j=m.lessons.findIndex(l=>!lessonDone(m,l)); cur.li=j<0?0:j; cur.view="lesson"; cur.tab="objetivos"; show("study"); });
  root.querySelectorAll("[data-syl]").forEach(b=>b.onclick=()=>{ cur.mi=+b.dataset.syl; cur.view="syllabus"; show("study"); });
}
function renderCourses(){
  $("courses").innerHTML = `
  <div class="card"><h3 style="margin-top:0">Carga horária proposta</h3>
   <table style="width:100%;border-collapse:collapse;font-size:14px">${C.map((m,i)=>`<tr><td style="padding:6px 0;border-bottom:1px solid var(--line)">${i+1}. ${esc(m.name)}</td><td style="text-align:right;border-bottom:1px solid var(--line)">${m.hours}h</td></tr>`).join("")}
   <tr><td style="padding:8px 0"><b>Total</b></td><td style="text-align:right"><b>${C.reduce((a,m)=>a+m.hours,0)}h</b></td></tr></table>
   <p class="small">A carga horária é estimativa de esforço (leitura, demonstrações, prática, projeto e avaliação), não um cronômetro.</p></div>
  <div class="sectionhead"><div><h2>Os oito módulos</h2></div></div><div class="grid">${C.map((m,i)=>moduleCard(i)).join("")}</div>`;
  bindModuleCards($("courses"));
}

/* ---------- Sala de estudos ---------- */
function renderStudy(){
  const i=cur.mi, m=C[i];
  if(cur.view!=="syllabus" && !modUnlocked(i)){ cur.view="syllabus"; }
  const st=M(m.id);
  const side = `<div class="card aside-sticky"><b>${esc(m.name)}</b><div class="small">${m.hours}h · ${m.lessons.length} aulas</div>
   ${m.lessons.map((l,k)=>{ const ok=lessonDone(m,l); return `<div class="lessonrow ${cur.view==="lesson"&&k===cur.li?"current":""}"><div><b>${k+1}. ${esc(l.t)}</b><div class="st">${ok?"✓ Concluída":deep(l.id)?"Aula completa · "+l.h+"h":"Aula estrutural · "+l.h+"h"}</div></div><button class="secondary" data-les="${k}" ${modUnlocked(i)?"":"disabled"}>${cur.view==="lesson"&&k===cur.li?"Aberta":"Abrir"}</button></div>`; }).join("")}
   <div class="lessonrow"><div><b>Projeto prático</b><div class="st">${projectOk(m)?"✓ Entregue · "+projectScore(m)+"/100":"Nível 2 · rubrica ≥ 70"}</div></div><button class="secondary" data-view="project" ${modUnlocked(i)?"":"disabled"}>Abrir</button></div>
   <div class="lessonrow"><div><b>Caso de diagnóstico</b><div class="st">${casoOk(m)?"✓ Resolvido":"Nível 3 · resolução de problemas"}</div></div><button class="secondary" data-view="caso" ${modLessonsDone(m)?"":"disabled"}>Abrir</button></div>
   <div class="lessonrow"><div><b>Prova final</b><div class="st">${st.exam?"Última nota: "+st.exam.score+"%":"Nível 1 · nota ≥ 70%"}</div></div><button data-view="exam" ${modLessonsDone(m)&&projectOk(m)?"":"disabled"}>Avaliar</button></div>
   <p class="small">Caso e prova liberam após concluir todas as aulas; a prova exige também o projeto entregue.</p>
   <button class="ghost" data-view="syllabus" style="width:100%;margin-top:6px">Ver ementa do módulo</button></div>`;
  let body = "";
  if(cur.view==="syllabus") body = syllabus(m,i);
  else if(cur.view==="project") body = projectView(m);
  else if(cur.view==="caso") body = casoView(m);
  else if(cur.view==="exam") body = examView(m);
  else body = deep(m.lessons[cur.li].id) ? deepLesson(m, cur.li) : structLesson(m, cur.li);
  $("study").innerHTML = `<div class="sectionhead"><div><div class="eyebrow">MÓDULO ${i+1} · ${m.hours} HORAS</div><h2>${esc(m.name)}</h2><p>${esc(m.goal)}</p></div><button class="secondary" id="backCourses">← Formação</button></div>
   <div class="lesson-layout"><div class="card content" id="studyMain">${body}</div>${side}</div>`;
  $("backCourses").onclick = () => show("courses");
  $("study").querySelectorAll("[data-les]").forEach(b=>b.onclick=()=>{ cur.view="lesson"; cur.li=+b.dataset.les; cur.tab="objetivos"; renderStudy(); scrollTo(0,0); });
  $("study").querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{ cur.view=b.dataset.view; renderStudy(); scrollTo(0,0); });
  bindStudy();
}

function syllabus(m,i){
  const lh = m.lessons.reduce((a,l)=>a+l.h,0);
  return `<div class="eyebrow">EMENTA</div><h2>${esc(m.name)}</h2><p>${esc(m.desc)}</p>
  ${!modUnlocked(i)?`<div class="callout warn">Módulo bloqueado: seja aprovado no Módulo ${i} para estudar. A ementa fica disponível para você se planejar.</div>`:""}
  ${m.status!=="completo"?`<div class="callout warn"><p><b>Ementa estrutural.</b> As aulas deste módulo já têm objetivos, tópicos, prática e materiais oficiais, mas ainda não receberam o padrão completo de 10 partes (fundamentos, demonstração, prática guiada, laboratório de IA, avaliação por aula). Esse aprofundamento é a próxima etapa da reconstrução.</p></div>`:""}
  <table><tr><th>#</th><th>Aula</th><th>Horas</th></tr>${m.lessons.map((l,k)=>`<tr><td>${k+1}</td><td>${esc(l.t)}${l.obj?`<div class="small">${l.obj.map(esc).join(" · ")}</div>`:""}</td><td>${l.h}h</td></tr>`).join("")}
  <tr><td></td><td>Projeto prático: ${esc(m.project.title)}</td><td>${m.project.h||"—"}${m.project.h?"h":""}</td></tr>
  <tr><td></td><td>Caso de diagnóstico + prova final</td><td>${Math.max(0,Math.round((m.hours-lh-(m.project.h||0))*10)/10)}h</td></tr></table>
  <h3>Projeto do módulo</h3><p>${esc(m.project.scenario)}</p>`;
}

/* Aula estrutural (módulos ainda não aprofundados) */
function structLesson(m, j){
  const l=m.lessons[j], st=L(l.id), ok=lessonDone(m,l);
  return `<div class="eyebrow">AULA ${j+1} DE ${m.lessons.length} · ${l.h}H · EMENTA ESTRUTURAL</div><h2>${esc(l.t)}</h2>
  <div class="callout warn"><p>Esta aula ainda está no formato estrutural. Use os objetivos e tópicos como roteiro, estude pelos materiais oficiais e registre sua prática. O conteúdo completo de 10 partes será publicado na reconstrução deste módulo.</p></div>
  <h3>Ao final, você será capaz de</h3><ul>${(l.obj||[]).map(o=>`<li>${esc(o)}</li>`).join("")}</ul>
  <h3>Tópicos</h3><ul>${(l.top||[]).map(o=>`<li>${esc(o)}</li>`).join("")}</ul>
  ${l.docs&&l.docs.length?`<h3>Materiais oficiais</h3>${l.docs.map(d=>resource(d[0],d[1],"Documentação oficial")).join("")}`:""}
  <h3>Prática</h3><p>${esc(l.pr||"")}</p>
  <label for="practice">Registre o que você fez, o resultado e o que aprendeu (mín. 200 caracteres)</label>
  <textarea id="practice" data-bind="practice" data-lid="${l.id}">${esc(st.practice)}</textarea>
  <div class="small" id="cnt-practice"></div>
  <div class="navrow"><button class="secondary" ${j===0?"disabled":""} data-les="${j-1}">← Aula anterior</button>
  <span>${ok?'<span class="badge">✓ Aula concluída</span>':""} <button ${j===m.lessons.length-1?"disabled":""} data-les="${j+1}">Próxima aula →</button></span></div>`;
}

/* Aula completa — 10 partes */
const TABS = [
  ["objetivos","1 · Objetivos"],["fundamentos","2 · Fundamentos"],["funcionamento","3 · Funcionamento"],["demonstracao","4 · Demonstração"],
  ["exemplos","5 · Exemplos"],["guiada","6 · Prática guiada"],["independente","7 · Prática independente"],["ia","8 · Laboratório de IA"],
  ["agencia","9 · Aplicação na agência"],["avaliacao","10 · Avaliação"],["erros","Erros comuns"],["glossario","Glossário e materiais"]
];
function deepLesson(m, j){
  const l=m.lessons[j], d=PA.lessons[l.id], st=L(l.id);
  const reqs = lessonReqs(m,l), reqOk = Object.fromEntries(reqs.map(r=>[r.k,r.ok]));
  const tabs = TABS.filter(t=> t[0]==="objetivos" || hasPart(d,t[0]));
  if(!tabs.find(t=>t[0]===cur.tab)) cur.tab="objetivos";
  st.seen[cur.tab]=1;
  const idx = tabs.findIndex(t=>t[0]===cur.tab);
  return `<div class="eyebrow">AULA ${j+1} DE ${m.lessons.length} · ${l.h}H DE ESTUDO E PRÁTICA</div><h2>${esc(l.t)}</h2>
  <div class="tabs">${tabs.map(t=>`<button data-tab="${t[0]}" class="${t[0]===cur.tab?"active":""}">${t[1]}${reqOk[t[0]]?'<span class="ck">✓</span>':(st.seen[t[0]]&&!(t[0] in reqOk)?'<span class="ck">·</span>':"")}</button>`).join("")}</div>
  <div id="tabBody">${part(d, cur.tab, l, st, m, j)}</div>
  <div class="reqbox"><b style="font-size:13px">Para concluir esta aula</b><ul>${reqs.map(r=>`<li>${r.ok?"✅":"⬜"} ${esc(r.t)}</li>`).join("")}</ul>${lessonDone(m,l)?'<span class="badge">✓ Aula concluída</span>':""}</div>
  <div class="navrow">
   <button class="secondary" ${idx<=0?"disabled":""} data-tab="${idx>0?tabs[idx-1][0]:""}">← ${idx>0?tabs[idx-1][1]:""}</button>
   ${idx<tabs.length-1?`<button data-tab="${tabs[idx+1][0]}">${tabs[idx+1][1]} →</button>`:(j<m.lessons.length-1?`<button data-les="${j+1}">Próxima aula →</button>`:`<button data-view="project">Ir para o projeto →</button>`)}
  </div>`;
}
function hasPart(d,k){ return ({objetivos:1,fundamentos:d.fundamentos,funcionamento:d.funcionamento,demonstracao:d.demo,exemplos:d.exemplos,guiada:d.guiada,independente:d.independente,ia:d.ia,agencia:d.agencia,avaliacao:d.quiz,erros:d.erros,glossario:(d.glossario||d.materiais)})[k]; }
function part(d,k,l,st,m,j){
  switch(k){
  case "objetivos": return `<h3 style="margin-top:0">Ao terminar esta aula, você será capaz de</h3><ol class="objlist">${d.objetivos.map(o=>`<li>${o}</li>`).join("")}</ol>
    ${d.porque?`<div class="callout"><p><b>Por que isso importa no trabalho:</b> ${d.porque}</p></div>`:""}
    ${d.prereq?`<p class="small"><b>Pré-requisitos:</b> ${d.prereq}</p>`:""}
    <h4>Como estudar esta aula</h4><p>Siga as abas em ordem. Fundamentos e Funcionamento constroem o modelo mental; Demonstração e Exemplos mostram na prática; as práticas e o Laboratório de IA comprovam que você consegue executar; a Avaliação fecha a aula.</p>`;
  case "fundamentos": return d.fundamentos + (d.toolFund?tool(d.toolFund):"") + (d.labsFund||[]).map(tool).join("");
  case "funcionamento": return d.funcionamento + (d.diagrama?diagram(d.diagrama):"") + (d.tool?tool(d.tool):"");
  case "demonstracao": return demo(d.demo);
  case "exemplos": return d.exemplos.map(e=>`<div class="example"><h4>${e.t}</h4>${e.ctx?`<p class="small">${e.ctx}</p>`:""}${e.html}</div>`).join("");
  case "guiada": { const g=d.guiada; return `${g.intro?`<p>${g.intro}</p>`:""}${(g.labs||[]).map(tool).join("")}${g.passos?`<ol class="steps">${g.passos.map(p=>`<li>${p}</li>`).join("")}</ol>`:""}
    <h4>Checklist de execução</h4><p class="small">Marque cada item somente depois de executá-lo de verdade (conta de teste, dados fictícios ou planilha).</p>
    ${g.check.map((c,i)=>`<label class="check ${st.guided[i]?"on":""}"><input type="checkbox" data-guided="${i}" ${st.guided[i]?"checked":""}><span>${c}</span></label>`).join("")}`; }
  case "independente": { const p=d.independente; return `<div class="callout"><p><b>Cenário:</b> ${p.cenario}</p></div><h4>Sua tarefa</h4><p>${p.tarefa}</p>
    <h4>Critérios que sua resposta precisa atender</h4><ul>${p.criterios.map(c=>`<li>${c}</li>`).join("")}</ul>
    <p class="small">Não há gabarito nesta etapa: a ideia é você resolver sem resposta pronta. Depois, use o botão abaixo para pedir uma correção a uma IA ou a um mentor com base nos critérios.</p>
    <textarea id="indep" data-bind="indep" data-lid="${l.id}" style="min-height:240px" placeholder="Escreva sua solução completa aqui...">${esc(st.indep)}</textarea>
    <div class="small" id="cnt-indep"></div>
    <p><button class="secondary" data-review="indep">Copiar pedido de correção (IA/mentor)</button></p>`; }
  case "ia": { const a=d.ia; return `<p>${a.intro}</p><h4>Prompt para usar</h4><pre>${esc(a.prompt)}</pre><button class="secondary" data-copy="iaPrompt">Copiar prompt</button>
    <h4>Como validar a resposta da IA</h4><ul>${a.validar.map(v=>`<li>${v}</li>`).join("")}</ul>
    ${a.armadilha?`<div class="callout warn"><p><b>Armadilha comum:</b> ${a.armadilha}</p></div>`:""}
    <label for="ia">Registre: o que a IA respondeu de útil, o que estava errado ou impreciso e como você verificou (mín. 150 caracteres)</label>
    <textarea id="ia" data-bind="ia" data-lid="${l.id}">${esc(st.ia)}</textarea><div class="small" id="cnt-ia"></div>`; }
  case "agencia": { const a=d.agencia; return `<p>${a.intro}</p><ol class="steps">${a.tarefas.map(t=>`<li>${t}</li>`).join("")}</ol>
    <div class="callout ok"><p><b>Entregável para a agência:</b> ${a.entregavel}</p></div>
    <div class="callout danger"><p><b>Dados e acessos:</b> use dados fictícios, contas de teste ou dados que você está autorizado a usar. Nunca cole dados pessoais de clientes (nome, telefone, e-mail) em ferramentas de IA externas. Não publique nem altere campanhas reais sem aprovação.</p></div>
    <label for="agencia">Anotações / link do entregável (opcional)</label><textarea id="agencia" data-bind="agencia" data-lid="${l.id}" style="min-height:100px">${esc(st.agencia)}</textarea>`; }
  case "avaliacao": return quizView(d.quiz, st, l.id);
  case "erros": return `<table><tr><th style="width:38%">Erro comum</th><th>Por que acontece e como resolver</th></tr>${d.erros.map(e=>`<tr><td><b>${e[0]}</b></td><td>${e[1]}</td></tr>`).join("")}</table>`;
  case "glossario": return `${d.glossario?`<h3 style="margin-top:0">Glossário da aula</h3><dl class="gloss">${d.glossario.map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join("")}</dl>`:""}
    ${d.materiais?`<h3>Materiais oficiais e complementares</h3>${d.materiais.map(x=>resource(x[0],x[1],x[2])).join("")}<p class="small">Interfaces e políticas das plataformas mudam com frequência. Em caso de divergência, vale a documentação oficial mais recente.</p>`:""}`;
  }
  return "";
}
function resource(t,url,type){ return `<div class="resource"><div class="ic">${/v[ií]deo/i.test(type||"")?"▶":"📘"}</div><div><a href="${esc(url)}" target="_blank" rel="noopener">${esc(t)}</a><div class="small">${esc(type||"")}</div></div></div>`; }
function diagram(dg){
  if(dg.tipo==="arvore"){
    return `<div class="diagram-title">${dg.titulo}</div><div class="tree">${dg.niveis.map((lv,i)=>`${i?'<div class="down">▼</div>':""}<div class="lvl">${lv.map(b=>`<div class="box"><b>${b[0]}</b>${b[1]||""}</div>`).join("")}</div>`).join("")}</div>`;
  }
  return `<div class="diagram-title">${dg.titulo}</div><div class="flow">${dg.nos.map((n,i)=>`${i?'<div class="arr">→</div>':""}<div class="node"><strong>${n[0]}</strong>${n[1]||""}</div>`).join("")}</div>${dg.legenda?`<p class="small">${dg.legenda}</p>`:""}`;
}
function demo(dm){
  const k = (cur.demoStep||0);
  const s = dm.passos[Math.min(k, dm.passos.length-1)];
  return `${dm.intro?`<p>${dm.intro}</p>`:""}
  <div class="demo"><div class="demo-head"><div class="demo-dots"><i></i><i></i><i></i></div><b style="font-size:13px">Demonstração interativa · passo ${Math.min(k,dm.passos.length-1)+1} de ${dm.passos.length}</b><span class="small">${dm.ambiente||"Tela simulada para fins didáticos"}</span></div>
   <div class="screen ${dm.google?"google":""}"><div class="bar">${s.tela}</div><div class="body">${s.campos.map(c=>`<div class="row ${c[2]?"hl":""}"><span>${c[0]}</span><span>${c[1]}</span></div>`).join("")}</div></div>
   <div class="narr"><p>${s.narracao}</p></div>
   <div class="demo-foot"><button class="secondary" data-demo="-1" ${k<=0?"disabled":""}>← Anterior</button><div class="dots">${dm.passos.map((_,i)=>`<span class="${i===k?"on":""}"></span>`).join("")}</div><button data-demo="1" ${k>=dm.passos.length-1?"disabled":""}>Próximo →</button></div></div>
  <p class="small">A tela acima é uma reprodução simplificada para ensinar a lógica de configuração; nomes e posições dos campos podem variar conforme a versão da plataforma.</p>
  ${dm.videos&&dm.videos.length?`<h3>Vídeos e demonstrações oficiais</h3>${dm.videos.map(v=>v.embed?`<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.embed)}" title="${esc(v.t)}" allowfullscreen loading="lazy"></iframe></div><p class="small">${esc(v.t)} — ${esc(v.nota||"")} <a href="https://www.youtube.com/watch?v=${esc(v.embed)}" target="_blank" rel="noopener">abrir no YouTube</a></p>`:resource(v.t,v.url,v.nota||"Vídeo")).join("")}`:""}`;
}

/* Quiz da aula */
const QO={};
function qOrder(lid,k,n){ const key=lid+"#"+k; if(!QO[key]) QO[key]=[...Array(n).keys()].sort(()=>Math.random()-.5); return QO[key]; }
function quizView(quiz, st, lid){
  const res = st.quiz;
  return `<p>Questões de <b>Nível 1 (conhecimento)</b>, <b>Nível 2 (execução)</b> e <b>Nível 3 (resolução de problemas)</b>. Nota mínima: ${PASS}%. Você pode refazer quantas vezes precisar; as explicações aparecem após o envio.</p>
  ${res?`<div class="callout ${res.score>=PASS?"ok":"warn"}"><p><b>Última tentativa: ${res.score}%</b> (${res.correct}/${res.total}) · ${new Date(res.date).toLocaleString("pt-BR")}</p></div>`:""}
  <form id="quizForm">${quiz.map((q,k)=>`<div class="q"><div class="lvl">Questão ${k+1} · Nível ${q.n||1}</div><p><b>${q.q}</b></p>
   ${qOrder(lid,k,q.o.length).map(x=>`<label class="quizopt" id="opt-${k}-${x}"><input type="radio" name="q${k}" value="${x}"> ${q.o[x]}</label>`).join("")}<div id="exp-${k}"></div></div>`).join("")}
  <button type="button" id="sendQuiz" data-lid="${lid}">Enviar respostas</button></form>`;
}
function gradeQuiz(lid){
  const d=PA.lessons[lid], st=L(lid); let c=0; const answers=[];
  for(let k=0;k<d.quiz.length;k++){ const v=document.querySelector(`input[name="q${k}"]:checked`); if(!v){ toast("Responda todas as questões."); return; } answers.push(+v.value); }
  d.quiz.forEach((q,k)=>{ const ok=answers[k]===q.c; if(ok)c++;
    document.querySelectorAll(`[id^="opt-${k}-"]`).forEach(e=>e.classList.remove("correct","wrong"));
    $(`opt-${k}-${q.c}`).classList.add("correct"); if(!ok) $(`opt-${k}-${answers[k]}`).classList.add("wrong");
    $(`exp-${k}`).innerHTML = `<div class="explain ${ok?"":"bad"}"><b>${ok?"Correto.":"Revise."}</b> ${q.e}</div>`; });
  const score=Math.round(c/d.quiz.length*100);
  st.quiz={score, correct:c, total:d.quiz.length, answers, date:new Date().toISOString(), attempts:((st.quiz&&st.quiz.attempts)||0)+1};
  Object.keys(QO).forEach(x=>{ if(x.startsWith(lid+"#")) delete QO[x]; });
  save(score>=PASS?`Avaliação aprovada: ${score}%`:`Nota ${score}%. Revise as explicações e tente de novo.`);
  updateReqBox();
}
function updateReqBox(){ const m=C[cur.mi], l=m.lessons[cur.li]; if(!deep(l.id)) return; const box=document.querySelector(".reqbox"); if(!box) return; const reqs=lessonReqs(m,l);
  box.innerHTML = `<b style="font-size:13px">Para concluir esta aula</b><ul>${reqs.map(r=>`<li>${r.ok?"✅":"⬜"} ${esc(r.t)}</li>`).join("")}</ul>${lessonDone(m,l)?'<span class="badge">✓ Aula concluída</span>':""}`; }

/* ---------- Ferramentas interativas ---------- */
const TOOLS = {
 metricas:{t:"Calculadora de métricas de mídia", d:"Digite os números de uma campanha (reais ou fictícios) e veja os indicadores e o que cada um sugere.",
  f:[["gasto","Investimento (R$)",1500],["imp","Impressões",120000],["alc","Alcance",45000],["cli","Cliques no link",1450],["conv","Conversões (leads)",58],["vendas","Vendas",6],["receita","Receita (R$)",9000]],
  calc:v=>{ const cpm=v.gasto/v.imp*1000, ctr=v.cli/v.imp*100, cpc=v.gasto/v.cli, cvr=v.conv/v.cli*100, cpl=v.gasto/v.conv, freq=v.imp/v.alc, cpa=v.gasto/v.vendas, roas=v.receita/v.gasto;
   return {out:[["CPM",brl(cpm)],["CTR (link)",fmt(ctr)+"%"],["CPC (link)",brl(cpc)],["Frequência",fmt(freq)],["Taxa de conversão",fmt(cvr)+"%"],["CPL",brl(cpl)],["Custo por venda",brl(cpa)],["ROAS",fmt(roas)+"x"]],
    v:`Leitura: CPL = CPM ÷ (10 × CTR% × taxa de conversão%) → ${brl(cpm)} ÷ (10 × ${fmt(ctr)} × ${fmt(cvr)}) ≈ ${brl(cpm/(10*ctr*cvr))}. Para reduzir o CPL você precisa baixar o CPM (leilão/público), subir o CTR (criativo) ou subir a conversão (oferta/página/formulário).`}; }},
 aprendizado:{t:"Calculadora de fase de aprendizado", d:"Estime se o orçamento de um conjunto gera eventos suficientes (referência da Meta: cerca de 50 eventos de otimização em 7 dias).",
  f:[["cpa","Custo esperado por evento (R$)",35],["orc","Orçamento diário do conjunto (R$)",150],["meta","Eventos desejados por semana",50]],
  calc:v=>{ const ev=v.orc*7/v.cpa, min=v.cpa*v.meta/7; return {out:[["Eventos/semana estimados",fmt(ev,1)],["Orçamento diário mínimo",brl(min)],["Situação",ev>=v.meta?"Sai do aprendizado":"Risco de aprendizado limitado"]],
   v: ev>=v.meta?"O orçamento comporta o volume de eventos. Evite edições significativas por 7 dias para não reiniciar o aprendizado.":`Com ${fmt(ev,1)} eventos/semana o conjunto tende a ficar em aprendizado limitado. Opções: aumentar o orçamento para ~${brl(min)}/dia, consolidar conjuntos, ou otimizar para um evento mais frequente (mais acima no funil) que ainda tenha relação com o resultado.`}; }},
 unit:{t:"Do ticket ao CPL máximo (unit economics)", d:"Calcule quanto você pode pagar por lead sem ter prejuízo, a partir do funil comercial.",
  f:[["ticket","Ticket médio (R$)",4800],["margem","Margem bruta (%)",45],["agenda","Leads que agendam (%)",40],["compar","Agendados que comparecem (%)",60],["fecha","Comparecimentos que fecham (%)",12.5],["alvo","Parcela da margem para mídia (%)",40]],
  calc:v=>{ const lucro=v.ticket*v.margem/100, l2v=(v.agenda/100)*(v.compar/100)*(v.fecha/100), cacMax=lucro, cplBE=lucro*l2v, cplAlvo=cplBE*v.alvo/100, avalBE=lucro*(v.fecha/100);
   return {out:[["Lucro bruto por venda",brl(lucro)],["Lead → venda",fmt(l2v*100)+"%"],["Leads por venda",fmt(1/l2v,1)],["CAC de equilíbrio",brl(cacMax)],["CPL de equilíbrio",brl(cplBE)],["CPL alvo",brl(cplAlvo)],["Custo por avaliação (equilíbrio)",brl(avalBE)]],
    v:`Acima de ${brl(cplBE)} por lead a mídia consome toda a margem. Trabalhar com CPL alvo de ${brl(cplAlvo)} deixa ${100-v.alvo}% da margem para outros custos e lucro. Melhorar o comparecimento de ${v.compar}% para ${v.compar+10}% elevaria o CPL de equilíbrio para ${brl(lucro*(v.agenda/100)*((v.compar+10)/100)*(v.fecha/100))}.`}; }},
 nomenclatura:{t:"Gerador de nomenclatura padrão", d:"Padronize nomes para que qualquer pessoa da agência entenda a conta e para que relatórios agrupem corretamente.",
  f:[["cli","Cliente","SORRISO"],["obj","Objetivo","LEADS"],["fun","Etapa do funil","TOFU"],["pub","Público","AMPLO-25-60"],["geo","Geografia","SERRA-ES"],["cri","Criativo","VID-DEPOIMENTO-V1"],["data","Data (AAAAMM)","202612"]], text:true,
  calc:v=>{ const c=s=>String(s).toUpperCase().trim().replace(/\s+/g,"-").normalize("NFD").replace(/[\u0300-\u036f]/g,""); 
   return {out:[["Campanha",`${c(v.cli)}_${c(v.obj)}_${c(v.fun)}_${c(v.data)}`],["Conjunto",`${c(v.pub)}_${c(v.geo)}`],["Anúncio",`${c(v.cri)}`]], v:"Use sempre os mesmos separadores (_ entre blocos, - dentro do bloco), sem acentos, e registre o padrão no documento de processos da agência."}; }},
 abteste:{t:"Planejador de teste A/B (tamanho de amostra)", d:"Estimativa simplificada (95% de confiança, 80% de poder) de quantos cliques cada variação precisa para detectar a melhoria esperada na taxa de conversão.",
  f:[["base","Taxa de conversão atual (%)",4],["mde","Melhoria relativa a detectar (%)",30],["cpc","CPC médio (R$)",1.2]],
  calc:v=>{ const p1=v.base/100, p2=p1*(1+v.mde/100), pb=(p1+p2)/2, za=1.96, zb=0.84; const n=Math.ceil(Math.pow(za*Math.sqrt(2*pb*(1-pb))+zb*Math.sqrt(p1*(1-p1)+p2*(1-p2)),2)/Math.pow(p2-p1,2));
   return {out:[["Cliques por variação",n.toLocaleString("pt-BR")],["Conversões esperadas (A)",fmt(n*p1,0)],["Orçamento total estimado",brl(n*2*v.cpc)]], v:`Para detectar uma mudança de ${fmt(v.base)}% para ${fmt(p2*100)}%, cada variação precisa de ~${n.toLocaleString("pt-BR")} cliques. Se o orçamento não comporta, teste diferenças maiores (ângulos realmente distintos) ou use uma métrica mais frequente como critério intermediário.`}; }},
 cpcmax:{t:"Do negócio ao CPA alvo e CPC máximo (Google Ads)", d:"Calcule o CPA que o negócio suporta e quanto pode pagar por clique, dada a taxa de conversão da página.",
  f:[["ticket","Ticket médio (R$)",380],["margem","Margem bruta (%)",50],["fecha","Leads/orçamentos que fecham (%)",35],["cvr","Taxa de conversão clique → lead (%)",8],["alvo","Parcela da margem para mídia (%)",50]],
  calc:v=>{ const lucro=v.ticket*v.margem/100, cpaBE=lucro*v.fecha/100, cpaAlvo=cpaBE*v.alvo/100, cpcBE=cpaBE*v.cvr/100, cpcAlvo=cpaAlvo*v.cvr/100;
   return {out:[["Lucro bruto por venda",brl(lucro)],["CPA (lead) de equilíbrio",brl(cpaBE)],["CPA (lead) alvo",brl(cpaAlvo)],["CPC máximo de equilíbrio",brl(cpcBE)],["CPC alvo",brl(cpcAlvo)]],
    v:`Se a página converte ${fmt(v.cvr)}% dos cliques, cada clique vale até ${brl(cpcBE)} antes de dar prejuízo. Melhorar a página para ${fmt(v.cvr*1.5)}% elevaria o CPC suportável para ${brl(cpaAlvo*v.cvr*1.5/100)} no alvo — por isso a página de destino é alavanca de lance.`}; }},
 parcela:{t:"Parcela de impressões: onde está o crescimento?", d:"Com os dados de Pesquisa, veja quanto volume se perde por orçamento e por classificação (Ad Rank).",
  f:[["imp","Impressões",12000],["is","Parcela de impressões (%)",48],["budget","Parcela perdida (orçamento) (%)",30],["rank","Parcela perdida (classificação) (%)",22],["ctr","CTR (%)",6],["cpc","CPC médio (R$)",3.2],["cvr","Taxa de conversão (%)",9]],
  calc:v=>{ const elig=v.imp/(v.is/100), lb=elig*v.budget/100, lr=elig*v.rank/100, convB=lb*v.ctr/100*v.cvr/100, convR=lr*v.ctr/100*v.cvr/100, custoB=lb*v.ctr/100*v.cpc;
   return {out:[["Impressões elegíveis (estim.)",fmt(elig,0)],["Perdidas por orçamento",fmt(lb,0)],["Perdidas por classificação",fmt(lr,0)],["Conversões perdidas (orçamento)",fmt(convB,1)],["Verba extra p/ recuperar orçamento",brl(custoB)],["Conversões perdidas (classificação)",fmt(convR,1)]],
    v: v.budget>v.rank?`A maior perda é de orçamento: ~${fmt(convB,1)} conversões a mais com ~${brl(custoB)} adicionais, se o CPA marginal couber na meta (cliques extras tendem a ser um pouco mais caros).`:`A maior perda é de classificação: melhore Índice de Qualidade (anúncio, relevância, página), recursos e/ou lance antes de aumentar orçamento.`}; }},
 utm:{t:"Construtor e validador de UTM", d:"Gere URLs com UTMs padronizadas (minúsculas, sem espaços nem acentos).", text:true,
  f:[["url","URL de destino","https://assistec.com.br/notebook"],["source","utm_source","google"],["medium","utm_medium","cpc"],["campaign","utm_campaign","Assistec_Pesquisa_Notebook_202612"],["content","utm_content","rsa-v1"],["term","utm_term","{keyword}"]],
  calc:v=>{ const c=x=>String(x).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"-"); const keep=x=>/^\{.*\}$/.test(String(x).trim())?String(x).trim():c(x);
   const ps=[["utm_source",v.source],["utm_medium",v.medium],["utm_campaign",v.campaign],["utm_content",v.content],["utm_term",v.term]].filter(p=>String(p[1]).trim()).map(p=>p[0]+"="+keep(p[1]));
   const base=String(v.url).trim(); const url=base+(base.includes("?")?"&":"?")+ps.join("&");
   const warn=[]; if(/[A-Z]/.test(v.campaign+v.source+v.medium)) warn.push("maiúsculas foram convertidas (GA4 diferencia 'Google' de 'google')"); if(!/^https:\/\//.test(base)) warn.push("use https");
   return {out:[["URL final",url]], v:(warn.length?"Ajustes: "+warn.join("; ")+". ":"")+"No Google Ads, prefira o modelo de acompanhamento ({lpurl}?utm_...) com marcação automática (gclid) ativa; {keyword} e {campaignid} são preenchidos no clique.", mono:true}; }},
 roas:{t:"ROAS, lucro, LTV e CAC máximo", d:"Descubra se o ROAS reportado dá lucro e quanto você pode pagar para adquirir um cliente considerando recompra.",
  f:[["gasto","Investimento em mídia (R$)",10000],["receita","Receita atribuída (R$)",38000],["margem","Margem de contribuição (%)",30],["devol","Devoluções/cancelamentos (%)",8],["ticket","Ticket médio (R$)",190],["compras","Compras por cliente em 12 meses",2.4],["clientes","Novos clientes no período",160]],
  calc:v=>{ const rl=v.receita*(1-v.devol/100), roas=v.receita/v.gasto, roasLiq=rl/v.gasto, be=1/(v.margem/100), lucro=rl*v.margem/100-v.gasto, cac=v.gasto/v.clientes, ltv=v.ticket*v.compras*v.margem/100;
   return {out:[["ROAS reportado",fmt(roas)+"x"],["ROAS líquido de devoluções",fmt(roasLiq)+"x"],["ROAS de equilíbrio",fmt(be)+"x"],["Lucro de contribuição após mídia",brl(lucro)],["CAC de mídia",brl(cac)],["LTV (margem, 12 meses)",brl(ltv)],["LTV : CAC",fmt(ltv/cac,1)]],
    v: lucro<0?`Apesar do ROAS de ${fmt(roas)}x, a operação perde ${brl(-lucro)} no período na primeira compra: o ROAS líquido (${fmt(roasLiq)}x) está abaixo do equilíbrio (${fmt(be)}x). Só se justifica se a recompra (LTV ${brl(ltv)} vs CAC ${brl(cac)}) se confirmar no caixa.`:`A operação gera ${brl(lucro)} de contribuição após a mídia. LTV:CAC de ${fmt(ltv/cac,1)} — acima de ~3 costuma indicar espaço para investir mais; abaixo de ~1 indica destruição de valor.`}; }},
 funil:{t:"Diagnóstico de funil: onde está o gargalo?", d:"Informe o volume de cada etapa e a taxa esperada (meta ou histórico). A ferramenta mostra custos por etapa e a etapa mais abaixo do esperado.",
  f:[["gasto","Investimento (R$)",6000],["cli","Cliques",3000],["lead","Leads",240],["qual","Leads qualificados",96],["opp","Oportunidades (proposta/avaliação)",30],["venda","Vendas",9],["m1","Meta clique→lead (%)",7],["m2","Meta lead→qualificado (%)",45],["m3","Meta qualificado→oportunidade (%)",40],["m4","Meta oportunidade→venda (%)",30]],
  calc:v=>{ const r=[["Clique→lead",v.lead/v.cli*100,v.m1],["Lead→qualificado",v.qual/v.lead*100,v.m2],["Qualificado→oportunidade",v.opp/v.qual*100,v.m3],["Oportunidade→venda",v.venda/v.opp*100,v.m4]];
   const worst=r.reduce((a,b)=>(b[1]/b[2]<a[1]/a[2]?b:a)); const ideal=v.cli*v.m1*v.m2*v.m3*v.m4/1e8;
   return {out:[...r.map(x=>[x[0],fmt(x[1],1)+"% (meta "+fmt(x[2],0)+"%)"]),["Custo por lead",brl(v.gasto/v.lead)],["Custo por qualificado",brl(v.gasto/v.qual)],["Custo por venda",brl(v.gasto/v.venda)],["Vendas se todas as metas fossem atingidas",fmt(ideal,1)]],
    v:`Maior distância da meta: <b>${worst[0]}</b> (${fmt(worst[1],1)}% contra ${fmt(worst[2],0)}%, ${fmt(worst[1]/worst[2]*100,0)}% do esperado). Comece o diagnóstico por essa etapa: atingir a meta só nela levaria a ~${fmt(v.venda*worst[2]/worst[1],1)} vendas com o mesmo investimento.`}; }},
 significancia:{t:"Teste de significância (duas proporções)", d:"Compare duas taxas de conversão (A e B) e veja se a diferença provavelmente é real ou ruído.",
  f:[["na","Visitas/cliques A",4000],["ca","Conversões A",120],["nb","Visitas/cliques B",4100],["cb","Conversões B",150]],
  calc:v=>{ const pa=v.ca/v.na, pb=v.cb/v.nb, pp=(v.ca+v.cb)/(v.na+v.nb), se=Math.sqrt(pp*(1-pp)*(1/v.na+1/v.nb)), z=(pb-pa)/se;
   const cdf=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=0.3989423*Math.exp(-x*x/2);let p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-p:p;};
   const pval=2*(1-cdf(Math.abs(z)));
   return {out:[["Taxa A",fmt(pa*100)+"%"],["Taxa B",fmt(pb*100)+"%"],["Diferença relativa",fmt((pb/pa-1)*100,1)+"%"],["z",fmt(z)],["p-valor (bilateral)",fmt(pval,3)]],
    v: pval<0.05?`Diferença estatisticamente significativa a 95% (p = ${fmt(pval,3)}). Ainda avalie se o efeito é relevante para o negócio e se o teste rodou o tempo planejado.`:`Não significativa a 95% (p = ${fmt(pval,3)}): a diferença pode ser ruído. Continue o teste até a amostra planejada ou trate como empate.`}; }},
 hash:{t:"Normalização e hash SHA-256 (como a API de Conversões espera)", d:"Veja como e-mail e telefone são normalizados e transformados em hash antes do envio. Use apenas dados fictícios.",
  f:[["email","E-mail (fictício)"," Maria.Teste@Exemplo.com "],["fone","Telefone (fictício)","(27) 99999-0000"]], text:true, async:true,
  calc:async v=>{ const em=String(v.email).trim().toLowerCase(); let fo=String(v.fone).replace(/\D/g,""); if(fo.length<=11) fo="55"+fo;
   const h = async s => { if(!(window.crypto&&crypto.subtle)) return "(hash indisponível neste navegador)"; const b=await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join(""); };
   return {out:[["E-mail normalizado",em],["Hash do e-mail",await h(em)],["Telefone normalizado (com DDI)",fo],["Hash do telefone",await h(fo)]], v:"A Meta compara esses hashes com os das contas dos usuários. Se você não normalizar antes (maiúsculas, espaços, falta do 55), o hash muda completamente e a correspondência falha.", mono:true}; }}
};
function tool(spec){ const name=typeof spec==="string"?spec:spec.n, T=TOOLS[name]||CTOOLS[name]; if(!T) return "";
  if(CTOOLS[name]){ const id="ct"+Math.random().toString(36).slice(2,8); CPRESET[id]=typeof spec==="string"?{}:spec; return `<div class="tool" data-ctool="${name}" data-cid="${id}"><h4>🧪 ${T.t}</h4><p class="small">${T.d}</p>${T.ui(CPRESET[id])}</div>`; }
  return `<div class="tool" data-tool="${name}"><h4>🧮 ${T.t}</h4><p class="small">${T.d}</p><div class="fields">${T.f.map(f=>`<div><label>${f[1]}</label><input type="${T.text?"text":"number"}" step="any" data-f="${f[0]}" value="${esc(f[2])}"></div>`).join("")}</div><div class="out"></div><div class="verdict"></div></div>`; }
const CPRESET={};
const fmtVal=x=>{ if(typeof x==="string") return x; try{ return JSON.stringify(x,null,2); }catch(e){ return String(x); } };
/* Ferramentas de prática técnica (Módulo 4 em diante) */
const CTOOLS = {
 js:{t:"Console de JavaScript", d:"Escreva e execute JavaScript aqui mesmo. Use console.log() para ver resultados. O código roda só no seu navegador.",
  ui:p=>`<textarea class="mono" data-code style="min-height:${p.h||200}px">${esc(p.code||'const nome = "  Maria Teste ";\nconsole.log(nome.trim().toUpperCase());')}</textarea><p><button data-run>▶ Executar</button> <button class="secondary" data-reset>Restaurar exemplo</button></p><pre data-out>Saída aparecerá aqui.</pre>`,
  bind:(el,p)=>{ const ta=el.querySelector("[data-code]"), out=el.querySelector("[data-out]");
   el.querySelector("[data-run]").onclick=async()=>{ const lines=[]; const con={log:(...a)=>lines.push(a.map(fmtVal).join(" ")),error:(...a)=>lines.push("⚠ "+a.map(fmtVal).join(" ")),table:a=>lines.push(fmtVal(a)),warn:(...a)=>lines.push("! "+a.map(fmtVal).join(" "))};
     try{ const AsyncF=Object.getPrototypeOf(async function(){}).constructor; const r=await new AsyncF("console",ta.value)(con); if(r!==undefined) lines.push("↩ "+fmtVal(r)); out.textContent=lines.join("\n")||"(sem saída — use console.log)"; out.style.color=""; }
     catch(e){ out.textContent=(lines.length?lines.join("\n")+"\n":"")+"Erro: "+e.name+": "+e.message; out.style.color="#ffc4ce"; } };
   el.querySelector("[data-reset]").onclick=()=>{ ta.value=p.code||""; out.textContent="Saída aparecerá aqui."; }; }},
 json:{t:"Validador e explorador de JSON", d:"Cole um JSON para validar, formatar e extrair um valor por caminho (ex.: data[0].user_data.em).",
  ui:p=>`<textarea class="mono" data-code style="min-height:${p.h||180}px">${esc(p.code||'{"lead":{"nome":"Maria","telefone":"5527999990000"},"origem":{"utm_source":"facebook"}}')}</textarea><div class="fields" style="grid-template-columns:1fr auto"><div><label>Caminho</label><input type="text" data-path value="${esc(p.path||"origem.utm_source")}"></div><div style="align-self:end"><button data-run>Validar e extrair</button></div></div><pre data-out></pre>`,
  bind:(el)=>{ const ta=el.querySelector("[data-code]"), out=el.querySelector("[data-out]"), path=el.querySelector("[data-path]");
   const run=()=>{ try{ const o=JSON.parse(ta.value); let v=o; const toks=path.value.trim()?path.value.trim().replace(/\[(\d+)\]/g,".$1").split(".").filter(Boolean):[];
     for(const t of toks){ if(v==null||!(t in Object(v))){ v=undefined; break; } v=v[t]; }
     out.style.color=""; out.textContent="✓ JSON válido ("+(Array.isArray(o)?"array":typeof o)+")\n\nValor em \""+path.value+"\": "+(v===undefined?"(não encontrado)":fmtVal(v))+"\n\nFormatado:\n"+JSON.stringify(o,null,2); }
    catch(e){ out.style.color="#ffc4ce"; out.textContent="✗ JSON inválido: "+e.message+"\nDicas: aspas duplas em chaves e textos, sem vírgula sobrando no fim, true/false/null minúsculos."; } };
   el.querySelector("[data-run]").onclick=run; run(); }},
 http:{t:"Cliente HTTP (requisições reais)", d:"Envie requisições a APIs públicas de teste. A API precisa permitir chamadas do navegador (CORS). Nunca cole tokens reais aqui.",
  ui:p=>`<div class="fields" style="grid-template-columns:120px 1fr"><div><label>Método</label><select data-m>${["GET","POST","PUT","PATCH","DELETE"].map(m=>`<option ${m===(p.method||"GET")?"selected":""}>${m}</option>`).join("")}</select></div><div><label>URL</label><input type="text" data-url value="${esc(p.url||"https://viacep.com.br/ws/29160000/json/")}"></div></div>
   <label class="small">Cabeçalhos (JSON)</label><textarea class="mono" data-h style="min-height:60px">${esc(p.headers||'{"Accept":"application/json"}')}</textarea>
   <label class="small">Corpo (para POST/PUT/PATCH)</label><textarea class="mono" data-b style="min-height:${p.body?110:60}px">${esc(p.body||"")}</textarea>
   <p><button data-run>Enviar requisição</button></p><pre data-out>A resposta aparecerá aqui.</pre>`,
  bind:(el)=>{ const out=el.querySelector("[data-out]");
   el.querySelector("[data-run]").onclick=async()=>{ const m=el.querySelector("[data-m]").value, url=el.querySelector("[data-url]").value.trim(); let h={};
    try{ h=JSON.parse(el.querySelector("[data-h]").value||"{}"); }catch(e){ out.textContent="Cabeçalhos não são JSON válido."; return; }
    const b=el.querySelector("[data-b]").value; const t0=performance.now(); out.style.color=""; out.textContent="Enviando...";
    try{ const r=await fetch(url,{method:m,headers:h,body:["GET","DELETE"].includes(m)?undefined:b||undefined}); const txt=await r.text(); let body=txt; try{ body=JSON.stringify(JSON.parse(txt),null,2); }catch(e){}
     const hs=[...r.headers.entries()].map(x=>x[0]+": "+x[1]).join("\n");
     out.textContent=`${m} ${url}\nStatus: ${r.status} ${r.statusText} · ${Math.round(performance.now()-t0)} ms\n\nCabeçalhos de resposta (visíveis ao navegador):\n${hs}\n\nCorpo:\n${body.slice(0,6000)}`; out.style.color=r.ok?"":"#ffd27a"; }
    catch(e){ out.style.color="#ffc4ce"; out.textContent="Falha na requisição: "+e.message+"\nCausas comuns: sem internet, URL errada, ou a API não permite chamadas do navegador (CORS). Nesse caso, teste com curl, Postman/Insomnia ou o n8n."; } }; }},
 sql:{t:"Laboratório de SQL (SQLite no navegador)", d:"Banco de dados de exemplo (leads, vendedores, oportunidades) rodando localmente. Escreva SELECTs, JOINs e agregações. Use \"Resetar banco\" para voltar ao início.",
  ui:p=>`<textarea class="mono" data-code style="min-height:${p.h||130}px">${esc(p.code||"SELECT * FROM leads LIMIT 5;")}</textarea><p><button data-run>▶ Executar SQL</button> <button class="secondary" data-reset>Resetar banco</button> <button class="ghost" data-schema>Ver tabelas</button></p><div data-out class="small">Carregando motor SQL...</div>`,
  bind:(el)=>{ const out=el.querySelector("[data-out]"), ta=el.querySelector("[data-code]"); let db=null;
   const render=res=>res.length?res.map(r=>`<table><tr>${r.columns.map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${r.values.slice(0,200).map(v=>`<tr>${v.map(x=>`<td>${esc(x===null?"NULL":x)}</td>`).join("")}</tr>`).join("")}</table><div class="small">${r.values.length} linha(s)</div>`).join(""):'<p class="small">Comando executado (sem linhas retornadas).</p>';
   const init=()=>{ db=new SQLLIB.Database(); db.run(SQL_SEED); out.innerHTML='<p class="small">Banco pronto. Tabelas: vendedores, leads, oportunidades.</p>'; };
   loadSQL().then(()=>{ init(); }).catch(()=>{ out.innerHTML='<p class="small">Não foi possível carregar o motor SQL (assets/vendor/sql-asm.js).</p>'; });
   el.querySelector("[data-run]").onclick=()=>{ if(!db) return; try{ out.innerHTML=render(db.exec(ta.value)); }catch(e){ out.innerHTML=`<pre style="color:#ffc4ce">Erro SQL: ${esc(e.message)}</pre>`; } };
   el.querySelector("[data-reset]").onclick=()=>{ if(window.SQLLIB) init(); };
   el.querySelector("[data-schema]").onclick=()=>{ if(!db) return; out.innerHTML=render(db.exec("SELECT name AS tabela, sql AS definicao FROM sqlite_master WHERE type='table'")); }; }}
};
let SQLLIB=null, sqlLoading=null;
function loadSQL(){ if(SQLLIB) return Promise.resolve(SQLLIB); if(sqlLoading) return sqlLoading;
  sqlLoading=new Promise((res,rej)=>{ const done=()=>initSqlJs().then(S=>{ SQLLIB=S; window.SQLLIB=S; res(S); }).catch(rej); const emb=document.getElementById("pa-sqljs"); const sc=document.createElement("script"); if(emb){ sc.textContent=emb.textContent; document.head.appendChild(sc); done(); return; } sc.src="assets/vendor/sql-asm.js"; sc.onload=done; sc.onerror=rej; document.head.appendChild(sc); }); return sqlLoading; }
const SQL_SEED = `
CREATE TABLE vendedores (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, regiao TEXT);
CREATE TABLE leads (id INTEGER PRIMARY KEY, criado_em TEXT, nome TEXT, telefone TEXT, cidade TEXT, utm_source TEXT, utm_campaign TEXT, servico TEXT, etapa TEXT, vendedor_id INTEGER REFERENCES vendedores(id));
CREATE TABLE oportunidades (id INTEGER PRIMARY KEY, lead_id INTEGER REFERENCES leads(id), valor REAL, status TEXT, fechado_em TEXT);
INSERT INTO vendedores VALUES (1,'Ana','Serra'),(2,'Bruno','Vitória'),(3,'Carla','Vila Velha');
INSERT INTO leads VALUES
(1,'2026-11-02','Lead Teste 01','5527990000001','Serra','facebook','sorriso_leads_tofu_202611','implante','Ganho',1),
(2,'2026-11-02','Lead Teste 02','5527990000002','Vitória','google','sorriso_pesquisa_implante','implante','Qualificado',2),
(3,'2026-11-03','Lead Teste 03','5527990000003','Serra','facebook','sorriso_leads_tofu_202611','alinhador','Perdido',1),
(4,'2026-11-04','Lead Teste 04','5527990000004','Cariacica','instagram','organico_bio','limpeza','Novo',NULL),
(5,'2026-11-05','Lead Teste 05','5527990000005','Vila Velha','google','sorriso_pesquisa_implante','implante','Ganho',3),
(6,'2026-11-06','Lead Teste 06','5527990000006','Serra','facebook','sorriso_leads_tofu_202611','implante','Qualificado',1),
(7,'2026-11-07','Lead Teste 07','5527990000007','Vitória','facebook','sorriso_remarketing_202611','alinhador','Contatado',2),
(8,'2026-11-09','Lead Teste 08','5527990000008','Serra','google','sorriso_pesquisa_alinhador','alinhador','Ganho',1),
(9,'2026-11-10','Lead Teste 09','5527990000009','Vila Velha','facebook','sorriso_leads_tofu_202611','implante','Perdido',3),
(10,'2026-11-12','Lead Teste 10','5527990000010','Serra','google','sorriso_pesquisa_implante','implante','Qualificado',1),
(11,'2026-11-14','Lead Teste 11','5527990000011','Vitória','facebook','sorriso_leads_tofu_202611','implante','Novo',NULL),
(12,'2026-11-15','Lead Teste 12','5527990000012','Serra','facebook','sorriso_remarketing_202611','implante','Ganho',1),
(13,'2026-11-18','Lead Teste 13','5527990000013','Cariacica','google','sorriso_pesquisa_alinhador','alinhador','Contatado',2),
(14,'2026-11-20','Lead Teste 14','5527990000014','Vila Velha','facebook','sorriso_leads_tofu_202611','limpeza','Perdido',3),
(15,'2026-11-22','Lead Teste 15','5527990000015','Serra','google','sorriso_pesquisa_implante','implante','Ganho',1),
(16,'2026-11-25','Lead Teste 16','5527990000016','Vitória','facebook','sorriso_leads_tofu_202611','alinhador','Qualificado',2);
INSERT INTO oportunidades VALUES
(1,1,4800,'ganha','2026-11-20'),(2,2,4800,'aberta',NULL),(3,5,5200,'ganha','2026-11-28'),(4,6,4600,'aberta',NULL),
(5,8,7900,'ganha','2026-11-30'),(6,9,4800,'perdida','2026-11-25'),(7,10,4800,'aberta',NULL),(8,12,9600,'ganha','2026-12-03'),
(9,15,4800,'ganha','2026-12-05'),(10,16,7500,'aberta',NULL);`;
async function runTool(el){ const T=TOOLS[el.dataset.tool]; const v={}; el.querySelectorAll("[data-f]").forEach(i=>v[i.dataset.f]=T.text?i.value:parseFloat(String(i.value).replace(",","."))); const r=await T.calc(v);
  el.querySelector(".out").innerHTML = r.out.map(o=>`<div><span>${o[0]}</span><b class="${r.mono?"mono":""}" style="${r.mono?"font-size:13px":""}">${esc(o[1])}</b></div>`).join("");
  el.querySelector(".verdict").innerHTML = `<div class="callout"><p>${r.v}</p></div>`; }

/* ---------- Projeto, caso e prova ---------- */
function projectView(m){
  const p=M(m.id).project, sc=projectScore(m);
  return `<div class="eyebrow">PROJETO PRÁTICO · NÍVEL 2 (EXECUÇÃO)</div><h2>${esc(m.project.title)}</h2>
  <div class="callout"><p><b>Cenário:</b> ${esc(m.project.scenario)}</p></div>
  <h3>Entregáveis obrigatórios</h3><p class="small">Produza cada entregável em um documento, planilha ou conta de teste. Marque apenas o que está pronto.</p>
  ${m.project.deliver.map((x,k)=>`<label class="check ${p.deliver[k]?"on":""}"><input type="checkbox" data-pdel="${k}" ${p.deliver[k]?"checked":""}><span>${esc(x)}</span></label>`).join("")}
  <h3>Rubrica · 100 pontos</h3><p class="small">Para cada critério: atribua uma nota honesta e indique a evidência (onde está, o que mostra). Uma nota sem evidência não conta. Recomendação: peça a um mentor ou a uma IA para revisar usando o botão "Copiar pacote para avaliação".</p>
  ${m.project.rubric.map((r,k)=>`<div class="rub"><div><b>${esc(r[0])}</b> <span class="small">(até ${r[1]} pts)</span><div class="small">${esc(r[2]||"")}</div><textarea data-pev="${k}" placeholder="Evidência: link/arquivo e o que ele demonstra (mín. 20 caracteres)">${esc(p.evidence[k]||"")}</textarea></div><div><label class="small">Nota</label><input type="number" min="0" max="${r[1]}" data-psc="${k}" value="${esc(p.scores[k]||"")}"></div></div>`).join("")}
  <h3>Defesa do projeto</h3><p class="small">Explique, como numa apresentação ao gestor: o que você fez, por que tomou cada decisão, como vai medir e o que faria diferente. Mínimo de 400 caracteres.</p>
  <textarea data-pdef="1" style="min-height:200px">${esc(p.defense)}</textarea>
  <div class="callout ${projectOk(m)?"ok":"warn"}" id="projStatus"><p><b>Pontuação: <span id="projScore">${sc}</span>/100.</b> ${projectOk(m)?"Projeto aprovado pelos critérios.":"Aprovação exige: todos os entregáveis, evidência em todos os critérios, defesa ≥ 400 caracteres e pontuação ≥ 70."}</p></div>
  <p><button data-pack="project">Copiar pacote para avaliação (IA/mentor)</button> <button class="secondary" data-download="project">Baixar pacote (.md)</button></p>
  <p class="small">Nesta versão local a avaliação é por autoavaliação com evidências. A avaliação formal por instrutor e o envio de arquivos chegam com o login (Supabase).</p>`;
}
function casoView(m){
  const c=M(m.id).caso, k=m.caso;
  return `<div class="eyebrow">NÍVEL 3 · RESOLUÇÃO DE PROBLEMAS</div><h2>${esc(k.title)}</h2>
  <div class="callout warn"><p>${esc(k.text)}</p></div><h3>O que entregar</h3><p>${esc(k.ask)}</p>
  <textarea data-caso="1" style="min-height:280px" placeholder="Sua análise completa (mín. 600 caracteres)">${esc(c.text)}</textarea><div class="small" id="cnt-caso"></div>
  <h3>Autoverificação</h3><p class="small">Releia sua resposta e marque apenas os critérios que ela realmente cumpre. É preciso cumprir pelo menos 70% deles.</p>
  ${k.criteria.map((x,i)=>`<label class="check ${c.crit[i]?"on":""}"><input type="checkbox" data-ccrit="${i}" ${c.crit[i]?"checked":""}><span>${esc(x)}</span></label>`).join("")}
  <div class="callout ${casoOk(m)?"ok":""}" id="casoStatus"><p>${casoOk(m)?"✓ Caso resolvido.":"Pendente: resposta ≥ 600 caracteres e ≥ 70% dos critérios."}</p></div>
  <p><button data-pack="caso">Copiar pacote para avaliação (IA/mentor)</button></p>`;
}
function examPool(m){
  if(m.status==="completo"){ const pool=[]; m.lessons.forEach(l=>{ const d=PA.lessons[l.id]; if(d&&d.quiz) d.quiz.forEach(q=>pool.push(q)); }); if(PA.examExtra&&PA.examExtra[m.id]) PA.examExtra[m.id].forEach(q=>pool.push(q)); return {pool, n:Math.min(20,pool.length)}; }
  const ix=C.indexOf(m); const pool=(PA.legacyExams[ix-0]||[]); return {pool, n:pool.length};
}
let examCache = null;
function examView(m){
  if(!modLessonsDone(m)) return `<h2>Prova indisponível</h2><p>Conclua todas as aulas do módulo.</p>`;
  if(!projectOk(m)) return `<h2>Prova bloqueada</h2><p>Entregue o projeto prático (rubrica ≥ 70) antes da prova.</p><button data-view="project">Ir para o projeto</button>`;
  const {pool,n} = examPool(m);
  if(!examCache || examCache.mid!==m.id){ const idx=[...pool.keys()].sort(()=>Math.random()-.5).slice(0,n); examCache={mid:m.id, qs:idx.map(i=>{ const q=pool[i]; const order=[...q.o.keys()].sort(()=>Math.random()-.5); return {q:q.q, o:order.map(x=>q.o[x]), c:order.indexOf(q.c), e:q.e, n:q.n}; })}; }
  const e=M(m.id).exam;
  return `<div class="eyebrow">PROVA FINAL · ${n} QUESTÕES SORTEADAS</div><h2>Prova final — ${esc(m.name)}</h2>
  <p>Questões sorteadas do banco do módulo, com alternativas embaralhadas. Nota mínima ${PASS}%. Cada nova tentativa gera uma prova diferente.</p>
  ${e?`<div class="callout ${e.score>=PASS?"ok":"warn"}"><p>Melhor nota: <b>${e.best||e.score}%</b> · última: ${e.score}% · tentativas: ${e.attempts||1}</p></div>`:""}
  <form>${examCache.qs.map((q,k)=>`<div class="q"><div class="lvl">Questão ${k+1} · Nível ${q.n||1}</div><p><b>${q.q}</b></p>${q.o.map((o,x)=>`<label class="quizopt" id="eopt-${k}-${x}"><input type="radio" name="e${k}" value="${x}"> ${o}</label>`).join("")}<div id="eexp-${k}"></div></div>`).join("")}
  <button type="button" id="sendExam">Enviar prova</button> <button type="button" class="secondary" id="newExam">Sortear nova prova</button></form><div id="examResult"></div>`;
}
function gradeExam(m){
  const qs=examCache.qs; let c=0; const ans=[];
  for(let k=0;k<qs.length;k++){ const v=document.querySelector(`input[name="e${k}"]:checked`); if(!v){ toast("Responda todas as questões."); return; } ans.push(+v.value); }
  qs.forEach((q,k)=>{ const ok=ans[k]===q.c; if(ok)c++; $(`eopt-${k}-${q.c}`).classList.add("correct"); if(!ok) $(`eopt-${k}-${ans[k]}`).classList.add("wrong"); $(`eexp-${k}`).innerHTML=`<div class="explain ${ok?"":"bad"}"><b>${ok?"Correto.":"Revise."}</b> ${q.e}</div>`; });
  const score=Math.round(c/qs.length*100), prev=M(m.id).exam;
  M(m.id).exam={score, best:Math.max(score,(prev&&prev.best)||0), attempts:((prev&&prev.attempts)||0)+1, date:new Date().toISOString()};
  if(M(m.id).exam.best>=PASS) M(m.id).exam.score=Math.max(score, M(m.id).exam.best);
  recomputeApproval(m); save();
  $("examResult").innerHTML = `<div class="callout ${score>=PASS?"ok":"warn"}"><div class="score">${score}%</div><p>${c}/${qs.length} acertos. ${score>=PASS?(M(m.id).approved?"<b>Módulo aprovado!</b> O próximo módulo foi liberado.":"Prova aprovada. Para aprovar o módulo, confira também o caso de Nível 3."):"Abaixo de 70%. Revise as explicações e as aulas relacionadas, depois sorteie uma nova prova."}</p></div>`;
  examCache=null;
}
function buildPack(m, kind){
  const st=M(m.id);
  if(kind==="caso") return `Você é um avaliador sênior de tráfego pago e automação de marketing. Avalie a resposta de um aluno ao caso abaixo com rigor, como numa entrevista técnica.\n\n## Caso\n${m.caso.text}\n\n## Pedido\n${m.caso.ask}\n\n## Critérios\n${m.caso.criteria.map((c,i)=>`${i+1}. ${c}`).join("\n")}\n\n## Resposta do aluno\n${st.caso.text}\n\n## Formato da sua avaliação\nPara cada critério: atende / atende parcialmente / não atende, com justificativa. Depois: erros técnicos, o que faltou, nota de 0 a 100 e 3 recomendações de estudo. Não reescreva a resposta inteira.`;
  const p=st.project;
  return `Você é um avaliador sênior de tráfego pago e automação de marketing. Avalie o projeto abaixo com rigor, usando apenas a rubrica. Seja específico e aponte erros técnicos.\n\n## Projeto: ${m.project.title}\n### Cenário\n${m.project.scenario}\n\n### Entregáveis exigidos\n${m.project.deliver.map((d,i)=>`- [${p.deliver[i]?"x":" "}] ${d}`).join("\n")}\n\n### Rubrica, autoavaliação e evidências do aluno\n${m.project.rubric.map((r,i)=>`- ${r[0]} (até ${r[1]}): nota do aluno ${p.scores[i]||0}. Critério: ${r[2]||""}\n  Evidência: ${p.evidence[i]||"(sem evidência)"}`).join("\n")}\n\n### Defesa do aluno\n${p.defense}\n\n[COLE AQUI O CONTEÚDO DOS ENTREGÁVEIS — sem dados pessoais reais]\n\n## Formato da avaliação\nNota por critério com justificativa, nota total, pontos fortes, erros técnicos, riscos (incluindo LGPD/políticas) e o que precisa ser refeito para aprovação.`;
}
function reviewPrompt(lid){
  const d=PA.lessons[lid], st=L(lid);
  return `Você é um mentor sênior de tráfego pago e automação. Corrija a solução do aluno para o exercício abaixo. Seja específico e honesto; aponte erros técnicos e o que falta. Não entregue a solução pronta: dê dicas para o aluno refazer.\n\n## Cenário\n${strip(d.independente.cenario)}\n\n## Tarefa\n${strip(d.independente.tarefa)}\n\n## Critérios\n${d.independente.criterios.map((c,i)=>`${i+1}. ${strip(c)}`).join("\n")}\n\n## Solução do aluno\n${st.indep}\n\n## Formato\nPara cada critério: atende / parcial / não atende + justificativa. Depois: nota 0–100 e 3 próximos passos.`;
}
const strip = h => String(h).replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ");
function copy(text){ (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(()=>toast("Copiado para a área de transferência"),()=>{ const t=document.createElement("textarea"); t.value=text; document.body.appendChild(t); t.select(); try{document.execCommand("copy"); toast("Copiado");}catch(e){} t.remove(); }); }
function download(name, text, type){ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:type||"text/markdown"})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); }

/* ---------- Ligações de eventos da sala de estudos ---------- */
function counter(id, val, min){ const e=$("cnt-"+id); if(e) e.textContent = `${val.trim().length} caracteres${min?` · mínimo ${min}`:""}`; }
function bindStudy(){
  const root=$("study"), m=C[cur.mi];
  root.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{ if(!b.dataset.tab) return; cur.tab=b.dataset.tab; cur.demoStep=0; renderStudy(); document.getElementById("studyMain").scrollIntoView({block:"start"}); });
  root.querySelectorAll("[data-demo]").forEach(b=>b.onclick=()=>{ cur.demoStep=(cur.demoStep||0)+(+b.dataset.demo); renderStudy(); });
  root.querySelectorAll("[data-guided]").forEach(c=>c.onchange=()=>{ const l=m.lessons[cur.li]; L(l.id).guided[c.dataset.guided]=c.checked; c.parentElement.classList.toggle("on",c.checked); save(); updateReqBox(); });
  const mins={indep:(PA.lessons[(m.lessons[cur.li]||{}).id]||{independente:{}}).independente?.min||400, ia:150, practice:200};
  root.querySelectorAll("[data-bind]").forEach(t=>{ const k=t.dataset.bind; counter(k,t.value,mins[k]); t.oninput=()=>{ L(t.dataset.lid)[k]=t.value; counter(k,t.value,mins[k]); clearTimeout(t._s); t._s=setTimeout(()=>{ save(); updateReqBox(); },500); }; });
  const sq=$("sendQuiz"); if(sq) sq.onclick=()=>gradeQuiz(sq.dataset.lid);
  root.querySelectorAll("[data-copy=iaPrompt]").forEach(b=>b.onclick=()=>copy(PA.lessons[m.lessons[cur.li].id].ia.prompt));
  root.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>copy(reviewPrompt(m.lessons[cur.li].id)));
  root.querySelectorAll(".tool[data-tool]").forEach(el=>{ runTool(el); el.querySelectorAll("input").forEach(i=>i.oninput=()=>runTool(el)); });
  root.querySelectorAll(".tool[data-ctool]").forEach(el=>CTOOLS[el.dataset.ctool].bind(el, CPRESET[el.dataset.cid]||{}));
  // projeto
  const P=M(m.id).project, refreshProj=()=>{ recomputeApproval(m); save(); root.querySelectorAll('[data-view="exam"]').forEach(b=>b.disabled=!(modLessonsDone(m)&&projectOk(m))); const s=$("projScore"); if(s){ const box=$("projStatus"); box.className="callout "+(projectOk(m)?"ok":"warn"); box.innerHTML=`<p><b>Pontuação: <span id="projScore">${projectScore(m)}</span>/100.</b> ${projectOk(m)?"Projeto aprovado pelos critérios.":"Aprovação exige: todos os entregáveis, evidência em todos os critérios, defesa ≥ 400 caracteres e pontuação ≥ 70."}</p>`; } };
  root.querySelectorAll("[data-pdel]").forEach(c=>c.onchange=()=>{ P.deliver[c.dataset.pdel]=c.checked; c.parentElement.classList.toggle("on",c.checked); refreshProj(); });
  root.querySelectorAll("[data-psc]").forEach(i=>i.oninput=()=>{ const max=+i.max; let v=Math.max(0,Math.min(max,+i.value||0)); P.scores[i.dataset.psc]=v; refreshProj(); });
  root.querySelectorAll("[data-pev]").forEach(t=>t.oninput=()=>{ P.evidence[t.dataset.pev]=t.value; clearTimeout(t._s); t._s=setTimeout(refreshProj,500); });
  root.querySelectorAll("[data-pdef]").forEach(t=>t.oninput=()=>{ P.defense=t.value; clearTimeout(t._s); t._s=setTimeout(refreshProj,500); });
  // caso
  const Cs=M(m.id).caso, refreshCaso=()=>{ recomputeApproval(m); save(); const b=$("casoStatus"); if(b){ b.className="callout "+(casoOk(m)?"ok":""); b.innerHTML=`<p>${casoOk(m)?"✓ Caso resolvido.":"Pendente: resposta ≥ 600 caracteres e ≥ 70% dos critérios."}</p>`; } };
  root.querySelectorAll("[data-caso]").forEach(t=>{ counter("caso",t.value,600); t.oninput=()=>{ Cs.text=t.value; counter("caso",t.value,600); clearTimeout(t._s); t._s=setTimeout(refreshCaso,500); }; });
  root.querySelectorAll("[data-ccrit]").forEach(c=>c.onchange=()=>{ Cs.crit[c.dataset.ccrit]=c.checked; c.parentElement.classList.toggle("on",c.checked); refreshCaso(); });
  root.querySelectorAll("[data-pack]").forEach(b=>b.onclick=()=>copy(buildPack(m,b.dataset.pack)));
  root.querySelectorAll("[data-download]").forEach(b=>b.onclick=()=>download(`projeto-${m.id}.md`, buildPack(m,"project")));
  const se=$("sendExam"); if(se) se.onclick=()=>gradeExam(m);
  const ne=$("newExam"); if(ne) ne.onclick=()=>{ examCache=null; renderStudy(); };
  if(cur.view==="lesson"){ const l=m.lessons[cur.li]; if(lessonDone(m,l)) recomputeApproval(m); }
  save();
}

/* ---------- Glossário global ---------- */
function renderGlossary(){
  const items=[]; C.forEach(m=>m.lessons.forEach(l=>{ const d=PA.lessons[l.id]; if(d&&d.glossario) d.glossario.forEach(g=>items.push({t:g[0],d:g[1],src:`${m.name} · ${l.t}`})); }));
  items.sort((a,b)=>strip(a.t).localeCompare(strip(b.t),"pt-BR"));
  $("glossary").innerHTML = `<div class="card"><input type="search" id="gq" placeholder="Buscar termo (ex.: CAPI, CPM, deduplicação)..."><p class="small">${items.length} termos. O glossário cresce conforme os módulos são aprofundados.</p><dl class="gloss" id="gl"></dl></div>`;
  const draw=q=>{ q=(q||"").toLowerCase(); $("gl").innerHTML=items.filter(i=>!q||strip(i.t+" "+i.d).toLowerCase().includes(q)).map(i=>`<dt>${i.t}</dt><dd>${i.d}<br><small>${esc(i.src)}</small></dd>`).join("")||'<p class="muted">Nenhum termo encontrado.</p>'; };
  draw(""); $("gq").oninput=e=>draw(e.target.value);
}

/* ---------- Conquistas e certificados ---------- */
function renderAchievements(){
  const t=totals(), anyQuiz=Object.values(S.lessons).filter(l=>l.quiz&&l.quiz.score===100).length;
  const items=[["Primeiros passos",t.done>=1,"Concluiu a primeira aula com todos os requisitos."],["Ritmo de estudo",t.done>=5,"Concluiu cinco aulas."],["Precisão",anyQuiz>=3,"Tirou 100% em três avaliações de aula."],["Executor",C.some(m=>projectOk(m)),"Entregou o primeiro projeto com rubrica ≥ 70."],["Diagnosticador",C.some(m=>casoOk(m)),"Resolveu o primeiro caso de Nível 3."],["Gestor de tráfego Meta",M("m1").approved,"Aprovado no Módulo 1."],["Mídia paga completa",M("m1").approved&&M("m2").approved,"Aprovado em Meta Ads e Google Ads."],["Automação robusta",M("m5").approved,"Aprovado em n8n e Make."],["Formação completa",t.approved===8,"Aprovado nos oito módulos."]];
  $("achievements").innerHTML=`<div class="grid">${items.map(a=>`<div class="card"><div style="font-size:30px">${a[1]?"🏆":"🔒"}</div><h3>${a[0]}</h3><p class="muted">${a[2]}</p><span class="tag ${a[1]?"ok":""}">${a[1]?"Desbloqueada":"Ainda não conquistada"}</span></div>`).join("")}</div>`;
}
function renderCertificates(){
  const done=C.filter(m=>M(m.id).approved);
  $("certificates").innerHTML = done.length? done.map(m=>`<div class="certificate" style="margin:14px 0"><div class="seal">✦</div><div class="eyebrow">PERFORMANCE ACADEMY</div><h2>Certificado de Conclusão</h2><p>Certificamos a aprovação no módulo</p><h3>${esc(m.name)}</h3><p class="muted">${m.hours} horas de estudo e prática · prova ${M(m.id).exam.best||M(m.id).exam.score}% · projeto ${projectScore(m)}/100 · aprovado em ${new Date(M(m.id).approvedAt||Date.now()).toLocaleDateString("pt-BR")}</p><p class="small">Certificado interno. Não equivale a certificações oficiais da Meta, Google ou outras plataformas.</p><button onclick="window.print()">Imprimir / salvar em PDF</button></div>`).join("")
   : `<div class="card empty"><div style="font-size:38px">♜</div><h2>Seus certificados aparecerão aqui</h2><p>Seja aprovado em um módulo (aulas + projeto + caso + prova) para desbloquear o certificado.</p></div>`;
}

/* ---------- Dados ---------- */
function renderData(){
  $("data").innerHTML = `<div class="grid2">
   <div class="card"><h3 style="margin-top:0">Plano de estudos</h3><label>Horas por semana disponíveis</label><input type="number" id="hpw" min="1" max="60" value="${S.prefs.hoursPerWeek}">
    <div id="plan" style="margin-top:12px"></div></div>
   <div class="card"><h3 style="margin-top:0">Conta</h3>${PA.account?`<p>Conectado como <b>${esc(PA.account.email)}</b>. Seu progresso é salvo na nuvem e aparece em qualquer computador ou celular em que você entrar.</p><p class="small" id="syncInfo">${esc(PA.syncInfo||"")}</p><p><button class="secondary" id="logout">Sair da conta</button></p>`:PA.cloudEnabled?`<p class="muted">Você está usando sem conta: o progresso fica só neste navegador.</p><p><button id="login">Entrar ou criar conta</button></p>`:`<p class="muted">Login ainda não configurado nesta instalação. O progresso fica só neste navegador.</p>`}</div>
   <div class="card"><h3 style="margin-top:0">Backup do progresso</h3><p class="muted">${PA.account?"Além da nuvem, você pode guardar uma cópia em arquivo.":"Sem conta, o progresso fica só neste navegador. Exporte com frequência, principalmente antes de trocar de computador ou limpar o navegador."}</p>
    <p><button id="exp">Exportar progresso (.json)</button></p><p><label class="small">Importar de um arquivo exportado</label><input type="file" id="imp" accept="application/json"></p>
    <p><button class="ghost" id="reset">Apagar todo o progresso</button></p></div></div>`;
  const plan=()=>{ const h=S.prefs.hoursPerWeek; let acc=0, d=new Date(); $("plan").innerHTML=`<table style="width:100%;font-size:13px;border-collapse:collapse">${C.map(m=>{ let left=0; if(!M(m.id).approved){ m.lessons.forEach(l=>{ if(!lessonDone(m,l)) left+=l.h; }); left+=Math.max(0,m.hours-m.lessons.reduce((a,l)=>a+l.h,0)); } acc+=left; const end=new Date(d.getTime()+acc/h*7*864e5); return `<tr><td style="padding:5px 0;border-bottom:1px solid var(--line)">${esc(m.name)}</td><td style="border-bottom:1px solid var(--line)">${left?Math.ceil(left/h)+" sem.":"✓"}</td><td style="text-align:right;border-bottom:1px solid var(--line)">${left?end.toLocaleDateString("pt-BR",{month:"short",year:"numeric"}):""}</td></tr>`; }).join("")}</table><p class="small">Previsão de término: ${new Date(d.getTime()+acc/h*7*864e5).toLocaleDateString("pt-BR")}</p>`; };
  plan(); $("hpw").oninput=e=>{ S.prefs.hoursPerWeek=Math.max(1,+e.target.value||1); save(); plan(); };
  $("exp").onclick=()=>download(`performance-academy-progresso-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify(S,null,1), "application/json");
  $("imp").onchange=e=>{ const f=e.target.files[0]; if(!f) return; f.text().then(t=>{ const s=JSON.parse(t); if(s.v!==2) throw 0; S=s; save("Progresso importado"); show("dashboard"); }).catch(()=>toast("Arquivo inválido")); };
  if($("logout")) $("logout").onclick=()=>PA.logout();
  if($("login")) $("login").onclick=()=>PA.showLogin();
  $("reset").onclick=()=>{ if(confirm("Apagar todo o progresso deste navegador? Exporte antes se quiser manter.")){ S=blank(); save("Progresso apagado"); show("dashboard"); } };
}

C.forEach(recomputeApproval);
show("dashboard");
};
