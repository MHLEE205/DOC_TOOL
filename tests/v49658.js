/* v0.49.6.58 시험 (지시서 D-00 R96X · 형님 #115 · 미츠나리 M-50 · #52 · #20) — 가짜 값만 (TESTBUYER · TEST BANK · TESTLINE · TESTLC0001 · example.test) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.58 · 푸터 ✦ · r96x 로 되돌리면 v0.49.6.57 (42d95bb) 와 바이트 같음 · 바뀐 함수 = lcDocs50 · fdLed51 · fdcLed51 (+ 새 amendOps58 · amendApply58 · amendRows58 · lcSec 1 줄) · 쓰기 함수 글자 그대로 · 화면 글자 한글 0 · 使い方 m47
   (a) L/C Amend (MT707 46B · 47B): 「UNDER FIELD 46A POINT n, AMENDED TO」 = 바꿈 · 「PLEASE DELETE 46A POINT n」 = 지움 (번호 그대로 · 행 0) · /DELETE/ n. … /ADD/ n. … = 바꿈 · 「UNDER FIELD 47A POINT n」 다음 줄 = 바꿈
       옛 판 = 46A 원래 글 그대로 (지운 受益者証明 을 ✗ 로 셈 = M-006 의 거짓 ✗)
   (b) 읽지 못한 Amend 글 = FD 표에 「不明」 행 (조용히 원래 글을 쓰지 않음) · 반영한 Amend = 설명 행 (✓)
   (c) M-50: 47A 船会社 禁止 · PACKING · 船積前検査 = 열쇠 없는 행 (B/L · Packing List · 証明書) · 옛 판 = 행 없음
   (d) Amend · M-50 글이 없는 L/C = 옛 판과 단위 · 판정 같음
   (e) 使い方 m47 (8 · 8-3 장 · 한글 0)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96u').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.59 (R96U): R96U 바뀜 되돌림 (새 시험 = v49659.js) */
const R=require('./r96x');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('42d95bb','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.58<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.58'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.58 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96x 로 되돌리면 v0.49.6.57 (42d95bb) 와 바이트 같음');
eq(R.PAIRS.length,9,'바뀐 곳 9 (title · CFG · lcSec + 새 함수 · lcDocs50 · fdLed51 3 · fdcLed51 · 내보내기)');
{ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-core:fdLed51','doc-core:fdcLed51','doc-core:lcDocs50'],'바뀐 함수 = lcDocs50 · fdLed51 · fdcLed51 만 (판정 함수 · 쓰기 함수 글자 그대로)'); eq(add,['doc-core:amendApply58','doc-core:amendOps58','doc-core:amendRows58'],'새 함수 = amendOps58 · amendApply58 · amendRows58'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut) 글자 그대로',keys.length);
  ok(['amendOps58','amendApply58','amendRows58'].every(f=>!/spPut|graphMail|fetch\(|\.put\(|localStorage/.test(B['doc-core:'+f])),'새 함수 = 쓰기 · 네트워크 0'); }
ok(!HG.test(JSON.stringify(DOC.V49658,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49658) 한글 0');
ok(/^L\/C の Amend（\{t\}）に TOOL が読めない文があります/.test(DOC.V49658.UNK)&&/^L\/C の Amend を反映/.test(DOC.V49658.DONE),'Amend 문구 = 일본어');

/* 가짜 L/C — 46A 5 · 47A 5 · Amend 46B (1 바꿈 · 4 지움) · 47B (/DELETE/ 5 · /ADD/ 5) */
const BASE=[' DOCUMENTS REQUIRED            :46A',
  '        1. SIGNED COMMERCIAL INVOICE IN 2 ORIGINALS.',
  '        2. PACKING LIST IN 2 ORIGINALS.',
  "        3. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER OF TEST BANK, MARKED 'FREIGHT PREPAID', NOTIFY APPLICANT.",
  '        4. BENEFICIARY\'S CERTIFICATE CERTIFYING THAT 1 ORIGINAL INVOICE HAVE BEEN SENT DIRECTLY TO TESTBUYER.',
  '        5. CERTIFICATE OF ORIGIN IN 1 ORIGINAL.',
  ' ADDITIONAL CONDITIONS         :47A',
  '        1. ALL DOCUMENTS MUST INDICATE L/C NUMBER TESTLC0001.',
  '        2. B/L ISSUED BY: TESTLINE A, TESTLINE B PROHIBITED',
  '        3. PACKING: BALED OR BULKED.',
  '        4. ALL CARGO HAVE TO BE VERIFIED/INSPECTED IN THE LOADING COUNTRY BEFORE SHIPMENT BY SURVEYOR APPROVED BY TEST AGENCY.',
  '        5. PARTIAL SHIPMENT: ALLOWED IN MAXIMUM 3 SHIPMENTS.'];
const AMD=[' DATE OF AMENDMENT             :30   NOV 17, 2026',
  ' DOCUMENTS REQUIRED            :46B', '        /REPALL/', '        .', '        UNDER FIELD 46A POINT 1, AMENDED TO :', '        SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS AND 3 COPIES', '        .', '        PLEASE DELETE 46A POINT 4',
  ' ADDITIONAL CONDITIONS         :47B', '        /DELETE/', '        5. PARTIAL SHIPMENT: ALLOWED IN MAXIMUM 3 SHIPMENTS.', '        /ADD/', '        5. PARTIAL SHIPMENT: ALLOWED.', '        .', '        ALL OTHER TERMS AND CONDITIONS REMAIN UNCHANGED'];
const LC=BASE.concat(AMD).join('\n')+'\n', LC0=BASE.join('\n')+'\n';

console.log('(a) Amend 반영');
{ const t=DOC.lcSec(LC,'46A'), t0=D0.lcSec(LC,'46A');
  ok(/^1\. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS AND 3 COPIES$/m.test(t)&&/^4\. DELETED BY AMENDMENT$/m.test(t)&&/^5\. CERTIFICATE OF ORIGIN/m.test(t),'46A: 1 = 새 글 · 4 = DELETED BY AMENDMENT (번호 그대로) · 5 그대로',t);
  ok(/IN 2 ORIGINALS/.test(t0)&&/BENEFICIARY'S CERTIFICATE/.test(t0),'옛 판 = 원래 글 (1 = 2 ORIGINALS · 4 受益者証明 남음)');
  const a=DOC.amendOps58(LC,'46A'), b=DOC.amendOps58(LC,'47A');
  eq(a.ops.map(o=>o.op+o.n),['set1','del4'],'46B ops = 1 바꿈 · 4 지움'); eq(a.unk,[],'46B 읽지 못한 글 0');
  eq(b.ops.map(o=>o.op+o.n),['del5','set5'],'47B ops = /DELETE/ 5 · /ADD/ 5'); eq(b.unk,[],'47B 결정 문구 (ALL OTHER TERMS) = 건너뜀');
  ok(/^5\. PARTIAL SHIPMENT: ALLOWED\.$/m.test(DOC.lcSec(LC,'47A')),'47A 5 = /ADD/ 글');
  const r=DOC.lcDocs50(LC).rows, r0=D0.lcDocs50(LC).rows;
  eq(r.map(x=>x.no),['1','2','3','5'],'lcDocs50 = 지운 4 행 없음 (5 는 5 그대로)'); eq(r0.map(x=>x.no),['1','2','3','4','5'],'옛 판 = 4 있음');
  ok(/3 ORIGINALS AND 3 COPIES/.test(r[0].text),'lcDocs50 1 = 새 통수 글');
  const L=DOC.fdLed51(LC,{lcNo:'TESTLC0001'}), L0=D0.fdLed51(LC,{lcNo:'TESTLC0001'});
  ok(!L.units.some(u=>u.id.startsWith('46A-4')),'fdLed51 = 46A-4 (受益者証明) 단위 없음'); ok(L0.units.some(u=>u.id.startsWith('46A-4')&&u.doc==='BENE'),'옛 판 = 46A-4 受益者証明 단위 있음 (M-006 꼴)');
  const all=L.units.find(u=>u.id==='47A-1'); ok(all&&all.docs.indexOf('BENE')<0,'47A 「ALL DOCUMENTS」 = 지운 受益者証明 제외',all&&all.docs);
  ok(L.amend&&L.amend[46].ops.length===2&&L.amend[47].ops.length===2,'fdLed51.amend = 46 · 47 ops'); }
{ /* 다른 꼴: 「UNDER FIELD 47A POINT n」 다음 줄 · 「… POINT n, PLEASE AMENDED TO : n.글」 */
  const X=BASE.concat([' ADDITIONAL CONDITIONS         :47B','        /DELETE/','        .','        UNDER FIELD 47A POINT 3','        .','        3. PACKING: BALED OR BULKED.','        /ADD/','        .','        UNDER FIELD 47A POINT 3','        .','        3. PACKING: BALED, BUNDLED OR BULKED.']).join('\n');
  eq(DOC.amendOps58(X,'47A').ops.map(o=>o.op+o.n+(o.text?':'+o.text:'')),['del3','set3:PACKING: BALED, BUNDLED OR BULKED.'],'「UNDER FIELD 47A POINT 3」 + 「3. 글」 = 바꿈');
  const Y=BASE.concat([' ADDITIONAL CONDITIONS         :47B','        /REPALL/','        .','        UNDER FIELD 47A ADDITIONAL CONDITIONS POINT 2, PLEASE AMENDED','        TO :','        2.B/L RELEASE FROM TESTLINE C ARE PROHIBITED','        .','        ADD','        ALL OTHER TERMS AND CONDITIONS REMAIN UNCHANGED','        .','        BEST REGARDS']).join('\n');
  const o=DOC.amendOps58(Y,'47A'); eq(o.ops.map(x=>x.op+x.n+':'+x.text),['set2:B/L RELEASE FROM TESTLINE C ARE PROHIBITED'],'「POINT 2, PLEASE AMENDED TO : 2.글」 = 2 바꿈 (앞 번호 뗌)'); eq(o.unk,[],'ADD · BEST REGARDS = 건너뜀'); }

console.log('(b) 읽지 못한 Amend = 不明 행 · 반영 = 설명 행');
{ const U=BASE.concat([' DOCUMENTS REQUIRED            :46B','        /ADD/','        INSURANCE POLICY IN DUPLICATE ADDED AS NEW REQUIREMENT']).join('\n');
  const a=DOC.amendOps58(U,'46A'); ok(a.unk.length===1&&/INSURANCE POLICY/.test(a.unk[0]),'모르는 꼴 = unk');
  eq(DOC.lcSec(U,'46A'),DOC.lcSec(LC0,'46A'),'모르는 꼴 = 46A 는 그대로 (지어내지 않음)');
  const X={T:{IV:'COMMERCIAL INVOICE TESTLC0001',PL:'PACKING LIST TESTLC0001',CO:'CERTIFICATE OF ORIGIN TESTLC0001'}, bl:{text:'BILL OF LADING TESTLC0001 FREIGHT PREPAID', rows:false}, ins:[], ai:null, countsOf:null, tally:null};
  const its=DOC.fdcLed51(DOC.fdLed51(U,{lcNo:'TESTLC0001'}), X), r=its.find(i=>i.id==='LAMD46');
  ok(r&&r.ok===null&&/TOOL が読めない文があります — 原文で確認/.test(r.why)&&r.led51&&r.led51.doc==='ALL','FD 표 = 「L/C Amend — 46B」 不明 행',r);
  const its2=DOC.fdcLed51(DOC.fdLed51(LC,{lcNo:'TESTLC0001'}), X), r2=its2.find(i=>i.id==='LAMD46'), r3=its2.find(i=>i.id==='LAMD47');
  ok(r2&&r2.ok===true&&/46A-4 削除/.test(r2.why)&&/46A-1 変更/.test(r2.why),'반영 = ✓ 설명 행 (46A-4 削除 · 46A-1 変更)',r2); ok(r3&&/47A-5/.test(r3.why),'47B 반영 행');
  ok(!its2.some(i=>/^L46A-4/.test(i.id)),'지운 受益者証明 행 = 없음 (거짓 ✗ 0)');
  const its0=D0.fdcLed51(D0.fdLed51(LC,{lcNo:'TESTLC0001'}), Object.assign({},X,{T:Object.assign({BENE:'WE CERTIFY THAT DOCUMENTS HAVE BEEN SENT.'},X.T)}));
  ok(its0.some(i=>/^L46A-4/.test(i.id)&&i.ok===false),'옛 판 = 지운 受益者証明 을 ✗ (M-006 꼴)');
  ok(!DOC.fdcLed51(DOC.fdLed51(LC0,{lcNo:'TESTLC0001'}), X).some(i=>/^LAMD/.test(i.id)),'Amend 없는 L/C = Amend 행 없음'); }

console.log('(c) M-50 47A = 열쇠 없는 행');
{ const L=DOC.fdLed51(LC0,{lcNo:'TESTLC0001'}), L0=D0.fdLed51(LC0,{lcNo:'TESTLC0001'});
  const g=id=>L.units.find(u=>u.id===id), g0=id=>L0.units.find(u=>u.id===id);
  eq([g('47A-2')&&g('47A-2').docs,g('47A-3')&&g('47A-3').docs,g('47A-4')&&g('47A-4').docs],[['BL'],['PL'],['CERT']],'船会社 禁止 = B/L · PACKING = Packing List · 船積前検査 = 証明書');
  ok(['47A-2','47A-3','47A-4'].every(id=>{ const k=g(id).keys; return !k.quote.length&&!k.vals.length&&!k.lcno&&k.m50; }),'세 행 = 열쇠 없음 (k.m50)');
  ok(!g0('47A-2')&&!g0('47A-3')&&!g0('47A-4'),'옛 판 = 행 없음 (none47)');
  ok(g('47A-2').text==='B/L ISSUED BY: TESTLINE A, TESTLINE B PROHIBITED'&&LC0.indexOf(g('47A-2').text)>=0,'행 글 = L/C 원문 그대로 (이어진 조각)');
  const its=DOC.fdcLed51(L,{T:{IV:'X',PL:'PACKING LIST',CO:'X'}, bl:{text:'BILL OF LADING', rows:false}, ins:[], ai:null, countsOf:null});
  ['47A-2','47A-3','47A-4'].forEach(id=>{ const i=its.find(x=>x.id==='L'+id); ok(i&&i.ok===null,'FD 행 '+id+' = 不明 (要件を AI で確認 · 目で確認)',i); });
  ok(L.none47===1,'남은 none47 = 47A-5 (分割 · 서류 요구 아님)',L.none47); }

console.log('(d) Amend · M-50 없는 L/C = 옛 판과 같음');
{ const P=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.','        2. PACKING LIST IN 3 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST INDICATE L/C NUMBER TESTLC0001.','        2. DISCREPANCY FEE USD 50.00 WILL BE DEDUCTED.'].join('\n');
  eq(DOC.lcSec(P,'46A'),D0.lcSec(P,'46A'),'lcSec 46A 같음'); eq(DOC.lcSec(P,'47A'),D0.lcSec(P,'47A'),'lcSec 47A 같음'); eq(DOC.lcSec(P,'45A'),D0.lcSec(P,'45A'),'45A = 손대지 않음');
  const s=L=>L.units.map(u=>[u.id,u.docs,u.text]); eq(s(DOC.fdLed51(P,{})),s(D0.fdLed51(P,{})),'fdLed51 단위 같음');
  eq(JSON.stringify(DOC.lcDocs50(P)),JSON.stringify(D0.lcDocs50(P)),'lcDocs50 같음');
  eq(JSON.stringify(DOC.blLedger96(LC,{}).units),JSON.stringify(D0.blLedger96(LC,{}).units),'B/L 원장 (blLedger96) = 이 가짜 L/C 의 B/L 항목은 Amend 밖 → 같음'); }

console.log('(e) 使い方 m47');
{ const M=require('./r96u').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))); ok(M.version==='m47'&&M.tool==='v0.49.6.58','manual.json m47 · tool v0.49.6.58',[M.version,M.tool]);
  const s8=M.sections.find(x=>x.id==='8'), s83=M.sections.find(x=>x.id==='8-3');
  ok(s8&&/Amend（訂正電文の 46B · 47B）/.test(s8.md)&&/船積前の検査/.test(s8.md)&&!/まだ TOOL の行がありません/.test(s8.md),'8 장 = Amend 반영 · 47A 새 행 (옛 「まだ TOOL の行がありません」 없음)');
  ok(s83&&/NG = L\/C の字が書類に無い · 数字 · 綴りが違う時だけ/.test(s83.md)&&/OK にはしません/.test(s83.md),'8-3 장 = NG · 要目視 기준');
  ok(!HG.test(JSON.stringify(M)),'manual.json 한글 0'); ok(!/#\d{2,3}\b|\bN\d{2,3}\b|M-\d{2}\b/.test(s8.md+s83.md),'결정 · N · M 번호 0');
  eq(JSON.stringify(R.manual(M)),git('42d95bb','manual/manual.json')?JSON.stringify(JSON.parse(git('42d95bb','manual/manual.json'))):'','r96x.manual (m47 → m46) = 42d95bb 의 manual.json'); }

console.log(fail?`❌ ${fail} FAIL / ${pass+fail}`:`✅ ALL PASS ${pass}`); process.exit(fail?1:0);
