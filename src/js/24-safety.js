/* ========== Safety net: daily automatic backups, error toast, "Report a problem" ========== */
Object.assign(EN,{ sf_report:'Report a problem', sf_report_s:'Tell Henry what went wrong', sf_what:'What happened? What did you expect?', sf_tech:'Add technical details (app version, phone, screen, recent errors – no money amounts or names)', sf_toast:'Something went wrong on this screen.',
 sf_auto:'Automatic backups on this device', sf_auto_s:'The app keeps a copy of your data from each of the last 7 days you used it. Use one if something went wrong.', sf_none:'No automatic backup yet – one is made each day you open the app.', sf_restore:'Restore', sf_confirm:'Replace everything on this device with the automatic backup from {d}? Today’s data is kept as a backup first.', sf_done:'Restored – reloading…', sf_subject:'Home Loan Planner – problem report' });
(function(){ const x=window.I18N12||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
const SNAPDB='thlp_snap';
function snapDb(){ return new Promise((res,rej)=>{ try{ const r=indexedDB.open(SNAPDB,1); r.onupgradeneeded=()=>r.result.createObjectStore('s',{keyPath:'day'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }catch(e){ rej(e); } }); }
function snapCollect(){ const o={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('thlp_')) o[k]=localStorage.getItem(k); } return o; }
async function snapSave(force){ try{ const db=await snapDb(), day=todayISO(), data=snapCollect(); if(Object.keys(data).length<3) return;
  const tx=db.transaction('s','readwrite'), st=tx.objectStore('s'); const have=await new Promise(r=>{ const q=st.get(day); q.onsuccess=()=>r(q.result); q.onerror=()=>r(null); });
  if(have&&!force) return; st.put({day,at:Date.now(),n:Object.keys(data).length,data});
  const keys=await new Promise(r=>{ const q=st.getAllKeys(); q.onsuccess=()=>r(q.result||[]); q.onerror=()=>r([]); }); keys.sort().slice(0,-7).forEach(k=>st.delete(k)); }catch(e){} }
async function snapList(){ try{ const db=await snapDb(); return await new Promise(r=>{ const q=db.transaction('s','readonly').objectStore('s').getAll(); q.onsuccess=()=>r((q.result||[]).sort((a,b)=>a.day<b.day?1:-1)); q.onerror=()=>r([]); }); }catch(e){ return []; } }
async function snapRestore(day,ask){ const all=await snapList(), s=day?all.find(x=>x.day===day):(all.find(x=>x.day<todayISO())||all[0]); if(!s) return false;
  if(ask&&!confirm(T('sf_confirm').replace('{d}',/^\d{4}-\d{2}-\d{2}$/.test(s.day)?fdateISO(s.day):s.day))) return false;
  try{ const db=await snapDb(); db.transaction('s','readwrite').objectStore('s').put({day:todayISO()+' (before restore)',at:Date.now(),n:0,data:snapCollect()}); }catch(e){}
  Object.keys(localStorage).filter(k=>k.startsWith('thlp_')).forEach(k=>localStorage.removeItem(k)); Object.entries(s.data).forEach(([k,v])=>localStorage.setItem(k,v)); return true; }
async function renderSnaps(){ const L=await snapList(), el=$('sf-snaps'); if(!el) return;
  el.innerHTML=L.length?L.map(s=>`<li class="info"><span class="e">🗂️</span><div><b>${esc(/^\d{4}-\d{2}-\d{2}$/.test(s.day)?fdateISO(s.day):s.day)}</b><span>${esc(new Date(s.at).toLocaleTimeString(LOC[LANG]||'en-GB',{hour:'2-digit',minute:'2-digit'}))}</span></div><button class="btn" data-snap="${esc(s.day)}">${esc(T('sf_restore'))}</button></li>`).join(''):`<li class="info"><span class="e">ℹ️</span><div>${esc(T('sf_none'))}</div></li>`; }
function platformName(){ return window.AndroidBridge?'Android app':window.desktop?'Windows app':(window.claude&&window.claude.use)?'Claude':isStandalone()?'Installed web app':'Website'; }
function techInfo(){ const E=(window.__ERRS||[]).slice(-6).map(x=>`- ${x.m} (${x.s}:${x.l}) ${x.v}`).join('\n');
  return ['App: Home Loan Planner '+(window.APP_VERSION||'web')+(window.APP_STORE?' ('+window.APP_STORE+')':''),'Where: '+platformName(),'Language: '+LANG,'Screen: '+curView()+' · '+innerWidth+'×'+innerHeight,'Device: '+navigator.userAgent.slice(0,160),'Time: '+new Date().toISOString(),'Recent errors:\n'+(E||'- none')].join('\n'); }
const contactMail=()=>($('ab-mail').getAttribute('href')||'').split('?')[0], contactWa=()=>$('ab-wa').getAttribute('href')||'';
function rpUpdate(){ const tech=$('rp9-tech').checked, body=$('rp9-what').value.trim()+(tech?'\n\n---\n'+techInfo():''), sub=T('sf_subject');
  $('rp9-pre').textContent=tech?techInfo():''; $('rp9-mail').href=contactMail()+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body); $('rp9-wa').href=contactWa()+'?text='+encodeURIComponent(sub+'\n'+body); }
function rpOpen(){ const s=$('setdlg'); if(s&&s.open) s.close(); rpUpdate(); $('rpdlg').showModal(); }
let ETN=0; function errToast(){ const t=$('errtoast'); if(!t||!window.__R) return; t.hidden=false; clearTimeout(ETN); ETN=setTimeout(()=>{ t.hidden=true; },12000); }
window.addEventListener('error',e=>{ if(/ResizeObserver|Script error/.test(e.message||'')) return; errToast(); });
window.addEventListener('unhandledrejection',()=>errToast());
const _v11r=renderV4; renderV4=function(){ _v11r(); if(curView()==='backup') renderSnaps(); };
document.addEventListener('input',e=>{ if(e.target.id==='rp9-what'||e.target.id==='rp9-tech'){ e.stopPropagation(); rpUpdate(); } },true);
document.addEventListener('change',e=>{ if(e.target.id==='rp9-tech'){ e.stopPropagation(); rpUpdate(); } },true);
document.addEventListener('click',e=>{ const t=e.target.closest('button,a')||e.target;
  if(t.id==='ab-report'||t.id==='et-report'){ $('errtoast').hidden=true; rpOpen(); return; } if(t.id==='et-x'){ $('errtoast').hidden=true; return; }
  if(t.dataset&&t.dataset.snap){ snapRestore(t.dataset.snap,true).then(ok=>{ if(ok){ $('sf-msg').textContent=T('sf_done'); setTimeout(()=>location.reload(),600); } }); return; } },true);
(async function(){ if(location.hash==='#restore-auto'){ history.replaceState(null,'','#home'); if(await snapRestore(null,false)){ location.reload(); return; } }
  setTimeout(()=>snapSave(false),4000); setInterval(()=>snapSave(true),15*60*1000); applyLang(); route(); })();
