
/* ---------- tiny .xlsx reader/writer (zip + cell XML), no libraries ---------- */
const XL={};
(function(){
  const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
  function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
  async function pipe(bytes,stream){ const s=new Blob([bytes]).stream().pipeThrough(stream); return new Uint8Array(await new Response(s).arrayBuffer()); }
  const inflate=b=>pipe(b,new DecompressionStream('deflate-raw'));
  const deflate=b=>pipe(b,new CompressionStream('deflate-raw'));
  XL.unzip=function(buf){
    const b=new Uint8Array(buf), v=new DataView(b.buffer,b.byteOffset,b.byteLength); let e=b.length-22;
    while(e>=0&&v.getUint32(e,true)!==0x06054b50) e--; if(e<0) throw new Error('not a zip');
    const cnt=v.getUint16(e+10,true); let p=v.getUint32(e+16,true); const out=[];
    for(let i=0;i<cnt;i++){
      if(v.getUint32(p,true)!==0x02014b50) throw new Error('bad zip');
      const method=v.getUint16(p+10,true),crc=v.getUint32(p+16,true),csize=v.getUint32(p+20,true),usize=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),el=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lho=v.getUint32(p+42,true);
      const name=new TextDecoder().decode(b.subarray(p+46,p+46+nl));
      const ds=lho+30+v.getUint16(lho+26,true)+v.getUint16(lho+28,true);
      out.push({name,method,crc,csize,usize,raw:b.subarray(ds,ds+csize)}); p+=46+nl+el+cl;
    }
    return out;
  };
  XL.read=async function(ent){ const d=ent.method===0?ent.raw:await inflate(ent.raw); return new TextDecoder().decode(d); };
  XL.zip=async function(entries){ // entries: {name, raw,method,crc,csize,usize} unchanged, or {name, text} changed
    const parts=[], cd=[]; let off=0; const enc=new TextEncoder();
    for(const en of entries){
      let method=en.method,crc=en.crc,csize=en.csize,usize=en.usize,data=en.raw;
      if(en.text!=null){ const u=enc.encode(en.text); crc=crc32(u); usize=u.length;
        if(typeof CompressionStream!=='undefined'){ data=await deflate(u); method=8; } else { data=u; method=0; } csize=data.length; }
      const nm=enc.encode(en.name), h=new Uint8Array(30+nm.length), hv=new DataView(h.buffer);
      hv.setUint32(0,0x04034b50,true);hv.setUint16(4,20,true);hv.setUint16(6,0,true);hv.setUint16(8,method,true);hv.setUint32(14,crc,true);hv.setUint32(18,csize,true);hv.setUint32(22,usize,true);hv.setUint16(26,nm.length,true);h.set(nm,30);
      const c=new Uint8Array(46+nm.length), cv=new DataView(c.buffer);
      cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(10,method,true);cv.setUint32(16,crc,true);cv.setUint32(20,csize,true);cv.setUint32(24,usize,true);cv.setUint16(28,nm.length,true);cv.setUint32(42,off,true);c.set(nm,46);
      parts.push(h,data); cd.push(c); off+=h.length+data.length;
    }
    const cdSize=cd.reduce((s,x)=>s+x.length,0), end=new Uint8Array(22), ev=new DataView(end.buffer);
    ev.setUint32(0,0x06054b50,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);ev.setUint32(12,cdSize,true);ev.setUint32(16,off,true);
    return new Blob([...parts,...cd,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  };
  const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
  const encx=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  XL.sheetPaths=function(wbXml,relsXml){ const rel={}; relsXml.replace(/<Relationship\b[^>]*>/g,t=>{const id=/Id="([^"]+)"/.exec(t),tg=/Target="([^"]+)"/.exec(t); if(id&&tg) rel[id[1]]=tg[1];});
    const m={}; wbXml.replace(/<sheet\b[^>]*>/g,t=>{const n=/name="([^"]+)"/.exec(t),r=/r:id="([^"]+)"/.exec(t); if(n&&r&&rel[r[1]]){ const tg=rel[r[1]]; m[dec(n[1])]=tg.startsWith('/')?tg.slice(1):'xl/'+tg; }}); return m; };
  XL.sharedStrings=function(x){ if(!x) return []; const out=[]; x.replace(/<si>([\s\S]*?)<\/si>/g,(a,si)=>{ let s=''; si.replace(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g,(b,t)=>{s+=t;}); out.push(dec(s)); }); return out; };
  function cellRe(ref){ return new RegExp('<c r="'+ref+'"(?:\\s[^>]*?)?(?:/>|>([\\s\\S]*?)</c>)'); }
  XL.getCell=function(xml,ref,ss){ const m=cellRe(ref).exec(xml); if(!m) return null; const tag=m[0], t=(/\st="([^"]+)"/.exec(tag.slice(0,tag.indexOf('>')))||[])[1], inner=m[1]||'';
    const v=(/<v>([\s\S]*?)<\/v>/.exec(inner)||[])[1];
    if(t==='s') return v!=null?ss[+v]:null; if(t==='inlineStr'){ let s=''; inner.replace(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g,(a,x)=>{s+=x;}); return dec(s); }
    if(t==='str'||t==='e') return v!=null?dec(v):null; if(t==='b') return v==='1'; return v!=null&&v!==''?parseFloat(v):null; };
  const colN=c=>c.split('').reduce((s,ch)=>s*26+ch.charCodeAt(0)-64,0);
  XL.setCell=function(xml,ref,val){
    const m=cellRe(ref).exec(xml); let s='';
    if(m){ const sm=/\ss="(\d+)"/.exec(m[0].slice(0,m[0].indexOf('>'))); if(sm) s=' s="'+sm[1]+'"'; }
    const cell=val==null||val===''?`<c r="${ref}"${s}/>`:typeof val==='number'?`<c r="${ref}"${s}><v>${val}</v></c>`:`<c r="${ref}"${s} t="inlineStr"><is><t>${encx(val)}</t></is></c>`;
    if(m) return xml.slice(0,m.index)+cell+xml.slice(m.index+m[0].length);
    const [,col,row]=/^([A-Z]+)(\d+)$/.exec(ref), rm=new RegExp('<row r="'+row+'"[^>]*?(?:/>|>([\\s\\S]*?)</row>)').exec(xml);
    if(!rm) throw new Error('row '+row+' missing');
    if(rm[0].endsWith('/>')){ const open=rm[0].slice(0,-2)+'>'; return xml.slice(0,rm.index)+open+cell+'</row>'+xml.slice(rm.index+rm[0].length); }
    const open=rm[0].indexOf('>')+1, body=rm[1]; let pos=body.length; const cre=/<c r="([A-Z]+)\d+"/g; let c;
    while((c=cre.exec(body))){ if(colN(c[1])>colN(col)){ pos=c.index; break; } }
    const start=rm.index+open; return xml.slice(0,start+pos)+cell+xml.slice(start+pos);
  };
  XL.stripCached=x=>x.replace(/(<c\b[^>]*>)(<f\b[^>]*\/>|<f\b[^>]*>[\s\S]*?<\/f>)<v>[\s\S]*?<\/v>/g,(a,c,f)=>c.replace(/\st="[^"]*"/,'')+f);
  XL.fullCalc=x=>/<calcPr\b/.test(x)?x.replace(/<calcPr\b([^>]*?)\/?>/,(a,at)=>'<calcPr'+at.replace(/\sfullCalcOnLoad="[^"]*"/,'')+' fullCalcOnLoad="1"/>'):x.replace('</workbook>','<calcPr fullCalcOnLoad="1"/></workbook>');
  XL.serialToISO=n=>new Date(Date.UTC(1899,11,30)+Math.round(n)*864e5).toISOString().slice(0,10);
  XL.isoToSerial=s=>{const [y,m,d]=s.split('-').map(Number); return Math.round((Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5);};
  /* the planner's input cells */
  XL.MAP={calc:'Calculator',aff:'Affordability',cost:'Costs & Tax',dash:'Dashboard'};
  XL.LANGS={en:'English',th:'ไทย',my:'မြန်မာ',ne:'नेपाली',hi:'हिन्दी',vi:'Tiếng Việt',zh:'中文',ja:'日本語'};
  const XT={amount:'Fixed amount',pinst:'% of installment',pbal:'% of balance'}, XF={every:'Every installment',yearly:'Once a year (year-end)'};
  /* workbook -> plain object of web inputs */
  XL.importPlan=async function(buf){
    const z=XL.unzip(buf), get=async n=>{const e=z.find(x=>x.name===n); return e?XL.read(e):null;};
    const paths=XL.sheetPaths(await get('xl/workbook.xml'),await get('xl/_rels/workbook.xml.rels')), ss=XL.sharedStrings(await get('xl/sharedStrings.xml'));
    if(!paths.Calculator) throw new Error('no Calculator sheet – is this the Mortgage Planner?');
    const sh={}; for(const k in XL.MAP) sh[k]=paths[XL.MAP[k]]?await get(paths[XL.MAP[k]]):'';
    const g=(k,ref)=>sh[k]?XL.getCell(sh[k],ref,ss):null, o={};
    const num=(k,ref,f)=>{const v=g(k,ref); return typeof v==='number'?(f?f(v):v):undefined;};
    o.price=num('calc','C11'); o.down=num('calc','C12'); o.years=num('calc','C15'); o.ppy=num('calc','C16');
    const fd=num('calc','C18'); if(fd!=null) o.start=XL.serialToISO(fd).slice(0,7);
    const rt=g('calc','F11'), src=g('calc','I12');
    if(rt==='Fixed'){ o.rmode='fixed'; o.frate=num('calc','F12',v=>+(v*100).toFixed(4)); }
    else if(src&&src!=='My own schedule'){ o.rmode='bank'; o.bankName=src; }
    else { o.rmode='steps'; o.steps=[]; for(let r=15;r<=34;r++){ const f=num('calc','F'+r), h=num('calc','H'+r); if(f!=null&&h!=null) o.steps.push({from:f,rate:+(h*100).toFixed(4)}); } }
    const xt=g('calc','C23'), xf=g('calc','C24'); o.xtype=Object.keys(XT).find(k=>XT[k]===xt)||'amount'; o.xfreq=Object.keys(XF).find(k=>XF[k]===xf)||'every';
    o.xval=o.xtype==='amount'?num('calc','C25'):num('calc','C26',v=>+(v*100).toFixed(4)); o.lump=num('calc','C28'); o.lumpat=num('calc','C29');
    o.inc=num('aff','C14'); o.coinc=num('aff','C15'); o.debts=num('aff','C16'); o.dsr=num('aff','C17',v=>+(v*100).toFixed(2)); o.trate=num('aff','C18',v=>+(v*100).toFixed(3)); o.living=num('aff','C19');
    o.apprais=num('cost','C13'); const td=num('cost','C14'); if(td!=null) o.tdate=XL.serialToISO(td);
    const th=g('cost','C15'); if(th==='Yes'||th==='No') o.thai=th==='Yes'?'yes':'no'; o.share=num('cost','C16',v=>+(v*100).toFixed(2));
    const one=['C17','C18','C19','C20'].map(r=>num('cost',r)||0), yr=['C31','C32','C33','C34'].map(r=>num('cost',r)||0);
    o.other1=one.reduce((a,b)=>a+b,0); o.yearly=yr.reduce((a,b)=>a+b,0); o.taxinc=num('cost','C40'); o.borrowers=num('cost','C41');
    const lg=g('dash','A22'); o.lang=Object.keys(XL.LANGS).find(k=>XL.LANGS[k]===lg);
    return o;
  };
  /* write web inputs (same shape as importPlan's result) into the workbook; returns a Blob */
  XL.exportPlan=async function(buf,o){
    const z=XL.unzip(buf), get=async n=>{const e=z.find(x=>x.name===n); return e?XL.read(e):null;};
    const paths=XL.sheetPaths(await get('xl/workbook.xml'),await get('xl/_rels/workbook.xml.rels')), ss=XL.sharedStrings(await get('xl/sharedStrings.xml'));
    if(!paths.Calculator) throw new Error('no Calculator sheet – is this the Mortgage Planner?');
    const changed={}; const sheet=async k=>{ const p=paths[XL.MAP[k]]; if(!p) return null; if(changed[p]==null) changed[p]=await get(p); return p; };
    const set=async(k,ref,val)=>{ const p=await sheet(k); if(p&&val!==undefined) changed[p]=XL.setCell(changed[p],ref,val); };
    const cur=async(k,ref)=>{ const p=await sheet(k); return p?XL.getCell(changed[p],ref,ss):null; };
    await set('calc','C11',o.price); await set('calc','C12',o.down); await set('calc','C15',o.years); await set('calc','C16',12);
    if(o.start) await set('calc','C18',XL.isoToSerial(o.start+'-01'));
    if(o.rmode==='fixed'){ await set('calc','F11','Fixed'); await set('calc','F12',o.frate/100); }
    else { await set('calc','F11','Variable'); await set('calc','I12',o.rmode==='bank'?o.bankName:'My own schedule');
      if(o.rmode==='steps'){ const st=[...o.steps].sort((a,b)=>a.from-b.from).slice(0,20);
        for(let i=0;i<20;i++){ const r=15+i, s=st[i]; await set('calc','E'+r,s?(s.from===1?'Start':'Year '+s.from):null); await set('calc','F'+r,s?s.from:null); await set('calc','H'+r,s?s.rate/100:null); } } }
    await set('calc','C23',XT[o.xtype]); await set('calc','C24',XF[o.xfreq]);
    if(o.xtype==='amount') await set('calc','C25',o.xval); else await set('calc','C26',o.xval/100);
    await set('calc','C28',o.lump); await set('calc','C29',o.lumpat);
    await set('aff','C14',o.inc); await set('aff','C15',o.coinc); await set('aff','C16',o.debts); await set('aff','C17',o.dsr/100); await set('aff','C18',o.trate/100); await set('aff','C19',o.living);
    await set('cost','C13',o.apprais); if(o.tdate) await set('cost','C14',XL.isoToSerial(o.tdate)); await set('cost','C15',o.thai==='yes'?'Yes':'No'); await set('cost','C16',o.share/100);
    const fit=async(rows,total)=>{ const vals=[]; for(const r of rows){ const v=await cur('cost',r); vals.push(typeof v==='number'?v:0); }
      if(Math.abs(vals.reduce((a,b)=>a+b,0)-total)<0.5) return; const rest=vals.slice(0,-1).reduce((a,b)=>a+b,0);
      if(total>=rest) await set('cost',rows[rows.length-1],total-rest); else { await set('cost',rows[0],total); for(const r of rows.slice(1)) await set('cost',r,0); } };
    await fit(['C17','C18','C19','C20'],o.other1); await fit(['C31','C32','C33','C34'],o.yearly);
    await set('cost','C40',o.taxinc); await set('cost','C41',o.borrowers);
    if(o.lang&&XL.LANGS[o.lang]) await set('dash','A22',XL.LANGS[o.lang]);
    const ent=[];
    for(const e of z){
      if(changed[e.name]!=null) ent.push({name:e.name,text:XL.stripCached(changed[e.name])});
      else if(e.name.startsWith('xl/worksheets/sheet')) ent.push({name:e.name,text:XL.stripCached(await XL.read(e))});
      else if(e.name==='xl/workbook.xml') ent.push({name:e.name,text:XL.fullCalc(await XL.read(e))});
      else if(e.name==='xl/calcChain.xml') continue;
      else ent.push(e);
    }
    // calcChain removed: drop its content-type / relationship entries
    for(const x of ent){ if(x.name==='[Content_Types].xml'){ x.text=(x.text!=null?x.text:await XL.read(x)).replace(/<Override[^>]*calcChain[^>]*\/>/,''); delete x.raw; }
      if(x.name==='xl/_rels/workbook.xml.rels'){ x.text=(x.text!=null?x.text:await XL.read(x)).replace(/<Relationship[^>]*calcChain[^>]*\/>/,''); delete x.raw; } }
    return XL.zip(ent);
  };
})();
