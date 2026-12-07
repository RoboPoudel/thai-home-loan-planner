/* ========== v13: house hero, screen-aware helper, family sync 2.0, QR sharing, in-app updates, widgets, automatic Drive backup ========== */
Object.assign(EN,{
 hm_nextpay:'Next payment {d}: {x}', hm_house:'{p} of your home paid off',
 hp_h:'✦ Ask about this screen', hp_on:'You are on: {v}', hp_read:'🔊 Read aloud', hp_more:'Open the full advisor',
 hp_chips:['Explain this screen simply','What should I do next?','Is this good for me?'],
 hp_think:'Thinking…', hp_home:'This is your summary: the monthly payment, how much of your home is paid off (the green part of the house), the next payment and anything that needs your attention. Tap an item to open that tool.', hp_offline:'Answers here come from the app itself. Full AI answers work in the Claude version of the app.',
 hp_try:'These tools may help:', hp_none:'I couldn’t find an answer to that here. Try the search (🔍) or rephrase the question.', hp_next_none:'Nothing urgent right now – your plan looks on track.',
 f2_fam:'Family on this plan', f2_fam_s:'Everyone who opened the shared planner. The owner chooses who can change the plan.',
 f2_roles:{owner:'Owner',edit:'Can change the plan',view:'View only'}, f2_you:'(you)', f2_seen:'last here {t}',
 f2_role_view:'You can look at the plan but not change it. Ask {o} if you need to make changes.', f2_role_edit:'You can change the plan. Changes reach the family by themselves.', f2_role_owner:'You own this family plan and choose who can change it.',
 f2_act:'Recent changes', f2_act_none:'No changes yet.', f2_changed:'{b} changed {w}', f2_auto:'Updated with changes from {b}', f2_merged:'Your changes and {b}’s were combined.',
 f2_parts:{pay:'payments',bills:'bills',chores:'household tasks',journal:'home journal',loan:'the loan plan',save:'savings',care:'home care',fun:'challenges',other:'settings'},
 f2_qr:'Phone to phone with a QR code', f2_qr_s:'In the same room? Show the code on one phone and scan it with the other – no internet needed.', f2_show:'Show my plan as a QR code', f2_scan:'📷 Scan a code',
 f2_big:'The plan is too big for one QR code ({n} KB) – send the link instead.', f2_qr_ok:'Scan this with the other phone’s camera or with “Scan a code” in its app.', f2_reading:'Reading the code…', f2_noqr:'No QR code found – take the photo straight on, filling most of the picture.', f2_notplan:'That QR code isn’t a Home Loan Planner plan.',
 sa_h:'Share the app', sa_s:'Let family scan this to download Home Loan Planner – no app store needed', sh_share:'Share the link', sh_text:'Home Loan Planner – plan your home loan, free:',
 up_get:'Update now', up_dl:'Downloading the update… {p}%', up_ok:'Opening the installer…', up_perm:'Allow “Install unknown apps” for Home Loan Planner, then come back – the update installs by itself.',
 up_sig:'This update is signed with a different key, so Android won’t install it over this version. Save a backup first (Backup & restore), uninstall the app, then install the new version.', up_net:'The download didn’t finish. Check the internet and try again.', up_new:'What’s new',
 wg2_h:'Add a widget to your home screen', wg2_s:'See your loan without opening the app. Tap one, then confirm on your phone.', wg2_loan:'Next payment', wg2_loan_t:'Next payment', wg2_loan_s:'Amount, date and how much is paid', wg2_cd:'Debt-free countdown', wg2_cd_s:'Months to go, counting down every day', wg2_td:'Today at home', wg2_td_t:'Today', wg2_td_s:'Today’s household tasks and bills due',
 wg2_ok:'Confirm on your phone to place the widget.', wg2_manual:'Touch and hold an empty spot on your home screen → Widgets → Home Loan Planner.', wg2_today:'Today', wg2_empty:'Nothing due today 🎉', wg2_more:'+{n} more', wg2_pay:'🏠 Loan payment {x}', wg2_q:'Widgets',
 ab2_h:'Automatic backup to Google Drive', ab2_s:'The app saves a fresh copy by itself, so a lost or broken phone doesn’t lose your plan', ab2_pick:'Choose where to save', ab2_now:'Back up now', ab2_stop:'Stop', ab2_every:'How often', ab2_daily:'Every day I use the app', ab2_weekly:'Every week',
 ab2_pw:'Password for the backup (optional)', ab2_pw_ph:'Leave empty for no password', ab2_setpw:'Use this password',
 ab2_off:'Not set up yet.', ab2_on:'Saving to: {f}', ab2_last:'Last saved {t}.', ab2_never:'Not saved yet.', ab2_saving:'Saving…', ab2_saved:'Saved.', ab2_fail:'Couldn’t save the backup – tap “Back up now” to try again.', ab2_tap:'Tap “Back up now” to allow saving again.',
 ab2_pwset:'Password set – backups are now encrypted. Keep the password safe: without it the backup can’t be opened.', ab2_pwoff:'Password removed – backups are no longer encrypted.', ab2_pwask:'This backup is protected. Enter its password:', ab2_pwbad:'Wrong password.', ab2_lock:'🔒 Encrypted with your password.',
 ab2_how_android:'Tip: in the next screen open the menu (☰) and choose Google Drive, then tap Save. The app rewrites that one file each time.', ab2_how_fs:'Choose a file inside your Google Drive folder (Google Drive for desktop) – the app rewrites that one file each time.', ab2_how_drive:'Each backup is a new file named “Home Loan Planner backup …” in your Google Drive.', ab2_how_none:'This browser can’t save by itself. Use “Save backup file” above and keep the file in Google Drive.',
 ab2_drive:'your Google Drive', ab2_phone:'Your phone’s own Google backup also keeps the plan’s numbers (not photos) when backup is on in Android settings.'
});
(function(){ const x=window.I18N14||{}; for(const l in x){ if(l==='th') Object.assign(TH,x[l]); else if(LANGS[l]) Object.assign(LANGS[l],x[l]); } })();
DEV_KEYS.push('thlp_mt','thlp_ab2','thlp_fsent','thlp_role');
const el13=(h)=>{ const d=document.createElement('div'); d.innerHTML=h; return d.firstElementChild; };
let TOAST13=null; function toast13(msg){ if(!TOAST13){ TOAST13=el13('<div class="toast13" role="status" aria-live="polite"></div>'); document.body.appendChild(TOAST13); } TOAST13.textContent=msg; TOAST13.classList.add('on'); clearTimeout(TOAST13._t); TOAST13._t=setTimeout(()=>TOAST13.classList.remove('on'),3500); }

/* ---------- home: a house that fills with green as the loan is paid ---------- */
let HOUSE_SHOWN=false;
function drawHouse(p){ const box=$('hm-house'); if(!box) return; p=Math.max(0,Math.min(1,p||0)); const top=14, bot=162, h=(bot-top)*p, from=HOUSE_SHOWN?h:0;
  box.innerHTML=`<svg viewBox="0 0 160 170" role="img" aria-label="${esc(T('hm_house').replace('{p}',pc(p,0)))}"><defs><clipPath id="hcl"><path d="M80 14 L156 70 L140 70 L140 162 L20 162 L20 70 L4 70 Z"/></clipPath></defs>
  <g clip-path="url(#hcl)"><g class="rise" style="transform:translateY(${-from}px)"><rect class="fill" x="0" y="${bot}" width="160" height="170"/><line class="lvl" x1="0" y1="${bot}" x2="160" y2="${bot}"/></g></g>
  <path class="wall" d="M80 14 L156 70 L140 70 L140 162 L20 162 L20 70 L4 70 Z"/><rect class="door" x="68" y="124" width="24" height="38" rx="3"/>
  <text class="pct" x="80" y="104" text-anchor="middle">${esc(pc(p,0))}</text><text class="pl" x="80" y="118" text-anchor="middle">${esc(T('pg_paid'))}</text></svg>`;
  const g=box.querySelector('.rise'); if(!HOUSE_SHOWN){ HOUSE_SHOWN=true; requestAnimationFrame(()=>requestAnimationFrame(()=>{ if(g) g.style.transform=`translateY(${-h}px)`; })); } }
const _rh13=renderHome; renderHome=function(){ _rh13(); try{ const d=progressData(), np=nextPayment(); drawHouse(d.paid);
  $('hm-next').innerHTML=np?esc(T('hm_nextpay')).replace('{d}','<b>'+esc(fdateISO(np.date))+'</b>').replace('{x}','<b>'+esc(fm(np.amt)+' '+CURR)+'</b>'):''; }catch(e){} };

/* ---------- ✦ helper: ask about the screen you are on ---------- */
const viewTitle=v=>{ if(v==='home'){ const g=document.querySelector('#groups a[data-g="home"] span'); if(g) return g.textContent.trim(); } const a=document.querySelector(`nav.tabs a[href="#${v}"]`); const h=document.querySelector('#v-'+v+' h2'); return (a&&a.textContent.trim())||(h&&h.textContent.trim())||v; };
function screenText(v){ const root=$('v-'+v); if(!root) return ''; const lines=[];
  root.querySelectorAll('.field').forEach(f=>{ const l=f.querySelector('label'), i=f.querySelector('input,select,textarea'); if(l&&i&&i.type!=='password'&&i.type!=='file'){ const val=i.tagName==='SELECT'?(i.selectedOptions[0]||{}).textContent:i.value; if(val) lines.push(l.textContent.trim()+': '+val); } });
  return ('INPUTS\n'+lines.join('\n')+'\nSCREEN TEXT\n'+root.innerText.replace(/\n{2,}/g,'\n')).slice(0,3800); }
function screenExplain(v){ const root=$('v-'+v); if(!root) return ''; const out=[]; const add=t=>{ t=(t||'').trim(); if(t&&!out.includes(t)) out.push(t); };
  root.querySelectorAll('.sub').forEach(e=>add(e.textContent)); root.querySelectorAll('.banner').forEach(e=>{ if(!e.hidden) add(e.textContent); }); root.querySelectorAll('.hint').forEach(e=>{ if(out.length<6&&e.textContent.length>30) add(e.textContent); }); if(v==='home') out.unshift(T('hp_home')); return out.slice(0,6).join('\n\n'); }
function toolMatches(q){ try{ const n=srNorm(q), words=n.split(/\s+/).filter(w=>w.length>2); return srIndex().map(x=>({x,s:words.filter(w=>x.hay.includes(w)).length})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s).slice(0,4).map(o=>o.x); }catch(e){ return []; } }
let HPV='home', HPLAST='';
const _vaOpen13=vaOpen; vaOpen=async function(){ HPV=curView(); await _vaOpen13(); $('va-scr').textContent=T('hp_on').replace('{v}',viewTitle(HPV)); $('hp-read').hidden=true;
  $('hp-chips').innerHTML=T('hp_chips').map((x,i)=>`<button type="button" data-hp="${i}">${esc(x)}</button>`).join(''); };
async function hpAsk(q,kind){ q=String(q||'').trim(); if(!q) return; $('va-heard').textContent='“'+q+'”'; $('va-undo').hidden=true; const ans=$('va-ans'), v=HPV;
  const show=a=>{ ans.textContent=a; HPLAST=a; $('hp-read').hidden=!a; };
  if(kind==null&&typeof vaIntent==='function'&&vaIntent(q)){ await _vaAsk13(q); HPLAST=ans.textContent; $('hp-read').hidden=false; return; } // the app's own answers and actions ("I paid") first
  const sample=(window.claude&&window.claude.use)?await window.claude.use('sample').catch(()=>null):null;
  if(sample){ ans.textContent=T('hp_think'); const lang=(XL.LANGS||{})[LANG]||'English';
    try{ const r=await sample(AI_SYS+'\n\n'+aiContext()+`\n\nTHE USER IS ON THIS SCREEN OF THE APP: "${viewTitle(v)}"\n${screenText(v)}\n\nAnswer the question about this screen and their numbers. Use simple everyday words, at most 6 short sentences or a few bullet points, no markdown headings. If they should tap something, name the button as shown on screen. Reply in ${lang} unless the question is written in another language.\nQUESTION: ${q}`,{cache:false,onText:({text})=>{ ans.textContent=text; }});
      show((r.text||'').trim()); return; }catch(e){ if(e&&e.code==='rate_limited'){ show(T('ai_busy')); return; } } }
  // offline answers
  if(kind===0){ show((screenExplain(v)||T('hp_none'))+'\n\n'+T('hp_offline')); return; }
  if(kind===1||kind===2){ const al=smartAlerts().filter(a=>a.lv!=='good').slice(0,3); show((al.length?al.map(a=>'• '+a.t+(a.s?' – '+a.s:'')).join('\n'):T('hp_next_none'))+(kind===2?'\n\n'+screenExplain(v).split('\n\n')[0]:'')+'\n\n'+T('hp_offline')); return; }
  const m=toolMatches(q); if(m.length){ ans.innerHTML=`${esc(T('hp_try'))}<br>${m.map(x=>`<a href="${x.href}" data-hpgo="1">${esc(x.label)}</a>`).join(' · ')}<br><small>${esc(T('hp_offline'))}</small>`; HPLAST=''; $('hp-read').hidden=true; return; }
  show(T('hp_none')); }
const _vaAsk13=vaAsk; vaAsk=function(q){ return hpAsk(q,null); };

/* ---------- family sync 2.0: per-change merge, roles, activity, QR ---------- */
let MT=store.get('mt')||{}, MTQUIET=false, mtT=null;
(function(){ const set0=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ set0.call(this,k,v);
  try{ if(this===localStorage&&!MTQUIET&&typeof k==='string'&&k.startsWith('thlp_')&&!DEV_KEYS.includes(k)&&k!=='thlp_fs'){ MT[k]=Date.now(); clearTimeout(mtT); mtT=setTimeout(()=>{ MTQUIET=true; store.set('mt',MT); MTQUIET=false; },400); } }catch(e){} }; })();
const PART=k=>{ k=k.replace(/^thlp_/,''); if(/^act$|^lact|^tr_/.test(k)) return 'pay'; if(/^b(ills|pay|ppl|usage)/.test(k)) return 'bills'; if(/^ch(ores|people|done)/.test(k)) return 'chores'; if(/^journal/.test(k)) return 'journal';
  if(/^loans|^loan_|^inp|^steps|^bank/.test(k)) return 'loan'; if(/^sv|^sav|^goal/.test(k)) return 'save'; if(/^care/.test(k)) return 'care'; if(/^chal|^floor/.test(k)) return 'fun'; return 'other'; };
const isObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
function unionJSON(a,b){ // a wins; keys only in b are kept
  try{ const A=JSON.parse(a), B=JSON.parse(b); if(!isObj(A)||!isObj(B)) return a; const go=(x,y)=>{ for(const k in y){ if(!(k in x)) x[k]=y[k]; else if(isObj(x[k])&&isObj(y[k])) go(x[k],y[k]); } return x; }; return JSON.stringify(go(A,B)); }catch(e){ return a; } }
let MYROLE=store.get('role')||'', MEMBERS=[], FLOG=[], FSUN2=null, FSUN3=null, RELOADP=false;
function fsMerge(rem){ const ls=JSON.parse(rem.data), rmt=rem.mt?JSON.parse(rem.mt):{}, since=FS.last||0, changed=new Set(); let mineNewer=false;
  MTQUIET=true; try{
  for(const [k,rv] of Object.entries(ls)){ if(typeof k!=='string'||!k.startsWith('thlp_')||DEV_KEYS.includes(k)) continue; const lv=localStorage.getItem(k); if(lv===rv) continue;
    const rt=rmt[k]||rem.at, lt=MT[k]||0;
    if(lv==null||lt<=since){ localStorage.setItem(k,rv); MT[k]=rt; changed.add(PART(k)); }            // only they changed it
    else if(rt<=since){ mineNewer=true; }                                                                 // only I changed it
    else { const nv=rt>=lt?unionJSON(rv,lv):unionJSON(lv,rv); if(nv!==lv){ localStorage.setItem(k,nv); changed.add(PART(k)); } MT[k]=Math.max(rt,lt); mineNewer=true; } } // both: combine
  for(const k of Object.keys(MT)) if(!(k in ls)&&MT[k]>since) mineNewer=true;
  }finally{ MTQUIET=false; } store.set('mt',MT); FS.last=Math.max(rem.at,Date.now()); store.set('fs',FS); return {changed:[...changed],mineNewer}; }
function reloadWhenIdle(){ if(RELOADP) return; RELOADP=true; const go=()=>{ const a=document.activeElement; if((a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||document.querySelector('dialog[open]')){ setTimeout(go,2500); return; } location.reload(); }; setTimeout(go,1800); }
fsApplyRemote=function(auto){ if(!FSREM) return; try{ const r=fsMerge(FSREM); if(r.changed.length){ toast13(T(r.mineNewer?'f2_merged':'f2_auto').replace('{b}',FSREM.by||'—')); reloadWhenIdle(); } if(r.mineNewer) fsSchedule(); renderSync(); }catch(e){ $('fs-status').textContent=T('fs_err'); } };
fsPush=async function(){ if(!FSDB||MYROLE==='view') return; try{ const at=Date.now(), ls=planData(), sent=store.get('fsent')||{}, h=s=>{ let x=0; for(let i=0;i<s.length;i++) x=(x*31+s.charCodeAt(i))|0; return x; }, parts=new Set(), now={};
    for(const [k,v] of Object.entries(ls)){ now[k]=h(v); if(sent[k]!==now[k]) parts.add(PART(k)); }
    const mt={}; for(const k in ls) if(MT[k]) mt[k]=MT[k];
    await FSDB.doc('family/plan').set({by:fsName(),dev:FS.dev,at,data:JSON.stringify(ls),mt:JSON.stringify(mt)}); FS.last=at; store.set('fs',FS); MTQUIET=true; store.set('fsent',now); MTQUIET=false;
    if(parts.size&&Object.keys(sent).length) FSDB.collection('famlog').doc(at+'-'+FS.dev).set({by:fsName(),dev:FS.dev,at,what:[...parts].slice(0,6)}).catch(()=>{});
    $('fs-status').textContent=T('fs_sent').replace('{t}',fsWhen(at)); }
  catch(e){ if(e&&e.code==='invalid_argument'){ FSRO=true; $('fs-status').textContent=T('fs_ro'); } else $('fs-status').textContent=T('fs_err'); } };
async function famJoin(){ if(!FSDB) return; try{ const me=MEMBERS.find(m=>m.dev===FS.dev), owner=MEMBERS.find(m=>m.role==='owner');
  const role=me?me.role:(owner?'edit':'owner'); if(!me||me.n!==fsName()||Date.now()-(me.at||0)>3600e3) await FSDB.collection('fam').doc(FS.dev).set({dev:FS.dev,n:fsName(),role,at:Date.now()}); }catch(e){} }
fsListen=function(){ if(!FSDB||FSUN) return;
  FSUN=FSDB.doc('family/plan').onSnapshot(s=>{ if(!s.exists){ FSREM=null; renderSync(); return; } const d=s.data(); if(!d||typeof d.data!=='string') return;
    FSREM={by:String(d.by||'').slice(0,30),dev:String(d.dev||''),at:+d.at||0,data:d.data,mt:typeof d.mt==='string'?d.mt:''};
    if(FS.on&&fsNewer()) fsApplyRemote(true); renderSync(); },()=>{ FSUN=null; });
  try{ FSUN2=FSDB.collection('fam').onSnapshot(q=>{ MEMBERS=[]; q.forEach(d=>{ const m=d.data()||{}; if(m.dev) MEMBERS.push({dev:String(m.dev).slice(0,20),n:String(m.n||'—').slice(0,30),role:['owner','edit','view'].includes(m.role)?m.role:'edit',at:+m.at||0}); });
    const me=MEMBERS.find(m=>m.dev===FS.dev); MYROLE=me?me.role:''; MTQUIET=true; store.set('role',MYROLE); MTQUIET=false; famRender(); if(!me) famJoin(); },()=>{}); }catch(e){}
  try{ FSUN3=FSDB.collection('famlog').orderBy('at','desc').limit(15).onSnapshot(q=>{ FLOG=[]; q.forEach(d=>{ const x=d.data()||{}; FLOG.push({by:String(x.by||'—').slice(0,30),at:+x.at||0,what:Array.isArray(x.what)?x.what.map(String).slice(0,6):[]}); }); famRender(); },()=>{}); }catch(e){} };
function famRender(){ if(!FSDB) return; $('fs-fam').hidden=!MEMBERS.length; $('fs-act').hidden=false; const R=T('f2_roles'), owner=MEMBERS.find(m=>m.role==='owner'), iOwn=MYROLE==='owner';
  $('f2-members').innerHTML=MEMBERS.sort((a,b)=>(a.role==='owner'?-1:0)-(b.role==='owner'?-1:0)||b.at-a.at).map(m=>`<div class="f2m"><span class="av" aria-hidden="true">${esc((m.n||'?').slice(0,1).toUpperCase())}</span><span><b>${esc(m.n)} ${m.dev===FS.dev?esc(T('f2_you')):''}</b><small>${esc(T('f2_seen').replace('{t}',fsWhen(m.at)))}</small></span>`+
    (iOwn&&m.role!=='owner'?`<select data-f2role="${esc(m.dev)}" aria-label="${esc(m.n)}"><option value="edit" ${m.role==='edit'?'selected':''}>${esc(R.edit)}</option><option value="view" ${m.role==='view'?'selected':''}>${esc(R.view)}</option></select>`:`<em>${esc(R[m.role])}</em>`)+`</div>`).join('');
  $('f2-role').textContent=MYROLE==='view'?T('f2_role_view').replace('{o}',owner?owner.n:'—'):MYROLE==='owner'?T('f2_role_owner'):MYROLE?T('f2_role_edit'):'';
  const P=T('f2_parts'); $('f2-log').innerHTML=FLOG.length?FLOG.map(x=>`<li><span class="av" aria-hidden="true">${esc(x.by.slice(0,1).toUpperCase())}</span><span>${esc(T('f2_changed').replace('{b}',x.by).replace('{w}',x.what.map(w=>P[w]||w).join(', ')))}<small>${esc(fsWhen(x.at))}</small></span></li>`).join(''):`<li class="hint">${esc(T('f2_act_none'))}</li>`;
  if(MYROLE==='view'){ $('fs-push').disabled=true; } }
const _rs13=renderSync; renderSync=function(){ _rs13(); try{ famRender(); }catch(e){} };

/* QR codes: make with qrcode-generator, read with the phone's BarcodeDetector or jsQR (unpacked only when needed) */
function qrSVG(text,ecc){ const q=qrcode(0,ecc||'M'); q.addData(text); q.make(); return q.createSvgTag({cellSize:4,margin:2,scalable:true}); }
async function readQR(file){ const bmp=await createImageBitmap(file), sc=Math.min(1,1600/Math.max(bmp.width,bmp.height)), c=document.createElement('canvas'); c.width=Math.round(bmp.width*sc); c.height=Math.round(bmp.height*sc); const g=c.getContext('2d'); g.drawImage(bmp,0,0,c.width,c.height);
  if('BarcodeDetector' in window){ try{ const r=await new BarcodeDetector({formats:['qr_code']}).detect(c); if(r&&r[0]) return r[0].rawValue; }catch(e){} }
  const d=g.getImageData(0,0,c.width,c.height); return qrDecode(d.data,c.width,c.height); }
// jsQR runs in a background worker (the page stays responsive); without workers, in the page itself
let QRSRC=null; async function qrSrc(){ if(!QRSRC){ const b=Uint8Array.from(atob(window.__JSQR_GZ),c=>c.charCodeAt(0)); QRSRC=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); } return QRSRC; }
async function qrDecode(data,w,h){ const src=await qrSrc();
  try{ return await new Promise((res,rej)=>{ const wk=new Worker(URL.createObjectURL(new Blob([src+';onmessage=e=>{ let r=null; try{ r=jsQR(e.data.d,e.data.w,e.data.h); }catch(x){} postMessage(r?r.data:null); }'],{type:'text/javascript'}))); const to=setTimeout(()=>{ wk.terminate(); res(null); },12000);
    wk.onmessage=e=>{ clearTimeout(to); wk.terminate(); res(e.data); }; wk.onerror=e=>{ clearTimeout(to); wk.terminate(); rej(e); }; wk.postMessage({d:data,w,h}); }); }
  catch(e){ if(!window.jsQR){ const s=document.createElement('script'); s.textContent=src; document.head.appendChild(s); } const r=window.jsQR(data,w,h); return r?r.data:null; } }
function shareAppRender(){ const u='https://robopoudel.github.io/thai-home-loan-planner/download.html'; if(!$('sh-qr').firstChild) $('sh-qr').innerHTML=qrSVG(u,'M'); }

/* ---------- updates: install the new APK from inside the app ---------- */
const _cu13=checkUpdate; checkUpdate=async function(manual){ await _cu13(manual); try{ const ab=window.AndroidBridge, u=$('upd'); if(!ab||!ab.installUpdate||u.hidden) return; const a=u.querySelector('a[href*="/releases/download/"]'); if(!a) return;
  const ver=(u.textContent.match(/\d+\.\d+\.\d+/)||[''])[0]; a.outerHTML=`<button class="btn solid" id="up-go" data-url="${esc(a.href)}" data-ver="${esc(ver)}">${esc(T('up_get'))}</button>`;
  const r=await fetch('https://api.github.com/repos/RoboPoudel/thai-home-loan-planner/releases/latest',{cache:'force-cache'}).then(x=>x.json()).catch(()=>null); const notes=r&&r.body?String(r.body).split(/\n---|\n\*\*Android/)[0].trim():'';
  if(notes) u.insertAdjacentHTML('beforeend',`<details class="upnotes"><summary>${esc(T('up_new'))}</summary><div>${esc(notes.replace(/[#*`]/g,'')).replace(/\n/g,'<br>')}</div></details>`); }catch(e){} };
window.__updProg=p=>{ const b=$('up-go'); if(b){ b.disabled=true; b.textContent=T('up_dl').replace('{p}',p); } };
window.__updDone=s=>{ const b=$('up-go'); if(b){ b.disabled=s==='ok'; b.textContent=T('up_get'); } const m={ok:'up_ok',perm:'up_perm',sig:'up_sig',net:'up_net'}[s]||'up_net'; toast13(T(m)); if(s==='sig'||s==='perm'){ const u=$('upd'); if(u&&!u.querySelector('.upmsg')) u.insertAdjacentHTML('beforeend',`<p class="upmsg">${esc(T(m))}</p>`); } };

/* ---------- widgets: next payment, debt-free countdown, today at home ---------- */
pushWidget=function(){ const ab=window.AndroidBridge; if(!ab||!ab.updateWidget||!window.__R) return; clearTimeout(wgT); wgT=setTimeout(()=>{ try{
  const d=progressData(), np=nextPayment(), days=np?dayDiff(np.date):null, c=cdData(), P=chPeople(), days7={};
  for(let i=0;i<7;i++){ const dt=new Date(); dt.setDate(dt.getDate()+i); const iso=dt.toISOString().slice(0,10), ym=iso.slice(0,7), day=+iso.slice(8,10), it=[];
    if(np&&np.date===iso) it.push(T('wg2_pay').replace('{x}',fm(np.amt)));
    BILLS.forEach(b=>{ if(+b.day===day&&billDue(b,ym)&&!((BPAY[ym]||{})[b.id]||{}).paid) it.push('💡 '+(b.n||T('bl_types')[b.type])+' '+fm(+(((BPAY[ym]||{})[b.id]||{}).a||b.amt||0))); });
    CHO.forEach(t=>{ if(t.n&&choreDue(t,iso)&&!CHD[t.id+'|'+iso]) it.push('🧹 '+t.n+' · '+(P[choreWho(t,iso)]||{}).n); });
    days7[iso]=it; }
  ab.updateWidget(JSON.stringify({name:curLoan().name,lbl:T('wg_next'),next:np?fdateISO(np.date):'–',amt:np?fm(np.amt)+' '+CURR:'',days:np?(days<=0?T('wg_today'):T('wg_in').replace('{n}',days)):'',nextISO:np?np.date:'',inTpl:T('wg_in'),todayTxt:T('wg_today'),paid:Math.round(d.paid*1000)/10,paidTxt:T('wg_paid').replace('{p}',pc(d.paid,0)),free:T('wg_free').replace('{d}',d.free),
    cd:{lbl:T('cd_to'),end:c.end,done:T('cd_done'),ymd:T('cd_ymd'),unit:T('cd_mleft'),on:T('cd_on').replace('{d}',fdateISO(c.end)),pct:Math.round(c.pct*1000)/1000},
    today:{title:T('wg2_today'),empty:T('wg2_empty'),more:T('wg2_more'),days:days7}}));
 }catch(e){} try{ watchPush(); }catch(e){} },800); };
const WGKEYS=/^(chores|chdone|chpeople|bills|bpay|act)$/;
const _ss13=store.set; store.set=function(k,v){ _ss13.call(store,k,v); if(WGKEYS.test(k)) pushWidget(); };

/* ---------- automatic backup: Android (a file in Google Drive), browser file, or Claude's Google Drive ---------- */
let AB2=store.get('ab2')||{}, ABKEY=null, ABBUSY=false;
const abSave=()=>{ MTQUIET=true; store.set('ab2',AB2); MTQUIET=false; };
const abMode=()=>{ const ab=window.AndroidBridge; if(ab&&ab.pickBackupFile) return 'android'; if(typeof MCP!=='undefined'&&MCP) return 'drive'; if(window.showSaveFilePicker&&window.indexedDB) return 'fs'; return ''; };
function kdb(){ return new Promise((res,rej)=>{ const r=indexedDB.open('thlp_keys',1); r.onupgradeneeded=()=>r.result.createObjectStore('k'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
async function kget(k){ try{ const d=await kdb(); return await new Promise(res=>{ const q=d.transaction('k').objectStore('k').get(k); q.onsuccess=()=>res(q.result||null); q.onerror=()=>res(null); }); }catch(e){ return null; } }
async function kput(k,v){ try{ const d=await kdb(); await new Promise(res=>{ const t=d.transaction('k','readwrite'); v==null?t.objectStore('k').delete(k):t.objectStore('k').put(v,k); t.oncomplete=res; t.onerror=res; }); }catch(e){} }
const u8b64=u=>{ let s=''; for(let i=0;i<u.length;i+=8192) s+=String.fromCharCode(...u.subarray(i,i+8192)); return btoa(s); };
const b64u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pwKey(pw,salt,extractable){ const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']); return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},!!extractable,['encrypt','decrypt']); }
async function gz(bytes,how){ return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(how==='un'?new DecompressionStream('gzip'):new CompressionStream('gzip'))).arrayBuffer()); }
async function abPack(text){ if(!AB2.enc) return text; if(!ABKEY) ABKEY=await kget('backup'); if(!ABKEY) return text; const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},ABKEY,await gz(new TextEncoder().encode(text)))); return JSON.stringify({app:'Home Loan Planner',enc:'aesgcm1',salt:AB2.salt,iv:u8b64(iv),data:u8b64(ct)}); }
const _rb13=restoreBackup; restoreBackup=async function(text){ let d=null; try{ d=JSON.parse(text); }catch(e){}
  if(d&&d.app==='Home Loan Planner'&&d.enc==='aesgcm1'){ const pw=prompt(T('ab2_pwask')); if(!pw) return; try{ const key=await pwKey(pw,b64u8(d.salt)); const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64u8(d.iv)},key,b64u8(d.data)); text=new TextDecoder().decode(await gz(new Uint8Array(pt),'un')); }catch(e){ $('bk-msg').textContent=T('ab2_pwbad'); return; } }
  return _rb13(text); };
async function abRun(manual){ const mode=AB2.mode; if(!mode||ABBUSY) return; ABBUSY=true; $('ab2-msg').textContent=T('ab2_saving');
  try{ const text=await abPack(await makeBackup()); let ok=false;
    if(mode==='android'){ ok=await new Promise(res=>{ window.__bkWritten=r=>res(!!r); try{ window.AndroidBridge.writeBackup(u8b64(new TextEncoder().encode(text))); }catch(e){ res(false); } setTimeout(()=>res(false),60000); }); }
    else if(mode==='fs'){ const h=await kget('fsh'); if(h){ let p=await h.queryPermission({mode:'readwrite'}); if(p!=='granted'&&manual) p=await h.requestPermission({mode:'readwrite'}); if(p==='granted'){ const w=await h.createWritable(); await w.write(text); await w.close(); ok=true; } else { $('ab2-msg').textContent=T('ab2_tap'); ABBUSY=false; return; } } }
    else if(mode==='drive'&&MCP){ const title='Home Loan Planner backup '+new Date().toISOString().slice(0,10)+(AB2.enc?'.hlpbak':'.json'); await MCP.callTool('Google Drive','create_file',{title,textContent:text,contentMimeType:'application/json',disableConversionToGoogleType:true}); ok=true; }
    if(ok){ AB2.last=Date.now(); AB2.err=0; } else AB2.err=1; abSave(); $('ab2-msg').textContent=T(ok?'ab2_saved':'ab2_fail');
  }catch(e){ AB2.err=1; abSave(); $('ab2-msg').textContent=T('ab2_fail'); } ABBUSY=false; abRender(); }
function abDue(){ if(!AB2.mode) return false; const every=(+AB2.every||(AB2.mode==='drive'?7:1))*864e5, changed=Math.max(0,...Object.values(MT))>(AB2.last||0); return changed&&Date.now()-(AB2.last||0)>=every-3600e3; }
function abRender(){ const mode=abMode(), st=$('ab2-state'); if(!st) return; $('ab2-pick').hidden=!mode; $('ab2-now').hidden=$('ab2-stop').hidden=!AB2.mode;
  $('ab2-every').value=String(AB2.every||(mode==='drive'?7:1));
  st.className='banner '+(AB2.mode?(AB2.err?'warn':'good'):''); st.textContent=AB2.mode?T('ab2_on').replace('{f}',AB2.label||T('ab2_drive'))+' '+(AB2.last?T('ab2_last').replace('{t}',fsWhen(AB2.last)):T('ab2_never'))+(AB2.enc?' '+T('ab2_lock'):''):T('ab2_off');
  $('ab2-how').textContent=(mode==='android'?T('ab2_how_android')+' '+T('ab2_phone'):mode==='fs'?T('ab2_how_fs'):mode==='drive'?T('ab2_how_drive'):T('ab2_how_none'));
  if(mode==='android'&&AB2.mode==='android'){ try{ const l=window.AndroidBridge.backupTarget(); if(l&&l!==AB2.label){ AB2.label=l; abSave(); } if(!l){ AB2.mode=''; abSave(); } }catch(e){} } }
window.__bkPicked=name=>{ if(name){ AB2.mode='android'; AB2.label=name; AB2.every=AB2.every||1; abSave(); abRun(true); } abRender(); };
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden'&&abDue()) abRun(false); });
setTimeout(()=>{ if(abDue()) abRun(false); },8000);

/* ---------- wiring ---------- */
const _v13r=renderV4; renderV4=function(){ _v13r(); const v=curView(); try{ if(v==='backup') abRender(); if(v==='install') shareAppRender(); if(v==='sync') famRender(); }catch(e){ console.error(e); } };
document.addEventListener('change',async e=>{ const t=e.target;
  if(t.id==='ab2-every'){ AB2.every=+t.value; abSave(); return; }
  if(t.dataset&&t.dataset.f2role&&FSDB&&MYROLE==='owner'){ const m=MEMBERS.find(x=>x.dev===t.dataset.f2role); if(m) FSDB.collection('fam').doc(m.dev).set(Object.assign({},m,{role:t.value==='view'?'view':'edit'})).catch(()=>{}); return; }
  if(t.id==='f2-scan'&&t.files&&t.files[0]){ const m=$('f2-msg'); m.textContent=T('f2_reading'); try{ const txt=await readQR(t.files[0]); t.value=''; if(!txt){ m.textContent=T('f2_noqr'); return; } if(!/#import=/.test(txt)){ m.textContent=T('f2_notplan'); return; } m.textContent=''; $('fs-in').value=txt; $('fs-imp').click(); }catch(err){ m.textContent=T('f2_noqr'); } return; } },true);
document.addEventListener('click',async e=>{ const t=e.target.closest('button,a,[data-hp]')||e.target;
  if(t.dataset&&t.dataset.hp!=null){ const i=+t.dataset.hp; hpAsk(T('hp_chips')[i],i); return; }
  if(t.id==='hp-read'){ if(HPLAST) vaSpeak(HPLAST); return; }
  if(t.id==='hp-more'){ $('vadlg').close(); location.hash='#advisor'; return; }
  if(t.dataset&&t.dataset.hpgo){ $('vadlg').close(); return; }
  if(t.dataset&&t.dataset.q==='wg'){ e.stopImmediatePropagation(); e.preventDefault(); $('wg-msg').textContent=''; $('wgdlg').showModal(); return; }
  if(t.dataset&&t.dataset.wg){ const ab=window.AndroidBridge; let ok=false; try{ ok=ab&&ab.pinWidgetKind?ab.pinWidgetKind(t.dataset.wg):(t.dataset.wg==='loan'&&ab&&ab.pinWidget?ab.pinWidget():false); }catch(err){} $('wg-msg').textContent=T(ok?'wg2_ok':'wg2_manual'); if(ok) pushWidget(); return; }
  if(t.id==='up-go'){ try{ if(window.AndroidBridge.installUpdate(t.dataset.url,t.dataset.ver)){ t.disabled=true; t.textContent=T('up_dl').replace('{p}',0); } }catch(err){} return; }
  if(t.id==='f2-show'){ const m=$('f2-msg'), box=$('f2-qr'); const code=await packCode({app:'HLP',v:1,by:fsName(),at:Date.now(),ls:planData()}), link=SITE_URL+'#import='+code;
    if(link.length>2300){ box.hidden=true; m.textContent=T('f2_big').replace('{n}',Math.round(link.length/1024)); return; } box.innerHTML=qrSVG(link,'L'); box.hidden=false; m.textContent=T('f2_qr_ok'); return; }
  if(t.id==='sh-share'){ const u=$('sh-link').href; try{ if(navigator.share){ await navigator.share({title:'Home Loan Planner',text:T('sh_text'),url:u}); return; } }catch(err){ return; } try{ await copyText(u); toast13(T('lt_copied')); }catch(err){} return; }
  if(t.id==='ab2-pick'){ const mode=abMode(); $('ab2-msg').textContent='';
    if(mode==='android'){ window.AndroidBridge.pickBackupFile('Home Loan Planner backup.hlpbak'); return; }
    if(mode==='drive'){ AB2.mode='drive'; AB2.label=T('ab2_drive'); AB2.every=AB2.every||7; abSave(); abRun(true); return; }
    if(mode==='fs'){ try{ const h=await window.showSaveFilePicker({suggestedName:'Home Loan Planner backup.hlpbak'}); await kput('fsh',h); AB2.mode='fs'; AB2.label=h.name; AB2.every=AB2.every||1; abSave(); abRun(true); }catch(err){} return; } return; }
  if(t.id==='ab2-now'){ abRun(true); return; }
  if(t.id==='ab2-stop'){ if(AB2.mode==='android') try{ window.AndroidBridge.clearBackupTarget(); }catch(err){} if(AB2.mode==='fs') kput('fsh',null); AB2.mode=''; AB2.label=''; abSave(); abRender(); return; }
  if(t.id==='ab2-setpw'){ const pw=$('ab2-pw').value; $('ab2-pw').value='';
    if(!pw){ AB2.enc=false; delete AB2.salt; ABKEY=null; await kput('backup',null); abSave(); $('ab2-msg').textContent=T('ab2_pwoff'); abRender(); return; }
    const salt=crypto.getRandomValues(new Uint8Array(16)); ABKEY=await pwKey(pw,salt,false); await kput('backup',ABKEY); AB2.enc=true; AB2.salt=u8b64(salt); abSave(); $('ab2-msg').textContent=T('ab2_pwset'); abRender(); return; } },true);
(function(){ const f=$('bk-file'); if(f) f.accept='.json,.hlpbak,application/json,application/octet-stream'; const fab=$('va-fab'); if(fab){ fab.textContent='✦'; fab.setAttribute('aria-label',T('hp_h')); fab.title=T('hp_h'); } uiInit(); })();
