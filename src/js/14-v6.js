
/* ========== v6: payoff goal, debt planner, rental, handover inspection, moving in, renovation, calendar export, loan health ========== */
Object.assign(EN,{
 t_goal:'Debt-free by', t_debts:'Other debts', t_rental:'Rent it out', t_inspect:'Inspection', t_movein:'Moving in', t_reno:'Renovation', t_cal:'Calendar', t_health:'Loan health',
 gl_ok:'Pay {x} extra a month and the home is yours at {a} – {y} earlier, saving {s} interest.', gl_al:'Already on track: your loan ends at age {a}.', gl_no:'That target is too soon – even a large extra payment can’t finish by then. Try a later age.', gl_old:'Your loan now ends at age {a}. Many banks want it finished by 65–70.',
 gl_x:'Extra each month', gl_new:'New monthly total', gl_end:'Debt-free at age', gl_save:'Interest saved', gl_yrs:'{n} years', gl_lump:'Or one lump sum now', gl_age:'Age {a}',
 db_n0:'Name', db_bal:'Balance', db_rate:'Interest %', db_min:'Minimum / month', db_free:'Debt-free in', db_int:'Interest you will pay', db_minall:'Minimum payments now', db_boost:'Bigger home loan when cleared', db_ok:'All debts gone in {m} months, paying {x} interest. After that your bank can lend about {b} more.', db_none:'Add your credit cards, car loan and other debts.', db_stuck:'The payments are too small to ever clear these debts – raise the extra payment.', db_mo:'month {m}', db_dsr:'Debt-to-income now → after',
 db_sug:[['Credit card',30000,16,3000],['Car loan',250000,4.5,6500],['Personal loan',50000,22,2500]],
 rx_gross:'Gross yield', rx_net:'Net yield (before loan)', rx_cf:'Cash flow per month (year 1)', rx_coc:'Cash-on-cash return', rx_be:'Break-even rent', rx_tot:'Total gain after {n} years', rx_good:'Good investment: {y} net yield and the rent covers the loan with {x} a month left over.', rx_neg:'The rent doesn’t cover the costs: you add {x} a month in year 1. It can still pay off if prices rise – total gain after {n} years: {t}.', rx_bad:'Weak deal: you add {x} a month and lose money overall after {n} years ({t}). Look for a lower price or higher rent.',
 in_ok:'OK', in_bad:'Defect', in_na:'N/A', in_note:'What is wrong?', in_ai:'✦ Describe from photo', in_aiw:'Looking…', in_photo:'📷', in_checked:'Checked', in_defects:'Defects', in_left:'Not checked yet', in_none:'No defects found yet.', in_title:'Defect list', in_to:'To: the project developer / juristic office', in_by:'Reported by', in_copied:'Copied.', in_new:'Start a new inspection? The current results will be cleared.',
 in_areas:{living:'Living room',bed:'Bedroom {n}',bath:'Bathroom {n}',kitchen:'Kitchen',balcony:'Balcony',outside:'Outside & roof',system:'Whole home'},
 in_items:{walls:'Walls and ceiling – no cracks, stains or patchy paint',floor:'Floor – tap the tiles: no hollow sound, chips or uneven joints',door:'Doors open, close and lock smoothly',window:'Windows and sliding doors – no gaps, leaks or stiff locks',sock:'Every socket works (use a tester or phone charger)',light:'Lights and switches work',ac:'Air-con cools and drains properly',tiles:'Wall tiles – straight, no cracks or missing grout',slope:'Floor slopes to the drain – no pooling water',tap:'Taps and shower – pressure, hot water, no leaks',toilet:'Toilet flushes, refills and does not leak',drain:'Drains – pour water, it flows away fast',heater:'Water heater works and has earth leakage protection',sink:'Sink and pipes under it – no leaks',cab:'Cabinets and counter – fixed, doors aligned',hood:'Cooker hood / extractor works',rail:'Railing is firm and the floor drains after water test',roof:'Roof and ceiling – no leak marks (check after rain)',gutter:'Gutters and downpipes are clear',fence:'Fence, gate and driveway – no cracks or sinking',ext:'Outside walls – no cracks, paint is even',panel:'Breaker panel labelled; earth leakage (RCD) trip works',meter:'Water meter does not move with all taps closed (hidden leak)',net:'Internet / TV / phone points work',keys:'All keys, key cards and remotes handed over'},
 mv_items:[[-14,'pack','Book movers and start packing',''],[-7,'elec','Transfer the electricity meter to your name (MEA / PEA)','ID card or passport, sale contract or title deed, house registration copy'],[-7,'water','Transfer the water meter (MWA / PWA)','ID card or passport, title deed or sale contract'],[-7,'net','Order internet and TV',''],[0,'keys','Collect all keys, key cards, remotes and parking sticker; photograph the meter readings',''],[0,'lock','Change the locks or door codes',''],[1,'jur','Register with the juristic office and set up the common-fee payment','Copy of title deed, ID card'],[1,'ins','Start fire and home contents insurance',''],[1,'tm30','The owner files TM30 (foreigner’s address) within 24 hours','Passport, TM6 / visa page, title deed','f'],[15,'reg','Move your name into the house registration (ทะเบียนบ้าน) at the district office – within 15 days','ID card, house registration book, transfer documents'],[15,'yellow','Ask for a yellow house book (ทร.13) at the district office','Passport, work permit, title deed, 2 witnesses','f'],[30,'addr','Update your address: bank, employer, social security, insurance, car','House registration'],[30,'90d','Update your address for the 90-day report and work permit','Passport, TM30 receipt','f'],[30,'auto','Set up autopay for electricity, water, internet and the home loan',''],[60,'warr','Report any defects to the developer while the warranty lasts','Your inspection report']],
 mv_done:'{d} of {t} done', mv_due:'due {d}', mv_docs:'Bring',
 rn_job:'Job', rn_room:'Room', rn_quote:'Quote', rn_paid:'Paid', rn_total:'Total budget', rn_paidt:'Paid so far', rn_left:'Still to pay', rn_need:'To borrow', rn_month:'Loan payment / month', rn_dsr:'Debt-to-income with it', rn_ok:'Your cash covers it – nothing to borrow.', rn_loan:'Borrow {x}: about {m} a month for {y} years. Your debt-to-income becomes {d}.', rn_hi:'Borrow {x}: about {m} a month – your debt-to-income goes to {d}, over the bank limit. Spread the work out or save first.',
 rn_sug:[['Built-in wardrobes','Bedroom',60000],['Kitchen counter and cabinets','Kitchen',90000],['Air-conditioners (2 units)','Whole home',50000],['Curtains and blinds','Whole home',25000],['Water heater and water filter','Bathroom',12000],['Mosquito screens','Whole home',15000],['Furniture','Living room',80000]],
 cl_how:['Download the file.','Google Calendar on a computer: Settings → Import & export → Import, choose the file.','iPhone / Mac: open the file and tap Add all.','Android: open it with Google Calendar or your calendar app.'], cl_done:'Calendar file saved: {f}', cl_n:'{n} events', cl_pmt:'Home loan payment #{k}', cl_ratech:'Interest rate changes to {r}', cl_promo:'Promotion rate ends – ask for retention or refinance', cl_cert:'Get the home-loan interest certificate for tax', cl_file:'Last day to file income tax (paper)', cl_more:'…and {n} more',
 hs_grades:[[85,'Excellent'],[70,'Healthy'],[55,'Needs attention'],[0,'At risk']], hs_go:'Fix it',
 hs_f:{dsr:['Affordability','Payments are {p} of income (bank limit {l})','Lower your debt-to-income – clear small debts first'],rate:['Interest rate','Your plan costs {x} more interest than the best bank','Compare banks or ask for a lower rate'],em:['Emergency fund','{n} months of spending saved','Save at least 3–6 months of spending'],ltv:['Equity','You owe {p} of the home’s value','Pay down to below 80% loan-to-value'],extra:['Paying extra','{t}','Add a small extra payment each month'],track:['On track','{t}','Log your payments and catch up'],promo:['Promotion end','{t}','Plan your retention or refinance before the promotion ends'],care:['Home & insurance','{t}','Set up home care: insurance, tax and upkeep']},
 hs_t:{ex1:'You pay extra – well done',ex0:'Only the minimum installment',tr1:'Up to date',tr0:'Behind your plan by {x}',tr2:'Loan not started yet',pr1:'No promotion ending soon',pr0:'Promotion ends {d}',ca1:'Set up and up to date',ca0:'{n} overdue',ca2:'Not set up yet'}
});
(function(){ const x=window.I18N6||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
GROUPS.plan.push('goal','debts'); GROUPS.compare.push('rental'); GROUPS.buy.splice(GROUPS.buy.indexOf('contract')+1,0,'inspect'); GROUPS.own.unshift('movein'); GROUPS.own.splice(GROUPS.own.indexOf('value')+1,0,'reno'); GROUPS.tools.unshift('health'); GROUPS.tools.splice(GROUPS.tools.indexOf('letters')+1,0,'cal');
(function(){ const tabs=document.querySelector('nav.tabs'); [['goal','t_goal','Debt-free by'],['debts','t_debts','Other debts'],['rental','t_rental','Rent it out'],['inspect','t_inspect','Inspection'],['movein','t_movein','Moving in'],['reno','t_reno','Renovation'],['cal','t_cal','Calendar'],['health','t_health','Loan health']].forEach(([h,k,l])=>{ const a=document.createElement('a'); a.href='#'+h; a.dataset.t=k; a.textContent=l; tabs.appendChild(a); if(typeof DEFAULT==='object') DEFAULT[k]=l; }); })();
const V6IN=['gl-age','gl-tgt','db-extra','db-m','rt-rent','rt-vac','rt-mgmt','rt-maint','rt-tax','rt-up','rt-g','rt-yrs','in-proj','in-date','in-bed','in-bath','mv-day','mv-kind','rn-cash','rn-rate','rn-yrs'];
const V6CK=['mv-fgn','cl-pay','cl-rate','cl-care','cl-jr','cl-mv','cl-tax'];
const v6n=id=>{ const v=parseFloat($(id).value); return isFinite(v)?v:0; };

/* ---------- debt-free by age ---------- */
function goalCalc(){ const R=window.__R, P=R.P, age=v6n('gl-age'), tgt=v6n('gl-tgt'), k0=Math.max(1,monthIndex($('start').value||'2027-01')), done=Math.max(0,k0-1);
  const months=Math.round((tgt-age)*12)+done, r=extraForTarget(P,months,k0), baseEnd=age+(r.base.count-done)/12;
  return {age,tgt,k0,done,months,r,baseEnd,newEnd:r.s?age+(r.s.count-done)/12:null}; }
function renderGoal(){ const g=goalCalc(), R=window.__R, bn=$('gl-banner'); $('gl-range').value=g.tgt;
  if(g.r.extra===null){ bn.className='banner bad'; bn.textContent=T('gl_no'); }
  else if(g.r.extra===0){ bn.className='banner '+(g.baseEnd>70?'warn':'good'); bn.textContent=T('gl_al').replace('{a}',g.baseEnd.toFixed(1))+(g.baseEnd>70?' '+T('gl_old').replace('{a}',g.baseEnd.toFixed(1)):''); }
  else { bn.className='banner good'; bn.textContent=T('gl_ok').replace('{x}',fm(g.r.extra)).replace('{a}',g.newEnd.toFixed(1)).replace('{y}',T('gl_yrs').replace('{n}',(g.baseEnd-g.newEnd).toFixed(1))).replace('{s}',fm(g.r.base.tint-g.r.s.tint)); }
  const s=g.r.s||g.r.base, cur=s.rows[g.k0-1]; let lump=null;
  if(g.r.extra){ let lo=0,hi=R.S.L; for(let i=0;i<36;i++){ const m=(lo+hi)/2; if(schedule(Object.assign({},R.P,{lump2At:g.k0,lump2:m})).count<=g.months) hi=m; else lo=m; } lump=Math.ceil(hi/1000)*1000; }
  tiles('gl-tiles',[{k:T('gl_x'),v:g.r.extra==null?'–':fm(g.r.extra),good:g.r.extra===0},{k:T('gl_new'),v:cur?fm(cur.paid):'–'},{k:T('gl_end'),v:(g.newEnd??g.baseEnd).toFixed(1)},{k:T('gl_save'),v:g.r.s?fm(g.r.base.tint-g.r.s.tint):'–',good:true},{k:T('gl_lump'),v:lump?fm(lump):'–'}]);
  const pts=sch=>{ const a=[]; for(let t=0;t*12<=sch.count+12;t++){ const k=g.done+t*12; a.push([Math.round(g.age+t),balAfter(sch,Math.min(k,sch.count))]); if(k>=sch.count) break; } return a; };
  lineChart('ch-goal',[{pts:pts(g.r.base),color:'var(--chart-2)',dash:true,w:2},{pts:pts(s),color:'var(--good)',fill:true}],{label:T('gl_c'),xmin:Math.round(g.age)});
}

/* ---------- other debts ---------- */
let DEBTS=store.get('debtlist')||[];
function debtCalc(){ const R=window.__R, ex=Math.max(0,v6n('db-extra')), pl=debtPlan(DEBTS,ex,$('db-m').value), inc=R.inc||0;
  const P=R.P, inst=R.S.first, dNow=pl.minAll, cap=inc*R.lim, roomNow=Math.max(0,cap-dNow), roomAfter=Math.max(0,cap);
  const perB=inst/Math.max(1,R.S.L); return {pl,dsrNow:inc?(inst+dNow)/inc:0,dsrAfter:inc?inst/inc:0,boost:perB>0?(roomAfter-roomNow)/perB:0}; }
function renderDebts(){ const el=$('db-list');
  if(!(document.activeElement&&el.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'))
  el.innerHTML=DEBTS.length?`<div class="scroll"><table class="hc"><tr><th>${esc(T('db_n0'))}</th><th>${esc(T('db_bal'))}</th><th>${esc(T('db_rate'))}</th><th>${esc(T('db_min'))}</th><th></th></tr>`+DEBTS.map((d,i)=>`<tr><td><input data-db="${i}" data-f="n" value="${esc(d.n)}" maxlength="40" aria-label="${esc(T('db_n0'))}"></td><td><input data-db="${i}" data-f="bal" type="number" step="1000" value="${d.bal}" aria-label="${esc(T('db_bal'))}"></td><td><input data-db="${i}" data-f="rate" type="number" step="0.5" value="${d.rate}" aria-label="${esc(T('db_rate'))}"></td><td><input data-db="${i}" data-f="min" type="number" step="100" value="${d.min}" aria-label="${esc(T('db_min'))}"></td><td><button class="x" data-dbdel="${i}" aria-label="Delete">×</button></td></tr>`).join('')+'</table></div>':`<p class="hint">${esc(T('db_none'))}</p>`;
  const c=debtCalc(), bn=$('db-banner');
  if(!DEBTS.length){ bn.className='banner'; bn.textContent=T('db_none'); } else if(c.pl.stuck){ bn.className='banner bad'; bn.textContent=T('db_stuck'); }
  else { bn.className='banner good'; bn.textContent=T('db_ok').replace('{m}',c.pl.months).replace('{x}',fm(c.pl.interest)).replace('{b}',fm(c.boost)); }
  tiles('db-tiles',[{k:T('db_free'),v:DEBTS.length&&!c.pl.stuck?T('bn_months').replace('{n}',c.pl.months):'–'},{k:T('db_int'),v:fm(c.pl.interest)},{k:T('db_minall'),v:fm(c.pl.minAll)},{k:T('db_dsr'),v:pc(c.dsrNow,0)+' → '+pc(c.dsrAfter,0),good:true},{k:T('db_boost'),v:fm(c.boost),good:c.boost>0}]);
  $('db-order').innerHTML=c.pl.order.map(o=>`<li><b>${esc(o.n||'—')}</b> – ${esc(T('db_mo').replace('{m}',o.month))}</li>`).join('');
}

/* ---------- rent it out ---------- */
function rentalData(){ const R=window.__R, P=R.P, lv=livingCalc(), yrs=Math.max(1,Math.min(40,Math.round(v6n('rt-yrs'))||10));
  const fees=P.price*.01+R.S.L*.01+3000;
  return rentalCalc({price:P.price,down:P.down,closing:fees,rent:v6n('rt-rent'),vac:v6n('rt-vac'),cfee:lv.common,mgmt:v6n('rt-mgmt')/100,maint:v6n('rt-maint')/100,insure:num('lv-ins'),ltax:landTax(P.price,'other'),taxRate:+$('rt-tax').value,rentUp:v6n('rt-up')/100,growth:v6n('rt-g')/100,years:yrs,pay:R.S.rows.map(r=>r.paid),balEnd:balAfter(R.S,Math.min(yrs*12,R.S.count))}); }
function renderRental(){ const d=rentalData(), n=Math.round(v6n('rt-yrs'))||10, bn=$('rt-banner');
  if(d.cf1>=0&&d.net>=.03){ bn.className='banner good'; bn.textContent=T('rx_good').replace('{y}',pc(d.net,1)).replace('{x}',fm(d.cf1)); }
  else if(d.total>0){ bn.className='banner warn'; bn.textContent=T('rx_neg').replace('{x}',fm(-d.cf1)).replace('{n}',n).replace('{t}',fm(d.total)); }
  else { bn.className='banner bad'; bn.textContent=T('rx_bad').replace('{x}',fm(Math.abs(d.cf1))).replace('{n}',n).replace('{t}',fm(d.total)); }
  tiles('rt-tiles',[{k:T('rx_gross'),v:pc(d.gross,1)},{k:T('rx_net'),v:pc(d.net,1),good:d.net>=.04},{k:T('rx_cf'),v:fm(d.cf1),good:d.cf1>=0},{k:T('rx_coc'),v:pc(d.coc,1),good:d.coc>0},{k:T('rx_be'),v:d.breakeven?fm(d.breakeven):'–'},{k:T('rx_tot').replace('{n}',n),v:fm(d.total),good:d.total>0}]);
  barChart('ch-rental',d.rows.map(r=>({l:String(r.y),v:Math.abs(r.cf),c:r.cf>=0?'var(--good)':'var(--bad)'})),{label:T('rx_c')});
}

/* ---------- handover inspection ---------- */
let INS=store.get('insp')||{}, INSU={};
const IN_T={living:['walls','floor','door','window','sock','light','ac'],bed:['walls','floor','door','window','sock','light','ac'],bath:['tiles','slope','tap','toilet','drain','heater','door','light'],kitchen:['sink','cab','hood','sock','tiles','floor'],balcony:['rail','floor','door','light'],outside:['roof','gutter','fence','ext'],system:['panel','meter','net','keys']};
function inAreas(){ const a=[['living','living',0]], nb=Math.max(0,Math.min(8,Math.round(v6n('in-bed')))), nt=Math.max(1,Math.min(8,Math.round(v6n('in-bath'))||1));
  for(let i=1;i<=nb;i++) a.push(['bed'+i,'bed',i]); for(let i=1;i<=nt;i++) a.push(['bath'+i,'bath',i]); a.push(['kitchen','kitchen',0],['balcony','balcony',0],['outside','outside',0],['system','system',0]); return a; }
function inName(t,i){ const n=T('in_areas')[t]||t; return n.replace('{n}',i); }
function inStats(){ let c=0,b=0,t=0; inAreas().forEach(([id,ty])=>IN_T[ty].forEach(it=>{ t++; const s=(INS[id]||{})[it]; if(s&&s.s){ c++; if(s.s==='bad') b++; } })); return {c,b,t}; }
async function inPhotos(key){ if(!VDB) return []; const rows=await new Promise(res=>{ const q=vtx('readonly').index('loan').getAll('insp:'+key); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); }); return rows; }
function renderInspect(){
  if(!$('in-date').value) $('in-date').value=todayISO();
  const st=inStats(); tiles('in-tiles',[{k:T('in_checked'),v:st.c+' / '+st.t},{k:T('in_defects'),v:String(st.b),good:!st.b},{k:T('in_left'),v:String(st.t-st.c)}]);
  const el=$('in-areas'); if(el.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'&&document.activeElement.type!=='file') return;
  const items=T('in_items'), open=el.dataset.open||'living';
  el.innerHTML=inAreas().map(([id,ty,i])=>{ const A=INS[id]||{}, bad=IN_T[ty].filter(it=>(A[it]||{}).s==='bad').length, ck=IN_T[ty].filter(it=>(A[it]||{}).s).length;
    return `<details class="panel inarea" data-area="${id}" ${open===id?'open':''}><summary><b>${esc(inName(ty,i))}</b><span class="hint">${ck}/${IN_T[ty].length}${bad?` · <span style="color:var(--bad)">${bad} ${esc(T('in_defects'))}</span>`:''}</span></summary>`
     +IN_T[ty].map(it=>{ const s=A[it]||{}, k=id+':'+it; return `<div class="initem ${s.s||''}"><div class="t">${esc(items[it]||it)}</div><div class="seg" role="radiogroup">${['ok','bad','na'].map(v=>`<button type="button" role="radio" aria-checked="${s.s===v}" class="${s.s===v?'on '+v:''}" data-in="${k}" data-v="${v}">${esc(T('in_'+v))}</button>`).join('')}</div>`
       +(s.s==='bad'?`<div class="inbad"><input data-innote="${k}" value="${esc(s.note||'')}" placeholder="${esc(T('in_note'))}" maxlength="300" aria-label="${esc(T('in_note'))}"><label class="btn" title="photo"><span>${T('in_photo')}</span><input type="file" accept="image/*" capture="environment" data-inph="${k}" hidden></label>${window.claude&&window.claude.use?`<button class="btn" data-inai="${k}">${esc(T('in_ai'))}</button>`:''}<div class="thumbs" data-inthumbs="${k}"></div></div>`:'')+`</div>`; }).join('')+`</details>`; }).join('');
  el.querySelectorAll('[data-inthumbs]').forEach(async d=>{ const ph=await inPhotos(d.dataset.inthumbs); d.innerHTML=ph.map(p=>{ const u=INSU[p.id]||(INSU[p.id]=URL.createObjectURL(p.blob)); return `<span class="tw"><img src="${u}" alt=""><button class="x" data-inphdel="${p.id}" aria-label="Delete">×</button></span>`; }).join(''); });
}
async function inDefects(){ const out=[], items=T('in_items'); for(const [id,ty,i] of inAreas()) for(const it of IN_T[ty]){ const s=(INS[id]||{})[it]; if(s&&s.s==='bad'){ const ph=await inPhotos(id+':'+it); out.push({area:inName(ty,i),item:items[it]||it,note:s.note||'',ph}); } } return out; }
async function inReport(){ const d=await inDefects(), r=$('in-report');
  r.innerHTML=`<h2>${esc(T('in_title'))}</h2><p class="hint">${esc($('in-proj').value||'')} · ${esc(fdateISO($('in-date').value||todayISO()))}<br>${esc(T('in_to'))}</p>`+(d.length?`<ol class="inrep">`+d.map(x=>`<li><b>${esc(x.area)}</b> – ${esc(x.item)}${x.note?`<br><span>${esc(x.note)}</span>`:''}${x.ph.length?`<div class="thumbs">${x.ph.map(p=>`<img src="${INSU[p.id]||(INSU[p.id]=URL.createObjectURL(p.blob))}" alt="">`).join('')}</div>`:''}</li>`).join('')+`</ol>`:`<p>${esc(T('in_none'))}</p>`)
   +`<p class="hint">${esc(T('in_by'))}: ………………………… · ${esc(T('dev_by')||'')}</p><p><button class="btn solid" id="in-print">${esc(T('lt_print'))}</button></p>`;
  r.hidden=false; r.scrollIntoView({behavior:'smooth'}); }
async function inText(){ const d=await inDefects(); return `${T('in_title')} – ${$('in-proj').value||''} – ${fdateISO($('in-date').value||todayISO())}\n\n`+(d.length?d.map((x,i)=>`${i+1}. ${x.area} – ${x.item}${x.note?'\n   '+x.note:''}`).join('\n'):T('in_none')); }

/* ---------- moving in ---------- */
let MV=store.get('movein')||{};
function mvItems(){ const f=$('mv-fgn').checked, day=$('mv-day').value||$('tdate').value||todayISO(), condo=$('mv-kind').value==='condo';
  return T('mv_items').filter(x=>(x[4]!=='f'||f)&&!(x[1]==='yellow'&&!f)).filter(x=>!(x[1]==='jur'&&!condo&&false)).map(([o,k,t,d])=>({k,t,d,date:isoAdd2(day,o)})); }
function isoAdd2(iso,days){ const [y,m,d]=iso.split('-').map(Number); return new Date(Date.UTC(y,m-1,d+days)).toISOString().slice(0,10); }
function renderMovein(){ if(!$('mv-day').value&&$('tdate').value) $('mv-day').placeholder=$('tdate').value;
  const L=mvItems(), done=L.filter(x=>MV[x.k]).length; $('mv-prog').style.width=(L.length?done/L.length*100:0)+'%'; $('mv-pt').textContent=T('mv_done').replace('{d}',done).replace('{t}',L.length);
  $('mv-list').innerHTML=L.map(x=>{ const dd=dayDiff(x.date); return `<li class="doc ${MV[x.k]?'done':''}"><input type="checkbox" data-mv="${x.k}" ${MV[x.k]?'checked':''} aria-label="${esc(x.t)}"><div><span class="t">${esc(x.t)}</span><span class="hint" style="display:block">${esc(fdateISO(x.date))}${!MV[x.k]&&dd<0?' · <b style="color:var(--bad)">'+esc(T('hc_over'))+'</b>':''}${x.d?' · '+esc(T('mv_docs'))+': '+esc(x.d):''}</span>${x.k==='warr'?` <a href="#inspect">${esc(T('t_inspect'))} →</a>`:''}</div></li>`; }).join(''); }

/* ---------- renovation ---------- */
let RENO=store.get('reno')||[];
function renoCalc(){ const R=window.__R, tot=RENO.reduce((s,r)=>s+(+r.quote||0),0), paid=RENO.reduce((s,r)=>s+Math.min(+r.paid||0,+r.quote||0),0), left=tot-paid, need=Math.max(0,left-Math.max(0,v6n('rn-cash'))),
  rate=v6n('rn-rate')/100/12, n=Math.max(1,Math.round(v6n('rn-yrs')))*12, m=need?pmt(rate,n,need):0, dsr=R.inc?(R.S.first+R.debts+m)/R.inc:0; return {tot,paid,left,need,m,dsr,lim:R.lim}; }
function renderReno(){ const el=$('rn-list');
  if(!(document.activeElement&&el.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'))
  el.innerHTML=RENO.length?`<div class="scroll"><table class="hc"><tr><th>${esc(T('rn_job'))}</th><th>${esc(T('rn_room'))}</th><th>${esc(T('rn_quote'))}</th><th>${esc(T('rn_paid'))}</th><th></th></tr>`+RENO.map((r,i)=>`<tr><td><input data-rn="${i}" data-f="n" value="${esc(r.n)}" maxlength="60" aria-label="${esc(T('rn_job'))}"></td><td><input data-rn="${i}" data-f="room" value="${esc(r.room||'')}" maxlength="30" aria-label="${esc(T('rn_room'))}"></td><td><input data-rn="${i}" data-f="quote" type="number" step="1000" value="${+r.quote||0}" aria-label="${esc(T('rn_quote'))}"></td><td><input data-rn="${i}" data-f="paid" type="number" step="1000" value="${+r.paid||0}" aria-label="${esc(T('rn_paid'))}"></td><td><button class="x" data-rndel="${i}" aria-label="Delete">×</button></td></tr>`).join('')+'</table></div>':'';
  const c=renoCalc(), bn=$('rn-banner'), y=Math.round(v6n('rn-yrs'))||10;
  if(!c.need){ bn.className='banner good'; bn.textContent=T('rn_ok'); } else { const hi=c.dsr>c.lim; bn.className='banner '+(hi?'bad':'warn'); bn.textContent=T(hi?'rn_hi':'rn_loan').replace('{x}',fm(c.need)).replace('{m}',fm(c.m)).replace('{y}',y).replace('{d}',pc(c.dsr,0)); }
  tiles('rn-tiles',[{k:T('rn_total'),v:fm(c.tot)},{k:T('rn_paidt'),v:fm(c.paid),good:true},{k:T('rn_left'),v:fm(c.left)},{k:T('rn_need'),v:fm(c.need)},{k:T('rn_month'),v:fm(c.m)},{k:T('rn_dsr'),v:pc(c.dsr,0),good:c.dsr<=c.lim}]);
  const by={}; RENO.forEach(r=>{ const k=r.room||'—'; by[k]=(by[k]||0)+(+r.quote||0); }); const cols=['var(--accent)','var(--chart-2)','var(--chart-3)','var(--good)','var(--warn)','var(--bad)'];
  barChart('ch-reno',Object.entries(by).map(([l,v],i)=>({l,v,c:cols[i%cols.length]})),{horizontal:true,label:T('rn_c')}); }

/* ---------- calendar export ---------- */
function calEvents(){ const R=window.__R, P=R.P, start=$('start').value||'2027-01', day=Math.min(28,Math.max(1,Math.round(num('payday'))||1)), t=todayISO(), ev=[];
  if($('cl-pay').checked){ const k0=Math.max(1,monthIndex(start)); for(let k=k0;k<k0+24&&k<=R.S.count;k++){ const d=addMonthsISO(start,k-1,day); if(d>=t) ev.push({d,t:T('cl_pmt').replace('{k}',k)+' – '+fm(R.S.rows[k-1].paid)+' '+CURR,id:'pay'+k}); } }
  if($('cl-rate').checked&&P.rmode!=='fixed'&&P.steps){ mergeSteps(P.steps).filter(s=>s.from>1).forEach(s=>{ const d=addMonthsISO(start,(s.from-1)*12,day); if(d>=t) ev.push({d,t:T('cl_ratech').replace('{r}',pc(s.rate)),id:'rate'+s.from}); });
    const pe=P.rmode==='bank'?4:(mergeSteps(P.steps).find(s=>s.from>1)||{}).from; if(pe){ const d=isoAdd2(addMonthsISO(start,(pe-1)*12,day),-90); if(d>=t) ev.push({d,t:T('cl_promo'),id:'promo'}); } }
  if($('cl-care').checked) CARE.forEach(c=>{ if(c.next) ev.push({d:c.next,t:'🛠️ '+c.n,id:'care'+c.id,rr:c.every>0?`FREQ=MONTHLY;INTERVAL=${c.every}`:null}); });
  if($('cl-jr').checked&&$('tdate').value) journeyDates($('tdate').value,start).forEach(j=>{ if(!JDONE[j.key]&&j.date>=t) ev.push({d:j.date,t:'🏠 '+jrTxt(j.key)[0],id:'jr'+j.key}); });
  if($('cl-mv').checked) mvItems().forEach(x=>{ if(!MV[x.k]&&x.date>=t) ev.push({d:x.date,t:'📦 '+x.t,id:'mv'+x.k}); });
  if($('cl-tax').checked){ const y=+t.slice(0,4)+(t.slice(5)>'03-31'?1:0); ev.push({d:`${y}-01-15`,t:T('cl_cert'),id:'cert',rr:'FREQ=YEARLY'},{d:`${y}-03-31`,t:T('cl_file'),id:'file',rr:'FREQ=YEARLY'}); }
  return ev.sort((a,b)=>a.d<b.d?-1:1); }
function icsText(ev){ const esc2=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n'), stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const fold=l=>{ const out=[]; let s=l; while(new TextEncoder().encode(s).length>73){ let n=60; out.push(s.slice(0,n)); s=' '+s.slice(n); } out.push(s); return out.join('\r\n'); };
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Henry Poudel//Home Loan Planner//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:Home Loan Planner'];
  ev.forEach(e=>{ const d=e.d.replace(/-/g,''), nx=isoAdd2(e.d,1).replace(/-/g,''); L.push('BEGIN:VEVENT','UID:'+e.id+'-'+d+'@home-loan-planner','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+nx,fold('SUMMARY:'+esc2(e.t))); if(e.rr) L.push('RRULE:'+e.rr); L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc2(e.t).slice(0,60),'TRIGGER:-PT15H','END:VALARM','END:VEVENT'); });
  L.push('END:VCALENDAR'); return L.join('\r\n')+'\r\n'; }
function renderCal(){ const ev=calEvents(); $('cl-how').innerHTML=T('cl_how').map(s=>`<li>${esc(s)}</li>`).join('');
  $('cl-list').innerHTML=ev.slice(0,14).map(e=>`<li class="info"><span class="e">🗓️</span><div><b>${esc(e.t)}</b><span>${esc(fdateISO(e.d))}</span></div></li>`).join('')+(ev.length>14?`<li class="info"><span class="e">…</span><div><b>${esc(T('cl_more').replace('{n}',ev.length-14))}</b></div></li>`:''); }

/* ---------- loan health ---------- */
function healthCalc(){ const R=window.__R, P=R.P, F=[], hf=T('hs_f'), ht=T('hs_t');
  const add=(k,w,s,detail,go)=>F.push({k,w,s:Math.max(0,Math.min(1,s)),name:hf[k][0],detail,act:hf[k][2],go});
  const dsr=R.inc?R.dsrv:0; add('dsr',20,!R.inc?.6:dsr<=R.lim*.75?1:dsr<=R.lim?.6:.2,hf.dsr[1].replace('{p}',pc(dsr,0)).replace('{l}',pc(R.lim,0)),'#debts');
  const best=[...R.BR].sort((a,b)=>a.tot-b.tot)[0], diff=best?R.B0.tint-best.tot:0, rel=R.B0.tint?diff/R.B0.tint:0; add('rate',15,diff<=0?1:rel<.05?.75:rel<.12?.5:.25,hf.rate[1].replace('{x}',fm(Math.max(0,diff))),'#banks');
  const b=budgetCalc(), spend=b&&b.spend?b.spend:R.S.first+livingCalc().month, em=(store.get('v4_fb-emerg')!=null?+store.get('v4_fb-emerg'):0)||(+store.get('v5_bn-em')||0), mo=spend?em/spend:0;
  add('em',15,mo>=6?1:mo>=3?.75:mo>=1?.4:.1,hf.em[1].replace('{n}',mo.toFixed(1)),'#budget');
  const V=(+store.get('v5_hv-now'))||P.price, owe=balNow(), ltv=V?owe/V:1; add('ltv',10,ltv<=.8?1:ltv<=.9?.7:.4,hf.ltv[1].replace('{p}',pc(ltv,0)),'#value');
  const ex=(P.xval>0)||(P.lump>0)||Object.keys(ACT).some(k=>R.S.rows[k-1]&&ACT[k]>R.S.rows[k-1].sched+1); add('extra',10,ex?1:.5,hf.extra[1].replace('{t}',ex?ht.ex1:ht.ex0),'#whatif');
  const k=monthIndex($('start').value||'2027-01'), tr=trackerReplay(P,ACT); let trS=1,trT=ht.tr2; if(k>=1){ if(tr.logged&&tr.ahead<-100){ trS=.3; trT=ht.tr0.replace('{x}',fm(-tr.ahead)); } else trT=ht.tr1; } add('track',10,trS,hf.track[1].replace('{t}',trT),'#tracker');
  let prS=1,prT=ht.pr1; if(P.rmode!=='fixed'&&P.steps){ const pe=P.rmode==='bank'?4:(mergeSteps(P.steps).find(s=>s.from>1)||{}).from; if(pe){ const end=addMonthsISO($('start').value||'2027-01',(pe-1)*12,1), n=dayDiff(end); if(n>=0&&n<=180){ prS=.4; prT=ht.pr0.replace('{d}',fdateISO(end)); } } } add('promo',10,prS,hf.promo[1].replace('{t}',prT),'#refi');
  const cc=careCalc(); add('care',10,!CARE.length?.6:cc.over.length?.4:1,hf.care[1].replace('{t}',!CARE.length?ht.ca2:cc.over.length?ht.ca0.replace('{n}',cc.over.length):ht.ca1),'#care');
  const score=Math.round(F.reduce((s,f)=>s+f.w*f.s,0)); return {score,F,top:[...F].filter(f=>f.s<1).sort((a,b)=>b.w*(1-b.s)-a.w*(1-a.s)).slice(0,3),grade:(T('hs_grades').find(g=>score>=g[0])||[0,''])[1]}; }
function renderHealth(){ const h=healthCalc(); ring('hs-ring',h.score/100); $('hs-num').innerHTML=`<div>${h.score}<small>/100</small></div>`; $('hs-grade').textContent=h.grade;
  $('hs-top').innerHTML=h.top.length?h.top.map(f=>`<li><b>${esc(f.act)}</b><br><span class="hint">${esc(f.name)}: ${esc(f.detail)}</span> <a href="${f.go}">${esc(T('hs_go'))} →</a></li>`).join(''):`<li>${esc(T('al_ok'))}</li>`;
  $('hs-parts').innerHTML=h.F.map(f=>`<div class="hsrow"><div><b>${esc(f.name)}</b><span class="hint">${esc(f.detail)}</span></div><div class="prog"><b style="width:${Math.round(f.s*100)}%;background:${f.s>=.75?'var(--good)':f.s>=.5?'var(--warn)':'var(--bad)'}"></b></div><span class="num">${Math.round(f.w*f.s)}/${f.w}</span></div>`).join(''); }

/* ---------- wiring ---------- */
const _home6=renderHome; renderHome=function(){ _home6(); try{ const h=healthCalc(); let el=$('hm-health'); if(!el){ const al=$('alerts'), host=al.closest('.panel')||al; host.insertAdjacentHTML('beforebegin','<a id="hm-health" class="hmhealth" href="#health"></a>'); el=$('hm-health'); }
  el.innerHTML=`<span class="sc ${h.score>=70?'g':h.score>=55?'w':'b'}">${h.score}</span><span><b>${esc(T('t_health'))}: ${esc(h.grade)}</b><small>${h.top[0]?esc(h.top[0].act):''}</small></span><span aria-hidden="true">→</span>`; }catch(e){ console.error(e); } };
const _smart6=smartAlerts; smartAlerts=function(){ const out=_smart6(); try{ const L=mvItems(); if($('mv-day').value||Object.keys(MV).length){ L.filter(x=>!MV[x.k]).forEach(x=>{ const d=dayDiff(x.date); if(d>=-3&&d<=7) out.push({lv:d<0?'warn':'info',e:'📦',t:x.t,s:fdateISO(x.date),go:'#movein'}); }); } }catch(e){} return out; };
const _v5=renderV4; renderV4=function(){ _v5(); if(!window.__R) return; const v=curView();
  try{ if(v==='goal') renderGoal(); else if(v==='debts') renderDebts(); else if(v==='rental') renderRental(); else if(v==='inspect') renderInspect(); else if(v==='movein') renderMovein(); else if(v==='reno') renderReno(); else if(v==='cal') renderCal(); else if(v==='health') renderHealth(); }catch(e){ console.error(e); } };
const V6VIEWS=['goal','debts','rental','inspect','movein','reno','cal','health'];
const _route6=route; route=function(){ _route6(); if(V6VIEWS.includes(curView())) renderV4(); };
window.removeEventListener('hashchange',_route6); window.addEventListener('hashchange',route);
const _aiCtx6=aiContext; aiContext=function(){ let s=_aiCtx6(); try{ const h=healthCalc(); s+=`\nLOAN HEALTH SCORE: ${h.score}/100 (${h.grade}); weakest: ${h.top.map(f=>f.name+' – '+f.detail).join('; ')}`; if(DEBTS.length) s+=`\nOTHER DEBTS: `+DEBTS.map(d=>`${d.n} ${fm(d.bal)} at ${d.rate}% min ${fm(d.min)}`).join('; '); const st=inStats(); if(st.c) s+=`\nHANDOVER INSPECTION: ${st.c}/${st.t} checked, ${st.b} defects`; }catch(e){} return s; };
document.addEventListener('input',e=>{ const t=e.target;
  if(V6IN.includes(t.id)){ store.set('v6_'+t.id,t.value); if(t.id==='gl-tgt') $('gl-range').value=t.value; renderV4(); return; }
  if(t.id==='gl-range'){ $('gl-tgt').value=t.value; store.set('v6_gl-tgt',t.value); renderGoal(); return; }
  if(t.dataset.db!=null){ const d=DEBTS[+t.dataset.db]; if(!d) return; d[t.dataset.f]=t.dataset.f==='n'?t.value:(parseFloat(t.value)||0); store.set('debtlist',DEBTS); renderDebts(); return; }
  if(t.dataset.rn!=null){ const r=RENO[+t.dataset.rn]; if(!r) return; r[t.dataset.f]=['n','room'].includes(t.dataset.f)?t.value:(parseFloat(t.value)||0); store.set('reno',RENO); renderReno(); return; }
  if(t.dataset.innote!=null){ const [a,i]=t.dataset.innote.split(':'); (INS[a]=INS[a]||{})[i]=Object.assign(INS[a][i]||{},{note:t.value}); store.set('insp',INS); return; }
},true);
document.addEventListener('change',async e=>{ const t=e.target;
  if(V6CK.includes(t.id)){ store.set('v6_'+t.id,t.checked); renderV4(); return; }
  if(t.id==='db-m'||t.id==='rt-tax'||t.id==='mv-kind'){ store.set('v6_'+t.id,t.value); renderV4(); return; }
  if(t.dataset.mv){ MV[t.dataset.mv]=t.checked; if(!t.checked) delete MV[t.dataset.mv]; store.set('movein',MV); renderMovein(); return; }
  if(t.dataset.inph&&t.files&&VDB){ const k=t.dataset.inph; for(const f of [...t.files].slice(0,6)){ const blob=await shrinkImage(f); await new Promise(res=>{ const q=vtx('readwrite').add({loan:'insp:'+k,doc:'photo',name:f.name,type:blob.type||'image/jpeg',at:Date.now(),blob}); q.onsuccess=res; q.onerror=res; }); } t.value=''; renderInspect(); return; }
});
document.addEventListener('toggle',e=>{ const d=e.target; if(d.classList&&d.classList.contains('inarea')&&d.open){ $('in-areas').dataset.open=d.dataset.area; } },true);
document.addEventListener('click',async e=>{ const t=e.target.closest('button,a')||e.target;
  if(t.id==='gl-apply'){ const g=goalCalc(); if(g.r.extra){ $('xtype').value='amount'; $('xfreq').value='every'; $('xval').value=g.r.extra; WI=null; render(); location.hash='#plan'; } return; }
  if(t.id==='db-add'){ const sg=T('db_sug'), nx=sg[DEBTS.length]||['',0,0,0]; DEBTS.push({n:nx[0],bal:nx[1],rate:nx[2],min:nx[3]}); store.set('debtlist',DEBTS); renderDebts(); return; }
  if(t.dataset&&t.dataset.dbdel!=null){ DEBTS.splice(+t.dataset.dbdel,1); store.set('debtlist',DEBTS); renderDebts(); return; }
  if(t.id==='db-use'){ $('debts').value=Math.round(DEBTS.reduce((s,d)=>s+(+d.min||0),0)); $('debts').dispatchEvent(new Event('input',{bubbles:true})); render(); return; }
  if(t.dataset&&t.dataset.in&&t.dataset.v){ const [a,i]=t.dataset.in.split(':'); INS[a]=INS[a]||{}; const cur=INS[a][i]||{}; INS[a][i]=Object.assign(cur,{s:cur.s===t.dataset.v?'':t.dataset.v}); store.set('insp',INS); $('in-areas').dataset.open=a; renderInspect(); return; }
  if(t.dataset&&t.dataset.inphdel!=null&&VDB){ await new Promise(res=>{ const q=vtx('readwrite').delete(+t.dataset.inphdel); q.onsuccess=res; q.onerror=res; }); renderInspect(); return; }
  if(t.dataset&&t.dataset.inai){ const k=t.dataset.inai, ph=await inPhotos(k), sample=await window.claude.use('sample'); if(!sample||!ph.length){ $('in-msg').textContent=!ph.length?T('ct_none'):T('ct_noai'); return; } t.textContent=T('in_aiw');
    try{ const langName={en:'English',th:'Thai',my:'Burmese',ne:'Nepali',hi:'Hindi',vi:'Vietnamese',zh:'Simplified Chinese',ja:'Japanese'}[LANG]||'English';
      const r=await sample(`This photo was taken during a new-home handover inspection in Thailand, for the check: "${T('in_items')[k.split(':')[1]]||''}". Describe the visible defect in one short sentence a developer can act on (what, where, how big), in ${langName}. If no defect is visible, say so briefly. Reply with only the sentence.`,{images:ph.slice(0,3).map(p=>p.blob),cache:false});
      const [a,i]=k.split(':'); (INS[a]=INS[a]||{})[i]=Object.assign(INS[a][i]||{},{note:(r.text||'').trim().slice(0,300)}); store.set('insp',INS); renderInspect(); }catch(err){ $('in-msg').textContent=T('ai_busy'); renderInspect(); } return; }
  if(t.id==='in-rep'){ inReport(); return; }
  if(t.id==='in-print'){ document.body.classList.add('print-insp'); printPage(); setTimeout(()=>document.body.classList.remove('print-insp'),1500); return; }
  if(t.id==='in-copy'){ try{ await copyText(await inText()); $('in-msg').textContent=T('in_copied'); }catch(err){} return; }
  if(t.id==='in-reset'){ if(!confirm(T('in_new'))) return; if(VDB){ const all=await new Promise(res=>{ const q=vtx('readonly').getAll(); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); }); for(const f of all) if(String(f.loan).startsWith('insp:')) await new Promise(res=>{ const q=vtx('readwrite').delete(f.id); q.onsuccess=res; q.onerror=res; }); }
    INS={}; store.set('insp',INS); $('in-report').hidden=true; renderInspect(); return; }
  if(t.id==='rn-add'){ RENO.push({n:'',room:'',quote:0,paid:0}); store.set('reno',RENO); renderReno(); return; }
  if(t.id==='rn-sugg'){ T('rn_sug').forEach(([n,room,q])=>{ if(!RENO.some(r=>r.n===n)) RENO.push({n,room,quote:q,paid:0}); }); store.set('reno',RENO); renderReno(); return; }
  if(t.dataset&&t.dataset.rndel!=null){ RENO.splice(+t.dataset.rndel,1); store.set('reno',RENO); renderReno(); return; }
  if(t.id==='cl-dl'){ const ev=calEvents(), f='home-loan-planner.ics'; try{ await saveFile(new Blob([icsText(ev)],{type:'text/calendar'}),f); $('cl-msg').textContent=T('cl_done').replace('{f}',f)+' · '+T('cl_n').replace('{n}',ev.length); }catch(err){} return; }
});
(function(){ V6IN.forEach(id=>{ const v=store.get('v6_'+id); if(v!=null&&$(id)) $(id).value=v; }); V6CK.forEach(id=>{ const v=store.get('v6_'+id); if(v!=null&&$(id)) $(id).checked=!!v; });
  if(store.get('v6_mv-fgn')==null&&/^[WN]$/.test($('atype').value)) $('mv-fgn').checked=true;
  applyLang(); route(); })();
