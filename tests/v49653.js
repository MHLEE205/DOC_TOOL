/* v0.49.6.53 시험 (지시서 D-00 R96P · #105 계획 6 단계 · #52 · #20) — 가짜 값만 (TESTBUYER · TEST BANK · example.test · TESTLC0001) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.53 · 푸터 ✦ · r96p 로 되돌리면 v0.49.6.52 (c4a028d) 와 바이트 같음 · 함수 바뀜 = led49 · docs47_51 · fdLed51 · hayChk51 만 (+ 새 orVals53) · 쓰기 함수 글자 그대로 · 화면 글자 한글 0 · 使い方 m42 → m41
   (a) 47A 「1/ 2/ 3/」 번호 = 1 문씩 (옛 = 47A 전체 1 덩어리 → 절차 문 하나 때문에 통째 빠짐) · 「1/3」 같은 분수 = 안 자름
   (b) 「… NO.04.PI-05.25.0001 …」 의 「04.」 = 번호 아님 (옛 = 값이 잘려 「OR」 뒤 값이 없어짐) · OR 값 = 하나 있으면 ✓ · 둘 다 없음 = ✗ · 기호만 = △
   (c) 절차 문 (DISCREPANCY · THROUGH A BANK) 에 서류 요구 (MUST INDICATE · IN ENGLISH · MUST BE SIGNED) 가 있으면 남김 · 없으면 빠짐 (그대로)
   (d) 괄호 없는 서류 나열 「INVOICE, PACKING LIST AND BILL OF LADING MUST …」 = 셋 다 · 한 서류만 = 그대로
   (e) B/L 원장 (led49) 도 같은 나누기 · fdcLed51 행 (옛 판 = 거짓 ✗ · 새 판 = ✓)
   (f) 使い方 m42 (4 · 7 · 8 · 8-2 장 · 한글 0)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96d').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.54 (R96D): R96D 바뀜 되돌림 (새 시험 = v49654.js) */
const R=require('./r96p');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('c4a028d','index.html'), OLDM=git('c4a028d','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.53<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.53'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.53 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96p 로 되돌리면 v0.49.6.52 (c4a028d) 와 바이트 같음');
eq(R.PAIRS.length,11,'바뀐 곳 11 (led49 · fdLed51 2 · docs47_51 2 · hayChk51 · V49653 + orVals53 · KEEP47 · 내보내기 · CFG · title)');
{ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-core:docs47_51','doc-core:fdLed51','doc-core:hayChk51','doc-core:led49'],'바뀐 함수 = led49 · docs47_51 · fdLed51 · hayChk51 만 (판정 함수 · 쓰기 함수 글자 그대로)'); eq(add,['doc-core:orVals53'],'새 함수 = orVals53 하나'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
ok(!HG.test(JSON.stringify(DOC.V49653,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49653) 한글 0');
ok(/^「\{p\}」 のどれもない/.test(DOC.V49653.OR_MISS),'OR 없음 문구 = 일본어');

/* 가짜 L/C — 47A 「1/ 2/」 번호 · OR 값 · 괄호 없는 나열 */
const LC=[' DOCUMENTS REQUIRED            :46A',
  "        1.FULL SET (3/3) ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER OF TEST BANK, MARKED 'FREIGHT PREPAID', NOTIFY APPLICANT.",
  '        2.SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.',
  '        3.PACKING LIST IN 3 ORIGINALS.',
  "        4.BENEFICIARY'S CERTIFICATE CERTIFYING THAT ONE SET OF NON NEGOTIABLE DOCUMENTS HAS BEEN SENT TO THE APPLICANT.",
  ' ADDITIONAL CONDITIONS          :47A',
  '        1/ ALL DOCUMENTS MUST BE ISSUED IN ENGLISH AND PRESENTED TO THE ISSUING BANK THROUGH A BANK.',
  '        2/ A DISCREPANCY FEE USD99.00 SHOULD BE DEDUCTED FROM THE PROCEEDS FOR EACH DISCREPANT PRESENTATION.',
  '        3/ ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER. THE MISSING OUR L/C NUMBER ON DOCUMENTS SHALL BE CONSIDERED AS DISCREPANCY.',
  "        4/ ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO.04.PI-05.25.0001 DATED ON DECEMBER 18, 2025. OR 'IMPORT LICENCE' NO 04.PI-05.26.0002 DATED ON DECEMBER 8.2026",
  '        5/ COMMERCIAL INVOICE, PACKING LIST AND BILL OF LADING MUST MENTION TAX CODE: 0900000001.',
  '        6/ CONTAINER NUMBER AND GROSS WEIGHT IN PACKING LIST MUST BE SAME AS THOSE IN BILL OF LADING.',
  '        7/ 1/3 SET OF ORIGINAL B/L MUST BE SENT DIRECTLY TO THE APPLICANT BY COURIER.',
  '        8/ DOCUMENTS MUST BE PRESENTED THROUGH NEGOTIATING BANK.',
  ' PERIOD FOR PRESENTATION       :48',
  '        21 DAYS'].join('\n');
const L=DOC.fdLed51(LC,{lcNo:'TESTLC0001'}), U=id=>L.units.find(u=>u.id===id)||{}, L47=L.units.filter(u=>u.tag==='47A');

console.log('(a) 「1/ 2/」 번호');
eq(L47.map(u=>u.id),['47A-1','47A-3','47A-4','47A-5'],'47A 요구 문 4 개 (절차 문 2 · 7 · 8 빠짐 · 값 없는 6 = 행 없음 (그대로))');
eq(L.none47,3,'서류 요구 아님 = 3 (수수료 · 은행 경유 · 원본 보내기)');
ok(!/^\s*\d\//.test(U('47A-1').text)&&/^ALL DOCUMENTS MUST BE ISSUED IN ENGLISH/.test(U('47A-1').text),'번호 「1/」 를 뗀 원문');
ok(L47.every(u=>LC.replace(/\s+/g,' ').indexOf(u.text.replace(/\s+/g,' '))>=0),'47A 단위 = L/C 원문 연속 부분 문자열');
if(D0){ const L0=D0.fdLed51(LC,{lcNo:'TESTLC0001'}); eq(L0.units.filter(u=>u.tag==='47A').length,0,'옛 판 = 「1/」 를 못 나눠 47A 요구 0 (이번에 고친 꼴)'); }
{ const A=DOC.fdLed51([' ADDITIONAL CONDITIONS          :47A','        1. ALL DOCUMENTS MUST INDICATE L/C NUMBER. 2. 1/3 ORIGINAL B/L MUST BE SENT TO TEST BANK BY COURIER.'].join('\n'),{lcNo:'TESTLC0001'});
  ok(A.units.every(u=>!/^3 ORIGINAL/.test(u.text)),'「1/3」 분수 = 안 자름'); }

console.log('(b) NO.04.PI · OR 값');
{ const u=U('47A-4'); ok(/OR 'IMPORT LICENCE' NO 04\.PI-05\.26\.0002/.test(u.text),'「NO 04.PI-…」 앞에서 안 자름 (OR 뒤 값까지 1 문)',u.text);
  eq(u.keys.vals,['04.PI-05.25.0001','04.PI-05.26.0002'],'값 2 개 (원문 그대로)'); ok(u.keys.orv===true,'OR 로 나뉜 값 = 하나 (orv)');
  eq(DOC.hayChk51(u,"IMPORT LICENCE NO.04.PI-05.26.0002",{}).st,'ok','뒤 값만 있음 = ✓');
  eq(DOC.hayChk51(u,"IMPORT LICENCE NO.04.PI-05.25.0001",{}).st,'ok','앞 값만 있음 = ✓');
  const n=DOC.hayChk51(u,"IMPORT LICENCE NO.04.PI-05.26.0003",{}); eq(n.st,'ng','둘 다 없음 = ✗'); ok(/04\.PI-05\.25\.0001」 か 「04\.PI-05\.26\.0002」 のどれもない/.test(n.why),'✗ 이유 = 두 값 · どれか 1 つ',n.why);
  eq(DOC.hayChk51(u,"IMPORT LICENCE NO.04.PI-05.26.0002",{}).why,'','✓ 이유 빈칸');
  eq(DOC.hayChk51(u,"NO.04.PI-05.26.0002",{}).st,'ng','인용 「IMPORT LICENCE」 없음 = ✗ (OR 은 값에만)'); }
eq(DOC.orVals53("ALL DOCUMENTS MUST MENTION PO NO. A-0001 AND VO NO. B-0002",{vals:['A-0001','B-0002']}),false,'AND 로 이은 값 2 개 = 둘 다 (OR 아님)');
eq(DOC.orVals53("PO NO. A-0001 OR A-0001",{vals:['A-0001']}),false,'값 1 개 = OR 아님');
eq(DOC.orVals53("PO NO. A-0001 B-0002 OR SOMETHING",{vals:['A-0001','B-0002']}),false,'값 2 개가 OR 의 같은 쪽 = 둘 다');

console.log('(c) 절차 문 + 서류 요구');
ok(U('47A-1').docs.length>=3&&U('47A-1').docs.indexOf('IV')>=0,'「ISSUED IN ENGLISH … THROUGH A BANK」 = 남김 (전 서류)',U('47A-1').docs);
ok(U('47A-3').keys.lcno==='TESTLC0001','「MUST INDICATE OUR LC NUMBER … CONSIDERED AS DISCREPANCY」 = 남김 · L/C 번호 열쇠');
eq(DOC.docs47_51('A DISCREPANCY FEE OF USD 80.00 MUST BE DEDUCTED FROM THE PROCEEDS.',['IV','PL']),[],'수수료 문 = 빠짐 (그대로)');
eq(DOC.docs47_51('ALL DOCUMENTS MUST BE COURIERED TO TEST BANK.',['IV','PL']),[],'보내는 법 문 = 빠짐 (그대로)');
eq(DOC.docs47_51('DOCUMENTS MUST BE PRESENTED TO US THROUGH NEGOTIATING BANK.',['IV','PL']),[],'은행 경유 문 = 빠짐 (그대로)');

console.log('(d) 괄호 없는 서류 나열');
eq(U('47A-5').docs,['BL','IV','PL'],'「COMMERCIAL INVOICE, PACKING LIST AND BILL OF LADING MUST …」 = 셋 다');
eq(DOC.docs47_51('CONTAINER NUMBER AND GROSS WEIGHT IN PACKING LIST MUST BE SAME AS THOSE IN BILL OF LADING.',['BL','IV','PL']),['PL'],'「… IN PACKING LIST MUST BE SAME AS THOSE IN BILL OF LADING」 = PL 하나 (그대로)');
eq(DOC.docs47_51('SHIPPING DOCUMENTS (COMMERCIAL INVOICE, PACKING LIST) MUST SHOW TEST.',['IV','PL','BL']),['IV','PL'],'괄호 나열 = 그대로');
if(D0) eq(D0.docs47_51('COMMERCIAL INVOICE, PACKING LIST AND BILL OF LADING MUST MENTION TAX CODE: 0900000001.',['IV','PL','BL']),['IV'],'옛 판 = 첫 서류만 (이번에 고친 꼴)');

console.log('(e) B/L 원장 · FD 행');
{ const V=DOC.led49(LC,{lcNo:'TESTLC0001'}).filter(v=>v.t==='47A'); ok(V.some(v=>/^47A:5:VAL/.test(v.id)&&(v.vals||[]).indexOf('0900000001')>=0),'led49 = 같은 나누기 (47A-5 TAX CODE 값 · 번호 5)',V.map(v=>v.id));
  if(D0){ const V0=D0.led49(LC,{lcNo:'TESTLC0001'}).filter(v=>v.t==='47A'); ok(!V0.some(v=>/^47A:5:/.test(v.id)),'옛 판 led49 = 「5/」 를 못 나눔 (47A-5 번호 없음)',V0.map(v=>v.id)); } }
{ const T={IV:"COMMERCIAL INVOICE TESTLC0001 IMPORT LICENCE NO.04.PI-05.26.0002 TAX CODE: 0900000001", PL:"PACKING LIST TESTLC0001 IMPORT LICENCE NO.04.PI-05.26.0002 TAX CODE: 0900000001"};
  const row=(D,LL)=>D.fdcLed51(LL,{T, bl:{text:'', rows:true}, ins:[], ai:null, countsOf:null, tally:null}).find(i=>/47A-4$/.test(i.id)||/:47A-4$/.test(i.id)||i.id.slice(1)==='47A-4');
  const r=row(DOC,L); ok(!!r,'FD 행 47A-4 있음'); ok(r&&r.ok!==false,'FD 47A-4 (뒤 값만 있는 서류) = ✗ 아님',r&&{ok:r.ok,why:r.why});
  const r5=DOC.fdcLed51(L,{T, bl:{text:'', rows:true}, ins:[], ai:null, countsOf:null, tally:null}).find(i=>i.id.slice(1)==='47A-5'); ok(!!r5&&r5.led51.docs.join()==='BL,IV,PL','FD 행 47A-5 = B/L · IV · PL'); }

console.log('(f) 使い方');
{ const M=require('./r96d').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.54: m43 → m42 */ eq([M.version,M.tool],['m42','v0.49.6.53'],'使い方 m42 · tool 판');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m42 → m41 되돌림 = c4a028d 의 manual.json');
  const s8=M.sections.find(x=>x.title==='FD チェック'), s4=M.sections.find(x=>x.title==='S/I'), s7=M.sections.find(x=>x.title==='保険'), s82=M.sections.find(x=>/^D-03 をここで開く/.test(x.title));
  ok(!!s8&&/「1\/ 2\/ 3\/」/.test(s8.md)&&/どちらか 1 つあれば ✓/.test(s8.md)&&/まだ TOOL の行がありません/.test(s8.md),'8 장 (47A 번호 · OR · 아직 행 없음)');
  ok(!!s4&&/S\/I → ACL → B\/L → 保険 → 当社書類 → FD/.test(s4.md),'4 장 흐름 1 줄'); ok(!!s7&&/FD チェックの保険証の行と 同じ L\/C の要件/.test(s7.md),'7 장 Goods = FD 같은 요건');
  ok(!!s82&&/受益者証明は L\/C 原文の文を一番上に/.test(s82.md),'8-2 장 受益者証明 1 줄 (M-6)');
  ok(![s4,s7,s8,s82].some(x=>x&&HG.test(x.md+x.keys.join(' '))),'한글 0'); }

console.log(`v0.49.6.53 시험: ${pass} PASS · ${fail} FAIL`); if(!fail) console.log('✅ PASS '+pass); process.exit(fail?1:0);
