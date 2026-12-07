
/* ========== v2: themes, wizard, loans, vault, reminders, report, live rates, updates ========== */
(function(){ const x=window.I18N2||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
Object.assign(EN,{
 ln_default:'My home', ln_new:'Loan {n}', ln_cols:['Loan','Lender / rate','Loan amount','Monthly now','Balance now','Paid off','Total interest',''], ln_open:'Open', ln_isopen:'open', ln_rename:'Rename', ln_del:'Delete',
 ln_count:'Loans', ln_month:'Monthly payments (all loans)', ln_bal:'Owed now', ln_dsr:'Combined debt-to-income', ln_free:'Debt-free', ln_total:'Total', ln_ask:'Name for this loan:', ln_confirm:'Delete “{n}”? This can’t be undone.', ln_notyet:'starts {d}',
 th_cols:['Blue','Green','Teal','Purple','Orange','Rose'],
 rt_built:'Using the rates built into this version ({d}).', rt_live:'Rates updated {d} – loaded automatically.', rt_offline:'Rates from {d} (saved on this device).', rates_asof:'Rates as of {d}.',
 ver_web:'Website – always the latest version.', ver_app:'Version {v}', ver_new:'Version {v} is available.', ver_get:'Download', ver_latest:'You have the latest version.', ver_err:'Couldn’t check for updates – are you online?', ver_auto:'Updates install automatically when you close the app.',
 wz_steps:'Step {a} of {b}', wz_done:'Finish',
 wz_q1:'Who is buying?', wz_q2:'The home and your down payment', wz_q3:'Your income', wz_q4:'Loan length and dates', wz_q5:'Interest rate',
 wz_price:'Home price (THB)', wz_downp:'Down payment (%)', wz_inc:'Your monthly income (THB)', wz_coinc:'Co-borrower monthly income (THB, 0 if none)', wz_debts:'Other monthly debt payments (THB)', wz_years:'Years to repay', wz_start:'First payment month', wz_tdate:'Transfer date (estimate is fine)',
 wz_r_best:'Pick the bank with the lowest total interest for me', wz_r_bank:'I have a bank in mind (choose on the Plan tab)', wz_r_fixed:'Use one fixed rate', wz_r_fixedv:'Fixed rate (%)',
 wz_res:'Your plan is ready', wz_go:'Suggested next step', wz_next_aff:'Your payments are over the bank limit – look at Affordability to see what fits.', wz_next_docs:'This looks affordable. Next: collect your documents.', wz_next_tight:'It fits, but tightly – try the What-if sliders.', wz_open_tab:'Go there',
 vt_add:'📎 Add photo / PDF', vt_n:'{n} file(s)', vt_none:'Files are stored only on this device.', vt_err:'Couldn’t save the file on this device.', vt_conf:'Delete this file?', vt_off:'File storage isn’t available here.',
 rm_pay:'Home loan payment ≈ {x} THB', rm_payrow:'Every month on day {d}, until {e}', rm_rate:'Interest rate changes to {r}', rm_retain:'Ask your bank for a retention rate', rm_refi:'Promotion ends – compare refinance offers', rm_tax:'Get the interest certificate for your tax return', rm_last:'Last installment', rm_ok:'Calendar file saved – open it to add the reminders.', rm_phone_ok:'Phone reminders are on ({n} scheduled).', rm_phone_off:'Phone reminders are off.', rm_phone_stop:'Turn off phone reminders', rm_none:'No reminders – check your dates.',
 rp_title:'Home loan report', rp_prepared:'Prepared on {d} with Home Loan Planner', rp_applicant:'Applicant', rp_name:'Name', rp_phone:'Phone', rp_loan:'Property and loan', rp_rates:'Interest rate plan', rp_from:'From year', rp_rate:'Rate', rp_inst:'Installment', rp_aff:'Affordability', rp_costs:'Cash and costs at transfer', rp_stress:'If rates rise', rp_banks:'Bank offers compared (no extra payments)', rp_refi:'After the promotion (switching after year {y})', rp_sched:'Year-by-year schedule', rp_yr:'Year', rp_paid:'Paid', rp_int:'Interest', rp_prin:'Principal', rp_end:'Balance at year end', rp_docs:'Documents checklist', rp_done:'ready', rp_todo:'to do', rp_note:'Estimates from the applicant’s own inputs; bank rates, fees and rules change – please confirm with the bank. Not financial advice.', rp_chart:'Loan balance', rp_page:'Page {a} of {b}', rp_by:'Developed by Henry Poudel · hennrywebworm@gmail.com · WhatsApp +66 87 407 5116'
});
const ACCENTS=[{k:'blue'},{k:'green',l:['#0E7A5C','#E2F4EC'],d:['#3CCB9A','#12352C']},{k:'teal',l:['#0F7484','#E0F2F4'],d:['#3BC3D4','#10333A']},{k:'purple',l:['#6D4AE0','#EFEAFD'],d:['#A98CFF','#271F4A']},{k:'orange',l:['#B9540B','#FDEEE3'],d:['#F59E5B','#3A2414']},{k:'rose',l:['#BE3159','#FCE8EE'],d:['#FF7FA3','#3A1622']}];
let THEME=store.get('theme')||'system', ACC=store.get('accent')||'blue';
const darkMQ=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
function applyTheme(){
  const root=document.documentElement; if(THEME==='system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme',THEME);
  const dark=THEME==='dark'||(THEME==='system'&&darkMQ&&darkMQ.matches), a=ACCENTS.find(x=>x.k===ACC)||ACCENTS[0];
  if(a.l){ const c=dark?a.d:a.l; root.style.setProperty('--accent',c[0]); root.style.setProperty('--accent-soft',c[1]); } else { root.style.removeProperty('--accent'); root.style.removeProperty('--accent-soft'); }
  const m=document.querySelector('meta[name=theme-color]'); if(m) m.setAttribute('content',getComputedStyle(root).getPropertyValue('--accent').trim()||'#2E5BE6');
  document.querySelectorAll('[data-theme]').forEach(b=>{ if(b.tagName==='BUTTON') b.setAttribute('aria-pressed',b.dataset.theme===THEME); });
  const names=T('th_cols');
  $('swatches').innerHTML=ACCENTS.map((x,i)=>{ const c=x.l?(dark?x.d[0]:x.l[0]):(dark?'#7C9BFF':'#2E5BE6'); return `<button class="sw" data-acc="${x.k}" style="background:${c}" aria-pressed="${x.k===ACC}" aria-label="${esc(names[i])}" title="${esc(names[i])}"></button>`; }).join('');
  store.set('theme',THEME); store.set('accent',ACC);
}
if(darkMQ&&darkMQ.addEventListener) darkMQ.addEventListener('change',()=>{ applyTheme(); render(); });

/* ---------- plans from saved inputs (used by My loans and the wizard) ---------- */
function planFromInputs(o){
  const n=v=>{ const x=parseFloat(v); return isFinite(x)?x:0; };
  const p={price:n(o.price),down:n(o.down),years:Math.max(1,n(o.years)),ppy:12,rmode:o.rmode||'fixed',frate:n(o.frate)/100,xtype:o.xtype||'amount',xfreq:o.xfreq||'every',
    xval:(o.xtype||'amount')==='amount'?n(o.xval):n(o.xval)/100,lump:n(o.lump),lumpAt:Math.max(1,Math.round(n(o.lumpat)||12)),shock:0,shockFrom:4};
  if(p.rmode==='steps') p.steps=(o.steps||[]).filter(s=>isFinite(+s.from)&&isFinite(+s.rate)).map(s=>({from:+s.from,rate:+s.rate/100})).sort((a,b)=>a.from-b.from);
  if(p.rmode==='bank'){ const b=BANKS.find(x=>x.n===o.bankName)||BANKS[0]; p.steps=bankSteps(b); }
  if(p.rmode!=='fixed'&&(!p.steps||!p.steps.length)) p.steps=[{from:1,rate:.05}];
  return p;
}
function mergeSteps(st){ const out=[]; [...st].sort((a,b)=>a.from-b.from).forEach(s=>{ if(!out.length||Math.abs(out[out.length-1].rate-s.rate)>1e-9) out.push(s); }); return out; }
function monthIndex(startYM,d){ d=d||new Date(); const [y,m]=(startYM||'2027-01').split('-').map(Number); return (d.getFullYear()*12+d.getMonth())-(y*12+m-1)+1; }
function addMonthsISO(startYM,k,day){ const [y,m]=(startYM||'2027-01').split('-').map(Number); const d=new Date(Date.UTC(y,m-1+k,day||1)); return d.toISOString().slice(0,10); }
function fdateISO(iso){ const [y,m,d]=iso.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString(LOC[LANG]||'en-GB',{day:'numeric',month:'short',year:'numeric'}); }

/* ---------- my loans ---------- */
let LOANS=store.get('loans'), LACT=store.get('loan_active');
if(!Array.isArray(LOANS)||!LOANS.length){ LOANS=[{id:'main',name:T('ln_default'),inp:null}]; LACT='main'; }
if(!LOANS.find(l=>l.id===LACT)) LACT=LOANS[0].id;
const curLoan=()=>LOANS.find(l=>l.id===LACT);
function saveLoans(){ const c=curLoan(); const o=exportInputs(); delete o.lang; c.inp=o; c.act=ACT; c.docs=DOCDONE; store.set('loans',LOANS); store.set('loan_active',LACT); }
function openLoan(id){
  saveLoans(); const l=LOANS.find(x=>x.id===id); if(!l) return; LACT=id;
  ACT=l.act||{}; DOCDONE=l.docs||{}; if(DB) subTracker();
  if(l.inp){ const o=Object.assign({},l.inp); delete o.lang; importInputs(o); } else render();
  vaultLoad();
}
function renderLoans(){
  const today=new Date(); let tm=0, tb=0, last=0; const rows=[], series=[]; const cols=['var(--accent)','var(--chart-3)','var(--good)','var(--bad)','var(--chart-2)','var(--warn)'];
  LOANS.forEach((l,i)=>{ const o=l.id===LACT?exportInputs():(l.inp||exportInputs()); const p=planFromInputs(o), s=schedule(p);
    const k=monthIndex(o.start,today), started=k>=1, idx=Math.min(Math.max(k,1),s.rows.length);
    const monthly=started?(k<=s.rows.length?s.rows[k-1].paid:0):(s.rows[0]?s.rows[0].paid:0), bal=started?balAfter(s,k-1):s.L;
    const endIso=addMonthsISO(o.start,s.count-1,1); const endT=new Date(endIso).getTime(); if(endT>last) last=endT;
    tm+=monthly; tb+=bal;
    const rateTxt=p.rmode==='fixed'?pc(p.frate)+' fixed':p.rmode==='bank'?(o.bankName||''):p.steps.map(x=>pc(x.rate)).join(' → ');
    rows.push(`<tr class="${l.id===LACT?'pick':''}"><td><b>${esc(l.name)}</b>${l.id===LACT?` <span class="pill good">${esc(T('ln_isopen'))}</span>`:''}</td><td style="text-align:left">${esc(rateTxt)}</td><td>${fm(s.L)}</td><td>${fm(monthly)}${started?'':`<br><span class="hint">${esc(T('ln_notyet').replace('{d}',fdateISO(addMonthsISO(o.start,0,1))))}</span>`}</td><td>${fm(bal)}</td><td>${fdateISO(endIso).replace(/^\d+\s/,'')}</td><td>${fm(s.tint)}</td>
      <td style="white-space:nowrap">${l.id===LACT?'':`<button class="btn" data-lopen="${l.id}">${T('ln_open')}</button> `}<button class="btn" data-lren="${l.id}">${T('ln_rename')}</button>${LOANS.length>1?` <button class="x" data-ldel="${l.id}" aria-label="${esc(T('ln_del'))}">×</button>`:''}</td></tr>`);
    const pts=[[0,s.L]]; for(let y=1;y<=Math.ceil(s.count/12);y++) pts.push([y,balAfter(s,y*12)]);
    series.push({pts,color:cols[i%cols.length],w:2.5,name:l.name});
  });
  const c=T('ln_cols'); const R=window.__R, inc=R?R.inc:0, debts=R?R.debts:0;
  $('lntbl').innerHTML=`<tr>${c.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>`+rows.join('')+`<tr class="best"><td>${esc(T('ln_total'))}</td><td></td><td></td><td class="tot">${fm(tm)}</td><td class="tot">${fm(tb)}</td><td></td><td></td><td></td></tr>`;
  tiles('ln-tiles',[{k:T('ln_count'),v:String(LOANS.length)},{k:T('ln_month'),v:fm(tm)},{k:T('ln_bal'),v:fm(tb)},{k:T('ln_dsr'),v:inc?pc((tm+debts)/inc,1):'–',s:R?'≤ '+pc(R.lim,0):''},{k:T('ln_free'),v:last?new Date(last).toLocaleDateString(LOC[LANG]||'en-GB',{month:'short',year:'numeric'}):'–'}]);
  lineChart('ch-loans',series,{label:T('ln_c')});
  $('ln-legend').innerHTML=series.map(x=>`<span><i style="background:${x.color}"></i>${esc(x.name)}</span>`).join('');
}

/* ---------- document vault (IndexedDB, this device only) ---------- */
let VDB=null, VAULT=[], VURL={}, VOPEN=null, VDOC=null;
function vaultOpen(){ return new Promise(res=>{ try{ const r=indexedDB.open('thlp_vault',1); r.onupgradeneeded=()=>{ const st=r.result.createObjectStore('files',{keyPath:'id',autoIncrement:true}); st.createIndex('loan','loan'); }; r.onsuccess=()=>res(r.result); r.onerror=()=>res(null); }catch(e){ res(null); } }); }
function vtx(mode){ return VDB.transaction('files',mode).objectStore('files'); }
async function vaultLoad(){ if(!VDB) return; Object.values(VURL).forEach(u=>URL.revokeObjectURL(u)); VURL={};
  VAULT=await new Promise(res=>{ const q=vtx('readonly').index('loan').getAll(LACT); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); });
  VAULT.forEach(f=>{ VURL[f.id]=URL.createObjectURL(f.blob); }); vaultDecorate(); }
function shrinkImage(file){ return new Promise(res=>{ if(!/^image\//.test(file.type)||file.type==='image/gif') return res(file); const img=new Image(), u=URL.createObjectURL(file);
  img.onload=()=>{ const m=1800, s=Math.min(1,m/Math.max(img.width,img.height)); if(s===1&&file.size<1.5e6){ URL.revokeObjectURL(u); return res(file); }
    const c=document.createElement('canvas'); c.width=Math.round(img.width*s); c.height=Math.round(img.height*s); c.getContext('2d').drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(u);
    c.toBlob(b=>res(b||file),'image/jpeg',.85); }; img.onerror=()=>{ URL.revokeObjectURL(u); res(file); }; img.src=u; }); }
async function vaultAdd(doc,files){ for(const f of files){ const blob=await shrinkImage(f);
    await new Promise(res=>{ const q=vtx('readwrite').add({loan:LACT,doc:+doc,name:f.name.replace(/\.(heic|png|webp)$/i,'.jpg'),type:blob.type||f.type,blob,at:Date.now()}); q.onsuccess=res; q.onerror=()=>{ alert(T('vt_err')); res(); }; }); }
  DOCDONE[doc]=true; await vaultLoad(); render(); }
function vaultDecorate(){
  if(!VDB) return; document.querySelectorAll('#doclist input[data-doc]').forEach(cb=>{ if(cb.disabled) return; const i=+cb.dataset.doc, holder=cb.parentElement.querySelector('span'); if(!holder||holder.querySelector('.vault')) return;
    const mine=VAULT.filter(f=>f.doc===i); const v=document.createElement('span'); v.className='vault';
    v.innerHTML=mine.map(f=>`<button class="vt" data-vview="${f.id}" title="${esc(f.name)}">${/^image\//.test(f.type)?`<img src="${VURL[f.id]}" alt="">`:'PDF'}</button>`).join('')+`<button class="vbtn" data-vadd="${i}">${esc(T('vt_add'))}</button>`;
    holder.style.display='flex'; holder.style.flexWrap='wrap'; holder.style.gap='8px'; holder.style.alignItems='center'; holder.appendChild(v); });
}
function vaultView(id){ const f=VAULT.find(x=>x.id===id); if(!f) return; VOPEN=f;
  $('v-body').innerHTML=/^image\//.test(f.type)?`<img src="${VURL[f.id]}" alt="${esc(f.name)}"><p class="hint">${esc(f.name)}</p>`:`<p><b>${esc(f.name)}</b></p><p class="hint">PDF</p>`; $('vdlg').showModal(); }

/* ---------- reminders ---------- */
function reminderEvents(){
  const R=window.__R; if(!R) return []; const P=R.P, S=R.S, start=$('start').value||'2027-01', day=Math.min(28,Math.max(1,Math.round(num('payday'))||1)); const ev=[];
  ev.push({key:'pay',date:addMonthsISO(start,0,day),title:T('rm_pay').replace('{x}',fm(S.first)),monthly:S.count});
  ev.push({key:'last',date:addMonthsISO(start,S.count-1,day),title:T('rm_last')});
  if(P.rmode!=='fixed'&&P.steps){ mergeSteps(P.steps).filter(s=>s.from>1).forEach(s=>ev.push({key:'rate'+s.from,date:addMonthsISO(start,(s.from-1)*12,day),title:T('rm_rate').replace('{r}',pc(s.rate))}));
    const promoEndYear=P.rmode==='bank'?4:(mergeSteps(P.steps).find(s=>s.from>1)||{}).from; if(promoEndYear){ const end=addMonthsISO(start,(promoEndYear-1)*12,day), d=new Date(end); d.setUTCDate(d.getUTCDate()-90);
      ev.push({key:'retain',date:d.toISOString().slice(0,10),title:T('rm_retain')}); ev.push({key:'refi',date:end,title:T('rm_refi')}); } }
  const y0=+start.slice(0,4); const yrs=Math.ceil(S.count/12)+1; ev.push({key:'tax',date:`${y0+1}-02-15`,title:T('rm_tax'),yearly:yrs});
  const td=$('tdate').value; if(td) journeyDates(td,start).forEach(j=>{ if(!JDONE[j.key]&&['first','tax','retain','refi'].indexOf(j.key)<0) ev.push({key:'jr_'+j.key,date:j.date,title:jrTxt(j.key)[0]}); });
  return ev.sort((a,b)=>a.date<b.date?-1:1);
}
function renderReminders(){
  const ev=reminderEvents(), today=new Date().toISOString().slice(0,10), S=window.__R.S;
  const list=ev.filter(e=>e.monthly||e.yearly||e.date>=today).slice(0,14);
  $('rmlist').innerHTML=list.length?list.map(e=>{ const soon=!e.monthly&&e.date>=today&&dayDiff(e.date)<=30;
    const when=e.monthly?T('rm_payrow').replace('{d}',Math.round(num('payday'))||1).replace('{e}',dateOf(S.count)):fdateISO(e.date)+(e.yearly?' ↻':'');
    return `<li><span>${esc(e.title)}</span><span class="d ${soon?'soon':''}">${esc(when)}</span></li>`; }).join(''):`<li>${esc(T('rm_none'))}</li>`;
  const ab=window.AndroidBridge; $('rm-phone').hidden=!(ab&&ab.scheduleReminders);
  if(ab&&ab.remindersOn){ const on=ab.remindersOn(); $('rm-phone').textContent=on?T('rm_phone_stop'):T('rm_phone'); $('rm-phone').dataset.on=on?'1':''; }
}
function icsText(){
  const ev=reminderEvents(), stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z', e=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
  const d=iso=>iso.replace(/-/g,''), next=iso=>{ const x=new Date(iso+'T00:00:00Z'); x.setUTCDate(x.getUTCDate()+1); return x.toISOString().slice(0,10).replace(/-/g,''); };
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Henry Poudel//Home Loan Planner//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Home Loan Planner'];
  const today=new Date().toISOString().slice(0,10);
  ev.filter(x=>x.monthly||x.yearly||x.date>=today).forEach((x,i)=>{ L.push('BEGIN:VEVENT',`UID:hlp-${LACT}-${x.key}-${i}@homeloanplanner`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${d(x.date)}`,`DTEND;VALUE=DATE:${next(x.date)}`,`SUMMARY:${e(x.title)}`,`DESCRIPTION:${e(curLoan().name+' – Home Loan Planner')}`);
    if(x.monthly) L.push(`RRULE:FREQ=MONTHLY;COUNT=${x.monthly}`); if(x.yearly) L.push(`RRULE:FREQ=YEARLY;COUNT=${x.yearly}`);
    L.push('BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY',`DESCRIPTION:${e(x.title)}`,'END:VALARM','END:VEVENT'); });
  L.push('END:VCALENDAR'); return L.join('\r\n')+'\r\n';
}
function phoneReminders(){ // next 24 months of payments + every dated reminder, notified 09:00 the day before
  const ev=reminderEvents(), out=[], now=Date.now(), at=iso=>{ const [y,m,d]=iso.split('-').map(Number); return new Date(y,m-1,d-1,9,0).getTime(); };
  ev.forEach(x=>{ if(x.monthly){ const [y,m,dd]=x.date.split('-').map(Number); for(let k=0;k<Math.min(x.monthly,240);k++){ const t=new Date(y,m-1+k,dd-1,9,0).getTime(); if(t>now&&out.filter(o=>o.k==='pay').length<24) out.push({k:'pay',at:t,title:x.title,text:curLoan().name}); } }
    else if(x.yearly){ const [y]=x.date.split('-').map(Number); for(let k=0;k<x.yearly;k++){ const t=at(`${y+k}${x.date.slice(4)}`); if(t>now){ out.push({k:x.key,at:t,title:x.title,text:curLoan().name}); break; } } }
    else { const t=at(x.date); if(t>now) out.push({k:x.key,at:t,title:x.title,text:curLoan().name}); } });
  return out.sort((a,b)=>a.at-b.at).slice(0,60);
}

/* ---------- bank-ready report ---------- */
function renderReport(){
  const R=window.__R; if(!R) return; const P=R.P,S=R.S,B0=R.B0; const today=fdateISO(new Date().toISOString().slice(0,10));
  const t=(head,rows,cls)=>`<table class="${cls||''}"><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const STP=mergeSteps(P.steps||[]);
  const rateRows=P.rmode==='fixed'?[[`1–${P.years}`,pc(P.frate),fm(S.first,2)]]:STP.map((s,i)=>{ const k=(s.from-1)*12+1, r=S.rows[k-1]||B0.rows[k-1]; const to=(STP[i+1]?STP[i+1].from-1:P.years); return [s.from===to?String(s.from):`${s.from}–${to}`,pc(s.rate),r?fm(r.sched,2):'–']; });
  const yrs=[]; S.rows.forEach(r=>{ const y=Math.floor((r.k-1)/12); yrs[y]=yrs[y]||{paid:0,int:0,end:0}; yrs[y].paid+=r.paid; yrs[y].int+=r.int; yrs[y].end=Math.max(0,r.beg-(r.paid-r.int)); });
  const top=[...R.BR].sort((a,b)=>a.tot-b.tot).slice(0,6);
  let rf=null; try{ rf=refiCompare(P,{at:36,retRate:Math.max(0,(P.rmode==='fixed'?P.frate:(P.steps[P.steps.length-1].rate))-.0075),retFee:0,bank:top[0].bk,penPct:.03,penYears:3,regPct:.01,other:3000,topAmt:0,topRate:.065,topYears:10}); }catch(e){}
  const at=$('atype').value, docs=DOCS.map((d,i)=>[d,i]).filter(([d])=>d[0]!=='h'&&d[0].includes(at));
  const k=(a,b)=>`<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`;
  const foot=(a,b)=>`<div class="foot">${esc(T('rp_note'))}<br>${esc(T('dev_by'))} Henry Poudel · hennrywebworm@gmail.com · WhatsApp +66 87 407 5116 · ${esc(T('rp_page').replace('{a}',a).replace('{b}',b))}</div>`;
  const N=4;
  const html=`<div class="pg"><h1>${esc(T('rp_title'))} – ${esc(curLoan().name)}</h1><p class="meta">${esc(T('rp_prepared').replace('{d}',today))}</p>
   <div class="kg">${k(T('sm_loan'),fm(S.L))+k(T('k_inst'),fm(S.first,2))+k(T('sm_hi'),fm(B0.hi,2))+k(T('k_payoff'),dateOf(S.count))+k(T('k_int'),fm(S.tint))+k(T('sm_dsr'),pc(R.dsrv,1))+k(T('sm_cash'),fm(R.fees+P.down))+k(T('sm_tax'),fm(R.taxAll))}</div>
   <h2>${esc(T('rp_applicant'))}</h2>${t(['',''],[[esc(T('rp_name')),'<span class="blank"></span>'],[esc(T('rp_phone')),'<span class="blank"></span>'],[esc($('atype').selectedOptions[0].textContent),''],[esc(T('a_tot')),fm(R.inc)+' THB'],[esc(T('debts')),fm(R.debts)+' THB']])}
   <h2>${esc(T('rp_loan'))}</h2>${t(['',''],[[esc(T('sm_price')),fm(P.price)],[esc(T('c_down')),fm(P.down)+` (${pc(P.price?P.down/P.price:0,0)})`],[esc(T('sm_loan')),fm(S.L)],[esc(T('sm_term')),P.years+' '+T('s_years')],[esc(T('start')),dateOf(1)],[esc(T('tdate')),$('tdate').value?fdateISO($('tdate').value):'–'],[esc(T('extra')),P.xval?esc($('xtype').selectedOptions[0].textContent)+' · '+(P.xtype==='amount'?fm(P.xval):pc(P.xval,1))+' · '+esc($('xfreq').selectedOptions[0].textContent):'–']])}
   <h2>${esc(T('rp_rates'))}</h2>${t([T('rp_from'),T('rp_rate'),T('rp_inst')],rateRows)}
   <h2>${esc(T('rp_chart'))}</h2><div id="rp-chart"></div>${foot(1,N)}</div>
   <div class="pg"><h2>${esc(T('rp_aff'))}</h2>${t(['',''],[[esc(T('a_tot')),fm(R.inc)],[esc(T('a_dsr')),pc(R.dsrv,1)+' (≤ '+pc(R.lim,0)+')'],[esc(T('a_hi')),fm(B0.hi,2)]])}
   <h2>${esc(T('rp_costs'))}</h2>${t(['',''],[[esc(T('c_down')),fm(P.down)],[esc(T('c_fees')),fm(R.fees)],[esc(T('k_cash')),fm(R.fees+P.down)],[esc(T('k_taxall')),fm(R.taxAll)]])}
   <h2>${esc(T('rp_stress'))}</h2>${t(['',T('st_hi'),T('st_int'),T('st_dsr')],R.SR.map((r,i)=>[esc(R.heads[i]),fm(r.hi,2),fm(r.tint),R.inc?pc((r.hi+R.debts)/R.inc,1):'–']))}
   <h2>${esc(T('rp_banks'))}</h2>${t([T('b_bank'),T('b_y1'),T('b_y2'),T('b_y3'),T('b_after'),T('b_first'),T('b_tot')],top.map(x=>[esc(x.bk.n),pc(x.bk.y[0]),pc(x.bk.y[1]),pc(x.bk.y[2]),pc(x.bk.mrr+x.bk.margin),fm(x.first),fm(x.tot)]))}
   <p class="meta">${esc(T('rates_asof').replace('{d}',fdateISO(RATES_DATE)))}</p>
   ${rf?`<h2>${esc(T('rp_refi').replace('{y}',3))}</h2>${t([T('rf_cols')[0],T('rf_cols')[1],T('rf_cols')[4],T('rf_cols')[5]],[[esc(T('rf_stay')),fm(rf.stay.inst),fm(rf.stay.total),'–'],[esc(T('rf_retn'))+' ('+pc((P.rmode==='fixed'?P.frate:P.steps[P.steps.length-1].rate)-.0075)+')',fm(rf.ret.inst),fm(rf.ret.total),fm(rf.ret.save)],[esc(T('rf_refn').replace('{b}',top[0].bk.n)),fm(rf.refi.inst),fm(rf.refi.total),fm(rf.refi.save)]])}`:''}${foot(2,N)}</div>
   <div class="pg"><h2>${esc(T('rp_sched'))}</h2>${t([T('rp_yr'),T('rp_paid'),T('rp_int'),T('rp_prin'),T('rp_end')],yrs.map((y,i)=>[String(i+1),fm(y.paid),fm(y.int),fm(y.paid-y.int),fm(y.end)]))}${foot(3,N)}</div>
   <div class="pg"><h2>${esc(T('rp_docs'))}</h2>${t(['',''],docs.map(([d,i])=>[(DOCDONE[i]?'☑ ':'☐ ')+esc(docTxt(d,i)),DOCDONE[i]?esc(T('rp_done')):esc(T('rp_todo'))]))}${foot(4,N)}</div>`;
  $('report').innerHTML=html;
  const pts=r=>{const a=[[0,S.L]];for(let y=1;y<=P.years;y++){a.push([y,balAfter(r,y*12)]);}return a;};
  lineChart('rp-chart',[{pts:pts(B0),color:'#A3AEC2',dash:true,w:2},{pts:pts(S),color:'#2E5BE6',fill:true}],{label:T('rp_chart')});
}

/* ---------- live bank rates ---------- */
let RATES_DATE='2026-11-03'; const RATES_BUILT='2026-11-03';
const RATES_URL=/github\.io$/.test(location.hostname)?'rates.json':'https://robopoudel.github.io/thai-home-loan-planner/rates.json';
function validRates(j){ return j&&typeof j.updated==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(j.updated)&&Array.isArray(j.banks)&&j.banks.length>=3&&j.banks.every(b=>b&&typeof b.n==='string'&&Array.isArray(b.y)&&b.y.length===3&&b.y.every(x=>typeof x==='number'&&x>=0&&x<.25)&&(b.mrr===null||(typeof b.mrr==='number'&&b.mrr<.25))&&typeof b.margin==='number'&&typeof b.ltv==='number'&&typeof b.term==='number'); }
function useRates(j,how){
  const keep=BANKS[BANK]&&BANKS[BANK].n, rkeep=BANKS[+$('rf-bank').value]&&BANKS[+$('rf-bank').value].n;
  const list=j.banks.map(b=>({n:b.n,y:b.y.slice(),mrr:b.mrr,margin:b.margin,ltv:b.ltv,term:b.term,c:String(b.c||''),u:/^https:\/\//.test(b.u||'')?b.u:''}));
  const known=list.filter(b=>b.mrr!=null); list.forEach(b=>{ if(b.mrr==null) b.mrr=known.reduce((s,x)=>s+x.mrr,0)/Math.max(1,known.length); });
  BANKS.splice(0,BANKS.length,...list); RATES_DATE=j.updated; window.__ratesHow=how;
  $('bank').innerHTML=BANKS.map((b,i)=>`<option value="${i}">${esc(b.n)}</option>`).join(''); $('rf-bank').innerHTML=$('bank').innerHTML;
  const bi=BANKS.findIndex(b=>b.n===keep); BANK=bi>=0?bi:0; $('bank').value=BANK; const ri=BANKS.findIndex(b=>b.n===rkeep); $('rf-bank').value=ri>=0?ri:0;
  render();
}
async function loadRates(){
  window.__ratesHow='built';
  const cached=store.get('rates'); if(validRates(cached)&&cached.updated>RATES_DATE) useRates(cached,'cached');
  try{ const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),8000);
    const r=await fetch(RATES_URL+'?t='+Date.now(),{signal:ctl.signal,cache:'no-store'}); clearTimeout(tm);
    if(r.ok){ const j=await r.json(); if(validRates(j)&&j.updated>=RATES_DATE){ store.set('rates',j); useRates(j,'live'); } }
  }catch(e){}
}
function ratesInfo(){ const how=window.__ratesHow||'built', d=fdateISO(RATES_DATE); return how==='live'?T('rt_live').replace('{d}',d):how==='cached'?T('rt_offline').replace('{d}',d):T('rt_built').replace('{d}',fdateISO(RATES_BUILT)); }

/* ---------- app updates (Android and Windows apps) ---------- */
const IS_APP=!!(window.AndroidBridge||window.desktop), APPV=window.APP_VERSION||'';
const vnum=v=>String(v||'').replace(/^v/,'').split('.').map(n=>parseInt(n)||0);
const newer=(a,b)=>{ const x=vnum(a),y=vnum(b); for(let i=0;i<3;i++){ if((x[i]||0)!==(y[i]||0)) return (x[i]||0)>(y[i]||0); } return false; };
async function checkUpdate(manual){
  if(window.APP_STORE==='play') return;
  if(!IS_APP||!APPV||APPV==='web') return; if(window.desktop&&window.desktop.autoUpdates&&!manual) return;
  try{ const r=await fetch('https://api.github.com/repos/RoboPoudel/thai-home-loan-planner/releases/latest',{cache:'no-store'}); const j=await r.json();
    const tag=j.tag_name||''; if(newer(tag,APPV)){ const want=window.AndroidBridge?/^HomeLoanPlanner-[\d.]+\.apk$/:(window.desktop&&window.desktop.isPortable?/portable\.exe$/:/setup\.exe$/);
      const a=(j.assets||[]).find(x=>want.test(x.name)), url=a?a.browser_download_url:j.html_url;
      $('upd').hidden=false; $('upd').innerHTML=`<span>${esc(T('ver_new').replace('{v}',tag.replace(/^v/,'')))}</span> <a class="btn solid" href="${esc(url)}" target="_blank" rel="noopener">${esc(T('ver_get'))}</a>`+(window.desktop&&window.desktop.autoUpdates?` <span class="hint">${esc(T('ver_auto'))}</span>`:'');
      if(manual) $('ver-info').textContent=T('ver_new').replace('{v}',tag.replace(/^v/,'')); }
    else if(manual) $('ver-info').textContent=T('ver_app').replace('{v}',APPV)+' – '+T('ver_latest');
  }catch(e){ if(manual) $('ver-info').textContent=T('ver_err'); }
}

/* ---------- start-here wizard ---------- */
let WZ=0; const WZN=5; const WZA={};
function wzField(id,label,type,val,extra){ return `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" type="${type}" value="${esc(val)}" ${extra||''}></div>`; }
function wzRender(){
  const b=$('wz-body'); $('wz-step').textContent=WZ<WZN?T('wz_steps').replace('{a}',WZ+1).replace('{b}',WZN):''; $('wz-prog').style.width=(Math.min(WZ,WZN)/WZN*100)+'%';
  $('wz-back').disabled=WZ===0; $('wz-next').textContent=WZ>=WZN?T('wz_done'):WZ===WZN-1?T('wz_done'):T('wz_next'); $('wz-skip').hidden=WZ>=WZN;
  if(WZ===0){ const at=$('atype'); b.innerHTML=`<p class="wzq">${esc(T('wz_q1'))}</p><div class="choice">${[...at.options].map(o=>`<label><input type="radio" name="wz-at" value="${o.value}" ${o.value===at.value?'checked':''}> <span>${esc(o.textContent)}</span></label>`).join('')}</div>`; }
  if(WZ===1){ const pr=num('price'), dp=pr?Math.round(num('down')/pr*100):20; b.innerHTML=`<p class="wzq">${esc(T('wz_q2'))}</p>${wzField('wz-price',T('wz_price'),'number',pr||3000000,'step="50000" min="0"')}${wzField('wz-down',T('wz_downp'),'number',dp,'step="1" min="0" max="100"')}`; }
  if(WZ===2){ b.innerHTML=`<p class="wzq">${esc(T('wz_q3'))}</p>${wzField('wz-inc',T('wz_inc'),'number',num('inc'),'step="1000" min="0"')}${wzField('wz-coinc',T('wz_coinc'),'number',num('coinc'),'step="1000" min="0"')}${wzField('wz-debts',T('wz_debts'),'number',num('debts'),'step="500" min="0"')}`; }
  if(WZ===3){ b.innerHTML=`<p class="wzq">${esc(T('wz_q4'))}</p>${wzField('wz-years',T('wz_years'),'number',num('years')||30,'min="1" max="40"')}${wzField('wz-start',T('wz_start'),'month',$('start').value||'')}${wzField('wz-tdate',T('wz_tdate'),'date',$('tdate').value||'')}`; }
  if(WZ===4){ const m=$('rmode').value; b.innerHTML=`<p class="wzq">${esc(T('wz_q5'))}</p><div class="choice"><label><input type="radio" name="wz-r" value="best" ${m!=='fixed'?'checked':''}> <span>${esc(T('wz_r_best'))}</span></label><label><input type="radio" name="wz-r" value="keep"> <span>${esc(T('wz_r_bank'))}</span></label><label><input type="radio" name="wz-r" value="fixed" ${m==='fixed'?'checked':''}> <span>${esc(T('wz_r_fixed'))}</span></label></div>${wzField('wz-frate',T('wz_r_fixedv'),'number',num('frate')||5,'step="0.05" min="0"')}`; }
  if(WZ>=WZN){ const R=window.__R; const over=R.inc&&R.dsrv>R.lim, tight=R.inc&&R.dsrv>R.lim*.85; const go=over?'afford':tight?'whatif':'docs';
    b.innerHTML=`<p class="wzq">${esc(T('wz_res'))}</p><div class="wzres">${[[T('k_inst'),fm(R.S.first)],[T('sm_loan'),fm(R.S.L)],[T('a_dsr'),R.inc?pc(R.dsrv,1):'–'],[T('k_cash'),fm(R.fees+R.P.down)],[T('k_payoff'),dateOf(R.S.count)],[T('sm_best'),[...R.BR].sort((a,c)=>a.tot-c.tot)[0].bk.n]].map(([a,c])=>`<div class="tile"><div class="k">${esc(a)}</div><div class="v num" style="font-size:18px">${esc(c)}</div></div>`).join('')}</div>
      <div class="banner ${over?'bad':tight?'warn':'good'}" style="margin-top:12px"><b>${esc(T('wz_go'))}:</b> ${esc(over?T('wz_next_aff'):tight?T('wz_next_tight'):T('wz_next_docs'))} <a href="#${go}" data-wzgo>${esc(T('wz_open_tab'))} →</a></div>`; }
}
function wzSave(){
  const v=id=>$(id)?$(id).value:null;
  if(WZ===0){ const c=document.querySelector('input[name=wz-at]:checked'); if(c){ $('atype').value=c.value; $('thai').value=/[SBF]/.test(c.value)?'yes':'no'; } }
  if(WZ===1){ const pr=parseFloat(v('wz-price'))||0, dp=Math.min(100,Math.max(0,parseFloat(v('wz-down'))||0)); $('price').value=pr; $('down').value=Math.round(pr*dp/100); if(!num('apprais')) $('apprais').value=pr; }
  if(WZ===2){ $('inc').value=parseFloat(v('wz-inc'))||0; $('coinc').value=parseFloat(v('wz-coinc'))||0; $('debts').value=parseFloat(v('wz-debts'))||0; }
  if(WZ===3){ $('years').value=Math.min(40,Math.max(1,parseFloat(v('wz-years'))||30)); if(v('wz-start')) $('start').value=v('wz-start'); if(v('wz-tdate')) $('tdate').value=v('wz-tdate'); }
  if(WZ===4){ const c=document.querySelector('input[name=wz-r]:checked'), w=c?c.value:'best';
    if(w==='fixed'){ $('rmode').value='fixed'; $('frate').value=parseFloat(v('wz-frate'))||5; }
    if(w==='best'){ render(); const foreign=$('thai').value==='no'; const R=window.__R; const pool=R.BR.filter(x=>/foreign/i.test(x.bk.n)===foreign); const best=(pool.length?pool:R.BR).sort((a,c)=>a.tot-c.tot)[0]; BANK=best.i; $('bank').value=BANK; $('rmode').value='bank'; } }
  WI=null; render();
}

/* ---------- hooks into the existing app ---------- */
const _render=render;
render=function(){ _render(); try{ saveLoans(); if(document.querySelector('#v-loans.on')) renderLoans(); if(document.querySelector('#v-report.on')) renderReport(); renderReminders(); vaultDecorate();
  const n=$('banks-asof'); if(n) n.textContent=T('rates_asof').replace('{d}',fdateISO(RATES_DATE)); }catch(e){ console.error(e); } };
const _route=route; route=function(){ _route(); if(document.querySelector('#v-loans.on')) renderLoans(); if(document.querySelector('#v-report.on')) renderReport(); };
window.removeEventListener('hashchange',_route); window.addEventListener('hashchange',route);
// tracker shared per loan ("main" keeps the earlier data)
let trUnsub=null;
function subTracker(){ if(!DB) return; if(trUnsub){ try{trUnsub();}catch(e){} } trUnsub=DB.doc('tracker/'+LACT).onSnapshot(d=>{ const v=d.exists?d.data():null; if(v&&v.act&&JSON.stringify(v.act)!==JSON.stringify(ACT)){ ACT=v.act; renderMore(); } },()=>{}); }
saveAct=function(){ store.set('act',ACT); if(!DB) return; clearTimeout(actTimer); actTimer=setTimeout(()=>{ DB.doc('tracker/'+LACT).set({act:ACT,at:Date.now(),by:ME}).catch(()=>{$('tr-sync').textContent=T('fm_err');}); },800); };

document.addEventListener('click',async e=>{
  const t=e.target;
  if(t.id==='set-open'){ $('ab-mail').href='mailto:hennrywebworm@gmail.com?subject='+encodeURIComponent('Home Loan Planner '+(APPV||'web')); $('rt-info').textContent=ratesInfo(); $('ver-info').textContent=IS_APP&&APPV?T('ver_app').replace('{v}',APPV):T('ver_web'); $('ver-check').hidden=!IS_APP; applyTheme(); $('setdlg').showModal(); return; }
  if(t.closest('[data-close]')){ t.closest('dialog').close(); return; }
  const th=t.closest('button[data-theme]'); if(th){ THEME=th.dataset.theme; applyTheme(); render(); return; }
  const sw=t.closest('[data-acc]'); if(sw){ ACC=sw.dataset.acc; applyTheme(); render(); return; }
  if(t.id==='ver-check'){ $('ver-info').textContent='…'; checkUpdate(true); return; }
  if(t.id==='wiz-open'){ WZ=0; wzRender(); $('wizdlg').showModal(); return; }
  if(t.id==='wz-next'){ if(WZ>=WZN){ $('wizdlg').close(); store.set('wizdone',1); return; } wzSave(); WZ++; wzRender(); return; }
  if(t.id==='wz-back'){ if(WZ>0){ WZ--; wzRender(); } return; }
  if(t.id==='wz-skip'){ $('wizdlg').close(); store.set('wizdone',1); return; }
  if(t.closest('[data-wzgo]')){ $('wizdlg').close(); store.set('wizdone',1); return; }
  // loans
  if(t.id==='ln-add'||t.id==='ln-copy'){ saveLoans(); const n=LOANS.length+1, name=prompt(T('ln_ask'),T('ln_new').replace('{n}',n)); if(name===null) return;
    const id='L'+Date.now().toString(36); const base=Object.assign({},curLoan().inp); LOANS.push({id,name:(name.trim()||T('ln_new').replace('{n}',n)).slice(0,40),inp:base,act:{},docs:t.id==='ln-copy'?Object.assign({},DOCDONE):{}});
    openLoan(id); return; }
  const lo=t.closest('[data-lopen]'); if(lo){ openLoan(lo.dataset.lopen); return; }
  const lr=t.closest('[data-lren]'); if(lr){ const l=LOANS.find(x=>x.id===lr.dataset.lren); const name=prompt(T('ln_ask'),l.name); if(name&&name.trim()){ l.name=name.trim().slice(0,40); saveLoans(); renderLoans(); } return; }
  const ldl=t.closest('[data-ldel]'); if(ldl){ const l=LOANS.find(x=>x.id===ldl.dataset.ldel); if(!confirm(T('ln_confirm').replace('{n}',l.name))) return;
    if(VDB){ VAULT.filter(()=>l.id===LACT).forEach(()=>{}); await new Promise(res=>{ const q=vtx('readwrite').index('loan').openCursor(l.id); q.onsuccess=()=>{ const c=q.result; if(c){ c.delete(); c.continue(); } else res(); }; q.onerror=res; }); }
    LOANS=LOANS.filter(x=>x.id!==l.id); if(l.id===LACT){ LACT=LOANS[0].id; const n=LOANS[0]; ACT=n.act||{}; DOCDONE=n.docs||{}; if(n.inp){ const o=Object.assign({},n.inp); delete o.lang; importInputs(o); } vaultLoad(); } store.set('loans',LOANS); renderLoans(); return; }
  // vault
  const va=t.closest('[data-vadd]'); if(va){ e.preventDefault(); VDOC=va.dataset.vadd; $('vault-in').value=''; $('vault-in').click(); return; }
  const vv=t.closest('[data-vview]'); if(vv){ e.preventDefault(); vaultView(+vv.dataset.vview); return; }
  if(t.id==='v-dl'&&VOPEN){ saveFile(VOPEN.blob,VOPEN.name); return; }
  if(t.id==='v-del'&&VOPEN){ if(!confirm(T('vt_conf'))) return; await new Promise(res=>{ const q=vtx('readwrite').delete(VOPEN.id); q.onsuccess=res; q.onerror=res; }); $('vdlg').close(); VOPEN=null; await vaultLoad(); render(); return; }
  // reminders
  if(t.id==='rm-ics'){ try{ await saveFile(new Blob([icsText()],{type:'text/calendar'}),'home-loan-reminders.ics'); $('rm-msg').textContent=T('rm_ok'); }catch(err){} return; }
  if(t.id==='rm-phone'&&window.AndroidBridge){ if(t.dataset.on){ window.AndroidBridge.cancelReminders(); $('rm-msg').textContent=T('rm_phone_off'); } else { const list=phoneReminders(); window.AndroidBridge.scheduleReminders(JSON.stringify(list)); $('rm-msg').textContent=T('rm_phone_ok').replace('{n}',list.length); } renderReminders(); return; }
  // report
  if(t.id==='rp-print'){ printPage(T('rp_title')); return; }
});
document.addEventListener('change',e=>{ if(e.target.id==='vault-in'&&e.target.files&&e.target.files.length&&VDOC!=null){ vaultAdd(VDOC,[...e.target.files]); } });
document.addEventListener('input',e=>{ if(e.target.id==='payday'){ store.set('payday',e.target.value); renderReminders(); } },true);

/* ---------- start-up ---------- */
(function(){
  const pd=store.get('payday'); if(pd) $('payday').value=pd;
  // first run: adopt the inputs already on screen as the first loan
  const c=curLoan(); if(!c.inp){ saveLoans(); } else if(LOANS.length>1||c.id!=='main'){ ACT=c.act||ACT; DOCDONE=c.docs||DOCDONE; }
  const bd=document.createElement('p'); bd.className='hint'; bd.id='banks-asof'; const bn=document.querySelector('[data-t="banks_n"]'); if(bn) bn.after(bd);
  applyTheme(); uiInit();
  vaultOpen().then(db=>{ VDB=db; if(!db){ } else vaultLoad(); });
  loadRates();
  setTimeout(()=>checkUpdate(false),2500);
  if(!store.get('wizdone')&&window.__firstRun&&!(location.hash||'').startsWith('#p=')){ store.set('wizdone',1); setTimeout(()=>{ if(typeof qsOpen==='function') qsOpen(); else { WZ=0; wzRender(); $('wizdlg').showModal(); } },400); }
})();
