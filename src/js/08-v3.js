
/* ========== v3: scan offer, voice, area check, savings goal, DSR booster, living costs, achievements, currencies ========== */
Object.assign(EN,{
 cur_note:'Bank rates, Thai fees and the Thai tax deduction assume a Thai loan in THB – treat them as a guide for {c}.',
 fx_l:'1 {a} = ? {b}', fx_ok:'Rate {r} from {d} (open.er-api.com).', fx_err:'Couldn’t get a live rate – type it in.', fx_note:'Your income is converted at this rate for the debt-to-income check.',
 sc_reading:'Reading the offer…', sc_done:'Done – check the numbers below against the letter.', sc_fail:'Couldn’t read that photo – type the rates in.', sc_noai:'AI reading works inside Claude – type the rates in.', sc_noimg:'Photo reading isn’t available here – type the rates in.',
 of_first:'First installment', of_tot:'Total interest', of_cost:'Interest + fees', of_vs:'vs your plan', of_vsbest:'vs best listed bank ({b})', of_better:'This offer costs {x} less than your plan over the loan', of_worse:'This offer costs {x} more than your plan over the loan', of_need:'Type at least the year-1 rate and the rate after the promotion.', of_cols:['Bank','Year 1–3','After','Total interest','Fees','',''], of_saved:'Saved.',
 ar_zones:['Bangkok CBD – Sukhumvit (Asok–Thong Lo), Silom, Sathorn, Chidlom','Rama 9 – Ratchada (new CBD)','City fringe – Ari, Phaya Thai, Ekkamai–Phra Khanong','On Nut, Bang Na, Lat Phrao, Huai Khwang','Bangkok suburbs – Prawet, Min Buri, Nonthaburi, Samut Prakan','Chiang Mai'],
 ar_lo:'Area – low', ar_hi:'Area – high', ar_yours:'Your price per sqm', ar_range:'Area range', ar_compavg:'Similar listings', ar_rent:'Likely rent', ar_yield:'Gross rental yield', ar_low:'Below the usual range for this area – a good price, or check why (age, floor, view, legal issues).', ar_fair:'Within the usual range for this area.', ar_high:'Above the usual range – make sure the location, brand or view justify it, and negotiate.',
 ar_vscomp:'{x} vs similar listings', ar_near:'Close to a station: usually worth a premium and rents faster.', ar_far:'More than 1 km to a station: expect lower rent and slower resale.', ar_gap:'Appraised value is {x} below the price – the bank lends on the lower value, so plan for extra cash.', ar_nosqm:'Enter the usable area to compare.', ar_per:'/sqm', ar_month:'/month',
 lv_inst:'Installment', lv_common:'Common fee', lv_util:'Electricity, water, internet', lv_insm:'Insurance', lv_repm:'Repairs', lv_taxm:'Land & building tax', lv_total:'Total per month', lv_left:'Left after everything', lv_sinking:'Sinking fund at transfer', lv_taxy:'Land & building tax per year', lv_used:'Saved to Costs & tax (yearly owning costs).', lv_pp:'{x} a person in a household of {n}',
 sv_months:'{n} months', sv_date:'Goal reached', sv_need:'Still to save', sv_mneed:'Monthly to reach it by {d}', sv_done:'🎉 Goal reached – you have the cash for transfer day!', sv_on:'On track: {d}', sv_late:'At this pace you reach it in {d} – after your target date.', sv_never:'Add a monthly saving to see when you’ll get there.', sv_goal:'Goal', sv_bal:'Savings',
 bo_ok:'You’re within the limit – you could borrow up to {x} more.', bo_debt:'Pay off debts that cost {x} a month', bo_debt_s:'e.g. close a car loan or credit-card balance first', bo_debt_no:'Even with no other debts the installment is too high – combine with another option.', bo_inc:'Add {x} of monthly income', bo_inc_s:'a co-borrower (spouse, parent, sibling) or proven extra income', bo_term:'Choose {y} years instead of {c}', bo_term_s:'lower installment, more total interest', bo_term_no:'A longer term alone isn’t enough (40-year maximum).', bo_down:'Put {x} more down', bo_down_s:'borrow {l} instead of {c}',
 bo_tip:['Pay every bill on time for 6 months before applying – the bank checks your credit report (NCB).','Close credit cards you don’t use; banks count part of each card limit as debt.','Keep salary paid into one account and avoid big withdrawals before applying.','Apply to 2–3 banks in the same few weeks so the checks count as one search.','Business owners: show 6–12 months of steady deposits and file tax on all income.'],
 ai_mic:'Speak', ai_listen:'Listening…', ai_say:'Read aloud', ai_nomic:'Voice input isn’t available here.',
 pg_paid:'paid', pg_owed:'Still owed', pg_free:'Debt-free', pg_saved:'Interest saved by extra', pg_logged:'Payments logged', pg_count:'{a} of {b} unlocked', pg_cardt:'My home loan progress', pg_shared:'Shared.', pg_nosh:'Sharing isn’t available here – save the picture instead.',
 bd:[['🏠','Plan made','You have a full loan plan'],['💰','Savings goal','Down payment saved'],['📁','Paperwork pro','All documents ready'],['🔑','Keys in hand','Transfer done'],['✅','First payment','First installment logged'],['📅','One year strong','12 payments logged'],['🥉','10% paid','A tenth of the loan gone'],['🥈','25% paid','A quarter paid off'],['🥇','Halfway','50% of the loan paid'],['💎','75% paid','The end is in sight'],['🏁','Debt-free','Loan fully paid'],['⚡','Ahead of plan','Paid more than planned'],['🐷','Interest saver','Extra payments save 100,000+'],['⏩','A year early','Finish 12+ months sooner'],['🛡️','Safe margin','Debt-to-income well under the limit']]
});
(function(){ const x=window.I18N3||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
const V3IDS=['ar-zone','ar-price','sqm','ar-dist','ar-c1','ar-c2','ar-c3','lv-cfee','lv-sink','lv-ins','lv-elec','lv-water','lv-net','lv-rep','lv-tax','sv-target','sv-have','sv-month','sv-rate','sv-by','inccur','fxrate','of-bank','of-after','of-y1','of-y2','of-y3','of-fees','of-pen','of-peny','of-cond'];
const CURS=['THB','MMK','USD','EUR','GBP','JPY','CNY','INR','NPR','VND','SGD','MYR','LAK','KHR','PHP','IDR','KRW','HKD','AUD'];
const ZONES=[{lo:200000,hi:350000,avg:236800,r:[650,1000]},{lo:150000,hi:250000,r:[450,650]},{lo:110000,hi:160000,avg:126900,r:[550,700]},{lo:70000,hi:130000,r:[350,550]},{lo:45000,hi:90000,avg:71200,r:[250,400]},{lo:45000,hi:90000,avg:60000,r:[250,450]}];
let SVLOG=store.get('svlog')||[], OFFERS=store.get('offers')||[];
const V3={};

/* ---------- currency ---------- */
function v3Currency(){
  $('curr').innerHTML=CURS.map(c=>`<option value="${c}">${c} ${esc(CURSYM[c]||'')}</option>`).join(''); $('curr').value=CURR;
  const ic=$('inccur'), keep=ic.value||store.get('inccur')||CURR; ic.innerHTML=CURS.map(c=>`<option value="${c}">${c}</option>`).join(''); ic.value=CURS.includes(keep)?keep:CURR;
}
function fxUI(){ const same=$('inccur').value===CURR; $('fxrate').disabled=same; $('fx-live').hidden=same; $('fx-l').textContent=same?T('fx_l').replace('{a}',CURR).replace('{b}',CURR).replace('?','1'):T('fx_l').replace('{a}',$('inccur').value).replace('{b}',CURR);
  if(same) $('fx-msg').textContent=''; else if(!$('fx-msg').textContent) $('fx-msg').textContent=T('fx_note'); }
async function fxLive(){ const a=$('inccur').value, b=CURR; $('fx-msg').textContent='…';
  try{ const r=await fetch('https://open.er-api.com/v6/latest/'+encodeURIComponent(a),{cache:'no-store'}); const j=await r.json(); const v=j&&j.rates&&j.rates[b];
    if(!v) throw 0; $('fxrate').value=+v.toPrecision(6); store.set('fxrate',$('fxrate').value);
    $('fx-msg').textContent=T('fx_ok').replace('{r}',(+v.toPrecision(6)).toLocaleString('en-US')).replace('{d}',new Date((j.time_last_update_unix||Date.now()/1000)*1000).toLocaleDateString(LOC[LANG]||'en-GB')); render();
  }catch(e){ $('fx-msg').textContent=T('fx_err'); } }

/* ---------- scan / type an offer ---------- */
function offerFromForm(){ const g=id=>{const v=parseFloat($(id).value); return isFinite(v)?v:null;};
  const y1=g('of-y1'), after=g('of-after'); if(y1==null||after==null) return null; const y2=g('of-y2')??y1, y3=g('of-y3')??y2;
  return {n:$('of-bank').value.trim()||'Offer',y:[y1/100,y2/100,y3/100],after:after/100,fees:g('of-fees')||0,pen:(g('of-pen')||0)/100,peny:g('of-peny')||0,c:$('of-cond').value.trim()}; }
function offerSteps(o){ return [{from:1,rate:o.y[0]},{from:2,rate:o.y[1]},{from:3,rate:o.y[2]},{from:4,rate:o.after}]; }
function offerCalc(o){ const P=plan(), s=schedule(Object.assign({},P,{rmode:'steps',steps:offerSteps(o)}),{noExtra:true}); return {first:s.first,tint:s.tint,cost:s.tint+o.fees}; }
function renderOffer(){
  const o=offerFromForm(), el=$('of-res'), R=window.__R; if(!o){ el.innerHTML=`<p class="hint">${esc(T('of_need'))}</p>`; }
  else { const c=offerCalc(o), base=R.B0.tint, best=[...R.BR].sort((a,b)=>a.tot-b.tot)[0], d=c.cost-base;
    el.innerHTML=`<div class="tiles">${[[T('of_first'),fm(c.first)],[T('of_tot'),fm(c.tint)],[T('of_cost'),fm(c.cost)],[T('of_vsbest').replace('{b}',best.bk.n),(c.tint-best.tot>0?'+':'−')+fm(Math.abs(c.tint-best.tot))]].map(([k,v])=>`<div class="tile"><div class="k">${esc(k)}</div><div class="v num">${esc(v)}</div></div>`).join('')}</div>
      <div class="banner ${d<0?'good':'warn'}" style="margin-top:10px">${esc((d<0?T('of_better'):T('of_worse')).replace('{x}',fm(Math.abs(d))))}</div>`; }
  const cols=T('of_cols');
  $('oftbl').innerHTML=OFFERS.length?`<tr>${cols.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>`+OFFERS.map((x,i)=>{ const c=offerCalc(x); return `<tr><td>${esc(x.n)}</td><td>${x.y.map(v=>pc(v)).join(' / ')}</td><td>${pc(x.after)}</td><td class="tot">${fm(c.tint)}</td><td>${fm(x.fees)}</td><td><button class="btn" data-ofuse="${i}">${esc(T('b_use'))}</button></td><td><button class="x" data-ofdel="${i}" aria-label="Delete">×</button></td></tr>`; }).join(''):'';
}
function fillOffer(o){ const set=(id,v)=>{ if(v!=null&&v!=='') $(id).value=v; };
  set('of-bank',o.bank); set('of-y1',o.year1); set('of-y2',o.year2); set('of-y3',o.year3); set('of-after',o.after_rate); set('of-fees',o.fees_total); set('of-pen',o.penalty_percent); set('of-peny',o.penalty_years); set('of-cond',o.conditions);
  V3IDS.forEach(id=>{ if(/^of-/.test(id)) store.set('v3_'+id,$(id).value); }); renderOffer(); }
async function scanOffer(file){
  const msg=$('sc-msg'); msg.textContent=T('sc_reading');
  try{
    const sample=(window.claude&&window.claude.use)?await window.claude.use('sample'):null;
    if(!sample){ msg.textContent=T('sc_noai'); return; }
    const lim=sample.limits?await sample.limits():{images:true}; if(!lim||!lim.images){ msg.textContent=T('sc_noimg'); return; }
    const blob=await shrinkImage(file);
    const prompt=`This photo shows a home-loan offer, approval letter or rate sheet from a bank (often in Thai). Read it and reply with ONLY a JSON object, no other text:
{"bank": bank name in English or as written, "year1": interest rate % in year 1 as a number, "year2": % year 2, "year3": % year 3, "after_rate": % after the promotion as a number (if written as MRR minus X and MRR is shown, compute it; if MRR is not shown, use null), "mrr_note": the text of the after-promotion rate as written, "fees_total": total one-time fees in baht as a number or null, "penalty_percent": early repayment penalty % or null, "penalty_years": years the penalty applies or null, "conditions": short list of conditions in English (max 150 characters)}
Use null for anything you cannot read. Average a year's rate if it changes within the year.`;
    const res=await sample(prompt,{images:[blob],cache:false});
    const m=(res.text||'').match(/\{[\s\S]*\}/); if(!m) throw new Error('no json'); const o=JSON.parse(m[0]);
    if(o.after_rate==null&&o.mrr_note){ const mm=String(o.mrr_note).match(/MRR\s*([-+−–])\s*([\d.]+)/i); const b=BANKS.find(x=>o.bank&&x.n.toLowerCase().includes(String(o.bank).toLowerCase().split(' ')[0])); if(mm&&b){ o.after_rate=+((b.mrr+(mm[1]==='+'?1:-1)*parseFloat(mm[2])/100)*100).toFixed(3); } }
    fillOffer(o); msg.textContent=T('sc_done');
  }catch(e){ msg.textContent=e&&e.code==='not_granted'?T('sc_noai'):e&&e.code==='rate_limited'?T('ai_busy'):T('sc_fail'); }
}

/* ---------- area check ---------- */
function renderArea(){
  const R=window.__R, zi=+$('ar-zone').value||0, z=ZONES[zi], price=num('ar-price')||R.P.price, sqm=num('sqm');
  const names=T('ar_zones'); if($('ar-zone').options.length!==names.length||$('ar-zone').dataset.lang!==LANG){ const v=$('ar-zone').value; $('ar-zone').innerHTML=names.map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join(''); $('ar-zone').value=v||'3'; $('ar-zone').dataset.lang=LANG; }
  if(!sqm){ $('ar-banner').className='banner warn'; $('ar-banner').textContent=T('ar_nosqm'); $('ar-tiles').innerHTML=''; $('ar-kv').innerHTML=''; $('ch-area').innerHTML=''; return; }
  const pps=price/sqm, comps=['ar-c1','ar-c2','ar-c3'].map(num).filter(v=>v>0), cavg=comps.length?comps.reduce((a,b)=>a+b,0)/comps.length:0;
  const verdict=pps<z.lo?'low':pps>z.hi?'high':'fair'; const b=$('ar-banner'); b.className='banner '+(verdict==='fair'?'good':verdict==='low'?'warn':'bad'); b.textContent=T('ar_'+verdict);
  const rent=[z.r[0]*sqm,z.r[1]*sqm], y=[rent[0]*12/price,rent[1]*12/price];
  tiles('ar-tiles',[{k:T('ar_yours'),v:fm(pps)+T('ar_per')},{k:T('ar_range'),v:fm(z.lo/1000)+'k–'+fm(z.hi/1000)+'k',s:z.avg?'avg ≈ '+fm(z.avg):''},{k:T('ar_compavg'),v:cavg?fm(cavg)+T('ar_per'):'–',s:cavg?T('ar_vscomp').replace('{x}',(pps>=cavg?'+':'−')+pc(Math.abs(pps/cavg-1),0)):''},{k:T('ar_yield'),v:pc(y[0],1)+'–'+pc(y[1],1),s:T('ar_rent')+' '+fm(rent[0])+'–'+fm(rent[1])+T('ar_month')}]);
  const kvs=[[T('ar_dist'),fm(num('ar-dist'))+' m · '+(num('ar-dist')<=600?T('ar_near'):num('ar-dist')>1000?T('ar_far'):'')]];
  const ap=num('apprais'); if(ap&&ap<price) kvs.push([T('apprais'),T('ar_gap').replace('{x}',fm(price-ap))]);
  kv('ar-kv',kvs);
  const items=[{l:T('ar_lo'),v:z.lo,c:'var(--chart-2)'},{l:T('ar_hi'),v:z.hi,c:'var(--chart-2)'}]; if(cavg) items.push({l:T('ar_compavg'),v:cavg,c:'var(--chart-3)'}); items.push({l:T('ar_yours'),v:pps,c:verdict==='high'?'var(--bad)':verdict==='low'?'var(--warn)':'var(--good)'});
  barChart('ch-area',items,{horizontal:true,label:T('ar_c')});
}

/* ---------- living costs ---------- */
function livingCalc(){ const R=window.__R; return runningCosts({sqm:num('sqm'),cfee:num('lv-cfee'),sink:num('lv-sink'),elec:num('lv-elec'),water:num('lv-water'),net:num('lv-net'),insure:num('lv-ins'),value:R.P.price,repair:num('lv-rep')/100,appraised:num('apprais')||R.P.price,taxKind:$('lv-tax').value}); }
function renderLiving(){
  const R=window.__R, c=livingCalc(), inst=R.S.first, total=inst+c.month, left=R.inc-R.debts-total-num('living'); $('lv-sqm').value=num('sqm');
  tiles('lv-tiles',[{k:T('lv_total'),v:fm(total)},{k:T('lv_inst'),v:fm(inst)},{k:T('lv_left'),v:R.inc?fm(left):'–',good:left>0},{k:T('lv_sinking'),v:fm(c.sinking)}]);
  const parts=[[T('lv_inst'),inst,'var(--accent)'],[T('lv_common'),c.common,'var(--chart-3)'],[T('lv_util'),c.util,'var(--warn)'],[T('lv_repm'),c.rep,'var(--chart-2)'],[T('lv_insm'),c.ins,'var(--good)'],[T('lv_taxm'),c.tax,'var(--bad)']];
  barChart('ch-living',parts.filter(p=>p[1]>0).map(([l,v,col])=>({l,v,c:col})),{horizontal:true,label:T('lv_c')});
  kv('lv-kv',[...parts.map(([l,v])=>[l,fm(v)]),[T('lv_total'),fm(total)],[T('lv_taxy'),fm(c.tax*12)]]);
}

/* ---------- savings goal ---------- */
function svTarget(){ const R=window.__R; return num('sv-target')||Math.round(R.P.down+R.fees); }
function renderSavings(){
  const R=window.__R; if(!num('sv-target')) $('sv-target').placeholder=fm(Math.round(R.P.down+R.fees));
  const target=svTarget(), have=num('sv-have'), mon=num('sv-month'), rate=num('sv-rate')/100, by=$('sv-by').value;
  const now=new Date(), mby=by?((+by.slice(0,4))*12+(+by.slice(5,7)-1))-(now.getFullYear()*12+now.getMonth()):0;
  const sp=savingsPlan({target,have,monthly:mon,rate,months:mby>0?mby:0});
  const when=sp.months!=null?new Date(now.getFullYear(),now.getMonth()+sp.months,1).toLocaleDateString(LOC[LANG]||'en-GB',{month:'short',year:'numeric'}):'–';
  const b=$('sv-banner'); if(sp.need<=0){ b.className='banner good'; b.textContent=T('sv_done'); } else if(sp.months==null){ b.className='banner warn'; b.textContent=T('sv_never'); }
  else if(mby>0&&sp.months>mby){ b.className='banner bad'; b.textContent=T('sv_late').replace('{d}',when); } else { b.className='banner good'; b.textContent=T('sv_on').replace('{d}',when); }
  tiles('sv-tiles',[{k:T('sv_goal'),v:fm(target)},{k:T('sv_need'),v:fm(sp.need)},{k:T('sv_date'),v:sp.months===0?'✓':when,s:sp.months?T('sv_months').replace('{n}',sp.months):''},{k:T('sv_mneed').replace('{d}',by?new Date(+by.slice(0,4),+by.slice(5,7)-1,1).toLocaleDateString(LOC[LANG]||'en-GB',{month:'short',year:'numeric'}):'–'),v:sp.monthlyNeeded!=null?fm(sp.monthlyNeeded):'–'}]);
  $('sv-prog').style.width=Math.min(100,target?have/target*100:0)+'%';
  const n=Math.min(240,Math.max(12,(sp.months||24)+3)), pts=[[0,have]]; let bal=have; for(let k=1;k<=n;k++){ bal=bal*(1+rate/12)+mon; pts.push([k/12,bal]); }
  lineChart('ch-savings',[{pts:[[0,target],[n/12,target]],color:'var(--chart-2)',dash:true,w:2},{pts,color:'var(--good)',fill:true}],{label:T('sv_c')});
  $('sv-list').innerHTML=SVLOG.slice(-8).reverse().map(x=>`<li><span>${esc(new Date(x.at).toLocaleDateString(LOC[LANG]||'en-GB',{day:'numeric',month:'short',year:'numeric'}))}</span><span class="d">+${fm(x.v)}</span></li>`).join('');
  V3.svDone=sp.need<=0;
}

/* ---------- DSR booster ---------- */
function renderBooster(){
  const R=window.__R, o={inc:R.inc,debts:R.debts,lim:R.lim}; const el=$('boost');
  if(!R.inc){ el.innerHTML=`<li>${esc(T('a_need'))}</li>`; }
  else { const b=dsrBooster(R.P,o), L=b.L;
    if(b.ok) el.innerHTML=`<li class="ok"><b>${esc(T('bo_ok').replace('{x}',fm(b.headroom)))}</b></li>`;
    else { const li=[];
      li.push(b.debtsEnough?`<li><b>${esc(T('bo_debt').replace('{x}',fm(b.debtCut)))}</b><span>${esc(T('bo_debt_s'))}</span></li>`:`<li><b>${esc(T('bo_debt').replace('{x}',fm(R.debts)))}</b><span>${esc(T('bo_debt_no'))}</span></li>`);
      li.push(`<li><b>${esc(T('bo_inc').replace('{x}',fm(b.incomeNeeded)))}</b><span>${esc(T('bo_inc_s'))}</span></li>`);
      li.push(b.years?`<li><b>${esc(T('bo_term').replace('{y}',b.years).replace('{c}',R.P.years))}</b><span>${esc(T('bo_term_s'))}</span></li>`:`<li><span>${esc(T('bo_term_no'))}</span></li>`);
      li.push(`<li><b>${esc(T('bo_down').replace('{x}',fm(b.downNeeded)))}</b><span>${esc(T('bo_down_s').replace('{l}',fm(b.maxLoan)).replace('{c}',fm(L)))}</span></li>`);
      el.innerHTML=li.join(''); } }
  $('bo-tips').innerHTML=T('bo_tip').map(t=>`<li>${esc(t)}</li>`).join('');
}

/* ---------- achievements & progress card ---------- */
function progressData(){
  const R=window.__R, P=R.P, tr=trackerReplay(P,ACT), L=R.S.L||1, paid=tr.logged?Math.max(0,1-tr.bal/L):0;
  const at=$('atype').value, docs=DOCS.map((d,i)=>[d,i]).filter(([d])=>d[0]!=='h'&&d[0].includes(at)), docsDone=docs.length&&docs.every(([,i])=>DOCDONE[i]);
  const saved=R.B0.tint-R.S.tint, early=R.B0.count-R.S.count;
  const on=[true,!!V3.svDone,!!docsDone,!!JDONE.transfer,tr.logged>=1,tr.logged>=12,paid>=.1,paid>=.25,paid>=.5,paid>=.75,tr.logged&&tr.bal<=0.5,tr.logged&&tr.ahead>1,saved>=100000,early>=12,R.inc&&R.dsrv<=R.lim*.8];
  return {tr,paid,saved,early,on,free:dateOf(R.S.count)};
}
function ring(el,frac){ const r=88, c=2*Math.PI*r; $(el).innerHTML=`<svg viewBox="0 0 200 200" width="100%" role="img" aria-label="${pc(frac,0)}"><circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--line)" stroke-width="16"/><circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--accent)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${c*frac} ${c}" transform="rotate(-90 100 100)"/></svg>`; }
function renderProgress(){
  const d=progressData(), bd=T('bd'), n=d.on.filter(Boolean).length;
  ring('pg-ring',d.paid); $('pg-ring-t').innerHTML=`<div>${pc(d.paid,0)}<small>${esc(T('pg_paid'))}</small></div>`;
  tiles('pg-tiles',[{k:T('pg_owed'),v:fm(d.tr.logged?d.tr.bal:window.__R.S.L)},{k:T('pg_free'),v:d.free},{k:T('pg_saved'),v:fm(Math.max(0,d.saved)),good:d.saved>0},{k:T('pg_logged'),v:String(d.tr.logged)}]);
  $('pg-count').textContent=T('pg_count').replace('{a}',n).replace('{b}',bd.length);
  $('pg-badges').innerHTML=bd.map((b,i)=>`<div class="badge ${d.on[i]?'on':''}"><div class="e">${b[0]}</div><b>${esc(b[1])}</b><span>${esc(b[2])}</span></div>`).join('');
  drawCard(d,n,bd.length);
}
function drawCard(d,n,total){
  const cv=$('pg-canvas'), x=cv.getContext('2d'), W=1080, cs=getComputedStyle(document.documentElement), acc=(cs.getPropertyValue('--accent')||'#2E5BE6').trim()||'#2E5BE6', font=(w,s)=>`${w} ${s}px "Sora","IBM Plex Sans Thai","Noto Sans Myanmar","Noto Sans Devanagari",system-ui,sans-serif`;
  const g=x.createLinearGradient(0,0,W,W); g.addColorStop(0,acc); g.addColorStop(1,'#0B1530'); x.fillStyle=g; x.fillRect(0,0,W,W);
  x.fillStyle='rgba(255,255,255,.9)'; x.font=font(600,40); x.fillText(T('pg_cardt'),80,120); x.font=font(400,32); x.fillStyle='rgba(255,255,255,.7)'; x.fillText(curLoan().name,80,170);
  const cx=W/2, cy=470, r=210; x.lineWidth=44; x.strokeStyle='rgba(255,255,255,.18)'; x.beginPath(); x.arc(cx,cy,r,0,2*Math.PI); x.stroke();
  x.strokeStyle='#fff'; x.lineCap='round'; x.beginPath(); x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.max(.001,d.paid)); x.stroke();
  x.fillStyle='#fff'; x.textAlign='center'; x.font=font(700,120); x.fillText(pc(d.paid,0),cx,cy+30); x.font=font(400,36); x.fillText(T('pg_paid'),cx,cy+85);
  x.textAlign='left'; x.font=font(400,30); x.fillStyle='rgba(255,255,255,.75)'; x.fillText(T('pg_owed'),80,790); x.fillText(T('pg_free'),580,790);
  x.font=font(700,52); x.fillStyle='#fff'; x.fillText(fm(d.tr.logged?d.tr.bal:window.__R.S.L)+' '+CURR,80,855); x.fillText(d.free,580,855);
  x.font=font(400,30); x.fillStyle='rgba(255,255,255,.85)'; x.fillText('🏆 '+T('pg_count').replace('{a}',n).replace('{b}',total),80,930);
  x.font=font(400,24); x.fillStyle='rgba(255,255,255,.6)'; x.fillText('Home Loan Planner · '+T('dev_by')+' Henry Poudel',80,1010);
}
function cardBlob(){ return new Promise(res=>$('pg-canvas').toBlob(b=>res(b),'image/png')); }

/* ---------- voice ---------- */
const SPEECH_LANG={en:'en-US',th:'th-TH',my:'my-MM',ne:'ne-NP',hi:'hi-IN',vi:'vi-VN',zh:'zh-CN',ja:'ja-JP'};
let DICTN=null, TTS=null, REC=null, LISTEN=false;
async function voiceInit(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(window.claude&&window.claude.use){ try{ DICTN=await window.claude.use('dictation'); }catch(e){} try{ TTS=await window.claude.use('tts'); }catch(e){} }
  $('ai-mic').hidden=!(DICTN||SR);
  const canSay=!!(TTS||window.speechSynthesis); $('ai-auto-l').hidden=!canSay; $('sum-say').hidden=!canSay; V3.canSay=canSay; drawChat();
  if(DICTN){ DICTN.onPartial(({text})=>{ $('ai-q').value=(V3.base||'')+text; }); DICTN.onFinal(({text})=>{ V3.base=(V3.base||'')+text+' '; $('ai-q').value=V3.base; });
    DICTN.onState(({state})=>{ LISTEN=state==='listening'; micUI(); }); }
}
function micUI(){ const b=$('ai-mic'); b.classList.toggle('on',LISTEN); b.title=LISTEN?T('ai_listen'):T('ai_mic'); if(LISTEN) $('ai-status').textContent=T('ai_listen'); else if($('ai-status').textContent===T('ai_listen')) $('ai-status').textContent=''; }
function micToggle(){
  if(DICTN){ if(LISTEN){ DICTN.stop().catch(()=>{}); return; } V3.base=$('ai-q').value?$('ai-q').value+' ':''; DICTN.start().catch(e=>{ $('ai-status').textContent=T('ai_nomic'); }); return; }
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR){ $('ai-status').textContent=T('ai_nomic'); return; }
  if(LISTEN&&REC){ REC.stop(); return; }
  REC=new SR(); REC.lang=SPEECH_LANG[LANG]||'en-US'; REC.interimResults=true; const base=$('ai-q').value?$('ai-q').value+' ':'';
  REC.onresult=e=>{ let t=''; for(const r of e.results) t+=r[0].transcript; $('ai-q').value=base+t; };
  REC.onend=()=>{ LISTEN=false; micUI(); }; REC.onerror=()=>{ LISTEN=false; micUI(); $('ai-status').textContent=T('ai_nomic'); };
  LISTEN=true; micUI(); REC.start();
}
function say(text){ text=String(text||'').slice(0,1900); if(!text) return;
  if(TTS){ TTS.speak(text,{language:SPEECH_LANG[LANG]?SPEECH_LANG[LANG].slice(0,2):'en'}).catch(()=>{}); return; }
  if(window.speechSynthesis){ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang=SPEECH_LANG[LANG]||'en-US'; speechSynthesis.speak(u); } }
drawChat=function(pending){
  const c=$('chat'); c.innerHTML=CHAT.map((m,i)=>`<div class="msg ${m.role==='user'?'u':'a'}">${m.role!=='user'&&V3.canSay?`<button class="say" data-say="${i}" aria-label="${esc(T('ai_say'))}" title="${esc(T('ai_say'))}">🔊</button>`:''}${esc(m.content)}</div>`).join('')+(pending?`<div class="msg a" id="pending">${esc(T('ai_think'))}</div>`:'');
  c.scrollTop=c.scrollHeight; return $('pending');
};
const _ask=ask; ask=async function(q){ const before=CHAT.length; await _ask(q); const last=CHAT[CHAT.length-1]; if(CHAT.length>before&&last&&last.role==='assistant'&&$('ai-auto').checked) say(last.content); };

/* ---------- wiring ---------- */
function renderV3(){
  if(!window.__R) return;
  $('cur-n').textContent=CURR==='THB'?'':T('cur_note').replace('{c}',CURR); fxUI();
  if(!$('ar-price').value) $('ar-price').placeholder=fm(window.__R.P.price);
  renderBooster(); renderOffer(); renderArea(); renderLiving(); renderSavings(); renderProgress();
}
const _render3=render; render=function(){ _render3(); try{ renderV3(); }catch(e){ console.error(e); } };
const _route3=route; route=function(){ _route3(); try{ if(document.querySelector('#v-progress.on')) renderProgress(); if(document.querySelector('#v-savings.on')) renderSavings(); }catch(e){} };
window.removeEventListener('hashchange',_route3); window.addEventListener('hashchange',route);
document.addEventListener('input',e=>{ const id=e.target.id; if(V3IDS.includes(id)){ store.set('v3_'+id,e.target.value); if(id==='inccur'){ fxUI(); } if(id==='sqm'||id==='inccur'||id==='fxrate') render(); else renderV3(); } },true);
document.addEventListener('change',e=>{ const t=e.target;
  if(t.id==='curr'){ CURR=t.value; store.set('curr',CURR); applyLang(); return; }
  if(t.id==='inccur'||t.id==='lv-tax'||t.id==='ar-zone'){ store.set('v3_'+t.id,t.value); render(); return; }
  if(t.id==='sc-file'&&t.files&&t.files[0]){ scanOffer(t.files[0]); t.value=''; }
});
document.addEventListener('click',async e=>{ const t=e.target;
  if(t.id==='fx-live'){ fxLive(); return; }
  if(t.id==='of-use'){ const o=offerFromForm(); if(!o){ renderOffer(); return; } $('rmode').value='steps'; STEPS=offerSteps(o).map(s=>({from:s.from,rate:+(s.rate*100).toFixed(3)})); stepsUI(); WI=null; render(); location.hash='#plan'; return; }
  if(t.id==='of-save'){ const o=offerFromForm(); if(!o){ renderOffer(); return; } OFFERS.push(o); store.set('offers',OFFERS); renderOffer(); return; }
  const ou=t.closest('[data-ofuse]'); if(ou){ const o=OFFERS[+ou.dataset.ofuse]; $('rmode').value='steps'; STEPS=offerSteps(o).map(s=>({from:s.from,rate:+(s.rate*100).toFixed(3)})); stepsUI(); WI=null; render(); location.hash='#plan'; return; }
  const od=t.closest('[data-ofdel]'); if(od){ OFFERS.splice(+od.dataset.ofdel,1); store.set('offers',OFFERS); renderOffer(); return; }
  if(t.id==='lv-use'){ const c=livingCalc(); $('yearly').value=Math.round(c.yearlyOwn); store.set('yearly',$('yearly').value); $('lv-msg').textContent=T('lv_used'); render(); return; }
  if(t.id==='sv-fromplan'){ $('sv-target').value=Math.round(window.__R.P.down+window.__R.fees); store.set('v3_sv-target',$('sv-target').value); renderSavings(); return; }
  if(t.id==='sv-add'){ const v=num('sv-dep'); if(!v) return; SVLOG.push({at:Date.now(),v}); store.set('svlog',SVLOG); $('sv-have').value=Math.round((num('sv-have')+v)*100)/100; store.set('v3_sv-have',$('sv-have').value); $('sv-dep').value=''; renderV3(); return; }
  if(t.id==='ai-mic'){ micToggle(); return; }
  const sy=t.closest('[data-say]'); if(sy){ const m=CHAT[+sy.dataset.say]; if(m) say(m.content); return; }
  if(t.id==='sum-say'){ say(window.__sum); return; }
  if(t.id==='pg-save'){ const b=await cardBlob(); if(b) saveFile(b,'home-loan-progress.png'); return; }
  if(t.id==='pg-share'){ const b=await cardBlob(); const f=b&&new File([b],'home-loan-progress.png',{type:'image/png'});
    try{ if(f&&navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],title:T('pg_cardt')}); $('pg-count').textContent=T('pg_shared'); } else { $('pg-count').textContent=T('pg_nosh'); if(b) saveFile(b,'home-loan-progress.png'); } }catch(err){} return; }
});
(function(){
  v3Currency();
  V3IDS.forEach(id=>{ const v=store.get('v3_'+id); if(v!=null&&$(id)) $(id).value=v; });
  if(!$('sv-by').value){ const d=new Date($('tdate').value||Date.now()); if(!isNaN(d)) $('sv-by').value=d.toISOString().slice(0,7); }
  applyLang(); voiceInit();
})();
