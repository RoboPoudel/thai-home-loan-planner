
/* ========== v4: home & smart alerts, grouped navigation, contract check, family budget, backup, speed ========== */
Object.assign(EN,{
 ab_h:'About', ab_mail:'Email', hm_month:'a month', hm_next:'Next payment', hm_owed:'Owed now', hm_free:'Debt-free', hm_int:'Total interest', hm_notyet:'starts {d}',
 al_ok:'All good – nothing needs your attention right now.', al_pay:'Payment of {x} due {d}', al_pay_s:'Log it in the Tracker after you pay', al_log:'Log last month’s payment', al_log_s:'Keep the Tracker up to date to see if you’re ahead of plan',
 al_rate:'Your rate changes to {r} on {d}', al_rate_s:'New installment about {x}', al_promo:'Promotion ends {d} – ask for a retention rate now', al_promo_s:'Compare with refinancing: {x} could be saved', al_promo_s0:'Compare your bank’s offer with other banks',
 al_bank:'{b} could save you {x}', al_bank_s:'Compared with your current rate plan, before you sign', al_rates:'Bank rates were updated {d}', al_rates_s:'See what changed',
 al_dsr:'Your payments are over the bank’s debt-to-income limit', al_dsr_s:'See what it takes to get a yes', al_sav:'Savings goal is behind schedule', al_sav_s:'You reach it in {d} – after your target date',
 al_docs:'{n} documents still missing – transfer in {t} days', al_docs_s:'Collect them now so approval isn’t delayed', al_step:'Next step: {t}', al_step_s:'Due {d}', al_budget:'Household spending is more than income by {x} a month', al_budget_s:'Look at the Family budget', al_go:'Open',
 q_wiz:'Start here', q_pay:'Log a payment', q_banks:'Compare banks', q_offer:'Check an offer', q_contract:'Check a contract', q_report:'Bank-ready report', q_advisor:'Ask the advisor', q_backup:'Back up',
 ct_reading:'Reading {n} page(s)…', ct_done:'Done – read it together with the contract.', ct_fail:'Couldn’t read the pages – try clearer, flatter photos.', ct_noai:'Contract check works inside Claude.', ct_none:'Add at least one page.', ct_max:'Up to 8 pages.',
 ct_sum:'In short', ct_terms:'Key numbers', ct_rates:'Interest rates', ct_fees:'Fees and charges', ct_pen:'Early repayment', ct_ins:'Insurance', ct_obl:'What you must do', ct_risks:'Things to watch', ct_qs:'Questions to ask the bank before signing', ct_plan:'Compared with your plan', ct_use:'Use these rates in my plan', ct_lv:{high:'High',medium:'Medium',low:'Low'},
 fb_person:'Person {n}', fb_me:'Me', fb_name:'Who', fb_inc:'Income', fb_cats:[['food','Food & household'],['transport','Transport'],['school','School & children'],['health','Health'],['family','Family support / sending money home'],['other','Other']], fb_housing:'Housing (installment + living costs)', fb_debts:'Other debt payments',
 fb_tin:'Household income', fb_tout:'Spending', fb_left:'Left each month', fb_hpct:'Housing share of income', fb_pp:'Spending per person', fb_em:'Emergency fund', fb_emm:'{n} months', fb_good:'Comfortable – housing is {p} of household income and you save {x} a month.', fb_warn:'Tight – housing takes {p} of household income. Aim for under 35%.', fb_bad:'Spending is more than income by {x} a month – cut costs or lower the loan.',
 bk_ok:'Backup saved: {f}', bk_restored:'Restored – reloading…', bk_bad:'That isn’t a Home Loan Planner backup file.', bk_confirm:'Replace everything on this device with the backup from {d}?', bk_drive_ok:'Saved to Google Drive: {f}', bk_drive_none:'No backup found in Google Drive.', bk_drive_err:'Google Drive didn’t respond – try the file instead.', bk_lastt:'Last backup: {d}', bk_never:'No backup yet – save one now.', bk_wait:'Working…'
});
(function(){ const x=window.I18N4||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();

/* ---------- grouped navigation ---------- */
const GROUPS={home:['home'],plan:['loans','savings','plan','whatif','afford','stress','invest'],compare:['banks','area','refi','rentbuy'],buy:['costs','docs','journey','apply','contract'],own:['living','budget','tracker','progress'],tools:['advisor','share','summary','backup','report']};
const groupOf=v=>Object.keys(GROUPS).find(g=>GROUPS[g].includes(v))||'home';
const curView=()=>{ const el=document.querySelector('.view.on'); return el?el.id.slice(2):'home'; };
let GLAST=store.get('glast')||{};
function navUI(){
  const v=curView(), g=groupOf(v); if(g!=='home'){ GLAST[g]=v; store.set('glast',GLAST); }
  document.querySelectorAll('#groups a').forEach(a=>{ const gg=a.dataset.g; a.setAttribute('aria-current',gg===g?'true':'false'); a.setAttribute('href','#'+(GLAST[gg]||GROUPS[gg][0])); });
  const tabs=document.querySelector('nav.tabs'); tabs.hidden=g==='home';
  tabs.querySelectorAll('a').forEach(a=>{ const t=a.getAttribute('href').slice(1); a.hidden=!GROUPS[g].includes(t)||t==='report'; });
}

/* ---------- speed: views that are off screen are drawn when opened ---------- */
const LAZY_X=['whatif','journey','apply','advisor','tracker','refi','rentbuy','share'];
const _renderExtras=renderExtras; let xDirty=true;
renderExtras=function(){ if(LAZY_X.includes(curView())){ xDirty=false; return _renderExtras(); } xDirty=true; };
let rq=null; // coalesce bursts of typing into one redraw per frame
const _render4=render;
render=function(){ if(rq){ cancelAnimationFrame(rq); rq=null; } _render4(); try{ renderV4(); }catch(e){ console.error(e); } };
const _route4=route;
route=function(){ _route4(); navUI(); const v=curView(); if(xDirty&&LAZY_X.includes(v)){ xDirty=false; _renderExtras(); } if(['home','budget','backup','contract'].includes(v)) renderV4(); window.scrollTo(0,0); };
window.removeEventListener('hashchange',_route4); window.addEventListener('hashchange',route);

/* ---------- home & smart alerts ---------- */
function nextPayment(){
  const R=window.__R, S=R.S, start=$('start').value||'2027-01', day=Math.min(28,Math.max(1,Math.round(num('payday'))||1)), k=monthIndex(start);
  if(k>S.count) return null; let n=Math.max(1,k); const t=new Date(); if(k>=1&&t.getDate()>day) n=k+1; if(n>S.count) return null;
  return {k:n,date:addMonthsISO(start,n-1,day),amt:S.rows[n-1]?S.rows[n-1].paid:S.first,started:k>=1};
}
function smartAlerts(){
  const R=window.__R, P=R.P, S=R.S, start=$('start').value||'2027-01', day=Math.min(28,Math.max(1,Math.round(num('payday'))||1)), k=monthIndex(start), out=[];
  const np=nextPayment(); if(np){ const d=dayDiff(np.date); if(d>=0&&d<=7) out.push({lv:'warn',e:'💳',t:T('al_pay').replace('{x}',fm(np.amt)).replace('{d}',fdateISO(np.date)),s:T('al_pay_s'),go:'#tracker'}); }
  if(k>=2&&k-1<=S.count&&ACT[k-1]==null&&Object.keys(ACT).length) out.push({lv:'info',e:'📝',t:T('al_log'),s:T('al_log_s'),go:'#tracker'});
  if(P.rmode!=='fixed'&&P.steps){ mergeSteps(P.steps).filter(s=>s.from>1).forEach(s=>{ const d=addMonthsISO(start,(s.from-1)*12,day), n=dayDiff(d); const row=S.rows[(s.from-1)*12];
    if(n>=0&&n<=60) out.push({lv:'warn',e:'📈',t:T('al_rate').replace('{r}',pc(s.rate)).replace('{d}',fdateISO(d)),s:row?T('al_rate_s').replace('{x}',fm(row.sched)):'',go:'#plan'}); });
    const pe=P.rmode==='bank'?4:(mergeSteps(P.steps).find(s=>s.from>1)||{}).from;
    if(pe){ const end=addMonthsISO(start,(pe-1)*12,day), n=dayDiff(end); if(n>=0&&n<=120){ let sv=0; try{ const best=[...R.BR].sort((a,b)=>a.tot-b.tot)[0]; sv=refiCompare(P,{at:(pe-1)*12,retRate:0,retFee:0,bank:best.bk,penPct:.03,penYears:3,regPct:.01,other:3000,topAmt:0,topRate:.065,topYears:10}).refi.save; }catch(e){}
      out.push({lv:'warn',e:'⏰',t:T('al_promo').replace('{d}',fdateISO(end)),s:sv>0?T('al_promo_s').replace('{x}',fm(sv)):T('al_promo_s0'),go:'#refi'}); } } }
  if(k<1){ const best=[...R.BR].sort((a,b)=>a.tot-b.tot)[0]; const diff=R.B0.tint-best.tot; if(best&&diff>20000&&!(P.rmode==='bank'&&BANKS[BANK]===best.bk)) out.push({lv:'good',e:'🏦',t:T('al_bank').replace('{b}',best.bk.n).replace('{x}',fm(diff)),s:T('al_bank_s'),go:'#banks'}); }
  if(window.__ratesHow==='live'&&dayDiff(RATES_DATE)>=-14) out.push({lv:'info',e:'🔄',t:T('al_rates').replace('{d}',fdateISO(RATES_DATE)),s:T('al_rates_s'),go:'#banks'});
  if(R.inc&&R.dsrv>R.lim) out.push({lv:'bad',e:'⚠️',t:T('al_dsr'),s:T('al_dsr_s'),go:'#afford'});
  if(k<1){ const by=$('sv-by').value; if(by&&num('sv-month')){ const now=new Date(), mby=((+by.slice(0,4))*12+(+by.slice(5,7)-1))-(now.getFullYear()*12+now.getMonth()); const sp=savingsPlan({target:svTarget(),have:num('sv-have'),monthly:num('sv-month'),rate:num('sv-rate')/100,months:mby>0?mby:0});
    if(sp.need>0&&sp.months!=null&&mby>0&&sp.months>mby) out.push({lv:'warn',e:'💰',t:T('al_sav'),s:T('al_sav_s').replace('{d}',new Date(now.getFullYear(),now.getMonth()+sp.months,1).toLocaleDateString(LOC[LANG]||'en-GB',{month:'short',year:'numeric'})),go:'#savings'}); } }
  const td=$('tdate').value; if(td&&!JDONE.transfer){ const n=dayDiff(td); const at=$('atype').value, miss=DOCS.map((d,i)=>[d,i]).filter(([d,i])=>d[0]!=='h'&&d[0].includes(at)&&!DOCDONE[i]).length;
    if(n>=0&&n<=30&&miss) out.push({lv:'warn',e:'📁',t:T('al_docs').replace('{n}',miss).replace('{t}',n),s:T('al_docs_s'),go:'#docs'});
    const nx=journeyDates(td,start).find(j=>!JDONE[j.key]); if(nx){ const n2=dayDiff(nx.date); if(n2>=-7&&n2<=14) out.push({lv:'info',e:'🗓️',t:T('al_step').replace('{t}',jrTxt(nx.key)[0]),s:T('al_step_s').replace('{d}',fdateISO(nx.date)),go:'#journey'}); } }
  const fb=budgetCalc(); if(fb&&fb.left<0) out.push({lv:'bad',e:'👪',t:T('al_budget').replace('{x}',fm(-fb.left)),s:T('al_budget_s'),go:'#budget'});
  const rank={bad:0,warn:1,info:2,good:3}; return out.sort((a,b)=>rank[a.lv]-rank[b.lv]);
}
function renderHome(){
  const R=window.__R, S=R.S, d=progressData(), np=nextPayment(), al=smartAlerts();
  $('hm-hello').textContent=curLoan().name; $('hm-loan').textContent=fm(S.first)+' '+CURR+' '+T('hm_month');
  ring('hm-ring',d.paid); $('hm-ring-t').innerHTML=`<div>${pc(d.paid,0)}<small>${esc(T('pg_paid'))}</small></div>`;
  tiles('hm-tiles',[{k:T('hm_next'),v:np?fdateISO(np.date):'–',s:np?fm(np.amt):''},{k:T('hm_owed'),v:fm(d.tr.logged?d.tr.bal:(np&&np.started?balAfter(S,np.k-1):S.L))},{k:T('hm_free'),v:d.free},{k:T('hm_int'),v:fm(S.tint)}]);
  $('alerts').innerHTML=al.length?al.map(a=>`<li class="${a.lv}"><span class="e">${a.e}</span><div><b>${esc(a.t)}</b>${a.s?`<span>${esc(a.s)}</span>`:''}</div>${a.go?`<a href="${a.go}">${esc(T('al_go'))} →</a>`:''}</li>`).join(''):`<li class="good"><span class="e">✅</span><div><b>${esc(T('al_ok'))}</b></div></li>`;
  const n=al.filter(a=>a.lv==='bad'||a.lv==='warn').length, dot=$('g-alerts'); dot.hidden=!n; dot.textContent=n;
  const Q=[['🧭','q_wiz','#wiz'],['💳','q_pay','#tracker'],['🏦','q_banks','#banks'],['📷','q_offer','#banks'],['📄','q_contract','#contract'],['🖨️','q_report','#report'],['✦','q_advisor','#advisor'],['💾','q_backup','#backup']];
  $('quick').innerHTML=Q.map(([e,k,h])=>h==='#wiz'?`<button data-q="wiz"><span>${e}</span>${esc(T(k))}</button>`:`<a href="${h}"${k==='q_offer'?' data-q="offer"':''}><span>${e}</span>${esc(T(k))}</a>`).join('');
  const pts=r=>{const a=[[0,S.L]];for(let y=1;y<=Math.ceil(R.B0.count/12);y++)a.push([y,balAfter(r,y*12)]);return a;};
  lineChart('ch-home',[{pts:pts(R.B0),color:'var(--chart-2)',dash:true,w:2},{pts:pts(S),color:'var(--accent)',fill:true}],{label:T('bal')});
}

/* ---------- family budget ---------- */
let FBP=store.get('fb_people');
function fbPeople(){ if(!Array.isArray(FBP)||!FBP.length) FBP=[{l:T('fb_me'),v:num('inc')},{l:T('fb_person').replace('{n}',2),v:num('coinc')}]; return FBP; }
const FB_DEF={food:15000,transport:5000,school:3000,health:2000,family:0,other:5000};
function budgetCalc(){
  if(!window.__R) return null; const R=window.__R, ppl=fbPeople(), inc=ppl.reduce((s,p)=>s+(parseFloat(p.v)||0),0)*incFX();
  const fv=k=>{ const el=document.getElementById('fb-'+k); const v=el?el.value:(store.get('v4_fb-'+k)??(k==='size'?4:k==='emerg'?0:FB_DEF[k])); return parseFloat(v)||0; };
  const cats=T('fb_cats').map(([k])=>[k,fv(k)]), lv=livingCalc(), housing=R.S.first+lv.month, debts=R.debts, spend=cats.reduce((s,[,v])=>s+v,0)+housing+debts;
  return {inc,cats,housing,debts,spend,left:inc-spend,hp:inc?housing/inc:0,size:Math.max(1,Math.round(fv('size'))||1),em:fv('emerg')};
}
function renderBudget(){
  const ppl=fbPeople();
  if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#fb-people')){} else
  $('fb-people').innerHTML=ppl.map((p,i)=>`<div class="prow"><input data-fbl="${i}" value="${esc(p.l)}" aria-label="${esc(T('fb_name'))}" maxlength="30"><input data-fbv="${i}" type="number" step="1000" value="${p.v||0}" aria-label="${esc(T('fb_inc'))}"><button class="x" data-fbdel="${i}" aria-label="Delete">×</button></div>`).join('');
  if($('fb-cats').dataset.l!==LANG) $('fb-cats').dataset.l=LANG, $('fb-cats').innerHTML=T('fb_cats').map(([k,l])=>`<div class="field"><label for="fb-${k}">${esc(l)}</label><input id="fb-${k}" type="number" step="500" value="${store.get('v4_fb-'+k)??FB_DEF[k]}"></div>`).join('');
  const b=budgetCalc(), bn=$('fb-banner');
  if(b.left<0){ bn.className='banner bad'; bn.textContent=T('fb_bad').replace('{x}',fm(-b.left)); } else if(b.hp>.35){ bn.className='banner warn'; bn.textContent=T('fb_warn').replace('{p}',pc(b.hp,0)); } else { bn.className='banner good'; bn.textContent=T('fb_good').replace('{p}',pc(b.hp,0)).replace('{x}',fm(b.left)); }
  tiles('fb-tiles',[{k:T('fb_tin'),v:fm(b.inc)},{k:T('fb_tout'),v:fm(b.spend)},{k:T('fb_left'),v:fm(b.left),good:b.left>=0},{k:T('fb_hpct'),v:pc(b.hp,0)},{k:T('fb_pp'),v:fm(b.spend/b.size)},{k:T('fb_em'),v:b.spend?T('fb_emm').replace('{n}',(b.em/b.spend).toFixed(1)):'–'}]);
  const names=Object.fromEntries(T('fb_cats')), cols=['var(--warn)','var(--chart-3)','var(--good)','var(--bad)','var(--chart-2)','var(--muted)'];
  barChart('ch-budget',[{l:T('fb_housing'),v:b.housing,c:'var(--accent)'},...b.cats.map(([k,v],i)=>({l:names[k],v,c:cols[i]})),{l:T('fb_debts'),v:b.debts,c:'var(--bad)'}].filter(x=>x.v>0),{horizontal:true,label:T('fb_c')});
}

/* ---------- contract check ---------- */
let CTF=[], CTR=store.get('contract');
function ctThumbs(){ $('ct-thumbs').innerHTML=CTF.map(f=>`<img src="${f.u}" alt="">`).join(''); }
async function ctRun(){
  const msg=$('ct-msg'); if(!CTF.length){ msg.textContent=T('ct_none'); return; }
  const sample=(window.claude&&window.claude.use)?await window.claude.use('sample'):null; if(!sample){ msg.textContent=T('ct_noai'); return; }
  msg.textContent=T('ct_reading').replace('{n}',CTF.length);
  try{
    const R=window.__R, P=R.P, plan=P.rmode==='fixed'?pc(P.frate)+' fixed':(P.steps||[]).map(s=>'year '+s.from+': '+pc(s.rate)).join(', ');
    const langName={en:'English',th:'Thai',my:'Burmese',ne:'Nepali',hi:'Hindi',vi:'Vietnamese',zh:'Simplified Chinese',ja:'Japanese'}[LANG]||'English';
    const prompt=`These photos are the pages of a home-loan contract or loan approval letter (often in Thai). Read every page carefully and explain it for an ordinary borrower. Write all text values in ${langName}, short and plain. Reply with ONLY a JSON object:
{"summary": 2-3 sentences, "loan_amount": number or null, "term_years": number or null, "rates": [{"period": e.g. "Year 1", "rate": e.g. "2.50%" or "MRR-1.5%"}], "fees": [{"name": str, "amount": str}], "penalty": early-repayment penalty in one sentence or null, "insurance": required insurance in one sentence or null, "obligations": [things the borrower must do], "risks": [{"level": "high"|"medium"|"low", "clause": what the contract says, "why": why it matters, "ask": what to ask or negotiate}], "questions": [3-6 questions to ask the bank before signing], "vs_plan": one or two sentences comparing with the borrower's plan, "year_rates": [year1 %, year2 %, year3 %, after %] as numbers if they can be worked out (use MRR ${pc((BANKS.find(b=>b.mrr)||{mrr:.07}).mrr)} if only MRR-based) else null}
The borrower's plan: loan ${fm(R.S.L)} ${CURR}, ${P.years} years, rates ${plan}. Do not invent anything you cannot read; say "not stated".`;
    const res=await sample(prompt,{images:CTF.map(f=>f.b),cache:false,modelTier:'complex'});
    const m=(res.text||'').match(/\{[\s\S]*\}/); if(!m) throw 0; CTR=JSON.parse(m[0]); CTR.at=Date.now(); store.set('contract',CTR); msg.textContent=T('ct_done'); renderContract();
  }catch(e){ msg.textContent=e&&e.code==='not_granted'?T('ct_noai'):e&&e.code==='rate_limited'?T('ai_busy'):T('ct_fail'); }
}
function renderContract(){
  const el=$('ct-out'); if(!CTR){ el.innerHTML=''; return; } const c=CTR, li=a=>(a||[]).map(x=>`<li>${esc(x)}</li>`).join(''), lv=T('ct_lv');
  const sec=(h,body)=>body?`<div class="panel ctsec"><h2>${esc(h)}</h2>${body}</div>`:'';
  el.innerHTML=sec(T('ct_sum'),`<p>${esc(c.summary||'')}</p>${c.vs_plan?`<p class="hint" style="margin-top:8px"><b>${esc(T('ct_plan'))}:</b> ${esc(c.vs_plan)}</p>`:''}${Array.isArray(c.year_rates)&&c.year_rates.filter(x=>typeof x==='number').length===4?`<p style="margin-top:10px"><button class="btn solid" id="ct-use">${esc(T('ct_use'))}</button></p>`:''}`)
   +sec(T('ct_terms'),`<dl class="kv num">${c.loan_amount?`<dt>${esc(T('sm_loan'))}</dt><dd>${fm(+c.loan_amount)}</dd>`:''}${c.term_years?`<dt>${esc(T('sm_term'))}</dt><dd>${esc(c.term_years)}</dd>`:''}${(c.rates||[]).map(r=>`<dt>${esc(r.period)}</dt><dd>${esc(r.rate)}</dd>`).join('')}</dl>`)
   +sec(T('ct_fees'),(c.fees||[]).length?`<ul>${(c.fees||[]).map(f=>`<li>${esc(f.name)}: <b>${esc(f.amount)}</b></li>`).join('')}</ul>`:'')
   +sec(T('ct_pen'),c.penalty?`<p>${esc(c.penalty)}</p>`:'')+sec(T('ct_ins'),c.insurance?`<p>${esc(c.insurance)}</p>`:'')
   +sec(T('ct_obl'),(c.obligations||[]).length?`<ul>${li(c.obligations)}</ul>`:'')
   +sec(T('ct_risks'),(c.risks||[]).map(r=>`<div class="risk ${['high','medium','low'].includes(r.level)?r.level:'medium'}"><b>${esc(lv[r.level]||'')} · ${esc(r.clause||'')}</b><span>${esc(r.why||'')}</span>${r.ask?`<span>→ ${esc(r.ask)}</span>`:''}</div>`).join(''))
   +sec(T('ct_qs'),(c.questions||[]).length?`<ul>${li(c.questions)}</ul>`:'');
}

/* ---------- backup & restore ---------- */
function blobToB64(b){ return new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(String(r.result).split(',')[1]||''); r.onerror=()=>res(''); r.readAsDataURL(b); }); }
function b64ToBlob(s,type){ const bin=atob(s), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return new Blob([u],{type}); }
async function makeBackup(){
  saveLoans(); const d={app:'Home Loan Planner',v:1,at:new Date().toISOString(),ls:{},vault:[]};
  for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('thlp_')&&k!=='thlp_rates') d.ls[k]=localStorage.getItem(k); }
  if(VDB){ const all=await new Promise(res=>{ const q=vtx('readonly').getAll(); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); });
    for(const f of all) d.vault.push({loan:f.loan,doc:f.doc,name:f.name,type:f.type,at:f.at,b64:await blobToB64(f.blob)}); }
  store.set('lastbackup',d.at); return JSON.stringify(d);
}
async function restoreBackup(text){
  let d; try{ d=JSON.parse(text); }catch(e){} if(!d||d.app!=='Home Loan Planner'||!d.ls){ $('bk-msg').textContent=T('bk_bad'); return; }
  if(!confirm(T('bk_confirm').replace('{d}',new Date(d.at).toLocaleString(LOC[LANG]||'en-GB')))) return;
  Object.keys(localStorage).filter(k=>k.startsWith('thlp_')&&k!=='thlp_rates').forEach(k=>localStorage.removeItem(k));
  Object.entries(d.ls).forEach(([k,v])=>{ if(k.startsWith('thlp_')) localStorage.setItem(k,v); });
  if(VDB){ await new Promise(res=>{ const q=vtx('readwrite').clear(); q.onsuccess=res; q.onerror=res; });
    for(const f of d.vault||[]) await new Promise(res=>{ const q=vtx('readwrite').add({loan:f.loan,doc:f.doc,name:f.name,type:f.type,at:f.at,blob:b64ToBlob(f.b64,f.type)}); q.onsuccess=res; q.onerror=res; }); }
  $('bk-msg').textContent=T('bk_restored'); setTimeout(()=>location.reload(),600);
}
let MCP=null;
function findDeep(o,test,seen=new Set()){ if(o==null||typeof o!=='object'||seen.has(o)) return null; seen.add(o); if(test(o)) return o; for(const v of Object.values(o)){ const r=findDeep(v,test,seen); if(r) return r; } return null; }
async function driveSave(){ const txt=await makeBackup(), title='Home Loan Planner backup '+new Date().toISOString().slice(0,16).replace('T',' ').replace(':','')+'.json';
  try{ await MCP.callTool('Google Drive','create_file',{title,textContent:txt,contentMimeType:'application/json',disableConversionToGoogleType:true}); $('bk-msg').textContent=T('bk_drive_ok').replace('{f}',title); renderBackup(); }catch(e){ $('bk-msg').textContent=T('bk_drive_err'); } }
async function driveLoad(){
  try{ const r=await MCP.callTool('Google Drive','search_files',{query:"title contains 'Home Loan Planner backup' and trashed = false",orderBy:'modifiedTime desc',pageSize:5,excludeContentSnippets:true});
    let p=r&&r.payload!==undefined?r.payload:r; if(typeof p==='string'){ try{ p=JSON.parse(p); }catch(e){} }
    const list=findDeep(p,o=>Array.isArray(o)&&o.length&&o[0]&&typeof o[0]==='object'&&'id' in o[0]); const f=list&&list[0];
    if(!f){ $('bk-msg').textContent=T('bk_drive_none'); return; }
    const dl=await MCP.callTool('Google Drive','download_file_content',{fileId:f.id}); let q=dl&&dl.payload!==undefined?dl.payload:dl; let text=null;
    const tryText=s=>{ if(typeof s!=='string') return null; if(s.trim().startsWith('{')&&s.includes('Home Loan Planner')) return s; try{ const t=decodeURIComponent(escape(atob(s.replace(/\s/g,'')))); if(t.includes('Home Loan Planner')) return t; }catch(e){} return null; };
    text=tryText(q); if(!text&&q&&typeof q==='object'){ const walk=o=>{ for(const v of Object.values(o)){ if(text) return; if(typeof v==='string') text=tryText(v); else if(v&&typeof v==='object') walk(v); } }; walk(q); }
    if(!text){ $('bk-msg').textContent=T('bk_drive_err'); return; } restoreBackup(text);
  }catch(e){ $('bk-msg').textContent=T('bk_drive_err'); } }
function renderBackup(){ const l=store.get('lastbackup'); $('bk-last').textContent=l?T('bk_lastt').replace('{d}',new Date(l).toLocaleString(LOC[LANG]||'en-GB',{dateStyle:'medium',timeStyle:'short'})):T('bk_never'); }

/* ---------- wiring ---------- */
function renderV4(){ if(!window.__R) return; const v=curView();
  if(v==='home') renderHome(); else { const al=smartAlerts(), n=al.filter(a=>a.lv==='bad'||a.lv==='warn').length, dot=$('g-alerts'); dot.hidden=!n; dot.textContent=n; }
  if(v==='budget') renderBudget(); if(v==='contract') renderContract(); if(v==='backup') renderBackup(); }
// the advisor also knows the contract check
const _aiContext=aiContext; aiContext=function(){ let s=_aiContext(); if(CTR) s+=`\nCONTRACT CHECK (AI reading of the user's contract photos): ${JSON.stringify({summary:CTR.summary,rates:CTR.rates,fees:CTR.fees,penalty:CTR.penalty,risks:(CTR.risks||[]).map(r=>r.clause)}).slice(0,1500)}`;
  const b=budgetCalc(); if(b) s+=`\nHOUSEHOLD BUDGET: income ${fm(b.inc)}, spending ${fm(b.spend)}, left ${fm(b.left)}, housing ${pc(b.hp,0)} of income, ${b.size} people`; return s; };
document.addEventListener('input',e=>{ const t=e.target;
  if(t.dataset.fbl!=null){ FBP[+t.dataset.fbl].l=t.value; store.set('fb_people',FBP); return; }
  if(t.dataset.fbv!=null){ FBP[+t.dataset.fbv].v=parseFloat(t.value)||0; store.set('fb_people',FBP); renderBudget(); return; }
  if(/^fb-/.test(t.id)){ store.set('v4_'+t.id,t.value); renderBudget(); }
},true);
document.addEventListener('change',async e=>{ const t=e.target;
  if(t.id==='ct-file'&&t.files){ for(const f of [...t.files]){ if(CTF.length>=8){ $('ct-msg').textContent=T('ct_max'); break; } const b=await shrinkImage(f); CTF.push({b,u:URL.createObjectURL(b)}); } t.value=''; ctThumbs(); return; }
  if(t.id==='bk-file'&&t.files&&t.files[0]){ restoreBackup(await t.files[0].text()); t.value=''; }
});
document.addEventListener('click',async e=>{ const t=e.target.closest('button,a')||e.target;
  if(t.dataset&&t.dataset.q==='wiz'){ WZ=0; wzRender(); $('wizdlg').showModal(); return; }
  if(t.dataset&&t.dataset.q==='offer'){ setTimeout(()=>{ const p=$('scanpanel'); if(p) p.scrollIntoView({behavior:'smooth'}); },60); return; }
  if(t.id==='fb-addp'){ fbPeople().push({l:T('fb_person').replace('{n}',FBP.length+1),v:0}); store.set('fb_people',FBP); $('fb-people').innerHTML=''; renderBudget(); return; }
  if(t.dataset&&t.dataset.fbdel!=null){ FBP.splice(+t.dataset.fbdel,1); store.set('fb_people',FBP); renderBudget(); return; }
  if(t.id==='ct-clear'){ CTF.forEach(f=>URL.revokeObjectURL(f.u)); CTF=[]; ctThumbs(); $('ct-msg').textContent=''; return; }
  if(t.id==='ct-run'){ ctRun(); return; }
  if(t.id==='ct-use'&&CTR&&CTR.year_rates){ const y=CTR.year_rates; $('rmode').value='steps'; STEPS=[{from:1,rate:y[0]},{from:2,rate:y[1]},{from:3,rate:y[2]},{from:4,rate:y[3]}]; stepsUI(); WI=null; render(); location.hash='#plan'; return; }
  if(t.id==='bk-save'){ $('bk-msg').textContent=T('bk_wait'); const txt=await makeBackup(), f='home-loan-planner-backup-'+new Date().toISOString().slice(0,10)+'.json'; try{ await saveFile(new Blob([txt],{type:'application/json'}),f); $('bk-msg').textContent=T('bk_ok').replace('{f}',f); }catch(err){ $('bk-msg').textContent=''; } renderBackup(); return; }
  if(t.id==='bk-dsave'&&MCP){ $('bk-msg').textContent=T('bk_wait'); driveSave(); return; }
  if(t.id==='bk-dload'&&MCP){ $('bk-msg').textContent=T('bk_wait'); driveLoad(); return; }
});
(async function(){
  if(window.APP_STORE==='play'){ const ins=$('ins'); if(ins) new MutationObserver(()=>{ ins.querySelectorAll('.bc').forEach(c=>{ const l=c.querySelector('a'); if(l&&l.getAttribute('href')===APP_LINKS.releases) c.remove(); }); }).observe(ins,{childList:true}); }
  ['size','emerg'].forEach(k=>{ const v=store.get('v4_fb-'+k); if(v!=null) $('fb-'+k).value=v; });
  if(!location.hash||location.hash==='#') history.replaceState(null,'',location.pathname+location.search+'#home');
  route(); applyLang();
  setTimeout(()=>{ const sp=$('splash'); if(sp){ sp.classList.add('out'); setTimeout(()=>sp.remove(),500); } },1300);
  if(window.claude&&window.claude.use){ try{ MCP=await window.claude.use('mcp'); }catch(e){} $('bk-drive').hidden=!MCP; }
})();
