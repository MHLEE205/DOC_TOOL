/* v0.49.6.86 시험 (지시서 D-00 R99E · 형님 #128 · 미츠나리 M-175 · 결정 #20 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · 번호 TS-9001 / TS-9002 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.86 · r99e 로 되돌리면 v0.49.6.85 (543fe0b) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 바뀐 함수 = blkList · blkRun · blChkAi · fdLed51 · hayChk51 · fdcLed51 · 使い方 m67
   (가) B/L チェック 「IMPORT LICENCE」: 1 번째 ✓ · 2 번째 ✓ (「8.2026」 ↔ 「8, 2026」) · 둘 다 없음 ✗ · 1 자 다름 ✗ · 날짜 다름 ✗ · A 번호 + B 날짜 ✗ (이유 「L/C の OR の n 番目と一致」)
   (나) S/I の B/L 行: S/I 2 번째 · B/L 1 번째 = △ (문구까지) · 같은 번째 = ✓ · 묶음 번호 0 = ✗ 그대로 · 스캔 (AI 인용 2 회 같은 번째) = △ · 인용이 다름 = ✗ 그대로
   (다) S/I 照合 = 2 번째 ✓ · (라) FD チェック 원장: 번째 ✓ · A 번호 + B 날짜 ✗ · 서류끼리 다른 번째 △ · 조각마다 1 값 OR (orVals53 기존) = 옛 판과 같음
   (마) 묶지 않음: LICENCE OR PERMIT · AND · 6 자 미만 · 한쪽만 날짜 · HS CODE OR · OR 없는 L/C = 옛 판과 같은 행 (바이트)
   OLDCODE=1 node r99e_test.js = 옛 판 (543fe0b) 으로 (가) ~ (마) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99f').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.87 (R99F): R99F 바뀜 되돌림 (새 판은 r99f) */
const R=require('./r99e');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','543fe0b:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

/* ── 가짜 L/C · 서류 ── */
const Q3="3. ALL DOCUMENTS EXCEPT SHIPPING LINE CERTIFICATE MUST MENTION 'IMPORT LICENCE' NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025. OR 'IMPORT LICENCE' NO TS-9002.26.0002 DATED ON DECEMBER 8.2026";
const N1='IMPORT LICENCE NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025.', N2='IMPORT LICENCE NO.TS-9002.26.0002 DATED ON DECEMBER 8, 2026.';
const lcOf=q=>({lc_no:'TESTLC9001', conditions_47A:[{no:'47A-3', quote:q}], docs_46A:[{doc_type:'B/L', loc:'46A-3', quote:'FULL SET OF CLEAN OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK'}], bl:{}});
const rawOf=q=>':20: TESTLC9001\n:46A: DOCUMENTS REQUIRED\n1. SIGNED COMMERCIAL INVOICE IN 2 COPIES.\n2. FULL SET OF CLEAN OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK.\n:47A: ADDITIONAL CONDITIONS\n'+q+'\n:71D: CHARGES\nALL BANK CHARGES OUTSIDE ARE FOR BENEFICIARY (TEST CO · example.test)\n';
const blDoc=(DOC,t)=>DOC.blkDoc(('BILL OF LADING\nSHIPPER TEST SELLER CO\nCONSIGNEE TO ORDER OF TEST BANK\nNOTIFY TEST BUYER CO, example.test\n'+t+'\n').split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x})));
const ctxOf=(q,si,kind)=>({lc:lcOf(q), lcText:rawOf(q), si:si||{}, goods:'', hs6:'', cp:{}, kind:kind||'draft'});
const row=(DOC,q,si,blt,id)=>{ const res=DOC.blkRun(DOC.blkList(ctxOf(q,si)), blDoc(DOC,blt), {}); return res.items.find(r=>r.id===id)||null; };
const S=r=>r?(r.ok===null?'?':r.ok?'✓':r.minor?'△':'✗'):'-';

function suite(DOC, T){ const ok=T.ok, eq=T.eq;
  console.log('(가) B/L チェック IMPORT LICENCE');
  { const r=row(DOC,Q3,{},N1,'licence'); ok(S(r)==='✓'&&r.note==='L/C の OR の 1 番目と一致'&&r.or_n===1,'1 번째 = ✓ 「L/C の OR の 1 番目と一致」',r); }
  { const r=row(DOC,Q3,{},N2,'licence'); ok(S(r)==='✓'&&r.note==='L/C の OR の 2 番目と一致'&&r.or_n===2,'2 번째 = ✓ (「8.2026」 ↔ 「8, 2026」)',r); }
  { const r=row(DOC,Q3,{},'NOTHING HERE','licence'); ok(S(r)==='✗'&&!r.or_n,'둘 다 없음 = ✗',r); }
  { const r=row(DOC,Q3,{},'IMPORT LICENCE NO.TS-9002.26.0003 DATED ON DECEMBER 8, 2026.','licence'); ok(S(r)==='✗','1 자 다름 = ✗',r); }
  { const r=row(DOC,Q3,{},'IMPORT LICENCE NO.TS-9002.26.0002 DATED ON DECEMBER 9, 2026.','licence'); ok(S(r)==='✗','날짜 다름 = ✗',r); }
  { const r=row(DOC,Q3,{},'IMPORT LICENCE NO.TS-9001.25.0001 DATED ON DECEMBER 8, 2026.','licence'); ok(S(r)==='✗','A 번호 + B 날짜 = ✗',r); }
  console.log('(나) S/I の B/L 行');
  const si2={crcf9_bl_text1:N2};
  { const r=row(DOC,Q3,si2,N1,'si_crcf9_bl_text1'); ok(S(r)==='△'&&r.why==='書類間で番号が違います（S/I = 2 番目 · B/L = 1 番目）— 目で確認','S/I 2 번째 · B/L 1 번째 = △ (문구까지)',r); }
  { const r=row(DOC,Q3,si2,N2,'si_crcf9_bl_text1'); ok(S(r)==='✓','같은 번째 = ✓',r); }
  { const r=row(DOC,Q3,si2,'NOTHING HERE','si_crcf9_bl_text1'); ok(S(r)==='✗'&&!r.or_n,'B/L 에 묶음 번호 0 = ✗ 그대로',r); }
  { const it=DOC.blkList(ctxOf(Q3,si2)).find(x=>x.id==='si_crcf9_bl_text1'), sc=Object.assign({}, it, {ok:false, ai:{q:N1, q2:N1}}), sc2=Object.assign({}, it, {ok:false, ai:{q:N1, q2:N2}});
    ok(typeof DOC.blkOr99==='function'&&(DOC.blkOr99([sc], null), S(sc)==='△'&&/S\/I = 2 番目 · B\/L = 1 番目/.test(sc.why)),'스캔 (AI 인용 2 회 = 1 번째) = △',sc);
    ok(typeof DOC.blkOr99==='function'&&(DOC.blkOr99([sc2], null), S(sc2)==='✗'),'스캔 인용 2 회가 다른 번째 = ✗ 그대로',sc2); }
  console.log('(다) S/I 照合');
  { const res=DOC.blkRunSi(DOC.blkList(ctxOf(Q3,si2,'si')), si2, []), r=res.items.find(x=>x.id==='licence'); ok(r&&r.ok===true&&r.note==='L/C の OR の 2 番目と一致','S/I 照合 IMPORT LICENCE = S/I 2 번째 ✓',r); }
  console.log('(라) FD チェック 원장');
  { const L=DOC.fdLed51(rawOf(Q3),{lcNo:'TESTLC9001'}), u=L.units.find(x=>x.tag==='47A'&&/LICENCE/.test(x.text));
    ok(u&&u.keys.orv===true&&JSON.stringify(u.keys.or99)==='[{"no":"TS-9001.25.0001","dt":"DECEMBER 18, 2025"},{"no":"TS-9002.26.0002","dt":"DECEMBER 8.2026"}]','원장 47A = 묶음 (번호 + 날짜)',u&&u.keys);
    if(u){ const a=DOC.hayChk51(u,'INVOICE\n'+N1,{}), b=DOC.hayChk51(u,'PACKING LIST\n'+N2,{}), c=DOC.hayChk51(u,'INVOICE\nIMPORT LICENCE NO.TS-9001.25.0001 DATED ON DECEMBER 8, 2026.',{});
      ok(a.st==='ok'&&a.note==='L/C の OR の 1 番目と一致','FD 1 번째 ✓',a); ok(b.st==='ok'&&b.note==='L/C の OR の 2 番目と一致','FD 2 번째 ✓',b); ok(c.st==='ng'&&c.why.indexOf('日付 「DECEMBER 18, 2025」 がない')>=0,'FD A 번호 + B 날짜 = ✗',c);
      const it=DOC.fdcLed51(L,{T:{IV:'INVOICE\n'+N1}, bl:{text:N1}}).find(x=>x.key==='l_'+u.id), it2=DOC.fdcLed51(L,{T:{IV:'INVOICE\n'+N1}, bl:{text:N2}}).find(x=>x.key==='l_'+u.id);
      ok(it&&it.ok===true&&it.why==='L/C の OR の 1 番目と一致','FD 서류끼리 같은 번째 = ✓ 「L/C の OR の 1 番目と一致」',it&&it.why);
      ok(it2&&it2.ok===false&&it2.minor===true&&it2.why.indexOf('書類間で番号が違います（Invoice = 1 番目 · B/L = 2 番目）— 目で確認')>=0,'FD 서류끼리 다른 번째 = △',it2&&it2.why); } }
  console.log('(바) REQ-55 FD チェック 「英語で」 요건 (이유 글만 · 판정 그대로)');
  { const raw=':20: TESTLC9001\n:46A: DOCUMENTS REQUIRED\n1. SIGNED COMMERCIAL INVOICE IN 2 COPIES.\n2. PACKING LIST IN 2 COPIES.\n:47A: ADDITIONAL CONDITIONS\n6. ALL DOCUMENTS INCLUDING DRAFTS MUST BE ISSUED IN ENGLISH LANGUAGE.\n7. ALL DOCUMENTS MUST BE MANUALLY SIGNED.\n:71D: X\n';
    const L=DOC.fdLed51(raw,{lcNo:'TESTLC9001'}), us=L.units.filter(u=>u.tag==='47A'), en=us.find(u=>/ENGLISH/.test(u.text)), sg=us.find(u=>/SIGNED/.test(u.text)), A=f=>{ const o={}; us.forEach(u=>{ o[u.id]=f; }); return o; };
    const r1=DOC.fdcLed51(L,{T:{IV:'INVOICE',PL:'PL'}, ai:A({found:false, quote:''})}), r2=DOC.fdcLed51(L,{T:{IV:'INVOICE',PL:'PL'}, ai:A({found:true, quote:'INVOICE'})}), g=(r,u)=>r.find(x=>x.key==='l_'+u.id);
    ok(en&&g(r1,en).ok===false&&g(r1,en).minor===true&&g(r1,en).why==='英語で作られているか目で確認','英語 요건 AI 「無い」 = △ 「英語で作られているか目で確認」 (「見当たらない」 0)',en&&g(r1,en));
    ok(en&&g(r2,en).ok===true,'英語 요건 AI 인용이 서류 글에 있음 = ✓ 그대로 (기존 길)',en&&g(r2,en));
    ok(sg&&g(r1,sg).why==='AI: 書類に見当たらない — 目で確認','다른 鍵のない要件 (SIGNED) = 그대로',sg&&g(r1,sg)); }
  console.log('(마) 묶지 않음 · 그대로');
  if(typeof DOC.or99==='function'){ eq(DOC.or99("IMPORT LICENCE NO TS900100 OR IMPORT PERMIT NO TS900200").length,0,'LICENCE OR PERMIT = 묶지 않음');
    eq(DOC.or99("IMPORT LICENCE NO TS900100 AND IMPORT LICENCE NO TS900200").length,0,'AND = 묶지 않음');
    eq(DOC.or99("IMPORT LICENCE NO TS9 OR IMPORT LICENCE NO TS8").length,0,'6 자 미만 = 묶지 않음');
    eq(DOC.or99("IMPORT LICENCE NO TS900100 DATED ON DECEMBER 1, 2026 OR IMPORT LICENCE NO TS900200").length,0,'한쪽만 날짜 = 묶지 않음');
    eq(DOC.or99("HS CODE 4707 10 00 OR 4707 30 00").length,0,'HS CODE OR = 묶지 않음');
    eq(DOC.or99(Q3).length,1,'IMPORT LICENCE 「A OR B」 = 묶음 1'); } else ok(false,'or99 없음');
  return T; }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; suite(D0,{ok:(c,m)=>{ try{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }catch(e){ f++; } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}); console.log('옛 판 (543fe0b): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.86<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.86'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.86 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99e 로 되돌리면 v0.49.6.85 (543fe0b) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:blChkAi','doc-core:blkList','doc-core:blkRun','doc-core:fdLed51','doc-core:fdcLed51','doc-core:hayChk51'],'바뀐 함수 = blkList · blkRun · blChkAi (한 줄) · fdLed51 · hayChk51 · fdcLed51');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }),[],'쓰기 함수 (WRITE_FNS · guard*) 바뀜 0');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-core:blkOr99','doc-core:dateIn99','doc-core:or99','doc-core:orFd99','doc-core:orFdChk99','doc-core:orFdCross99','doc-core:orLic99','doc-core:orNth99','doc-core:orSi99'],'새 함수 9 (guard* 새로 0)'); }
else ok(false,'git 543fe0b 를 읽지 못함');
{ const M=require('./r99f').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s=JSON.stringify(M);
  ok(M.version==='m67'&&M.tool==='v0.49.6.86','使い方 m67 · tool v0.49.6.86',{v:M.version,t:M.tool});
  ok(s.indexOf('L/C の OR の n 番目と一致')>=0&&s.indexOf('書類間で番号が違います（S/I = 2 番目 · B/L = 1 番目）— 目で確認')>=0,'使い方 6 = OR の番号の一行');
  ok(!HG.test(s),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','543fe0b:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99e.manual = m66 (543fe0b) 그대로'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99e\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[6789]|9[01])'\]/.test(t),'run_all = r99e · check.js 판 0.49.6.86'); }
const DOC=core(HTML), D0=OLD?core(OLD):null;
ok(!HG.test(JSON.stringify(DOC.V99E)),'화면 글 (V99E) 한글 0');
suite(DOC,{ok, eq});
/* (마) 옛 판과 같은 행 — OR 묶음이 없는 L/C (HS CODE OR · LICENCE 1 개 · 조각마다 1 값 OR) */
if(D0){ const qs=["16. COMMERCIAL INVOICE, PACKING LIST AND BILL OF LADING MUST MENTION HS CODE 4707 10 00 OR 4707 30 00 AND 'IMPORT LICENCE' NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025",
    "5. ALL DOCUMENTS MUST INDICATE PO NO.TS90010001 OR CONTRACT NO.TS90020002", "7. ALL DOCUMENTS MUST INDICATE 'IMPORT LICENCE' NO.TS-9001.25.0001 DATED ON DECEMBER 18, 2025 AND 'IMPORT LICENCE' NO.TS-9002.26.0002"];
  const si={crcf9_bl_text1:N1+'\nHS CODE 4707 10 00\nPO NO.TS90010001', crcf9_consignee:'TO ORDER OF TEST BANK'}, docs=[N1, N2, 'HS CODE 4707 30 00 PO NO.TS90020002', 'NOTHING'];
  qs.forEach((q,i)=>{ const a=DOC.blkList(ctxOf(q,si)), b=D0.blkList(ctxOf(q,si)); eq(a,b,'OR 묶음 없는 L/C '+(i+1)+' = blkList 옛 판과 같음');
    docs.forEach((t,j)=>{ eq(DOC.blkRun(a, blDoc(DOC,t), {}), D0.blkRun(b, blDoc(D0,t), {}), 'OR 묶음 없는 L/C '+(i+1)+' × 서류 '+(j+1)+' = blkRun 옛 판과 같음'); });
    eq(DOC.blkRunSi(DOC.blkList(ctxOf(q,si,'si')), si, []), D0.blkRunSi(D0.blkList(ctxOf(q,si,'si')), si, []),'OR 묶음 없는 L/C '+(i+1)+' = S/I 照合 옛 판과 같음');
    const La=DOC.fdLed51(rawOf(q),{lcNo:'TESTLC9001'}), Lb=D0.fdLed51(rawOf(q),{lcNo:'TESTLC9001'}); eq(La,Lb,'OR 묶음 없는 L/C '+(i+1)+' = FD 원장 옛 판과 같음 (orVals53 기존 OR 그대로)');
    docs.forEach((t,j)=>{ eq(DOC.fdcLed51(La,{T:{IV:t, PL:docs[(j+1)%docs.length]}, bl:{text:t}}), D0.fdcLed51(Lb,{T:{IV:t, PL:docs[(j+1)%docs.length]}, bl:{text:t}}),'OR 묶음 없는 L/C '+(i+1)+' × 서류 '+(j+1)+' = FD チェック 옛 판과 같음'); }); }); }
console.log(fail?'❌ FAIL '+fail+' / PASS '+pass:'✅ ALL PASS '+pass);
process.exit(fail?1:0);
})();
