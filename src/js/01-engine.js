
/* ---------- calculation engine (same rules as the Excel planner) ---------- */
function pmt(r,n,pv){ if(n<=0) return pv; return r===0? pv/n : pv*r/(1-Math.pow(1+r,-n)); }
function makeRate(p){
  // p.rmode: fixed | steps | bank ; returns rate for payment k (annual, decimal)
  return function(k){
    const year=Math.floor((k-1)/p.ppy)+1;
    let r;
    if(p.rmode==='fixed') r=p.frate;
    else { const st=p.steps.filter(s=>s.from<=year); r = st.length? st[st.length-1].rate : p.steps[0].rate; }
    if(p.shock && year>=p.shockFrom) r+=p.shock;
    if(p.disc && year<=(p.discY||0)) r-=p.disc;
    return Math.max(0,r);
  };
}
function schedule(p,opt){
  opt=opt||{};
  const L=p.price-p.down, n=Math.round(p.years*p.ppy), rate=makeRate(p);
  let bal=L, sched=0, prev=null, tint=0, tpaid=0, hi=0; const rows=[];
  for(let k=1;k<=n && bal>0.005;k++){
    const r=rate(k);
    if(k===1 || r!==prev) sched=pmt(r/p.ppy,n-k+1,bal);
    prev=r;
    const int=bal*r/p.ppy;
    let ex=0;
    if(!opt.noExtra){
      if(p.xfreq==='every' || k%p.ppy===0){
        ex = p.xtype==='amount'? p.xval : p.xtype==='pinst'? p.xval*sched : p.xval*bal;
      }
      if(k===p.lumpAt) ex+=p.lump;
      if(k===p.lump2At) ex+=p.lump2||0;
      if(p.x2From&&k>=p.x2From) ex+=p.x2||0;
      if(opt.flatExtra!=null) ex=opt.flatExtra;
    } else if(opt.flatExtra!=null) ex=opt.flatExtra;
    const paid=Math.min(sched+ex,bal+int);
    rows.push({k,rate:r,beg:bal,sched,int,paid});
    hi=Math.max(hi,sched); tint+=int; tpaid+=paid; bal-=paid-int;
  }
  return {rows,tint,tpaid,hi,n,L,count:rows.length,first:rows.length?rows[0].paid:0};
}
function bankSteps(b){ return [{from:1,rate:b.y[0]},{from:2,rate:b.y[1]},{from:3,rate:b.y[2]},{from:4,rate:b.mrr+b.margin}]; }
const TAXB=[[0,0],[150000,.05],[300000,.10],[500000,.15],[750000,.20],[1000000,.25],[2000000,.30],[5000000,.35]];
function pit(x){ let t=0; for(let i=0;i<TAXB.length;i++){ const lo=TAXB[i][0], hi=i+1<TAXB.length?TAXB[i+1][0]:Infinity; if(x>lo) t+=(Math.min(x,hi)-lo)*TAXB[i][1]; } return t; }
function investVsPrepay(p,X,ret,tax){
  const base=schedule(p,{noExtra:true}), pre=schedule(p,{noExtra:true,flatExtra:X});
  const rm=ret*(1-tax)/12; let A=0,B=0; const pathA=[],pathB=[];
  for(let k=1;k<=base.n;k++){
    const pb=k<=base.rows.length?base.rows[k-1].paid:0, pa=k<=pre.rows.length?pre.rows[k-1].paid:0;
    A=A*(1+rm)+(pb+X-pa); B=B*(1+rm)+X; if(k%12===0){pathA.push(A);pathB.push(B);}
  }
  const avg=base.rows.reduce((s,r)=>s+r.beg*r.rate,0)/base.rows.reduce((s,r)=>s+r.beg,0);
  return {A,B,pathA,pathB,saved:base.tint-pre.tint,payoffK:pre.count,avg};
}
/* end-of-payment balance for payment k (1-based) of a schedule */
function balAfter(s,k){ if(k<=0) return s.L; if(k>s.rows.length) return 0; const r=s.rows[k-1]; return Math.max(0,r.beg-(r.paid-r.int)); }
/* payment tracker: replay real payments (months without an entry count as paid as planned) */
function trackerReplay(p,actual){
  const plan=schedule(p), rate=makeRate(p); const ks=Object.keys(actual||{}).map(Number).filter(k=>k>0&&isFinite(actual[k]));
  const last=ks.length?Math.max(...ks):0; let bal=plan.L, paid=0, planned=0, intPaid=0;
  for(let k=1;k<=last&&bal>0.005;k++){
    const int=bal*rate(k)/p.ppy, pl=k<=plan.rows.length?plan.rows[k-1].paid:0;
    const amt=Math.min(actual[k]!=null?actual[k]:pl, bal+int);
    bal+=int-amt; paid+=amt; planned+=pl; intPaid+=int;
  }
  const pBal=balAfter(plan,last);
  return {last,bal:Math.max(0,bal),planBal:pBal,ahead:pBal-Math.max(0,bal),paid,planned,intPaid,logged:ks.length};
}
/* refinance / retention / top-up, all from month `at` of the plan without extra payments */
function refiCompare(p,o){
  const base=schedule(p,{noExtra:true}), m=Math.min(Math.max(1,o.at),base.count-1), B=balAfter(base,m), n=base.n-m;
  const sub=(extra)=>schedule(Object.assign({},p,{price:B,down:0,years:n/p.ppy,shock:0},extra),{noExtra:true});
  const stayInt=base.rows.slice(m).reduce((s,r)=>s+r.int,0), stayInst=base.rows[m]?base.rows[m].sched:0;
  const ret=sub({rmode:'fixed',frate:o.retRate}), refi=sub({rmode:'steps',steps:bankSteps(o.bank)});
  const penalty=m<o.penYears*p.ppy?B*o.penPct:0, refiFees=penalty+B*o.regPct+Math.min(B*.0005,10000)+o.other;
  const be=(s,fees)=>{ if(fees<=0) return 0; let cum=0; for(let i=0;i<s.rows.length;i++){ cum+=base.rows[m+i].int-s.rows[i].int; if(cum>=fees) return i+1; } return null; };
  const opt=(lbl,inst,int,fees,s)=>({lbl,inst,int,fees,total:int+fees,save:stayInt-(int+fees),be:s?be(s,fees):0});
  const top=o.topAmt>0?{inst:pmt(o.topRate/p.ppy,Math.round(o.topYears*p.ppy),o.topAmt)}:{inst:0}; top.int=top.inst*Math.round(o.topYears*p.ppy)-(o.topAmt||0);
  return {m,B,n,stay:opt('stay',stayInst,stayInt,0),ret:opt('ret',ret.first,ret.tint,o.retFee,ret),refi:opt('refi',refi.first,refi.tint,refiFees,refi),penalty,top};
}
/* rent vs buy over `years`, same cash both ways; and the numbers for renting the home out */
function rentVsBuy(p,o){
  const s=schedule(p,{noExtra:true}), H=Math.round(o.years*12), rm=o.ret/12;
  let renter=p.down+o.upfront, buyer=0; const path=[]; let be=null;
  for(let k=1;k<=H;k++){
    const y=Math.floor((k-1)/12), buyOut=(k<=s.rows.length?s.rows[k-1].paid:0)+o.yearly/12, rentOut=o.rent*Math.pow(1+o.rentUp,y);
    renter=renter*(1+rm)+Math.max(0,buyOut-rentOut); buyer=buyer*(1+rm)+Math.max(0,rentOut-buyOut);
    if(k%12===0||k===H){ const val=p.price*Math.pow(1+o.growth,k/12), net=val*(1-o.sell)-balAfter(s,k)+buyer; path.push({y:k/12,buy:net,rent:renter}); if(be==null&&net>=renter) be=k/12; }
  }
  const end=path[path.length-1]||{buy:0,rent:0};
  const netRent=o.rent*12*(1-o.vac)-o.yearly, cash=netRent/12-s.first;
  return {buy:end.buy,rent:end.rent,path,be,gross:o.rent*12/p.price,net:netRent/p.price,cashflow:cash,coc:cash*12/(p.down+o.upfront)};
}
/* savings goal: months to reach the target, and the monthly saving needed for a set number of months */
function savingsPlan(o){
  const r=(o.rate||0)/12, need=Math.max(0,o.target-o.have); let months=null;
  if(need<=0) months=0; else if(o.monthly>0||(r>0&&o.have>0)){ let b=o.have; for(let k=1;k<=1200;k++){ b=b*(1+r)+o.monthly; if(b>=o.target-0.005){ months=k; break; } } }
  let monthlyNeeded=null;
  if(o.months>0){ const n=o.months, g=Math.pow(1+r,n), ann=r?(g-1)/r:n; monthlyNeeded=Math.max(0,(o.target-o.have*g)/ann); }
  return {need,months,monthlyNeeded};
}
/* what it takes to pass the bank's debt-to-income test (no extra payments, highest installment) */
function dsrBooster(p,o){
  const B0=schedule(p,{noExtra:true}), hi=B0.hi, cap=o.inc*o.lim, allowed=cap-o.debts, gap=hi+o.debts-cap, r={hi,allowed,gap,ok:gap<=0.005,L:B0.L};
  r.debtCut=Math.max(0,gap); r.debtsEnough=gap<=o.debts;
  r.incomeNeeded=o.lim>0?Math.max(0,(hi+o.debts)/o.lim-o.inc):null;
  r.years=null; if(!r.ok){ for(let y=Math.ceil(p.years)+1;y<=40;y++){ const s=schedule(Object.assign({},p,{years:y}),{noExtra:true}); if(s.hi+o.debts<=cap+0.005){ r.years=y; break; } } }
  r.maxLoan=hi>0&&allowed>0?B0.L*allowed/hi:0; r.downNeeded=Math.max(0,B0.L-r.maxLoan); r.headroom=Math.max(0,r.maxLoan-B0.L);
  return r;
}
/* Thai land & building tax per year on the official appraised value.
   kind: 'primary' (own land + building, name in house registration), 'building' (primary home, building only), 'other' (second home, rented out) */
function landTax(v,kind){
  const bands=[[50e6,.0002],[75e6,.0003],[100e6,.0005],[Infinity,.001]], ex=kind==='primary'?50e6:kind==='building'?10e6:0; let t=0, lo=0;
  for(const [top,rate] of bands){ const a=Math.max(lo,ex), b=Math.min(v,top); if(b>a) t+=(b-a)*rate; lo=top; }
  return t;
}
/* monthly cost of owning, besides the installment */
function runningCosts(o){
  const common=o.sqm*o.cfee, util=o.elec+o.water+o.net, ins=o.insure/12, rep=o.value*o.repair/12, tax=landTax(o.appraised,o.taxKind)/12;
  const month=common+util+ins+rep+tax;
  return {common,util,ins,rep,tax,month,sinking:o.sqm*o.sink,yearlyOwn:(common+ins+rep+tax)*12};
}
/* bake a what-if rate shift into the plan so it can be applied or saved */
function normalizePlan(p){
  const q=JSON.parse(JSON.stringify(p)), s=q.shock||0;
  if(q.rmode==='fixed') q.frate=Math.max(0,q.frate+s);
  else { q.steps=q.steps.map(x=>({from:x.from,rate:Math.max(0,x.rate+s)})); q.rmode='steps'; }
  q.shock=0; return q;
}
/* home-buying journey: dates from the transfer date (ISO yyyy-mm-dd) and first-payment month (yyyy-mm) */
const JOURNEY=[['booking',-90],['spa',-75],['docs',-70],['apply',-60],['apprais',-45],['approve',-30],['inspect',-14],['contract',-7],['transfer',0],['first','first'],['tax','tax'],['retain',-90,3],['refi',0,3]];
function journeyDates(tISO,startYM){
  const [y,m,d]=tISO.split('-').map(Number);
  return JOURNEY.map(([key,off,yrs])=>{
    let dt;
    if(off==='first'){ const [sy,sm]=(startYM||'').split('-').map(Number); dt=new Date(Date.UTC(sy||y,(sm||m+1)-1,1)); }
    else if(off==='tax') dt=new Date(Date.UTC(y+1,2,31));
    else dt=new Date(Date.UTC(y+(yrs||0),m-1,d+off));
    return {key,date:dt.toISOString().slice(0,10)};
  });
}

/* v6 engine: second extra from a month, payoff goal, debt payoff, rental */
function extraForTarget(p,months,from){
  const base=schedule(p); if(base.count<=months) return {extra:0,s:base,base};
  let lo=0, hi=p.price-p.down, s=null;
  if(schedule(Object.assign({},p,{x2From:from,x2:hi})).count>months) return {extra:null,s:null,base};
  for(let i=0;i<40;i++){ const mid=(lo+hi)/2; if(schedule(Object.assign({},p,{x2From:from,x2:mid})).count<=months) hi=mid; else lo=mid; }
  const extra=Math.ceil(hi/100)*100; s=schedule(Object.assign({},p,{x2From:from,x2:extra})); return {extra,s,base};
}
function debtPlan(debts,extra,method){
  const D=debts.filter(d=>d.bal>0).map(d=>({n:d.n,bal:+d.bal,r:(+d.rate||0)/100/12,min:Math.max(+d.min||0,1)}));
  const order=[...D].sort((a,b)=>method==='snowball'?a.bal-b.bal:(b.r-a.r)||(a.bal-b.bal));
  const minAll=D.reduce((s,d)=>s+d.min,0); let m=0, tint=0; const done=[];
  while(D.some(d=>d.bal>0.005)&&m<600){ m++; let pool=extra;
    D.forEach(d=>{ if(d.bal<=0.005) { pool+=d.min; return; } const i=d.bal*d.r; tint+=i; d.bal+=i; const p=Math.min(d.min,d.bal); d.bal-=p; pool+=d.min-p; });
    for(const d of order){ if(pool<=0) break; if(d.bal>0.005){ const p=Math.min(pool,d.bal); d.bal-=p; pool-=p; } }
    D.forEach(d=>{ if(d.bal<=0.005&&!done.some(x=>x.d===d)){ d.bal=0; done.push({d,n:d.n,month:m}); } });
  }
  return {months:m,interest:tint,minAll,order:done.map(x=>({n:x.n,month:x.month})),stuck:m>=600};
}
function rentalCalc(o){
  const vac=Math.min(12,Math.max(0,o.vac||0)), yrs=Math.max(1,o.years||10), out=[]; let cum=0;
  for(let y=1;y<=yrs;y++){
    const rent=o.rent*Math.pow(1+(o.rentUp||0),y-1), inc=rent*(12-vac), exp=(o.cfee||0)*12+(o.mgmt||0)*inc+(o.maint||0)*o.price+(o.insure||0)+(o.ltax||0);
    const tax=Math.max(0,inc*.7)*(o.taxRate||0), pay=(o.pay||[]).slice((y-1)*12,y*12).reduce((s,v)=>s+v,0), cf=inc-exp-tax-pay; cum+=cf;
    out.push({y,inc,exp,tax,pay,cf,cum});
  }
  const y1=out[0], invested=(o.down||0)+(o.closing||0), noi=y1.inc-y1.exp-y1.tax;
  const fixed=(o.cfee||0)*12+(o.maint||0)*o.price+(o.insure||0)+(o.ltax||0), k=(12-vac)*(1-(o.mgmt||0)-.7*(o.taxRate||0));
  const value=o.price*Math.pow(1+(o.growth||0),yrs), equity=value-(o.balEnd||0);
  return {rows:out,gross:o.price?o.rent*12/o.price:0,net:o.price?noi/o.price:0,cf1:y1.cf/12,coc:invested?y1.cf/invested:0,breakeven:k>0?(fixed+y1.pay)/k:null,total:cum+equity-invested,value,invested};
}
/* v7 engine: selling costs & taxes for an individual in Thailand */
function sellerWHT(appraisal,years,inherited){
  const y=Math.min(10,Math.max(1,Math.ceil(years||1))), ded=inherited?.5:[.92,.84,.77,.71,.65,.60,.55,.50][Math.min(y,8)-1];
  const per=appraisal*(1-ded)/y, B=[[300000,.05],[500000,.10],[750000,.15],[1000000,.20],[2000000,.25],[5000000,.30],[Infinity,.35]];
  let t=0, lo=0; for(const [hi,r] of B){ if(per>lo) t+=(Math.min(per,hi)-lo)*r; lo=hi; } return t*y;
}
function sellCosts(o){
  const base=Math.max(o.price||0,o.appraisal||0), sbtDue=(o.years||0)<5&&!o.reg, sbt=sbtDue?base*.033:0, stamp=sbtDue?0:base*.005;
  let wht=sellerWHT(o.appraisal||o.price||0,o.years||1,o.inherited); if(o.price) wht=Math.min(wht,o.price*.2);
  const transfer=(o.appraisal||o.price||0)*(o.feeCut?.0001:.02)*(o.share==null?.5:o.share), agent=(o.price||0)*(o.agent||0), pen=(o.owe||0)*(o.pen||0);
  const costs=sbt+stamp+wht+transfer+agent+pen; return {sbt,stamp,wht,transfer,agent,pen,costs,net:(o.price||0)-costs-(o.owe||0)};
}

/* Sun position (NOAA approximation). lat/lon in degrees, date = JS Date in local time with tz hours offset.
   Returns elevation and azimuth in degrees (azimuth from north, clockwise). */
function sunPos(lat,lon,date,tz){
  const rad=Math.PI/180, d0=Date.UTC(date.getFullYear(),0,1), doy=Math.floor((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-d0)/864e5)+1;
  const hr=date.getHours()+date.getMinutes()/60, g=2*Math.PI/365*(doy-1+(hr-12)/24);
  const eot=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const decl=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const tst=hr*60+eot+4*lon-60*tz, ha=(tst/4-180)*rad, la=lat*rad;
  const cz=Math.sin(la)*Math.sin(decl)+Math.cos(la)*Math.cos(decl)*Math.cos(ha), zen=Math.acos(Math.max(-1,Math.min(1,cz)));
  let az=Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(la)-Math.tan(decl)*Math.cos(la))/rad+180; az=(az+360)%360;
  return {el:90-zen/rad,az};
}
