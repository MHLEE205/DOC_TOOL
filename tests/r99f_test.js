/* v0.49.6.87 시험 (지시서 D-00 R99F · 미츠나리 M-179 · 형님 #128 · 결정 #20 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · 번호 TS-9001 / TS-9002 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.87 · r99f 로 되돌리면 v0.49.6.86 (110fc1a) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m68
   (가) Invoice · P/L ↔ B/L Draft: 같은 번호 = 행 없음 · 다른 번호 = △ (문구까지) · 날짜만 다름 = △ · 파일 없음 · 스캔 · L/C 에 OR 없음 = 행 없음 (이유만)
   (나) HS: 「HS CODE 4707 10 00 FOR OCC」 = 행 없음 · 「CODE 4707 10 00 FOR OCC」 = △ · 번호 없음 = 행 없음 · 기존 행 (hs · hsno · licence) 그대로
   (다) 頁: COMMERCIAL INVOICE · PACKING LIST 만 (S/I · 積付表 = 안 봄) · 鎖 · AI = 새 행 안 넣음
   OLDCODE=1 node r99f_test.js = 옛 판 (110fc1a) 으로 (가) ~ (다) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99g').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.88 (R99G): R99G 바뀜 되돌림 (새 판은 r99g) */
const R=require('./r99f');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','110fc1a:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

/* ── 가짜 L/C · 서류 ── */
const Q3="3. ALL DOCUMENTS EXCEPT SHIPPING LINE CERTIFICATE MUST MENTION 'IMPORT LICENCE' NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025. OR 'IMPORT LICENCE' NO TS-9002.26.0002 DATED ON DECEMBER 8.2026";
const Q11="11. PLEASE USE HS CODE 4707 30 00 FOR OMG AND ONP AND HS CODE 4707 10 00 FOR OCC.", Q16="16. COMMERCIAL INVOICE, PACKING LIST AND BILL OF LADING MUST MENTION HS CODE AND TAX ID NUMBER 0000 0000 0000 0000", Q17="17. HS CODE 4707 10 00 OR 4707 30 00";
const N1='IMPORT LICENCE NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025.', N2='IMPORT LICENCE NO.TS-9002.26.0002 DATED ON DECEMBER 8, 2026.';
const lcOf=qs=>({lc_no:'TESTLC9001', conditions_47A:qs.map((q,i)=>({no:'47A-'+(+q.split('.')[0]||i+1), quote:q})), docs_46A:[{doc_type:'B/L', loc:'46A-3', quote:'FULL SET OF CLEAN OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK'}], bl:{}});
const docOf=(DOC,t)=>DOC.blkDoc(String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x})));
const blDoc=(DOC,t)=>docOf(DOC,'BILL OF LADING\nSHIPPER TEST SELLER CO\nCONSIGNEE TO ORDER OF TEST BANK\nNOTIFY TEST BUYER CO, example.test\n'+t+'\n');
/* 通関書類 PDF の行 (頁ごと) — IV · PL · S/I · 積付表 */
const ivplLines=(iv,pl,extra)=>{ const pg=(p,t)=>String(t).split('\n').map((x,i)=>({p,y:i*12,x:10,t:x})); return pg(1,'COMMERCIAL INVOICE\nSeller Date 2026/12/22\nTEST SELLER CO\nInvoice No TST2699-01\n'+iv).concat(pg(2,'PACKING LIST\nSeller Date 2026/12/22\nTEST SELLER CO\nInvoice No TST2699-01\n'+pl)).concat(extra||[]); };
const S=r=>r?(r.ok===null?'?':r.ok?'✓':r.minor?'△':'✗'):'-';
const run99=(DOC,qs,blt,P,why)=>{ const res={items:[{id:'x', ok:true}], n:1, ok:1, ng:0, minor:0}; DOC.blk99F(res, blDoc(DOC,blt), {lc:lcOf(qs), P, file:'TST2699-01_IV_PL.pdf', why}); return res; };

function suite(DOC, T){ const ok=T.ok, eq=T.eq; const has=typeof DOC.blk99F==='function'&&typeof DOC.ivplPages99F==='function';
  if(!has){ for(let i=0;i<16;i++) ok(false,'blk99F · ivplPages99F 없음 ('+i+')'); return T; }
  console.log('(가) Invoice · P/L ↔ B/L Draft');
  const P=(a,b)=>DOC.ivplPages99F(ivplLines(a,b));
  { const r=run99(DOC,[Q3],N2,P('REMARKS '+N2,'REMARKS '+N2)); eq(r.items.length,1,'같은 번호 = 행 없음'); eq(r.ivpl99,'同じ番号','이유 = 同じ番号 (기록만)'); }
  { const r=run99(DOC,[Q3],N2,P('REMARKS '+N1,'REMARKS '+N1)), x=r.items.find(i=>i.id==='v99f_ivpl');
    ok(S(x)==='△'&&x.why==='Invoice · P/L と B/L で番号が違います（Invoice = TS-9001.25.0001（DECEMBER 18, 2025） · P/L = TS-9001.25.0001（DECEMBER 18, 2025） · B/L = TS-9002.26.0002（DECEMBER 8.2026））— 発行前にそろえる','다른 번호 = △ (문구까지)',x);
    ok(r.minor===1&&r.ng===0&&r.n===2,'△ 1 · ✗ 0 (다시 셈)',{n:r.n,ng:r.ng,m:r.minor}); ok(x&&x.v99f===true&&x.cls==='C1'&&/^Invoice: /.test(x.near),'행 = v99f · near = Invoice 글',x); }
  { const r=run99(DOC,[Q3],N2,P('REMARKS '+N2,'REMARKS '+N1)), x=r.items.find(i=>i.id==='v99f_ivpl'); ok(S(x)==='△'&&/Invoice = TS-9002\.26\.0002（DECEMBER 8\.2026） · P\/L = TS-9001\.25\.0001/.test(x.why),'P/L 만 다름 = △',x); }
  { const r=run99(DOC,[Q3],N2,P('REMARKS IMPORT LICENCE NO.TS-9002.26.0002 DATED ON DECEMBER 9, 2026.','REMARKS '+N2)), x=r.items.find(i=>i.id==='v99f_ivpl');
    ok(S(x)==='△'&&/Invoice = TS-9002\.26\.0002（日付 「DECEMBER 8\.2026」 がない）/.test(x.why),'날짜만 다름 = △ 「日付 … がない」',x); }
  { const r=run99(DOC,[Q3],N2,P('REMARKS IMPORT LICENCE NO.TS-9002.26.0002 DATED ON\nDECEMBER 8, 2026 TAX ID','REMARKS '+N2)); eq(r.items.length,1,'날짜가 다음 줄 (같은 날) = 행 없음'); }
  { const r=run99(DOC,[Q3],N2,null,'Invoice · P/L の PDF がない'); eq(r.items.length,1,'파일 없음 = 행 없음'); eq(r.ivpl99,'Invoice · P/L の PDF がない','이유 = 파일 없음'); }
  { const r=run99(DOC,[Q3],N2,{IV:null,PL:null}); eq(r.items.length,1,'頁 없음 = 행 없음'); eq(r.ivpl99,DOC.V99F.WHY.NOPAGE,'이유 = 頁'); }
  { const res={items:[]}; DOC.blk99F(res, DOC.blkDoc([]), {lc:lcOf([Q3]), P:P('REMARKS '+N1,'')}); eq(res.items.length,0,'B/L 스캔 (글자 0) = 행 없음'); }
  { const r=run99(DOC,["3. ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025."],N1,P('REMARKS '+N2,'')); eq(r.items.length,1,'L/C 에 OR 묶음 없음 = 행 없음'); eq(r.ivpl99,DOC.V99F.WHY.NOOR,'이유 = OR 없음'); }
  { const r=run99(DOC,[Q3],N2,P('REMARKS NOTHING','REMARKS NOTHING')); eq(r.items.length,1,'Invoice · P/L 에 묶음 번호 없음 = 행 없음 (이 행은 OR 번째만)'); }
  { const r=run99(DOC,[Q3],'NOTHING',P('REMARKS '+N1,'')); eq(r.items.length,1,'B/L 에 묶음 번호 없음 = 행 없음 (licence 행이 따로 ✗)'); }
  console.log('(나) HS の字');
  { const r=run99(DOC,[Q11,Q16,Q17],'HS CODE 4707 10 00 FOR OCC\n(ONP)HS CODE\n4707 30 00 FOR ONP',null,'x'); eq(r.items.length,1,'「HS CODE 4707 10 00」 = 행 없음 (줄바꿈 뒤 번호도)'); }
  { const r=run99(DOC,[Q11,Q16,Q17],'MANUFACTURING(OCC) CODE\n234 4707 10 00 FOR OCC\n(ONP)HS CODE\n4707 30 00 FOR ONP',null,'x'), x=r.items.filter(i=>/^v99f_hs/.test(i.id));
    ok(x.length===1&&S(x[0])==='△'&&x[0].why==='「HS」 の字がありません（4707 10 00 FOR OCC）'&&/^v99f_hs_\d+$/.test(x[0].id),'「CODE 4707 10 00 FOR OCC」 = △ (OCC 만)',x); }
  { const r=run99(DOC,[Q11],'(OCC) CODE 4707 10 00 FOR OCC\nH.S. CODE: 4707 30 00 FOR ONP',null,'x'), x=r.items.filter(i=>/^v99f_hs/.test(i.id)); ok(x.length===1&&/4707 10 00/.test(x[0].why),'H.S. CODE: = 「HS」 있음',x); }
  { const r=run99(DOC,[Q11],'CONTAINER TSTU4707100 SEAL 47071000X',null,'x'); eq(r.items.length,1,'번호 없음 (컨테이너 번호 속) = 행 없음'); }
  { const r=run99(DOC,[Q17,Q16],'4707 10 00 FOR OCC',null,'x'); eq(r.items.length,1,'L/C 에 「FOR 品名」 없음 = 행 없음'); }
  { const it=DOC.blkList({lc:lcOf([Q11,Q16,Q17]), lcText:'', si:{}, goods:'OCC', hs6:'', cp:{}, kind:'draft'}), D=blDoc(DOC,'(OCC) CODE 4707 10 00 FOR OCC'), a=DOC.blkRun(it,D,{}), b=DOC.blk99F(JSON.parse(JSON.stringify(a)),D,{lc:lcOf([Q11,Q16,Q17]),why:'x'});
    eq(b.items.slice(0,a.items.length),a.items,'기존 행 (hs · hsno …) 판정 그대로 (뒤에 더하기만)'); ok(b.items.length===a.items.length+1,'새 행 1',b.items.length); }
  console.log('(다) 頁 · 鎖 · AI');
  { const p3=[{p:3,y:0,x:10,t:'SHIPPER BOOKING NUMBER'},{p:3,y:12,x:10,t:'SHIPPING INSTRUCTION'},{p:3,y:24,x:10,t:N1}], p4=[{p:4,y:0,x:10,t:'Booking NO : TS9001'},{p:4,y:12,x:10,t:'CONTAINER LOADING PLAN'},{p:4,y:24,x:10,t:'COMMERCIAL INVOICE NO TST2699-01'},{p:4,y:36,x:10,t:N1}];
    const pg=DOC.ivplPages99F(ivplLines('REMARKS '+N2,'REMARKS '+N2,p3.concat(p4))); ok(pg.IV&&pg.PL&&pg.IV.text.indexOf('TS-9001')<0&&pg.PL.text.indexOf('TS-9001')<0,'S/I · 積付表の頁 = 안 봄',pg.IV&&pg.IV.text);
    const r=run99(DOC,[Q3],N2,pg); eq(r.items.length,1,'S/I 頁의 다른 번호 = 행 없음'); }
  { const rec={si:null, files:[{kind:'draft', ed:1, name:'a.pdf', res:{items:[{id:'licence'},{id:'v99f_ivpl', v99f:true},{id:'v99f_hs_1', v99f:true}]}}]}; const st=DOC.chainStagesFromRec(rec);
    eq(st[0].items.map(x=>x.id),['licence'],'鎖 = 새 행 안 넣음 (전과 같음)'); }
  return T; }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; suite(D0,{ok:(c,m)=>{ try{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }catch(e){ f++; } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}); console.log('옛 판 (110fc1a): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.87<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.87'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.87 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99f 로 되돌리면 v0.49.6.86 (110fc1a) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:blCheckIv0','doc-app:blChkAi','doc-core:chainStagesFromRec'],'바뀐 함수 = blCheckIv0 · blChkAi (한 줄) · chainStagesFromRec (한 줄)');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }),[],'쓰기 함수 (WRITE_FNS · guard*) 바뀜 0');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-app:ivpl99Read','doc-core:blk99F','doc-core:hsLab99F','doc-core:ivpl99F','doc-core:ivplPages99F','doc-core:orAt99F'],'새 함수 6 (guard* 새로 0)');
  ok(/its=o\.res\.items\.filter\(r=>!r\.bldate&&!r\.lcChk&&!r\.v99f\)/.test(HTML),'AI 로 새 행 안 보냄 (blChkAi)'); }
else ok(false,'git 110fc1a 를 읽지 못함');
{ const M=require('./r99g').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), s=JSON.stringify(M);
  ok(M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m68 · tool v0.49.6.87',{v:M.version,t:M.tool});
  ok(s.indexOf('Invoice · P/L と B/L で番号が違います')>=0&&s.indexOf('「HS」 の字がありません')>=0,'使い方 6 = Invoice · P/L · HS 두 줄');
  ok(!HG.test(s),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','110fc1a:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99f.manual = m67 (110fc1a) 그대로'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99f\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[789]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99f · check.js 판 0.49.6.87'); }
const DOC=core(HTML);
ok(!HG.test(JSON.stringify(DOC.V99F,(k,v)=>v instanceof RegExp?v.source:v)),'화면 글 (V99F) 한글 0');
suite(DOC,{ok, eq});
console.log(fail?'❌ FAIL '+fail+' · PASS '+pass:'✅ ALL PASS '+pass); process.exit(fail?1:0);
})();
