/* v0.49.6.94 시험 (지시서 D-00 R99M · 형님 #128 · 미츠나리 M-201 · 결정 #20 · #52) — 가짜 값만 (TESTLC9001 · 번호 04.TS-01.25.9001 / 04.TS-02.26.9002 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.94 · r99m 로 되돌리면 v0.49.6.93 (8911a23) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 바뀐 함수 = led49 · ledChk49 · 새 함수 = orUnit99M · orChk99M
   (가) led49 47A 따옴표 없는 「IMPORT LICENCE NO. A … OR IMPORT LICENCE NO. B …」 = 행 1 개 (vals 2 · or99) — 옛 판 = 번호마다 행 2 개 (둘 다 요구)
   (나) 판정 (ledRun49 · B/L 글자): 1 번째 ✓ · 2 번째 ✓ (「L/C の OR の n 番目と一致」) · 둘 다 없음 ✗ · 1 자 다름 ✗ · 그 번째 날짜 없음 ✗ · 기호만 다름 △ · AI 인용 (aiq) 2 번째 ✓
   (다) ACL 照合 (aclLed49) · FD 원장 (fdLed51 의 B/L 단위 led) 도 같은 행 1 개 · 2 번째 = MATCH
   (라) 묶지 않음 = 옛 판과 같은 행 (바이트): 따옴표 꼴 (R99E 실제 꼴) · 번호 1 개 · 「COPY OR ORIGINAL」 · 한쪽만 날짜 · LICENCE OR PERMIT · OR 없는 L/C · 숫자 날짜
   OLDCODE=1 node r99m_test.js = 옛 판 (8911a23) 으로 (가) ~ (다) 를 돌려 FAIL 수만 보임 (되돌림 쌍)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99n').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.95 (R99N): R99N 바뀜 되돌림 (새 시험 = r99n_test.js) */
const R=require('./r99m');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','8911a23:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

/* ── 가짜 L/C · 서류 ── */
const A='04.TS-01.25.9001', B='04.TS-02.26.9002';
const QU="3. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" DATED ON DECEMBER 18, 2025 OR IMPORT LICENCE NO. "+B+" DATED ON DECEMBER 8, 2026.";
const N1='IMPORT LICENCE NO. '+A+' DATED ON DECEMBER 18, 2025', N2='IMPORT LICENCE NO. '+B+' DATED ON DECEMBER 8, 2026';
const NOGROUP={
  quoted:"3. ALL DOCUMENTS EXCEPT SHIPPING LINE CERTIFICATE MUST MENTION 'IMPORT LICENCE' NO."+A+" DATED ON DECEMBER 18, 2025. OR 'IMPORT LICENCE' NO "+B+" DATED ON DECEMBER 8.2026",
  one:"3. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" DATED ON DECEMBER 18, 2025.",
  copyor:"3. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" IN COPY OR ORIGINAL.",
  halfdate:"3. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" DATED ON DECEMBER 18, 2025 OR IMPORT LICENCE NO. "+B+".",
  permit:"3. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" OR IMPORT PERMIT NO. "+B+".",
  numdate:"3. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" DATED 18/12/2025 OR IMPORT LICENCE NO. "+B+" DATED 08/12/2026.",
  noor:"3. ALL DOCUMENTS MUST SHOW TAX CODE: 0100000001 AND IMPORT LICENCE NO. "+A+"." };
const rawOf=q=>':20: TESTLC9001\n:46A: DOCUMENTS REQUIRED\n1. SIGNED COMMERCIAL INVOICE IN 2 COPIES.\n2. FULL SET OF CLEAN OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK.\n:47A: ADDITIONAL CONDITIONS\n'+q+'\n:71D: CHARGES\nALL BANK CHARGES OUTSIDE ARE FOR BENEFICIARY (TEST CO · example.test)\n';
const blDoc=(DOC,t)=>DOC.blkDoc(('BILL OF LADING\nSHIPPER TEST SELLER CO\nCONSIGNEE TO ORDER OF TEST BANK\nNOTIFY TEST BUYER CO, example.test\n'+t+'\n').split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x})));
const L47=(DOC,q)=>DOC.led49(rawOf(q),{lcNo:'TESTLC9001'}).filter(u=>u.t==='47A');
const S=r=>r?(r.ok===null?'?':r.ok?'✓':r.minor?'△':'✗'):'-';
const run=(DOC,q,t)=>L47(DOC,q).map(u=>{ const r=DOC.ledRun49({u}, blDoc(DOC,t), {}); return {s:S(r), why:r.why||'', note:r.note||''}; });

function suite(DOC, T){ const ok=T.ok, eq=T.eq;
  console.log('(가) led49 47A — OR 묶음 = 행 1 개');
  { const U=L47(DOC,QU); ok(U.length===1&&U[0].kind==='show'&&U[0].id==='47A:2:VAL1','행 1 개 (id 47A:2:VAL1 그대로)',U.map(u=>u.id));
    ok(U[0]&&JSON.stringify(U[0].vals)===JSON.stringify([A,B])&&U[0].or99&&U[0].or99.length===2&&U[0].or99[1].dt==='DECEMBER 8, 2026','vals = 묶음 번호 2 · or99 = 번호 + 날짜',U[0]);
    ok(U[0]&&U[0].want===N1+' OR '+N2&&U[0].label==='IMPORT LICENCE NO.','want = L/C 의 번째 글 (OR 로 이음) · label 그대로',U[0]&&U[0].want); }
  console.log('(나) 판정 — 어느 하나와 번호 + 날짜까지 같음 = ✓');
  eq(run(DOC,QU,N1),[{s:'✓',why:'',note:'L/C の OR の 1 番目と一致'}],'1 번째 = ✓');
  eq(run(DOC,QU,'IMPORT LICENCE NO. '+B+' DATED ON DECEMBER 8.2026'),[{s:'✓',why:'',note:'L/C の OR の 2 番目と一致'}],'2 번째 = ✓ (「8, 2026」 ↔ 「8.2026」 같은 날)');
  eq(run(DOC,QU,'NOTHING HERE'),[{s:'✗',why:'L/C の OR の番号（'+A+' / '+B+'）のどれもない（L/C 原文の字）',note:''}],'둘 다 없음 = ✗');
  { const r=run(DOC,QU,'IMPORT LICENCE NO. 04.TS-02.26.9003 DATED ON DECEMBER 8, 2026'); ok(r.length===1&&r[0].s==='✗','1 자 다름 = ✗',r); }
  eq(run(DOC,QU,'IMPORT LICENCE NO. '+B+' DATED ON DECEMBER 18, 2025'),[{s:'✗',why:'L/C の OR の 2 番目の番号はあるが 日付 「DECEMBER 8, 2026」 がない（L/C 原文の字）',note:''}],'2 번째 번호 + 1 번째 날짜 = ✗ (#128 「번호 · 날짜까지」)');
  eq(run(DOC,QU,'IMPORT LICENCE NO. 04 TS 02 26 9002 DATED ON DECEMBER 8, 2026'),[{s:'△',why:'記号 · 区切りだけ違う（字は同じ）',note:''}],'기호만 다름 = △ (옛 판 기호 규칙 그대로)');
  { const u=L47(DOC,QU)[0], k=u&&DOC.ledChk49(u,{all:N2, ntf:null, aiq:true}); ok(k&&k.st==='ok'&&k.note==='L/C の OR の 2 番目と一致','AI 인용 (aiq) 2 번째 = ✓',k); }
  { const u=L47(DOC,QU)[0], k=u&&DOC.ledChk49(u,{all:'TEST BUYER CO\n'+N1+'\n'+N2, ntf:null}); ok(k&&k.st==='ok','두 번호 모두 = ✓ (1 번째)',k); }
  console.log('(다) ACL 照合 · FD 원장 = 같은 행');
  { const res=DOC.aclLed49({items:[], verdict:'完全一致'}, rawOf(QU), {notify:{text:'TEST BUYER CO'}, description:{text:'WASTE PAPER\n'+N2}}, {lcNo:'TESTLC9001'});
    const it=(res.items||[]).filter(i=>/^lc:led:47A/.test(i.key)); ok(it.length===1&&it[0].status==='MATCH'&&/L\/C の OR の 2 番目と一致/.test(it[0].detail)&&res.verdict==='完全一致','ACL: 2 번째 = MATCH 1 행 · 판정 完全一致 그대로',it); }
  { const res=DOC.aclLed49({items:[], verdict:'完全一致'}, rawOf(QU), {notify:{text:'TEST BUYER CO'}, description:{text:'WASTE PAPER'}}, {lcNo:'TESTLC9001'});
    const it=(res.items||[]).filter(i=>/^lc:led:47A/.test(i.key)); ok(it.length===1&&it[0].status==='DIFF'&&res.verdict==='相違あり','ACL: 둘 다 없음 = DIFF 1 행 · 相違あり',it); }
  { const lc={lc_no:'TESTLC9001', conditions_47A:[{no:'47A-3', quote:QU}], docs_46A:[{doc_type:'B/L', loc:'46A-2', quote:'FULL SET OF CLEAN OCEAN BILL OF LADING'}], bl:{}};
    let o=null; try{ o=DOC.fdLed51(rawOf(QU), {lcNo:'TESTLC9001', lc}); }catch(e){ o={err:e.message}; }
    const u=o&&o.units&&o.units.find(x=>x.led&&x.led.length); ok(!!u&&u.led.length===1&&!!u.led[0].or99,'FD 원장: B/L 단위의 led = OR 행 1 개',o&&o.err?o:(u?u.led.map(v=>v.id):null)); }
  return T; }

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.94<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.94'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.94 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99m 로 되돌리면 v0.49.6.93 (8911a23) 와 바이트 같음');
  const A0=fnMap(OLD), B0=fnMap(HTML), ch=Object.keys(A0).filter(k=>B0[k]!==undefined&&A0[k]!==B0[k]).sort(), gone=Object.keys(A0).filter(k=>B0[k]===undefined), add=Object.keys(B0).filter(k=>A0[k]===undefined).sort();
  eq(ch,['doc-core:led49','doc-core:ledChk49'],'바뀐 함수 = led49 · ledChk49 (판독 · 판정만)');
  eq(Object.keys(A0).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).filter(k=>A0[k]!==B0[k]),[],'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-core:orChk99M','doc-core:orUnit99M'],'새 함수 2 (guard* 새로 0)');
  ok(['or99','dateIn99','orLic99','orSi99','orNth99','blkOr99','orFd99','orFdChk99','orFdCross99','aclLed49','ledRun49','fdLed51','blkList','blkRun','blkRunSi','blChkAi'].every(n=>{ const k=Object.keys(A0).find(x=>x.split(':')[1]===n); return k&&A0[k]===B0[k]; }),'R99E 부품 · 원장을 부르는 곳 (aclLed49 · ledRun49 · fdLed51 · blkList · blkRun · blkRunSi · blChkAi) 글자 그대로');
  const D0=core(OLD), D1=core(HTML); console.log('(라) 묶지 않음 = 옛 판과 같은 행');
  Object.keys(NOGROUP).forEach(k=>{ const a=JSON.stringify(D0.led49(rawOf(NOGROUP[k]),{lcNo:'TESTLC9001'})), b=JSON.stringify(D1.led49(rawOf(NOGROUP[k]),{lcNo:'TESTLC9001'})); ok(a===b&&!/or99/.test(b),'묶지 않음 · 옛 판과 바이트 같음 — '+k,{a:a.slice(0,300),b:b.slice(0,300)}); });
  ok(L47(D1,NOGROUP.quoted).length===0,'따옴표 꼴 (R99E 실제 꼴) = 47A 값 행 0 (옛 판과 같음 · R99E 의 IMPORT LICENCE 행이 봄)');
  ok(L47(D1,NOGROUP.copyor).length===1&&!L47(D1,NOGROUP.copyor)[0].or99,'「COPY OR ORIGINAL」 = 묶지 않음 (번호 1 개 행)');
  { const a=D0.ledRun49({u:L47(D0,NOGROUP.one)[0]}, blDoc(D0,N1), {}), b=D1.ledRun49({u:L47(D1,NOGROUP.one)[0]}, blDoc(D1,N1), {}); eq([b.ok,b.minor,b.why],[a.ok,a.minor,a.why],'번호 1 개 = 옛 판과 같은 판정'); }
  ok(!HG.test(D1.V99M.NONE),'새 화면 글 = 일본어 (한글 0)'); }
else ok(false,'git 8911a23 을 읽지 못함');
suite(core(HTML),{ok,eq});
if(process.env.OLDCODE&&OLD){ let f=0,p=0; const T={ok:(c,m)=>{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}; try{ suite(core(OLD),T); }catch(e){ f++; console.log('  옛 판 예외',e.message); } console.log('옛 판 (8911a23) 으로 새 시험: FAIL '+f+' · PASS '+p); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99m\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[4-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99m · check.js 판 0.49.6.94'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(M.version==='m72'&&M.tool==='v0.49.6.91','使い方 그대로 m72 (실제 L/C 이 꼴 0 · 6 장 OR 줄 그대로)',{v:M.version,t:M.tool}); }
console.log((fail?'❌':'✅')+' r99m: PASS '+pass+' · FAIL '+fail); if(fail) process.exitCode=1;
