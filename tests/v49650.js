/* v0.49.6.50 시험 (지시서 D-00 R96N1 · M-19 · #104 · REQ-41 · M-38 · #20 · #52) — 가짜 값만 (TESTBUYER · TESTCITY · TEST BANK · example.test · 0900000001) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.50 · 푸터 ✦ · r96n1 로 되돌리면 v0.49.6.49 (c8ea208) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 화면 글자 한글 0 · 使い方 m39 → m38 되돌림 = c8ea208 와 같음
   (a) Part 1 — S/I 生成直後 (blChk96): (AT) ↔ @ = ✓ (M-19 · 원장 줄 ledChk49 와 같은 함수 inAt96) · 글자가 다르면 그대로 ✗ · 기호만 다름 = 그대로 △ (느슨해짐 0) · Consignee 도 같음
   (b) Part 2 — lcDocs50 (L/C 46A · 47A 원문 → 書類 · 通数 · 47A 銀行控え用コピー) · 실제 꼴 (가짜 값): 번호 「1.」 「1/」 「1)」 · 「+」 · 冒頭の文 · 「2/3 SETS OF ORIGINAL(S)」 · CERTIFYING 뒤 = 안 봄 · 괄호 안 = 안 봄 · 날짜 · PCT 의 숫자 = 번호 아님
   (c) 앱 — reqHtml = docsPts50 · docsHtml50 (「必要書類と通数」 다음 · 이스케이프 · 한글 0) · 使い方 m39 4-1 1 줄
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96o').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.51 (R96O): R96O 바뀜 되돌림 (새 시험 = v49651.js) */
const R=require('./r96n1');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('c8ea208','index.html'), OLDM=git('c8ea208','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), V=DOC.V49650;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.50<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.50'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.50 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96n1 로 되돌리면 v0.49.6.49 (c8ea208) 와 바이트 같음');
eq(R.PAIRS.length,11,'바뀐 곳 11 (CSS · title · CFG · inAt96 · blChk96 one · consignee 2 · ledChk49 has · doc-core 덩어리 · 내보내기 · reqHtml 2)');
{ const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49'];
  const A=fnMap(OLD), B=fnMap(HTML), keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20,'쓰기 함수 찾음',keys.length); eq(keys.filter(k=>A[k]!==B[k]),[],'쓰기 함수 (WRITE_FNS · guard* · blAiPut49) 글자 그대로'); }
ok(!HG.test(JSON.stringify(V)),'화면 글자 (V49650) 한글 0');
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m39 → m38 되돌림 = c8ea208 의 manual.json'); }

console.log('(a) Part 1 — S/I 生成直後 (AT) ↔ @');
const NT={kind:'notify', id:'46A:NOTIFY', text:'NOTIFY …', want:'TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY; TEL: 0900000001; EMAIL: BUYER(AT)EXAMPLE.TEST'};
NT.pieces=DOC.pieces96(NT.want);
const si=ntf=>({crcf9_consignee:'TO ORDER OF TEST BANK', crcf9_notify_party:ntf, crcf9_address:'', crcf9_bl_text1:'WASTE PAPER', cr49f_lc_no:''});
const st=(u,s)=>{ const r=DOC.blChk96([u], s, []); return r.rows[0]; };
{ const r=st(NT, si('TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900000001\nEMAIL: BUYER@EXAMPLE.TEST')); eq(r.st,'ok','L/C (AT) ↔ S/I @ = ✓ (전: △)'); }
{ const u=Object.assign({}, NT, {want:NT.want.replace('(AT)','@')}); u.pieces=DOC.pieces96(u.want);
  eq(st(u, si('TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900000001\nEMAIL: BUYER(AT)EXAMPLE.TEST')).st,'ok','L/C @ ↔ S/I (AT) = ✓ (반대 방향)'); }
{ const r=st(NT, si('TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900000001\nEMAIL: BUYER@EXAMPL.TEST')); eq(r.st,'ng','글자 1 자 다름 (EXAMPL) = 그대로 ✗ (느슨해짐 0)'); ok(/EXAMPLE/.test(r.why),'✗ 이유 = L/C 의 글자',r.why); }
{ const r=st(NT, si('TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900000001\nEMAIL: BUYER2@EXAMPLE.TEST')); eq(r.st,'ng','@ 앞 글자 다름 = ✗'); }
{ const r=st(NT, si('TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900-000-001\nEMAIL: BUYER@EXAMPLE.TEST')); eq(r.st,'tri','기호만 다름 (TEL 하이픈) = 그대로 △'); ok(r.why===DOC.V49646.WHY.sym,'△ 이유 = 記号 · 区切り',r.why); }
{ const r=st(NT, si('TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900000001')); eq(r.st,'ng','EMAIL 없음 = ✗'); }
{ const C={kind:'consignee', id:'46A:CONSIGNEE', text:'CONSIGNED TO …', want:'TESTBUYER CO, EMAIL BUYER(AT)EXAMPLE.TEST'};
  eq(st(C, Object.assign(si(''), {crcf9_consignee:'TESTBUYER CO, EMAIL BUYER@EXAMPLE.TEST'})).st,'ok','Consignee (AT) ↔ @ = ✓');
  eq(st(C, Object.assign(si(''), {crcf9_consignee:'TESTBUYER CO, EMAIL BUYER@EXAMPL.TEST'})).st,'ng','Consignee 글자 다름 = ✗'); }
{ const S={kind:'show', id:'46A:SHOW1', text:'+ CONTACT: …', want:'CONTACT: BUYER(AT)EXAMPLE.TEST', label:'CONTACT', vals:['BUYER(AT)EXAMPLE.TEST'], ph:false};
  eq(st(S, Object.assign(si(''), {crcf9_bl_text1:'CONTACT: BUYER@EXAMPLE.TEST'})).st,'ok','MUST SHOW 값 (AT) ↔ @ = ✓'); }
eq(DOC.in96('BUYER@EXAMPLE.TEST','BUYER(AT)EXAMPLE.TEST'),'at','in96 자체 = 그대로 「at」 (부르는 곳만 M-19)');
eq(DOC.inAt96('BUYER@EXAMPLE.TEST','BUYER(AT)EXAMPLE.TEST'),'ok','inAt96 = ok');
eq(DOC.inAt96('A-B','A B'),DOC.in96('A-B','A B'),'inAt96 = at 밖은 in96 그대로');
{ const b=(HTML.match(/function blChk96\([\s\S]*?\n  \/\* 推薦に/)||[''])[0], l=(HTML.match(/function ledChk49\([\s\S]*?const gapIn/)||[''])[0];
  ok(b&&!/x==='at'/.test(b)&&/inAt96\(hay, nd\)/.test(b)&&/inAt96\(T\.con, u\.want\)/.test(b),'blChk96 = inAt96 (at 갈래 0)');
  ok(/const has=inAt96;/.test(l),'ledChk49 = 같은 함수 inAt96 (복사 0)');
  eq((HTML.match(/x==='at'\?'ok':x/g)||[]).length,1,'(AT) ↔ @ = ✓ 규칙 1 곳'); }
{ /* 원장 줄 (ledChk49) 결과 그대로 */ const k=DOC.ledChk49(NT, {all:'x', ntf:'TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY\nTEL: 0900000001\nEMAIL: BUYER@EXAMPLE.TEST', out:''}); eq(k.st,'ok','ledChk49 (AT) ↔ @ = ✓ 그대로'); }

console.log('(b) Part 2 — lcDocs50');
const LC=[' APPLICANT                     :50','        TESTBUYER TRADING COMPANY LIMITED',
' DOCUMENTS REQUIRED            :46A',
"        1.FULL SET (3/3) ORIGINAL AND 1 COPY OF CLEAN 'SHIPPED ON BOARD'",'        OCEAN BILLS OF LADING,  INDICATING L/C NUMBER,',
'        MADE OUT TO THE ORDER OF TEST BANK FOR TESTING,TESTCITY BRANCH,',
"        MARKED 'FREIGHT AND DTHC PREPAID' AND NOTIFY THE APPLICANT",'        WITH FULL NAME AND ADDRESS:',
"        'TESTBUYER TRADING COMPANY LIMITED - 1 TEST STREET, TESTCITY; TEL: 0900000001'.",
'        BL MUST SHOW THE FOLLOWING INFORMATION:','        + TAX CODE 0900000001','        + IMPORT LICENSE NUMBER 999/TEST-TEST DATED 28/12/2022','        + HS CODE 4707.10.',
'        2. SIGNED COMMERCIAL INVOICE IN TRIPLICATE.','        3. SIGNED DETAIL PACKING LIST IN TRIPLICATE.',
'        4. CERTIFICATE OF ORIGIN ISSUED BY THE BENEFICIARY','        IN 01 ORIGINAL AND 02 COPIES.',
'        5. INSURANCE CERTIFICATE COVERING','        CLAUSE A FOR 110% INVOICE VALUE IN INVOICE CURRENCY,','        BLANK ENDORSED, SHOWING CLAIM PAYABLE IN TESTCITY,','        IN 01 ORIGINAL AND 01 DUPLICATE.',
' ADDITIONAL CONDITIONS         :47A',
'        1. DOCUMENTS MUST BE ISSUED IN ENGLISH.','        2. THIRD PARTY DOCUMENTS ACCEPTABLE (EXCEPT','        COMMERCIAL INVOICES AND DRAFTS).',
"        3. ONE ADDITIONAL PHOTOCOPY SET OF REQUIRED DOCUMENT(S) IS","        REQUIRED FOR L/C ISSUING BANK'S FILE AND WILL NOT BE RETURNED.",'        4. USD10.00 HANDLING CHARGE.',
' CHARGES                       :71D','        ALL CHARGES FOR BENEFICIARY'].join('\n');
{ const d=DOC.lcDocs50(LC);
  eq(d.rows.map(r=>r.no),['1','2','3','4','5'],'46A 번호 5 개 (+ 줄 · 28/12/2022 · 110% = 번호 아님)');
  eq(d.rows.map(r=>r.count),[['FULL SET (3/3) ORIGINAL AND 1 COPY'],['IN TRIPLICATE'],['IN TRIPLICATE'],['IN 01 ORIGINAL AND 02 COPIES'],['IN 01 ORIGINAL AND 01 DUPLICATE']],'通数 = L/C 원문 그대로 (보험 DUPLICATE 도)');
  eq(d.rows.map(r=>r.name),["FULL SET (3/3) ORIGINAL AND 1 COPY OF CLEAN 'SHIPPED ON BOARD' OCEAN BILLS OF LADING",'SIGNED COMMERCIAL INVOICE','SIGNED DETAIL PACKING LIST','CERTIFICATE OF ORIGIN','INSURANCE CERTIFICATE'],'書類名 = 원문 앞부분');
  const a46=DOC.bl46Text96(LC); ok(d.rows.every(r=>a46.indexOf(r.name)>=0&&r.count.every(c=>a46.indexOf(c)>=0)&&a46.indexOf(r.text)>=0),'書類名 · 通数 · 全文 = 46A 원문의 연속 부분');
  ok(d.copy&&d.copy.n===1&&/^ONE ADDITIONAL PHOTOCOPY SET OF REQUIRED DOCUMENT\(S\) IS REQUIRED FOR L\/C ISSUING BANK'S FILE AND WILL NOT BE RETURNED\.$/.test(d.copy.text),'47A 銀行控え用コピー 1 セット · 원문 1 문장',d.copy);
  eq(d.head,'','冒頭の文 없음'); }
{ const L2=' DOCUMENTS REQUIRED :46A\n +ALL DOCS IN 03 ORIGINALS (UNLESS OTHERWISE STATED) 1/ SIGNED COMMERCIAL INVOICE 2/ FULL SET (3/3) OF ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK. BILL OF LADING MUST INDICATE: ++ TAX CODE 0900000001 3/ INSURANCE POLICY IN FULL SET FOR 110PCT 4/ 01 COPY OF FAX ADVISING APPLICANT WITHIN 07 DAYS.\n ADDITIONAL CONDITIONS :47A\n 1/ ALL DOCUMENTS IN ENGLISH.\n CHARGES :71D\n X';
  const d=DOC.lcDocs50(L2); eq(d.head,'ALL DOCS IN 03 ORIGINALS (UNLESS OTHERWISE STATED)','冒頭の文 (全書類の通数) = 표 위');
  eq(d.rows.map(r=>[r.no, r.count]),[['1',[]],['2',['FULL SET (3/3) OF ORIGINAL']],['3',['FULL SET']],['4',['01 COPY']]],'「1/」 번호 · ++ = 안 나눔 · 「01 COPY OF」 = 앞'); eq(d.copy,null,'47A 控え 없음 = null'); }
{ const L3=' DOCUMENTS REQUIRED :46A\n 1. SIGNED COMMERCIAL INVOICE IN TWO COPIES. 2. 2/3 SETS OF ORIGINAL(S) CLEAN ON BOARD OCEAN BILL OF LADING AND 3 NON NEGOTIABLE BILL OF LADING MARKED FREIGHT PREPAID 3. BENEFICIARY\'S CERTIFICATE CERTIFYING THAT 1 ORIGINAL INVOICE (1/3 SET OF ORIGINAL B/L) HAVE BEEN SENT. 4. INSURANCE POLICY OR CERTIFICATE IN DUPLICATE, ENDORSED IN BLANK (IN 3 ORIGINALS SEE 47A).\n ADDITIONAL CONDITIONS :47A\n + ALL DOCUMENTS IN ENGLISH +ONE EXTRA COPY/PHOTOCOPY OF ALL REQUIRED DOCUMENTS MUST BE PRESENTED FOR ISSUING BANK\'S RETENTION.\n CHARGES :71D\n X';
  const d=DOC.lcDocs50(L3); eq(d.rows.map(r=>r.count),[['IN TWO COPIES'],['2/3 SETS OF ORIGINAL(S)','AND 3 NON NEGOTIABLE BILL OF LADING'],[],['IN DUPLICATE']],'「2/3 SETS OF ORIGINAL(S)」 · NON NEGOTIABLE · CERTIFYING 뒤 = 안 봄 · 괄호 안 = 안 봄');
  ok(d.copy&&d.copy.n===1&&/^ONE EXTRA COPY\/PHOTOCOPY OF ALL REQUIRED DOCUMENTS MUST BE PRESENTED FOR ISSUING BANK'S RETENTION\.$/.test(d.copy.text),'47A 「+」 줄 = 앞 줄과 안 섞임',d.copy); }
{ const L4=' DOCUMENTS REQUIRED :46A\n DOCUMENTS IN DUPLICATE UNLESS OTHERWISE STIPULATED +SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS +PACKING LIST IN 3 ORIGINALS +FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER.\n CHARGES :71D\n X';
  const d=DOC.lcDocs50(L4); eq(d.rows.map(r=>[r.no,r.name,r.count]),[['1','SIGNED COMMERCIAL INVOICE',['IN 3 ORIGINALS']],['2','PACKING LIST',['IN 3 ORIGINALS']],['3','FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING',['FULL SET']]],'번호 없음 = 「+」 항목'); eq(d.head,'DOCUMENTS IN DUPLICATE UNLESS OTHERWISE STIPULATED','「+」 꼴 冒頭の文'); }
eq(DOC.lcDocs50(''),{rows:[], head:'', copy:null},'L/C 원문 없음 = 빈 결과');
eq(DOC.lcDocs50(' APPLICANT :50\n X\n CHARGES :71D\n Y').rows,[],'46A 없음 = 줄 0');

console.log('(c) 앱');
{ const pick=n=>{ const m=HTML.match(new RegExp('\\nfunction '+n+'\\([\\s\\S]*?\\n(?=function |/\\*)')); return m?m[0]:''; };
  const src=pick('docsPts50')+pick('docsHtml50'); ok(/function docsPts50/.test(src)&&/function docsHtml50/.test(src),'docsPts50 · docsHtml50 있음');
  const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const F=new Function('DOC','esc',src+';return {docsPts50, docsHtml50};')(DOC, esc);
  const pts=[{k:DOC.V474.P_NO, v:'X'},{k:DOC.V474.P_DOCS, v:'Y'},{k:DOC.V474.P_CONS, v:'Z'}], out=F.docsPts50(pts, {text:LC});
  eq(out.map(p=>p.k),[DOC.V474.P_NO, DOC.V474.P_DOCS, V.H, DOC.V474.P_CONS],'「必要書類と通数」 의 다음 줄');
  eq(F.docsPts50(pts, {text:''}),pts,'원문 없음 = 줄 더하지 않음');
  const h=F.docsHtml50(out[2].docs); ok(/<table class="v4950-docs">/.test(h)&&(h.match(/<tr>/g)||[]).length===7,'표 = 머리 1 + 46A 5 + 47A 1');
  ok(h.indexOf('FULL SET (3/3) ORIGINAL AND 1 COPY')>=0&&h.indexOf('IN 01 ORIGINAL AND 01 DUPLICATE')>=0&&h.indexOf(V.COPY+' 1 セット')>=0,'通数 · 47A 행 보임');
  ok(h.indexOf("'SHIPPED ON BOARD'")>=0&&!/<script/i.test(F.docsHtml50({rows:[{no:'1', name:'<script>x</script>', count:[], text:'"q"'}], head:'', copy:null})),'이스케이프');
  ok(F.docsHtml50({rows:[{no:'1', name:'A', count:[], text:'A'}], head:'', copy:null}).indexOf(V.NONE)>=0,'通数 없음 = 「（通数の記載なし）」');
  ok(!HG.test(h),'화면 글자 한글 0');
  ok(/presPts\(docsPts50\(DOC\.lcPoints\(q, R\.rec\), R\), R\)/.test(HTML)&&/p\.docs\?docsHtml50\(p\.docs\):esc\(p\.v\)/.test(HTML),'reqHtml 연결 (要点 표)'); }
{ const M=require('./r96o1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), s=M.sections.find(x=>/^4-1/.test(String(x.title))||String(x.id)==='4-1');
  ok(M.version==='m39'&&M.tool==='v0.49.6.50'||M.version==='m40'&&M.tool==='v0.49.6.51'||M.version==='m41'&&M.tool==='v0.49.6.52'||M.version==='m42'&&M.tool==='v0.49.6.53'||M.version==='m43'&&M.tool==='v0.49.6.54'||M.version==='m44'&&M.tool==='v0.49.6.55'||M.version==='m45'&&M.tool==='v0.49.6.56'||M.version==='m46'&&M.tool==='v0.49.6.57'||M.version==='m47'&&M.tool==='v0.49.6.58'||M.version==='m48'&&M.tool==='v0.49.6.59'||M.version==='m49'&&M.tool==='v0.49.6.60'||(M.version==='m50'&&M.tool==='v0.49.6.62')||(M.version==='m51'&&M.tool==='v0.49.6.63'||M.version==='m52'&&M.tool==='v0.49.6.64'||M.version==='m53'&&M.tool==='v0.49.6.65'||M.version==='m54'&&M.tool==='v0.49.6.66'||M.version==='m55'&&M.tool==='v0.49.6.67'||M.version==='m56'&&M.tool==='v0.49.6.68'||M.version==='m57'&&M.tool==='v0.49.6.69'||M.version==='m58'&&M.tool==='v0.49.6.70'||M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91'),'使い方 m39 · tool v0.49.6.50',[M.version,M.tool]);
  ok(!!s&&/必要書類リスト（L\/C 46A · 47A 原文 · 通数の確認用）/.test(s.md)&&s.keys.indexOf('必要書類リスト')>=0,'使い方 4-1 必要書類リスト 1 줄 · keys');
  ok(!HG.test(JSON.stringify(M)),'使い方 한글 0'); }

console.log(`v0.49.6.50 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
