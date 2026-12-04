/* ========== Navigation: six sections, each with an overview of its tools; quick first-time setup ========== */
Object.assign(EN,{
 nv_all:'☰ All', nv_more:'All {n} tools', nv_sub:{loan:'Your loan',afford:'Can I afford it?',extra:'Extra money & tax',rates:'Interest rates',property:'Property value',find:'Find a home',check:'Check before you pay',get:'Get the loan',move:'Transfer & moving',pay:'Pay the loan',money:'Home money',home:'Look after the home',back:'Look back',help:'Help & advice',data:'Your data & devices',reports:'Reports'},
 nv_h:{plan:'Plan your loan',compare:'Compare',buy:'Buying a home',own:'Owning your home',tools:'Tools'},
 qs_h:'Quick setup', qs_s:'Six answers and your plan is ready. You can change everything later.', qs_price:'Home price (THB)', qs_down:'Down payment (THB)', qs_inc:'Your monthly income after tax (THB)', qs_debts:'Other debt payments per month (THB)', qs_bank:'Bank', qs_years:'Years', qs_start:'First payment', qs_go:'Show my plan', qs_more:'Detailed setup (5 steps)', qs_later:'Later', qs_res:'Your installment: {m} a month · {p} of your income', qs_ok:'Looks affordable.', qs_tight:'Tight – check Affordability.', qs_over:'Over the usual bank limit – try a lower price or longer loan.'
});
(function(){ const x=window.I18N11||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();

const NAV={
 plan:[['loan',['plan','loans','whatif','scen']],['afford',['afford','stress','savings','goal']],['extra',['bonus','invest','tax','debts']]],
 compare:[['rates',['banks','outlook','refi']],['property',['area','rentbuy','rental','upgrade']]],
 buy:[['find',['hunt','loc','nego','foreign']],['check',['costs','deed','contract','inspect','schemes']],['get',['docs','apply','apps','mrta']],['move',['journey','days']]],
 own:[['pay',['tracker','slip','stmtimp','monthly','progress']],['money',['budget','bills','split','living','landlord']],['home',['movein','care','reno','inv','value','solar']],['back',['yir']]],
 tools:[['help',['advisor','health','letters']],['data',['backup','sync','share','lock','install']],['reports',['summary','stmt','report','cal']]]
};
const CORE={plan:['plan','loans','whatif','afford'],compare:['banks','refi','outlook'],buy:['hunt','costs','docs','journey'],own:['tracker','bills','budget','monthly'],tools:['advisor','health','backup']};
const ICON={plan:'📈',loans:'🏦',whatif:'🎚️',scen:'⚖️',afford:'💰',stress:'🌡️',savings:'🐷',goal:'🎯',bonus:'🎁',invest:'📊',tax:'🧾',debts:'💳',banks:'🏛️',outlook:'📉',refi:'🔁',area:'📍',rentbuy:'🤔',rental:'🏘️',upgrade:'⬆️',hunt:'🔎',loc:'🚆',nego:'🤝',foreign:'🌏',costs:'🧮',deed:'📜',contract:'📝',inspect:'🔦',schemes:'🇹🇭',docs:'📂',apply:'✍️',apps:'📨',mrta:'🛡️',journey:'🗺️',days:'📅',tracker:'✅',slip:'📷',stmtimp:'📄',monthly:'🗓️',progress:'🏆',budget:'👪',bills:'💡',split:'➗',living:'🛒',landlord:'🔑',movein:'📦',care:'🧰',reno:'🛠️',inv:'🛋️',value:'🏡',solar:'☀️',yir:'🎉',advisor:'✦',health:'❤️',letters:'✉️',backup:'💾',sync:'🔄',share:'📲',lock:'🔒',install:'⬇️',summary:'📋',stmt:'📑',report:'🖨️',cal:'📆'};
const HUBS=Object.keys(NAV).map(g=>'h'+g);
(function(){ const known=new Set([...document.querySelectorAll('nav.tabs a')].map(a=>a.getAttribute('href').slice(1)));
  Object.keys(NAV).forEach(g=>{ const listed=NAV[g].flatMap(s=>s[1]).filter(v=>known.has(v)); const extra=GROUPS[g].filter(v=>!listed.includes(v)&&!HUBS.includes(v));
    if(extra.length) NAV[g].push(['more',extra]); GROUPS[g]=['h'+g].concat(listed,extra); });
  const at=document.querySelector('#v-backup')||document.querySelector('main section.view:last-of-type'), tabs=document.querySelector('nav.tabs');
  Object.keys(NAV).forEach(g=>{ at.insertAdjacentHTML('beforebegin',`<section class="view hubv" id="v-h${g}"><div class="hub" id="hub-${g}"></div></section>`);
    const a=document.createElement('a'); a.href='#h'+g; a.dataset.t='nv_all'; a.dataset.hub=g; a.textContent=EN.nv_all; tabs.insertBefore(a,tabs.firstChild); });
  if(typeof DEFAULT==='object') DEFAULT.nv_all=EN.nv_all; EN.nv_sub.more=EN.nv_sub.more||'More'; })();
function tabLabel(v){ const a=document.querySelector(`nav.tabs a[href="#${v}"]:not([data-hub])`); return a?a.textContent.replace(/^[^\p{L}\p{N}]+/u,'').trim():v; }
function clip(s,n){ if(s.length<=n) return s; const c=s.slice(0,n); return (/\s/.test(c)?c.replace(/\s+\S*$/,''):c)+'…'; }
function viewSub(v){ const s=document.querySelector(`#v-${v} .sub`); return s?s.textContent.trim():''; }
function renderHub(g){ const box=$('hub-'+g); if(!box) return; const S=T('nv_sub'), n=GROUPS[g].length-1;
  box.innerHTML=`<div class="panel hubhead"><h2>${esc(T('nv_h')[g]||g)}</h2><p class="sub">${esc(T('nv_more').replace('{n}',n))}</p></div>`+NAV[g].map(([k,vs])=>`<div class="hubsec"><h3>${esc(S[k]||EN.nv_sub[k]||'')}</h3><div class="hubgrid">${vs.map(v=>`<a class="hubc ${CORE[g].includes(v)?'core':''}" href="#${v}"><span class="hi" aria-hidden="true">${ICON[v]||'•'}</span><span><b>${esc(tabLabel(v))}</b><small>${esc(clip(viewSub(v),110))}</small></span></a>`).join('')}</div></div>`).join(''); }
const _navUI11=navUI; navUI=function(){ _navUI11(); const v=curView(), g=groupOf(v), simple=document.body.classList.contains('simple');
  document.querySelectorAll('#groups a').forEach(a=>{ const gg=a.dataset.g; if(gg!=='home') a.setAttribute('href','#h'+gg); });
  document.querySelectorAll('nav.tabs a').forEach(a=>{ const t=a.getAttribute('href').slice(1); if(a.dataset.hub) { a.hidden=a.dataset.hub!==g; a.setAttribute('aria-current',t===v?'page':'false'); return; }
    a.hidden=!(GROUPS[g]||[]).includes(t)||!(CORE[g]||[]).includes(t)&&t!==v||(simple&&!SIMPLE_V.includes(t)&&t!==v); }); };
const _sri11=srIndex; srIndex=function(){ return _sri11().filter(x=>!HUBS.includes(x.v)); };
const _v10r=renderV4; renderV4=function(){ _v10r(); const v=curView(); if(HUBS.includes(v)) renderHub(v.slice(1)); };
const _route11=route; route=function(){ _route11(); const v=curView(); if(HUBS.includes(v)) renderHub(v.slice(1)); };
window.removeEventListener('hashchange',_route11); window.addEventListener('hashchange',route);

/* ---------- quick first-time setup ---------- */
function qsOpen(){ [['qs-price','price'],['qs-down','down'],['qs-inc','inc'],['qs-debts','debts'],['qs-years','years'],['qs-start','start']].forEach(([a,b])=>{ $(a).value=$(b).value; });
  $('qs-bank').innerHTML=$('bank').innerHTML; $('qs-bank').value=$('bank').value; qsCalc(); $('qsdlg').showModal(); }
function qsCalc(){ const P=planFromInputs(Object.assign(exportInputs(),{price:$('qs-price').value,down:$('qs-down').value,years:$('qs-years').value,start:$('qs-start').value,rmode:'bank',bank:$('qs-bank').value})), S=schedule(P), inc=parseFloat($('qs-inc').value)||0, dsr=inc?(S.first+(parseFloat($('qs-debts').value)||0))/inc:0, b=$('qs-res');
  b.className='banner '+(dsr<=.4?'good':dsr<=.6?'warn':'bad'); b.textContent=T('qs_res').replace('{m}',fm(S.first)+' '+CURR).replace('{p}',pc(dsr,0))+' '+(dsr<=.4?T('qs_ok'):dsr<=.6?T('qs_tight'):T('qs_over')); }
function qsSave(){ [['qs-price','price'],['qs-down','down'],['qs-inc','inc'],['qs-debts','debts'],['qs-years','years'],['qs-start','start']].forEach(([a,b])=>{ $(b).value=$(a).value; });
  $('rmode').value='bank'; $('bank').value=$('qs-bank').value; try{ $('rmode').dispatchEvent(new Event('change',{bubbles:true})); $('bank').dispatchEvent(new Event('change',{bubbles:true})); }catch(e){}
  if(typeof stepsUI==='function') stepsUI(); WI=null; render(); store.set('qsdone',1); store.set('wizdone',1); $('qsdlg').close(); location.hash='#home'; }
document.addEventListener('input',e=>{ if(e.target.closest&&e.target.closest('#qsdlg')){ e.stopPropagation(); qsCalc(); } },true);
document.addEventListener('change',e=>{ if(e.target.id==='qs-bank'){ e.stopPropagation(); qsCalc(); } },true);
document.addEventListener('click',e=>{ const t=e.target.closest('button')||e.target;
  if(t.id==='qs-go'){ qsSave(); return; } if(t.id==='qs-later'){ store.set('wizdone',1); $('qsdlg').close(); return; }
  if(t.id==='qs-more'){ $('qsdlg').close(); WZ=0; wzRender(); $('wizdlg').showModal(); return; }
  if(t.id==='wiz-open'&&!e.shiftKey){ e.preventDefault(); e.stopImmediatePropagation(); qsOpen(); return; } },true);
(function(){ applyLang(); route(); })();
