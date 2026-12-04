
/* ========== v10: solar, landlord, inventory, year in review, good days, negotiation, monthly report, watch ========== */
Object.assign(EN,{
 t_solar:'Solar payback', t_landlord:'Landlord', t_inv:'Inventory', t_yir:'Year in review', t_days:'Good days', t_nego:'Negotiate', t_monthly:'Monthly report',
 so_facts:[['Rooftop solar on a home: tax deduction of what you paid, up to 200,000 baht, for on-grid systems up to 10 kWp connected from 3 Mar 2026 to 31 Dec 2028. You need a full e-Tax invoice.','https://www.thansettakij.com/economy/energy/655033'],['MEA/PEA buy extra household solar power at 2.20 baht per unit.','https://www.nationthailand.com/sustainability/40068182'],['A small 3 kW on-grid system starts at about 120,000–200,000 baht in 2026.','https://en.thairath.co.th/money/personal_finance/finance_banking/2931637'],['A 50,000-baht household solar grant has been proposed – not counted here until it is confirmed.','https://www.nationthailand.com/news/policy/40069497']],
 so_kwh:'Units used per month', so_size:'Suggested size', so_prod:'Solar makes per month', so_save:'Saved on the bill', so_sell_i:'Sold to the grid', so_cost:'Cost after tax deduction', so_pay:'Pays back in', so_gain:'Gain over 20 years', so_yrs:'{n} years', so_never:'Doesn’t pay back', so_good:'Good deal: it pays for itself in about {n} years and then keeps saving.', so_ok:'It pays back slowly – about {n} years. Check the quote and your daytime use.', so_bad:'At this bill it would take longer than the panels last. Cut daytime use or wait for cheaper panels.', so_taxs:'Tax saved', so_fin_m:'Extra on your loan per month', so_fin_s:'Saving per month', so_fin_n:'Net each month', so_kwp:'{n} kWp',
 ll_tn:'Tenant', ll_unit:'Room / unit', ll_rent:'Rent', ll_dep:'Deposit', ll_day:'Due day', ll_end:'Lease ends', ll_paid:'Paid', ll_rcpt:'🧾 Receipt', ll_del:'Delete', ll_none:'No tenants yet.', ll_due:'Rent due this month', ll_got:'Received', ll_left:'Still to collect', ll_deps:'Deposits held', ll_inc:'Rent received', ll_exp:'30% expense deduction', ll_taxable:'Taxable rental income', ll_estt:'About {x} extra tax at your rate', ll_al:'{n}: rent {x} is late ({d} days)', ll_endal:'{n}’s lease ends in {d} days', ll_rm:'Rent due: {n}',
 rc_t:'Receipt', rc_no:'No.', rc_date:'Date', rc_from:'Received from', rc_for:'For', rc_forv:'Rent for {m} – {u}', rc_amt:'Amount', rc_words:'Amount in words', rc_by:'Received by', rc_sig:'Signature',
 iv_none:'Nothing here yet – add your TV, fridge, air-con, sofa…', iv_all:'All rooms', iv_total:'Total value', iv_items:'Items', iv_underw:'Under warranty', iv_ends:'Warranty ends {d}', iv_ended:'Warranty ended {d}', iv_nowarr:'No warranty', iv_endal:'Warranty for {n} ends in {d} days', iv_soonnone:'No warranties ending in the next 90 days.', iv_rm:'Warranty ends: {n}', iv_def:'Living room',
 yr_t:'My {y} home-loan year', yr_paid:'Paid to the bank', yr_prin:'Loan paid down', yr_int:'Interest', yr_extra:'Extra payments', yr_left:'Still to go', yr_free:'Debt-free', yr_pct:'{p} of the loan paid', yr_bills:'Bills paid', yr_rent:'Rent received', yr_saved:'Interest saved by paying extra', yr_by:'Home Loan Planner · Developed by Henry Poudel', yr_none:'Nothing logged for {y} yet – this shows your plan for the year.', yr_shared:'Shared.', yr_saved_msg:'Picture saved.',
 gd_h2:'{d}', gd_hol:'Public / bank holiday', gd_phra:'Buddhist holy day (วันพระ)', gd_wkd:'Weekend', gd_key:'Your dates', gd_lo_open:'Land Office: usually open (book a queue).', gd_lo_closed:'Land Office and banks: closed.', gd_tday:'Your transfer day', gd_pay:'Loan payment due', gd_bill:'Bill due', gd_rent:'Rent due', gd_pick:'Use this day', gd_picked:'Saved.', gd_why:{weekday:'A normal working day.',busy:'End of month – Land Offices are busy, go early.',before:'Day before a long weekend – expect queues.',phra:'Many families choose a holy day for merit-making.',weekend:'A weekend – easier for family and helpers.'}, gd_none:'No good days left this month – try next month.', gd_wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], gd_mv_d:'Moving day', gd_bl_d:'House blessing',
 ng_none:'– type the numbers –', ng_fair:'Fair value', ng_open:'Opening offer', ng_target:'Aim for', ng_walk:'Walk away above', ng_banner_ok:'The asking price is about {p} above fair value – there is room to negotiate.', ng_banner_fair:'The asking price looks fair – negotiate on extras rather than price.', ng_banner_over:'Your budget is below a fair price – look for a cheaper home or ask for big extras.', ng_extra:{owner:['Seller pays the 2% transfer fee (or half)','Leave the furniture and air-cons','Fix the listed defects before transfer','Transfer within 60 days so the deposit is safe'],dev:['Free transfer and mortgage fees','1–2 years of common fees','Furniture or air-con package','A cash discount instead of a free gift you don’t need','Written promise on handover date and defect fixing'],npa:['Ask about the bank’s special loan rate for NPA homes','Ask for a lower deposit','Check that the house is empty and the title is clean','Ask who pays outstanding common fees and taxes']},
 ng_lang:{th:'ไทย',en:'English'}, ng_sc:{owner:[['Opening','I really like the home. Comparing similar homes nearby, I can offer {o} baht. I am pre-approved and can transfer quickly.','บ้านนี้ถูกใจมากครับ/ค่ะ เทียบกับบ้านใกล้เคียงแล้ว ขอเสนอราคา {o} บาท ได้ไหมครับ/คะ ผม/ดิฉันได้รับอนุมัติสินเชื่อเบื้องต้นแล้ว โอนได้เร็วครับ/ค่ะ'],['Counter','Thank you. I can go up to {t} baht if the {x} is included.','ขอบคุณครับ/ค่ะ ผม/ดิฉันขยับได้ถึง {t} บาท ถ้ารวม{x}ให้ด้วยครับ/ค่ะ'],['Final','{w} baht is the most I can pay – my bank will not lend more. If that works, I can sign this week.','{w} บาท เป็นราคาสูงสุดที่ผม/ดิฉันจ่ายได้แล้ว ธนาคารให้กู้ได้เท่านี้ ถ้าตกลง เซ็นสัญญาได้สัปดาห์นี้เลยครับ/ค่ะ']],dev:[['Opening','I am interested in this unit. Can you offer free transfer and mortgage fees and {x}? I am ready to book today.','สนใจห้องนี้ครับ/ค่ะ ช่วยฟรีค่าโอนและค่าจดจำนอง และ{x}ได้ไหมครับ/คะ พร้อมจองวันนี้เลยครับ/ค่ะ'],['Price','Another project nearby offers similar units at about {f} baht. Can you match {t} baht?','โครงการใกล้ ๆ ราคาประมาณ {f} บาท ช่วยทำราคา {t} บาทได้ไหมครับ/คะ'],['Final','At {w} baht with the extras I can sign the booking now.','ถ้า {w} บาทพร้อมของแถม จองได้ทันทีครับ/ค่ะ']],npa:[['Opening','I would like to offer {o} baht for this property, subject to my own inspection.','ขอเสนอราคา {o} บาท สำหรับทรัพย์นี้ โดยขอตรวจสภาพบ้านก่อนครับ/ค่ะ'],['Final','{w} baht is my best offer, including the repairs I will need to do.','{w} บาท เป็นราคาที่ดีที่สุดแล้วครับ/ค่ะ เพราะต้องซ่อมแซมเองอีกมาก']]},
 ng_x_def:'the furniture', ng_askl:'Asking price', ng_think:'Writing…', ng_noai:'Writing help works in the Claude version – use the ready scripts above.',
 mr_none:'Nothing for this month yet.', mr_loan:'Home loan', mr_planned:'Planned payment', mr_logged:'You logged', mr_notlog:'Not logged yet', mr_int:'Interest part', mr_prin:'Paid off the loan', mr_bal:'Balance after', mr_bills:'Bills', mr_bills_t:'{x} total, {u} unpaid', mr_rent:'Rent received', mr_next:'Coming up next month', mr_grade:'Score', mr_al:'Your {m} report card is ready', mr_rm:'Your monthly report card is ready', mr_title:'{m} report card', mr_good:'On track', mr_watch:'Check this', mr_tip:'Tip', mr_tips:['Paying even 1,000 baht extra each month cuts years off a long loan.','Check your rate every year – refinance or ask for retention when the promotion ends.','Keep 3–6 months of payments as an emergency fund.','Log your payments so the tracker shows your real balance.'],
 wt_bal:'Balance owed', wt_bills:'Bills this month', bl_mc:'{x} · {u} unpaid'
});
(function(){ const x=window.I18N10||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
GROUPS.buy.push('days','nego'); GROUPS.own.push('monthly','landlord','inv','solar','yir');
(function(){ const tabs=document.querySelector('nav.tabs'); [['solar','t_solar'],['landlord','t_landlord'],['inv','t_inv'],['yir','t_yir'],['days','t_days'],['nego','t_nego'],['monthly','t_monthly']].forEach(([h,k])=>{ const a=document.createElement('a'); a.href='#'+h; a.dataset.t=k; a.textContent=EN[k]; tabs.appendChild(a); if(typeof DEFAULT==='object') DEFAULT[k]=EN[k]; }); })();
SIMPLE_V.push('monthly','days');
Object.assign(SR_KW,{solar:'solar panels rooftop electricity pv payback roof',landlord:'landlord tenant rent receipt deposit lease rental income',inv:'inventory warranty appliances furniture insurance receipt serial',yir:'year in review story share wrapped summary',days:'good days holiday calendar buddhist holy day wan phra auspicious moving transfer house blessing',nego:'negotiate negotiation offer price discount seller developer script',monthly:'monthly report card summary pdf'});
Object.assign(SR_TH,{solar:'โซลาร์ แผงโซลาร์ ค่าไฟ',landlord:'ผู้เช่า ค่าเช่า ใบเสร็จ เงินประกัน',inv:'ของในบ้าน ประกันสินค้า รับประกัน',yir:'สรุปปี',days:'ฤกษ์ วันพระ วันหยุด ขึ้นบ้านใหม่ ย้ายบ้าน',nego:'ต่อราคา ต่อรอง',monthly:'รายงานประจำเดือน'});
const v10n=id=>{ const v=parseFloat(($(id)||{}).value); return isFinite(v)?v:0; };
const ymAdd=(ym,n)=>{ const d=new Date(+ym.slice(0,4),+ym.slice(5,7)-1+n,1); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); };
const ymLabel=ym=>new Date(+ym.slice(0,4),+ym.slice(5,7)-1,1).toLocaleDateString(LOC[LANG]||'en-GB',{month:'long',year:'numeric'});
const kOfYM=ym=>monthIndex($('start').value||'2027-01',new Date(ym+'-15T12:00:00'));

/* ---------- solar ---------- */
function solarCalc(){ const bill=v10n('so-bill'), tar=v10n('so-tar')||3.95, day=Math.min(100,v10n('so-day'))/100, kwh=tar?bill/tar:0, yld=v10n('so-yld')||4, buy=$('so-sell').value==='yes'?v10n('so-buy'):0;
  const sug=Math.min(10,Math.max(1,Math.round(kwh*day/(yld*30)*2)/2)), kw=v10n('so-kw')||sug, cost=kw*v10n('so-cpk'), prod=kw*yld*30, self=Math.min(prod,kwh*day), exp=Math.max(0,prod-self);
  const save=self*tar, sell=exp*buy, month=save+sell, tb=taxBase().base, ded=$('so-tax').value==='yes'?Math.min(cost,200000):0, taxs=ded?pit(tb)-pit(Math.max(0,tb-ded)):0, net=cost-taxs;
  let cum=-net, pay=null; const pts=[[0,-net]]; for(let y=1;y<=20;y++){ cum+=month*12*Math.pow(.995,y-1)*Math.pow(1.02,y-1); pts.push([y,cum]); if(pay==null&&cum>=0){ const prev=pts[y-1][1]; pay=y-1+(-prev)/(cum-prev); } }
  return {kwh,sug,kw,cost,prod,self,exp,save,sell,month,taxs,net,pay,gain:cum,pts}; }
function renderSolar(){ if(store.get('v10_so-bill')==null){ const eb=BILLS.find(b=>b.type==='elec'&&+b.amt); if(eb) $('so-bill').value=eb.amt; } const c=solarCalc(), b=$('so-banner'); $('so-kw').placeholder=String(c.sug);
  $('so-facts').innerHTML=T('so_facts').map(([t,u])=>`<li>${esc(t)} <a href="${esc(u)}" target="_blank" rel="noopener">↗</a></li>`).join('');
  b.className='banner '+(c.pay!=null&&c.pay<=8?'good':c.pay!=null&&c.pay<=15?'warn':'bad'); b.textContent=(c.pay!=null&&c.pay<=8?T('so_good'):c.pay!=null&&c.pay<=15?T('so_ok'):T('so_bad')).replace('{n}',c.pay!=null?c.pay.toFixed(1):'20+');
  tiles('so-tiles',[{k:T('so_kwh'),v:fm(c.kwh)+' kWh'},{k:T('so_size'),v:T('so_kwp').replace('{n}',c.kw)},{k:T('so_prod'),v:fm(c.prod)+' kWh'},{k:T('so_save'),v:fm(c.save),good:true},{k:T('so_sell_i'),v:fm(c.sell)},{k:T('so_taxs'),v:fm(c.taxs)},{k:T('so_cost'),v:fm(c.net)},{k:T('so_pay'),v:c.pay!=null?T('so_yrs').replace('{n}',c.pay.toFixed(1)):T('so_never'),good:c.pay!=null&&c.pay<=8},{k:T('so_gain'),v:fm(c.gain),good:c.gain>0}]);
  lineChart('ch-solar',[{pts:c.pts,color:'var(--good)',w:3}],{label:T('so_ch')});
  const R=window.__R, S=R.S, k=Math.max(1,Math.min(S.count,monthIndex($('start').value||'2027-01'))), left=Math.max(12,S.count-k+1), r=((S.rows[k-1]||S.rows[0]).rate||0.04)/12, add=r?c.net*r/(1-Math.pow(1+r,-left)):c.net/left;
  tiles('so-fin',[{k:T('so_fin_m'),v:'+'+fm(add)},{k:T('so_fin_s'),v:'−'+fm(c.month),good:true},{k:T('so_fin_n'),v:(c.month-add>=0?'+':'')+fm(c.month-add),good:c.month>=add}]); }

/* ---------- landlord ---------- */
let TEN=store.get('tenants')||[], RPAY=store.get('rpay')||{};
const llMonth=()=>$('ll-month').value||ymNow();
function tenActive(t,ym){ const s=(t.start||'').slice(0,7), e=(t.end||'').slice(0,7); return (!s||s<=ym)&&(!e||e>=ym); }
function rentMonth(ym){ const due=TEN.filter(t=>tenActive(t,ym)), p=RPAY[ym]||{}; let tot=0,got=0; due.forEach(t=>{ const x=p[t.id]; tot+=+t.rent||0; if(x&&x.paid) got+=x.a!=null&&x.a!==''?+x.a:+t.rent||0; }); return {due,tot,got,left:Math.max(0,tot-got)}; }
function renderLandlord(){ if(!$('ll-month').value) $('ll-month').value=ymNow(); const ym=llMonth(), p=RPAY[ym]||{};
  const ae=document.activeElement; if(ae&&ae.tagName==='INPUT'&&$('ll-list').contains(ae)){ llTotals(); return; }
  if(!$('ll-me').value) $('ll-me').value=store.get('llme')||'';
  $('ll-list').innerHTML=TEN.length?TEN.map(t=>{ const x=p[t.id]||{}, act=tenActive(t,ym); return `<div class="billc ${act?'':'off'}"><div class="row3">
    <div class="field"><label>${esc(T('ll_tn'))}</label><input data-ll="n" data-id="${t.id}" value="${esc(t.n||'')}" maxlength="40"></div>
    <div class="field"><label>${esc(T('ll_unit'))}</label><input data-ll="u" data-id="${t.id}" value="${esc(t.u||'')}" maxlength="30"></div>
    <div class="field"><label>${esc(T('ll_rent'))} · ${esc(T('ll_day'))}</label><div class="pair"><input type="number" min="0" step="100" data-ll="rent" data-id="${t.id}" value="${esc(t.rent||'')}"><input type="number" min="1" max="31" data-ll="day" data-id="${t.id}" value="${esc(t.day||'')}" aria-label="${esc(T('ll_day'))}"></div></div></div>
    <div class="row3"><div class="field"><label>${esc(T('ll_dep'))}</label><input type="number" min="0" step="100" data-ll="dep" data-id="${t.id}" value="${esc(t.dep||'')}"></div>
    <div class="field"><label>${esc(T('ll_end'))}</label><input type="date" data-ll="end" data-id="${t.id}" value="${esc(t.end||'')}"></div><div class="field"></div></div>
    ${act?`<div class="billpay"><label class="chk"><input type="checkbox" data-llpaid="${t.id}" ${x.paid?'checked':''}> <span>${esc(T('ll_paid'))}</span></label><input type="number" min="0" step="1" data-llamt="${t.id}" value="${esc(x.a!=null?x.a:'')}" placeholder="${esc(String(t.rent||''))}" aria-label="${esc(T('ll_got'))}"><button class="btn" data-llrc="${t.id}">${esc(T('ll_rcpt'))}</button><button class="x" data-lldel="${t.id}" aria-label="${esc(T('ll_del'))}">×</button></div>`:`<p class="hint">— <button class="x" data-lldel="${t.id}" aria-label="${esc(T('ll_del'))}">×</button></p>`}</div>`; }).join(''):`<p class="hint">${esc(T('ll_none'))}</p>`;
  const yrs=new Set([+ym.slice(0,4)]); Object.keys(RPAY).forEach(k=>yrs.add(+k.slice(0,4))); const sel=$('ll-yr'), keep=sel.value||ym.slice(0,4); sel.innerHTML=[...yrs].sort().map(y=>`<option>${y}</option>`).join(''); sel.value=keep;
  llTotals(); }
function rentYear(y){ let s=0; for(let m=1;m<=12;m++){ const ym=y+'-'+String(m).padStart(2,'0'); s+=rentMonth(ym).got; } return s; }
function llTotals(){ const ym=llMonth(), m=rentMonth(ym), deps=TEN.filter(t=>tenActive(t,ym)).reduce((s,t)=>s+(+t.dep||0),0);
  tiles('ll-tiles',[{k:T('ll_due'),v:fm(m.tot)},{k:T('ll_got'),v:fm(m.got),good:m.left===0&&m.tot>0},{k:T('ll_left'),v:fm(m.left)},{k:T('ll_deps'),v:fm(deps)}]);
  const y=$('ll-yr').value||ym.slice(0,4), inc=rentYear(y), taxable=inc*.7, tb=taxBase().base;
  tiles('ll-taxt',[{k:T('ll_inc'),v:fm(inc)},{k:T('ll_exp'),v:'−'+fm(inc*.3)},{k:T('ll_taxable'),v:fm(taxable),s:T('ll_estt').replace('{x}',fm(pit(tb+taxable)-pit(tb)))}]);
  const h=[]; for(let i=11;i>=0;i--){ const k=ymAdd(ym,-i); h.push({l:new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(LOC[LANG]||'en-GB',{month:'short'}),v:rentMonth(k).got,c:k===ym?'var(--good)':'var(--chart-2,#9db4f5)'}); }
  barChart('ch-rent',h,{label:T('ll_hist')}); }
function thaiBahtWords(n){ n=Math.round(n); if(!n) return 'ศูนย์บาทถ้วน'; const d=['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'], u=['','สิบ','ร้อย','พัน','หมื่น','แสน'];
  const six=x=>{ let s='', st=String(x); for(let i=0;i<st.length;i++){ const c=+st[i], p=st.length-i-1; if(!c) continue; if(p===0&&c===1&&st.length>1) s+='เอ็ด'; else if(p===1&&c===2) s+='ยี่'; else if(!(p===1&&c===1)) s+=d[c]; s+=u[p]; } return s; };
  let s='', m=n; const parts=[]; while(m>0){ parts.unshift(m%1e6); m=Math.floor(m/1e6); } parts.forEach((p,i)=>{ s+=six(p)+(i<parts.length-1?'ล้าน':''); }); return s+'บาทถ้วน'; }
function llReceipt(id){ const t=TEN.find(x=>x.id===id); if(!t) return; const ym=llMonth(), x=(RPAY[ym]||{})[id]||{}, amt=x.a!=null&&x.a!==''?+x.a:+t.rent||0, no=ym.replace('-','')+'-'+(TEN.indexOf(t)+1), d=document.getElementById('rcpt-doc');
  d.innerHTML=`<h2>${esc(T('rc_t'))} / ใบเสร็จรับเงิน</h2><dl class="kv">${[[T('rc_no'),no],[T('rc_date'),fdateISO(todayISO())],[T('rc_from'),t.n||'–'],[T('rc_for'),T('rc_forv').replace('{m}',ymLabel(ym)).replace('{u}',t.u||'–')],[T('rc_amt'),fm(amt)+' THB'],[T('rc_words'),thaiBahtWords(amt)]].map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(String(v))}</dd>`).join('')}</dl><p class="sig">${esc(T('rc_by'))}: ${esc($('ll-me').value||'')}<br><br>${esc(T('rc_sig'))}: ____________________</p><p class="hint">Home Loan Planner · Developed by Henry Poudel</p>`;
  d.hidden=false; document.body.classList.add('print-rcpt'); const done=()=>{ document.body.classList.remove('print-rcpt'); d.hidden=true; window.removeEventListener('afterprint',done); }; window.addEventListener('afterprint',done);
  if(window.AndroidBridge&&AndroidBridge.print){ AndroidBridge.print(T('rc_t')+' '+no); setTimeout(done,4000); } else { window.print(); setTimeout(done,1500); } }

/* ---------- inventory ---------- */
let INV=store.get('inv')||[], IVE=null, IVURL={};
function ivEnd(i){ if(!i.d||!(+i.w)) return ''; const d=new Date(i.d+'T12:00:00'); d.setMonth(d.getMonth()+(+i.w)); return d.toISOString().slice(0,10); }
async function ivPhotos(id){ if(IVURL[id]!==undefined||!VDB) return IVURL[id]||[]; IVURL[id]=[]; const rows=await new Promise(res=>{ const q=vtx('readonly').index('loan').getAll('inv:'+id); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); }); IVURL[id]=rows.map(r=>({id:r.id,u:URL.createObjectURL(r.blob),pdf:/pdf/.test(r.type||'')})); return IVURL[id]; }
function renderInv(){ const q=srNorm($('iv-q').value), rooms=[...new Set(INV.map(i=>i.r||T('iv_def')))].sort(), rs=$('iv-room'), keep=rs.value;
  rs.innerHTML=`<option value="">${esc(T('iv_all'))}</option>`+rooms.map(r=>`<option ${r===keep?'selected':''}>${esc(r)}</option>`).join(''); $('iv-rooms').innerHTML=rooms.map(r=>`<option value="${esc(r)}">`).join('');
  const t=todayISO(), L=INV.filter(i=>(!rs.value||(i.r||T('iv_def'))===rs.value)&&(!q||srNorm([i.n,i.r,i.s,i.st].join(' ')).includes(q)));
  $('iv-list').innerHTML=L.length?`<div class="ivgrid">${L.map(i=>{ const e=ivEnd(i), st=!e?'none':e>=t?'ok':'over'; return `<button class="ivc" data-iv="${i.id}"><span class="ivp" id="ivp-${i.id}">📦</span><span><b>${esc(i.n||'—')}</b><small>${esc(i.r||T('iv_def'))}${i.p?' · '+fm(+i.p):''}</small><small class="w ${st}">${esc(st==='none'?T('iv_nowarr'):(st==='ok'?T('iv_ends'):T('iv_ended')).replace('{d}',fdateISO(e)))}</small></span></button>`; }).join('')}</div>`:`<p class="hint">${esc(T('iv_none'))}</p>`;
  L.forEach(async i=>{ const p=await ivPhotos(i.id), im=p.find(x=>!x.pdf), el=$('ivp-'+i.id); if(im&&el) el.innerHTML=`<img src="${im.u}" alt="">`; });
  const tot=INV.reduce((s,i)=>s+(+i.p||0),0), under=INV.filter(i=>{ const e=ivEnd(i); return e&&e>=t; }).length;
  tiles('iv-tiles',[{k:T('iv_items'),v:String(INV.length)},{k:T('iv_total'),v:fm(tot)},{k:T('iv_underw'),v:String(under)}]);
  const soon=INV.map(i=>({i,e:ivEnd(i)})).filter(x=>x.e&&x.e>=t&&dayDiff(x.e)<=90).sort((a,b)=>a.e<b.e?-1:1);
  $('iv-soon').innerHTML=soon.length?soon.map(x=>`<li class="warn"><span class="e">🛡️</span><div><b>${esc(x.i.n)}</b><span>${esc(T('iv_ends').replace('{d}',fdateISO(x.e)))}</span></div></li>`).join(''):`<li class="info"><span class="e">✓</span><div>${esc(T('iv_soonnone'))}</div></li>`;
  const by={}; INV.forEach(i=>{ const r=i.r||T('iv_def'); by[r]=(by[r]||0)+(+i.p||0); }); barChart('ch-inv',Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([l,v])=>({l,v,c:'var(--accent)'})),{label:T('iv_byroom')}); }
async function ivOpen(id){ IVE=id?INV.find(i=>i.id===id):{id:Date.now().toString(36),n:'',r:$('iv-room').value||'',p:'',d:todayISO(),w:12,s:'',st:''};
  [['iv-n','n'],['iv-r','r'],['iv-p','p'],['iv-d','d'],['iv-w','w'],['iv-s','s'],['iv-st','st']].forEach(([e,k])=>$(e).value=IVE[k]||''); $('iv-del').hidden=!id; await ivPh(); $('ivdlg').showModal(); }
async function ivPh(){ delete IVURL[IVE.id]; const p=await ivPhotos(IVE.id); $('iv-photos').innerHTML=p.map(x=>`<span class="tw">${x.pdf?`<a href="${x.u}" target="_blank" rel="noopener" class="pdfth">PDF</a>`:`<img src="${x.u}" alt="">`}<button class="x" data-ivph="${x.id}" aria-label="Delete">×</button></span>`).join(''); }
function ivSave(){ [['iv-n','n'],['iv-r','r'],['iv-p','p'],['iv-d','d'],['iv-w','w'],['iv-s','s'],['iv-st','st']].forEach(([e,k])=>IVE[k]=$(e).value.trim()); if(!INV.includes(IVE)) INV.push(IVE); store.set('inv',INV); $('ivdlg').close(); renderInv(); }

/* ---------- year in review ---------- */
function yirCalc(y){ const R=window.__R, S=R.S, [y0,m0]=($('start').value||'2027-01').split('-').map(Number), rows=S.rows.filter(r=>y0+Math.floor((m0-1+r.k-1)/12)===y);
  const paid=rows.reduce((s,r)=>s+r.paid,0), int=rows.reduce((s,r)=>s+r.int,0), prin=rows.reduce((s,r)=>s+r.paid-r.int,0), extra=rows.reduce((s,r)=>s+Math.max(0,r.paid-r.sched),0), lastK=rows.length?rows[rows.length-1].k:0;
  const logged=rows.filter(r=>ACT[r.k]!=null), lp=logged.reduce((s,r)=>s+(+ACT[r.k]||0),0), d=progressData(), base=schedule(R.P,{noExtra:true}), saved=Math.max(0,base.tint-S.tint);
  let bills=0; Object.keys(BPAY).filter(k=>k.startsWith(y+'-')).forEach(k=>{ const p=BPAY[k]; BILLS.forEach(b=>{ const x=p[b.id]; if(x&&x.paid) bills+=x.a!=null&&x.a!==''?+x.a:+b.amt||0; }); });
  return {y,rows,paid:logged.length?lp:paid,plan:!logged.length,int,prin,extra,left:lastK?balAfter(S,lastK):S.L,pct:lastK?1-balAfter(S,lastK)/S.L:0,free:d.free,saved,bills,rent:rentYear(y),n:logged.length}; }
function renderYir(){ const sel=$('yr-y'), cy=new Date().getFullYear(), [y0]=($('start').value||'2027-01').split('-').map(Number), yrs=[]; for(let y=Math.min(y0,cy);y<=Math.max(cy,y0)+1;y++) yrs.push(y);
  const keep=+sel.value||Math.max(cy,y0); sel.innerHTML=yrs.map(y=>`<option ${y===keep?'selected':''}>${y}</option>`).join('');
  const c=yirCalc(+sel.value||keep), L=[[T('yr_paid'),fmc(c.paid)],[T('yr_prin'),fmc(c.prin)],[T('yr_int'),fmc(c.int)],[T('yr_extra'),fmc(c.extra)],[T('yr_left'),fmc(c.left)],[T('yr_free'),c.free],[T('yr_saved'),fmc(c.saved)]].concat(c.bills?[[T('yr_bills'),fmc(c.bills)]]:[]).concat(c.rent?[[T('yr_rent'),fmc(c.rent)]]:[]);
  $('yr-list').innerHTML=(c.plan?`<li class="hint">${esc(T('yr_none').replace('{y}',c.y))}</li>`:'')+L.map(([k,v])=>`<li><b>${esc(k)}:</b> ${esc(String(v))}</li>`).join(''); yirDraw(c); }
function yirDraw(c){ const cv=$('yr-cv'), g=cv.getContext('2d'), W=1080, H=1350, th=$('yr-theme').value, P={night:['#0b1220','#1e3a8a','#93c5fd','#fde68a'],sun:['#7c2d12','#f97316','#fed7aa','#fff7ed'],mint:['#064e3b','#10b981','#a7f3d0','#ecfdf5']}[th]||['#0b1220','#1e3a8a','#93c5fd','#fde68a'];
  const gr=g.createLinearGradient(0,0,W,H); gr.addColorStop(0,P[0]); gr.addColorStop(1,P[1]); g.fillStyle=gr; g.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){ g.fillStyle='rgba(255,255,255,'+(0.03+((i*37)%10)/200)+')'; g.beginPath(); g.arc((i*233)%W,(i*397)%H,6+(i*13)%40,0,7); g.fill(); }
  const F=(w,s)=>`${w} ${s}px system-ui, -apple-system, "Noto Sans Thai", "Noto Sans Myanmar", "Noto Sans Devanagari", sans-serif`;
  g.fillStyle=P[3]; g.font=F(700,34); g.textAlign='left'; g.fillText('🏠 Home Loan Planner',72,110);
  g.fillStyle='#fff'; g.font=F(800,74); wrapText(g,T('yr_t').replace('{y}',c.y),72,210,W-144,84);
  const cx=W/2, cy=520, r=170; g.lineWidth=34; g.strokeStyle='rgba(255,255,255,.18)'; g.beginPath(); g.arc(cx,cy,r,0,7); g.stroke();
  g.strokeStyle=P[2]; g.lineCap='round'; g.beginPath(); g.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0.01,Math.min(1,c.pct))); g.stroke();
  g.fillStyle='#fff'; g.textAlign='center'; g.font=F(800,92); g.fillText(Math.round(c.pct*100)+'%',cx,cy+30); g.font=F(500,30); g.fillStyle=P[2]; g.fillText(T('yr_pct').replace('{p}','').trim(),cx,cy+80);
  const boxes=[[T('yr_paid'),fm(c.paid)],[T('yr_prin'),fm(c.prin)],[T('yr_int'),fm(c.int)],[T('yr_free'),c.free]]; boxes.forEach(([k,v],i)=>{ const x=72+(i%2)*474, y=780+Math.floor(i/2)*190;
    g.fillStyle='rgba(255,255,255,.12)'; roundRect(g,x,y,462,168,28); g.fill(); g.textAlign='left'; g.fillStyle=P[2]; g.font=F(500,28); g.fillText(k,x+30,y+56); g.fillStyle='#fff'; g.font=F(800,52); g.fillText(String(v),x+30,y+126); });
  g.textAlign='left'; g.fillStyle=P[3]; g.font=F(600,32); if(c.saved>1) g.fillText('✨ '+T('yr_saved')+': '+fm(c.saved)+' '+CURR,72,1200);
  g.fillStyle='rgba(255,255,255,.75)'; g.font=F(500,26); g.fillText(T('yr_by'),72,1290); }
function wrapText(g,t,x,y,w,lh){ const words=String(t).split(/(\s+)/); let line=''; for(const wd of words){ const tt=line+wd; if(g.measureText(tt).width>w&&line){ g.fillText(line.trim(),x,y); line=wd; y+=lh; } else line=tt; } g.fillText(line.trim(),x,y); }
function roundRect(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
async function yirShare(save){ const cv=$('yr-cv'), m=$('yr-msg'), blob=await new Promise(r=>cv.toBlob(r,'image/png')), f='home-loan-year-'+($('yr-y').value)+'.png';
  try{ if(!save&&navigator.canShare&&navigator.canShare({files:[new File([blob],f,{type:'image/png'})]})){ await navigator.share({files:[new File([blob],f,{type:'image/png'})],title:T('yr_t').replace('{y}',$('yr-y').value)}); m.textContent=T('yr_shared'); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
  try{ await saveFile(blob,f); m.textContent=T('yr_saved_msg'); }catch(e){} }

/* ---------- good-day calendar ---------- */
const DAYS_DEF={hol:{'2026-12-07':['ชดเชยวันพ่อแห่งชาติ','Father’s Day (substitute)'],'2026-12-10':['วันรัฐธรรมนูญ','Constitution Day'],'2026-12-31':['วันสิ้นปี','New Year’s Eve'],'2027-01-01':['วันขึ้นปีใหม่','New Year’s Day'],'2027-02-22':['ชดเชยวันมาฆบูชา','Makha Bucha (substitute)'],'2027-04-06':['วันจักรี','Chakri Day'],'2027-04-13':['วันสงกรานต์','Songkran'],'2027-04-14':['วันสงกรานต์','Songkran'],'2027-04-15':['วันสงกรานต์','Songkran'],'2027-05-03':['ชดเชยวันแรงงาน','Labour Day (substitute)'],'2027-05-04':['วันฉัตรมงคล','Coronation Day'],'2027-05-20':['วันวิสาขบูชา','Visakha Bucha'],'2027-06-03':['วันเฉลิมฯ พระราชินี','Queen’s Birthday'],'2027-07-19':['ชดเชยวันอาสาฬหบูชา','Asalha Bucha (substitute)'],'2027-07-28':['วันเฉลิมฯ ร.10','King’s Birthday'],'2027-08-12':['วันแม่แห่งชาติ','Mother’s Day'],'2027-10-13':['วันนวมินทรมหาราช','King Bhumibol Memorial Day'],'2027-10-25':['ชดเชยวันปิยมหาราช','Chulalongkorn Day (substitute)'],'2027-12-06':['ชดเชยวันพ่อแห่งชาติ','Father’s Day (substitute)'],'2027-12-10':['วันรัฐธรรมนูญ','Constitution Day'],'2027-12-31':['วันสิ้นปี','New Year’s Eve']},
 phra:['2026-12-02','2026-12-09','2026-12-17','2026-12-24','2027-01-01','2027-01-07','2027-01-15','2027-01-22','2027-01-30','2027-02-06','2027-02-14','2027-02-21','2027-03-01','2027-03-07','2027-03-15','2027-03-22','2027-03-30','2027-04-06','2027-04-14','2027-04-21','2027-04-29','2027-05-05','2027-05-13','2027-05-20','2027-05-28','2027-06-04','2027-06-12','2027-06-19','2027-06-27','2027-07-03','2027-07-11','2027-07-18','2027-07-26','2027-08-02','2027-08-10','2027-08-17','2027-08-25','2027-08-31','2027-09-08','2027-09-15','2027-09-23','2027-09-30','2027-10-08','2027-10-15','2027-10-23','2027-10-29','2027-11-06','2027-11-13','2027-11-21','2027-11-28','2027-12-06','2027-12-13','2027-12-21','2027-12-27'],
 src:'https://www.thairath.co.th/news/society/2955441'};
function daysData(){ const x=SCH&&SCH.days; if(x&&x.hol&&Array.isArray(x.phra)){ const hol=Object.assign({},DAYS_DEF.hol); Object.entries(x.hol).forEach(([k,v])=>{ if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&Array.isArray(v)) hol[k]=v.map(s=>String(s).slice(0,80)); }); return {hol,phra:[...new Set(DAYS_DEF.phra.concat(x.phra.filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d))))]}; } return DAYS_DEF; }
let GDM=null, GDD=null;
const isoOf=(y,m,d)=>y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
function keyDates(ym){ const out={}, add=(d,t)=>{ (out[d]=out[d]||[]).push(t); }, [y,m]=ym.split('-').map(Number), dim=new Date(y,m,0).getDate();
  const td=$('tdate').value; if(td&&td!==$('tdate').defaultValue) add(td,T('gd_tday')); const mv=store.get('movedate'), bl=store.get('blessdate'); if(mv) add(mv,T('gd_mv_d')); if(bl) add(bl,T('gd_bl_d'));
  const np=nextPayment(); if(np){ const dd=Math.min(dim,+np.date.slice(8,10)); if(ym>=np.date.slice(0,7)) add(isoOf(y,m,dd),T('gd_pay')); }
  BILLS.filter(b=>+b.day&&billDue(b,ym)).forEach(b=>add(isoOf(y,m,Math.min(dim,+b.day)),T('gd_bill')+': '+(b.n||T('bl_types')[b.type])));
  TEN.filter(t=>+t.day&&tenActive(t,ym)).forEach(t=>add(isoOf(y,m,Math.min(dim,+t.day)),T('gd_rent')+': '+(t.n||'')));
  return out; }
function dayInfo(iso,D){ const dt=new Date(iso+'T12:00:00'), wd=dt.getDay(), hol=D.hol[iso], phra=D.phra.includes(iso), wk=wd===0||wd===6, nxt=new Date(dt); nxt.setDate(nxt.getDate()+1); const ni=nxt.toISOString().slice(0,10), nhol=!!D.hol[ni]||nxt.getDay()===6;
  const dim=new Date(dt.getFullYear(),dt.getMonth()+1,0).getDate(); return {iso,wd,hol,phra,wk,open:!hol&&!wk,busy:dt.getDate()>=dim-2,before:!wk&&nhol}; }
function dayScore(i,purpose){ if(i.iso<todayISO()) return -1; if(purpose==='transfer') return i.open?(10-(i.busy?4:0)-(i.before?3:0)+(i.phra?0:0)):-1; if(purpose==='move') return (i.wk||i.hol?8:4)+(i.phra?1:0); return (i.phra?9:0)+(i.wk||i.hol?3:0); }
function renderDays(){ const D=daysData(), purpose=$('gd-for').value; GDM=GDM||todayISO().slice(0,7); const [y,m]=GDM.split('-').map(Number), first=new Date(y,m-1,1).getDay(), dim=new Date(y,m,0).getDate(), K=keyDates(GDM), t=todayISO();
  $('gd-mlabel').textContent=ymLabel(GDM); const wdN=T('gd_wd');
  let h=wdN.map(w=>`<div class="gdh">${esc(w)}</div>`).join('')+'<div class="gde"></div>'.repeat(first);
  for(let d=1;d<=dim;d++){ const iso=isoOf(y,m,d), i=dayInfo(iso,D), sc=dayScore(i,purpose); h+=`<button type="button" class="gdc ${i.hol?'hol':''} ${i.wk?'wk':''} ${iso===t?'today':''} ${iso===GDD?'sel':''} ${sc>=8?'good':''} ${iso<t?'past':''}" data-gd="${iso}" aria-label="${esc(fdateISO(iso))}"><span class="n">${d}</span><span class="mk">${i.phra?'☸':''}${i.hol?'●':''}${K[iso]?'★':''}</span></button>`; }
  $('gd-grid').innerHTML=h;
  $('gd-leg').innerHTML=[['hol','●',T('gd_hol')],['phra','☸',T('gd_phra')],['wk','',T('gd_wkd')],['key','★',T('gd_key')],['good','',T('gd_best')]].map(([c,s,l])=>`<span class="lg ${c}"><i>${s}</i>${esc(l)}</span>`).join('');
  const best=[]; for(let d=1;d<=dim;d++){ const i=dayInfo(isoOf(y,m,d),D), sc=dayScore(i,purpose); if(sc>=7) best.push({i,sc}); } best.sort((a,b)=>b.sc-a.sc||(a.i.iso<b.i.iso?-1:1));
  $('gd-best').innerHTML=best.length?best.slice(0,6).sort((a,b)=>a.i.iso<b.i.iso?-1:1).map(({i})=>`<li><button class="linkbtn" data-gd="${i.iso}">${esc(fdateISO(i.iso))}</button> – ${esc(gdWhy(i,purpose))}</li>`).join(''):`<li>${esc(T('gd_none'))}</li>`;
  gdDay(); }
function gdWhy(i,p){ const W=T('gd_why'), r=[]; if(i.phra) r.push(W.phra); if(i.wk) r.push(W.weekend); else if(!i.hol) r.push(W.weekday); if(p==='transfer'&&i.busy) r.push(W.busy); if(p==='transfer'&&i.before) r.push(W.before); return r.join(' '); }
function gdDay(){ const D=daysData(), iso=GDD||todayISO(); const i=dayInfo(iso,D), K=keyDates(iso.slice(0,7))[iso]||[], hol=i.hol?(LANG==='th'?i.hol[0]:i.hol[1]||i.hol[0]):'';
  $('gd-dh').textContent=new Date(iso+'T12:00:00').toLocaleDateString(LOC[LANG]||'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  $('gd-day').innerHTML=`<ul class="facts">${hol?`<li>● <b>${esc(hol)}</b></li>`:''}${i.phra?`<li>☸ ${esc(T('gd_phra'))}</li>`:''}<li>${esc(i.open?T('gd_lo_open'):T('gd_lo_closed'))}</li>${K.map(k=>`<li>★ ${esc(k)}</li>`).join('')}<li class="hint">${esc(gdWhy(i,$('gd-for').value))}</li></ul>`+(iso>=todayISO()?`<p><button class="btn solid" id="gd-use">${esc(T('gd_pick'))}</button> <span class="hint" id="gd-msg"></span></p>`:''); }

/* ---------- negotiation coach ---------- */
let NGL=store.get('nglang')||(LANG==='th'?'th':'en');
function ngCalc(){ const ask=v10n('ng-ask'), size=v10n('ng-size'), ppm=v10n('ng-ppm'), days=v10n('ng-days'), cond=$('ng-cond').value, seller=$('ng-seller').value, fix=v10n('ng-fix'), max=v10n('ng-max');
  if(!ask) return null; let fair=ppm&&size?ppm*size:ask, adj=0; if(days>180) adj-=.04; else if(days>90) adj-=.02; if(seller==='npa') adj-=.05; if(cond==='work'&&!fix) adj-=.05; fair=fair*(1+adj)-fix;
  const open=Math.round(Math.min(fair*.92,ask*.9)/1e4)*1e4, target=Math.round(Math.min(fair*.98,ask*.96)/1e4)*1e4, walk=Math.round(Math.min(max||Infinity,fair*1.03,ask)/1e4)*1e4;
  return {ask,fair,open:Math.min(open,walk),target:Math.min(target,walk),walk,max,seller,over:ask/fair-1}; }
function renderNego(){ const sel=$('ng-home'), keep=sel.value; sel.innerHTML=`<option value="">${esc(T('sn_now'))}</option>`+HUNT.map(h=>`<option value="${h.id}" ${h.id===keep?'selected':''}>${esc(h.name||'—')}</option>`).join('');
  if(!$('ng-ask').value){ $('ng-ask').value=window.__R.P.price; } if(!$('ng-max').value) $('ng-max').placeholder=fm(window.__R.P.price);
  const c=ngCalc(), b=$('ng-banner'); if(!c){ b.className='banner'; b.textContent=T('ng_none'); $('ng-ladder').innerHTML=''; return; }
  if(c.max&&c.max<c.fair*.92){ b.className='banner bad'; b.textContent=T('ng_banner_over'); } else if(c.over>.04){ b.className='banner good'; b.textContent=T('ng_banner_ok').replace('{p}',pc(c.over,0)); } else { b.className='banner warn'; b.textContent=T('ng_banner_fair'); }
  const steps=[[T('ng_open'),c.open,'good'],[T('ng_target'),c.target,'accent'],[T('ng_walk'),c.walk,'warn'],[T('ng_askl'),c.ask,'muted'],[T('ng_fair'),c.fair,'fair']], mx=Math.max(...steps.map(s=>s[1]))*1.02;
  $('ng-ladder').innerHTML=steps.map(([l,v,cl])=>`<div class="lad ${cl}"><span class="l">${esc(l)}</span><span class="b"><i style="width:${(v/mx*100).toFixed(1)}%"></i></span><b>${fm(v)}</b></div>`).join('');
  $('ng-extra').innerHTML=T('ng_extra')[c.seller].map(x=>`<li>☐ ${esc(x)}</li>`).join('');
  $('ng-lang').innerHTML=Object.entries(T('ng_lang')).map(([k,l])=>`<button type="button" class="${k===NGL?'on':''}" data-nglang="${k}">${esc(l)}</button>`).join('');
  const f=s=>s.replace('{o}',fm(c.open)).replace('{t}',fm(c.target)).replace('{w}',fm(c.walk)).replace('{f}',fm(c.fair)).replace('{x}',NGL==='th'?'เฟอร์นิเจอร์':'the furniture');
  $('ng-scripts').innerHTML=T('ng_sc')[c.seller].map(([h,en,th])=>{ const txt=f(NGL==='th'?th:en); return `<div class="script"><b>${esc(h)}</b><p>${esc(txt)}</p><button class="btn" data-ngcopy="${esc(txt)}">${esc(T('fo_copy'))}</button></div>`; }).join('');
  if(!(window.claude&&window.claude.use)) $('ng-ai-p').hidden=true; }
async function ngAI(){ const sample=(window.claude&&window.claude.use)?await window.claude.use('sample').catch(()=>null):null, m=$('ng-msg'), c=ngCalc(); if(!sample||!c){ m.textContent=T('ng_noai'); return; } m.textContent=T('ng_think');
  const h=HUNT.find(x=>x.id===$('ng-home').value);
  try{ const r=await sample(`Write a short, polite, firm negotiation message (LINE chat style, 4-6 sentences) from a home buyer in Thailand to a ${({owner:'private owner selling their home',dev:'property developer sales agent',npa:'bank selling a foreclosed (NPA) property'})[c.seller]}. Property: ${h?h.name+' '+(h.area||''):'the home'}; asking ${Math.round(c.ask)} baht. Buyer opens at ${c.open} baht, aims for ${c.target}, will not pay more than ${c.walk}. Reasons to use: comparable prices around ${Math.round(c.fair)} baht${v10n('ng-days')?', listed for '+v10n('ng-days')+' days':''}${v10n('ng-fix')?', repairs of about '+v10n('ng-fix')+' baht needed':''}. Also ask for: ${T('ng_extra')[c.seller].slice(0,2).join('; ')}. Do not reveal the walk-away price. Write it in ${NGL==='th'?'Thai (polite, use ครับ/ค่ะ as ครับ/ค่ะ)':'English'}. Output only the message.`,{cache:false});
    const txt=(r.text||'').trim(); $('ng-scripts').insertAdjacentHTML('afterbegin',`<div class="script ai"><b>✨</b><p>${esc(txt)}</p><button class="btn" data-ngcopy="${esc(txt)}">${esc(T('fo_copy'))}</button></div>`); m.textContent='';
  }catch(e){ m.textContent=e&&e.code==='rate_limited'?T('ai_busy'):T('ng_noai'); } }

/* ---------- monthly report ---------- */
function mrCalc(ym){ const R=window.__R, S=R.S, k=kOfYM(ym), row=k>=1&&k<=S.count?S.rows[k-1]:null, b=billsMonth(ym), r=rentMonth(ym), h=healthCalc();
  const nym=ymAdd(ym,1), ev=reminderEvents().map(e=>{ let d=e.date; if(e.monthly&&d){ const day=+d.slice(8,10); d=addMonthsISO(nym,0,Math.min(28,day)); } return {t:e.title,d}; }).filter(e=>e.d&&e.d.slice(0,7)===nym).sort((a,b)=>a.d<b.d?-1:1);
  return {ym,k,row,logged:row?ACT[k]:null,bal:row?balAfter(S,k):null,b,r,h,ev:ev.slice(0,8)}; }
function renderMonthly(){ if(!$('mr-m').value) $('mr-m').value=ymAdd(ymNow(),-1); const ym=$('mr-m').value, c=mrCalc(ym); if(ym===ymAdd(ymNow(),-1)) store.set('mrseen',ym);
  const sec=(h,rows)=>`<section><h3>${esc(h)}</h3><dl class="kv">${rows.map(([k,v,cl])=>`<dt>${esc(k)}</dt><dd class="${cl||''}">${esc(String(v))}</dd>`).join('')}</dl></section>`, tip=T('mr_tips')[(+ym.slice(5,7))%T('mr_tips').length];
  let html=`<header class="mrh"><div><b>${esc(T('mr_title').replace('{m}',ymLabel(ym)))}</b><small>${esc(curLoan().name)} · Home Loan Planner</small></div><div class="mrg"><span>${c.h.score}</span><small>${esc(T('mr_grade'))}</small></div></header>`;
  html+=c.row?sec(T('mr_loan'),[[T('mr_planned'),fmc(c.row.paid)],[T('mr_logged'),c.logged!=null?fmc(+c.logged):T('mr_notlog'),c.logged!=null?'good':'warn'],[T('mr_int'),fmc(c.row.int)],[T('mr_prin'),fmc(c.row.paid-c.row.int)],[T('mr_bal'),fmc(c.bal)]]):`<p class="hint">${esc(T('mr_none'))}</p>`;
  if(BILLS.length) html+=sec(T('mr_bills'),[[T('bl_total'),fmc(c.b.tot)],[T('bl_unpaid'),fmc(c.b.unpaid),c.b.unpaid?'warn':'good']]);
  if(TEN.length) html+=sec(T('mr_rent'),[[T('ll_got'),fmc(c.r.got),c.r.left?'warn':'good'],[T('ll_left'),fmc(c.r.left)]]);
  if(c.ev.length) html+=`<section><h3>${esc(T('mr_next'))}</h3><ul class="facts">${c.ev.map(e=>`<li><b>${esc(fdateISO(e.d))}</b> – ${esc(e.t)}</li>`).join('')}</ul></section>`;
  html+=`<p class="mrtip">💡 <b>${esc(T('mr_tip'))}:</b> ${esc(tip)}</p><p class="hint">Home Loan Planner · Developed by Henry Poudel</p>`; $('mr-doc').innerHTML=html; }
function mrPdf(){ document.body.classList.add('print-mr'); const done=()=>{ document.body.classList.remove('print-mr'); window.removeEventListener('afterprint',done); }; window.addEventListener('afterprint',done);
  if(window.AndroidBridge&&AndroidBridge.print){ AndroidBridge.print(T('mr_title').replace('{m}',ymLabel($('mr-m').value))); setTimeout(done,4000); } else { window.print(); setTimeout(done,1500); } }

/* ---------- watch ---------- */
let WTT=null;
function watchPush(){ const ab=window.AndroidBridge; if(!ab||!ab.updateWatch||!window.__R) return; clearTimeout(WTT); WTT=setTimeout(()=>{ try{
  const R=window.__R, S=R.S, d=progressData(), np=nextPayment(), k=Math.max(0,Math.min(S.count,monthIndex($('start').value||'2027-01')-1)), m=billsMonth(ymNow()), days=np?dayDiff(np.date):null;
  ab.updateWatch(JSON.stringify({name:curLoan().name,lbl:T('wg_next'),next:np?fdateISO(np.date):'–',amt:np?fm(np.amt)+' '+CURR:'',days:np?(days<=0?T('wg_today'):T('wg_in').replace('{n}',days)):'',nextISO:np?np.date:'',inTpl:T('wg_in'),todayTxt:T('wg_today'),paid:Math.round(d.paid*1000)/10,paidTxt:T('wg_paid').replace('{p}',pc(d.paid,0)),free:T('wg_free').replace('{d}',d.free),balLbl:T('wt_bal'),bal:fmc(d.tr&&d.tr.logged?d.tr.bal:(k>=1?balAfter(S,k):S.L)),billsLbl:T('wt_bills'),bills:BILLS.length?T('bl_mc').replace('{x}',fmc(m.tot)).replace('{u}',fmc(m.unpaid)):''}));
 }catch(e){} },900); }

/* ---------- hooks: alerts, reminders, Excel, search, widget ---------- */
const _smart10=smartAlerts; smartAlerts=function(){ const out=_smart10(); try{ const t=todayISO(), ym=ymNow(), day=+t.slice(8,10), rp=RPAY[ym]||{};
  TEN.filter(x=>tenActive(x,ym)&&+x.day&&!(rp[x.id]&&rp[x.id].paid)&&day>+x.day).forEach(x=>out.push({lv:'warn',e:'🏘️',t:T('ll_al').replace('{n}',x.n||T('ll_tn')).replace('{x}',fm(+x.rent||0)).replace('{d}',day-(+x.day)),s:'',go:'#landlord'}));
  TEN.filter(x=>x.end&&x.end>=t&&dayDiff(x.end)<=60).forEach(x=>out.push({lv:'info',e:'📄',t:T('ll_endal').replace('{n}',x.n||T('ll_tn')).replace('{d}',dayDiff(x.end)),s:'',go:'#landlord'}));
  INV.forEach(i=>{ const e=ivEnd(i); if(e&&e>=t&&dayDiff(e)<=30) out.push({lv:'info',e:'🛡️',t:T('iv_endal').replace('{n}',i.n).replace('{d}',dayDiff(e)),s:'',go:'#inv'}); });
  const lm=ymAdd(ym,-1); if(day<=7&&store.get('mrseen')!==lm&&kOfYM(lm)>=1) out.push({lv:'good',e:'📊',t:T('mr_al').replace('{m}',ymLabel(lm)),s:'',go:'#monthly'}); }catch(e){} return out; };
const _rem10=reminderEvents; reminderEvents=function(){ const ev=_rem10(); try{ const ym=ymNow();
  TEN.filter(x=>+x.day&&tenActive(x,ym)).forEach(x=>ev.push({key:'rent'+x.id,date:addMonthsISO(ym,0,Math.min(28,+x.day)),title:T('ll_rm').replace('{n}',x.n||T('ll_tn')),monthly:24}));
  INV.forEach(i=>{ const e=ivEnd(i); if(e&&e>=todayISO()){ const d=new Date(e+'T12:00:00'); d.setDate(d.getDate()-14); ev.push({key:'inv'+i.id,date:d.toISOString().slice(0,10),title:T('iv_rm').replace('{n}',i.n)}); } });
  ev.push({key:'mreport',date:addMonthsISO(ymAdd(ym,1),0,1),title:T('mr_rm'),monthly:24});
  const mv=store.get('movedate'), bl=store.get('blessdate'); if(mv) ev.push({key:'move',date:mv,title:T('gd_mv_d')}); if(bl) ev.push({key:'bless',date:bl,title:T('gd_bl_d')}); }catch(e){} return ev; };
const _xlB10=xlBuild; xlBuild=function(sheets){ try{
  if(TEN.length){ const rows=[[T('ll_tn'),T('ll_unit'),T('ll_rent'),T('ll_dep'),T('ll_day'),T('ll_end')]]; TEN.forEach(x=>rows.push([x.n,x.u||'',+x.rent||0,+x.dep||0,+x.day||'',x.end||'']));
    rows.push([]); rows.push([T('bl_month'),T('ll_tn'),T('ll_got'),T('ll_paid')]); Object.keys(RPAY).sort().forEach(ym=>TEN.forEach(x=>{ const p=RPAY[ym][x.id]; if(p) rows.push([ym,x.n,p.a!=null&&p.a!==''?+p.a:+x.rent||0,p.paid?'✓':'']); })); sheets=sheets.concat([{name:T('t_landlord'),rows}]); }
  if(INV.length){ const rows=[[T('iv_n'),T('iv_room'),T('iv_p'),T('iv_d'),T('iv_w'),T('iv_sn'),T('iv_st')]]; INV.forEach(i=>rows.push([i.n,i.r||'',+i.p||0,i.d||'',+i.w||0,i.s||'',i.st||''])); sheets=sheets.concat([{name:T('t_inv'),rows}]); } }catch(e){} return _xlB10(sheets); };
const _pw10=pushWidget; pushWidget=function(){ _pw10(); watchPush(); };

/* ---------- wiring ---------- */
const _v9r=renderV4; renderV4=function(){ _v9r(); if(!window.__R) return; const v=curView(), F={solar:renderSolar,landlord:renderLandlord,inv:renderInv,yir:renderYir,days:renderDays,nego:renderNego,monthly:renderMonthly}; try{ F[v]&&F[v](); }catch(e){ console.error(e); } };
const _route10=route; route=function(){ _route10(); if(['solar','landlord','inv','yir','days','nego','monthly'].includes(curView())) renderV4(); };
window.removeEventListener('hashchange',_route10); window.addEventListener('hashchange',route);
const V10IN=['so-bill','so-tar','so-day','so-kw','so-cpk','so-yld','so-buy','ng-ask','ng-size','ng-ppm','ng-days','ng-max','ng-fix','iv-q'], V10SEL=['so-sell','so-tax','ng-seller','ng-cond','gd-for','yr-theme'];
function v10Change(t){
  if(t.dataset&&t.dataset.llpaid){ const ym=llMonth(); RPAY[ym]=RPAY[ym]||{}; const p=RPAY[ym][t.dataset.llpaid]=RPAY[ym][t.dataset.llpaid]||{}; p.paid=t.checked; if(t.checked&&!p.d) p.d=todayISO(); store.set('rpay',RPAY); llTotals(); return true; }
  return false; }
document.addEventListener('input',e=>{ const t=e.target;
  if(t.type==='checkbox'&&t.dataset&&t.dataset.llpaid){ v10Change(t); V10CB=t; e.stopPropagation(); return; }
  if(V10IN.includes(t.id)){ store.set('v10_'+t.id,t.value); if(t.id==='iv-q') renderInv(); else renderV4(); e.stopPropagation(); return; }
  if(t.id==='ll-me'){ store.set('llme',t.value); return; }
  if(t.dataset&&t.dataset.ll&&t.dataset.id){ const x=TEN.find(y=>y.id===t.dataset.id); if(!x) return; x[t.dataset.ll]=t.value; store.set('tenants',TEN); llTotals(); e.stopPropagation(); return; }
  if(t.dataset&&t.dataset.llamt){ const ym=llMonth(); RPAY[ym]=RPAY[ym]||{}; const p=RPAY[ym][t.dataset.llamt]=RPAY[ym][t.dataset.llamt]||{}; p.a=t.value; store.set('rpay',RPAY); llTotals(); e.stopPropagation(); return; } },true);
let V10CB=null;
document.addEventListener('change',e=>{ const t=e.target; if(t===V10CB){ V10CB=null; return; }
  if(V10SEL.includes(t.id)){ store.set('v10_'+t.id,t.value); renderV4(); return; }
  if(v10Change(t)) return;
  if(t.id==='ll-month'||t.id==='ll-yr'){ renderLandlord(); return; } if(t.id==='mr-m'){ renderMonthly(); return; } if(t.id==='yr-y'){ renderYir(); return; } if(t.id==='iv-room'){ renderInv(); return; }
  if(t.id==='ng-home'){ const h=HUNT.find(x=>x.id===t.value); $('ng-ask').value=h?(+h.price||''):window.__R.P.price; $('ng-size').value=h&&h.size?h.size:''; ['ng-ask','ng-size'].forEach(id=>store.set('v10_'+id,$(id).value)); renderNego(); return; }
  if(t.id==='iv-file'&&t.files&&t.files.length&&IVE&&VDB){ (async()=>{ for(const f of [...t.files].slice(0,6)){ const blob=/^image\//.test(f.type)?await shrinkImage(f):f; await new Promise(res=>{ const q=vtx('readwrite').add({loan:'inv:'+IVE.id,doc:'photo',name:f.name,type:blob.type||f.type,at:Date.now(),blob}); q.onsuccess=res; q.onerror=res; }); } t.value=''; await ivPh(); })(); return; } },true);
document.addEventListener('click',e=>{ const t=e.target.closest('button,a')||e.target;
  if(t.id==='ll-add'){ TEN.push({id:Date.now().toString(36),n:'',u:'',rent:'',dep:'',day:5,start:llMonth()+'-01',end:''}); store.set('tenants',TEN); renderLandlord(); return; }
  if(t.dataset&&t.dataset.lldel){ TEN=TEN.filter(x=>x.id!==t.dataset.lldel); store.set('tenants',TEN); renderLandlord(); return; }
  if(t.dataset&&t.dataset.llrc){ llReceipt(t.dataset.llrc); return; }
  if(t.id==='iv-add'){ ivOpen(null); return; } if(t.dataset&&t.dataset.iv){ ivOpen(t.dataset.iv); return; }
  if(t.id==='iv-save'){ ivSave(); return; } if(t.id==='iv-cancel'){ $('ivdlg').close(); return; }
  if(t.id==='iv-del'&&IVE){ INV=INV.filter(i=>i.id!==IVE.id); store.set('inv',INV); if(VDB){ const q=vtx('readwrite').index('loan').getAllKeys('inv:'+IVE.id); q.onsuccess=()=>{ const st=vtx('readwrite'); (q.result||[]).forEach(k=>st.delete(k)); }; } $('ivdlg').close(); renderInv(); return; }
  if(t.dataset&&t.dataset.ivph&&VDB){ const q=vtx('readwrite').delete(+t.dataset.ivph||t.dataset.ivph); q.onsuccess=()=>ivPh(); return; }
  if(t.id==='yr-share'){ yirShare(false); return; } if(t.id==='yr-save'){ yirShare(true); return; }
  if(t.id==='gd-prev'||t.id==='gd-next'){ GDM=ymAdd(GDM||ymNow(),t.id==='gd-prev'?-1:1); renderDays(); return; }
  if(t.dataset&&t.dataset.gd){ GDD=t.dataset.gd; renderDays(); return; }
  if(t.id==='gd-use'&&GDD){ const p=$('gd-for').value; if(p==='transfer'){ $('tdate').value=GDD; render(); } else store.set(p==='move'?'movedate':'blessdate',GDD); renderDays(); const m=$('gd-msg'); if(m) m.textContent=T('gd_picked'); return; }
  if(t.dataset&&t.dataset.nglang){ NGL=t.dataset.nglang; store.set('nglang',NGL); renderNego(); return; }
  if(t.dataset&&t.dataset.ngcopy){ navigator.clipboard&&navigator.clipboard.writeText(t.dataset.ngcopy).then(()=>{ t.textContent='✓'; }).catch(()=>{}); return; }
  if(t.id==='ng-ai'){ ngAI(); return; } if(t.id==='mr-pdf'){ mrPdf(); return; } },true);
(function(){ V10IN.concat(V10SEL).forEach(id=>{ const v=store.get('v10_'+id); if(v!=null&&$(id)) $(id).value=v; });
  applyLang(); route(); })();

