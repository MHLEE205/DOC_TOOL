/* v0.49.6.89 시험 (지시서 D-00 R99H · 미츠나리 M-185 · M-186 · 결정 #20 · #47 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · TSTU 컨테이너 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.89 · r99h 로 되돌리면 v0.49.6.88 (19959df) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m70
   (가) S/I 照合 · (나) FD チェック (Invoice · P/L) · (다) 生成直後 (Invoice · Packing List) · (라) B/L 原本 (字) — 「CODE 4707 10 00 FOR OCC」 = △ · 「HS CODE 4707 10 00」 = 행 없음 · 「H.S. CODE:」 = 있음
       「FOR」 없는 L/C 줄 = 안 봄 · 스캔 = 행 없음 · 기존 행 바이트 같음 · ✗ 수 같음 · 표의 欄에서 折れた 「(ONP)HS」 / 「CODE …」 = 있음
   (마) 鎖 (S/I · OBL · FD) 에 안 넣음 · AI 에 안 보냄 · L/C 판독 없음 (lc87) = 숨김
   OLDCODE=1 node r99h_test.js = 옛 판 (19959df) 으로 (가) ~ (마) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99i').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.90 (R99I): R99I 바뀜 되돌림 (새 판은 r99i) */
const R=require('./r99h');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','19959df:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

/* ── 가짜 L/C · 서류 ── */
const Q11="11. PLEASE USE HS CODE 4707 30 00 FOR OMG AND ONP AND HS CODE 4707 10 00 FOR OCC.", Q16="16. COMMERCIAL INVOICE, PACKING LIST AND BILL OF LADING MUST MENTION HS CODE AND TAX ID NUMBER 0000 0000 0000 0000", Q17="17. HS CODE 4707 10 00 OR 4707 30 00";
const c47Of=qs=>qs.map((q,i)=>({no:'47A-'+(+q.split('.')[0]||i+1), quote:q}));
const C3=c47Of([Q11,Q16,Q17]), HS1='4707'+'1000';   /* 번호 = 관세 분류 (이어 쓰면 push 검사 BKG 꼴) */
const OCC_NG='WASTE PAPER FOR PACKAGING MANUFACTURING(OCC) CODE 4707 10 00 FOR OCC', OCC_OK='WASTE PAPER FOR PACKAGING MANUFACTURING(OCC) HS CODE 4707 10 00 FOR OCC', ONP_OK='WASTEPAPER FOR NEWSPRINT MANUFACTURING (ONP)HS CODE 4707 30 00 FOR ONP';
const S=r=>r?(r.ok===null?'?':r.ok?'✓':r.minor?'△':'✗'):'-';
const siOf=(t)=>({crcf9_consignee:'TO ORDER OF TEST BANK', crcf9_notify_party:'TEST BUYER CO, example.test', crcf9_bl_text1:t||'', crcf9_sino:1});
const dOf=(DOC,t)=>DOC.blkDoc(String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x})));
const res0=()=>({items:[{id:'consignee', cls:'C1', ok:true},{id:'notify', cls:'C1', ok:false, why:'x'}], n:2, ok:1, ng:1});

function suite(DOC, T){ const ok=T.ok, eq=T.eq; const has=['blkSi99H','blkOrig99H','fdcHs99H','gcHs99H','hs99H'].every(k=>typeof DOC[k]==='function');
  if(!has){ for(let i=0;i<20;i++) ok(false,'R99H 함수 없음 ('+i+')'); return T; }
  console.log('(가) S/I 照合');
  { const r=DOC.blkSi99H(res0(), C3, siOf(''), [{crcf9_productname:OCC_NG, crcf9_hs_code:'4707.10.00'},{crcf9_productname:ONP_OK, crcf9_hs_code:'4707.30.00'}]), x=r.items.filter(i=>/^v99h_hs_/.test(i.id));
    ok(x.length===1&&x[0].id==='v99h_hs_SI_'+HS1&&S(x[0])==='△'&&x[0].why==='「HS」 の字がありません（4707 10 00 FOR OCC）','S/I 품명 「CODE 4707 10 00 FOR OCC」 = △ (OCC 만 · HS 열은 TOOL 의 글 = 안 봄)',x);
    ok(r.n===3&&r.ok===1&&r.ng===1&&r.minor===1,'S/I 셈: n+1 · minor+1 · ✓ · ✗ 수 그대로',{n:r.n,ok:r.ok,ng:r.ng,m:r.minor});
    eq(r.items.slice(0,2),res0().items,'기존 행 바이트 같음 (뒤에 더하기만)'); ok(x[0].v99f===true&&x[0].cls==='C1','행 = v99f (AI · 鎖 밖)',x[0]); }
  { const r=DOC.blkSi99H(res0(), C3, siOf(OCC_OK+'\n'+ONP_OK), []); eq(r.items.length,2,'S/I 「HS CODE 4707 10 00」 = 행 없음'); eq(r.n,2,'n 그대로'); }
  { const r=DOC.blkSi99H(res0(), C3, siOf('(OCC) H.S. CODE: 4707 10 00 FOR OCC'), []); eq(r.items.length,2,'S/I 「H.S. CODE:」 = 있음'); }
  { const r=DOC.blkSi99H(res0(), c47Of([Q17,Q16]), siOf(OCC_NG), []); eq(r.items.length,2,'L/C 에 「FOR 品名」 없음 = 안 봄'); }
  { const r=DOC.blkSi99H(res0(), C3, siOf('CONTAINER TSTU4707100'), []); eq(r.items.length,2,'번호 없음 (컨테이너 번호 속) = 행 없음'); }
  console.log('(나) FD チェック (Invoice · P/L)');
  { const L=DOC.fdcHs99H(C3, {IV:'COMMERCIAL INVOICE\n'+OCC_NG+'\n'+ONP_OK, PL:'PACKING LIST\n'+OCC_OK}); eq(L.map(x=>x.id),['v99h_hs_IV_'+HS1],'Invoice 만 △ (P/L 「HS」 있음 = 행 없음)');
    const x=L[0]; ok(x&&x.cls==='FD'&&x.grp==='CROSS'&&x.ok===false&&x.minor===true&&x.label==='Invoice — HS CODE の字 — 4707 10 00'&&x.why==='「HS」 の字がありません（4707 10 00 FOR OCC）'&&x.v99f===true,'FD 행 = △ · 문구 R99F 와 같음',x);
    const base=[{id:'a', ok:true},{id:'b', ok:false}], s0=DOC.fdcSummary(base), s1=DOC.fdcSummary(base.concat(L)); ok(s1.ng===s0.ng&&s1.minor===s0.minor+1,'FD ✗ 수 그대로 · △ +1',{s0,s1}); }
  { eq(DOC.fdcHs99H(C3, {IV:'', PL:undefined}).length,0,'FD 스캔 (글자 없음) = 행 없음'); }
  { eq(DOC.fdcHs99H(C3, {PL:'PACKING LIST\n1 WASTEPAPER FOR NEWSPRINT MANUFACTURING (ONP)HS\nP7\nTSTU1234567\n42GP\nCODE 4707 30 00 FOR ONP\n'+OCC_OK}).length,0,'표의 欄에서 折れた 「(ONP)HS」 / 「CODE 4707 30 00」 = 「HS」 있음'); }
  { eq(DOC.fdcHs99H(C3, {PL:'PACKING LIST\n1 WASTE PAPER FOR PACKAGING MANUFACTURING(OCC) CODE\nTSTU1234567\n45GP\n4707 10 00 FOR OCC'}).map(x=>x.id),['v99h_hs_PL_'+HS1],'「(OCC) CODE」 / 「4707 10 00」 (HS 없음) = △'); }
  { ok(DOC.fdcHide87([{id:'v99h_hs_IV_1', grp:'CROSS'},{id:'x_vessel', grp:'CROSS'}]).map(x=>x.id).join()==='x_vessel','L/C 판독 없음 (lc87) = 숨김 (x_hs_ 와 같음)'); }
  console.log('(다) 生成直後');
  { const g=DOC.gcHs99H(C3, {lines:['COMMERCIAL INVOICE', OCC_NG]}, [{lines:['PACKING LIST', OCC_NG]},{lines:[ONP_OK]}]);
    eq(g.map(x=>[x.sev,x.doc,x.label]),[['warn','Invoice','Invoice — 「HS」 の字がありません（4707 10 00 FOR OCC）'],['warn','Packing List','Packing List — 「HS」 の字がありません（4707 10 00 FOR OCC）']],'生成直後 Invoice · Packing List = △ (warn)'); }
  { const docs=[{key:'IV', lines:['COMMERCIAL INVOICE','Invoice No','TST2699-01',OCC_NG]}], rec={lc_no:'TESTLC9001', conditions_47A:C3, doc_requirements:{clauses:[], rows:[]}};
    const a=DOC.genCheck(docs,{iv:'TST2699-01', rec, now:'2026-12-22T00:00:00Z'}), b=DOC.genCheck(docs,{iv:'TST2699-01', rec:Object.assign({}, rec, {conditions_47A:c47Of([Q16])}), now:'2026-12-22T00:00:00Z'});
    const h=a.items.filter(x=>x.v99h); ok(h.length===1&&h[0].sev==='warn'&&a.n.warn===b.n.warn+1&&a.n.ng===b.n.ng,'genCheck: △ 1 행 · ✗ 수 그대로',{h,an:a.n,bn:b.n});
    eq(a.items.filter(x=>!x.v99h).map(x=>Object.assign({}, x, {id:''})),b.items.map(x=>Object.assign({}, x, {id:''})),'genCheck 기존 행 그대로');
    eq(DOC.genCheck(docs,{iv:'TST2699-01', rec:null, now:'2026-12-22T00:00:00Z'}).items.filter(x=>x.v99h).length,0,'L/C 아님 = 행 없음'); }
  console.log('(라) B/L 原本 (字)');
  { const r0=DOC.blkRun([{id:'x', cls:'C1', want:'TEST BANK'}], dOf(DOC,'BILL OF LADING\nTO ORDER OF TEST BANK\n'+OCC_NG), {}), r=DOC.blkOrig99H(JSON.parse(JSON.stringify(r0)), dOf(DOC,'BILL OF LADING\nTO ORDER OF TEST BANK\n'+OCC_NG), C3), x=r.items.filter(i=>/^v99h_hs_/.test(i.id));
    ok(x.length===1&&x[0].id==='v99h_hs_BL_'+HS1&&S(x[0])==='△','원본 글자 「CODE 4707 10 00 FOR OCC」 = △',x); eq(r.items.slice(0,r0.items.length),r0.items,'기존 행 그대로'); ok(r.ng===r0.ng&&r.minor===(r0.minor||0)+1,'✗ 수 그대로 · △ +1',{r0:[r0.ng,r0.minor],r:[r.ng,r.minor]}); }
  { const r=DOC.blkOrig99H({items:[], scan:true, n:0, ok:0, ng:0}, DOC.blkDoc([]), C3); eq(r.items.length,0,'원본 스캔 = 행 없음'); }
  { const r=DOC.blkOrig99H({items:[], n:0, ok:0, ng:0}, dOf(DOC,OCC_OK), C3); eq(r.items.length,0,'원본 「HS CODE」 있음 = 행 없음'); }
  console.log('(마) 鎖 · AI');
  { const rec={si:{items:[{id:'consignee'},{id:'v99h_hs_SI_1', v99f:true}]}, files:[{kind:'orig', name:'b.pdf', res:{items:[{id:'onboard'},{id:'v99h_hs_BL_1', v99f:true}]}}]}; const st=DOC.chainStagesFromRec(rec,{obl:true});
    eq(st.map(g=>[g.stage, g.items.map(x=>x.id)]),[['si',['consignee']],['obl',['onboard']]],'鎖 (S/I · OBL) = 새 행 안 넣음'); }
  return T; }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; suite(D0,{ok:(c,m)=>{ try{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }catch(e){ f++; } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}); console.log('옛 판 (19959df): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.89<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.89'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.89 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99h 로 되돌리면 v0.49.6.88 (19959df) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:blCheckIv0','doc-app:blChkPanel','doc-app:fdcRun','doc-core:chainStagesFromRec','doc-core:genCheck'],'바뀐 함수 = blCheckIv0 · blChkPanel · fdcRun · chainStagesFromRec · genCheck (한 줄씩)');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }),[],'쓰기 함수 (WRITE_FNS · guard*) 바뀜 0');
  eq(Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).filter(k=>A[k]!==B[k]),[],'쓰기 함수 글자 그대로 (함수 단위)');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-core:blkOrig99H','doc-core:blkSi99H','doc-core:fdcHs99H','doc-core:gcHs99H','doc-core:hs99H','doc-core:hsWrap99H','doc-core:siHsDoc99H'],'새 함수 7 (guard* 새로 0)');
  ok(/its=o\.res\.items\.filter\(r=>!r\.bldate&&!r\.lcChk&&!r\.v99f\)/.test(HTML),'AI 로 새 행 안 보냄 (blChkAi 그대로 · v99f)');
  ok(/await chainUpdate\(iv, 'fd', items\.filter\(x=>!x\.v99f\)\.map\(/.test(HTML),'FD 鎖 (fd 列) = 새 행 안 넣음');
  ok(OLD.indexOf('function hsLab99F')>=0&&fnMap(OLD)['doc-core:hsLab99F']===B['doc-core:hsLab99F']&&A['doc-core:blk99F']===B['doc-core:blk99F'],'R99F hsLab99F · blk99F 글자 그대로 (Draft 판정 그대로)'); }
else ok(false,'git 19959df 를 읽지 못함');
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s=JSON.stringify(M);
  ok(M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m70 · tool v0.49.6.89',{v:M.version,t:M.tool});
  ok(s.indexOf('S/I 照合（COMPASS の S/I の品名など）にも 同じ △')>=0&&s.indexOf('FD の Invoice · P/L の字に番号はあるのに')>=0&&s.indexOf('D-03 の Invoice · Packing List に番号はあるのに')>=0,'使い方 6 (原本 · S/I) · 8 (FD) · 8-2 (生成直後) 한 줄씩');
  ok(!HG.test(s),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','19959df:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99h.manual = m69 (19959df) 그대로'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99h\.js',/.test(t)&&/\[html,'0\.49\.6\.(89|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99h · check.js 판 0.49.6.89'); }
const DOC=core(HTML);
ok(!HG.test(JSON.stringify(DOC.V99H,(k,v)=>v instanceof RegExp?v.source:v)),'화면 글 (V99H) 한글 0');
suite(DOC,{ok, eq});
console.log(fail?'❌ FAIL '+fail+' · PASS '+pass:'✅ ALL PASS '+pass); process.exit(fail?1:0);
})();
