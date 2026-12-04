
/* ========== v5: slip scan, tax refund, extra money, home value, house hunting, letters, home care, widget ========== */
Object.assign(EN,{
 t_slip:'Scan slips', t_tax:'Tax refund', t_bonus:'Extra money', t_value:'Home value', t_hunt:'House hunting', t_letters:'Letters', t_care:'Home care',
 sl_reading:'Reading {n} slip(s)…', sl_none:'Add at least one slip.', sl_max:'Up to 12 slips at a time.', sl_fail:'Couldn’t read the slips – try clearer photos or screenshots.', sl_date:'Date', sl_amt:'Amount', sl_to:'Paid to', sl_k:'Installment #', sl_log:'Log selected payments', sl_logged:'{n} payment(s) logged in the Tracker.', sl_notpay:'Not a payment slip', sl_dup:'already logged {x}',
 tx_y:'{y}', tx_int:'Your interest this year', tx_ded:'Deductible', tx_save:'Tax saved this year', tx_all:'Tax saved over the loan', tx_eff:'Real interest rate after tax', tx_ok:'Your home loan cuts your tax by about {x} for {y} – claim it when you file.', tx_none:'No tax saving – your income is below the taxable level after allowances, so the deduction doesn’t help this year.', tx_cap:'{x} of interest is over the 100,000 cap and can’t be deducted.', tx_ti:'Taxable income',
 tx_st:['In January, get the interest certificate (หนังสือรับรองดอกเบี้ย) from your bank’s app or branch – or give the bank consent to send it to the Revenue Department.','File online at efiling.rd.go.th between 1 January and 31 March (online filing usually has a few extra days).','Enter the interest under “home loan interest” (ดอกเบี้ยเงินกู้ยืมเพื่อที่อยู่อาศัย). Joint borrowers each claim their equal share.','Link PromptPay to your ID card – refunds are paid there, usually within a few weeks.'],
 bn_pre:'Paying down the loan wins: after {n} years it is worth {x} more than a deposit, with no risk.', bn_dep:'Keeping it in savings is about as good as paying the loan now – your loan rate is low. Keep it safe and prepay when the promotion ends.', bn_inv:'Investing might earn {x} more than prepaying after {n} years – but only if returns really reach {r}. Prepaying is the guaranteed choice.', bn_em:'Keep {x} as your emergency fund first (3 months of spending). Use the rest, {y}, for the loan or investing.',
 bn_emall:'Keep all of it as your emergency fund first – you should have about {x} more for 3 months of spending. Then come back to compare.', bn_cpre:'Pay down loan', bn_cdep:'Savings deposit', bn_cinv:'Invest', bn_isav:'Interest saved', bn_early:'Finish earlier', bn_months:'{n} months', bn_rate:'Your loan rate now', bn_val:'{c} – value after {n} years', bn_lower:'Lower installment later',
 hv_val:'Value today', hv_owe:'Owed now', hv_eq:'Your equity', hv_ltv:'Loan-to-value', hv_nwt:'Net worth', hv_gain:'Change since you bought', hv_good:'You own {p} of your home – {x} is yours.', hv_ltvok:'Loan-to-value is {l}: good for refinancing or a top-up loan.', hv_ltvhi:'Loan-to-value is {l}. Below 80% gets better refinancing offers.', hv_del:'Delete',
 hh_none:'No homes yet – add the ones you are looking at.', hh_month:'{x} a month', hh_sqm:'{x} per m²', hh_ok:'Can afford', hh_tight:'Over the bank limit', hh_cmp:'Compare', hh_inst:'Installment', hh_cash:'Cash needed', hh_open:'Open listing', hh_used:'Price and fee set in your plan.', hh_types:{condo:'Condo',town:'Townhouse',house:'House',land:'Land'}, hh_sts:{want:'Want to see',seen:'Visited',offer:'Offer made',no:'Not for us'},
 lt_types:[['retain','Ask for a lower rate (retention)'],['refi','Ask another bank for a refinance offer'],['prepay','Pay extra off the loan'],['close','Ask for the amount to close the loan'],['cert','Ask for the interest certificate for tax'],['stmt','Ask for a loan statement'],['relief','Ask to lower the installment (hardship)'],['fire','Use my own fire insurance']],
 lt_copied:'Copied.', lt_polish:'Polishing…', lt_noai:'AI polish works inside Claude.',
 hc_name:'Item', hc_cost:'Cost', hc_every:'Every (months)', hc_nextd:'Next due', hc_done:'✓ Done', hc_year:'Per year', hc_month:'Per month', hc_due:'Next due', hc_over:'Overdue', hc_none:'Nothing due in the next 4 months.', hc_alert:'{n} due {d}', hc_late:'{n} is overdue', hc_alert_s:'Home care: {x}',
 hc_sug:[['fire','Fire insurance renewal',12],['ltax','Land & building tax (pay in April)',12],['cfee','Common fee / juristic fee',12],['air','Air-con cleaning',6],['pest','Termite & pest control',12],['roof','Roof and gutters check before the rains',12],['pump','Water pump & heater check',12],['paint','Repaint outside walls',60]],
 wg_add:'📲 Add home-screen widget', wg_next:'Next payment', wg_in:'in {n} days', wg_today:'today', wg_paid:'{p} paid', wg_free:'Debt-free {d}'
});
(function(){ const x=window.I18N5||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();

GROUPS.own.splice(GROUPS.own.indexOf('tracker')+1,0,'slip'); GROUPS.own.push('value','care'); GROUPS.plan.push('bonus','tax'); GROUPS.buy.unshift('hunt'); GROUPS.tools.splice(1,0,'letters');
(function(){ const tabs=document.querySelector('nav.tabs'); [['hunt','t_hunt','House hunting'],['bonus','t_bonus','Extra money'],['tax','t_tax','Tax refund'],['slip','t_slip','Scan slips'],['value','t_value','Home value'],['care','t_care','Home care'],['letters','t_letters','Letters']].forEach(([h,k,l])=>{ const a=document.createElement('a'); a.href='#'+h; a.dataset.t=k; a.textContent=l; tabs.appendChild(a); if(typeof DEFAULT==='object') DEFAULT[k]=l; }); })();
const V5IN=['tx-sal','tx-oth','tx-sso','tx-ins','tx-fam','bn-amt','bn-dep','bn-inv','bn-em','bn-yrs','hv-now','hv-g','hv-assets','hv-debts','lt-lang','lt-bank','lt-name','lt-acc','lt-phone','lt-amt','lt-type','hh-sort'];
const v5n=id=>{ const v=parseFloat($(id).value); return isFinite(v)?v:0; };
const nowK=()=>{ const R=window.__R; return Math.min(R.S.count,Math.max(1,monthIndex($('start').value||'2027-01'))); };
function balNow(){ const R=window.__R, tr=trackerReplay(R.P,ACT); if(tr.logged) return tr.bal; const k=monthIndex($('start').value||'2027-01'); return k<1?R.S.L:balAfter(R.S,k-1); }

/* ---------- tax refund ---------- */
function taxBase(){ const sal=$('tx-sal').value===''?(window.__R.inc||0)*12:v5n('tx-sal'); const exp=Math.min(.5*sal,100000);
  return {sal,base:Math.max(0,sal+v5n('tx-oth')-exp-60000-v5n('tx-sso')-v5n('tx-ins')-v5n('tx-fam'))}; }
function interestByYear(S){ const [y0,m0]=($('start').value||'2027-01').split('-').map(Number), out={}; S.rows.forEach(r=>{ const y=y0+Math.floor((m0-1+r.k-1)/12); out[y]=(out[y]||0)+r.int; }); return out; }
function taxSaving(intY,base){ const nb=Math.max(1,Math.round(num('borrowers'))||1), own=intY/nb, ded=Math.min(100000/nb,own); return {own,ded,over:Math.max(0,own-100000/nb),s:pit(base)-pit(Math.max(0,base-ded))}; }
function renderTax(){
  const R=window.__R, iy=interestByYear(R.S), yrs=Object.keys(iy).map(Number), tb=taxBase(), sel=$('tx-yr');
  if(sel.dataset.k!==yrs.join()){ const cur=new Date().getFullYear(), keep=+sel.value||Math.min(Math.max(cur,yrs[0]),yrs[yrs.length-1]); sel.innerHTML=yrs.map(y=>`<option value="${y}">${y}</option>`).join(''); sel.value=keep; sel.dataset.k=yrs.join(); }
  const y=+sel.value, t=taxSaving(iy[y]||0,tb.base), all=yrs.reduce((s,yy)=>s+taxSaving(iy[yy],tb.base).s,0);
  const rows=R.S.rows.filter(r=>{ const [y0,m0]=($('start').value||'2027-01').split('-').map(Number); return y0+Math.floor((m0-1+r.k-1)/12)===y; }), avgRate=rows.length?rows.reduce((s,r)=>s+r.rate,0)/rows.length:0;
  const eff=t.own?avgRate*(1-t.s/t.own):avgRate;
  const bn=$('tx-banner'); bn.className='banner '+(t.s>0?'good':'warn'); bn.textContent=(t.s>0?T('tx_ok').replace('{x}',fm(t.s)).replace('{y}',y):T('tx_none'))+(t.over>0?' '+T('tx_cap').replace('{x}',fm(t.over)):'');
  tiles('tx-tiles',[{k:T('tx_int'),v:fm(t.own)},{k:T('tx_ded'),v:fm(t.ded)},{k:T('tx_save'),v:fm(t.s),good:t.s>0},{k:T('tx_all'),v:fm(all),good:all>0},{k:T('tx_ti'),v:fm(tb.base)},{k:T('tx_eff'),v:pc(eff)}]);
  lineChart('ch-tax',[{pts:yrs.map((yy,i)=>[i+1,taxSaving(iy[yy],tb.base).s]),color:'var(--good)',fill:true}],{label:T('tx_c')});
  $('tx-steps').innerHTML=T('tx_st').map(s=>`<li>${esc(s)}</li>`).join('');
}

/* ---------- extra money ---------- */
function bonusCalc(){
  const R=window.__R, P=R.P, A=Math.max(0,v5n('bn-amt')), k0=nowK(), y=Math.max(1,Math.min(40,Math.round(v5n('bn-yrs'))||10)), h=12*y;
  const base=schedule(P), pre=schedule(Object.assign({},P,{lump2At:k0,lump2:A}));
  const rd=v5n('bn-dep')/100*.85/12, ri=v5n('bn-inv')/100/12, end=k0-1+h;
  let fv=0; for(let k=k0;k<=end;k++){ const a=base.rows[k-1]?base.rows[k-1].paid:0, b=pre.rows[k-1]?pre.rows[k-1].paid:0; fv=fv*(1+rd)+(a-b+(k===k0?A:0)); }
  const balDiff=balAfter(base,Math.min(end,base.count))-balAfter(pre,Math.min(end,pre.count));
  const tb=taxBase(), [y0,m0]=($('start').value||'2027-01').split('-').map(Number), iyB=interestByYear(base), iyP=interestByYear(pre), lastY=y0+Math.floor((m0-1+end-1)/12), firstY=y0+Math.floor((m0-1+k0-1)/12);
  let lost=0; for(let yy=firstY;yy<=lastY;yy++) lost+=Math.max(0,taxSaving(iyB[yy]||0,tb.base).s-taxSaving(iyP[yy]||0,tb.base).s);
  const vPre=fv+balDiff-lost, vDep=A*Math.pow(1+rd,h), vInv=A*Math.pow(1+ri,h);
  const spend=(()=>{ const b=budgetCalc(); return b&&b.spend?b.spend:R.S.first+livingCalc().month; })(), em=$('bn-em').value===''?num('fb-emerg')||0:v5n('bn-em'), need=Math.max(0,3*spend-em);
  let drop=0; for(let k=k0+1;k<=Math.min(base.count,pre.count);k++){ const d=base.rows[k-1].sched-pre.rows[k-1].sched; if(d>1){ drop=d; break; } }
  return {drop,A,y,k0,base,pre,vPre,vDep,vInv,isav:base.tint-pre.tint,early:base.count-pre.count,need,rate:base.rows[k0-1]?base.rows[k0-1].rate:0,lost};
}
function renderBonus(){
  const b=bonusCalc(), bn=$('bn-banner'); let cls='good', txt;
  if(b.vPre>=b.vDep&&b.vPre>=b.vInv-b.A*.05) txt=T('bn_pre').replace('{n}',b.y).replace('{x}',fm(b.vPre-b.vDep)).replace('{m}',b.early);
  else if(b.vDep>b.vPre){ cls='warn'; txt=T('bn_dep'); }
  else { cls='warn'; txt=T('bn_inv').replace('{x}',fm(b.vInv-b.vPre)).replace('{n}',b.y).replace('{r}',pc(v5n('bn-inv')/100,1)); }
  if(b.need>=b.A){ cls='warn'; txt=T('bn_emall').replace('{x}',fm(b.need)); } else if(b.need>0){ cls='warn'; txt=T('bn_em').replace('{x}',fm(Math.min(b.need,b.A))).replace('{y}',fm(Math.max(0,b.A-b.need)))+' '+txt; }
  bn.className='banner '+cls; bn.textContent=txt;
  tiles('bn-tiles',[{k:T('bn_isav'),v:fm(b.isav),good:true},(b.early>0||!b.drop?{k:T('bn_early'),v:T('bn_months').replace('{n}',b.early)}:{k:T('bn_lower'),v:fm(b.drop),good:true}),{k:T('bn_rate'),v:pc(b.rate)},{k:T('bn_cpre'),v:fm(b.vPre)},{k:T('bn_cdep'),v:fm(b.vDep)},{k:T('bn_cinv'),v:fm(b.vInv)}]);
  const h=document.querySelector('#v-bonus [data-t="bn_c"]'); if(h) h.textContent=T('bn_c').replace('{n}',b.y);
  barChart('ch-bonus',[{l:T('bn_cpre'),v:Math.max(0,b.vPre),c:'var(--good)'},{l:T('bn_cdep'),v:b.vDep,c:'var(--chart-2)'},{l:T('bn_cinv'),v:b.vInv,c:'var(--chart-3)'}],{label:T('bn_c').replace('{n}',b.y)});
}

/* ---------- home value & equity ---------- */
let HVH=store.get('hvhist')||[];
function renderValue(){
  const R=window.__R, P=R.P, V=v5n('hv-now')||P.price, g=v5n('hv-g')/100, owe=balNow(), eq=V-owe, ltv=V?owe/V:0, nw=eq+v5n('hv-assets')-v5n('hv-debts');
  if($('hv-now').value==='') $('hv-now').placeholder=fm(P.price);
  const bn=$('hv-banner'); bn.className='banner '+(ltv<=.8?'good':'warn'); bn.textContent=T('hv_good').replace('{p}',pc(V?Math.max(0,eq/V):0,0)).replace('{x}',fm(eq))+' '+(ltv<=.8?T('hv_ltvok'):T('hv_ltvhi')).replace('{l}',pc(ltv,0));
  tiles('hv-tiles',[{k:T('hv_val'),v:fm(V)},{k:T('hv_owe'),v:fm(owe)},{k:T('hv_eq'),v:fm(eq),good:eq>0},{k:T('hv_ltv'),v:pc(ltv,0)},{k:T('hv_nwt'),v:fm(nw),good:nw>0},{k:T('hv_gain'),v:fm(V-P.price),good:V>=P.price}]);
  const yrs=Math.ceil(R.S.count/12), ky=Math.max(0,monthIndex($('start').value||'2027-01')-1)/12, val=[], bal=[];
  for(let t=0;t<=yrs;t++){ val.push([t,Math.max(0,V*Math.pow(1+g,t-ky))]); bal.push([t,balAfter(R.S,t*12)]); }
  lineChart('ch-value',[{pts:val,color:'var(--good)',w:2},{pts:bal,color:'var(--bad)',fill:true}],{label:T('hv_c')});
  $('hv-hist').innerHTML=HVH.map((h,i)=>`<li>${esc(fdateISO(h.d))}: <b>${fm(h.v)}</b> <button class="x" data-hvdel="${i}" aria-label="${esc(T('hv_del'))}">×</button></li>`).join('');
}

/* ---------- house hunting ---------- */
let HUNT=store.get('hunt')||[], HHE=null, HHURL={};
function huntCalc(h){ const R=window.__R, P=R.P, dp=P.price?P.down/P.price:.1, down=Math.round(h.price*dp), s=schedule(Object.assign({},P,{price:h.price,down,lumpAt:0,lump:0,xval:0}));
  const inst=s.first, month=inst+(+h.fee||0), ok=R.inc?(inst+R.debts)/R.inc<=R.lim:true; const fees=h.price*.01+(h.price-down)*.01;
  return {inst,month,ok,down,cash:down+fees,sqm:h.size?h.price/h.size:0,score:(h.st==='no'?-100:0)+(+h.rate||0)*20+(ok?20:0)-(month/1e4)}; }
async function huntPhoto(id){ if(HHURL[id]!==undefined||!VDB) return HHURL[id]; HHURL[id]=null; const rows=await new Promise(res=>{ const q=vtx('readonly').index('loan').getAll('hunt:'+id); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); });
  HHURL[id]=rows.map(r=>({id:r.id,u:URL.createObjectURL(r.blob)})); return HHURL[id]; }
function renderHunt(){
  const el=$('hh-list'); if(!HUNT.length){ el.innerHTML=`<p class="hint">${esc(T('hh_none'))}</p>`; return; }
  const srt=$('hh-sort').value, L=HUNT.map(h=>({h,c:huntCalc(h)}));
  L.sort((a,b)=>srt==='month'?a.c.month-b.c.month:srt==='sqm'?(a.c.sqm||9e9)-(b.c.sqm||9e9):srt==='new'?b.h.at-a.h.at:b.c.score-a.c.score);
  const ty=T('hh_types'), st=T('hh_sts');
  el.innerHTML=L.map(({h,c})=>{ const ph=HHURL[h.id]; return `<article class="hh ${h.st==='no'?'off':''}" data-hh="${h.id}" tabindex="0" role="button" aria-label="${esc(h.name)}">
    <div class="ph">${ph&&ph[0]?`<img src="${ph[0].u}" alt="">`:`<span>${h.type==='condo'?'🏢':h.type==='land'?'🌳':'🏠'}</span>`}<em class="st ${h.st}">${esc(st[h.st]||'')}</em></div>
    <div class="bd"><b>${esc(h.name||'—')}</b><span class="hint">${esc(ty[h.type]||'')}${h.area?' · '+esc(h.area):''}${h.beds?' · '+h.beds+'🛏':''}${h.size?' · '+h.size+' m²':''}</span>
    <span class="pr">${fm(h.price)} ${CURR}</span><span>${esc(T('hh_month').replace('{x}',fm(c.month)))}</span>${c.sqm?`<span class="hint">${esc(T('hh_sqm').replace('{x}',fm(c.sqm)))}</span>`:''}
    <span class="stars s">${'★'.repeat(+h.rate||0)}${'☆'.repeat(5-(+h.rate||0))}</span><span class="aff ${c.ok?'ok':'no'}">${esc(c.ok?T('hh_ok'):T('hh_tight'))}</span></div></article>`; }).join('')
   +(L.filter(x=>x.h.st!=='no').length>1?`<div class="panel hhcmp" style="grid-column:1/-1"><h2>${esc(T('hh_cmp'))}</h2><div class="scroll"><table class="num"><tr><th></th>${L.filter(x=>x.h.st!=='no').slice(0,4).map(x=>`<th>${esc(x.h.name||'—')}</th>`).join('')}</tr>`
     +[[T('hh_price'),x=>fm(x.h.price)],[T('hh_size'),x=>x.h.size||'–'],[T('hh_sqm').replace('{x}','').trim()||'m²',x=>x.c.sqm?fm(x.c.sqm):'–'],[T('hh_inst'),x=>fm(x.c.inst)],[T('hh_fee'),x=>fm(+x.h.fee||0)],[T('hh_month').replace('{x}','').trim(),x=>'<b>'+fm(x.c.month)+'</b>'],[T('hh_cash'),x=>fm(x.c.cash)],[T('hh_rate'),x=>'★'.repeat(+x.h.rate||0)||'–']]
       .map(([l,f])=>`<tr><td>${esc(l)}</td>${L.filter(x=>x.h.st!=='no').slice(0,4).map(x=>`<td class="num">${f(x)}</td>`).join('')}</tr>`).join('')+`</table></div></div>`:'');
  HUNT.forEach(h=>{ if(HHURL[h.id]===undefined) huntPhoto(h.id).then(p=>{ if(p&&p.length&&curView()==='hunt') renderHunt(); }); });
}
function hhStars(v){ $('hh-stars').innerHTML=[1,2,3,4,5].map(i=>`<button type="button" role="radio" aria-checked="${i===v}" data-star="${i}" aria-label="${i}">${i<=v?'★':'☆'}</button>`).join(''); $('hh-stars').dataset.v=v; }
async function hhOpen(id){
  HHE=id?HUNT.find(h=>h.id===id):{id:Date.now().toString(36),type:'condo',st:'want',rate:3,price:window.__R.P.price,size:'',fee:0,beds:2,at:Date.now(),isNew:true};
  const h=HHE; $('hh-name').value=h.name||''; $('hh-type').value=h.type; $('hh-price').value=h.price||''; $('hh-size').value=h.size||''; $('hh-fee').value=h.fee||0; $('hh-beds').value=h.beds??''; $('hh-area').value=h.area||''; $('hh-st').value=h.st; $('hh-link').value=h.link||''; $('hh-notes').value=h.notes||''; hhStars(+h.rate||0);
  $('hh-del').hidden=!!h.isNew; await hhPhotos(); $('hhdlg').showModal(); }
async function hhPhotos(){ delete HHURL[HHE.id]; const p=await huntPhoto(HHE.id)||[]; $('hh-photos').innerHTML=p.map(x=>`<span class="tw"><img src="${x.u}" alt=""><button class="x" data-hhph="${x.id}" aria-label="Delete">×</button></span>`).join(''); }
function hhSave(){ const h=HHE; Object.assign(h,{name:$('hh-name').value.trim(),type:$('hh-type').value,price:v5n('hh-price'),size:v5n('hh-size'),fee:v5n('hh-fee'),beds:v5n('hh-beds'),area:$('hh-area').value.trim(),st:$('hh-st').value,link:/^https?:\/\//i.test($('hh-link').value.trim())?$('hh-link').value.trim():'',notes:$('hh-notes').value,rate:+$('hh-stars').dataset.v||0});
  if(h.isNew){ delete h.isNew; HUNT.push(h); } store.set('hunt',HUNT); }

/* ---------- letters ---------- */
const LT={
 th:{head:'วันที่ {date}\n\nเรื่อง  {subj}\n\nเรียน  ผู้จัดการ {bank}\n\n', open:'ข้าพเจ้า {name} เป็นผู้กู้สินเชื่อเพื่อที่อยู่อาศัยกับธนาคาร บัญชีสินเชื่อเลขที่ {acc} ปัจจุบันมียอดหนี้คงเหลือประมาณ {bal} บาท อัตราดอกเบี้ยปัจจุบัน {rate} ต่อปี',
  end:'\n\nจึงเรียนมาเพื่อโปรดพิจารณา และขอขอบพระคุณมา ณ โอกาสนี้\n\nขอแสดงความนับถือ\n\n\n(………………………………)\n{name}\nโทร {phone}',
  retain:['ขอพิจารณาปรับลดอัตราดอกเบี้ย (Retention)','\n\nข้าพเจ้าชำระค่างวดตรงตามกำหนดมาโดยตลอด และประสงค์จะใช้บริการสินเชื่อกับธนาคารต่อไป แต่ขณะนี้มีธนาคารอื่นเสนออัตราดอกเบี้ยที่ต่ำกว่า จึงใคร่ขอให้ธนาคารพิจารณาปรับลดอัตราดอกเบี้ยให้ใกล้เคียงกับอัตราในตลาด พร้อมแจ้งค่าธรรมเนียมและเงื่อนไขที่เกี่ยวข้อง (ถ้ามี)'],
  refi:['ขอข้อเสนอสินเชื่อรีไฟแนนซ์บ้าน','\n\nข้าพเจ้าสนใจรีไฟแนนซ์สินเชื่อดังกล่าวมาใช้บริการกับ {bank} จึงใคร่ขอทราบอัตราดอกเบี้ยแต่ละปี วงเงินที่อนุมัติได้ ค่าธรรมเนียมต่าง ๆ (ค่าประเมิน ค่าจดจำนอง อากรแสตมป์) เงื่อนไขประกัน และค่าปรับกรณีไถ่ถอนก่อนกำหนด'],
  prepay:['ขอชำระเงินต้นเพิ่มเติม','\n\nข้าพเจ้าประสงค์จะชำระเงินเพิ่มเติมจำนวน {amt} บาท เพื่อตัดเงินต้นทั้งจำนวน โดยขอให้คงค่างวดเดิมเพื่อลดระยะเวลาการผ่อน และขอทราบยอดหนี้คงเหลือหลังการชำระ รวมถึงค่าธรรมเนียม (ถ้ามี)'],
  close:['ขอทราบยอดปิดบัญชีสินเชื่อ','\n\nข้าพเจ้าประสงค์จะปิดบัญชีสินเชื่อดังกล่าว จึงขอทราบยอดเงินที่ต้องชำระทั้งหมด ณ วันที่ ………………… (เงินต้น ดอกเบี้ย และค่าปรับไถ่ถอนก่อนกำหนด ถ้ามี) พร้อมขั้นตอนการไถ่ถอนจำนองและรับโฉนดคืน'],
  cert:['ขอหนังสือรับรองการชำระดอกเบี้ยเงินกู้เพื่อที่อยู่อาศัย','\n\nข้าพเจ้าขอหนังสือรับรองดอกเบี้ยที่ชำระในปี {year} เพื่อใช้ลดหย่อนภาษีเงินได้บุคคลธรรมดา และยินยอมให้ธนาคารนำส่งข้อมูลดอกเบี้ยให้กรมสรรพากร'],
  stmt:['ขอรายการเคลื่อนไหวบัญชีสินเชื่อ','\n\nข้าพเจ้าขอรายการเดินบัญชีสินเชื่อ (Statement) ตั้งแต่เดือน ………………… ถึงเดือน ………………… แสดงการชำระเงินต้น ดอกเบี้ย และยอดหนี้คงเหลือ'],
  relief:['ขอผ่อนผันลดค่างวดชั่วคราว','\n\nเนื่องจากข้าพเจ้ามีรายได้ลดลงชั่วคราว จึงใคร่ขอให้ธนาคารพิจารณาปรับโครงสร้างหนี้ เช่น ลดค่างวดหรือขยายระยะเวลาการผ่อน เพื่อให้ข้าพเจ้าสามารถชำระหนี้ได้ต่อเนื่องโดยไม่ผิดนัด ข้าพเจ้าสามารถชำระได้เดือนละประมาณ {amt} บาท'],
  fire:['แจ้งใช้ประกันอัคคีภัยจากบริษัทที่ข้าพเจ้าเลือกเอง','\n\nข้าพเจ้าได้ทำประกันอัคคีภัยสำหรับทรัพย์สินที่จำนองไว้กับบริษัทประกันภัยที่ได้รับอนุญาต โดยระบุธนาคารเป็นผู้รับประโยชน์ และทุนประกันตามที่ธนาคารกำหนด จึงขอแจ้งให้ธนาคารทราบและไม่ต้องต่ออายุกรมธรรม์ผ่านธนาคาร สำเนากรมธรรม์ตามที่แนบมา']},
 en:{head:'{date}\n\nThe Manager\n{bank}\n\nSubject: {subj}\n\nDear Sir or Madam,\n\n', open:'I am the borrower of home loan account no. {acc}, with an outstanding balance of about {bal} baht at a current interest rate of {rate} per year.',
  end:'\n\nThank you for your kind consideration.\n\nYours faithfully,\n\n\n……………………………\n{name}\nTel. {phone}',
  retain:['Request for a lower interest rate (retention)','\n\nI have always paid on time and would like to stay with the bank. Other banks are now offering lower rates, so I kindly ask you to review my interest rate to match current market offers, and to let me know any fees and conditions.'],
  refi:['Request for a home-loan refinance offer','\n\nI am interested in refinancing this loan to {bank}. Please let me know the interest rate for each year, the amount you could approve, all fees (appraisal, mortgage registration, stamp duty), insurance conditions and any early-repayment penalty.'],
  prepay:['Request to make an extra principal payment','\n\nI would like to pay an extra {amt} baht towards the principal. Please keep my installment the same so that the loan term becomes shorter, and let me know the new balance and any fees.'],
  close:['Request for the loan payoff amount','\n\nI intend to close this loan. Please let me know the full payoff amount as of …………………… (principal, interest and any early-repayment penalty), and the steps to release the mortgage and collect the title deed.'],
  cert:['Request for the home-loan interest certificate','\n\nPlease issue a certificate of the interest I paid in {year} for my personal income tax deduction. I also consent to the bank sending this interest information to the Revenue Department.'],
  stmt:['Request for a loan statement','\n\nPlease send me a statement of this loan from …………………… to ……………………, showing principal, interest and the remaining balance.'],
  relief:['Request for temporary payment relief','\n\nMy income has dropped for a while. I kindly ask the bank to consider restructuring the loan, for example a lower installment or a longer term, so I can keep paying without default. I can currently pay about {amt} baht a month.'],
  fire:['Notice of my own fire insurance','\n\nI have insured the mortgaged property against fire with a licensed insurer, naming the bank as beneficiary for the sum the bank requires. Please note this and do not renew the policy through the bank. A copy of the policy is attached.']}
};
function letterText(){
  const R=window.__R, L=$('lt-lang').value==='en'?'en':'th', D=LT[L], ty=$('lt-type').value||'retain', k=nowK(), row=R.S.rows[k-1]||R.S.rows[0];
  const dflt=R.P.rmode==='bank'&&BANKS[BANK]?BANKS[BANK].n:'';
  const v={date:new Date().toLocaleDateString(L==='th'?'th-TH':'en-GB',{day:'numeric',month:'long',year:'numeric'}),bank:$('lt-bank').value.trim()||dflt||'……………………',name:$('lt-name').value.trim()||'……………………',acc:$('lt-acc').value.trim()||'……………………',phone:$('lt-phone').value.trim()||'……………………',
    amt:v5n('lt-amt')?fm(v5n('lt-amt')):'……………………',bal:fm(balNow()),rate:pc(row?row.rate:0),year:new Date().getMonth()<3?new Date().getFullYear()-1:new Date().getFullYear()};
  const [subj,body]=D[ty]; const open=ty==='refi'?'':D.open;
  return (D.head+open+body+D.end).replace('{subj}',subj).replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:m).replace(/^\n\n/,'');
}
let LTAI=null;
function renderLetters(){ const sel=$('lt-type'); if(sel.dataset.l!==LANG){ const cur=sel.value||store.get('v5_lt-type')||'retain'; sel.innerHTML=T('lt_types').map(([k,l])=>`<option value="${k}">${esc(l)}</option>`).join(''); sel.value=cur; sel.dataset.l=LANG; }
  if(!$('lt-bank').value&&!$('lt-bank').placeholder){ const R=window.__R; $('lt-bank').placeholder=R.P.rmode==='bank'&&BANKS[BANK]?BANKS[BANK].n:''; }
  $('lt-out').textContent=LTAI||letterText(); }

/* ---------- home care ---------- */
let CARE=store.get('care')||[];
const isoAdd=(iso,m)=>{ const [y,mo,d]=iso.split('-').map(Number); const x=new Date(Date.UTC(y,mo-1+m,Math.min(d,28))); return x.toISOString().slice(0,10); };
const todayISO=()=>{ const t=new Date(); return new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())).toISOString().slice(0,10); };
function careSuggest(){ const R=window.__R, P=R.P, lv=livingCalc(), t=todayISO(), y=+t.slice(0,4), condo=(num('sqm')>0&&num('lv-cfee')>0);
  const cost={fire:Math.max(1000,Math.round(num('lv-ins')||P.price*.0005)),ltax:Math.round(lv.tax*12),cfee:Math.round(lv.common*12),air:1200,pest:3500,roof:1500,pump:800,paint:40000};
  const next={ltax:`${t.slice(5)>'04-30'?y+1:y}-04-15`,roof:`${t.slice(5)>'04-30'?y+1:y}-04-01`};
  T('hc_sug').forEach(([k,n,e])=>{ if(CARE.some(c=>c.k===k)) return; if(k==='cfee'&&!cost.cfee) return; if(k==='paint'&&condo) return;
    CARE.push({id:k+Date.now().toString(36),k,n,cost:cost[k]||0,every:e,next:next[k]||isoAdd(t,1)}); }); store.set('care',CARE); }
function careCalc(){ const t=todayISO(), yr=CARE.reduce((s,c)=>s+(c.every>0?(+c.cost||0)*12/c.every:0),0), up=[...CARE].filter(c=>c.next).sort((a,b)=>a.next<b.next?-1:1);
  return {yr,up,over:up.filter(c=>c.next<t),soon:up.filter(c=>c.next>=t&&dayDiff(c.next)<=120)}; }
function renderCare(){
  const el=$('hc-list');
  if(!(document.activeElement&&el.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'))
  el.innerHTML=CARE.length?`<div class="scroll"><table class="hc"><tr><th>${esc(T('hc_name'))}</th><th>${esc(T('hc_cost'))}</th><th>${esc(T('hc_every'))}</th><th>${esc(T('hc_nextd'))}</th><th></th></tr>`+CARE.map((c,i)=>`<tr><td><input data-hc="${i}" data-f="n" value="${esc(c.n)}" maxlength="60" aria-label="${esc(T('hc_name'))}"></td><td><input data-hc="${i}" data-f="cost" type="number" step="100" value="${+c.cost||0}" aria-label="${esc(T('hc_cost'))}"></td><td><input data-hc="${i}" data-f="every" type="number" min="0" step="1" value="${c.every}" aria-label="${esc(T('hc_every'))}"></td><td><input data-hc="${i}" data-f="next" type="date" value="${c.next||''}" aria-label="${esc(T('hc_nextd'))}"></td><td style="white-space:nowrap"><button class="btn" data-hcdone="${i}">${esc(T('hc_done'))}</button> <button class="x" data-hcdel="${i}" aria-label="Delete">×</button></td></tr>`).join('')+'</table></div>':'';
  const c=careCalc(), nx=c.up.find(x=>x.next>=todayISO());
  tiles('hc-tiles',[{k:T('hc_year'),v:fm(c.yr)},{k:T('hc_month'),v:fm(c.yr/12)},{k:T('hc_due'),v:nx?fdateISO(nx.next):'–',s:nx?nx.n:''},{k:T('hc_over'),v:String(c.over.length),good:!c.over.length}]);
  const list=[...c.over,...c.soon];
  $('hc-next').innerHTML=list.length?list.map(x=>{ const d=dayDiff(x.next); return `<li class="${d<0?'bad':d<=14?'warn':'info'}"><span class="e">${d<0?'⚠️':'🗓️'}</span><div><b>${esc(x.n)}</b><span>${esc(fdateISO(x.next))}${x.cost?' · '+fm(x.cost):''}</span></div></li>`; }).join(''):`<li class="good"><span class="e">✅</span><div><b>${esc(T('hc_none'))}</b></div></li>`;
}

/* ---------- slip scan ---------- */
let SLF=[], SLR=[];
async function slRun(){
  const msg=$('sl-msg'); if(!SLF.length){ msg.textContent=T('sl_none'); return; }
  const sample=(window.claude&&window.claude.use)?await window.claude.use('sample'):null; if(!sample){ msg.textContent=T('ct_noai'); return; }
  msg.textContent=T('sl_reading').replace('{n}',SLF.length);
  try{ const prompt=`Each image is a bank transfer slip or payment confirmation (often Thai: Buddhist-era years like 2569 = 2026, Thai month names). For EACH image in order, read it and reply with ONLY a JSON array, one object per image: {"is_payment": true|false, "date": "YYYY-MM-DD" in Gregorian, "amount": number (baht, no commas), "to": receiver name or bank in short, "ref": reference number or ""}. If you cannot read a value use null.`;
    const res=await sample(prompt,{images:SLF.map(f=>f.b),cache:false}); const m=(res.text||'').match(/\[[\s\S]*\]/); if(!m) throw 0;
    const arr=JSON.parse(m[0]), start=$('start').value||'2027-01';
    SLR=arr.map((o,i)=>{ const ok=o&&o.is_payment!==false&&+o.amount>0&&/^\d{4}-\d{2}-\d{2}$/.test(o.date||''); const k=ok?monthIndex(start,new Date(o.date+'T12:00:00')):0;
      return {i,ok,date:o&&o.date||'',amt:+(o&&o.amount)||0,to:o&&o.to||'',k,sel:ok&&k>=1}; });
    msg.textContent=''; renderSlip();
  }catch(e){ msg.textContent=e&&e.code==='not_granted'?T('ct_noai'):e&&e.code==='rate_limited'?T('ai_busy'):T('sl_fail'); }
}
function renderSlip(){ $('sl-thumbs').innerHTML=SLF.map(f=>`<img src="${f.u}" alt="">`).join('');
  if(!SLR.length) return;
  $('sl-out').innerHTML=`<div class="scroll"><table class="num"><tr><th></th><th>${esc(T('sl_date'))}</th><th>${esc(T('sl_amt'))}</th><th>${esc(T('sl_to'))}</th><th>${esc(T('sl_k'))}</th></tr>`
    +SLR.map((r,j)=>r.ok?`<tr><td><input type="checkbox" data-slsel="${j}" ${r.sel?'checked':''} aria-label="✓"></td><td>${esc(fdateISO(r.date))}</td><td><input type="number" data-slamt="${j}" value="${r.amt}" style="width:110px"></td><td>${esc(r.to)}</td><td><input type="number" min="1" data-slk="${j}" value="${r.k}" style="width:70px">${ACT[r.k]!=null?` <span class="hint">${esc(T('sl_dup').replace('{x}',fm(ACT[r.k])))}</span>`:''}</td></tr>`:`<tr><td></td><td colspan="4" class="hint">${esc(T('sl_notpay'))}</td></tr>`).join('')
    +`</table></div><p style="margin-top:10px"><button class="btn solid" id="sl-log">${esc(T('sl_log'))}</button></p>`; }

/* ---------- widget (Android) ---------- */
let wgT=null;
function pushWidget(){ const ab=window.AndroidBridge; if(!ab||!ab.updateWidget||!window.__R) return; clearTimeout(wgT); wgT=setTimeout(()=>{ try{
  const d=progressData(), np=nextPayment(); const days=np?dayDiff(np.date):null;
  ab.updateWidget(JSON.stringify({name:curLoan().name,lbl:T('wg_next'),next:np?fdateISO(np.date):'–',amt:np?fm(np.amt)+' '+CURR:'',days:np?(days<=0?T('wg_today'):T('wg_in').replace('{n}',days)):'',nextISO:np?np.date:'',inTpl:T('wg_in'),todayTxt:T('wg_today'),paid:Math.round(d.paid*1000)/10,paidTxt:T('wg_paid').replace('{p}',pc(d.paid,0)),free:T('wg_free').replace('{d}',d.free)}));
 }catch(e){} },800); }

/* ---------- wiring ---------- */
const _smart5=smartAlerts; smartAlerts=function(){ const out=_smart5(); try{ const c=careCalc(); c.over.forEach(x=>out.unshift({lv:'warn',e:'🛠️',t:T('hc_late').replace('{n}',x.n),s:T('hc_alert_s').replace('{x}',fdateISO(x.next)),go:'#care'}));
  c.soon.filter(x=>dayDiff(x.next)<=14).forEach(x=>out.push({lv:'info',e:'🛠️',t:T('hc_alert').replace('{n}',x.n).replace('{d}',fdateISO(x.next)),s:x.cost?fm(x.cost):'',go:'#care'})); }catch(e){} return out; };
const _remEv5=reminderEvents; reminderEvents=function(){ const ev=_remEv5(); try{ const t=todayISO(); CARE.forEach(c=>{ if(!c.next) return; let d=c.next; for(let i=0;i<2&&d;i++){ if(d>=t) ev.push({key:'care'+c.id+i,date:d,title:'🛠️ '+c.n}); d=c.every>0?isoAdd(d,c.every):null; } }); }catch(e){} return ev.sort((a,b)=>a.date<b.date?-1:1); };
const _aiCtx5=aiContext; aiContext=function(){ let s=_aiCtx5(); try{ const tb=taxBase(), iy=interestByYear(window.__R.S), y=new Date().getFullYear(); s+=`\nTAX: taxable income about ${fm(tb.base)}, home-loan tax saving this year about ${fm(taxSaving(iy[y]||0,tb.base).s)}`;
  if(HUNT.length) s+=`\nHOMES BEING CONSIDERED: `+HUNT.slice(0,8).map(h=>{ const c=huntCalc(h); return `${h.name} (${h.type}, ${fm(h.price)}, ${h.size||'?'} m², ${fm(c.month)}/month, rated ${h.rate}/5, ${h.st})`; }).join('; ');
  s+=`\nHOME VALUE: about ${fm(v5n('hv-now')||window.__R.P.price)}, owed ${fm(balNow())}`; }catch(e){} return s; };
const _v4=renderV4; renderV4=function(){ _v4(); if(!window.__R) return; const v=curView();
  try{ if(v==='tax') renderTax(); else if(v==='bonus') renderBonus(); else if(v==='value') renderValue(); else if(v==='hunt') renderHunt(); else if(v==='letters') renderLetters(); else if(v==='care') renderCare(); else if(v==='slip') renderSlip();
  if(v==='home'){ const ab=window.AndroidBridge, q=$('quick'); if(ab&&ab.pinWidget&&q&&!q.querySelector('[data-q="wg"]')) q.insertAdjacentHTML('beforeend',`<button data-q="wg"><span>📲</span>${esc(T('wg_add').replace('📲 ',''))}</button>`); } }catch(e){ console.error(e); }
  pushWidget(); };
const _route5=route; route=function(){ _route5(); try{ const ta=document.querySelector(`nav.tabs a[href="#${curView()}"]`), nv=document.querySelector('nav.tabs'); if(ta&&nv) nv.scrollLeft=Math.max(0,ta.offsetLeft-nv.clientWidth/2+ta.clientWidth/2); }catch(e){} if(['tax','bonus','value','hunt','letters','care','slip'].includes(curView())) renderV4(); };
window.removeEventListener('hashchange',_route5); window.addEventListener('hashchange',route);
document.addEventListener('input',e=>{ const t=e.target;
  if(V5IN.includes(t.id)){ store.set('v5_'+t.id,t.value); if(t.id.startsWith('lt-')) LTAI=null; renderV4(); return; }
  if(t.dataset.hc!=null){ const c=CARE[+t.dataset.hc]; if(!c) return; const f=t.dataset.f; c[f]=f==='cost'||f==='every'?(parseFloat(t.value)||0):t.value; store.set('care',CARE); const s=document.activeElement; renderCare(); return; }
  if(t.dataset.slamt!=null){ SLR[+t.dataset.slamt].amt=parseFloat(t.value)||0; return; }
  if(t.dataset.slk!=null){ SLR[+t.dataset.slk].k=Math.round(parseFloat(t.value)||0); return; }
},true);
document.addEventListener('change',async e=>{ const t=e.target;
  if(t.id==='tx-yr'||t.id==='lt-type'||t.id==='lt-lang'||t.id==='hh-sort'){ if(V5IN.includes(t.id)) store.set('v5_'+t.id,t.value); LTAI=null; renderV4(); return; }
  if(t.dataset.slsel!=null){ SLR[+t.dataset.slsel].sel=t.checked; return; }
  if(t.id==='sl-file'&&t.files){ for(const f of [...t.files]){ if(SLF.length>=12){ $('sl-msg').textContent=T('sl_max'); break; } const b=await shrinkImage(f); SLF.push({b,u:URL.createObjectURL(b)}); } t.value=''; renderSlip(); return; }
  if(t.id==='hh-pf'&&t.files&&VDB&&HHE){ for(const f of [...t.files].slice(0,8)){ const blob=await shrinkImage(f); await new Promise(res=>{ const q=vtx('readwrite').add({loan:'hunt:'+HHE.id,doc:'photo',name:f.name,type:blob.type||'image/jpeg',at:Date.now(),blob}); q.onsuccess=res; q.onerror=res; }); } t.value=''; await hhPhotos(); return; }
});
document.addEventListener('click',async e=>{ const t=e.target.closest('button,a,article')||e.target;
  if(t.dataset&&t.dataset.q==='wg'){ try{ window.AndroidBridge.pinWidget(); }catch(err){} return; }
  if(t.id==='tx-apply'){ $('taxinc').value=Math.round(taxBase().base); $('taxinc').dispatchEvent(new Event('input',{bubbles:true})); render(); return; }
  if(t.id==='hv-log'){ HVH.unshift({d:todayISO(),v:v5n('hv-now')||window.__R.P.price}); HVH=HVH.slice(0,40); store.set('hvhist',HVH); renderValue(); return; }
  if(t.dataset&&t.dataset.hvdel!=null){ HVH.splice(+t.dataset.hvdel,1); store.set('hvhist',HVH); renderValue(); return; }
  if(t.id==='hh-add'){ hhOpen(null); return; }
  if(t.dataset&&t.dataset.hh){ hhOpen(t.dataset.hh); return; }
  if(t.dataset&&t.dataset.star){ hhStars(+t.dataset.star); return; }
  if(t.id==='hh-save'){ hhSave(); $('hhdlg').close(); renderHunt(); return; }
  if(t.id==='hh-del'&&HHE){ if(!confirm(T('vt_del')+'?')) return; HUNT=HUNT.filter(h=>h.id!==HHE.id); store.set('hunt',HUNT); if(VDB){ const ids=(HHURL[HHE.id]||[]).map(x=>x.id); ids.forEach(id=>vtx('readwrite').delete(id)); } $('hhdlg').close(); renderHunt(); return; }
  if(t.dataset&&t.dataset.hhph!=null&&VDB){ await new Promise(res=>{ const q=vtx('readwrite').delete(+t.dataset.hhph); q.onsuccess=res; q.onerror=res; }); await hhPhotos(); return; }
  if(t.id==='hh-use'&&HHE){ hhSave(); const R=window.__R, dp=R.P.price?R.P.down/R.P.price:.1, h=HHE; $('price').value=h.price; $('down').value=Math.round(h.price*dp); if(h.size&&$('sqm')) $('sqm').value=h.size; $('hhdlg').close(); WI=null; render(); location.hash='#plan'; return; }
  if(t.id==='lt-copy'){ try{ await copyText($('lt-out').textContent); $('lt-msg').textContent=T('lt_copied'); }catch(err){} return; }
  if(t.id==='lt-share'){ const txt=$('lt-out').textContent; if(navigator.share){ try{ await navigator.share({title:T('lt_h'),text:txt}); }catch(err){} } else { try{ await copyText(txt); $('lt-msg').textContent=T('lt_copied'); }catch(err){} } return; }
  if(t.id==='lt-mail'){ const txt=$('lt-out').textContent, subj=(txt.match(/(?:เรื่อง|Subject:)\s+(.+)/)||[])[1]||''; location.href='mailto:?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(txt); return; }
  if(t.id==='lt-print'){ document.body.classList.add('print-letter'); printPage(); setTimeout(()=>document.body.classList.remove('print-letter'),1500); return; }
  if(t.id==='lt-ai'){ const sample=(window.claude&&window.claude.use)?await window.claude.use('sample'):null; if(!sample){ $('lt-msg').textContent=T('lt_noai'); return; } $('lt-msg').textContent=T('lt_polish');
    try{ const r=await sample(`Polish this letter from a home-loan borrower to their bank. Keep the same language, facts, numbers and structure; make it polite, clear and persuasive; keep blanks (dotted lines) as they are. Reply with only the letter.\n\n${letterText()}`,{cache:false}); LTAI=(r.text||'').trim()||null; $('lt-msg').textContent=''; renderLetters(); }catch(err){ $('lt-msg').textContent=T('ai_busy'); } return; }
  if(t.id==='hc-sugg'){ careSuggest(); renderCare(); return; }
  if(t.id==='hc-add'){ CARE.push({id:Date.now().toString(36),n:'',cost:0,every:12,next:isoAdd(todayISO(),1)}); store.set('care',CARE); renderCare(); return; }
  if(t.dataset&&t.dataset.hcdel!=null){ CARE.splice(+t.dataset.hcdel,1); store.set('care',CARE); renderCare(); return; }
  if(t.dataset&&t.dataset.hcdone!=null){ const c=CARE[+t.dataset.hcdone]; if(c.every>0){ let d=c.next||todayISO(); do d=isoAdd(d,c.every); while(d<todayISO()); c.next=d; } else CARE.splice(+t.dataset.hcdone,1); store.set('care',CARE); renderCare(); return; }
  if(t.id==='sl-clear'){ SLF.forEach(f=>URL.revokeObjectURL(f.u)); SLF=[]; SLR=[]; $('sl-out').innerHTML=`<p class="hint">${esc(T('sl_empty'))}</p>`; renderSlip(); $('sl-msg').textContent=''; return; }
  if(t.id==='sl-run'){ slRun(); return; }
  if(t.id==='sl-log'){ const sum={}; SLR.filter(r=>r.ok&&r.sel&&r.k>=1).forEach(r=>{ sum[r.k]=(sum[r.k]||0)+r.amt; }); const ks=Object.keys(sum); ks.forEach(k=>{ ACT[k]=Math.round(sum[k]*100)/100; }); saveAct(); renderMore(); $('sl-msg').textContent=T('sl_logged').replace('{n}',ks.length); renderSlip(); return; }
});
document.addEventListener('keydown',e=>{ const a=e.target.closest&&e.target.closest('article[data-hh]'); if(a&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); hhOpen(a.dataset.hh); } });
(function(){ V5IN.forEach(id=>{ const v=store.get('v5_'+id); if(v!=null&&$(id)) $(id).value=v; }); if(window.claude&&window.claude.use) $("lt-ai").hidden=false; applyLang(); route(); })();
