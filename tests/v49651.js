/* v0.49.6.51 시험 (지시서 D-00 R96O · 決定 #105 · M-14 · M-17 · M-19 · M-20 · M-21 · M-23 · #20 · #52) — 가짜 값만 (TESTBUYER · TESTCITY · TEST BANK · example.test · 0900000001) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.51 · 푸터 ✦ · r96o 로 되돌리면 v0.49.6.50 (d42b4db) 와 바이트 같음 · 쓰기 함수 글자 그대로 (허용 = fdInsAi 의 opt.pick 만 · fdRun 그대로) · 화면 글자 한글 0 · 使い方 m40 → m39
   (a) 원장 fdLed51 — 46A 번호 항목 → 단위 (원문 연속 부분) · 書類 · 47A 「ALL DOCUMENTS」 · 「(…) MUST INDICATE」 · EXCEPT · 書類에 요구 없는 47A = 넣지 않음
   (b) 판정 — 문언 ✓ · 保険 表現 △ / 欠落 ✗ (M-17) · 証明 SHOULD BE ↔ HAVE BEEN ✓ · WILL BE ✗ (M-20) · (AT) ↔ @ ✓ (M-19) · 값 낱말 경계 (IP-PO… 안의 PO 0) · 「…31DATEDON」 · AI 판독 I↔1 = △ (글자층 = ✗)
   (c) 通数 — TO BANK 판별 (fd_bench tbTally · countsOf) ✓ / ✗ / △ / 不明 · fdcCounts51 표
   (d) 열쇠 없는 요구 — AI 인용이 서류 글에 있을 때만 ✓ · 없음 △ · AI 없음 = 不明 · 通数 = AI 에 묻지 않음
   (e) B/L 단위 = B/L 원장 (led49) · B/L 행 있음 = 2 번 세지 않음 · 없음 = ledChk49 (TELL ✗)
   (f) 앱 — fdcRun (원장 · 保険 _IP 둘 다 · 通数 표) · fdcAi51 (aiPost 1 번 · 저장 0) · 단추 묶음 · 使い方 m40
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96o1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.52 (R96O1): R96O1 바뀜 되돌림 (새 시험 = v49652.js) */
const R=require('./r96o');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f,repo)=>{ try{ return cp.execFileSync('git',['-C',repo||path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('d42b4db','index.html'), OLDM=git('d42b4db','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), V=DOC.V49651;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
/* 엔진 (fd_bench 고정판 · 書類ツール FD_ENGINE 과 같은 commit) — 형제 레포가 있으면 tbTally · countsOf */
const ENG=(HTML.match(/const FD_ENGINE = \{commit:'([0-9a-f]{40})'/)||[])[1], FDH=ENG?git(ENG,'fd_bench.html',path.join(__dirname,'../../CONTRACT_SEND')):'';
const FD=FDH?new Function('module','window','document',FDH.match(/<script id="fd-core">([\s\S]*?)<\/script>/)[1]+';return FD;')(undefined,{},undefined):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.51<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.51'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.51 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96o 로 되돌리면 v0.49.6.50 (d42b4db) 와 바이트 같음');
eq(R.PAIRS.length,15,'바뀐 곳 15 (title · CFG · doc-core 덩어리 · 내보내기 · FDC_GRP · fdInsAi 2 · fdcRun 4 · fdcHtml 2 + 새 함수 · 단추 묶음)');
{ const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49'];
  const A=fnMap(OLD), B=fnMap(HTML), keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20,'쓰기 함수 찾음',keys.length); eq(keys.filter(k=>A[k]!==B[k]),['doc-app:fdInsAi'],'쓰기 함수 = fdInsAi 만 바뀜 (허용 줄 · 지시서 M-2 · M-14)');
  const a=A['doc-app:fdInsAi'], b=B['doc-app:fdInsAi'];
  eq(b.replace(' say, opt){',' say){').replace(/   \/\* v0\.49\.6\.51 \(R96O · M-14\)[^*]*\*\//,'').replace("(opt&&opt.pick?[false]:[false,true])","[false,true]").replace("opt&&opt.pick?opt.pick:F.insPick(","F.insPick("),a,'fdInsAi = 읽는 쪽 (opt.pick) 만 · 저장 경로 (spPut cp · COST_DIR) 그대로');
  ok((b.match(/spPut\(/g)||[]).length===(a.match(/spPut\(/g)||[]).length,'fdInsAi spPut 수 그대로'); }
ok(!HG.test(JSON.stringify(V,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49651) 한글 0');
{ const M=require('./r96o1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.52: m41 → m40 */ eq(M.version,'m40','使い方 m40'); eq(M.tool,'v0.49.6.51','使い方 tool 판');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m40 → m39 되돌림 = d42b4db 의 manual.json');
  const s8=M.sections.find(x=>/L\/C 要件原帳（46A · 47A 原文 · 全書類）/.test(x.md||'')); ok(!!s8&&!HG.test(s8.md)&&/要件を AI で確認/.test(s8.md),'使い方 8 章 원장 · AI 단추 · 한글 0'); }

console.log('(a) 원장 fdLed51');
const LC=[' DOCUMENTS REQUIRED            :46A',
"        1.FULL SET (3/3) ORIGINAL AND 1 COPY OF CLEAN SHIPPED ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER OF TEST BANK, MARKED 'FREIGHT AND DTHC PREPAID', NOTIFY APPLICANT WITH FULL NAME AND ADDRESS: 'TESTBUYER CO LTD; TEL: 0900000001; EMAIL: BUYER(AT)EXAMPLE.TEST'.",
'        2.SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS INDICATING PURCHASE ORDER NUMBER (TP-PO0000000123) AND CONTRACT NUMBER (LRS-TEST1).',
'        3.PACKING LIST IN 3 ORIGINALS SHOWING GROSS WEIGHT AND NET WEIGHT OF EACH CONTAINER.',
'        4.FULL SET OF INSURANCE POLICY/CERTIFICATE IN 01 ORIGINAL AND 01 DUPLICATE COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) FOR 110 PCT OF INVOICE VALUE, SHOWING CLAIM PAYABLE IN TESTCITY IN THE CURRENCY OF THE CREDIT, BLANK ENDORSED.',
"        5.BENEFICIARY'S CERTIFICATE CERTIFYING THAT ONE SET OF NON NEGOTIABLE DOCUMENTS SHOULD BE SENT TO THE APPLICANT BY EMAIL WITHIN 3 DAYS AFTER SHIPMENT.",
' ADDITIONAL CONDITIONS          :47A',
'        1.ALL DOCUMENTS EXCEPT INSURANCE POLICY MUST INDICATE OUR L/C NUMBER.',
'        2.SHIPPING DOCUMENTS (COMMERCIAL INVOICE, PACKING LIST) MUST SHOW IMPORT LICENCE NO. TL-00123.',
'        3.A DISCREPANCY FEE OF USD 80.00 WILL BE DEDUCTED.',
'        4.DOCUMENTS MUST BE PRESENTED THROUGH NEGOTIATING BANK.',
' PERIOD FOR PRESENTATION       :48',
'        21 DAYS'].join('\n');
const L=DOC.fdLed51(LC,{lcNo:'TESTLC0000000001'}), U=id=>L.units.find(u=>u.id===id)||{}, flat=LC.replace(/\s+/g,' ');
ok(L.units.length>=11,'단위 수',L.units.length);
eq(L.units.filter(u=>flat.indexOf(u.text.replace(/\s+/g,' '))<0).map(u=>u.id),[],'모든 단위 = L/C 원문 연속 부분 문자열');
eq([...new Set(L.units.filter(u=>u.tag==='46A').map(u=>u.no+':'+u.doc))],['1:BL','2:IV','3:PL','4:INS','5:BENE'],'46A 항목 → 書類');
eq(U('47A-1').docs,['BL','IV','PL','BENE'],'47A ALL DOCUMENTS EXCEPT INSURANCE = 46A 서류 중 보험 뺌');
eq(U('47A-1').keys.lcno,'TESTLC0000000001','47A L/C 번호 열쇠');
eq(U('47A-2').docs,['IV','PL'],'47A 「(COMMERCIAL INVOICE, PACKING LIST) MUST SHOW」 = 괄호 안 서류');
eq(U('47A-2').keys.vals,['TL-00123'],'47A IMPORT LICENCE 값');
ok(!U('47A-3').id&&!U('47A-4').id&&L.none47===2,'47A 수수료 · 제시 경로 = 서류 요구 아님 (넣지 않음)',L.none47);
const iv=L.units.find(u=>u.doc==='IV'&&u.keys.vals.length); eq(iv&&iv.keys.vals,['TP-PO0000000123','LRS-TEST1'],'IV 값 = 괄호 안 번호 그대로 (IP-PO 안의 「PO」 를 라벨로 보지 않음)');
const ins=L.units.filter(u=>u.doc==='INS'&&u.keys.phrase); ok(ins.length>=2&&ins.some(u=>/^COVERING INSTITUTE CARGO CLAUSES A \(ICC 2009\)/.test(u.keys.phrase)),'保険 문 = 동사부터 원문 (COVERING …)',ins.map(u=>u.keys.phrase));
const be=L.units.find(u=>u.doc==='BENE'&&u.keys.phrase); ok(!!be&&be.keys.cert&&/^ONE SET OF NON NEGOTIABLE DOCUMENTS SHOULD BE SENT/.test(be.keys.phrase),'受益者証明 = CERTIFYING THAT 뒤 원문',be&&be.keys);
eq(DOC.doc51('CERTIFICATE OF QUALITY AND QUANTITY ISSUED BY BENEFICIARY IN 02 ORIGINALS'),'QQ','「CERTIFICATE OF QUALITY」 = Q&Q');
eq(DOC.docAll51('POLICY/CERTIFICATE OF INSURANCE'),['INS'],'「POLICY/CERTIFICATE OF INSURANCE」 = 保険');
eq(DOC.units51('INSURANCE MUST COVERING ALL RISK, CLAIM PAYABLE IN TESTCITY IN THE CURRENCY OF THE LC.INSURANCE POLICY OR CERTIFICATE MUST STATE THE NAME OF AGENT').length>=2,true,'「LC.INSURANCE」 (句点 뒤 공백 없음) 에서 자름');
eq(DOC.fdLed51('',{}).units,[],'L/C 원문 없음 = 원장 0');

console.log('(b) 판정');
const T0={IV:'COMMERCIAL INVOICE\nPURCHASE ORDER NUMBER (TP-PO0000000123) CONTRACT NUMBER\n(LRS-TEST1)\nL/C NO.: TESTLC0000000001DATEDON NOV 06,2026\nIMPORT LICENCE NO. TL-00123',
  PL:'PACKING LIST\nL/C NO. TESTLC0000000001\nIMPORT LICENCE NO. TL-00123\nGROSS WEIGHT 21.48 NET WEIGHT 21.48',
  BENE:"BENEFICIARY'S CERTIFICATE\nWE CERTIFY THAT ONE SET OF NON NEGOTIABLE DOCUMENTS HAVE BEEN SENT TO THE APPLICANT BY EMAIL WITHIN 3 DAYS AFTER SHIPMENT.\nL/C NO. TESTLC0000000001"};
const INS_OK='MARINE CARGO POLICY\nCOVERING INSTITUTE CARGO CLAUSES A (ICC 2009) FOR 110 PCT OF INVOICE VALUE, SHOWING CLAIM PAYABLE IN TESTCITY IN THE CURRENCY OF THE CREDIT';
const run=(X)=>{ const its=DOC.fdcLed51(L, Object.assign({T:T0, bl:{text:'BILL OF LADING\nL/C NO. TESTLC0000000001', rows:true}, ins:[{name:'TEST_IP.pdf', text:INS_OK}]}, X||{})); const by={}; its.forEach(i=>{ by[i.id.slice(1)]=i; }); return {its, by}; };
const st=i=>!i?'-':i.ok===true?'ok':i.ok===false?(i.minor?'tri':'ng'):'?';
{ const {its,by}=run(); ok(its.every(i=>i.grp==='LED'&&i.cls==='FD'&&i.key===('l_'+i.id.slice(1))),'행 = LED · key l_{id}');
  eq(st(by[iv.id]),'ok','IV 값 (괄호 안 번호) ✓');
  eq(st(by['47A-1']),'ok','47A L/C 번호 — 「…0001DATEDON」 붙음도 ✓ (IV) · PL · BENE ✓');
  eq(st(by['47A-2']),'ok','47A IMPORT LICENCE (IV · PL) ✓');
  ins.forEach(u=>eq(st(by[u.id]),'ok','保険 문 그대로 ✓ '+u.id));
  eq(st(by[be.id]),'ok','証明 SHOULD BE ↔ HAVE BEEN = ✓ (M-20)'); ok(/SHOULD BE/.test(by[be.id].why),'✓ 이유 = 時制 (M-20)',by[be.id].why); }
{ const {by}=run({ins:[{name:'TEST_IP.pdf', text:'MARINE CARGO POLICY\nINSTITUTE CARGO CLAUSES (A) ICC 2009 COVERING FOR 110 PCT OF INVOICE VALUE\nCLAIM PAYABLE IN TESTCITY IN THE CURRENCY OF THE CREDIT SHOWING'}]});
  const u=ins.find(u=>/^COVERING/.test(u.keys.phrase)); eq(st(by[u.id]),'tri','保険 表現 (낱말은 다 있음) = △ (M-17)'); ok(/表現/.test(by[u.id].why),'△ 이유 表現',by[u.id].why); }
{ const {by}=run({ins:[{name:'TEST_IP.pdf', text:'MARINE CARGO POLICY\nCOVERING INSTITUTE CARGO CLAUSES (A) FOR 110 PCT OF INVOICE VALUE'}]});
  const u=ins.find(u=>/^COVERING/.test(u.keys.phrase)); eq(st(by[u.id]),'ng','保険 欠落 ((ICC 2009) 없음) = ✗ (M-17)'); ok(/ICC/.test(by[u.id].why)&&/欠落/.test(by[u.id].why),'✗ 이유 = 빠진 낱말',by[u.id].why); }
{ const {by}=run({ins:[{name:'TEST_IP.pdf', text:INS_OK},{name:'TO BANK p.5', text:'MARINE CARGO POLICY\nCOVERING INSTITUTE CARGO CLAUSES (A)'}]});
  const u=ins.find(u=>/^COVERING/.test(u.keys.phrase)); eq(st(by[u.id]),'ng','保険 2 개 (_IP · TO BANK) = 나쁜 쪽 (M-14)'); ok(/TO BANK p\.5/.test(by[u.id].why),'이유에 어느 보험증',by[u.id].why); }
{ const {by}=run({ins:[]}); const u=ins[0]; eq(st(by[u.id]),'?','保険 글 · 판독 없음 = 不明'); }
{ const {by}=run({T:Object.assign({},T0,{BENE:"BENEFICIARY'S CERTIFICATE\nWE CERTIFY THAT ONE SET OF NON NEGOTIABLE DOCUMENTS WILL BE SENT TO THE APPLICANT BY EMAIL WITHIN 3 DAYS AFTER SHIPMENT."})}); eq(st(by[be.id]),'ng','証明 WILL BE = ✗ (M-20)'); }
{ const {by}=run({T:Object.assign({},T0,{BENE:"BENEFICIARY'S CERTIFICATE\nWE CERTIFY THAT ONE SET OF DOCUMENTS HAVE BEEN SENT TO THE APPLICANT."})}); eq(st(by[be.id]),'ng','証明 문 빠짐 = ✗'); }
{ const {by}=run({T:Object.assign({},T0,{BENE:undefined})}); eq(st(by[be.id]),'?','FD 에 그 서류 쪽 없음 = 不明'); ok(/FD にこの書類の頁がない/.test(by[be.id].why),'이유',by[be.id].why); }
{ const {by}=run({T:Object.assign({},T0,{BENE:''})}); eq(st(by[be.id]),'?','스캔 (글 없음) = 不明 (目で確認)'); }
{ const {by}=run({T:Object.assign({},T0,{IV:T0.IV.replace('TP-PO0000000123','TP-PO0000000124')})}); eq(st(by[iv.id]),'ng','값 1 글자 다름 = ✗'); }
{ const {by}=run({T:Object.assign({},T0,{IV:T0.IV.replace('(TP-PO0000000123)','(TP-PO0000000123X)')})}); eq(st(by[iv.id]),'ng','값 뒤에 글자 붙음 = ✗ (낱말 경계 · #20)'); }
{ const {by}=run({T:Object.assign({},T0,{IV:T0.IV.replace('TP-PO0000000123','TP PO0000000123')})}); eq(st(by[iv.id]),'tri','값 기호만 다름 = △'); }
{ const u={id:'x', doc:'INS', docs:['INS'], keys:{quote:[], vals:['TESTLC0000000001'], lcno:'', phrase:''}};
  eq(DOC.hayChk51(u,'L/C NO. TESTLC000000000I',{ocr:true}).st,'tri','AI 판독 I ↔ 1 = △ (읽기 차이 의심)');
  eq(DOC.hayChk51(u,'L/C NO. TESTLC000000000I',{}).st,'ng','글자층 I ↔ 1 = ✗ 그대로');
  eq(DOC.hayChk51(u,'L/C NO. TESTLC0000000002',{ocr:true}).st,'ng','AI 판독 · 숫자 다름 = ✗ 그대로'); }
{ const u={id:'x', doc:'BENE', docs:['BENE'], keys:{quote:[], vals:[], lcno:'', phrase:'SENT TO BUYER(AT)EXAMPLE.TEST', cert:true}}; eq(DOC.hayChk51(u,'SENT TO BUYER@EXAMPLE.TEST',{}).st,'ok','(AT) ↔ @ = ✓ (M-19)'); eq(DOC.hayChk51(u,'SENT TO BUYER@EXAMPL.TEST',{}).st,'ng','@ 뒤 글자 다름 = ✗'); }

console.log('(c) 通数');
if(FD){ const tb=(ty,mark,n,first)=>({page:n, r1:{doc_type:ty, mark, signed:true, first:first!==false}, r2:{doc_type:ty, mark, signed:true, first:first!==false}});
  const T3=FD.tbTally({pages:[tb('IV','ORIGINAL',1),tb('IV','ORIGINAL',2),tb('IV','ORIGINAL',3),tb('PL','ORIGINAL',4),tb('PL','COPY',5),tb('INS','ORIGINAL',6),tb('INS','DUPLICATE',7)]});
  const cu=(t,d)=>DOC.cnt51({text:t}, d, T3, FD.countsOf), U1=L.units.find(u=>u.doc==='BL'&&u.kind==='count'&&!u.keys.quote.length);
  eq(cu('SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS','IV').st,'ok','IV 3 ORIGINALS ↔ TO BANK 원본 3 = ✓'); const c3=cu('PACKING LIST IN 3 ORIGINALS','PL'); eq(c3.st,'ng','PL 3 ORIGINALS ↔ 원본 1 = ✗'); ok(/原本が足りない|足りない/.test(c3.why),'✗ 이유',c3.why);
  eq(cu('PACKING LIST IN 1 ORIGINAL AND 3 COPIES','PL').st,'tri','写し 모자람 = △');
  eq(DOC.cnt51({text:'IN 3 ORIGINALS'}, 'IV', {t:{}, unsure:[9]}, FD.countsOf).st,null,'2 번 판별이 다른 쪽 있음 = 不明');
  eq(DOC.cnt51({text:'IN 3 ORIGINALS'}, 'IV', null, FD.countsOf).st,null,'TO BANK 판별 없음 = 不明 (目で確認)');
  eq(DOC.cnt51({text:'SHOWING GROSS WEIGHT'}, 'PL', T3, FD.countsOf),null,'통수 글 없음 = 통수 판정 안 함');
  const C=DOC.fdcCounts51(LC, {tally:T3}, FD.countsOf); ok(C.some(c=>c.doc==='IV'&&c.res==='✓')&&C.some(c=>c.doc==='PL'&&c.res==='✗'),'通数 표 = L/C 원문 + 판정',C);
  if(U1) eq(DOC.cnt51(U1,'BL',FD.tbTally({pages:[tb('BL','ORIGINAL',1)]}),FD.countsOf),null,'B/L FULL SET = 통수 표가 아니라 OBL チェック (原本の通数) 에서');
} else console.log('  (fd_bench 고정판 없음 — 通数 시험 건너뜀)');

console.log('(d) 열쇠 없는 요구 — AI 인용');
{ const X={T:T0, bl:{text:'', rows:true}, ins:[{name:'TEST_IP.pdf', text:INS_OK}]}; const A=DOC.aiUnits51(L, X);
  ok(A.length>=1&&A.every(u=>!u.keys.phrase&&!u.keys.vals.length&&!u.keys.lcno&&!u.keys.quote.length),'AI 에 묻는 단위 = 열쇠 없는 것만',A.map(u=>u.id));
  ok(!A.some(u=>u.tag==='46A'&&u.kind==='count'&&FD&&DOC.cnt51(u,u.doc,null,FD.countsOf)),'通数 단위 = AI 에 묻지 않음 (X 에 countsOf 있을 때)');
  const sw=L.units.find(u=>u.doc==='PL'&&/SHOWING GROSS WEIGHT/.test(u.text)); ok(!!sw&&A.some(u=>u.id===sw.id),'PL SHOWING GROSS WEIGHT … = AI 대상');
  const q=DOC.aiAsk51(A, X); ok(q.indexOf(sw.text)>=0&&q.indexOf('GROSS WEIGHT 21.48')>=0&&/verbatim/.test(q),'물음 = 원문 요구 + 서류 글');
  eq(DOC.aiParse51('x [{"id":"'+sw.id+'","found":true,"quote":"GROSS WEIGHT 21.48 NET WEIGHT 21.48"}] y')[sw.id],{found:true, quote:'GROSS WEIGHT 21.48 NET WEIGHT 21.48'},'답 읽기');
  const j=a=>{ const its=DOC.fdcLed51(L, Object.assign({}, X, {ai:{[sw.id]:a}})); return its.find(i=>i.id==='L'+sw.id); };
  eq(st(j(null)),'?','AI 없음 = 不明'); eq(st(j({found:true, quote:'GROSS WEIGHT 21.48 NET WEIGHT 21.48'})),'ok','AI 인용이 서류 글에 있음 = ✓');
  eq(st(j({found:true, quote:'GROSS WEIGHT 99.99 FOR EACH CONTAINER'})),'tri','AI 인용이 서류 글에 없음 = △ (AI 말만 믿고 ✓ 0)');
  eq(st(j({found:false, quote:''})),'tri','AI 못 찾음 = △ (✗ 아님)'); eq(st(j({found:true, quote:'21.48'})),'tri','너무 짧은 인용 = △'); }

console.log('(e) B/L 단위 = B/L 원장');
{ const bu=L.units.filter(u=>u.doc==='BL'&&u.led&&u.led.length); ok(bu.length>=2,'B/L 단위 ↔ led49 (MARKED · Notify)',bu.map(u=>u.id));
  const a=DOC.fdcLed51(L,{T:T0, bl:{text:'X', rows:true}, ins:[]}).filter(i=>bu.some(u=>'L'+u.id===i.id)); ok(a.length&&a.every(i=>i.na&&i.ok===null),'B/L 행 (OBL チェック) 있음 = 2 번 세지 않음 (na)');
  const BL="BILL OF LADING\nCONSIGNEE: TO ORDER OF TEST BANK\nNOTIFY PARTY: TESTBUYER CO LTD\nTELL: 0900000001\nEMAIL: BUYER@EXAMPLE.TEST\nFREIGHT AND DTHC PREPAID";
  const b=DOC.fdcLed51(L,{T:T0, bl:{text:BL, rows:false}, ins:[]}), n=b.find(i=>bu.some(u=>'L'+u.id===i.id&&u.led.some(v=>v.kind==='notify')));
  eq(st(n),'ng','B/L 행 없음 = ledChk49 (TELL ↔ TEL = ✗)'); const m=b.find(i=>bu.some(u=>'L'+u.id===i.id&&u.led.some(v=>v.kind==='marked'))); eq(st(m),'ok','MARKED FREIGHT AND DTHC PREPAID ✓');
  const c=DOC.fdcLed51(L,{T:T0, bl:{text:'', rows:false}, ins:[]}).find(i=>i.id===n.id); eq(st(c),'?','B/L 글 없음 = 不明 (OBL チェック AI)'); }

console.log('(f) 앱');
{ const A=fnMap(HTML), run0=A['doc-app:fdcRun']||'', ai=A['doc-app:fdcAi51']||'', foot=A['doc-app:fdcLedFoot51']||'', h=A['doc-app:fdcHtml']||'';
  ok(/DOC\.fdLed51\(lcRaw/.test(run0)&&/DOC\.fdcLed51\(L51, X51\)/.test(run0)&&/DOC\.fdcCounts51\(/.test(run0),'fdcRun = 원장 · 通数 표');
  ok(/F\.insPicks\(/.test(run0)&&/fdInsAi\(F, iv, S\.folders\[iv\]\.files, tbAi, tb, null, \{pick:p\}\)/.test(run0)&&/insAis\.length>1\?\{insAis\}/.test(run0),'fdcRun = 保険 _IP · TO BANK 둘 다 (M-14 · insWording 나쁜 쪽)');
  ok(/led0\.length\?\(reqErr\?\[DOC\.fdcReqErr37\(reqErr\)\]:\[\]\):req\?DOC\.fdcDocReq/.test(run0),'원장 있음 = 옛 요건표 문언 (140 자 · AI 기대) 안 씀 · 없음 = 옛 줄 그대로');
  ok(/chainUpdate\(iv, 'fd'/.test(run0),'鎖 fd 열 = 그대로 (원장 행 포함)');
  ok(/aiPost\(key, \{model:BLCHK_AI\.model/.test(ai)&&!/spPut|graphFetch|chainUpdate/.test(ai)&&(ai.match(/aiPost\(/g)||[]).length===1,'fdcAi51 = AI 1 번 · 저장 0');
  ok(/DOC\.aiUnits51/.test(foot)&&/data-fdcai/.test(foot),'AI 단추 (열쇠 없는 요구가 있을 때)');
  ok(/'LED'/.test(h)&&/fdcLedFoot51\(iv, X\)/.test(h)&&/COUNT_RES/.test(h),'fdcHtml = 원장 묶음 · 通数 判定 칸');
  ok(/\[data-fdcai\]'\)\.forEach\(b=>\{ b\.onclick=\(\)=>fdcAi51\(b\.dataset\.fdcai\); \}\)/.test(HTML),'단추 묶음');
  ok(/FDC_GRP:\['INS','DOCS','LED'\]/.test(HTML),'L/C 읽기 실패 (R87) = 원장 행도 숨김'); }
console.log(fail?'❌ FAIL '+fail+' / PASS '+pass:'✅ PASS '+pass);
process.exitCode=fail?1:0;
