/* v0.49.6.49 시험 (지시서 D-00 R96N · 결정 #105 · M-003 · 미츠나리 M-17 ~ M-24 · #20 · #52 · #64) — 가짜 값만 (TESTBUYER · TESTCITY · TEST BANK · example.test · 0900000001) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.49 · 푸터 ✦ · r96n 로 되돌리면 v0.49.6.48 (fecf512) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 (허용 blChkRun · chainUpdate 도 바뀜 0) · 화면 글자 한글 0
   (a) 原帳 (led49) = R96M blLedger96 의 MARKED · Notify · MUST SHOW · L/C 번호 + 47A 의 「B/L · ALL DOCUMENTS MUST SHOW … TAX CODE: …」 (送り方 「COURIERED TO …」 = 넣지 않음) · 「FREIGHT PREPAID」 만 = 넣지 않음
   (b) 판정 (ledChk49) — 실제 꼴 (가짜 값): 「#TELL:」 = ✗ 項目名の綴り · FAX 한 자리 빠짐 = ✗ · Notify 欄の外 (품명 칸) = ✗ · 欄の続き 「***」 「###」 = 欄の中 · 続きの印만 있고 끝 못 찾음 = 欄の外 = 続き ·
       라벨 없이 값만 = △ (M-18) · (AT) ↔ @ = ✓ (M-19) · 기호만 = △ · FL ↔ FLOOR = △ (S/I 도 FL 아님 = ✗ · N89) · MARKED 「FREIGHT AND DTHC PREPAID」 ↔ 「FREIGHT PREPAID」 = ✗ · 값 (MUST SHOW) 뒤 다른 낱말 = ✗ (사이 낱말 허용 0)
   (c) B/L チェック (blkList · blkRun) — 2 列 頁 (오른쪽 약관과 줄이 섞임) · 고정 「FREIGHT PREPAID」 줄 → 原帳 MARKED · 옛 Notify 줄 → 原帳 Notify (지시문 APPLICANT 줄 = 그대로) · 「FREIGHT COLLECT」 原帳 = fb0 없음 · L/C 없음 = 옛 그대로
   (d) S/I 열 (blkRunSi) · AI 인용 (blkAiCheck · blkAiMinor · 읽지 못함 = △ · 文字の B/L 에 없는 인용 = ✗) · blkOtherQuote 가 原帳 줄을 ✓ 로 안 바꿈
   (e) ACL (aclLed49) — 照合 결과에 原帳 줄 (相違 = 相違あり · 表記差 · Notify 못 읽음 = 読取確認要) · chainAclItems (INFO = ✓ 아님 · NOTATION = △ · 原帳 줄 = B/L 과 같은 줄 id)
   (f) 앱 — aclCompareOne 에 aclLed49 1 줄 · blChkAi = 文字の Draft 의 原帳 줄 AI 0 · 스캔 = 저장한 판독 (doc_tool/blcheck_ai/{sha16}_{sha12}.json) 있으면 AI 0 · 使い方 m38
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96n1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.50 (R96N1): R96N1 바뀜 되돌림 (새 줄 = v49650.js) */
const R=require('./r96n');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('fecf512','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), V=DOC.V49649;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.49<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.49'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.49 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96n 로 되돌리면 v0.49.6.48 (fecf512) 와 바이트 같음');
eq(R.PAIRS.length,16,'바뀐 곳 16 (title · CFG · doc-core 덩어리 · 내보내기 · blkList · blkRun · blkRunSi · blkAiCheck · blkAiMinor · blkOtherQuote · chainAclItems · blChkAi 3 · blAiPath49 · aclCompareOne 1 줄)');
{ const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const A=fnMap(OLD), B=fnMap(HTML), keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20,'쓰기 함수 찾음',keys.length); eq(keys.filter(k=>A[k]!==B[k]),[],'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 — 허용 blChkRun · chainUpdate 도 바뀜 0'); }
ok(!HG.test(JSON.stringify(V)),'화면 글자 (V49649) 한글 0');

/* 가짜 L/C (은행 통지서 꼴 · 실제 꼴과 같은 모양 · 값은 가짜) */
const LC=[' APPLICANT                     :50','        TESTBUYER TRADING COMPANY LIMITED','        1 TEST STREET, TESTCITY, VIET NAM',
' DOCUMENTS REQUIRED            :46A',
"        1.FULL SET (3/3) ORIGINAL AND 1 COPY OF CLEAN 'SHIPPED ON BOARD'",'        OCEAN BILLS OF LADING,  INDICATING L/C NUMBER,',
'        MADE OUT TO THE ORDER OF TEST BANK FOR TESTING,TESTCITY BRANCH,',
"        MARKED 'FREIGHT AND DTHC PREPAID' AND NOTIFY THE APPLICANT",'        WITH FULL NAME AND ADDRESS:',
"        'TESTBUYER TRADING COMPANY LIMITED -",'        1 TEST STREET, TEST WARD, TESTCITY, VIETNAM;',"        TEL: 0900000001; FAX: 0900-000-0022; EMAIL: BUYER(AT)EXAMPLE.TEST'.",
'        BL MUST SHOW THE FOLLOWING INFORMATION:','        + TAX CODE: 0000000001','        + IMPORT LICENCE NUMBER: 99/TEST-LIC',
'        + BANK DEPOSIT NUMBER.','        2. SIGNED COMMERCIAL INVOICE IN TRIPLICATE.',
' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST SHOW TAX CODE: 0000000077 OF THE APPLICANT.',
'        2. ALL DOCUMENTS MUST BE COURIERED TO TEST BANK, TESTCITY, TAX CODE: 0000000088.',' CHARGES                       :71D','        ALL CHARGES OUTSIDE ARE FOR BENEFICIARY.'].join('\n');
const LCNO='TESTLC0000000001';

console.log('(a) 原帳');
const U=DOC.led49(LC,{lcNo:LCNO}), id=k=>U.find(u=>u.id===k);
eq(U.map(u=>u.id),['46A:MARKED','46A:NOTIFY','46A:SHOW1','46A:SHOW2','46A:SHOW3','46A:LCNO','47A:1:VAL1'],'단위 = MARKED · Notify · MUST SHOW 3 · L/C 번호 · 47A 1 (Consignee = 옛 줄 · 送り方의 TAX CODE 0)');
eq(id('46A:MARKED').want,'FREIGHT AND DTHC PREPAID','MARKED = 따옴표 안 그대로');
eq(id('47A:1:VAL1').vals,['0000000077'],'47A 「ALL DOCUMENTS MUST SHOW TAX CODE: …」 = 값 단위');
ok(!U.some(u=>(u.vals||[]).indexOf('0000000088')>=0),'47A 「MUST BE COURIERED TO … TAX CODE」 (보내는 곳 은행) = 넣지 않음');
eq(DOC.led49(LC.replace("MARKED 'FREIGHT AND DTHC PREPAID'","MARKED 'FREIGHT PREPAID'"),{lcNo:LCNO}).filter(u=>u.kind==='marked').length,0,'「FREIGHT PREPAID」 만 = 原帳 MARKED 없음 (옛 줄 그대로)');
eq(DOC.led49('',{}),[],'L/C 글 없음 = 原帳 0');

console.log('(b) 판정 (ledChk49)');
const N=id('46A:NOTIFY'), M=id('46A:MARKED'), S1=id('46A:SHOW1'), S2=id('46A:SHOW2'), S3=id('46A:SHOW3');
const box0='TESTBUYER TRADING COMPANY LIMITED\n1 TEST STREET, TEST WARD, TESTCITY, VIETNAM\nTEL: 0900000001\nFAX: 0900-000-0022\nEMAIL: BUYER@EXAMPLE.TEST';
const ck=(u,X)=>DOC.ledChk49(u,X);
eq(ck(N,{all:box0, ntf:box0, out:''}).st,'ok','Notify 전부 欄の中 = ✓ ((AT) ↔ @ = 같음 · M-19)');
{ const r=ck(N,{all:'', ntf:box0.replace('TEL: 0900000001','#TELL:0900000001'), out:''}); eq([r.st, /TELL/.test(r.why)],['ng',true],'「#TELL:」 = ✗ 項目名の綴り (실제 꼴 · M-003)'); }
{ const r=ck(N,{all:'', ntf:box0.replace('0900-000-0022','0900-000-002'), out:''}); eq([r.st, /FAX: 0900-000-0022/.test(r.why)],['ng',true],'FAX 한 자리 빠짐 = ✗ (실제 꼴 · M-004 · 옛 「別の語が挟まる」 통과 0)'); }
{ const b=box0.replace('\nEMAIL: BUYER@EXAMPLE.TEST',''), r=ck(N,{all:b+'\nWASTE PAPER\nEMAIL: BUYER@EXAMPLE.TEST', ntf:b, out:'WASTE PAPER\nEMAIL: BUYER@EXAMPLE.TEST'}); eq([r.st, r.why.indexOf('Notify 欄の外')>=0],['ng',true],'Notify 글이 품명 칸 = ✗ 「Notify 欄の外」'); }
{ const b=box0.replace('\nEMAIL: BUYER@EXAMPLE.TEST',' ***'), r=ck(N,{all:b, ntf:b, out:'EMAIL: BUYER@EXAMPLE.TEST', cont:'***'}); eq([r.st, r.note.indexOf('続き')>=0],['ok',true],'欄に 続きの印 + 끝을 못 찾음 = 欄の外 의 글 = 続き (✓ · #64)'); }
{ const b=box0.replace('TEL: 0900000001','#0900000001'), r=ck(N,{all:b, ntf:b, out:''}); eq([r.st, /項目名/.test(r.why)],['tri',true],'라벨 없이 값만 (#0900000001) = △ (M-18)'); }
{ const b=box0.replace('TEL: 0900000001','TEL 0900000001'), r=ck(N,{all:b, ntf:b, out:''}); eq(r.st,'tri','기호만 다름 (TEL: ↔ TEL) = △'); }
{ const L2=LC.replace('1 TEST STREET, TEST WARD','11TH FLOOR TEST TOWER, TEST WARD'), N2=DOC.led49(L2,{lcNo:LCNO}).find(u=>u.kind==='notify'), b=box0.replace('1 TEST STREET','11TH FL TEST TOWER');
  eq(ck(N2,{all:b, ntf:b, out:''}).st,'tri','FL ↔ FLOOR = △ (N89)'); eq(ck(N2,{all:b, ntf:b, out:'', siFL:false}).st,'ng','FL ↔ FLOOR · S/I 는 FLOOR = ✗ (N89 그대로)'); }
eq(ck(M,{all:'SHIPPED ON BOARD\nFREIGHT PREPAID\n'}).st,'ng','MARKED 「FREIGHT AND DTHC PREPAID」 ↔ 「FREIGHT PREPAID」 = ✗ (실제 꼴 · M-003)');
eq(ck(M,{all:'X\nFREIGHT AND DTHC PREPAID\n'}).st,'ok','MARKED 그대로 = ✓');
eq(ck(M,{all:'SHIPPED ON BOARD ONLY', frtSoft:true}).st,'tri','ACL 에 운임 글이 전혀 없음 = △ (船社の印字 · Draft 에서)');
eq(ck(M,{all:'FREIGHT PREPAID AS ARRANGED', frtSoft:true}).st,'ng','ACL 에 「FREIGHT PREPAID AS ARRANGED」 = ✗');
eq(ck(S1,{all:'0000000001#99/TEST-LIC#DEPOSIT', ntf:''}).st,'tri','MUST SHOW 값만 · 라벨 없음 = △ (M-18)');
eq(ck(S1,{all:'TAX CODE: 0000000001', ntf:''}).st,'ok','MUST SHOW 라벨 + 값 = ✓');
eq(ck(S1,{all:'TAX CODE: 0000000002', ntf:''}).st,'ng','MUST SHOW 값 다름 = ✗');
eq(ck(S1,{all:'TAX CODE: TESTLC00000000010', ntf:''}).st,'ng','다른 번호 안의 같은 숫자 = 없음 (낱말 경계 · #20)');
eq(ck(S2,{all:'IMPORT LICENCE NUMBER: 99/TEST-LIC', ntf:''}).st,'ok','IMPORT LICENCE NUMBER = ✓');
eq(ck(S3,{all:'X', ntf:''}).st,'tri','값이 뒤에 들어가는 항목 (BANK DEPOSIT NUMBER) 라벨 없음 = △');
{ const W={kind:'show', id:'46A:SHOW9', want:'KIND OF COMMODITY: WASTE PAPER - OCC', label:'KIND OF COMMODITY', vals:['WASTE PAPER - OCC'], ph:false};
  eq(ck(W,{all:'KIND OF COMMODITY: WASTE PAPER - OLD CORRUGATED\nCONTAINERS (OCC 98.2)', ntf:''}).st,'ng','값 사이에 다른 낱말 = ✗ (값은 사이 낱말 허용 0 · 실제 꼴)'); }
eq(ck(id('46A:LCNO'),{all:'L/C NO. TESTLC0000000001'}).st,'ok','L/C 번호 = ✓');

console.log('(c) B/L チェック (blkList · blkRun)');
/* 2 列 頁 — 왼쪽 Notify 칸 · 오른쪽 약관 (같은 높이) · 품명 칸 · 2 쪽 */
const ln=(p,x,y,t)=>({p,x,y,t});
const page=(ntfLines, extra)=>[ln(1,30,100,'SHIPPER'),ln(1,30,110,'LEENEAR TEST'),ln(1,30,140,'CONSIGNEE'),ln(1,30,150,'TO THE ORDER OF TEST BANK FOR TESTING,TESTCITY BRANCH'),
  ln(1,30,200,'NOTIFY PARTY (It is agreed that no responsibility shall be attached to the Carrier or its Agents for failure to notify)'),ln(1,343,200,'hereunder constitutes acceptance by the Merchant of all terms')]
  .concat(ntfLines.map((t,i)=>ln(1,30,210+i*10,t))).concat(ntfLines.map((t,i)=>ln(1,343,212+i*10,'printed clause line '+i)))
  .concat([ln(1,30,300,'PORT OF LOADING'),ln(1,30,310,'TESTPORT'),ln(1,30,330,'MARKS AND NUMBERS'),ln(1,30,340,'BILL OF LADING NO. TEST0001'),ln(1,30,350,'L/C NO. '+LCNO),ln(1,30,360,'TAX CODE: 0000000001'),ln(1,30,370,'IMPORT LICENCE NUMBER: 99/TEST-LIC'),ln(1,30,380,'TAX CODE: 0000000077'),ln(1,30,390,'SHIPPED ON BOARD')]).concat(extra||[]);
const good=['TESTBUYER TRADING COMPANY LIMITED','1 TEST STREET, TEST WARD, TESTCITY, VIETNAM','TEL: 0900000001','FAX: 0900-000-0022','EMAIL: BUYER@EXAMPLE.TEST'];
const lcR={lc_no:LCNO, bl:{freight:'PREPAID', notify_text:'TESTBUYER TRADING COMPANY LIMITED'}, docs_46A:[{doc_type:'B/L', quote:"FULL SET CLEAN 'SHIPPED ON BOARD' OCEAN BILLS OF LADING MARKED FREIGHT PREPAID", loc:'46A-1'}]};
const run=(lines, o)=>{ const D=DOC.blkDoc(lines), its=DOC.blkList({lc:lcR, lcText:(o&&o.lcText!=null)?o.lcText:LC, si:{}, cp:{}, kind:'draft'}); return {its, res:DOC.blkRun(its, D, {siFL:false}).items}; };
{ const {its,res}=run(page(good,[ln(1,30,400,'FREIGHT AND DTHC PREPAID')])), g=k=>res.find(r=>r.id===k)||{};
  ok(its.some(x=>x.id==='led:46A:MARKED')&&!its.some(x=>x.id==='prepaid'),'고정 「FREIGHT PREPAID」 줄 → 原帳 MARKED 줄');
  ok(its.some(x=>x.id==='led:46A:NOTIFY'&&x.pos==='ntf')&&!its.some(x=>x.id==='notify'),'옛 Notify 줄 → 原帳 Notify 줄 (Notify 칸)');
  eq(['led:46A:MARKED','led:46A:NOTIFY','led:46A:SHOW1','led:46A:SHOW2','led:46A:LCNO','led:47A:1:VAL1'].map(k=>g(k).ok),[true,true,true,true,true,true],'L/C 대로 = 原帳 줄 모두 ✓ (2 列 頁)');
  eq(g('led:46A:SHOW3').minor,true,'BANK DEPOSIT NUMBER (뒤에 들어감) = △'); }
{ const {res}=run(page(good.map(t=>t.replace('TEL: ','#TELL:')),[ln(1,30,400,'FREIGHT PREPAID')])), g=k=>res.find(r=>r.id===k)||{};
  eq([g('led:46A:MARKED').ok, g('led:46A:NOTIFY').ok, g('led:46A:NOTIFY').minor],[false,false,false],'실제 꼴 (XXX2612-01): MARKED DTHC 빠짐 ✗ · #TELL ✗'); }
{ const b=good.slice(0,3).concat(['###']), ex=[ln(1,30,420,'###'),ln(1,30,430,'FAX: 0900-000-0022'),ln(1,30,440,'EMAIL: BUYER@EXAMPLE.TEST'),ln(1,30,470,'FREIGHT AND DTHC PREPAID')];
  const {res}=run(page(b,ex)); eq(res.find(r=>r.id==='led:46A:NOTIFY').ok,true,'Notify 칸 끝 「###」 → 같은 「###」 아래 줄 = 欄の中 (#64)'); }
{ const {res}=run(page(good.slice(0,3),[ln(1,30,420,'FAX: 0900-000-0022'),ln(1,30,430,'EMAIL: BUYER@EXAMPLE.TEST'),ln(1,30,470,'FREIGHT AND DTHC PREPAID')])), r=res.find(r=>r.id==='led:46A:NOTIFY');
  eq([r.ok, r.minor, r.why.indexOf('Notify 欄の外')>=0],[false,false,true],'続きの印 없이 품명 칸으로 = ✗ 「Notify 欄の外」'); }
{ const {its}=run(page(good),{lcText:''}); ok(its.some(x=>x.id==='prepaid')&&its.some(x=>x.id==='notify')&&!its.some(x=>x.led),'L/C 원문 없음 = 옛 줄 그대로 (原帳 0)'); }
{ const its=DOC.blkList({lc:lcR, lcText:LC.replace("MARKED 'FREIGHT AND DTHC PREPAID'","MARKED 'FREIGHT COLLECT'"), si:{}, cp:{booking:{}}, kind:'draft'}); ok(!its.some(x=>x.id==='fb0')&&its.some(x=>x.id==='led:46A:MARKED'),'原帳 MARKED 가 FREIGHT COLLECT = 「FREIGHT COLLECT があってはならない」 줄 없음');
  const its2=DOC.blkList({lc:lcR, lcText:LC, si:{}, cp:{booking:{}}, kind:'draft'}); ok(its2.some(x=>x.id==='fb0'),'PREPAID L/C = fb0 그대로'); }

console.log('(d) S/I 열 · AI 인용');
{ const its=DOC.blkList({lc:lcR, lcText:LC, si:{}, cp:{}, kind:'si'}), si={crcf9_notify_party:'TESTBUYER TRADING COMPANY LIMITED', crcf9_address:'1 TEST STREET, TEST WARD, TESTCITY, VIETNAM#TELL:0900000001#FAX: 0900-000-0022#EMAIL: BUYER@EXAMPLE.TEST', crcf9_bl_text1:'FREIGHT AND DTHC PREPAID\nTAX CODE: 0000000001\nIMPORT LICENCE NUMBER: 99/TEST-LIC\nTAX CODE: 0000000077', cr49f_lc_no:LCNO};
  const R2=DOC.blkRunSi(its, si, []), g=k=>R2.items.find(r=>r.id===k)||{}; eq([g('led:46A:MARKED').ok, g('led:46A:NOTIFY').ok, g('led:46A:SHOW1').ok],[true,false,true],'S/I 열 = 같은 판정 (S/I #TELL = ✗ · R96M 生成直後 와 같음)'); }
{ const it=DOC.blkList({lc:lcR, lcText:LC, si:{}, cp:{}, kind:'orig'}).find(x=>x.id==='led:46A:NOTIFY');
  eq(DOC.blkAiCheck(null, it, box0).ok,true,'스캔 AI 인용 = L/C 대로 ✓'); eq(DOC.blkAiCheck(null, it, box0.replace('TEL: ','TELL:')).ok,false,'스캔 AI 인용 #TELL = ✗');
  const u=DOC.blkAiCheck(null, it, ''); eq([u.ok, u.why===V.WHY.unread],[false,true],'읽지 못함 = 「AI で読めない」'); eq(DOC.blkAiMinor(it,'',false),'led','읽지 못함 = △ (AI で確認 으로 넘기고 끝내지 않음)'); eq(DOC.blkAiMinor(it, box0.replace('TEL: ','TELL:'), false),'','인용이 ✗ = △ 아님');
  const D=DOC.blkDocText('SOMETHING ELSE'); eq(DOC.blkAiCheck(D, it, box0).fake,true,'文字の B/L 에 없는 인용 = ✗ (만든 인용)');
  const r={...it, ok:false, minor:false, why:'x'}; DOC.blkOtherQuote([r],[[{id:'other', quote:it.want}],[{id:'other', quote:it.want}]]); eq(r.ok,false,'blkOtherQuote 가 原帳 줄을 ✓ 로 안 바꿈'); }

console.log('(e) ACL (aclLed49 · chainAclItems)');
{ const F={notify:{text:good.join('\n').replace('TEL: ','#TELL:'), conf:'SURE'}, description:{text:'WASTE PAPER\nFREIGHT PREPAID AS ARRANGED\nL/C NO. '+LCNO+'\nTAX CODE: 0000000001\nIMPORT LICENCE NUMBER: 99/TEST-LIC\nTAX CODE: 0000000077', conf:'SURE'}};
  const res={items:[{group:'L/C', key:'lc:none', status:'INFO'}], verdict:'完全一致', kinds:{}}; DOC.aclLed49(res, LC, F, {lcNo:LCNO}); const g=k=>res.items.find(i=>i.key==='lc:led:'+k)||{};
  eq([g('46A:MARKED').status, g('46A:NOTIFY').status, g('46A:SHOW1').status, g('46A:LCNO').status, g('47A:1:VAL1').status],['DIFF','DIFF','MATCH','MATCH','MATCH'],'ACL 실제 꼴: MARKED (AS ARRANGED · DTHC 없음) ✗ · #TELL ✗ · 값 ✓');
  eq([res.verdict, res.kinds[V.ACL_KIND]],['相違あり',2],'相違 = 相違あり (kinds 相違:L/C:原帳 2)');
  const C=DOC.chainAclItems(res), c=k=>C.find(x=>x.key===k)||{}; eq([c('led:46A:NOTIFY').ok, c('led:46A:MARKED').ok, c('led:46A:LCNO').ok],[false,false,true],'鎖 = B/L 과 같은 줄 id (led:46A:…)');
  eq(c('acl:lc:none').ok,null,'INFO (参考) = ✓ 로 안 보임 (鎖 na)'); ok(/TELL/.test(c('led:46A:NOTIFY').why),'鎖 이유 = 原帳 이유'); }
{ const C=DOC.chainAclItems({items:[{key:'x', label:'x', status:'NOTATION', detail:'表記差 A'},{key:'y', label:'y', status:'MATCH'},{key:'z', label:'z', status:'DIFF', actual:'A', expected:'B'},{key:'w', label:'w', status:'READ_CHECK'}]});
  eq(C.map(x=>[x.ok, x.minor]),[[false,true],[true,false],[false,false],[null,false]],'chainAclItems: 表記差 = △ · 一致 = ✓ · 相違 = ✗ · 読取確認 = na'); }
{ const res={items:[], verdict:'完全一致', kinds:{}}; DOC.aclLed49(res, LC, {description:{text:'FREIGHT AND DTHC PREPAID\nL/C NO. '+LCNO+'\nTAX CODE: 0000000001\nIMPORT LICENCE NUMBER: 99/TEST-LIC\nTAX CODE: 0000000077', conf:'SURE'}}, {lcNo:LCNO});
  eq([res.items.find(i=>i.key==='lc:led:46A:NOTIFY').status, res.verdict],['READ_CHECK','読取確認要'],'ACL Notify 못 읽음 = 読取確認要 (✓ 아님)'); }
{ const n0=good.slice(0,3).join('\n')+' **', F={notify:{text:n0, conf:'SURE'}, description:{text:'WASTE PAPER\n**FAX: 0900-000-0022\nEMAIL: BUYER@EXAMPLE.TEST\nFREIGHT AND DTHC PREPAID', conf:'SURE'}}, res={items:[], verdict:'完全一致', kinds:{}};
  DOC.aclLed49(res, LC, F, {lcNo:LCNO}); eq(res.items.find(i=>i.key==='lc:led:46A:NOTIFY').status,'MATCH','ACL Notify 「**」 → Description 의 같은 「**」 줄 = 欄の中 (#64)'); }
{ const res={items:[], verdict:'完全一致'}; eq(DOC.aclLed49(res, '', {}, {}).items.length,0,'L/C 원문 없음 = ACL 原帳 줄 0 (그대로)'); }

console.log('(f) 앱');
const app=HTML.match(/<script id="doc-app">([\s\S]*?)<\/script>/)||HTML.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
{ const B=fnMap(HTML), k=Object.keys(B).find(k=>/:aclCompareOne$/.test(k)); ok(k&&/DOC\.aclLed49\(c, await lcTextOf\(cp\.lc\)/.test(B[k]),'aclCompareOne 에 aclLed49 (L/C 원문 = lcTextOf)');
  const ai=B[Object.keys(B).find(k=>/:blChkAi$/.test(k))]||''; ok(/r\.cls==='C1'&&!r\.led/.test(ai),'文字の Draft 의 原帳 줄 = AI 에 묻지 않음');
  ok(/blAiPath49\(P\.bytes, ask, txt\)/.test(ai)&&/if\(hit\) rec\.ai\.cached/.test(ai)&&/schema:'blcheck_ai\/1'/.test(ai),'스캔 = 저장한 판독 있으면 AI 0 · 없으면 2 번 읽고 저장 (spPut · 새 파일만)');
  ok(/DOC\.OUT_ROOT\+DOC\.V49649\.AI_DIR\+f\.slice\(0,16\)\+'_'\+q\.slice\(0,12\)\+'\.json'/.test(B[Object.keys(B).find(k=>/:blAiPath49$/.test(k))]||''),'저장 곳 = doc_tool/blcheck_ai/{sha16}_{sha12}.json (문지기 guardOut 그대로)');
  const put=B[Object.keys(B).find(k=>/:blAiPut49$/.test(k))]||''; ok(/indexOf\(DOC\.OUT_ROOT\+DOC\.V49649\.AI_DIR\)!==0\) return false/.test(put)&&(put.match(/spPut\(/g)||[]).length===1&&!/spPut\(/.test(ai),'AI 판독 저장 = blAiPut49 한 곳 (blcheck_ai/ 밖 = 안 씀 · blChkAi 는 읽기만)'); }
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=38&&/^v0\.49\.6\.(49|[5-9]\d)$/.test(MJ.tool),'使い方 m38 · tool v0.49.6.49',[MJ.version,MJ.tool]);
  ok(/Notify 欄の外/.test(JSON.stringify(MJ))&&/要件原帳|L\/C 原文/.test(JSON.stringify(MJ)),'使い方 = B/L チェック 原帳 · 「Notify 欄の外」'); }
console.log((fail?'❌':'✅')+' v0.49.6.49 '+pass+' PASS · '+fail+' FAIL');
process.exit(fail?1:0);
