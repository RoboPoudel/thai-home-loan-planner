
/* ========== v7: family sync, app lock, bank applications, yearly statement, MRTA vs life, schemes, co-borrower split, sell & upgrade ========== */
Object.assign(EN,{
 t_sync:'Family sync', t_lock:'App lock', t_apps:'Applications', t_stmt:'Yearly statement', t_mrta:'MRTA vs life', t_schemes:'Gov. schemes', t_split:'Who paid what', t_upgrade:'Sell & upgrade', cancel:'Cancel',
 fs_what:['All loans and rate plans','Payments logged in the Tracker','Savings, budget, home care, debts and other planners','Not shared: document photos, language, PIN'], fs_made:'Link ready – {n} KB.', fs_bad:'That code isn’t a Home Loan Planner share code.', fs_conf:'Replace the plan on this device with the one from {b} ({d})?', fs_done:'Imported – reloading…', fs_none:'Nothing shared yet.', fs_sent:'Sent to family at {t}.', fs_from:'Family plan from {b}, {t}.', fs_newer:'{b} changed the family plan ({t}).', fs_load:'Load it', fs_err:'Sync isn’t available right now.', fs_ro:'You can see the family plan but not change it – ask the owner to make you a Contributor.', fs_me:'Me',
 lk_short:'Use 4 to 8 digits.', lk_diff:'The two PINs are different.', lk_set_ok:'App lock is on.', lk_wrong:'Wrong PIN.', lk_wait:'Too many tries – wait {n} seconds.', lk_reset:'Erase ALL data on this device and remove the PIN? This cannot be undone – restore from a backup afterwards.', lk_old:'Enter your current PIN first.', lk_bio_fail:'Fingerprint didn’t work – use your PIN.', lk_bio_on:'Fingerprint unlock is on.',
 ap_stages:['Getting documents ready','Applied','Appraisal done','Approved – offer received','Contract signed','Declined / withdrawn'], ap_none:'No applications yet – add each bank you apply to.', ap_3y:'3-year cost', ap_tint:'Total interest', ap_inst:'First installment', ap_best:'Best offer', ap_use:'Use this offer', ap_used:'Offer rates and amount put in your plan.', ap_exp:'Offer from {b} expires {d}', ap_exp_s:'Decide or ask for an extension', ap_idle:'No news from {b} for {n} days', ap_idle_s:'Call your loan officer',
 st_title:'Home loan statement {y}', st_open:'Balance on 1 January', st_close:'Balance on 31 December', st_paid:'Total paid', st_prin:'Principal paid', st_intp:'Interest paid', st_extra:'Extra payments', st_ded:'Interest you can deduct', st_tax:'Estimated tax saved', st_month:'Month', st_pay:'Payment', st_bal:'Balance', st_log:'logged', st_plan:'planned', st_none:'No payments in this year.', st_gen:'Made with Home Loan Planner on {d}',
 mr_cost:'Real cost of MRTA', mr_lcost:'Real cost of term life', mr_save:'Rate discount saves', mr_fint:'Interest on the financed premium', mr_ltax:'Tax saved on life premiums', mr_left:'Family gets after year {n}', mr_better_l:'Term life is cheaper by about {x} and pays your family, not the bank. Ask the bank for the loan without MRTA if the discount is small.', mr_better_m:'MRTA works out cheaper by about {x} thanks to the rate discount – but its cover shrinks and pays only the bank.', mr_close:'They cost about the same – term life still gives your family more cover.',
 sc_yes:'You qualify', sc_maybe:'Check with the bank', sc_no:'Not for you', sc_info:'Good to know', sc_until:'until {d}', sc_save:'Saves you about {x}', sc_src:'Source', sc_asof:'Scheme details as of {d}. Rules change – confirm with the bank or land office.', sc_try:'Try these rates in my plan',
 sc_fee_t:'Transfer and mortgage fees cut to 0.01%', sc_fee_d:'Transfer fee 2% → 0.01% and mortgage fee 1% → 0.01% when the price, the official value and the loan are each 7 million baht or less. Thai individual buyers only, transfer and mortgage registered on the same day.', sc_fee_why_p:'The price is over 7 million.', sc_fee_why_l:'The loan is over 7 million.', sc_fee_why_n:'Only Thai citizens get this cut.', sc_fee_why_d:'Your transfer date is after the scheme ends.',
 sc_ltv_t:'Borrow up to 100% of the home’s value (LTV easing)', sc_ltv_d:'The Bank of Thailand lets banks lend up to 100% for all home loans, including second homes and homes of 10 million or more, for contracts signed by the end date. Each bank still decides how much to lend you.',
 sc_ghb_t:'GH Bank “Home loan for everyone PLUS” (บ้านคนละหลัง PLUS)', sc_ghb_d:'Special GH Bank rates: years 1–2 from {r1}, year 3 {r3}, years 4–5 {r4}, then MRR-2% to year 7 (regular-income group). Up to 40 years. Get a participation code in LINE “GHB Buddy”, then apply at any GH Bank branch. Open until the end date or until the 50,000-million-baht budget runs out.',
 sc_h4t_t:'Home for Thais (บ้านเพื่อคนไทย)', sc_h4t_d:'Government condo and house projects on 99-year leasehold, with installments from about 4,000 baht a month for 30 years. Registration opens in rounds – check บ้านเพื่อคนไทย.th for the next round.',
 sc_nha_t:'National Housing Authority (การเคหะแห่งชาติ)', sc_nha_d:'Ready-to-move-in homes from the NHA with discounts of up to 20% and installments of up to 40 years, plus rent-to-own options.',
 sc_tax_t:'Tax deduction for home-loan interest', sc_tax_d:'Every year you can deduct up to 100,000 baht of home-loan interest from your taxable income. Joint borrowers share it equally.', sc_tax_go:'See your tax refund',
 sc_land_t:'Land & building tax exemption for your main home', sc_land_d:'A home you live in and are registered at is free of land & building tax up to an appraised value of 50 million baht (10 million for a home you only own).', sc_land_go:'Add it to Home care',
 sp_p:'Person {n}', sp_share:'Share %', sp_paid:'Paid', sp_fair:'Fair share', sp_bal:'Balance', sp_total:'Paid together', sp_even:'Everyone has paid their fair share.', sp_owes:'{a} pays {b} {x}', sp_imp_ok:'{n} Tracker payments added for {p}.', sp_imp_none:'No new Tracker payments to add.', sp_sum:'Shares add up to {p} – they should total 100%.', sp_del:'Delete',
 ug_net:'Cash from the sale', ug_tax:'Taxes when selling', ug_costs:'All selling costs', ug_newloan:'New loan', ug_newinst:'New installment', ug_dsr:'Debt-to-income', ug_bridge_c:'Cash for paying both loans', ug_ok:'You can do it: the sale leaves {x}; the new loan of {l} costs about {m} a month ({d} of income).', ug_hi:'The new installment of {m} is {d} of income – over the bank limit. A cheaper home or more cash would help.', ug_neg:'The sale doesn’t cover what you owe – you would need {x} more just to close the old loan.', ug_items:{owe:'Old loan paid off',pen:'Early-repayment penalty',agent:'Agent fee',transfer:'Transfer fee (your share)',sbt:'Specific business tax',stamp:'Stamp duty',wht:'Withholding income tax',net:'Cash to you'},
 lk_title:'App lock', sp_other:'Other'
});
(function(){ const x=window.I18N7||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
GROUPS.tools.splice(1,0,'sync','lock'); GROUPS.tools.splice(GROUPS.tools.indexOf('summary'),0,'stmt'); GROUPS.buy.splice(GROUPS.buy.indexOf('apply')+1,0,'apps','mrta'); GROUPS.buy.unshift('schemes'); GROUPS.own.splice(GROUPS.own.indexOf('budget')+1,0,'split'); GROUPS.compare.push('upgrade');
(function(){ const tabs=document.querySelector('nav.tabs'); [['sync','t_sync','Family sync'],['lock','t_lock','App lock'],['apps','t_apps','Applications'],['stmt','t_stmt','Yearly statement'],['mrta','t_mrta','MRTA vs life'],['schemes','t_schemes','Gov. schemes'],['split','t_split','Who paid what'],['upgrade','t_upgrade','Sell & upgrade']].forEach(([h,k,l])=>{ const a=document.createElement('a'); a.href='#'+h; a.dataset.t=k; a.textContent=l; tabs.appendChild(a); if(typeof DEFAULT==='object') DEFAULT[k]=l; }); })();
const V7IN=['mr-prem','mr-cov','mr-disc','mr-dy','mr-life','mr-tax','ug-sp','ug-ap','ug-held','ug-agent','ug-owe','ug-pen','ug-tsplit','ug-buyer','ug-np','ug-cash','ug-yrs','ug-bridge','st-yr','fs-name'];
const V7CK=['mr-fin','ug-reg','sc-thai','sc-first','sc-new'];
const v7n=id=>{ const v=parseFloat($(id).value); return isFinite(v)?v:0; };
const v7v=(id,d)=>$(id).value===''?d:v7n(id);
const SITE_URL='https://robopoudel.github.io/thai-home-loan-planner/';
document.body.appendChild($('lockscr'));

/* ---------- app lock ---------- */
let LK=store.get('lock'), LKF={n:0,until:0}, LKHID=0;
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))), unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pinHash(pin,salt){ try{ const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']); return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unb64(salt),iterations:150000,hash:'SHA-256'},k,256)); }
  catch(e){ let h=2166136261; for(const c of salt+':'+pin){ h^=c.charCodeAt(0); h=Math.imul(h,16777619)>>>0; } return 'f'+h; } }
const bioAndroid=()=>{ try{ return !!(window.AndroidBridge&&AndroidBridge.bioAvailable&&AndroidBridge.bioAvailable()); }catch(e){ return false; } };
async function bioWeb(){ try{ return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); }catch(e){ return false; } }
function bioAsk(){ return new Promise(async res=>{
  if(bioAndroid()){ window.__bioDone=ok=>res(!!ok); try{ AndroidBridge.bioAuth('Home Loan Planner'); }catch(e){ res(false); } return; }
  if(LK&&LK.cred){ try{ const c=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(LK.cred)}],userVerification:'required',timeout:60000}}); res(!!c); }catch(e){ res(false); } return; }
  res(false); }); }
function lockDots(){ const n=$('ls-pin').value.length; $('ls-dots').innerHTML=Array.from({length:Math.max(4,n)},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join(''); }
function showLock(){ if(!LK) return; const s=$('lockscr'); s.hidden=false; document.documentElement.classList.add('locked'); $('ls-pin').value=''; $('ls-msg').textContent=''; lockDots();
  $('ls-pad').innerHTML=['1','2','3','4','5','6','7','8','9','⌫','0','✓'].map(k=>`<button type="button" data-k="${k}" aria-label="${k==='⌫'?'Delete':k==='✓'?'OK':k}">${k}</button>`).join('');
  $('ls-bio').hidden=!LK.bio; setTimeout(()=>{ try{ $('ls-pin').focus(); }catch(e){} },50); if(LK.bio) setTimeout(tryBio,300); }
function unlock(){ $('lockscr').hidden=true; document.documentElement.classList.remove('locked'); LKF.n=0; }
async function tryPin(){ const p=$('ls-pin').value; if(Date.now()<LKF.until){ $('ls-msg').textContent=T('lk_wait').replace('{n}',Math.ceil((LKF.until-Date.now())/1000)); return; }
  if(p.length<4) return; if(await pinHash(p,LK.salt)===LK.hash){ unlock(); return; }
  LKF.n++; $('ls-pin').value=''; lockDots(); if(LKF.n>=5){ LKF.until=Date.now()+30000*Math.pow(2,LKF.n-5); $('ls-msg').textContent=T('lk_wait').replace('{n}',Math.ceil((LKF.until-Date.now())/1000)); } else $('ls-msg').textContent=T('lk_wrong'); }
async function tryBio(){ if(await bioAsk()) unlock(); else $('ls-msg').textContent=T('lk_bio_fail'); }
async function renderLock(){ $('lk-off').hidden=!!LK; $('lk-on').hidden=!LK; if(LK){ $('lk-after').value=String(LK.after||0); $('lk-bio').checked=!!LK.bio; $('lk-bio-l').hidden=!(bioAndroid()||await bioWeb()); } }
document.addEventListener('visibilitychange',()=>{ if(!LK) return; if(document.hidden) LKHID=Date.now(); else if(LKHID&&(Date.now()-LKHID)/1000>=(LK.after||0)&&$('lockscr').hidden) showLock(); });

/* ---------- family sync ---------- */
const DEV_KEYS=['thlp_lang','thlp_lock','thlp_glast','thlp_rates','thlp_lastbackup','thlp_fs','thlp_v7_fs-name'];
let FS=store.get('fs')||{}; if(!FS.dev){ FS.dev=Math.random().toString(36).slice(2,10); store.set('fs',FS); }
function planData(){ saveLoans(); const ls={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('thlp_')&&!DEV_KEYS.includes(k)) ls[k]=localStorage.getItem(k); } return ls; }
function applyPlan(ls){ Object.keys(localStorage).filter(k=>k.startsWith('thlp_')&&!DEV_KEYS.includes(k)).forEach(k=>localStorage.removeItem(k)); Object.entries(ls).forEach(([k,v])=>{ if(typeof k==='string'&&k.startsWith('thlp_')&&!DEV_KEYS.includes(k)&&typeof v==='string') localStorage.setItem(k,v); }); }
async function packCode(obj){ const raw=new TextEncoder().encode(JSON.stringify(obj)); let bytes=raw, z='j';
  if(window.CompressionStream){ try{ const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw')); bytes=new Uint8Array(await new Response(cs).arrayBuffer()); z='z'; }catch(e){} }
  let s=''; for(let i=0;i<bytes.length;i+=8192) s+=String.fromCharCode(...bytes.subarray(i,i+8192)); return z+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
async function unpackCode(code){ code=String(code||'').trim(); const m=code.match(/#import=([A-Za-z0-9_-]+)/); if(m) code=m[1]; const z=code[0]; let b=code.slice(1).replace(/-/g,'+').replace(/_/g,'/'); while(b.length%4) b+='=';
  const bytes=Uint8Array.from(atob(b),c=>c.charCodeAt(0)); let txt;
  if(z==='z'){ const ds=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')); txt=await new Response(ds).text(); } else if(z==='j') txt=new TextDecoder().decode(bytes); else throw 0;
  const o=JSON.parse(txt); if(!o||o.app!=='HLP'||!o.ls||typeof o.ls!=='object') throw 0; return o; }
let FSDB=null, FSUN=null, FSREM=null, FSRO=false, fsT=null;
const fsName=()=>$('fs-name').value.trim()||T('fs_me');
async function fsPush(){ if(!FSDB) return; try{ const at=Date.now(); await FSDB.doc('family/plan').set({by:fsName(),dev:FS.dev,at,data:JSON.stringify(planData())}); FS.last=at; store.set('fs',FS); $('fs-status').textContent=T('fs_sent').replace('{t}',new Date(at).toLocaleString(LOC[LANG]||'en-GB',{dateStyle:'medium',timeStyle:'short'})); }
  catch(e){ if(e&&e.code==='invalid_argument'){ FSRO=true; $('fs-status').textContent=T('fs_ro'); } else $('fs-status').textContent=T('fs_err'); } }
function fsSchedule(){ if(!FSDB||!FS.on||FSRO) return; clearTimeout(fsT); fsT=setTimeout(fsPush,4000); }
function fsApplyRemote(){ if(!FSREM) return; try{ applyPlan(JSON.parse(FSREM.data)); FS.last=FSREM.at; store.set('fs',FS); $('fs-msg').textContent=T('fs_done'); setTimeout(()=>location.reload(),500); }catch(e){ $('fs-status').textContent=T('fs_err'); } }
function fsListen(){ if(!FSDB||FSUN) return; FSUN=FSDB.doc('family/plan').onSnapshot(s=>{ if(!s.exists){ FSREM=null; renderSync(); return; } const d=s.data(); if(!d||typeof d.data!=='string') return; FSREM={by:String(d.by||'').slice(0,30),dev:String(d.dev||''),at:+d.at||0,data:d.data}; renderSync(); if(typeof renderHome==='function'&&curView()==='home') renderHome(); },()=>{ FSUN=null; }); }
const fsWhen=t=>new Date(t).toLocaleString(LOC[LANG]||'en-GB',{dateStyle:'medium',timeStyle:'short'});
function fsNewer(){ return FSREM&&FSREM.dev!==FS.dev&&FSREM.at>(FS.last||0); }
function renderSync(){ $('fs-what').innerHTML=T('fs_what').map(s=>`<li>${esc(s)}</li>`).join(''); $('fs-live').hidden=!FSDB; if(!FSDB) return; $('fs-on').checked=!!FS.on;
  const st=$('fs-status'); if(FSRO){ st.textContent=T('fs_ro'); return; }
  if(fsNewer()) st.innerHTML=`${esc(T('fs_newer').replace('{b}',FSREM.by||'—').replace('{t}',fsWhen(FSREM.at)))} <button class="btn" id="fs-apply">${esc(T('fs_load'))}</button>`;
  else if(FSREM) st.textContent=T('fs_from').replace('{b}',FSREM.by||'—').replace('{t}',fsWhen(FSREM.at)); else st.textContent=T('fs_none'); }
const _set7=store.set.bind(store); try{ store.set=function(k,v){ _set7(k,v); if(!DEV_KEYS.includes('thlp_'+k)&&k!=='fs') fsSchedule(); }; }catch(e){}

/* ---------- bank applications ---------- */
let APPS=store.get('apps')||[], APE=null;
function appCalc(a){ const R=window.__R, P=R.P, L=+a.amt||R.S.L, yrs=+a.yrs||P.years, r=[a.r1,a.r2,a.r3,a.r4].map(x=>parseFloat(x)); if(r.some(x=>!isFinite(x))) return null;
  const s=schedule(Object.assign({},P,{price:L,down:0,years:yrs,rmode:'steps',steps:[{from:1,rate:r[0]/100},{from:2,rate:r[1]/100},{from:3,rate:r[2]/100},{from:4,rate:r[3]/100}],xval:0,lump:0,lumpAt:0}),{noExtra:true});
  const c3=s.rows.slice(0,36).reduce((t,x)=>t+x.paid,0)+(+a.fee||0)+(+a.ins||0); return {s,c3,tint:s.tint,inst:s.first,L,yrs,r}; }
function renderApps(){ const st=T('ap_stages'), el=$('ap-list');
  el.innerHTML=APPS.length?APPS.map(a=>{ const c=appCalc(a); return `<article class="apc st${a.stage}" data-ap="${a.id}" tabindex="0" role="button"><b>${esc(a.bank||'—')}</b><div class="aptl">${st.map((s,i)=>i<5?`<i class="${i<=a.stage&&a.stage<5?'on':''}" title="${esc(s)}"></i>`:'').join('')}</div><span class="hint">${esc(st[a.stage]||'')}${a.date?' · '+esc(fdateISO(a.date)):''}</span>${c?`<span>${esc(T('ap_inst'))}: <b>${fm(c.inst)}</b> · ${a.r1}% / ${a.r2}% / ${a.r3}% → ${a.r4}%</span>`:''}${a.until?`<span class="hint">${esc(T('ap_until'))}: ${esc(fdateISO(a.until))}</span>`:''}</article>`; }).join(''):`<p class="hint">${esc(T('ap_none'))}</p>`;
  const L=APPS.filter(a=>a.stage!==5).map(a=>({a,c:appCalc(a)})).filter(x=>x.c).sort((x,y)=>x.c.c3-y.c.c3);
  $('ap-cmpp').hidden=!L.length;
  if(L.length) $('ap-cmp').innerHTML=`<table class="num"><tr><th></th>${L.map((x,i)=>`<th>${esc(x.a.bank)}${i===0&&L.length>1?` <span class="bestb">${esc(T('ap_best'))}</span>`:''}</th>`).join('')}</tr>`
   +[[T('ap_amt'),x=>fm(x.c.L)],[T('ap_yrs'),x=>x.c.yrs],[T('ap_r1')+' / 2 / 3',x=>x.c.r.slice(0,3).map(v=>v+'%').join(' / ')],[T('ap_r4'),x=>x.c.r[3]+'%'],[T('ap_inst'),x=>fm(x.c.inst)],[T('ap_fee'),x=>fm(+x.a.fee||0)],[T('ap_ins'),x=>fm(+x.a.ins||0)],[T('ap_3y'),x=>'<b>'+fm(x.c.c3)+'</b>'],[T('ap_tint'),x=>fm(x.c.tint)],['',x=>`<button class="btn" data-apuse="${x.a.id}">${esc(T('ap_use'))}</button>`]]
     .map(([l,f])=>`<tr><td>${esc(l)}</td>${L.map(x=>`<td>${f(x)}</td>`).join('')}</tr>`).join('')+'</table>'; }
function apOpen(id){ const st=T('ap_stages'); $('ap-stage').innerHTML=st.map((s,i)=>`<option value="${i}">${esc(s)}</option>`).join(''); $('ap-banks').innerHTML=BANKS.map(b=>`<option value="${esc(b.n)}">`).join('');
  APE=id?APPS.find(a=>a.id===id):{id:Date.now().toString(36),stage:1,date:todayISO(),isNew:true,yrs:window.__R.P.years,amt:Math.round(window.__R.S.L)}; const a=APE;
  [['bank','bank'],['off','off'],['tel','tel'],['date','date'],['until','until'],['amt','amt'],['yrs','yrs'],['r1','r1'],['r2','r2'],['r3','r3'],['r4','r4'],['fee','fee'],['ins','ins'],['notes','notes']].forEach(([i,k])=>{ $('ap-'+i).value=a[k]??''; }); $('ap-stage').value=a.stage; $('ap-del').hidden=!!a.isNew; $('apdlg').showModal(); }
function apSave(){ const a=APE; ['bank','off','tel','date','until','notes'].forEach(k=>a[k]=$('ap-'+k).value.trim()); ['amt','yrs','fee','ins'].forEach(k=>a[k]=v7n('ap-'+k)); ['r1','r2','r3','r4'].forEach(k=>a[k]=$('ap-'+k).value===''?'':v7n('ap-'+k)); a.stage=+$('ap-stage').value; a.upd=Date.now(); if(a.isNew){ delete a.isNew; APPS.push(a); } store.set('apps',APPS); }

/* ---------- yearly statement ---------- */
function stmtRows(){ const R=window.__R, P=R.P, plan=R.S, rate=makeRate(P), [y0,m0]=($('start').value||'2027-01').split('-').map(Number), day=Math.min(28,Math.max(1,Math.round(num('payday'))||1));
  let bal=plan.L; const rows=[]; for(let k=1;k<=plan.n&&bal>0.005;k++){ const int=bal*rate(k)/P.ppy, pl=plan.rows[k-1]?plan.rows[k-1].paid:Math.min(bal+int,plan.first), logged=ACT[k]!=null, amt=Math.min(logged?+ACT[k]:pl,bal+int);
    const sch=plan.rows[k-1]?plan.rows[k-1].sched:pl; rows.push({k,y:y0+Math.floor((m0-1+k-1)/12),date:addMonthsISO($('start').value||'2027-01',k-1,day),open:bal,int,paid:amt,prin:amt-int,extra:Math.max(0,amt-sch),logged}); bal=bal+int-amt; rows[rows.length-1].bal=Math.max(0,bal); }
  return rows; }
function renderStmt(){ const rows=stmtRows(), yrs=[...new Set(rows.map(r=>r.y))], sel=$('st-yr'); if(sel.dataset.k!==yrs.join()){ const cur=new Date().getFullYear(), keep=+sel.value||+store.get('v7_st-yr')||(yrs.includes(cur)?cur:yrs[0]); sel.innerHTML=yrs.map(y=>`<option>${y}</option>`).join(''); sel.value=yrs.includes(keep)?keep:yrs[0]; sel.dataset.k=yrs.join(); }
  const y=+sel.value, R2=rows.filter(r=>r.y===y), sum=f=>R2.reduce((s,r)=>s+r[f],0), tb=taxBase(), ts=taxSaving(sum('int'),tb.base), cur=CURR;
  $('st-doc').innerHTML=`<div class="sthead"><div><h2>${esc(T('st_title').replace('{y}',y))}</h2><p class="hint">${esc(curLoan().name)} · ${esc($('lt-name')?($('lt-name').value||''):'')}</p></div><div class="stlogo">🏠<small>Home Loan Planner</small></div></div>`
   +(R2.length?`<div class="tiles st">${[[T('st_open'),R2[0].open],[T('st_paid'),sum('paid')],[T('st_prin'),sum('prin')],[T('st_intp'),sum('int')],[T('st_extra'),sum('extra')],[T('st_close'),R2[R2.length-1].bal],[T('st_ded'),ts.ded],[T('st_tax'),ts.s]].map(([k,v])=>`<div class="tile"><div class="k">${esc(k)}</div><div class="v">${fm(v)}</div></div>`).join('')}</div>
   <div class="scroll"><table class="num stt"><tr><th>${esc(T('st_month'))}</th><th>${esc(T('st_pay'))}</th><th>${esc(T('st_prin'))}</th><th>${esc(T('st_intp'))}</th><th>${esc(T('st_bal'))}</th><th></th></tr>${R2.map(r=>`<tr><td>${esc(fdateISO(r.date))}</td><td>${fm(r.paid)}</td><td>${fm(r.prin)}</td><td>${fm(r.int)}</td><td>${fm(r.bal)}</td><td class="hint">${esc(r.logged?T('st_log'):T('st_plan'))}</td></tr>`).join('')}<tr class="tot"><td></td><td>${fm(sum('paid'))}</td><td>${fm(sum('prin'))}</td><td>${fm(sum('int'))}</td><td></td><td></td></tr></table></div>`:`<p>${esc(T('st_none'))}</p>`)
   +`<p class="hint stfoot">${esc(T('st_gen').replace('{d}',fdateISO(todayISO())))} · ${esc(T('dev_by'))} Henry Poudel · ${esc(cur)}</p>`; }

/* ---------- MRTA vs term life ---------- */
function mrtaCalc(){ const R=window.__R, P=R.P, L=R.S.L, prem=v7v('mr-prem',Math.round(L*.03/1000)*1000), cov=Math.max(1,Math.round(v7v('mr-cov',20))), disc=v7n('mr-disc')/100, dy=Math.max(0,Math.round(v7n('mr-dy'))), life=v7v('mr-life',Math.round(L*.0035/100)*100), tr=+$('mr-tax').value, fin=$('mr-fin').checked;
  const base=schedule(P,{noExtra:true}), withM=schedule(Object.assign({},P,{down:P.down-(fin?prem:0),disc,discY:dy}),{noExtra:true}), noDisc=schedule(Object.assign({},P,{down:P.down-(fin?prem:0)}),{noExtra:true});
  const finInt=fin?noDisc.tint-base.tint:0, discSave=noDisc.tint-withM.tint, mCost=prem+finInt-discSave, lYears=Math.min(cov,Math.ceil(base.count/12)), lTax=lYears>=10?Math.min(life,100000)*tr*lYears:0, lCost=life*lYears-lTax;
  const pts=[], lp=[]; for(let y=0;y<=lYears;y++){ pts.push([y,balAfter(base,y*12)]); lp.push([y,L]); }
  return {prem,cov,life,L,finInt,discSave,mCost,lCost,lTax,lYears,pts,lp,base}; }
function renderMrta(){ const m=mrtaCalc(); if($('mr-prem').value==='') $('mr-prem').placeholder=fm(m.prem); if($('mr-life').value==='') $('mr-life').placeholder=fm(m.life);
  const d=m.mCost-m.lCost, bn=$('mr-banner'); if(Math.abs(d)<Math.max(5000,m.L*.003)){ bn.className='banner'; bn.textContent=T('mr_close'); } else if(d>0){ bn.className='banner good'; bn.textContent=T('mr_better_l').replace('{x}',fm(d)); } else { bn.className='banner warn'; bn.textContent=T('mr_better_m').replace('{x}',fm(-d)); }
  const y5=Math.min(5,m.lYears); tiles('mr-tiles',[{k:T('mr_cost'),v:fm(m.mCost)},{k:T('mr_lcost'),v:fm(m.lCost)},{k:T('mr_save'),v:fm(m.discSave),good:true},{k:T('mr_fint'),v:fm(m.finInt)},{k:T('mr_ltax'),v:fm(m.lTax),good:true},{k:T('mr_left').replace('{n}',y5),v:fm(m.L-balAfter(m.base,y5*12)),good:true}]);
  lineChart('ch-mrta',[{pts:m.lp,color:'var(--good)',w:2},{pts:m.pts,color:'var(--accent)',fill:true}],{label:T('mr_c')}); }

/* ---------- government schemes ---------- */
let SCH={updated:'2026-12-01',fee:{to:'2027-06-30',cap:7000000,src:'https://www.nationthailand.com/news/general/40068133'},ltv:{to:'2027-06-30',src:'https://www.nationthailand.com/business/property/40065415'},ghb:{from:'2026-10-15',to:'2030-12-30',r:[2.6,2.6,3.4,4.0,4.0],mrrm:2,term:40,src:'https://www.infoquest.co.th/?p=665332'},h4t:{src:'https://www.thaigov.go.th/infographic/contents/details/8546'},nha:{src:'https://thethaiger.com/th/news/1566373/'},extra:[]};
const SCH_URL=/github\.io$/.test(location.hostname)?'schemes.json':SITE_URL+'schemes.json';
function validSch(j){ const d=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x); return j&&d(j.updated)&&j.fee&&d(j.fee.to)&&j.ltv&&d(j.ltv.to)&&j.ghb&&d(j.ghb.to)&&Array.isArray(j.ghb.r)&&j.ghb.r.length===5&&j.ghb.r.every(x=>typeof x==='number'&&x>0&&x<20); }
function useSch(j){ const safe=u=>/^https:\/\//.test(u||'')?u:''; SCH=Object.assign({},SCH,j,{extra:(Array.isArray(j.extra)?j.extra:[]).slice(0,8).map(x=>({t:String(x.t||'').slice(0,120),d:String(x.d||'').slice(0,600),to:/^\d{4}-\d{2}-\d{2}$/.test(x.to||'')?x.to:'',src:safe(x.src)}))});
  ['fee','ltv','ghb','h4t','nha'].forEach(k=>{ if(SCH[k]) SCH[k].src=safe(SCH[k].src); }); if(curView()==='schemes') renderSchemes(); }
(async function(){ const c=store.get('schemes'); if(validSch(c)&&c.updated>SCH.updated) useSch(c);
  try{ const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),8000), r=await fetch(SCH_URL+'?t='+Date.now(),{signal:ctl.signal,cache:'no-store'}); clearTimeout(tm); if(r.ok){ const j=await r.json(); if(validSch(j)&&j.updated>=SCH.updated){ store.set('schemes',j); useSch(j); } } }catch(e){} })();
function ghbMrr(){ const g=BANKS.find(b=>/GH Bank|ธอส/.test(b.n)); return g&&g.mrr?g.mrr:.06145; }
function schemeList(){ const R=window.__R, P=R.P, L=R.S.L, thai=$('sc-thai').checked, td=$('tdate').value||todayISO(), out=[];
  const fee=SCH.fee, why=[]; if(P.price>fee.cap) why.push(T('sc_fee_why_p')); if(L>fee.cap) why.push(T('sc_fee_why_l')); if(!thai) why.push(T('sc_fee_why_n')); if(td>fee.to) why.push(T('sc_fee_why_d'));
  out.push({id:'fee',st:why.length?'no':'yes',t:T('sc_fee_t'),d:T('sc_fee_d'),to:fee.to,why,save:why.length?0:P.price*(.02-.0001)*.5+L*(.01-.0001),src:fee.src});
  out.push({id:'ltv',st:td<=SCH.ltv.to?'yes':'no',t:T('sc_ltv_t'),d:T('sc_ltv_d'),to:SCH.ltv.to,src:SCH.ltv.src});
  const g=SCH.ghb, open=todayISO()>=g.from&&todayISO()<=g.to; out.push({id:'ghb',st:open?(thai?'maybe':'no'):'no',t:T('sc_ghb_t'),d:T('sc_ghb_d').replace('{r1}',g.r[0]+'%').replace('{r3}',g.r[2]+'%').replace('{r4}',g.r[3]+'%'),to:g.to,src:g.src,act:'ghb'});
  out.push({id:'h4t',st:thai?'maybe':'no',t:T('sc_h4t_t'),d:T('sc_h4t_d'),src:SCH.h4t.src});
  out.push({id:'nha',st:thai?'maybe':'no',t:T('sc_nha_t'),d:T('sc_nha_d'),src:SCH.nha.src});
  out.push({id:'tax',st:'info',t:T('sc_tax_t'),d:T('sc_tax_d'),go:'#tax',gol:T('sc_tax_go')});
  out.push({id:'land',st:'info',t:T('sc_land_t'),d:T('sc_land_d'),go:'#care',gol:T('sc_land_go')});
  (SCH.extra||[]).forEach((x,i)=>out.push({id:'x'+i,st:'info',t:x.t,d:x.d,to:x.to,src:x.src}));
  const rk={yes:0,maybe:1,info:2,no:3}; return out.sort((a,b)=>rk[a.st]-rk[b.st]); }
function renderSchemes(){ $('sc-asof').textContent=T('sc_asof').replace('{d}',fdateISO(SCH.updated)); const lab={yes:T('sc_yes'),maybe:T('sc_maybe'),no:T('sc_no'),info:T('sc_info')};
  $('sc-list').innerHTML=schemeList().map(s=>`<article class="panel scc ${s.st}"><span class="scb ${s.st}">${esc(lab[s.st])}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${s.why&&s.why.length?`<p class="hint">${s.why.map(esc).join(' ')}</p>`:''}${s.save?`<p><b>${esc(T('sc_save').replace('{x}',fm(s.save)))}</b></p>`:''}<p class="hint">${s.to?esc(T('sc_until').replace('{d}',fdateISO(s.to)))+' · ':''}${s.src?`<a href="${esc(s.src)}" target="_blank" rel="noopener">${esc(T('sc_src'))} ↗</a>`:''}</p>${s.act==='ghb'&&s.st!=='no'?`<p><button class="btn" data-scghb="1">${esc(T('sc_try'))}</button></p>`:''}${s.go?`<p><a href="${s.go}">${esc(s.gol)} →</a></p>`:''}</article>`).join(''); }

/* ---------- co-borrower split ---------- */
let SPP=store.get('splitp'), SPL=store.get('splitl')||[];
function spPeople(){ if(!Array.isArray(SPP)||!SPP.length){ const f=typeof fbPeople==='function'?fbPeople():[]; SPP=[0,1].map(i=>({n:(f[i]&&f[i].l)||T('sp_p').replace('{n}',i+1),s:50})); } return SPP; }
function spCalc(){ const P=spPeople(), tot=SPL.reduce((s,e)=>s+(+e.a||0),0), ssum=P.reduce((s,p)=>s+(+p.s||0),0)||1;
  const rows=P.map((p,i)=>{ const paid=SPL.filter(e=>e.w===i).reduce((s,e)=>s+(+e.a||0),0), fair=tot*(+p.s||0)/ssum; return {n:p.n,paid,fair,bal:paid-fair}; });
  const cr=rows.map((r,i)=>({i,v:r.bal})).filter(x=>x.v>.5).sort((a,b)=>b.v-a.v), db=rows.map((r,i)=>({i,v:-r.bal})).filter(x=>x.v>.5).sort((a,b)=>b.v-a.v), tr=[];
  while(cr.length&&db.length){ const x=Math.min(cr[0].v,db[0].v); tr.push({from:db[0].i,to:cr[0].i,x}); cr[0].v-=x; db[0].v-=x; if(cr[0].v<=.5) cr.shift(); if(db[0].v<=.5) db.shift(); }
  return {rows,tot,tr,ssum}; }
function renderSplit(){ const P=spPeople(), el=$('sp-people');
  if(!(el.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')) el.innerHTML=P.map((p,i)=>`<div class="prow"><input data-spn="${i}" value="${esc(p.n)}" maxlength="30" aria-label="${esc(T('fb_name'))}"><input data-sps="${i}" type="number" min="0" max="100" value="${p.s}" aria-label="${esc(T('sp_share'))}" style="max-width:90px"><span class="hint">%</span>${P.length>2?`<button class="x" data-spdel="${i}" aria-label="Delete">×</button>`:''}</div>`).join('');
  const who=$('sp-who'), keep=who.value; who.innerHTML=P.map((p,i)=>`<option value="${i}">${esc(p.n)}</option>`).join(''); if(keep&&+keep<P.length) who.value=keep;
  const wl={inst:T('sp_inst'),down:T('sp_down'),fees:T('sp_fees'),home:T('sp_home'),other:T('sp_other')};
  $('sp-led').innerHTML=[...SPL].map((e,i)=>({e,i})).reverse().slice(0,200).map(({e,i})=>`<li>${esc(fdateISO(e.d))} · <b>${esc((P[e.w]||{}).n||'—')}</b> · ${fm(+e.a||0)} · ${esc(wl[e.f]||'')}${e.k?' #'+e.k:''} <button class="x" data-spl="${i}" aria-label="${esc(T('sp_del'))}">×</button></li>`).join('');
  const c=spCalc(), bn=$('sp-banner'); if(Math.abs(c.ssum-100)>.5){ bn.className='banner warn'; bn.textContent=T('sp_sum').replace('{p}',c.ssum+'%'); } else if(!c.tr.length){ bn.className='banner good'; bn.textContent=T('sp_even'); } else { bn.className='banner'; bn.textContent=c.tr.map(t=>T('sp_owes').replace('{a}',c.rows[t.from].n).replace('{b}',c.rows[t.to].n).replace('{x}',fm(t.x))).join(' · '); }
  tiles('sp-tiles',[{k:T('sp_total'),v:fm(c.tot)},...c.rows.map(r=>({k:r.n,v:fm(r.paid),s:T('sp_fair')+': '+fm(r.fair)+' · '+T('sp_bal')+': '+(r.bal>=0?'+':'')+fm(r.bal),good:r.bal>=-.5}))]);
  $('sp-settle').innerHTML=c.tr.length?c.tr.map(t=>`<li class="info"><span class="e">💸</span><div><b>${esc(T('sp_owes').replace('{a}',c.rows[t.from].n).replace('{b}',c.rows[t.to].n).replace('{x}',fm(t.x)))}</b></div></li>`).join(''):`<li class="good"><span class="e">✅</span><div><b>${esc(T('sp_even'))}</b></div></li>`; }

/* ---------- sell & upgrade ---------- */
function upgCalc(){ const R=window.__R, P=R.P, sp=v7v('ug-sp',(+store.get('v5_hv-now'))||P.price), ap=v7v('ug-ap',Math.round(sp*.85/10000)*10000), owe=v7v('ug-owe',Math.round(balNow()));
  const sc=sellCosts({price:sp,appraisal:ap,years:v7n('ug-held'),reg:$('ug-reg').checked,agent:v7n('ug-agent')/100,owe,pen:v7n('ug-pen')/100,share:v7n('ug-tsplit')/100,feeCut:$('ug-buyer').value==='1'&&sp<=7e6&&ap<=7e6});
  const np=v7v('ug-np',Math.round(P.price*1.6/100000)*100000), close=np<=7e6?np*.0001*2+np*.005:np*.02*.5+np*.01, cash=Math.max(0,sc.net)+v7n('ug-cash'), loan=Math.max(0,np+close-cash);
  const s=schedule(Object.assign({},P,{price:loan,down:0,years:Math.max(1,v7v('ug-yrs',30)),xval:0,lump:0,lumpAt:0}),{noExtra:true}), inst=loan?s.first:0, dsr=R.inc?(inst+R.debts)/R.inc:0, br=Math.round(v7n('ug-bridge'))*(R.S.first);
  return {sp,ap,owe,sc,np,loan,inst,dsr,lim:R.lim,br,close}; }
function renderUpgrade(){ const u=upgCalc(); [['ug-sp',u.sp],['ug-ap',u.ap],['ug-owe',u.owe],['ug-np',u.np]].forEach(([id,v])=>{ if($(id).value==='') $(id).placeholder=fm(v); });
  const bn=$('ug-banner'); if(u.sc.net<0){ bn.className='banner bad'; bn.textContent=T('ug_neg').replace('{x}',fm(-u.sc.net)); } else if(u.dsr>u.lim){ bn.className='banner warn'; bn.textContent=T('ug_hi').replace('{m}',fm(u.inst)).replace('{d}',pc(u.dsr,0)); } else { bn.className='banner good'; bn.textContent=T('ug_ok').replace('{x}',fm(u.sc.net)).replace('{l}',fm(u.loan)).replace('{m}',fm(u.inst)).replace('{d}',pc(u.dsr,0)); }
  tiles('ug-tiles',[{k:T('ug_net'),v:fm(u.sc.net),good:u.sc.net>0},{k:T('ug_tax'),v:fm(u.sc.sbt+u.sc.stamp+u.sc.wht)},{k:T('ug_costs'),v:fm(u.sc.costs)},{k:T('ug_newloan'),v:fm(u.loan)},{k:T('ug_newinst'),v:fm(u.inst)},{k:T('ug_dsr'),v:pc(u.dsr,0),good:u.dsr<=u.lim},...(u.br?[{k:T('ug_bridge_c'),v:fm(u.br)}]:[])]);
  const it=T('ug_items'), cols={owe:'var(--bad)',pen:'var(--warn)',agent:'var(--chart-3)',transfer:'var(--chart-2)',sbt:'var(--warn)',stamp:'var(--muted)',wht:'var(--accent)',net:'var(--good)'};
  barChart('ch-upg',[['owe',u.owe],['pen',u.sc.pen],['agent',u.sc.agent],['transfer',u.sc.transfer],['sbt',u.sc.sbt],['stamp',u.sc.stamp],['wht',u.sc.wht],['net',Math.max(0,u.sc.net)]].filter(x=>x[1]>0).map(([k,v])=>({l:it[k],v,c:cols[k]})),{horizontal:true,label:T('ug_c')}); }

/* ---------- wiring ---------- */
const _smart7=smartAlerts; smartAlerts=function(){ const out=_smart7(); try{ APPS.forEach(a=>{ if(a.stage===3&&a.until){ const d=dayDiff(a.until); if(d>=0&&d<=7) out.unshift({lv:'warn',e:'🏦',t:T('ap_exp').replace('{b}',a.bank).replace('{d}',fdateISO(a.until)),s:T('ap_exp_s'),go:'#apps'}); }
  if((a.stage===1||a.stage===2)&&a.upd){ const n=Math.floor((Date.now()-a.upd)/864e5); if(n>=14) out.push({lv:'info',e:'📞',t:T('ap_idle').replace('{b}',a.bank).replace('{n}',n),s:T('ap_idle_s'),go:'#apps'}); } });
  if(fsNewer()) out.unshift({lv:'info',e:'👪',t:T('fs_newer').replace('{b}',FSREM.by||'—').replace('{t}',fsWhen(FSREM.at)),s:'',go:'#sync'}); }catch(e){} return out; };
const _v6=renderV4; renderV4=function(){ _v6(); if(!window.__R) return; const v=curView();
  try{ if(v==='sync') renderSync(); else if(v==='lock') renderLock(); else if(v==='apps') renderApps(); else if(v==='stmt') renderStmt(); else if(v==='mrta') renderMrta(); else if(v==='schemes') renderSchemes(); else if(v==='split') renderSplit(); else if(v==='upgrade') renderUpgrade(); }catch(e){ console.error(e); } };
const V7VIEWS=['sync','lock','apps','stmt','mrta','schemes','split','upgrade'];
const _route7=route; route=function(){ _route7(); if(V7VIEWS.includes(curView())) renderV4(); };
window.removeEventListener('hashchange',_route7); window.addEventListener('hashchange',route);
const _aiCtx7=aiContext; aiContext=function(){ let s=_aiCtx7(); try{ const L=APPS.map(a=>({a,c:appCalc(a)})).filter(x=>x.c); if(L.length) s+=`\nBANK APPLICATIONS: `+L.map(x=>`${x.a.bank} (${T('ap_stages')[x.a.stage]}, ${x.a.r1}/${x.a.r2}/${x.a.r3}→${x.a.r4}%, 3-yr cost ${fm(x.c.c3)})`).join('; ');
  s+=`\nSCHEMES: `+schemeList().filter(x=>x.st!=='no').map(x=>x.t).join('; '); }catch(e){} return s; };
document.addEventListener('input',e=>{ const t=e.target;
  if(V7IN.includes(t.id)){ store.set('v7_'+t.id,t.value); renderV4(); return; }
  if(t.id==='ls-pin'){ t.value=t.value.replace(/\D/g,''); lockDots(); if(t.value.length>=4&&t.value.length===(LK&&LK.len||0)) tryPin(); return; }
  if(t.dataset.spn!=null){ SPP[+t.dataset.spn].n=t.value; store.set('splitp',SPP); renderSplit(); return; }
  if(t.dataset.sps!=null){ SPP[+t.dataset.sps].s=parseFloat(t.value)||0; store.set('splitp',SPP); renderSplit(); return; }
},true);
document.addEventListener('change',e=>{ const t=e.target;
  if(V7CK.includes(t.id)){ store.set('v7_'+t.id,t.checked); renderV4(); return; }
  if(['mr-tax','ug-buyer','st-yr'].includes(t.id)){ store.set('v7_'+t.id,t.value); renderV4(); return; }
  if(t.id==='lk-after'&&LK){ LK.after=+t.value; store.set('lock',LK); return; }
  if(t.id==='lk-bio'&&LK){ (async()=>{ if(t.checked){ if(bioAndroid()){ if(await bioAsk()){ LK.bio=true; $('lk-msg').textContent=T('lk_bio_on'); } else t.checked=false; }
      else { try{ const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Home Loan Planner'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'planner',displayName:'Home Loan Planner'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}}); LK.cred=b64(c.rawId); LK.bio=true; $('lk-msg').textContent=T('lk_bio_on'); }catch(err){ t.checked=false; $('lk-msg').textContent=T('lk_bio_fail'); } } }
    else { LK.bio=false; delete LK.cred; } store.set('lock',LK); })(); return; }
  if(t.id==='fs-on'){ FS.on=t.checked; store.set('fs',FS); if(FS.on){ fsListen(); if(!FSREM||FSREM.dev===FS.dev||!fsNewer()) fsPush(); } return; }
});
document.addEventListener('keydown',e=>{ if(!$('lockscr').hidden){ if(e.key==='Enter'){ e.preventDefault(); tryPin(); } if(e.key==='Escape') e.preventDefault(); }
  const a=e.target.closest&&e.target.closest('article[data-ap]'); if(a&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); apOpen(a.dataset.ap); } });
document.addEventListener('click',async e=>{ const t=e.target.closest('button,a,article')||e.target;
  if(t.dataset&&t.dataset.k&&t.closest('#ls-pad')){ const p=$('ls-pin'); if(t.dataset.k==='⌫') p.value=p.value.slice(0,-1); else if(t.dataset.k==='✓') { tryPin(); return; } else if(p.value.length<8) p.value+=t.dataset.k; lockDots(); if(p.value.length===(LK&&LK.len||0)) tryPin(); return; }
  if(t.id==='ls-bio'){ tryBio(); return; }
  if(t.id==='ls-forgot'){ if(confirm(T('lk_reset'))){ Object.keys(localStorage).filter(k=>k.startsWith('thlp_')).forEach(k=>localStorage.removeItem(k)); try{ indexedDB.deleteDatabase('thlp_vault'); }catch(err){} location.reload(); } return; }
  if(t.id==='lk-set'||t.id==='lk-change'&&!LK){ const a=$('lk-p1').value, b=$('lk-p2').value; if(!/^\d{4,8}$/.test(a)){ $('lk-msg').textContent=T('lk_short'); return; } if(a!==b){ $('lk-msg').textContent=T('lk_diff'); return; }
    const salt=b64(crypto.getRandomValues(new Uint8Array(16))); LK={salt,hash:await pinHash(a,salt),len:a.length,after:LK?LK.after:0,bio:false}; store.set('lock',LK); $('lk-p1').value=$('lk-p2').value=''; $('lk-msg').textContent=T('lk_set_ok'); renderLock(); return; }
  if(t.id==='lk-change'){ const old=prompt(T('lk_old')); if(old==null) return; if(await pinHash(old,LK.salt)!==LK.hash){ $('lk-msg').textContent=T('lk_wrong'); return; } LK=null; store.set('lock',null); localStorage.removeItem('thlp_lock'); renderLock(); $('lk-p1').focus(); return; }
  if(t.id==='lk-offb'){ const old=prompt(T('lk_old')); if(old==null) return; if(await pinHash(old,LK.salt)!==LK.hash){ $('lk-msg').textContent=T('lk_wrong'); return; } LK=null; localStorage.removeItem('thlp_lock'); renderLock(); $('lk-msg').textContent=''; return; }
  if(t.id==='lk-lock'){ showLock(); return; }
  if(t.id==='fs-make'){ const code=await packCode({app:'HLP',v:1,by:fsName(),at:Date.now(),ls:planData()}), link=SITE_URL+'#import='+code; const o=$('fs-out'); o.hidden=false; o.value=link; $('fs-copy').hidden=false; $('fs-share').hidden=!navigator.share; $('fs-msg').textContent=T('fs_made').replace('{n}',Math.round(link.length/1024)); return; }
  if(t.id==='fs-copy'){ try{ await copyText($('fs-out').value); $('fs-msg').textContent=T('lt_copied'); }catch(err){} return; }
  if(t.id==='fs-share'){ try{ await navigator.share({title:'Home Loan Planner',url:$('fs-out').value}); }catch(err){} return; }
  if(t.id==='fs-imp'){ try{ const o=await unpackCode($('fs-in').value); if(!confirm(T('fs_conf').replace('{b}',String(o.by||'—').slice(0,30)).replace('{d}',fsWhen(+o.at||Date.now())))) return; applyPlan(o.ls); $('fs-msg').textContent=T('fs_done'); setTimeout(()=>{ location.hash='#home'; location.reload(); },500); }catch(err){ $('fs-msg').textContent=T('fs_bad'); } return; }
  if(t.id==='fs-push'){ fsPush(); return; } if(t.id==='fs-pull'||t.id==='fs-apply'){ if(FSREM&&confirm(T('fs_conf').replace('{b}',FSREM.by||'—').replace('{d}',fsWhen(FSREM.at)))) fsApplyRemote(); return; }
  if(t.id==='ap-add'){ apOpen(null); return; } if(t.dataset&&t.dataset.ap){ apOpen(t.dataset.ap); return; }
  if(t.id==='ap-save'){ apSave(); $('apdlg').close(); renderApps(); return; } if(t.id==='ap-cancel'){ $('apdlg').close(); return; }
  if(t.id==='ap-del'&&APE){ if(!confirm(T('vt_del')+'?')) return; APPS=APPS.filter(a=>a.id!==APE.id); store.set('apps',APPS); $('apdlg').close(); renderApps(); return; }
  if(t.dataset&&t.dataset.apuse){ const a=APPS.find(x=>x.id===t.dataset.apuse), c=a&&appCalc(a); if(!c) return; const R=window.__R; $('rmode').value='steps'; STEPS=c.r.map((r,i)=>({from:i+1,rate:r})); stepsUI(); if(c.L<R.P.price) $('down').value=Math.round(R.P.price-c.L); $('years').value=c.yrs; WI=null; render(); location.hash='#plan'; return; }
  if(t.id==='st-print'){ document.body.classList.add('print-stmt'); printPage(); setTimeout(()=>document.body.classList.remove('print-stmt'),1500); return; }
  if(t.dataset&&t.dataset.scghb){ const g=SCH.ghb, m=ghbMrr(); $('rmode').value='steps'; STEPS=[{from:1,rate:g.r[0]},{from:3,rate:g.r[2]},{from:4,rate:g.r[3]},{from:6,rate:Math.round(Math.max(0,m*100-g.mrrm)*100)/100},{from:8,rate:Math.round(Math.max(0,m*100-.75)*100)/100}]; stepsUI(); WI=null; render(); location.hash='#plan'; return; }
  if(t.id==='sp-addp'){ spPeople().push({n:T('sp_p').replace('{n}',SPP.length+1),s:0}); store.set('splitp',SPP); $('sp-people').innerHTML=''; renderSplit(); return; }
  if(t.dataset&&t.dataset.spdel!=null){ const i=+t.dataset.spdel; SPP.splice(i,1); SPL=SPL.filter(x=>x.w!==i).map(x=>Object.assign(x,{w:x.w>i?x.w-1:x.w})); store.set('splitp',SPP); store.set('splitl',SPL); $('sp-people').innerHTML=''; renderSplit(); return; }
  if(t.id==='sp-byinc'){ const f=typeof fbPeople==='function'?fbPeople():[], P=spPeople(), inc=P.map((p,i)=>parseFloat((f[i]||{}).v)||0), s=inc.reduce((a,b)=>a+b,0); if(s>0){ P.forEach((p,i)=>p.s=Math.round(inc[i]/s*1000)/10); store.set('splitp',SPP); $('sp-people').innerHTML=''; renderSplit(); } return; }
  if(t.id==='sp-add'){ const a=v7n('sp-amt'); if(a<=0) return; SPL.push({d:todayISO(),w:+$('sp-who').value,a,f:$('sp-what').value}); store.set('splitl',SPL); $('sp-amt').value=''; renderSplit(); return; }
  if(t.id==='sp-imp'){ const w=+$('sp-who').value, have=new Set(SPL.filter(x=>x.k).map(x=>x.k)), start=$('start').value||'2027-01', day=Math.min(28,Math.max(1,Math.round(num('payday'))||1)); let n=0;
    Object.keys(ACT).map(Number).sort((a,b)=>a-b).forEach(k=>{ if(!have.has(k)&&ACT[k]>0){ SPL.push({d:addMonthsISO(start,k-1,day),w,a:+ACT[k],f:'inst',k}); n++; } }); store.set('splitl',SPL); $('sp-led').previousElementSibling; renderSplit();
    alert(n?T('sp_imp_ok').replace('{n}',n).replace('{p}',spPeople()[w].n):T('sp_imp_none')); return; }
  if(t.dataset&&t.dataset.spl!=null){ SPL.splice(+t.dataset.spl,1); store.set('splitl',SPL); renderSplit(); return; }
});
(async function(){ V7IN.forEach(id=>{ const v=store.get('v7_'+id); if(v!=null&&$(id)) $(id).value=v; }); V7CK.forEach(id=>{ const v=store.get('v7_'+id); if(v!=null&&$(id)) $(id).checked=!!v; });
  if(store.get('v7_sc-thai')==null&&/^[WN]$/.test($('atype').value)) $('sc-thai').checked=false;
  const m=location.hash.match(/^#import=([A-Za-z0-9_-]+)/); if(m){ $('fs-in').value=m[1]; history.replaceState(null,'',location.pathname+location.search+'#sync'); }
  applyLang(); route(); if(LK) showLock();
  if(window.claude&&window.claude.use){ try{ FSDB=await window.claude.use('db'); }catch(e){} if(FSDB){ fsListen(); if(curView()==='sync') renderSync(); } } })();
