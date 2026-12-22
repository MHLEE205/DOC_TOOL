/* v0.49.6.46 시험 (지시서 D-00 R96M · 결정 #105 · #76 · #20 · #52 · #64) — 가짜 값만 (TESTBUYER · TESTCITY · TEST BANK · example.test · 0000000001) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.46 · 푸터 ✦ · r96m 로 되돌리면 v0.49.6.45 (bb9d615) 와 바이트 같음 · 쓰기 함수 바뀜 0 · 화면 글자 한글 0
   (a) 要件原帳 (blLedger96) = L/C 46A 의 B/L 항목 — MARKED · Notify (전체 · 조각) · MUST SHOW 각 줄 · L/C 번호 · Consignee · 단위 글 = 46A 원문 (공백 1 칸) 의 연속 부분
   (b) 실제 꼴 (XXX2612-01 꼴 · 가짜 값): 「FREIGHT AND DTHC PREPAID」 · 「TEL:」 (S/I 「#TELL:」) → 推薦 = L/C 의 글자 · 다시 해도 같음 · 근거 = L/C 46A
   (c) 生成直後 照合 (blChk96) — 빠짐 · 바뀜 = ✗ · 기호만 = △ · (AT)↔@ = △ · 값 뒤 (XX) = △ · FL↔FLOOR = △ · 「FREIGHT PREPAID」 만 = 様式 (✓)
   (d) 안전 — 비슷한 Notify 가 있으면 덧붙이지 않음 (要確認) · 上限 넘음 = 넣지 않음 (要確認) · T/T · 仮 = 안 함 · L/C 글 없음 = 안 함 · siLines71 와 같이 써도 더한 줄이 안 빠짐
   (e) 다른 꼴 — MUST SHOW 없이 SHOWING … TAX CODE: … · 「:46A:」 MT 꼴 (머리 없음 · page 줄) · 「1/ 」 번호 · 인니 꼴 (TEL · FAX · TAX ID 다른 칸)
   (f) 화면 — 표 위 1 칸 (siBl96Html) · 입력마다 다시 (siBl96Ref) · 推薦 뒤 (siDeadlineApply) 1 줄 · 使い方 m36
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96k').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.47 (R96K): R96K 바뀜 먼저 되돌림 */
const R=require('./r96m');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('bb9d615','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
const fnSrc=(h,name)=>{ const i=h.search(new RegExp('(?:async\\s+)?function\\s+'+name+'\\s*\\(')); if(i<0) return null; let d=0, j=h.indexOf('{',i); for(let k=j;k<h.length;k++){ const c=h[k]; if(c==='{') d++; else if(c==='}'){ d--; if(!d) return h.slice(i,k+1); } } return null; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.46<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.46'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.46 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96m 로 되돌리면 v0.49.6.45 (bb9d615) 와 바이트 같음');
eq(R.PAIRS.length,7,'바뀐 곳 7 (title · CFG · DOC 덩어리 · 앱 함수 3 · siDeadlineApply 1 줄 · 표 위 1 칸 · 입력 1 줄)');
{ const W=['siWrite','siWrite0','dvWrite','spPut','chainUpdate','siExecute','saveDo','ptSave','graphMail','mail30Create','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','guardDv','guardOut','guardChain'];
  const diff=W.filter(n=>fnSrc(HTML,n)!==fnSrc(OLD,n)); eq(diff,[],'쓰기 함수 (siWrite · siWrite0 · dvWrite · spPut · chainUpdate · guard* …) 글자 그대로');
  ok(R.PAIRS.every(([n,o])=>!/function\s+(?:siWrite0?|dvWrite|spPut|chainUpdate|guard\w*)\s*\(/.test(n.split(o).join(''))),'바뀐 곳에 쓰기 함수 몸 0'); }
ok(!HG.test(JSON.stringify(DOC.V49646))&&!HG.test(fnSrc(HTML,'siBl96Html')),'화면 글자 (V49646 · siBl96Html) 한글 0');

/* 가짜 L/C (은행 통지서 꼴 · XXX2612-01 과 같은 꼴 · 값은 가짜) */
const LC=[' APPLICANT                     :50','        TESTBUYER TRADING COMPANY','        LIMITED ADD.: 1 TEST STREET, TESTCITY, VIET NAM',
' DOCUMENTS REQUIRED            :46A',
"        1.FULL SET (3/3) ORIGINAL AND 1 COPY OF CLEAN 'SHIPPED ON BOARD'",'        OCEAN BILLS OF LADING,  INDICATIONG L/C NUMBER,',
'        MADE OUT TO THE ORDER OF TEST BANK FOR TESTING AND','        DEVELOPMENT,TESTCITY BRANCH,',
"        MARKED 'FREIGHT AND DTHC PREPAID' AND NOTIFY THE APPLICANT",'        WITH FULL NAME AND ADDRESS:',
"        'TESTBUYER TRADING COMPANY LIMITED -",'        1 TEST STREET, TEST WARD, TESTCITY, VIETNAM;',"        TEL: 0900000001; EMAIL: BUYER@EXAMPLE.TEST'.",
'        BL MUST SHOW THE FOLLOWING INFORMATION:','        + TAX CODE 0000000001','        + ENVIRONMENTAL LICENSE NUMBER 999/TEST-LIC DATED 01/01/2026',
'        + HS CODE 470710.','        + BANK DEPOSIT NUMBER.','        2. SIGNED COMMERCIAL INVOICE IN TRIPLICATE.',
'        3. INSURANCE CERTIFICATE COVERING CLAUSE A FOR 110% INVOICE VALUE.',' ADDITIONAL CONDITIONS         :47A','        1. DOCUMENTS MUST BE ISSUED IN ENGLISH.',' CHARGES                       :71D','        ALL CHARGES OUTSIDE ARE FOR BENEFICIARY.'].join('\n');
const LCNO='TESTLC0000000001';

console.log('(a) 要件原帳');
const L=DOC.blLedger96(LC,{lcNo:LCNO}), A46=DOC.bl46Text96(LC), K=L.units.map(u=>u.kind);
eq(K,['marked','notify','show','show','show','show','lcno','consignee'],'단위 = MARKED · Notify · MUST SHOW 4 · L/C 번호 · Consignee (L/C 의 순서)');
ok(L.units.every(u=>A46.indexOf(u.text)>=0),'단위 글 = 46A 원문 (공백 1 칸) 의 연속 부분 (切り貼り 0)',L.units.map(u=>u.text));
eq(L.units[0].want,'FREIGHT AND DTHC PREPAID','MARKED = 따옴표 안 그대로');
eq(L.units[1].pieces,['TESTBUYER TRADING COMPANY LIMITED','1 TEST STREET, TEST WARD, TESTCITY, VIETNAM','TEL: 0900000001','EMAIL: BUYER@EXAMPLE.TEST'],'Notify = L/C 가 적은 전체 · 조각 (「 - 」 「;」 앞 · 글자 그대로)');
eq(L.units.filter(u=>u.kind==='show').map(u=>[u.label,u.vals,u.ph]),[['TAX CODE',['0000000001'],false],['ENVIRONMENTAL LICENSE NUMBER',['999/TEST-LIC DATED 01/01/2026'],false],['HS CODE',['470710'],false],['BANK DEPOSIT NUMBER',[],true]],'MUST SHOW 각 줄 = 항목 이름 · 값 (값 없음 = 뒤에 들어감)');
eq(L.units[6].want,LCNO,'INDICATING L/C NUMBER = L/C 번호');
eq(L.units[7].want,'TO THE ORDER OF TEST BANK FOR TESTING AND DEVELOPMENT,TESTCITY BRANCH','Consignee = 46A 원문 (lcConsignee46 와 같음)');
ok(!L.units.some(u=>/INVOICE|INSURANCE|ENGLISH/.test(u.text)),'다른 서류 (2. · 3.) · 47A 는 B/L 요건이 아님');

console.log('(b) 실제 꼴 — XXX2612-01 꼴 (가짜 값)');
const SI1={crcf9_consignee:'TO THE ORDER OF TEST BANK FOR TESTING AND DEVELOPMENT,TESTCITY BRANCH', crcf9_notify_party:'0000000001#999/TEST-LIC#DEPOSIT#TESTBUYER TRADING COMPANY LIMITED',
  crcf9_address:'#1 TEST STREET, TEST WARD,TESTCITY, VIETNAM\n#TELL:0900000001#EMAIL:BUYER@EXAMPLE.TEST', crcf9_tel:'', crcf9_fax:'', crcf9_all:'',
  crcf9_bl_text1:'WASTE PAPER#HS CODE 470710#XXBALES#XXKGS\n+TAX CODE 0000000001\n+ENVIRONMENTAL LICENSE NUMBER 999/TEST-LIC DATED 01/01/2026\n+BANK DEPOSIT NUMBER: XX\nFREIGHT PREPAID AS ARRANGED', crcf9_bl_text2:'', cr49f_lc_no:LCNO+' DATED ON NOV 27, 2026'};
const mk=si=>({no:'LRS-TEST1', kind:undefined, lc:{lcNo:LCNO}, rec:{sinos:{1:Object.assign({},si), 2:{crcf9_notify_party:'TESTBUYER TRADING COMPANY LIMITED', crcf9_address:'ADD.: 1 TEST STREET'}}, basis:{}, details:[]}});
const c0=DOC.blChk96(L.units, SI1, []);
eq([c0.ok,c0.tri,c0.ng],[6,0,2],'옛 S/I = ✗ 2 (MARKED · Notify TEL)');
eq(c0.rows.filter(r=>r.st==='ng').map(r=>r.kind),['marked','notify'],'✗ = MARKED (DTHC 빠짐) · Notify (TEL ↔ TELL)');
ok(/FREIGHT AND DTHC PREPAID/.test(c0.rows[0].why)&&/TEL: 0900000001/.test(c0.rows[1].why),'✗ 이유 = L/C 의 글자',c0.rows.map(r=>r.why));
const r1=mk(SI1), f1=DOC.siBl96Apply(r1,{raw:LC, lcNo:LCNO}), s1=r1.rec.sinos[1];
eq(f1.fixes.map(x=>x.col),['crcf9_bl_text1','crcf9_address'],'推薦 고침 = B/L 문언 · Notify 住所 (sino 1 만)');
ok(/^FREIGHT AND DTHC PREPAID AS ARRANGED$/m.test(s1.crcf9_bl_text1),'MARKED = L/C 의 글자 「FREIGHT AND DTHC PREPAID」',s1.crcf9_bl_text1);
ok(/#TEL: 0900000001#/.test(s1.crcf9_address)&&!/TELL/.test(s1.crcf9_address),'Notify = 「TEL: 0900000001」 (TELL 0 · 칸 안 · 같은 자리)',s1.crcf9_address);
eq(s1.crcf9_notify_party,SI1.crcf9_notify_party,'맞는 칸 (Notify 이름) = 그대로');
eq(r1.rec.sinos[2],{crcf9_notify_party:'TESTBUYER TRADING COMPANY LIMITED', crcf9_address:'ADD.: 1 TEST STREET'},'sino 2 = 그대로 (B/L 의 S/I = sino 1 · pickBlSi 와 같음)');
ok(r1.rec.basis[1].crcf9_bl_text1.source==='LC 46A'&&/L\/C 46A 原文のまま/.test(r1.rec.basis[1].crcf9_address.basis),'근거 = L/C 46A 원문 (어디를 고쳤나)',r1.rec.basis[1]);
eq(r1.bl96.units.length,8,'推薦에 원장 붙음 (bl96 · 화면 照合 용)'); eq(r1.bl96.sn,'1','照合 sino = 1');
const c1=DOC.blChk96(L.units, s1, []); eq([c1.ok,c1.tri,c1.ng],[8,0,0],'새 推薦 = ✓ 8 · ✗ 0');
const f1b=DOC.siBl96Apply(r1,{raw:LC, lcNo:LCNO}); eq(f1b.fixes.length,0,'다시 해도 같음 (저장한 推薦을 다시 열어도 두 번 안 고침)');
{ const add=f1.fixes.map(x=>x.to.split('\n').filter(l=>x.from.split('\n').indexOf(l)<0)).flat(), seg=l=>l.split('#').filter(Boolean);
  ok(add.every(l=>seg(l).every(sg=>{ const a=DOC.an71(sg); const O=DOC.an71(SI1.crcf9_bl_text1+SI1.crcf9_address+SI1.crcf9_notify_party), r=L.units.reduce((x,u)=>x.split(DOC.an71(u.want)).join(''),a); return DOC.an71(A46).indexOf(a)>=0||O.indexOf(a)>=0||O.indexOf(r)>=0; })),'근거 없는 줄 0 (바뀐 줄의 글 = L/C 46A · 원래 S/I · 원래 줄의 L/C 글자 바꿈 · REQ-21 꼴 0)',add); }
ok(!/TELL/.test(JSON.stringify(r1.rec.sinos[1]))&&/\bTEL:/.test(s1.crcf9_address),'「TEL」 철자 = L/C (새 推薦)');

console.log('(c) 生成直後 照合 — 직원이 고친 S/I');
{ const e=Object.assign({},s1,{crcf9_bl_text1:s1.crcf9_bl_text1.replace('FREIGHT AND DTHC PREPAID','FREIGHT PREPAID')}), c=DOC.blChk96(L.units,e,[]); eq(c.rows.filter(r=>r.st==='ng').map(r=>r.kind),['marked'],'직원이 DTHC 를 지움 = ✗ (MARKED)'); }
{ const e=Object.assign({},s1,{crcf9_bl_text1:s1.crcf9_bl_text1.replace('+TAX CODE 0000000001\n','')}), c=DOC.blChk96(L.units,e,[]); eq(c.ng,0,'TAX CODE 줄을 지워도 Notify 앞 # 값이 있으면 ✗ 아님 (값 = 있음)'); const t=c.rows.find(r=>r.id==='46A:SHOW1'); eq(t.st,'tri','… 단 항목 이름 「TAX CODE」 없음 = △ (확인)'); }
{ const e=Object.assign({},s1,{crcf9_notify_party:'TESTBUYER TRADING COMPANY LIMITED',crcf9_bl_text1:'WASTE PAPER\n+ENVIRONMENTAL LICENSE NUMBER 999/TEST-LIC DATED 01/01/2026'}), c=DOC.blChk96(L.units,e,[]);
  ok(c.rows.find(r=>r.id==='46A:SHOW1').st==='ng'&&c.rows.find(r=>r.id==='46A:SHOW3').st==='ng','값이 아무 데도 없음 = ✗ (TAX CODE · HS CODE)'); }
{ const e=Object.assign({},s1,{crcf9_address:s1.crcf9_address.replace('0900000001','090000001')}), c=DOC.blChk96(L.units,e,[]); eq(c.rows.find(r=>r.kind==='notify').st,'ng','전화 숫자 한 자리 빠짐 = ✗ (FAX 꼴)'); }
{ const e=Object.assign({},s1,{crcf9_address:s1.crcf9_address.replace('TEST WARD,TESTCITY','TEST WARD TESTCITY')}), c=DOC.blChk96(L.units,e,[]); const n=c.rows.find(r=>r.kind==='notify'); ok(n.st==='tri'&&/記号/.test(n.why),'쉼표만 다름 = △ (記号)',n); }
{ const L2=DOC.blLedger96(LC.replace('BUYER@EXAMPLE.TEST','BUYER(AT)EXAMPLE.TEST'),{lcNo:LCNO}), c=DOC.blChk96(L2.units,s1,[]); const n=c.rows.find(r=>r.kind==='notify'); ok(n.st==='tri'&&/\(AT\)/.test(n.why),'L/C (AT) ↔ S/I @ = △ (✗ 아님 · 결정 전)',n); }
{ const c=DOC.blChk96(L.units,Object.assign({},s1,{crcf9_consignee:'TO THE ORDER OF TEST BANK FOR TESTING AND DEVELOPMENT,TESTCITY**'}),[]); ok(c.rows.find(r=>r.kind==='consignee').st==='tri','Consignee 칸 넘김 (「**」 · 이어짐 없음) = △'); }
ok(!c1.rows.find(r=>r.id==='46A:SHOW4').why,'「BANK DEPOSIT NUMBER: XX」 (값 뒤에) = ✓');
{ const e=Object.assign({},s1,{crcf9_notify_party:'TESTBUYER TRADING COMPANY LIMITED',crcf9_bl_text1:s1.crcf9_bl_text1.replace('+BANK DEPOSIT NUMBER: XX\n','')}), c=DOC.blChk96(L.units,e,[]); const r=c.rows.find(r=>r.id==='46A:SHOW4'); ok(r.st==='tri'&&/値は後で/.test(r.why),'값 없는 항목 이름이 없음 = △ (값은 뒤에)',r); }
{ const LP=LC.replace("MARKED 'FREIGHT AND DTHC PREPAID'","MARKED 'FREIGHT PREPAID'"), L3=DOC.blLedger96(LP,{lcNo:LCNO}), si=Object.assign({},SI1,{crcf9_bl_text1:'WASTE PAPER'}), c=DOC.blChk96(L3.units,si,[]); const m=c.rows.find(r=>r.kind==='marked');
  ok(m.st==='ok'&&/様式/.test(m.why),'「FREIGHT PREPAID」 만 = S/I 様式 · 船社 인쇄 (전부터의 규칙 blkRunSi) = ✓',m); const r=mk(si), f=DOC.siBl96Apply(r,{raw:LP,lcNo:LCNO}); ok(!f.fixes.some(x=>x.k==='marked'),'… 推薦에 더하지 않음'); }

console.log('(d) 안전');
{ const si=Object.assign({},SI1,{crcf9_address:'#1 TEST STREET, TEST WARD, TESTCITY, VIETNAM\n#EMAIL:BUYER@EXAMPLE.TEST'}), r=mk(si), f=DOC.siBl96Apply(r,{raw:LC,lcNo:LCNO}); ok(/#EMAIL:BUYER@EXAMPLE\.TEST#TEL: 0900000001$/.test(r.rec.sinos[1].crcf9_address),'TEL 이 아예 없음 = 칸 안에 L/C 글자로 더함 (# 꼴)',r.rec.sinos[1].crcf9_address); }
{ const si=Object.assign({},SI1,{crcf9_notify_party:'TESTBUYER TRADING CO., LTD', crcf9_address:'#1 TEST ST, TESTCITY\n#TEL: 0900000001#EMAIL:BUYER@EXAMPLE.TEST'}), r=mk(si), f=DOC.siBl96Apply(r,{raw:LC,lcNo:LCNO});
  eq(r.rec.sinos[1].crcf9_notify_party,si.crcf9_notify_party,'비슷한 이름이 이미 있음 = 덧붙이지 않음 (두 번 0)'); ok(f.near.length>=1&&r.rec.basis[1].crcf9_address.unk===true&&/L\/C の Notify と字が違います/.test(r.rec.basis[1].crcf9_address.flag),'… 그 칸 = 要確認 (L/C 의 글자를 보임)',f.near);
  const c=DOC.blChk96(L.units,r.rec.sinos[1],[]); eq(c.rows.find(r=>r.kind==='notify').st,'ng','… 照合 = ✗ (빨강) 그대로'); }
{ DOC.siMaxSet({crcf9_bl_text1:120}); const si=Object.assign({},SI1,{crcf9_bl_text1:'WASTE PAPER#HS CODE 470710\n+TAX CODE 0000000001\n+ENVIRONMENTAL LICENSE NUMBER 999/TEST-LIC DATED 01/01/2026\n+BANK DEPOSIT NUMBER: XX'}), r=mk(si), f=DOC.siBl96Apply(r,{raw:LC,lcNo:LCNO});
  eq(r.rec.sinos[1].crcf9_bl_text1,si.crcf9_bl_text1,'上限 넘음 = 넣지 않음 (칸 밖으로 보내지 않음)'); ok(f.over.length===1&&r.rec.basis[1].crcf9_bl_text1.unk&&/上限/.test(r.rec.basis[1].crcf9_bl_text1.flag),'… 要確認 (上限)',f.over); DOC.siMaxSet({crcf9_bl_text1:100000}); }
{ const r=mk(SI1); r.kind='tt'; eq(DOC.siBl96Apply(r,{raw:LC,lcNo:LCNO}).skip,'tt','T/T = 안 함'); r.kind='tent'; eq(DOC.siBl96Apply(r,{raw:LC}).skip,'tt','仮 S/I = 안 함'); }
{ const r=mk(SI1); r.bl96={units:[1]}; const f=DOC.siBl96Apply(r,{raw:'',lcNo:LCNO}); ok(f.skip==='noraw'&&!('bl96' in r)&&JSON.stringify(r.rec.sinos[1])===JSON.stringify(SI1),'L/C 글 없음 (읽기 실패) = 안 함 · 옛 원장도 지움 (거짓 ✓ 0)'); }
{ const r=mk(SI1); DOC.siBl96Apply(r,{raw:LC,lcNo:LCNO}); r.prevSi={no:'LRS-TEST0', sinos:{1:Object.assign({},SI1)}}; r.prevDet=[]; const before=JSON.stringify(r.rec.sinos[1]); const x=DOC.siLines71(r,{lcText:LC});
  eq(JSON.stringify(r.rec.sinos[1]),before,'siLines71 (L/C · 前回 대조) 를 뒤에 다시 해도 더한 글자가 안 빠짐',x.drops); }

console.log('(e) 다른 꼴');
{ const KC=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE ISSUED BY BENEFICIARY IN 03 ORIGINALS',
  '        2. FULL (3/3) SET OF ORIGINAL AND 01 COPY CLEAN SHIPPED ON BOARD','        OCEAN BILL OF LADING SHOWING L/C NUMBER, APPLICANT\'S NAME,',
  '        ADDRESS AND TAX CODE: 0000000002, IMPORT LICENSE NO.: 123/TEST-','        LIC DATE 01/01/2026, KIND OF COMMODITY, HS CODE AND NUMBER OF',
  '        BANK DEPOSIT CERTIFICATE, MADE OUT TO ORDER OF TEST BANK - TESTCITY BRANCH,','        STATING FREIGHT PREPAID AND NOTIFY THE APPLICANT.',
  '        3. SIGNED DETAILED PACKING LIST IN 03 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST SHOW L/C NUMBER.'].join('\n'), U=DOC.blLedger96(KC,{lcNo:LCNO}).units;
  eq(U.map(u=>u.kind+':'+(u.want||'')),['marked:FREIGHT PREPAID','show:TAX CODE: 0000000002','show:IMPORT LICENSE NO.: 123/TEST-LIC DATE 01/01/2026','lcno:'+LCNO,'consignee:TO ORDER OF TEST BANK - TESTCITY BRANCH'],'MUST SHOW 줄 없이 「SHOWING … TAX CODE: …」 = 값 단위 (値 인라인 꼴 · 줄 끝 「-」 이음)'); }
{ const MT=['Documents Required            :46A:  100PCT OF INVOICE VALUE WILL BE PAID AGAINST','THE FOLLOWING DOCUMENTS:','.','1. SIGNED COMMERCIAL INVOICE IN 03','ORIGINALS',
  "2. FULL SET OF CLEAN ON BOARD OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK, MARKED 'FREIGHT AND THC PREPAID' AND NOTIFY","page 1 of 2","--- Page 2 ---","Formatted outgoing message ADV Issuance / SWIFT","THE APPLICANT.","3. PACKING LIST.",'Additional Conditions         :47A:  1. NONE'].join('\n'), U=DOC.blLedger96(MT,{}).units;
  eq(U.filter(u=>u.kind!=='consignee').map(u=>u.kind),['marked'],'「:46A:」 MT 꼴 (머리 없음) · 쪽 머리 줄 (page · Formatted …) 지움'); ok(!/page 1|Formatted/i.test(DOC.bl46Text96(MT)),'… 쪽 머리 줄 0',DOC.bl46Text96(MT)); eq(U[0].want,'FREIGHT AND THC PREPAID','… MARKED 그대로'); }
{ const DT=[' DOCUMENTS REQUIRED            :46A','        1/ SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS.','        2/ FULL SET (3/3) OF ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILL','        OF LADING, MADE OUT TO THE ORDER OF TEST BANK, TESTCITY BRANCH, MARKED',
  '        FREIGHT PREPAID AND NOTIFY THE APPLICANT.','        3/ CERTIFICATE OF ORIGIN IN 03 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. NONE'].join('\n'), U=DOC.blLedger96(DT,{}).units;
  eq(U.map(u=>u.kind+':'+u.want),['marked:FREIGHT PREPAID','consignee:TO THE ORDER OF TEST BANK, TESTCITY BRANCH'],'「1/ 」 번호 · 따옴표 없는 MARKED'); }
{ const AS=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN TWO COPIES.',"        2. 2/3 SETS OF ORIGINAL(S) CLEAN ''SHIPPED ON",'        BOARD\'\' OCEAN BILL OF LADING SHOWING CONSIGNEE','        AND NOTIFY PT TESTBUYER, 1 TEST STREET 11TH FLOOR,','        TESTCITY 10000,',
  '        TEL: 00-00-000-0001  FAX: 00-00-000-0002,','        TAX ID NUMBER 0000 0000 0000 0003 AND',"        MARKED ''FREIGHT PREPAID''",'        3. PACKING LIST.',' ADDITIONAL CONDITIONS         :47A','        1. NONE',' APPLICANT                     :50','        PT TESTBUYER'].join('\n');
  const U=DOC.blLedger96(AS,{}).units, n=U.find(u=>u.kind==='notify');
  ok(!!n&&JSON.stringify(n.pieces)===JSON.stringify(['PT TESTBUYER, 1 TEST STREET 11TH FLOOR, TESTCITY 10000','TEL: 00-00-000-0001','FAX: 00-00-000-0002','TAX ID NUMBER 0000 0000 0000 0003']),'「2. 2/3 SETS」 번호 · Notify = 이름 · 주소 / TEL / FAX / TAX ID (S/I 의 다른 칸)',n);
  const si={crcf9_consignee:'PT TESTBUYER\n1 TEST STREET 11TH FL TESTCITY 10000, TEL: 00-00-000-0001 FAX: 00-00-000-0002, TAX ID NUMBER 0000 0000 0000 0003', crcf9_notify_party:'PT TESTBUYER', crcf9_address:'1 TEST STREET 11TH FLOOR, TESTCITY 10000 , TAX ID NUMBER 0000 0000 0000 0003', crcf9_tel:'TEL: 00-00-000-0001 ', crcf9_fax:'FAX: 00-00-000-0002', crcf9_bl_text1:''};
  const c=DOC.blChk96(U,si,[]); eq(c.rows.map(r=>r.kind+':'+r.st),['marked:ok','notify:tri','consignee:tri'],'인니 꼴 (TEL · FAX · TAX ID 따로) = Notify △ (이름 · 주소 사이 쉼표) · Consignee △ (FL ↔ FLOOR) · ✗ 0'); }

console.log('(f) 화면 · 使い方');
ok(/\+fixHead\+drop71\+siBl96Html\(id\)\+t\+meta\+/.test(HTML),'표 위 1 칸 = 生成直後 照合 (書き込む 버튼보다 위)');
ok(/siPills\(id\); siBl96Ref\(id\); \}\); \}\);/.test(HTML),'입력할 때마다 照合 다시');
ok(/try\{ await siLineApply71\(id, res, ng\); \}catch\(e\)\{\} try\{ await siBl96Run\(id, res\); \}catch\(e\)\{\}/.test(HTML),'推薦 · 저장한 推薦 = siLineApply71 뒤 siBl96Run (L/C 글 = 推薦이 읽은 것 · 없으면 L/C 保管所)');
ok(/id="dtSiBl96"/.test(fnSrc(HTML,'siBl96Html'))&&/si-bl96-ng/.test(fnSrc(HTML,'siBl96Html'))&&/V\.NG/.test(fnSrc(HTML,'siBl96Html')),'✗ 있음 = 빨강 테두리 · 「✗ … 件」');
ok(!/siWrite|dvWrite|spPut/.test(fnSrc(HTML,'siBl96Html')+fnSrc(HTML,'siBl96Ref')+fnSrc(HTML,'siBl96Run')),'照合 · 推薦 함수 = 쓰기 0 (書き込み는 그대로 · 막지 않음)');
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s4=(M.sections||[]).find(s=>/^4\b/.test(String(s.id))||/^4\. S\/I/.test(s.title||''));
  ok((M.version==='m36'&&M.tool==='v0.49.6.46')||((M.version==='m37'&&M.tool==='v0.49.6.48'||M.version==='m38'&&M.tool==='v0.49.6.49'||(M.version==='m39'&&M.tool==='v0.49.6.50'||M.version==='m40'&&M.tool==='v0.49.6.51'||M.version==='m41'&&M.tool==='v0.49.6.52'||M.version==='m42'&&M.tool==='v0.49.6.53'||M.version==='m43'&&M.tool==='v0.49.6.54'||M.version==='m44'&&M.tool==='v0.49.6.55'||M.version==='m45'&&M.tool==='v0.49.6.56'||M.version==='m46'&&M.tool==='v0.49.6.57'||M.version==='m47'&&M.tool==='v0.49.6.58'||M.version==='m48'&&M.tool==='v0.49.6.59'||M.version==='m49'&&M.tool==='v0.49.6.60')||(M.version==='m50'&&M.tool==='v0.49.6.62')||(M.version==='m51'&&M.tool==='v0.49.6.63'||M.version==='m52'&&M.tool==='v0.49.6.64'||M.version==='m53'&&M.tool==='v0.49.6.65'||M.version==='m54'&&M.tool==='v0.49.6.66'||M.version==='m55'&&M.tool==='v0.49.6.67'||M.version==='m56'&&M.tool==='v0.49.6.68'||M.version==='m57'&&M.tool==='v0.49.6.69'||M.version==='m58'&&M.tool==='v0.49.6.70'||M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91'))),'使い方 m36 (tool v0.49.6.46)',[M.version,M.tool]); ok(!!s4&&/B\/L 要件/.test(JSON.stringify(s4))&&/FREIGHT AND DTHC PREPAID/.test(JSON.stringify(s4)),'4 章 S/I = B/L 要件 照合 · L/C 의 글자 (예)'); ok(!HG.test(JSON.stringify(M)),'使い方 한글 0'); }

console.log(fail?`❌ ${fail} FAIL / ${pass} PASS`:`✅ v0.49.6.46 (R96M) ALL PASS (${pass})`); process.exit(fail?1:0);
