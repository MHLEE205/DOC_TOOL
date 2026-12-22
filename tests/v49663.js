/* v0.49.6.63 시험 (지시서 D-00 R96R · 미츠나리 M-50 · M-51 · M-52 · M-69 · #20 · #42 · #52) — 가짜 값만 (TESTLC · TESTLINE · example.test) · 네트워크 없음 · AI 0 · 메일 보내기 0
   (0) 판 0.49.6.63 · 푸터 ✦ · r96r 로 되돌리면 v0.49.6.62 (dc1a9e3) 와 바이트 같음 · 바뀐 함수 = fdLed51 · fdcLed51 (근거 글) · fdcRun (원장에 B/L の形) 만 · 새 함수 = blExc63 · 쓰기 함수 (WRITE_FNS · guard* · askPut) 글자 그대로 · 使い方 m51
   (a) M-51 — 47A 「ALL … MUST INDICATE OUR LC NUMBER, EXCEPT FOR TELEX RELEASED OR SURRENDERED B/L OR NON-NEGOTIABLE SWB AND INSURANCE」 = B/L の形 OBL (発行済み · 字 → L/C bl_form) = B/L にも要る · TELEX · SURRENDERED · SWB = 外す · 形が分からない = 要る (厳しい方) · 「EXCEPT FOR BILL OF LADING」 (形を言わない) = 前と同じ 外す · 同じ꼴 「SIGNED AND/OR STAMPED … EXCEPT TELEX …」 도 같음 · FD チェック 행 = B/L 의 字에 L/C 番号 없음 ✗ · 있음 ✓
   (b) M-52 — SPLIT47: 「LC NO. 5. ALL …」 = 자름 · 「NO.04.PI-…」 「NO 04.PI-…」 「NO. 04.PI-…」 = 안 자름 (값 꼴) · led49 같은 자름
   (c) M-69 — docCount50: 「PLUS 3 COPIES」 「PLUS 1 COPY」 「PLUS 3 COPIES NON NEGOTIABLE BILL OF LADING」 = 원문 통수 · 옛 꼴 그대로
   (d) #52 — 「… ON ALL SHIPPING DOCUMENTS EXCEPT BL」 = 全書類 − B/L (옛 판 = B/L 만)
   (e) M-50 — 47A 船会社 禁止 · PACKING · 船積前検査 = 열쇠 없는 행 (그대로) · (f) 이 꼴 없는 L/C = 옛 판과 단위 같음 · (g) 使い方 m51
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96x2').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.64 (R96X2): R96X2 바뀜 되돌림 (새 시험 = v49664.js) */
const R=require('./r96r');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('dc1a9e3','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.63<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.63'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.63 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96r 로 되돌리면 v0.49.6.62 (dc1a9e3) 와 바이트 같음');
eq(R.PAIRS.length,11,'바뀐 곳 11 (title · CFG · SPLIT47 · docCount50 CNT_RE · fdLed51 2 · fdcLed51 · V49663 + blExc63 · fdcRun · 내보내기 · ALL47)');
{ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:fdcRun','doc-core:fdLed51','doc-core:fdcLed51'],'바뀐 함수 = fdcRun · fdLed51 · fdcLed51 만'); eq(add,['doc-core:blExc63'],'새 함수 = blExc63'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut) 글자 그대로',keys.length);
  ok(!/spPut|graphMail|fetch\(|\.put\(|localStorage/.test(B['doc-core:blExc63']),'blExc63 = 쓰기 · 네트워크 0');
  const fr=B['doc-app:fdcRun'], fr0=A['doc-app:fdcRun']; ok(fr.replace(", blForm:req&&req.bl_form||null, blAct:blIssuedFor(iv)||(blText?DOC.blTextKind(blText).k||'':'')}):null, insSrc=[];   /* v0.49.6.63 (R96R · M-51): 47A EXCEPT の B/L = 形で */","}):null, insSrc=[];")===fr0,'fdcRun = fdLed51 에 B/L の形 (bl_form · 発行済み · 字) 넘김 1 곳만'); }
ok(!HG.test(JSON.stringify(D.V49663,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49663) 한글 0');

/* 가짜 L/C — SG 꼴 (46A B/L = 写し · 47A 6 = 署名 · 8 = L/C 番号) */
const LC=[' DOCUMENTS REQUIRED            :46A',
  '        1/ SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS PLUS 3 COPIES.',
  '        2/ THREE PHOTOCOPIES OF TELEX RELEASED OR SURRENDERED BILL OF LADING OR NON-NEGOTIABLE SEA WAYBILL, MARKED FREIGHT PREPAID, NOTIFY APPLICANT.',
  '        3/ PACKING LIST IN 3 ORIGINALS PLUS 1 COPY.',
  '        4/ INSURANCE POLICY/CERTIFICATE IN DUPLICATE COVERING ICC (A).',
  ' ADDITIONAL CONDITIONS         :47A',
  '        5/ ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.',
  '        6/ ALL REQUIRED DOCUMENTS AND ITS ATTACHED LIST (IF ANY) MUST BE SIGNED AND/OR STAMPED BY ISSUER, EXCEPT TELEX RELEASED OR SURRENDERED BILL OF LADING OR COPY OF NON-NEGOTIABLE SEA WAYBILL NOT SIGNED AND STAMPED ACCEPTABLE.',
  '        7/ T/T REIMBURSEMENT IS NOT ACCEPTABLE.',
  '        8/ ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER, EXCEPT FOR TELEX RELEASED OR SURRENDERED BILL OF LADING OR NON-NEGOTIABLE SEA WAYBILL AND INSURANCE POLICY/CERTIFICATE.'].join('\n')+'\n';
const u8=(L)=>L.units.find(u=>/OUR LC NUMBER, EXCEPT/.test(u.text)), u6=(L)=>L.units.find(u=>/SIGNED AND\/OR STAMPED/.test(u.text));

console.log('(a) M-51 EXCEPT TELEX · SURRENDERED · SWB = B/L の形');
{ const L=x=>D.fdLed51(LC, Object.assign({lcNo:'TESTLC0001'}, x));
  ok(u8(L({blAct:'OBL'})).docs.indexOf('BL')>=0&&u8(L({blAct:'OBL'})).docs.indexOf('INS')<0,'発行済み OBL = B/L 에도 L/C 番号 (保険 = 그대로 외함)',u8(L({blAct:'OBL'})).docs);
  ok(u8(L({blAct:'SURRENDERED'})).docs.indexOf('BL')<0&&u8(L({blAct:'SWB'})).docs.indexOf('BL')<0,'SURRENDERED · SWB = B/L 외함');
  ok(u8(L({blForm:{allow:['OBL']}})).docs.indexOf('BL')>=0,'L/C bl_form OBL (발행 전) = B/L 에도');
  ok(u8(L({blForm:{allow:['SURRENDERED','SWB']}})).docs.indexOf('BL')<0,'L/C bl_form SURRENDERED · SWB = B/L 외함');
  ok(u8(L({blAct:'SWB', blForm:{allow:['OBL']}})).docs.indexOf('BL')<0,'발행된 형 (SWB) 이 L/C 형보다 먼저');
  ok(u8(L({})).docs.indexOf('BL')>=0&&/厳しい方/.test(u8(L({})).blf),'형을 모름 = B/L 에도 (엄격 #20) · 근거 글',u8(L({})).blf);
  ok(u6(L({blAct:'OBL'})).docs.indexOf('BL')>=0&&u6(L({blAct:'SWB'})).docs.indexOf('BL')<0,'같은 꼴 47A-6 (SIGNED AND/OR STAMPED … EXCEPT TELEX …) 도 같음');
  ok(!u8(L({blAct:'SWB'})).blf&&/OBL/.test(u8(L({blAct:'OBL'})).blf),'근거 글 = B/L 을 더할 때만');
  ok(D0&&u8(D0.fdLed51(LC,{lcNo:'TESTLC0001'})).docs.indexOf('BL')<0,'옛 판 = 언제나 B/L 외함 (M-51 전)');
  const LC2=LC.replace('EXCEPT FOR TELEX RELEASED OR SURRENDERED BILL OF LADING OR NON-NEGOTIABLE SEA WAYBILL AND INSURANCE POLICY/CERTIFICATE','EXCEPT FOR BILL OF LADING AND POLICY/CERTIFICATE OF INSURANCE');
  ok(u8(D.fdLed51(LC2,{lcNo:'TESTLC0001', blAct:'OBL'})).docs.indexOf('BL')<0,'「EXCEPT FOR BILL OF LADING」 (형을 말하지 않음) = OBL 이어도 외함 (원문 그대로)');
  const LC3=LC.replace(/THREE PHOTOCOPIES OF TELEX RELEASED OR SURRENDERED BILL OF LADING OR NON-NEGOTIABLE SEA WAYBILL, /,'');
  ok(!D.fdLed51(LC3,{lcNo:'TESTLC0001', blAct:'OBL'}).units.some(u=>u.tag==='47A'&&u.docs.indexOf('BL')>=0&&/LC NUMBER/.test(u.text))||D.lcDocs50(LC3).rows.some(r=>/BILL OF LADING/.test(r.text)),'46A 에 B/L 이 없으면 더하지 않음');
  const it=(bl,x)=>D.fdcLed51(D.fdLed51(LC,Object.assign({lcNo:'TESTLC0001'},x)), {T:{IV:'INVOICE TESTLC0001 ENGLISH', PL:'PACKING LIST TESTLC0001'}, bl:{text:bl, rows:false}, ins:[]}).find(i=>/OUR LC NUMBER, EXCEPT/.test(i.want));
  const ng=it('BILL OF LADING SHIPPER TEST CO EXAMPLE.TEST NOTIFY APPLICANT', {blAct:'OBL'}), okk=it('BILL OF LADING SHIPPER TEST CO L/C NO. TESTLC0001', {blAct:'OBL'}), sw=it('SEA WAYBILL SHIPPER TEST CO', {blAct:'SWB'});
  ok(ng.ok===false&&!ng.minor&&/B\/L/.test(ng.why)&&/TESTLC0001/.test(ng.why),'OBL · B/L 에 L/C 番号 없음 = ✗',[ng.ok,ng.why]);
  ok(okk.ok===true,'OBL · B/L 에 L/C 番号 있음 = ✓',[okk.ok,okk.why]);
  ok(sw.ok===true&&!/B\/L/.test(sw.got||''),'SWB = B/L 안 봄 (IV · PL ✓)',[sw.ok,sw.got]);
  ok(/B\/L の形 = OBL/.test(ng.src)&&/^L\/C 47A 原文/.test(ng.src),'근거 (src) = L/C 47A 원문 + B/L の形');
  ok(D.V49663.KEEP.act&&D.V49663.KEEP.lc&&D.V49663.KEEP.none&&!HG.test(D.V49663.KEEP.none),'근거 글 3 (일본어)'); }

console.log('(b) M-52 SPLIT47 NO. = 값 꼴만');
{ const S=t=>t.split(D.V49653.SPLIT47).map(x=>x.trim()), S0=t=>t.split(D0.V49653.SPLIT47).map(x=>x.trim());
  eq(S("4. INVOICE MUST SHOW LC NO. 5. ALL DOCUMENTS MUST BE IN ENGLISH."),['4. INVOICE MUST SHOW LC NO.','5. ALL DOCUMENTS MUST BE IN ENGLISH.'],'「LC NO. 5. ALL …」 = 자름 (새)');
  eq(S0("4. INVOICE MUST SHOW LC NO. 5. ALL DOCUMENTS MUST BE IN ENGLISH.").length,1,'옛 판 = 안 자름 (R96P 남은 위험)');
  eq(S("3. ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO.04.PI-05.25.9999 DATED ON DECEMBER 18, 2025. 4. PACKING: BALED.").length,2,'「NO.04.PI-」 = 안 자름 (빈칸 없음)');
  eq(S("3. ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO 04.PI-05.26.9999 DATED ON DECEMBER 8.2026 4. PACKING: BALED.").length,2,'「NO 04.PI-」 = 안 자름 (값 꼴)');
  eq(S("3. ALL DOCUMENTS MUST MENTION LICENCE NO. 04.PI-05.26.9999 4. PACKING: BALED.").length,2,'「NO. 04.PI-」 = 안 자름 (값 꼴)');
  eq(S("1/ INVOICE MUST SHOW LC NO. 2/ PACKING LIST MUST SHOW LC NO. 3.ALL DOCS IN ENGLISH"),['1/ INVOICE MUST SHOW LC NO.','2/ PACKING LIST MUST SHOW LC NO.','3.ALL DOCS IN ENGLISH'],'「NO. 2/ PACKING」 · 「NO. 3.ALL」 (값 꼴 아님) = 자름');
  const A=["1. ALL DOCUMENTS MUST INDICATE LC NO. 2. PACKING: BALED. 3. IMPORT LICENCE NO 04.PI-05.26.9999 MUST BE SHOWN."].join(''), T=' ADDITIONAL CONDITIONS         :47A\n        '+A+'\n';
  eq(S(A).length,3,'47A 3 문 (LC NO. 뒤 자름 · 04.PI- 안 자름)'); const U=D.fdLed51(' DOCUMENTS REQUIRED            :46A\n        1. COMMERCIAL INVOICE IN 2 ORIGINALS.\n'+T,{lcNo:'TESTLC0001'}).units.filter(u=>u.tag==='47A'); ok(U.some(u=>u.id==='47A-1'&&/INDICATE LC NO\.$/.test(u.text))&&U.some(u=>u.id==='47A-2'&&u.keys.m50),'fdLed51 47A-1 = LC NO. 로 끝 · 47A-2 = PACKING 행',U.map(u=>u.id+' '+u.text)); }

console.log('(c) M-69 docCount50 PLUS n COPIES');
{ eq(D.docCount50('SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS PLUS 3 COPIES.'),['IN 3 ORIGINALS','PLUS 3 COPIES'],'IN 3 ORIGINALS · PLUS 3 COPIES');
  eq(D0.docCount50('SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS PLUS 3 COPIES.'),['IN 3 ORIGINALS'],'옛 판 = PLUS 3 COPIES 빠짐');
  eq(D.docCount50('FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING PLUS 3 COPIES NON NEGOTIABLE BILL OF LADING MADE OUT TO ORDER'),['FULL SET','PLUS 3 COPIES NON NEGOTIABLE BILL OF LADING'],'FULL SET · PLUS 3 COPIES NON NEGOTIABLE BILL OF LADING');
  eq(D.docCount50('PACKING LIST PLUS 1 COPY'),['PLUS 1 COPY'],'PLUS 1 COPY');
  eq(D.docCount50('FULL SET OF ORIGINAL BILLS OF LADING PLUS 2 NON-NEGOTIABLE COPIES'),D0.docCount50('FULL SET OF ORIGINAL BILLS OF LADING PLUS 2 NON-NEGOTIABLE COPIES'),'PLUS 2 NON-NEGOTIABLE COPIES = 옛 판과 같음');
  eq(D.docCount50('COMMERCIAL INVOICE IN 3 ORIGINALS AND 3 COPIES'),D0.docCount50('COMMERCIAL INVOICE IN 3 ORIGINALS AND 3 COPIES'),'IN 3 ORIGINALS AND 3 COPIES = 옛 판과 같음');
  eq(D.docCount50('CERTIFICATE OF ORIGIN'),[],'통수 없음 = []');
  eq(D.lcDocs50(LC).rows.map(r=>r.count.join(' · ')),['IN 3 ORIGINALS · PLUS 3 COPIES','THREE PHOTOCOPIES','IN 3 ORIGINALS · PLUS 1 COPY','IN DUPLICATE'],'必要書類リスト 通数 = 원문 글자'); }

console.log('(d) #52 ALL SHIPPING DOCUMENTS EXCEPT BL');
{ const T=' DOCUMENTS REQUIRED            :46A\n        1. COMMERCIAL INVOICE IN 2 ORIGINALS.\n        2. FULL SET OF CLEAN ON BOARD BILLS OF LADING.\n        3. PACKING LIST IN 2 ORIGINALS.\n ADDITIONAL CONDITIONS         :47A\n        1. L/C NO. AND L/C ISSUING DATE MUST BE MENTIONED ON ALL SHIPPING DOCUMENTS EXCEPT BL\n';
  const u=D.fdLed51(T,{lcNo:'TESTLC0001'}).units.find(x=>x.tag==='47A'), u0=D0.fdLed51(T,{lcNo:'TESTLC0001'}).units.find(x=>x.tag==='47A');
  eq(u.docs,['IV','PL'],'새 = IV · PL (B/L 외함)'); eq(u0.docs,['BL'],'옛 판 = B/L 만 (거꾸로)'); }

console.log('(e) M-50 열쇠 없는 행 그대로');
{ const T=' DOCUMENTS REQUIRED            :46A\n        1. COMMERCIAL INVOICE IN 2 ORIGINALS.\n        2. FULL SET OF CLEAN ON BOARD BILLS OF LADING.\n        3. PACKING LIST IN 2 ORIGINALS.\n ADDITIONAL CONDITIONS         :47A\n        1. B/L ISSUED BY: TESTLINE A, TESTLINE B PROHIBITED\n        2. PACKING: BALED OR BULKED.\n        3. ALL CARGO HAVE TO BE VERIFIED/INSPECTED IN THE LOADING COUNTRY BEFORE SHIPMENT BY SURVEYOR APPROVED BY TEST AGENCY.\n';
  const L=D.fdLed51(T,{lcNo:'TESTLC0001'}), m=L.units.filter(u=>u.keys.m50); eq(m.map(u=>u.docs.join()),['BL','PL','CERT'],'船会社 禁止 = B/L · PACKING = PL · 船積前検査 = 証明書');
  const it=D.fdcLed51(L,{T:{IV:'X', PL:'PACKING LIST'}, bl:{text:'BILL OF LADING', rows:false}, ins:[]}).filter(i=>m.some(u=>'L'+u.id===i.id)); ok(it.length===3&&it.every(i=>i.ok===null&&i.keyless),'3 행 = 不明 (要件を AI で確認)',it.map(i=>[i.ok,i.keyless])); }

console.log('(f) 이 꼴 없는 L/C = 옛 판과 같음');
{ const T=' DOCUMENTS REQUIRED            :46A\n        1. SIGNED COMMERCIAL INVOICE IN 2 ORIGINALS AND 2 COPIES.\n        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER, MARKED FREIGHT PREPAID.\n        3. PACKING LIST IN 2 ORIGINALS.\n ADDITIONAL CONDITIONS         :47A\n        1. ALL DOCUMENTS MUST INDICATE L/C NUMBER.\n        2. ALL DOCUMENTS EXCEPT DRAFT MUST SHOW CONTRACT NO. TEST-0001.\n        3. DISCREPANCY FEE USD 80 WILL BE DEDUCTED.\n';
  for(const x of [{}, {blAct:'OBL'}, {blAct:'SWB'}]){ const a=D.fdLed51(T,Object.assign({lcNo:'TESTLC0001'},x)), b=D0.fdLed51(T,{lcNo:'TESTLC0001'}); eq(JSON.stringify(a.units),JSON.stringify(b.units),'단위 같음 '+JSON.stringify(x)); }
  eq(JSON.stringify(D.lcDocs50(T)),JSON.stringify(D0.lcDocs50(T)),'必要書類リスト 같음'); }

console.log('(g) 使い方 m51');
{ const man=require('./r96x2').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))); ok(man.version==='m51'&&man.tool==='v0.49.6.63','使い方 m51 · tool v0.49.6.63',[man.version,man.tool]);
  const t=JSON.stringify(man); ok(/EXCEPT FOR TELEX RELEASED OR SURRENDERED/.test(t)&&/B\/L の形で決めます/.test(t)&&/PLUS 3 COPIES/.test(t)&&/ALL SHIPPING DOCUMENTS EXCEPT BL/.test(t),'8 장 EXCEPT 1 줄 · 8-1 PLUS 3 COPIES 예');
  ok(!HG.test(t)&&!/#\d{2,3}|M-\d{2}|N\d{3}/.test(t.replace(/#\d{1,2}\b/g,'')),'한글 0 · 결정 번호 0');
  ok(R.manual(man).version==='m50','r96r.manual = m50 (dc1a9e3)'); }

console.log(fail?'❌ FAIL '+fail+' / PASS '+pass:'✅ PASS '+pass);
process.exit(fail?1:0);
})();
