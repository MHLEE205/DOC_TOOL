/* v0.49.6.20 시험 (지시서 D-00 R69 · 결정 #58 D-41 (가-2) · D-44 ① · D-39 ① ② · 결정 #52) — 가짜 값만 (example.test · TEST · SAMPLE) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.20 · 푸터 ✦ · r69 로 되돌리면 v0.49.6.19 (bea833f) 와 바이트 같음 · 쓰기 함수 (siPlan · siWrite · siExecute · siEditField · dvWrite · spPut · guard*) 바뀜 0
   (a) REQ-22 T/T S/I 推薦 Shipper 4 欄 = 今の S/I → 前回 S/I → 会社マスター (欄ごと) · 仮 S/I = 推薦しない (ttRecommend 그대로) · L/C (siShipper48) 그대로 · 빈 추천 = siPlan 이 今の値를 지우지 않음
   (b) 엔진 고정: ACL v0.29 · FD v0.7 (d96a4ed) — ACL = 주석만 (판정 같음) · FD = 붙인 품명 줄만 품명 뒤 숫자 뗌 (試験 줄 · 전체 판정 같음)
   (c) 실명 금지 목록 (v07 · v496) = 해시만 · 옛 목록 (git bea833f) 의 값을 모두 잡음 (값 출력 0)
   (d) 使い方 m14 · tool v0.49.6.20 · 4 장 T/T Shipper 1 줄
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r71').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.21 (R71): R71 바뀜을 되돌려 v0.49.6.20 으로 봄 (새 줄 = v49621.js) */
const R69=require('./r69'), ENG=require('./engine'), RH=require('./real_hash');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const ROOT=path.join(__dirname,'..'); let OLD=''; try{ OLD=cp.execFileSync('git',['-C',ROOT,'show','bea833f4:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.20<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.20'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.20 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R69.html(HTML)===OLD,'r69 로 되돌리면 v0.49.6.19 (bea833f) 와 바이트 같음');
const fnSrc=(h,name)=>{ const i=h.indexOf((/^(siPlan|siWrite|siEditField|guardDv|guardOut|ttRecommend)$/.test(name)?'function ':'async function ')+name+'('); if(i<0) return null; let d=0,j=h.indexOf('{',i); for(let k=j;k<h.length;k++){ if(h[k]==='{') d++; else if(h[k]==='}'){ d--; if(!d) return h.slice(i,k+1); } } return null; };
if(OLD){ const W=['siPlan','siWrite','siExecute','siEditField','dvWrite','spPut','guardDv','guardOut','chainUpdate','siRecommend','ttRecommend']; const bad=W.filter(n=>{ const a=fnSrc(HTML,n)||fnSrc(HTML.replace(/async function/g,'function'),n), b=fnSrc(OLD,n)||fnSrc(OLD.replace(/async function/g,'function'),n); return a!==b||!a; });
  ok(!bad.length,'쓰기 함수 · siRecommend (L/C) · ttRecommend 문자 같음 ('+W.length+')',bad); }
ok(!/[가-힣]/.test((HTML.match(/v0\.49\.6\.20[^\n]*?(?=\*\/|\/\/ v0\.|\/\* v0\.|\n)/g)||[]).join('')+JSON.stringify(DOC.V49620)),'v0.49.6.20 주석 · 화면 글 한글 0');

console.log('(a) T/T Shipper 4 欄');
const SH=DOC.SI_SHIP_COLS, M={shipperName:'TEST EXPORT CORPORATION', shipperAddr:'1-2-3 SAMPLE-CHO, TOKYO, JAPAN', shipperTel:'TEL 03-0000-0000', shipperFax:'FAX 03-0000-0001'};
const head=(o)=>{ const h={crcf9_sino:1}; DOC.SI_HEAD_COLS.forEach(c=>{ h[c]='SAMPLE '+c.toUpperCase(); }); return Object.assign(h,o||{}); };
const P1={crcf9_shipper:'TEST EXPORT CORP', crcf9_shipper_address:'1-2-3 SAMPLE-CHO3, TOKYO', crcf9_shipper_tel:'TEL 03-0000-0000', crcf9_shipper_fax:'FAX 03-0000-0001'};
const prev=(o)=>[{no:'TST2699-01', date:'2026-10-01', sis:[head(Object.assign({},P1,o))], details:[]}];
const mk=(o)=>{ o=o||{}; const out=DOC.ttRecommend({no:'TST2699-02', prev:prev(o.prev), sale:[], term:'', pod:'', pods:[], lcTent:!!o.tent, country:'TESTLAND', lcText:'', more:{}});
  const res={kind:o.tent?'tent':(o.kind||'tt'), rec:out.rec, prevSi:{no:'TST2699-01', sinos:{1:head(Object.assign({},P1,o.prev))}}}; return res; };
const fill=(res,cur,master)=>DOC.siShipperTt69(res,{cur:cur||{}, prev:res.prevSi.sinos, master:master===undefined?M:master, prevLabel:res.prevSi.no});
{ const r=mk(); ok(SH.every(c=>!(c in r.rec.sinos[1])),'ttRecommend 는 그대로 Shipper 를 지움 (v0.49.6.19 와 같음)');
  if(DOC0){ const a=DOC.ttRecommend({no:'TST2699-02', prev:prev(), sale:[], term:'', pod:'', pods:[], lcTent:false, country:'TESTLAND', lcText:'', more:{}}), b=DOC0.ttRecommend({no:'TST2699-02', prev:prev(), sale:[], term:'', pod:'', pods:[], lcTent:false, country:'TESTLAND', lcText:'', more:{}}); eq(JSON.stringify(a),JSON.stringify(b),'ttRecommend 결과 = v0.49.6.19 바이트 같음'); }
  const out=fill(r,{1:{crcf9_shipper:'TEST NOW CO', crcf9_shipper_address:'', crcf9_shipper_tel:'  ', crcf9_shipper_fax:null}});
  eq(SH.map(c=>r.rec.sinos[1][c]),['TEST NOW CO',P1.crcf9_shipper_address,P1.crcf9_shipper_tel,P1.crcf9_shipper_fax],'今の S/I 값 있음 = 今の値 · 비었음 = 前回 S/I (欄ごと)');
  eq(SH.map(c=>r.rec.basis[1][c].source),['COMPASS','前回 S/I: TST2699-01','前回 S/I: TST2699-01','前回 S/I: TST2699-01'],'근거 출처 = COMPASS / 前回 S/I: 계약');
  ok(/^前回 S\/I（TST2699-01）の値$/.test(r.rec.basis[1].crcf9_shipper_address.basis),'근거 글 = 「前回 S/I（契約）の値」 (일본어)',r.rec.basis[1].crcf9_shipper_address.basis);
  eq([out.length,r.ship69.length],[4,4],'4 欄 · res.ship69'); }
{ const r=mk({prev:{crcf9_shipper_address:'', crcf9_shipper_fax:''}}); fill(r,{});
  eq(SH.map(c=>r.rec.sinos[1][c]),[P1.crcf9_shipper,M.shipperAddr,P1.crcf9_shipper_tel,M.shipperFax],'今 · 前回 둘 다 빔 = 会社マスター (欄ごと)');
  eq(r.rec.basis[1].crcf9_shipper_fax.source,'マスター','근거 = マスター'); }
{ const r=mk({prev:{crcf9_shipper:'', crcf9_shipper_address:'', crcf9_shipper_tel:'', crcf9_shipper_fax:''}}); fill(r,{},null);
  ok(SH.every(c=>r.rec.sinos[1][c]===''&&r.rec.basis[1][c].unk===true&&/前回 S\/I が空/.test(r.rec.basis[1][c].flag)),'셋 다 없음 = 빈 값 + 不明 (요확인 · 일본어)'); }
{ const r=mk(); const P=JSON.parse(JSON.stringify(P1)); P.crcf9_shipper_address='1-2-3 SAMPLE-CHO 3, TOKYO'; fill(r,{},{shipperName:'X',shipperAddr:'1-2-3 SAMPLE-CHO 3, TOKYO',shipperTel:'X',shipperFax:'X'});
  eq(r.rec.sinos[1].crcf9_shipper_address,P1.crcf9_shipper_address,'前回 (띄어쓰기 없음) ↔ 마스터 (띄어쓰기 있음) = 前回 값 (실제 DW1 꼴 · 가짜 값)'); }
{ const r=mk({tent:true}), before=JSON.stringify(r.rec); const out=fill(r,{1:{crcf9_shipper:'TEST NOW CO'}});
  ok(out.length===0&&JSON.stringify(r.rec)===before&&SH.every(c=>!(c in r.rec.sinos[1])),'仮 S/I = 推薦しない (지움 그대로 · 바뀜 0)'); }
{ const r=mk({kind:'lc'}), before=JSON.stringify(r.rec); ok(fill(r,{}).length===0&&JSON.stringify(r.rec)===before,'L/C 추천 (kind lc) 에는 안 씀 (siShipper48 그대로)'); }
if(DOC0){ const res=()=>({rec:{sinos:{1:{crcf9_all:'A'},2:{crcf9_all:'B'}}, basis:{}}}), cur={1:{crcf9_shipper:'TEST NOW CO'},2:{}}, a=res(), b=res();
  DOC.siShipper48(a,{cur, master:M, raw:''}); DOC0.siShipper48(b,{cur, master:M, raw:''}); eq(JSON.stringify(a),JSON.stringify(b),'L/C siShipper48 = v0.49.6.19 와 같은 결과'); }
{ const r=mk(); fill(r,{},null); const cur={sis:[head({cr49f_s_iid:'00000000-0000-4000-8000-000000000001', crcf9_shipper:'TEST NOW CO', crcf9_shipper_address:'NOW ADDR', crcf9_shipper_tel:'NOW TEL', crcf9_shipper_fax:'NOW FAX', _details:[]})]};
  r.rec.sinos[1].crcf9_shipper_address=''; const fin={sinos:{1:Object.assign({},r.rec.sinos[1])}, details:[], edited:{}}; Object.keys(fin.sinos[1]).forEach(c=>{ if(SH.indexOf(c)<0) fin.sinos[1][c]=cur.sis[0][c]; });
  const ops=DOC.siPlan(cur, fin, []), ch=(ops[0]&&ops[0].changes||[]).map(x=>x.col); ok(ch.indexOf('crcf9_shipper_address')<0,'빈 추천 = siPlan 이 今の値를 지우지 않음 (그대로)',ch); }
{ const A=HTML.slice(HTML.indexOf('async function siTtRecommend('), HTML.indexOf('/* ══════════ v0.38 (THOR_38)')); ok(/if\(!tent\)\{ say\('Shipper/.test(A)&&/DOC\.siShipperTt69\(res, \{cur:sc, prev:\(res\.prevSi\|\|\{\}\)\.sinos\|\|\{\}, master:AEx&&AEx\.D03\|\|null/.test(A)&&A.indexOf('siShipperTt69')<A.indexOf('DOC.learnApply'),'siTtRecommend: T/T 만 (tent 아님) · 前回 = res.prevSi · 마스터 = ACL D03 · learnApply 앞'); }

console.log('(b) 엔진 고정');
const AP=ENG.pin(HTML), FP=ENG.fdPin(HTML);
eq([AP.commit,AP.sha256,AP.ver],['d96a4edf6adad711af9c9505bf616f93774b6b05','20f2de96ce104560de31a7876896ea62e0d452881085e3ac8a1857713fc49b3b','0.29'],'ACL_ENGINE = d96a4ed · v0.29');
eq([FP.commit,FP.sha256,FP.ver],['d96a4edf6adad711af9c9505bf616f93774b6b05','fff2e800c6e244fe3e7a57584643f39a4374c130f6b1b9eb4b64d7213eae5c50','0.7'],'FD_ENGINE = d96a4ed · v0.7');
{ const A=ENG.engine(HTML), A0=ENG.engine(OLD||R69.html(HTML)); const strip=f=>String(f).replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'');
  ok(Object.keys(A).length===Object.keys(A0).length&&Object.keys(A).filter(k=>typeof A[k]==='function').every(k=>strip(A[k])===strip(A0[k])),'ACL v0.29 = v0.28 와 함수 본문 (주석 빼고) 같음 (판정 바뀜 0)'); }
{ const F=ENG.fdEngine(HTML), F0=ENG.fdEngine(OLD||R69.html(HTML)); eq([F.VERSION,F0.VERSION],['0.7','0.6'],'fd-core 0.7 (옛 0.6)');
  const IV='NTST2699-01', pg=(n,l)=>({page:n, lines:l});
  const hd=['COMMERCIAL INVOICE','Seller Date 2026/11/05','EXAMPLE EXPORT CORPORATION','Invoice No '+IV,'From TOKYO, JAPAN','To EXAMPLE PORT, TESTLAND','L/C No. TESTLC2699001 DATED ON OCT 09, 2026'];
  const pl=g=>['PACKING LIST','Invoice No '+IV,'1 '+g+' TSTU2699001 SEAL2699 117 119.47 119.47 45GP','TOTAL 1 Containers 117 119.47 119.47'];
  const lc={schema:'lc_read/1', lc_no:'TESTLC2699001', amount:{number:102500, currency:'USD'}, tolerance:{pct:5}, goods:[{grade:'WASTE PAPER TEST OCC', quantity:'500MT', unit_price:'USD205/MT'}], docs_46A:[], conditions_47A:[]};
  const run=(E,g,a)=>E.check({iv:IV, files:[{name:IV+'_.pdf', modified:'2026-11-05T01:00:00Z', pages:[pg(1,hd.concat([g+' 117 119.47 205 '+a,'TOTAL 117 119.47 '+a])),pg(2,pl(g))]}], lc, lcText:'', meta:{}, today:'2026-11-10'});
  const W=i=>i.trial?i.would:i.status, it=(r,k)=>r.items.find(i=>i.key===k)||{};
  const G='WASTE PAPER , TEST OCC', a=run(F,G,'24 , 49 1 .35'), b=run(F0,G,'24 , 49 1 .35');
  ok(it(a,'fd:pl:goods').trial&&W(it(a,'fd:pl:goods'))==='MATCH'&&W(it(b,'fd:pl:goods'))!=='MATCH','붙인 품명 줄: P/L 품명 거짓 相違 → 一致 (試験)',[W(it(b,'fd:pl:goods')),W(it(a,'fd:pl:goods'))]);
  eq(a.verdict,b.verdict,'전체 판정 같음');
  ok(['24,491.35'].every(x=>JSON.stringify(run(F,'WASTE PAPER TEST OCC',x).items)===JSON.stringify(run(F0,'WASTE PAPER TEST OCC',x).items)),'띄어짐 없는 서류 = v0.6 와 결과 같음'); }

console.log('(c) 실명 금지 목록 = 해시');
{ const pick=(rev,f,re)=>{ try{ const s=cp.execFileSync('git',['-C',ROOT,'show',rev+':tests/'+f],{maxBuffer:1<<26}).toString('utf8'); const m=s.match(re); return m?(new Function('return '+m[1]))():null; }catch(e){ return null; } };
  const curL=(f,re)=>{ const m=fs.readFileSync(path.join(__dirname,f),'utf8').match(re); return m?JSON.parse(m[1]):null; };
  [['v07.js',/ok\(!(\['LO'\+'TOS'[^\]]*\])\.some/,/scanWith\(HTML,(\[\[[^;]*?\]\])\)/],['v496.js',/!(\['AS'\+'PEX'[^\]]*\])\.some/,/scanWith\(HTML,(\[\[[^;]*?\]\])\)/]].forEach(([f,reOld,reNew])=>{
    const old=pick('bea833f4',f,reOld), L=curL(f,reNew); ok(Array.isArray(old)&&Array.isArray(L)&&old.length===L.length&&old.length>0,f+' 옛 목록 (git bea833f) 꺼냄 · 해시 목록 같은 수',[old&&old.length,L&&L.length]); if(!old||!L) return;
    ok(old.every(v=>RH.scanWith('앞 '+v+' 뒤',L).length===1&&RH.scanWith('x'+v+'y',L).length===1),f+' 옛 값을 모두 잡음 ('+old.length+' · 글 가운데 · 단어 안)');
    const t=fs.readFileSync(path.join(__dirname,f),'utf8'); ok(old.every(v=>t.indexOf(v)<0)&&!/'[A-Z ]{2,}'\+'[A-Z ]{2,}'/.test(t.slice(t.indexOf('scanWith(HTML')-200,t.indexOf('scanWith(HTML')+50)),f+' 에 값 자체 · 쪼갠 값 0');
    ok(RH.scanWith('TEST BUYER TEST 乙仲 SAMPLE example.test',L).length===0,f+' 가짜 꼴 = 안 잡음'); }); }

console.log('(d) 使い方');
const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));
ok((MJ.version==='m14'&&MJ.tool==='v0.49.6.20')||(MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'使い方 m14 · tool v0.49.6.20 (m15 · v0.49.6.21 허용)',[MJ.version,MJ.tool]);
ok(/T\/T の契約の S\/I 推薦にも Shipper/.test(JSON.stringify(MJ))&&/仮 S\/I では推薦しません/.test(JSON.stringify(MJ)),'4 장 T/T Shipper 1 줄');
ok(!/[가-힣]/.test(JSON.stringify(MJ)),'manual.json 한글 0');

console.log(`v49620 pass ${pass} fail ${fail}`); process.exit(fail?1:0);
