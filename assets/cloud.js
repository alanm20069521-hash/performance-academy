/* Performance Academy — conta e sincronização (Supabase).
   Sem configuração em assets/config.js, a plataforma funciona só no navegador, como antes. */
(function(){
"use strict";
const cfg = window.PA_CONFIG || {};
const KEY = "pa_state_v2", OWNER = "pa_owner", LOCAL_MODE = "pa_local_mode";
PA.cloudEnabled = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase && window.supabase.createClient);

let booted = false, ov = null, mode = "login";
function boot(){ if(booted){ location.reload(); return; } booted = true; hideOverlay(); PA.boot(); }
if(!PA.cloudEnabled){ boot(); return; }

const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth:{ persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } });
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const readLocal = () => { try{ const s=JSON.parse(localStorage.getItem(KEY)); return s && s.v===2 ? s : null; }catch(e){ return null; } };
const hasProgress = s => !!(s && (Object.keys(s.lessons||{}).length || Object.keys(s.modules||{}).length));
const hhmm = () => new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
const redirectTo = location.protocol.startsWith("http") ? location.origin + location.pathname : undefined;

/* ---------- Tela de login ---------- */
function overlay(){ if(!ov){ ov=document.createElement("div"); ov.className="auth-ov"; document.body.appendChild(ov); } return ov; }
function hideOverlay(){ if(ov){ ov.remove(); ov=null; } }
function msg(t, ok){ const m=ov && ov.querySelector("[data-msg]"); if(m){ m.className="auth-msg "+(ok?"ok":"bad"); m.textContent=t; } }
function busy(b){ ov && ov.querySelectorAll("button,input").forEach(e=>e.disabled=b); }
function traduz(e){ const t=(e&&e.message)||String(e);
  if(/Invalid login credentials/i.test(t)) return "E-mail ou senha incorretos.";
  if(/Email not confirmed/i.test(t)) return "Confirme seu e-mail pelo link que enviamos antes de entrar.";
  if(/already registered|already been registered/i.test(t)) return "Este e-mail já tem conta. Use Entrar ou Esqueci minha senha.";
  if(/Password should be at least|weak/i.test(t)) return "Senha fraca: use pelo menos 8 caracteres, misturando letras e números.";
  if(/rate limit|too many/i.test(t)) return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
  if(/Failed to fetch|NetworkError|network/i.test(t)) return "Sem conexão com o servidor. Verifique a internet.";
  return t; }

function render(m){
  mode = m || mode; const o = overlay();
  const brand = `<div class="brand" style="justify-content:center"><div class="logo">PA</div><div><b>Performance Academy</b><small>TRÁFEGO + AUTOMAÇÃO</small></div></div>`;
  if(mode==="loading"){ o.innerHTML=`<div class="auth-card">${brand}<p class="muted" style="text-align:center">Carregando sua conta…</p></div>`; return; }
  if(mode==="error"){ o.innerHTML=`<div class="auth-card">${brand}<h2>Não foi possível carregar seu progresso</h2><p class="auth-msg bad" data-msg></p><p><button data-retry>Tentar de novo</button></p><p class="small"><a href="#" data-offline>Continuar com o progresso deste navegador</a> (será enviado à nuvem quando a conexão voltar).</p></div>`; return; }
  if(mode==="newpass"){ o.innerHTML=`<div class="auth-card">${brand}<h2>Criar nova senha</h2><form data-form="newpass"><label>Nova senha</label><input type="password" name="pw" minlength="8" autocomplete="new-password" required><label>Repita a nova senha</label><input type="password" name="pw2" minlength="8" autocomplete="new-password" required><p class="auth-msg" data-msg></p><button type="submit">Salvar nova senha</button></form></div>`; return; }
  const isUp = mode==="signup", isForgot = mode==="forgot";
  o.innerHTML = `<div class="auth-card">${brand}
   ${isForgot?`<h2>Recuperar senha</h2><p class="small">Enviaremos um link para você criar uma nova senha.</p>`:`<div class="auth-tabs"><button type="button" class="${isUp?"":"on"}" data-mode="login">Entrar</button><button type="button" class="${isUp?"on":""}" data-mode="signup">Criar conta</button></div>`}
   <form data-form="${mode}">
    <label>E-mail</label><input type="email" name="email" autocomplete="email" required>
    ${isForgot?"":`<label>Senha</label><input type="password" name="pw" minlength="${isUp?8:1}" autocomplete="${isUp?"new-password":"current-password"}" required>`}
    ${isUp?`<label>Repita a senha</label><input type="password" name="pw2" minlength="8" autocomplete="new-password" required>`:""}
    <p class="auth-msg" data-msg></p>
    <button type="submit">${isUp?"Criar conta":isForgot?"Enviar link":"Entrar"}</button>
   </form>
   <p class="small">${isForgot?`<a href="#" data-mode="login">Voltar para Entrar</a>`:isUp?"":`<a href="#" data-mode="forgot">Esqueci minha senha</a>`}</p>
   <hr><p class="small">Prefere não criar conta? <a href="#" data-local>Usar só neste navegador</a> — o progresso não aparece em outros aparelhos.</p></div>`;
}
document.addEventListener("click", e=>{
  if(!ov || !ov.contains(e.target)) return;
  const t=e.target.closest("[data-mode],[data-local],[data-retry],[data-offline]"); if(!t) return; e.preventDefault();
  if(t.dataset.mode) render(t.dataset.mode);
  else if(t.hasAttribute("data-local")){ localStorage.setItem(LOCAL_MODE,"1"); localStorage.removeItem(OWNER); PA.account=null; boot(); }
  else if(t.hasAttribute("data-retry")) start();
  else if(t.hasAttribute("data-offline")){ pendingUpload=true; PA.account={email:user.email, id:user.id}; boot(); }
});
document.addEventListener("submit", async e=>{
  if(!ov || !ov.contains(e.target)) return; e.preventDefault();
  const f=e.target, kind=f.dataset.form, v=n=>(f.elements[n]&&f.elements[n].value||"").trim();
  if((kind==="signup"||kind==="newpass") && f.elements.pw.value!==f.elements.pw2.value){ msg("As senhas não conferem."); return; }
  busy(true); msg("Aguarde…", true);
  try{
    if(kind==="login"){ const {data,error}=await sb.auth.signInWithPassword({email:v("email"), password:f.elements.pw.value}); if(error) throw error; await afterLogin(data.user); return; }
    if(kind==="signup"){ const {data,error}=await sb.auth.signUp({email:v("email"), password:f.elements.pw.value, options:{emailRedirectTo:redirectTo}}); if(error) throw error;
      if(data.session){ await afterLogin(data.user); return; }
      busy(false); msg("Conta criada! Enviamos um link de confirmação para o seu e-mail. Abra o link e depois entre com sua senha.", true); return; }
    if(kind==="forgot"){ const {error}=await sb.auth.resetPasswordForEmail(v("email"), {redirectTo}); if(error) throw error; busy(false); msg("Se o e-mail tiver conta, você vai receber o link em alguns minutos (veja também o spam).", true); return; }
    if(kind==="newpass"){ const {data,error}=await sb.auth.updateUser({password:f.elements.pw.value}); if(error) throw error; history.replaceState(null,"",location.pathname); await afterLogin(data.user); return; }
  }catch(err){ busy(false); msg(traduz(err)); }
});

/* ---------- Progresso na nuvem ---------- */
let user = null, timer = null, pendingUpload = false, lastSynced = null;
function status(t){ PA.syncInfo=t; const el=document.getElementById("saveStatus"); if(el) el.textContent=t; const si=document.getElementById("syncInfo"); if(si) si.textContent=t; }
async function fetchRemote(){ const {data,error}=await sb.from("progress").select("state,updated_at").eq("user_id",user.id).maybeSingle(); if(error) throw error; return data; }
async function upload(state){
  const {error}=await sb.from("progress").upsert({user_id:user.id, state, updated_at:new Date().toISOString()}, {onConflict:"user_id"});
  if(error) throw error; lastSynced=state.savedAt||null; pendingUpload=false; status("Sincronizado na nuvem · "+hhmm());
}
async function flush(){ clearTimeout(timer); timer=null; if(!user||!pendingUpload) return; const s=readLocal(); if(!s) return;
  try{ await upload(s); }catch(e){ status("Salvo neste navegador · não sincronizado ("+traduz(e)+"). Tentaremos de novo."); } }

async function afterLogin(u){
  user=u; render("loading");
  let remote;
  try{ remote=await fetchRemote(); }catch(e){ render("error"); msg(traduz(e)); return; }
  const local=readLocal(), owner=localStorage.getItem(OWNER), rs=remote&&remote.state;
  let chosen;
  if(owner && owner!==u.id){ chosen = rs || null; }                       // progresso de outra pessoa neste navegador: não misturar
  else if(rs && hasProgress(local) && !owner && (rs.savedAt||"") < (local.savedAt||"")){ chosen = local; }  // primeiro login: leva o progresso local
  else if(rs && local && owner===u.id && (local.savedAt||"") > (rs.savedAt||"")){ chosen = local; }       // mudanças locais ainda não enviadas
  else chosen = rs || (owner===u.id||!owner ? local : null);
  if(local && chosen!==local && hasProgress(local) && owner!==u.id) localStorage.setItem("pa_state_v2_backup_"+Date.now(), JSON.stringify(local));
  if(chosen) localStorage.setItem(KEY, JSON.stringify(chosen)); else localStorage.removeItem(KEY);
  localStorage.setItem(OWNER, u.id); localStorage.removeItem(LOCAL_MODE);
  PA.account={email:u.email, id:u.id};
  if(chosen && chosen!==rs){ try{ await upload(chosen); }catch(e){ pendingUpload=true; } }
  else { lastSynced=rs&&rs.savedAt||null; status("Sincronizado na nuvem · "+hhmm()); }
  boot();
}

PA.onSave = () => { if(!user) return; pendingUpload=true; clearTimeout(timer); timer=setTimeout(flush, 1500); };
PA.logout = async () => { await flush(); await sb.auth.signOut(); [KEY, OWNER, LOCAL_MODE].forEach(k=>localStorage.removeItem(k)); location.reload(); };
PA.showLogin = () => { localStorage.removeItem(LOCAL_MODE); location.reload(); };

window.addEventListener("online", ()=>{ if(pendingUpload) flush(); });
document.addEventListener("visibilitychange", async ()=>{
  if(!user) return;
  if(document.visibilityState==="hidden"){ flush(); return; }
  if(pendingUpload) return;                                   // volta à aba: puxa mudanças feitas em outro aparelho
  try{ const r=await fetchRemote(); const s=r&&r.state; const l=readLocal();
    if(s && (s.savedAt||"") > ((l&&l.savedAt)||"") && s.savedAt!==lastSynced){ localStorage.setItem(KEY, JSON.stringify(s)); location.reload(); } }catch(e){}
});

sb.auth.onAuthStateChange((ev)=>{ if(ev==="PASSWORD_RECOVERY") setTimeout(()=>render("newpass"),0); });

async function start(){
  render("loading");
  if(/type=recovery/.test(location.hash)) return;            // onAuthStateChange mostra a tela de nova senha
  let session=null;
  try{ ({data:{session}} = await sb.auth.getSession()); }catch(e){}
  if(session && session.user){ await afterLogin(session.user); return; }
  if(localStorage.getItem(LOCAL_MODE)==="1"){ boot(); return; }
  render("login");
}
start();
})();
