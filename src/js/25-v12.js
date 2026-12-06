/* ========== v12: rate alerts, bill scanner, floor plan, sun & compass, challenges, countdown, journal, household tasks ========== */
Object.assign(EN,{
 t_ralert:'Rate alerts', t_floor:'Floor plan', t_sun:'Sun & compass', t_chal:'Challenges', t_countdown:'Countdown', t_journal:'Home journal', t_chores:'Household tasks',
 ra_yours:'Your rate now', ra_bestb:'Cheapest bank', ra_save3:'Saving over 3 years', ra_after:'After switching costs', ra_good:'Switching to {b} could save about {x} over 3 years after costs. Ask your bank for a retention rate first.', ra_none:'Your rate is competitive – no switch worth it right now.', ra_notyet:'Your loan hasn’t started – compare banks before you sign.', ra_al:'{b} could save you {x} over 3 years', ra_chg:'{b}: {f} → {t}', ra_nochg:'No changes noticed yet. They will show here after the next monthly update.', ra_cols:['Bank','Years 1–3','Saving over 3 years'], ra_your:'(your bank)', ra_y:'year {n}',
 bs_reading:'Reading the bill…', bs_fail:'Couldn’t read the bill – try a straight, sharp photo of the whole bill.', bs_added:'Added {n}: {x} for {m}.', bs_new:'New bill added: {n}.', bs_units:{elec:'kWh',water:'m³'}, bs_up:'{p} more than the average of the earlier months.', bs_down:'{p} less than the average of the earlier months.',
 fp_rooms:{bed:'Bedroom',living:'Living room',kitchen:'Kitchen',room:'Room'}, fp_items:{bedq:'Queen bed 5 ft',bedk:'King bed 6 ft',beds:'Single bed 3.5 ft',ward:'Wardrobe',desk:'Desk',sofa3:'Sofa 3-seat',sofa2:'Sofa 2-seat',tv:'TV cabinet',table4:'Dining table (4)',table6:'Dining table (6)',fridge:'Fridge',wash:'Washing machine',shoe:'Shoe cabinet',shelf:'Bookshelf',crib:'Baby cot',altar:'Buddha shelf / altar'}, fp_area:'Room area', fp_used:'Floor covered', fp_free:'Free floor', fp_ok:'Everything fits.', fp_bad:'{n} piece(s) overlap or stick out.', fp_new:'Room {n}',
 su_dirs:['north','north-east','east','south-east','south','south-west','west','north-west'], su_dirv:'The front faces {d} ({n}°)', su_sidel:{front:'Front',right:'Right side',back:'Back',left:'Left side'}, su_cols:['Side','Faces','Sun hours','Afternoon sun (after 1 pm)'], su_hot:'Hot side: {s} faces {d} and gets about {h} hours of afternoon sun in {m}.', su_cool:'Good: no side gets much afternoon sun in {m}.', su_noc:'No compass on this device – set the direction with the slider.', su_cok:'Compass: {n}°. Turn until the front of the home is straight ahead.', su_tipv:{west:['Plant trees or put a carport on the west side','Use heat-reflecting film or outdoor blinds on west windows','Put bathrooms, stairs or storage on the west side, not bedrooms'],south:['A roof overhang of 60–90 cm shades the high south sun in the cool season','Light-coloured walls reflect heat'],east:['Morning sun is gentle – good for bedrooms and kitchens'],north:['North light is soft and steady all year – good for living rooms and work spaces'],all:['Insulate the roof – most heat comes through it','Let air flow through: windows on opposite sides']}, su_path:'Sun path', su_noon:'noon',
 ch_streak:'On-time streak', ch_best:'Best streak', ch_ahead:'Ahead of plan', ch_months:'{n} months', ch_types:{extra:'Pay {x} extra this month',log:'Log this month’s payment on time',bills:'Pay every bill before its due day',save:'Put {x} into savings',nospend:'One no-spend weekend',round:'Round your payment up to {x}'}, ch_done:'Done!', ch_auto:'Checked automatically', ch_mark:'Mark done', ch_del:'Remove', ch_none:'Pick a challenge below to start.', ch_raceok:'You are {n} months ahead of your original plan and {x} less interest. Keep going!', ch_raceeven:'You are on plan. One extra payment puts you ahead.', ch_racebad:'You are {n} months behind plan – log missed payments or add a small extra.', ch_you:'You', ch_plan:'Plan', ch_bd:{s3:'3 on time in a row',s6:'6 on time',s12:'A year on time',s24:'Two years on time',x1:'First extra payment',c5:'5 challenges done',c20:'20 challenges done',p10:'10% paid off',p25:'25% paid off',p50:'Halfway there',p75:'75% paid off'},
 cd_ymd:'{y} years · {m} months · {d} days', cd_on:'on {d}', cd_pct:'{p} of the loan paid', cd_done:'Debt-free! 🎉', cd_mst:{p25:'25% paid',p50:'Halfway',p75:'75% paid',p90:'90% paid',free:'Debt-free'}, cd_t:'Debt-free in', cd_mleft:'months to go', cd_by:'Home Loan Planner · Developed by Henry Poudel',
 jr_kinds:{view:'First viewing',offer:'Offer / booking',loan:'Loan approved',sign:'Contract signed',transfer:'Transfer day',keys:'Got the keys',move:'Moved in',bless:'House blessing',reno:'Renovation',life:'Life at home',other:'Other'}, jr_none:'No moments yet – add your first viewing, your keys or moving day.', jr_sugh:'Add from your plan:', jr_storyt:'Our home story', jr_made:'Story picture ready – share or save it.',
 cr_every:{1:'every day',2:'every 2 days',7:'every week',14:'every 2 weeks',30:'every month'}, cr_stdl:['Take out the rubbish','Wash the dishes','Sweep and mop','Laundry','Clean the bathroom','Water the plants','Clean the fridge','Wipe fans and windows'], cr_rot:'Rotate', cr_fixed:'Same person', cr_task:'Task', cr_how:'Who', cr_done:'done', cr_none:'No tasks yet.', cr_wk:'Week of {d}', cr_scol:['Person','Done','Assigned'], cr_rm:'Today: {t}', cr_al:'{n} task(s) for today', cr_p1:'Me',
 bs_scan:"📷 Scan a bill", bs_use:"Units used", bs_which:"Bill", cd_faster:"How to get there faster", cd_ms:"Milestones", cd_to:"Debt-free in", ch_badges:"Badges", ch_h:"This month’s challenges", ch_pick:"Add a challenge", ch_race:"Race against your plan", ch_s:"Small goals that pay your home off sooner", cr_add:"+ Add a task", cr_care:"Add home-care jobs", cr_h:"Household tasks", cr_s:"Share the jobs around the home – the roster rotates by itself", cr_score:"This month", cr_std:"Add common tasks", cr_who:"Who helps", fp_add:"Add furniture", fp_addroom:"+ New room", fp_delroom:"Delete room", fp_h:"Floor plan planner", fp_l:"Length (m)", fp_room:"Room", fp_s:"Draw a room to size and drag furniture in to see if it fits – before you buy or move", fp_tip:"Drag to move. Tap a piece, then ↻ to turn it or × to remove it. Red means it overlaps or sticks out.", fp_w:"Width (m)", jo_h:"Home journal", jo_s:"The story of your home in photos – from the first viewing to moving in and every change after", jr_add:"+ Add a moment", jr_date:"Date", jr_kind:"What happened", jr_moment:"Moment", jr_note:"Notes", jr_ph:"📷 Add photos", jr_story:"Make a story picture", jr_title:"Title", ra_best:"Cheapest banks for you now", ra_cost:"Cost of switching banks (THB)", ra_h:"Rate alerts", ra_hist:"Rate changes we noticed", ra_min:"Only when a switch saves at least (THB over 3 years)", ra_n:"Rates are checked each time the app opens (updated monthly from the banks’ published promotions). Ask your own bank for a retention rate before you switch.", ra_on:"Alert me", ra_s:"Get told when your bank changes its rate or another bank becomes clearly cheaper", su_compass:"🧭 Use the phone’s compass", su_ctip:"Stand at the front door facing out and hold the phone flat.", su_dir:"The front of the home faces", su_h:"Sun & compass", su_lat:"Latitude", su_month:"Month", su_s:"Which way the home faces, and which side gets the hot afternoon sun through the year", su_sides:"Direct sun on each side", su_tips:"Keep it cool"
});
(function(){ const x=window.I18N13||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
(function(){ const tabs=document.querySelector('nav.tabs'); [['ralert','t_ralert'],['floor','t_floor'],['sun','t_sun'],['chal','t_chal'],['countdown','t_countdown'],['journal','t_journal'],['chores','t_chores']].forEach(([h,k])=>{ const a=document.createElement('a'); a.href='#'+h; a.dataset.t=k; a.textContent=EN[k]; tabs.appendChild(a); if(typeof DEFAULT==='object') DEFAULT[k]=EN[k]; });
  const put=(g,sec,v,at)=>{ const s=NAV[g].find(x=>x[0]===sec); if(at==null) s[1].push(v); else s[1].splice(at,0,v); GROUPS[g].push(v); };
  put('compare','rates','ralert',1); put('buy','find','sun'); put('own','pay','chal'); put('own','pay','countdown'); put('own','home','floor'); put('own','home','chores'); put('own','back','journal',0);
  Object.assign(ICON,{ralert:'🔔',floor:'📐',sun:'🧭',chal:'🎯',countdown:'⏳',journal:'📖',chores:'🧹'}); SIMPLE_V.push('countdown','chores');
  Object.assign(SR_KW,{ralert:'rate alert notify bank cheaper switch refinance change',floor:'floor plan furniture fit room layout bed sofa measure',sun:'sun compass direction facing west afternoon heat orientation',chal:'challenge streak badge game motivation',countdown:'countdown debt free days left',journal:'journal diary photos story timeline memories',chores:'chores tasks household roster cleaning family'});
  Object.assign(SR_TH,{ralert:'แจ้งเตือนดอกเบี้ย',floor:'แปลนบ้าน จัดเฟอร์นิเจอร์',sun:'ทิศ แดด เข็มทิศ ทิศตะวันตก',chal:'ภารกิจ',countdown:'นับถอยหลัง หมดหนี้',journal:'บันทึกบ้าน',chores:'งานบ้าน แบ่งงาน'}); })();
const v12n=id=>{ const v=parseFloat(($(id)||{}).value); return isFinite(v)?v:0; };
function aheadM(tr){ if(!tr.logged) return 0; const S=window.__R.S; let k=0; while(k<S.count&&balAfter(S,k+1)>tr.bal+0.5) k++; return (k+1)-tr.last; }
const curK=()=>Math.max(0,Math.min(window.__R.S.count,monthIndex($('start').value||'2027-01')));

/* ---------- rate alerts ---------- */
let RCHG=store.get('rchg')||[];
const _useRates12=useRates; useRates=function(j,how){ try{ const old=store.get('rsnap'); if(old&&old.updated&&j.updated>old.updated){ const om={}; (old.banks||[]).forEach(b=>om[b.n]=b);
    j.banks.forEach(b=>{ const o=om[b.n]; if(!o) return; const a=(o.y||[]).reduce((s,x)=>s+x,0)/3, c=b.y.reduce((s,x)=>s+x,0)/3; if(Math.abs(a-c)>=0.0005) RCHG.unshift({d:j.updated,b:b.n,f:a,t:c}); if(o.mrr!=null&&b.mrr!=null&&Math.abs(o.mrr-b.mrr)>=0.0005) RCHG.unshift({d:j.updated,b:b.n+' MRR',f:o.mrr,t:b.mrr}); });
    RCHG=RCHG.slice(0,40); store.set('rchg',RCHG); }
  if(!old||j.updated>=old.updated) store.set('rsnap',{updated:j.updated,banks:j.banks.map(b=>({n:b.n,y:b.y,mrr:b.mrr}))}); }catch(e){} _useRates12(j,how); };
function raCalc(){ const R=window.__R, S=R.S, k=Math.max(1,curK()), bal=k>1?balAfter(S,k-1):S.L, mine=(S.rows[k-1]||S.rows[0]).rate, cost=$('ra-cost').value!==''?v12n('ra-cost'):Math.round(bal*.01+3500+2000);
  const list=BANKS.map((b,i)=>{ const avg=b.y.reduce((s,x)=>s+x,0)/3; let save=0; for(let y=0;y<3;y++) save+=(((S.rows[k-1+y*12]||{}).rate||mine)-b.y[y])*bal*(1-y*.04); return {i,b,avg,save}; }).sort((a,b)=>b.save-a.save);
  const best=list.find(x=>x.i!==BANK)||list[0]; return {mine,bal,cost,list,best,net:best.save-cost,started:curK()>=1}; }
function renderRalert(){ const c=raCalc(), bn=$('ra-banner'), min=v12n('ra-min'); $('ra-cost').placeholder=fm(c.cost);
  if(!c.started){ bn.className='banner'; bn.textContent=T('ra_notyet'); } else if(c.net>=min){ bn.className='banner good'; bn.textContent=T('ra_good').replace('{b}',c.best.b.n).replace('{x}',fmc(c.net)); } else { bn.className='banner'; bn.textContent=T('ra_none'); }
  tiles('ra-tiles',[{k:T('ra_yours'),v:pc(c.mine)},{k:T('ra_bestb'),v:c.best.b.n.replace(/\s*\(.*\)/,'')},{k:T('ra_save3'),v:fm(c.best.save)},{k:T('ra_after'),v:fm(c.net),good:c.net>=min}]);
  const cols=T('ra_cols'); $('ra-best').innerHTML=`<table class="num"><tr>${cols.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${c.list.slice(0,8).map(x=>`<tr${x.i===BANK?' class="best"':''}><td>${esc(x.b.n)}${x.i===BANK?' '+esc(T('ra_your')):''}</td><td>${x.b.y.map(r=>(r*100).toFixed(2)).join(' / ')}%</td><td>${fm(x.save)}</td></tr>`).join('')}</table>`;
  $('ra-hist').innerHTML=RCHG.length?RCHG.slice(0,15).map(r=>`<li class="${r.t<r.f?'good':'warn'}"><span class="e">${r.t<r.f?'⬇️':'⬆️'}</span><div><b>${esc(T('ra_chg').replace('{b}',r.b).replace('{f}',pc(r.f)).replace('{t}',pc(r.t)))}</b><span>${esc(fdateISO(r.d))}</span></div></li>`).join(''):`<li class="info"><span class="e">ℹ️</span><div>${esc(T('ra_nochg'))}</div></li>`; }

/* ---------- bill scanner ---------- */
let BUSE=store.get('busage')||{};
async function billScan(file){ const sample=(window.claude&&window.claude.use)?await window.claude.use('sample').catch(()=>null):null, m=$('bl-smsg'); if(!sample){ m.textContent=T('ct_noai'); return; }
  m.textContent=T('bs_reading'); const img=await shrinkImage(file);
  try{ const r=await sample(`This is a photo of ONE Thai household bill (MEA/PEA electricity, MWA/PWA water, internet, mobile phone, condo common fee, insurance…), maybe in Thai with Buddhist-era dates (2569 = 2026). Reply with ONLY JSON: {"type":"elec"|"water"|"net"|"phone"|"common"|"gas"|"tv"|"ins"|"other","provider":short name or null,"amount":total to pay in baht (number),"due":"YYYY-MM-DD" Gregorian due date or null,"month":"YYYY-MM" the billing month (Gregorian) or null,"units":units used (kWh for electricity, cubic metres for water) or null}. No names, addresses or account numbers.`,{images:[img],cache:false});
    const mm=(r.text||'').match(/\{[\s\S]*\}/); if(!mm) throw 0; const o=JSON.parse(mm[0]), n=x=>{ const v=parseFloat(x); return isFinite(v)&&v>=0?v:null; };
    const TY=T('bl_types'), type=TY[o.type]?o.type:'other', amt=n(o.amount); if(amt==null) throw 0;
    const ym=/^\d{4}-\d{2}$/.test(o.month||'')?o.month:(/^\d{4}-\d{2}-\d{2}$/.test(o.due||'')?o.due.slice(0,7):blMonth());
    let b=BILLS.find(x=>x.type===type), isNew=false; if(!b){ b={id:Date.now().toString(36),type,n:String(o.provider||TY[type].split(' (')[0]).slice(0,40),amt:Math.round(amt),day:/^\d{4}-\d{2}-\d{2}$/.test(o.due||'')?+o.due.slice(8,10):'',every:1}; BILLS.push(b); isNew=true; }
    BPAY[ym]=BPAY[ym]||{}; BPAY[ym][b.id]=Object.assign(BPAY[ym][b.id]||{},{a:String(Math.round(amt*100)/100)});
    const u=n(o.units); if(u!=null){ BUSE[b.id]=BUSE[b.id]||{}; BUSE[b.id][ym]=u; store.set('busage',BUSE); }
    blSave(); $('bl-month').value=ym; m.textContent=(isNew?T('bs_new').replace('{n}',b.n)+' ':'')+T('bs_added').replace('{n}',b.n).replace('{x}',fmc(amt)).replace('{m}',ymLabel(ym)); renderBills();
  }catch(e){ m.textContent=e&&e.code==='rate_limited'?T('ai_busy'):T('bs_fail'); } }
function renderBillUse(){ const p=$('bl-use-p'), ids=Object.keys(BUSE).filter(id=>BILLS.some(b=>b.id===id)&&Object.keys(BUSE[id]).length); if(!ids.length){ p.hidden=true; return; } p.hidden=false;
  const sel=$('bl-use-b'), keep=sel.value; sel.innerHTML=ids.map(id=>{ const b=BILLS.find(x=>x.id===id); return `<option value="${id}">${esc(b.n||T('bl_types')[b.type])}</option>`; }).join(''); if(ids.includes(keep)) sel.value=keep;
  const b=BILLS.find(x=>x.id===sel.value), u=BUSE[sel.value], ks=Object.keys(u).sort().slice(-12), unit=T('bs_units')[b.type]||'';
  barChart('ch-busage',ks.map(k=>({l:new Date(k+'-01T12:00:00').toLocaleDateString(LOC[LANG]||'en-GB',{month:'short'}),v:u[k],c:'var(--accent)'})),{label:T('bs_use')+(unit?' ('+unit+')':'')});
  const last=u[ks[ks.length-1]], prev=ks.slice(0,-1).map(k=>u[k]), avg=prev.length?prev.reduce((s,x)=>s+x,0)/prev.length:0;
  $('bl-use-n').textContent=avg?(last>=avg?T('bs_up'):T('bs_down')).replace('{p}',pc(Math.abs(last/avg-1),0)):''; }

/* ---------- floor plan ---------- */
const FPI={bedq:[1.5,2.0],bedk:[1.8,2.0],beds:[1.05,2.0],ward:[1.2,.6],desk:[1.2,.6],sofa3:[2.0,.9],sofa2:[1.5,.85],tv:[1.6,.4],table4:[1.2,.8],table6:[1.8,.9],fridge:[.7,.7],wash:[.6,.6],shoe:[.9,.35],shelf:[.8,.3],crib:[.7,1.3],altar:[.9,.5]};
let FP=store.get('floor')||{rooms:[{id:'r1',n:'',w:3.5,l:4,items:[]}],cur:'r1'}, FPSEL=null, FPDRAG=null;
const fpRoom=()=>FP.rooms.find(r=>r.id===FP.cur)||FP.rooms[0];
function fpSave(){ store.set('floor',FP); }
function fpBad(r){ const bad=new Set(); r.items.forEach((a,i)=>{ const [aw,al]=a.rot?[FPI[a.k][1],FPI[a.k][0]]:FPI[a.k]; if(a.x<-0.001||a.y<-0.001||a.x+aw>r.w+0.001||a.y+al>r.l+0.001) bad.add(i);
  r.items.forEach((b,j)=>{ if(j<=i) return; const [bw,bl]=b.rot?[FPI[b.k][1],FPI[b.k][0]]:FPI[b.k]; if(a.x<b.x+bw-0.01&&b.x<a.x+aw-0.01&&a.y<b.y+bl-0.01&&b.y<a.y+al-0.01){ bad.add(i); bad.add(j); } }); }); return bad; }
function renderFloor(){ const sel=$('fp-room'), r=fpRoom(); sel.innerHTML=FP.rooms.map((x,i)=>`<option value="${x.id}" ${x.id===r.id?'selected':''}>${esc(x.n||T('fp_new').replace('{n}',i+1))}</option>`).join('');
  if(document.activeElement!==$('fp-w')) $('fp-w').value=r.w; if(document.activeElement!==$('fp-l')) $('fp-l').value=r.l;
  $('fp-cat').innerHTML=Object.entries(T('fp_items')).map(([k,l])=>`<button type="button" data-fpadd="${k}">${esc(l)} <small>${FPI[k][0]}×${FPI[k][1]}</small></button>`).join('');
  $('fp-title').textContent=(r.n||T('fp_new').replace('{n}',FP.rooms.indexOf(r)+1))+' · '+r.w+' × '+r.l+' m'; fpDraw(); }
function fpDraw(){ const r=fpRoom(), W=640, pad=24, sc=(W-2*pad)/Math.max(r.w,r.l*0.75), H=Math.round(r.l*sc+2*pad), bad=fpBad(r), L=T('fp_items');
  let g=`<svg id="fp-s" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T('fp_h'))}"><rect x="${pad}" y="${pad}" width="${r.w*sc}" height="${r.l*sc}" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"/>`;
  for(let x=0.5;x<r.w;x+=.5) g+=`<line x1="${pad+x*sc}" y1="${pad}" x2="${pad+x*sc}" y2="${pad+r.l*sc}" stroke="var(--line)" stroke-width="${x%1?0.5:1}"/>`; for(let y=0.5;y<r.l;y+=.5) g+=`<line x1="${pad}" y1="${pad+y*sc}" x2="${pad+r.w*sc}" y2="${pad+y*sc}" stroke="var(--line)" stroke-width="${y%1?0.5:1}"/>`;
  g+=`<text x="${pad+r.w*sc/2}" y="${pad-6}" text-anchor="middle" font-size="13" fill="var(--muted)">${r.w} m</text><text x="${pad-6}" y="${pad+r.l*sc/2}" text-anchor="middle" font-size="13" fill="var(--muted)" transform="rotate(-90 ${pad-6} ${pad+r.l*sc/2})">${r.l} m</text>`;
  r.items.forEach((it,i)=>{ const [w,l]=it.rot?[FPI[it.k][1],FPI[it.k][0]]:FPI[it.k], x=pad+it.x*sc, y=pad+it.y*sc, b=bad.has(i), s=i===FPSEL;
    g+=`<g class="fpi" data-fpi="${i}" tabindex="0" role="button" aria-label="${esc(L[it.k])}"><rect x="${x}" y="${y}" width="${w*sc}" height="${l*sc}" rx="4" fill="${b?'rgba(220,38,38,.25)':'color-mix(in srgb,var(--accent) 22%,transparent)'}" stroke="${b?'#dc2626':s?'var(--ink)':'var(--accent)'}" stroke-width="${s?3:1.5}"/><text x="${x+w*sc/2}" y="${y+l*sc/2+4}" text-anchor="middle" font-size="${Math.max(9,Math.min(13,w*sc/7))}" fill="var(--ink)" pointer-events="none">${esc(L[it.k])}</text></g>`; });
  g+='</svg>'; $('fp-svg').innerHTML=g; $('fp-rot').disabled=$('fp-del').disabled=FPSEL==null;
  const used=r.items.reduce((s,it)=>s+FPI[it.k][0]*FPI[it.k][1],0), area=r.w*r.l;
  tiles('fp-tiles',[{k:T('fp_area'),v:area.toFixed(1)+' m²'},{k:T('fp_used'),v:pc(used/area,0)},{k:T('fp_free'),v:Math.max(0,area-used).toFixed(1)+' m²'},{k:bad.size?T('fp_bad').replace('{n}',bad.size):T('fp_ok'),v:bad.size?'✗':'✓',good:!bad.size}]);
  const svg=$('fp-s'); svg.addEventListener('pointerdown',e=>{ const gi=e.target.closest('[data-fpi]'); if(!gi){ FPSEL=null; fpDraw(); return; } const i=+gi.dataset.fpi, it=r.items[i], pt=fpPt(svg,e);
    FPSEL=i; FPDRAG={i,dx:(pt.x-pad)/sc-it.x,dy:(pt.y-pad)/sc-it.y,sc,pad}; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove',e=>{ if(!FPDRAG) return; const it=r.items[FPDRAG.i], pt=fpPt(svg,e); it.x=Math.round(((pt.x-FPDRAG.pad)/FPDRAG.sc-FPDRAG.dx)*20)/20; it.y=Math.round(((pt.y-FPDRAG.pad)/FPDRAG.sc-FPDRAG.dy)*20)/20; fpMove(); });
  svg.addEventListener('pointerup',()=>{ if(FPDRAG){ FPDRAG=null; fpSave(); fpDraw(); } }); }
let FPRAF=0; function fpMove(){ if(FPRAF) return; FPRAF=requestAnimationFrame(()=>{ FPRAF=0; fpDrawLite(); }); }
function fpSpot(r,k){ const [w,l]=FPI[k]; for(const rot of [0,1]){ const [ww,ll]=rot?[l,w]:[w,l]; for(let y=0;y+ll<=r.l+1e-6;y+=.1) for(let x=0;x+ww<=r.w+1e-6;x+=.1){ const it={k,x:Math.round(x*20)/20,y:Math.round(y*20)/20,rot}; const test={...r,items:r.items.concat([it])}; if(!fpBad(test).has(test.items.length-1)) return it; } } return {k,x:Math.max(0,Math.round((r.w-w)/2*20)/20),y:Math.max(0,Math.round((r.l-l)/2*20)/20),rot:0}; }
function fpDrawLite(){ const r=fpRoom(), bad=fpBad(r), svg=$('fp-s'); if(!svg||!FPDRAG) return; const it=r.items[FPDRAG.i], g=svg.querySelector(`[data-fpi="${FPDRAG.i}"] rect`), tx=svg.querySelector(`[data-fpi="${FPDRAG.i}"] text`); if(!g) return; const [w,l]=it.rot?[FPI[it.k][1],FPI[it.k][0]]:FPI[it.k]; g.setAttribute('x',FPDRAG.pad+it.x*FPDRAG.sc); g.setAttribute('y',FPDRAG.pad+it.y*FPDRAG.sc); tx.setAttribute('x',FPDRAG.pad+(it.x+w/2)*FPDRAG.sc); tx.setAttribute('y',FPDRAG.pad+(it.y+l/2)*FPDRAG.sc+4); const b=bad.has(FPDRAG.i); g.setAttribute('stroke',b?'#dc2626':'var(--ink)'); g.setAttribute('fill',b?'rgba(220,38,38,.25)':'color-mix(in srgb,var(--accent) 22%,transparent)'); }
function fpPt(svg,e){ const p=svg.createSVGPoint(); p.x=e.clientX; p.y=e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }

/* ---------- sun & compass ---------- */
const dirName=a=>T('su_dirs')[Math.round(((a%360)+360)%360/45)%8];
function sunCalc(face,lat,month){ const sides={front:face,right:(face+90)%360,back:(face+180)%360,left:(face+270)%360}, out={}; Object.keys(sides).forEach(k=>out[k]={dir:sides[k],h:0,pm:0});
  const d=new Date(new Date().getFullYear(),month,21), path=[];
  for(let m=5*60;m<=19*60;m+=10){ d.setHours(Math.floor(m/60),m%60,0,0); const s=sunPos(lat,100.5,d,7); if(s.el<=0) continue; if(m%60===0) path.push({h:m/60,az:s.az,el:s.el});
    Object.keys(sides).forEach(k=>{ let diff=Math.abs(((s.az-sides[k])+540)%360-180); if(diff<80&&s.el<75){ out[k].h+=10/60; if(m>=13*60) out[k].pm+=10/60; } }); }
  return {sides:out,path}; }
function renderSun(){ const face=v12n('su-dir'), lat=v12n('su-lat')||13.75, ms=$('su-month'); if(!ms.options.length){ ms.innerHTML=[...Array(12)].map((_,i)=>`<option value="${i}">${new Date(2026,i,1).toLocaleDateString(LOC[LANG]||'en-GB',{month:'long'})}</option>`).join(''); ms.value=String(store.get('v12_su-month')!=null?store.get('v12_su-month'):3); }
  const month=+ms.value, c=sunCalc(face,lat,month), S=T('su_sidel'), mname=ms.options[month].text;
  $('su-dir-l').textContent=T('su_dirv').replace('{d}',dirName(face)).replace('{n}',Math.round(face));
  const hot=Object.entries(c.sides).sort((a,b)=>b[1].pm-a[1].pm)[0], bn=$('su-banner');
  if(hot[1].pm>=2.5){ bn.className='banner warn'; bn.textContent=T('su_hot').replace('{s}',S[hot[0]]).replace('{d}',dirName(hot[1].dir)).replace('{h}',hot[1].pm.toFixed(1)).replace('{m}',mname); } else { bn.className='banner good'; bn.textContent=T('su_cool').replace('{m}',mname); }
  const cols=T('su_cols'); $('su-table').innerHTML=`<table class="num"><tr>${cols.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${Object.entries(c.sides).map(([k,v])=>`<tr class="${v.pm>=2.5?'warnrow':''}"><td>${esc(S[k])}</td><td>${esc(dirName(v.dir))}</td><td>${v.h.toFixed(1)} h</td><td>${v.pm.toFixed(1)} h</td></tr>`).join('')}</table>`;
  const tips=T('su_tipv'), wside=Object.values(c.sides).some(v=>v.pm>=2.5); let tl=[]; if(wside) tl=tl.concat(tips.west); const fd=Math.round(face/45)%8; if(fd===4) tl=tl.concat(tips.south); if(fd===2) tl=tl.concat(tips.east); if(fd===0) tl=tl.concat(tips.north); tl=tl.concat(tips.all);
  $('su-tips').innerHTML=tl.map(t=>`<li>${esc(t)}</li>`).join('');
  const W=360, C=W/2, R=150, P=(az,el)=>{ const rr=R*(1-el/90), a=(az-90)*Math.PI/180; return [C+rr*Math.cos(a),C+rr*Math.sin(a)]; }, L=T('su_dirs');
  let g=`<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${esc(T('su_path'))}"><circle cx="${C}" cy="${C}" r="${R}" fill="var(--accent-soft)" stroke="var(--line)"/><circle cx="${C}" cy="${C}" r="${R/2}" fill="none" stroke="var(--line)" stroke-dasharray="3 4"/>`;
  [['N',0],['E',90],['S',180],['W',270]].forEach(([t,a])=>{ const [x,y]=P(a,-8); g+=`<text x="${x}" y="${y+5}" text-anchor="middle" font-weight="700" font-size="15" fill="${t==='W'?'#c2410c':'var(--ink)'}">${t}</text>`; });
  const pts=c.path.map(p=>P(p.az,p.el)); if(pts.length) g+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#f59e0b" stroke-width="3"/>`;
  c.path.forEach(p=>{ const [x,y]=P(p.az,p.el); g+=`<circle cx="${x}" cy="${y}" r="${p.h>=13?6:4.5}" fill="${p.h>=13?'#ea580c':'#fbbf24'}"/>${p.h%3===0?`<text x="${x}" y="${y-9}" text-anchor="middle" font-size="11" fill="var(--ink)">${p.h===12?esc(T('su_noon')):p.h+':00'}</text>`:''}`; });
  const hw=46, hl=62; g+=`<g transform="rotate(${face} ${C} ${C})"><rect x="${C-hw/2}" y="${C-hl/2}" width="${hw}" height="${hl}" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><path d="M${C-hw/2} ${C-hl/2} L${C} ${C-hl/2-22} L${C+hw/2} ${C-hl/2} Z" fill="var(--accent)"/><text x="${C}" y="${C+5}" text-anchor="middle" font-size="18">🏠</text></g></svg>`;
  $('su-svg').innerHTML=g; }
let SUCOMP=null;
function suCompass(){ const m=$('su-cmsg'); const go=()=>{ if(SUCOMP) return; SUCOMP=e=>{ let h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.absolute&&e.alpha!=null?360-e.alpha:null); if(h==null) return; h=Math.round(h)%360; $('su-dir').value=h; store.set('v12_su-dir',h); m.textContent=T('su_cok').replace('{n}',h); renderSun(); };
    window.addEventListener('deviceorientationabsolute',SUCOMP); window.addEventListener('deviceorientation',SUCOMP); setTimeout(()=>{ if(!$('su-cmsg').textContent.includes('°')) m.textContent=T('su_noc'); },3000); };
  try{ if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function') DeviceOrientationEvent.requestPermission().then(s=>s==='granted'?go():m.textContent=T('su_noc')).catch(()=>{ m.textContent=T('su_noc'); }); else if(window.DeviceOrientationEvent) go(); else m.textContent=T('su_noc'); }catch(e){ m.textContent=T('su_noc'); } }

/* ---------- challenges & streaks ---------- */
let CHAL=store.get('chal')||[];
function streaks(){ const S=window.__R.S, k=curK(); let cur=0,best=0,run=0; for(let i=1;i<=k;i++){ const ok=ACT[i]!=null&&+ACT[i]>=(S.rows[i-1]||{paid:0}).paid*0.99; run=ok?run+1:0; best=Math.max(best,run); } for(let i=k;i>=1;i--){ if(ACT[i]!=null&&+ACT[i]>=(S.rows[i-1]||{paid:0}).paid*0.99) cur++; else break; } return {cur,best}; }
function chalCheck(c){ const S=window.__R.S, k=kOfYM(c.m); if(c.done) return true;
  if(c.t==='extra'&&k>=1&&ACT[k]!=null) return +ACT[k]-(S.rows[k-1]||{paid:0}).paid>=c.x;
  if(c.t==='log'&&k>=1) return ACT[k]!=null;
  if(c.t==='round'&&k>=1&&ACT[k]!=null) return +ACT[k]>=c.x;
  if(c.t==='bills'){ const b=billsMonth(c.m); return b.due.length>0&&b.unpaid===0; } return false; }
const CH_AUTO=['extra','log','round','bills'];
function renderChal(){ const st=streaks(), R=window.__R, tr=trackerReplay(R.P,ACT), ym=ymNow(), round=Math.ceil(R.S.first/1000)*1000;
  const ahead=Math.round(aheadM(tr)); tiles('ch-tiles',[{k:T('ch_streak'),v:String(st.cur)},{k:T('ch_best'),v:String(st.best)},{k:T('ch_ahead'),v:T('ch_months').replace('{n}',ahead),good:ahead>0}]);
  const mine=CHAL.filter(c=>c.m===ym), TY=T('ch_types'), lab=c=>TY[c.t].replace('{x}',fm(c.x||0));
  $('ch-list').innerHTML=mine.length?mine.map(c=>{ const ok=chalCheck(c); if(ok&&!c.ok){ c.ok=1; store.set('chal',CHAL); } return `<div class="chc ${ok?'done':''}"><span class="e">${ok?'🏅':'🎯'}</span><span><b>${esc(lab(c))}</b><small>${ok?esc(T('ch_done')):CH_AUTO.includes(c.t)?esc(T('ch_auto')):''}</small></span>${!ok&&!CH_AUTO.includes(c.t)?`<button class="btn" data-chdone="${c.id}">${esc(T('ch_mark'))}</button>`:''}<button class="x" data-chdel="${c.id}" aria-label="${esc(T('ch_del'))}">×</button></div>`; }).join(''):`<p class="hint">${esc(T('ch_none'))}</p>`;
  const opts={extra:1000,log:0,bills:0,save:2000,nospend:0,round};
  $('ch-add').innerHTML=Object.keys(TY).filter(t=>!mine.some(c=>c.t===t)).map(t=>`<button type="button" data-chadd="${t}">+ ${esc(TY[t].replace('{x}',fm(opts[t])))}</button>`).join('');
  const B0=R.B0||schedule(R.P,{noExtra:true}), d=aheadM(tr), rb=$('ch-race');
  const mk=(lab,val,max,cl)=>`<div class="lad ${cl}"><span class="l">${esc(lab)}</span><span class="b"><i style="width:${Math.min(100,val/max*100).toFixed(1)}%"></i></span><b>${pc(val/max,0)}</b></div>`;
  const pYou=tr.logged?1-tr.bal/R.S.L:0, pPlan=curK()>=1?1-balAfter(B0,Math.min(B0.count,curK()))/B0.L:0;
  rb.innerHTML=`<div class="ladder">${mk(T('ch_you'),pYou,1,'good')}${mk(T('ch_plan'),pPlan,1,'muted')}</div><p>${esc(d>0.5?T('ch_raceok').replace('{n}',Math.round(d)).replace('{x}',fmc(Math.max(0,B0.tint-R.S.tint))):d<-0.5?T('ch_racebad').replace('{n}',Math.round(-d)):T('ch_raceeven'))}</p>`;
  const done=CHAL.filter(c=>c.ok||chalCheck(c)).length, ex=Object.keys(ACT).some(k=>+ACT[k]>(R.S.rows[k-1]||{paid:Infinity}).paid*1.01), BD=T('ch_bd');
  const has={s3:st.best>=3,s6:st.best>=6,s12:st.best>=12,s24:st.best>=24,x1:ex,c5:done>=5,c20:done>=20,p10:pYou>=.1,p25:pYou>=.25,p50:pYou>=.5,p75:pYou>=.75}, ic={s3:'🔥',s6:'🔥',s12:'🏆',s24:'👑',x1:'💪',c5:'🎯',c20:'🎖️',p10:'🌱',p25:'🌿',p50:'🌳',p75:'🏡'};
  $('ch-badges').innerHTML=Object.keys(has).map(k=>`<div class="bdg ${has[k]?'on':''}"><span>${ic[k]}</span><small>${esc(BD[k])}</small></div>`).join(''); }

/* ---------- debt-free countdown ---------- */
function cdData(){ const R=window.__R, S=R.S, start=$('start').value||'2027-01', day=Math.min(28,Math.max(1,Math.round(num('payday'))||1)), end=addMonthsISO(start,S.count-1,day), t=todayISO();
  let a=new Date(t+'T12:00:00'), b=new Date(end+'T12:00:00'), y=0,m=0; if(b<=a) return {end,done:true,y:0,m:0,d:0,pct:1,S};
  while(new Date(a.getFullYear()+1,a.getMonth(),a.getDate())<=b){ a=new Date(a.getFullYear()+1,a.getMonth(),a.getDate()); y++; } while(new Date(a.getFullYear(),a.getMonth()+1,a.getDate())<=b){ a=new Date(a.getFullYear(),a.getMonth()+1,a.getDate()); m++; }
  const d=Math.round((b-a)/864e5), tr=trackerReplay(R.P,ACT), k=curK(), pct=tr.logged?1-tr.bal/S.L:(k>=1?1-balAfter(S,k)/S.L:0); return {end,done:false,y,m,d,pct,S,start,day}; }
function renderCountdown(){ const c=cdData(); $('cd-num').textContent=c.done?T('cd_done'):T('cd_ymd').replace('{y}',c.y).replace('{m}',c.m).replace('{d}',c.d); $('cd-date').textContent=c.done?'':T('cd_on').replace('{d}',fdateISO(c.end));
  $('cd-bar').style.width=(c.pct*100).toFixed(1)+'%'; $('cd-pct').textContent=T('cd_pct').replace('{p}',pc(c.pct,0));
  const MS=T('cd_mst'), S=c.S, at=f=>{ for(let k=1;k<=S.count;k++) if(1-balAfter(S,k)/S.L>=f) return addMonthsISO(c.start||$('start').value,k-1,c.day||1); return c.end; };
  $('cd-ms').innerHTML=[['p25',.25],['p50',.5],['p75',.75],['p90',.9]].map(([k,f])=>{ const d=at(f), past=c.pct>=f; return `<li class="${past?'past':''}"><span>${past?'✅':'⏳'}</span><b>${esc(MS[k])}</b><small>${esc(fdateISO(d))}</small></li>`; }).join('')+`<li><span>🏁</span><b>${esc(MS.free)}</b><small>${esc(fdateISO(c.end))}</small></li>`; }
function cdDraw(){ const c=cdData(), cv=$('cd-cv'), g=cv.getContext('2d'), W=1080, H=1350; const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#0b1220'); gr.addColorStop(1,'#1d4ed8'); g.fillStyle=gr; g.fillRect(0,0,W,H);
  const F=(w,s)=>`${w} ${s}px system-ui,-apple-system,"Noto Sans Thai","Noto Sans Myanmar","Noto Sans Devanagari",sans-serif`; g.textAlign='center'; g.fillStyle='#93c5fd'; g.font=F(600,40); g.fillText(T('cd_t'),W/2,260);
  g.fillStyle='#fff'; g.font=F(800,c.done?110:220); g.fillText(c.done?'🎉':String(c.y*12+c.m),W/2,c.done?560:540); if(!c.done){ g.font=F(600,40); g.fillStyle='#bfdbfe'; g.fillText(T('cd_mleft'),W/2,600); g.fillStyle='#fff'; } if(!c.done){ g.font=F(700,52); g.fillText(T('cd_ymd').replace('{y}',c.y).replace('{m}',c.m).replace('{d}',c.d),W/2,660); }
  g.fillStyle='#fde68a'; g.font=F(600,44); g.fillText(c.done?T('cd_done'):T('cd_on').replace('{d}',fdateISO(c.end)),W/2,760);
  g.fillStyle='rgba(255,255,255,.2)'; roundRect(g,140,860,800,44,22); g.fill(); g.fillStyle='#86efac'; roundRect(g,140,860,Math.max(44,800*c.pct),44,22); g.fill();
  g.fillStyle='#fff'; g.font=F(600,40); g.fillText(T('cd_pct').replace('{p}',pc(c.pct,0)),W/2,980); g.fillStyle='rgba(255,255,255,.75)'; g.font=F(500,28); g.fillText(T('cd_by'),W/2,1270);
  return new Promise(r=>cv.toBlob(r,'image/png')); }
async function shareBlob(blob,name,title,msgEl){ try{ const f=new File([blob],name,{type:'image/png'}); if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],title}); if(msgEl) msgEl.textContent=T('yr_shared'); return; } }catch(e){ if(e&&e.name==='AbortError') return; } try{ await saveFile(blob,name); if(msgEl) msgEl.textContent=T('yr_saved_msg'); }catch(e){} }

/* ---------- home journal ---------- */
let JR=store.get('journal')||[], JRE=null, JRURL={}, JRSTORY=false;
async function jrPhotos(id){ if(JRURL[id]!==undefined||!VDB) return JRURL[id]||[]; JRURL[id]=[]; const rows=await new Promise(res=>{ const q=vtx('readonly').index('loan').getAll('jr:'+id); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>res([]); }); JRURL[id]=rows.map(r=>({id:r.id,u:URL.createObjectURL(r.blob),b:r.blob})); return JRURL[id]; }
const JRI={view:'👀',offer:'✍️',loan:'🏦',sign:'📝',transfer:'🏛️',keys:'🔑',move:'📦',bless:'🙏',reno:'🛠️',life:'🏡',other:'⭐'};
function jrSuggest(){ const out=[], has=k=>JR.some(j=>j.k===k), td=$('tdate').value; if(td&&td!==$('tdate').defaultValue&&!has('transfer')) out.push(['transfer',td]); const mv=store.get('movedate'), bl=store.get('blessdate'); if(mv&&!has('move')) out.push(['move',mv]); if(bl&&!has('bless')) out.push(['bless',bl]); return out; }
function renderJournal(){ $('jr-cv').closest('.panel').hidden=!JRSTORY; const K=T('jr_kinds'), L=[...JR].sort((a,b)=>a.d<b.d?1:-1), sg=jrSuggest();
  $('jr-sug').innerHTML=sg.length?`<p class="hint">${esc(T('jr_sugh'))} ${sg.map(([k,d])=>`<button class="linkbtn" data-jrsug="${k}|${d}">${JRI[k]} ${esc(K[k])} (${esc(fdateISO(d))})</button>`).join(' · ')}</p>`:'';
  $('jr-list').innerHTML=L.length?L.map(j=>`<button class="jre" data-jr="${j.id}"><span class="dot">${JRI[j.k]||'⭐'}</span><span class="jb"><small>${esc(fdateISO(j.d))} · ${esc(K[j.k]||'')}</small><b>${esc(j.t||K[j.k]||'')}</b>${j.n?`<span class="jn">${esc(j.n.slice(0,140))}</span>`:''}<span class="jp" id="jrp-${j.id}"></span></span></button>`).join(''):`<p class="hint">${esc(T('jr_none'))}</p>`;
  L.forEach(async j=>{ const p=await jrPhotos(j.id), el=$('jrp-'+j.id); if(el&&p.length) el.innerHTML=p.slice(0,4).map(x=>`<img src="${x.u}" alt="">`).join(''); }); }
async function jrOpen(id,pre){ JRE=id?JR.find(j=>j.id===id):Object.assign({id:Date.now().toString(36),d:todayISO(),k:'life',t:'',n:''},pre||{});
  $('jr-k').innerHTML=Object.entries(T('jr_kinds')).map(([k,l])=>`<option value="${k}">${JRI[k]} ${esc(l)}</option>`).join(''); $('jr-d').value=JRE.d; $('jr-k').value=JRE.k; $('jr-t').value=JRE.t; $('jr-n').value=JRE.n; $('jr-del').hidden=!id; await jrPh(); $('jrdlg').showModal(); }
async function jrPh(){ delete JRURL[JRE.id]; const p=await jrPhotos(JRE.id); $('jr-photos').innerHTML=p.map(x=>`<span class="tw"><img src="${x.u}" alt=""><button class="x" data-jrph="${x.id}" aria-label="Delete">×</button></span>`).join(''); }
function jrSave(){ JRE.d=$('jr-d').value||todayISO(); JRE.k=$('jr-k').value; JRE.t=$('jr-t').value.trim(); JRE.n=$('jr-n').value.trim(); if(!JR.includes(JRE)) JR.push(JRE); store.set('journal',JR); $('jrdlg').close(); renderJournal(); }
async function jrStory(){ const cv=$('jr-cv'), g=cv.getContext('2d'), W=1080, H=1920, L=[...JR].sort((a,b)=>a.d<b.d?-1:1).slice(-6), K=T('jr_kinds');
  const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#fff7ed'); gr.addColorStop(1,'#fde68a'); g.fillStyle=gr; g.fillRect(0,0,W,H);
  const F=(w,s)=>`${w} ${s}px system-ui,-apple-system,"Noto Sans Thai","Noto Sans Myanmar","Noto Sans Devanagari",sans-serif`; g.fillStyle='#7c2d12'; g.textAlign='center'; g.font=F(800,72); g.fillText(T('jr_storyt'),W/2,150);
  const rowH=(H-300)/Math.max(1,L.length); g.strokeStyle='#ea580c'; g.lineWidth=6; g.beginPath(); g.moveTo(140,230); g.lineTo(140,230+rowH*L.length-40); g.stroke();
  for(let i=0;i<L.length;i++){ const j=L[i], y=230+i*rowH; g.fillStyle='#ea580c'; g.beginPath(); g.arc(140,y+30,22,0,7); g.fill(); g.textAlign='left'; g.fillStyle='#9a3412'; g.font=F(600,30); g.fillText(fdateISO(j.d)+' · '+(K[j.k]||''),190,y+20); g.fillStyle='#1f2937'; g.font=F(800,42); g.fillText((j.t||K[j.k]||'').slice(0,28),190,y+72);
    const p=(await jrPhotos(j.id))[0]; if(p){ try{ const bmp=await createImageBitmap(p.b), ph=Math.min(rowH-110,330), pw=Math.min(840,ph*bmp.width/bmp.height); g.save(); roundRect(g,190,y+96,pw,ph,20); g.clip(); g.drawImage(bmp,190,y+96,pw,ph); g.restore(); }catch(e){} } }
  g.textAlign='center'; g.fillStyle='#9a3412'; g.font=F(500,28); g.fillText(T('cd_by'),W/2,H-60);
  const blob=await new Promise(r=>cv.toBlob(r,'image/png')); JRSTORY=true; $('jr-cv').closest('.panel').hidden=false; $('jr-msg').textContent=T('jr_made'); return blob; }

/* ---------- household tasks ---------- */
let CHO=store.get('chores')||[], CHP=store.get('chpeople')||[], CHD=store.get('chdone')||{}, CRW=0;
const chPeople=()=>CHP.length?CHP:[{n:T('cr_p1')}];
const dayNum=iso=>Math.floor(new Date(iso+'T12:00:00')/864e5);
function choreDue(t,iso){ const ev=+t.ev||1, s=dayNum(t.s||todayISO()); const d=dayNum(iso)-s; return d>=0&&d%ev===0; }
function choreWho(t,iso){ const P=chPeople(); if(t.who==='fixed') return Math.min(P.length-1,+t.p||0); const ev=+t.ev||1, n=Math.floor((dayNum(iso)-dayNum(t.s||todayISO()))/ev); return ((n+(+t.p||0))%P.length+P.length)%P.length; }
function renderChores(){ const P=chPeople(), E=T('cr_every');
  const ae=document.activeElement; if(!(ae&&ae.tagName==='INPUT'&&($('cr-tasks').contains(ae)||$('cr-people').contains(ae)))){
  $('cr-tasks').innerHTML=CHO.length?CHO.map(t=>`<div class="billc"><div class="row3"><div class="field"><label for="crn-${t.id}">${esc(T('cr_task'))}</label><input id="crn-${t.id}" data-cr="n" data-id="${t.id}" value="${esc(t.n)}" maxlength="40"></div>
    <div class="field"><label for="cre-${t.id}">${esc(T('bl_every'))}</label><select id="cre-${t.id}" data-cr="ev" data-id="${t.id}">${Object.entries(E).map(([k,l])=>`<option value="${k}" ${String(t.ev)===k?'selected':''}>${esc(l)}</option>`).join('')}</select></div>
    <div class="field"><label for="crw-${t.id}">${esc(T('cr_how'))}</label><div class="pair"><select id="crw-${t.id}" data-cr="who" data-id="${t.id}"><option value="rot" ${t.who!=='fixed'?'selected':''}>${esc(T('cr_rot'))}</option><option value="fixed" ${t.who==='fixed'?'selected':''}>${esc(T('cr_fixed'))}</option></select><select data-cr="p" data-id="${t.id}" aria-label="${esc(T('cr_how'))}">${P.map((p,i)=>`<option value="${i}" ${String(t.p||0)===String(i)?'selected':''}>${esc(p.n)}</option>`).join('')}</select><button class="x" data-crdel="${t.id}" aria-label="${esc(T('bl_del'))}">×</button></div></div></div></div>`).join(''):`<p class="hint">${esc(T('cr_none'))}</p>`;
  $('cr-people').innerHTML=P.map((p,i)=>`<div class="pair pp"><input data-crp="${i}" value="${esc(p.n)}" maxlength="30" aria-label="${esc(T('bl_pname'))}">${i?`<button class="x" data-crpdel="${i}" aria-label="${esc(T('bl_del'))}">×</button>`:''}</div>`).join(''); }
  const base=new Date(); base.setDate(base.getDate()-((base.getDay()+6)%7)+CRW*7); const days=[...Array(7)].map((_,i)=>{ const d=new Date(base); d.setDate(d.getDate()+i); return d.toISOString().slice(0,10); }), t0=todayISO();
  $('cr-wk').textContent=T('cr_wk').replace('{d}',fdateISO(days[0]));
  $('cr-roster').innerHTML=`<table class="roster"><tr><th></th>${days.map(d=>`<th class="${d===t0?'today':''}">${esc(new Date(d+'T12:00:00').toLocaleDateString(LOC[LANG]||'en-GB',{weekday:'short',day:'numeric'}))}</th>`).join('')}</tr>${CHO.map(t=>`<tr><td><b>${esc(t.n)}</b></td>${days.map(d=>{ if(!choreDue(t,d)) return '<td></td>'; const w=choreWho(t,d), key=t.id+'|'+d, done=!!CHD[key]; return `<td><button class="rc ${done?'done':''}" data-crd="${key}" aria-pressed="${done}">${done?'✓ ':''}${esc(P[w].n)}</button></td>`; }).join('')}</tr>`).join('')}</table>`;
  const ym=t0.slice(0,7), score=P.map(()=>({d:0,a:0})); const first=new Date(ym+'-01T12:00:00'), dim=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  for(let i=1;i<=dim;i++){ const d=ym+'-'+String(i).padStart(2,'0'); if(d>t0) break; CHO.forEach(t=>{ if(!choreDue(t,d)) return; const w=choreWho(t,d); score[w].a++; if(CHD[t.id+'|'+d]) score[w].d++; }); }
  const cs=T('cr_scol'); $('cr-score').innerHTML=`<table class="num"><tr>${cs.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${P.map((p,i)=>`<tr><td>${esc(p.n)}</td><td>${score[i].d}</td><td>${score[i].a}</td></tr>`).join('')}</table>`; }

/* ---------- hooks ---------- */
const _smart12=smartAlerts; smartAlerts=function(){ const out=_smart12(); try{ if(store.get('v12_ra-on')!=='false'&&window.__R&&curK()>=1){ const c=raCalc(), min=parseFloat(store.get('v12_ra-min'))||30000; if(c.net>=min) out.push({lv:'good',e:'🔔',t:T('ra_al').replace('{b}',c.best.b.n.replace(/\s*\(.*\)/,'')).replace('{x}',fmc(c.net)),s:'',go:'#ralert'}); }
  const t=todayISO(), n=CHO.filter(x=>choreDue(x,t)&&!CHD[x.id+'|'+t]).length; if(n) out.push({lv:'info',e:'🧹',t:T('cr_al').replace('{n}',n),s:'',go:'#chores'}); }catch(e){} return out; };
const _hc12=renderHome9; renderHome9=function(){ if(!HC_DEF.includes('count')){ HC_DEF.splice(1,0,'count'); if(!HC.order.includes('count')) HC.order.splice(1,0,'count'); T('hc9_cards').count=T('t_countdown'); }
  if(!$('hm-count')) $('v-home').insertAdjacentHTML('beforeend','<a id="hm-count" class="panel hmcount" href="#countdown"></a>');
  try{ const c=cdData(); $('hm-count').innerHTML=`<span class="e" aria-hidden="true">⏳</span><span><small>${esc(T('cd_to'))}</small><b>${esc(c.done?T('cd_done'):T('cd_ymd').replace('{y}',c.y).replace('{m}',c.m).replace('{d}',c.d))}</b></span><span class="mini"><i style="width:${(c.pct*100).toFixed(0)}%"></i></span>`; }catch(e){}
  const _el=homeEls; homeEls=function(){ return Object.assign(_el(),{count:$('hm-count')}); }; _hc12(); homeEls=_el; };
const _hcR12=hcRender; hcRender=function(){ const L=T('hc9_cards'); if(!L.count) L.count=T('t_countdown'); _hcR12(); };
const _rb12=renderBills; renderBills=function(){ _rb12(); try{ renderBillUse(); }catch(e){} if(!(window.claude&&window.claude.use)) $('bl-scan-l').hidden=true; };
const _xl12=xlBuild; xlBuild=function(sheets){ try{ if(CHO.length){ const P=chPeople(), rows=[[T('cr_task'),T('bl_every'),T('cr_how')]]; CHO.forEach(t=>rows.push([t.n,T('cr_every')[t.ev]||'',t.who==='fixed'?(P[+t.p||0]||{}).n:T('cr_rot')])); sheets=sheets.concat([{name:T('t_chores'),rows}]); }
  if(JR.length){ const K=T('jr_kinds'), rows=[[T('jr_date'),T('jr_kind'),T('jr_title'),T('jr_note')]]; [...JR].sort((a,b)=>a.d<b.d?-1:1).forEach(j=>rows.push([j.d,K[j.k]||'',j.t,j.n])); sheets=sheets.concat([{name:T('t_journal'),rows}]); } }catch(e){} return _xl12(sheets); };
const _v12r=renderV4; renderV4=function(){ _v12r(); if(!window.__R) return; const v=curView(), F={ralert:renderRalert,floor:renderFloor,sun:renderSun,chal:renderChal,countdown:renderCountdown,journal:renderJournal,chores:renderChores}; try{ F[v]&&F[v](); }catch(e){ console.error(e); } };
const _route12=route; route=function(){ _route12(); if(['ralert','floor','sun','chal','countdown','journal','chores'].includes(curView())) renderV4(); };
window.removeEventListener('hashchange',_route12); window.addEventListener('hashchange',route);
const V12IN=['ra-min','ra-cost','su-dir','su-lat'];
document.addEventListener('input',e=>{ const t=e.target;
  if(V12IN.includes(t.id)){ store.set('v12_'+t.id,t.value); e.stopPropagation(); if(t.id.startsWith('ra')) renderRalert(); else renderSun(); return; }
  if(t.id==='fp-w'||t.id==='fp-l'){ const r=fpRoom(), v=parseFloat(t.value); if(v>=1&&v<=20){ r[t.id==='fp-w'?'w':'l']=v; fpSave(); renderFloor(); } e.stopPropagation(); return; }
  if(t.dataset&&t.dataset.cr&&t.dataset.id&&t.tagName==='INPUT'){ const c=CHO.find(x=>x.id===t.dataset.id); if(c){ c[t.dataset.cr]=t.value; store.set('chores',CHO); } e.stopPropagation(); return; }
  if(t.dataset&&t.dataset.crp!=null){ CHP=chPeople().map(x=>({...x})); CHP[+t.dataset.crp].n=t.value; store.set('chpeople',CHP); e.stopPropagation(); return; } },true);
document.addEventListener('change',e=>{ const t=e.target;
  if(t.id==='ra-on'){ store.set('v12_ra-on',String(t.checked)); return; } if(t.id==='su-month'){ store.set('v12_su-month',t.value); renderSun(); return; }
  if(t.id==='fp-room'){ FP.cur=t.value; FPSEL=null; fpSave(); renderFloor(); return; } if(t.id==='bl-use-b'){ renderBillUse(); return; }
  if(t.id==='bl-scan'&&t.files&&t.files[0]){ billScan(t.files[0]); t.value=''; return; }
  if(t.dataset&&t.dataset.cr&&t.dataset.id&&t.tagName==='SELECT'){ const c=CHO.find(x=>x.id===t.dataset.id); if(c){ c[t.dataset.cr]=t.value; if(t.dataset.cr==='ev') c.s=todayISO(); store.set('chores',CHO); renderChores(); } e.stopPropagation(); return; }
  if(t.id==='jr-file'&&t.files&&t.files.length&&JRE&&VDB){ (async()=>{ for(const f of [...t.files].slice(0,8)){ const blob=await shrinkImage(f); await new Promise(res=>{ const q=vtx('readwrite').add({loan:'jr:'+JRE.id,doc:'photo',name:f.name,type:blob.type||'image/jpeg',at:Date.now(),blob}); q.onsuccess=res; q.onerror=res; }); } t.value=''; await jrPh(); })(); return; } },true);
document.addEventListener('click',e=>{ const t=e.target.closest('button,a')||e.target;
  if(t.dataset&&t.dataset.fpadd){ const r=fpRoom(), [w,l]=FPI[t.dataset.fpadd]; r.items.push(fpSpot(r,t.dataset.fpadd)); FPSEL=r.items.length-1; fpSave(); fpDraw(); return; }
  if(t.id==='fp-rot'&&FPSEL!=null){ const it=fpRoom().items[FPSEL]; it.rot=it.rot?0:1; fpSave(); fpDraw(); return; } if(t.id==='fp-del'&&FPSEL!=null){ fpRoom().items.splice(FPSEL,1); FPSEL=null; fpSave(); fpDraw(); return; }
  if(t.id==='fp-addroom'){ const id='r'+Date.now().toString(36); FP.rooms.push({id,n:'',w:3,l:3.5,items:[]}); FP.cur=id; FPSEL=null; fpSave(); renderFloor(); return; }
  if(t.id==='fp-delroom'&&FP.rooms.length>1){ FP.rooms=FP.rooms.filter(r=>r.id!==FP.cur); FP.cur=FP.rooms[0].id; FPSEL=null; fpSave(); renderFloor(); return; }
  if(t.id==='su-compass'){ suCompass(); return; }
  if(t.dataset&&t.dataset.chadd){ const ty=t.dataset.chadd, R=window.__R, x={extra:1000,save:2000,round:Math.ceil(R.S.first/1000)*1000}[ty]||0; CHAL.push({id:Date.now().toString(36),t:ty,x,m:ymNow()}); store.set('chal',CHAL); renderChal(); return; }
  if(t.dataset&&t.dataset.chdone){ const c=CHAL.find(x=>x.id===t.dataset.chdone); if(c){ c.done=1; c.ok=1; store.set('chal',CHAL); renderChal(); } return; }
  if(t.dataset&&t.dataset.chdel){ CHAL=CHAL.filter(x=>x.id!==t.dataset.chdel); store.set('chal',CHAL); renderChal(); return; }
  if(t.id==='cd-share'){ cdDraw().then(b=>shareBlob(b,'debt-free-countdown.png',T('cd_t'))); return; } if(t.id==='cd-faster'){ location.hash='#whatif'; return; }
  if(t.id==='jr-add'){ jrOpen(null); return; } if(t.dataset&&t.dataset.jr){ jrOpen(t.dataset.jr); return; } if(t.id==='jr-save'){ jrSave(); return; } if(t.id==='jr-cancel'){ $('jrdlg').close(); return; }
  if(t.dataset&&t.dataset.jrsug){ const [k,d]=t.dataset.jrsug.split('|'); jrOpen(null,{k,d,t:T('jr_kinds')[k]}); return; }
  if(t.id==='jr-del'&&JRE){ JR=JR.filter(j=>j.id!==JRE.id); store.set('journal',JR); if(VDB){ const q=vtx('readwrite').index('loan').getAllKeys('jr:'+JRE.id); q.onsuccess=()=>{ const st=vtx('readwrite'); (q.result||[]).forEach(k=>st.delete(k)); }; } $('jrdlg').close(); renderJournal(); return; }
  if(t.dataset&&t.dataset.jrph&&VDB){ const q=vtx('readwrite').delete(+t.dataset.jrph||t.dataset.jrph); q.onsuccess=()=>jrPh(); return; }
  if(t.id==='jr-story'){ jrStory().then(b=>shareBlob(b,'home-story.png',T('jr_storyt'),$('jr-msg'))); return; }
  if(t.id==='cr-add'){ CHO.push({id:Date.now().toString(36),n:'',ev:7,who:'rot',p:0,s:todayISO()}); store.set('chores',CHO); renderChores(); return; }
  if(t.id==='cr-std'){ const EVS=[1,1,2,2,7,2,30,14]; T('cr_stdl').forEach((n,i)=>{ const ev=EVS[i]; if(!CHO.some(c=>c.n===n)) CHO.push({id:(Date.now()+i).toString(36),n,ev,who:'rot',p:i,s:todayISO()}); }); store.set('chores',CHO); renderChores(); return; }
  if(t.id==='cr-care'){ (CARE||[]).filter(c=>c.n&&(+c.every||12)<=3).forEach((c,i)=>{ if(!CHO.some(x=>x.n===c.n)) CHO.push({id:(Date.now()+50+i).toString(36),n:c.n,ev:30,who:'rot',p:i,s:todayISO()}); }); store.set('chores',CHO); renderChores(); return; }
  if(t.dataset&&t.dataset.crdel){ CHO=CHO.filter(c=>c.id!==t.dataset.crdel); store.set('chores',CHO); renderChores(); return; }
  if(t.id==='cr-padd'){ CHP=chPeople().map(x=>({...x})); CHP.push({n:T('fb_person').replace('{n}',CHP.length+1)}); store.set('chpeople',CHP); renderChores(); return; }
  if(t.dataset&&t.dataset.crpdel){ CHP=chPeople().map(x=>({...x})); CHP.splice(+t.dataset.crpdel,1); store.set('chpeople',CHP); renderChores(); return; }
  if(t.id==='cr-prev'||t.id==='cr-next'){ CRW+=t.id==='cr-prev'?-1:1; renderChores(); return; }
  if(t.dataset&&t.dataset.crd){ const k=t.dataset.crd; if(CHD[k]) delete CHD[k]; else CHD[k]=1; store.set('chdone',CHD); renderChores(); ncRender(); return; } },true);
(function(){ V12IN.forEach(id=>{ const v=store.get('v12_'+id); if(v!=null&&$(id)) $(id).value=v; }); if(store.get('v12_ra-on')==='false') $('ra-on').checked=false; applyLang(); route(); })();
