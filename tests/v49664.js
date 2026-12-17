/* v0.49.6.64 시험 (지시서 D-00 R96X2 · 미츠나리 M-70 · M-75 · M-76 · M-79 · M-80 · M-81 · #20 · #52 · #115) — 가짜 값만 (TESTLC · EXAMPLE · example.test) · 네트워크 없음 · AI 0 · 메일 보내기 0
   (0) 판 0.49.6.64 · 푸터 ✦ · r96x2 로 되돌리면 v0.49.6.63 (22f0bea) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 (WRITE_FNS · guard* · askPut · mailDraftBuild) 글자 그대로 · 使い方 m52
   (a) M-80 lcSec 多部分 L/C — 「SEQUENCE OF TOTAL :27 1/2 · 2/2」 의 47A 를 순서대로 이음 · :20 등 다른 칸 = 마지막 그대로 · 부분 1 개 = 옛 판과 같음 · 707 (1/1) = 새 묶음 · 2/2 가 먼저 와도 1/2 에 붙지 않음 (옛 판 = 마지막만)
       · FD 원장 47A 단위 = 700 의 항목도 · split47_64 = 「NUMBER. 2. 14 DAYS」 「NUMBER 12.14 DAYS」 자름 · 「2.5 MT」 · 「NO. 04.PI-」 안 자름
   (b) M-70 B/L チェック 代理店 — led49 (ctx.agent) 만 행 · 기본 (FD · ACL) = 옛 판과 같음 · 欄 있음 ✓ · 欄 없음 ? (AI で確認) · AI 인용 ✓ · B/L 이 주어 아닌 47A (船積通知 「+VESSEL AGENT」) = 행 없음 · blChkAi 가 代理店 행을 AI 에 · AI 2 번 「無い」 = ✗
   (c) M-76 insNoLocate64 — LOCATE (TO BANK 축소 화상) = 안 씀 · POL · TB_AI = 그대로 · loadFdEngine 에서 씀 · (d) M-75 · M-79 DEPO — 같은 계약의 지난 Deposit 依頼 = srcId (createReplyAll) · 다른 계약 · 없음 = 새 메일
   (e) M-81 Q-1 genCheck fixed = D-03 d03GenericForm 의 답 (一覧に無い業者 = L/C の文言で作る判 · 業者名 一覧은 D-03 1 곳) · (f) 使い方 m52
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96s').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.65 (R96S): R96S 바뀜 되돌림 (새 시험 = v49665.js) */
const R=require('./r96x2');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('22f0bea','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.64<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.64'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.64 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96x2 로 되돌리면 v0.49.6.63 (22f0bea) 와 바이트 같음');
eq(R.PAIRS.length,20,'바뀐 곳 20 덩어리');
const A=fnMap(OLD), B=fnMap(HTML);
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:blChkAi','doc-app:depoApply60','doc-app:depoPast60','doc-app:gcRun','doc-app:loadFdEngine','doc-core:blkAiCheck','doc-core:blkList','doc-core:fdLed51','doc-core:genCheck','doc-core:led49','doc-core:ledChk49','doc-core:ledRun49'],'바뀐 함수 = 12 개 (지시 범위)');
  eq(add,['doc-core:agent64','doc-core:insNoLocate64','doc-core:lcSecParts64','doc-core:split47_64'],'새 함수 = lcSecParts64 · split47_64 · agent64 · insNoLocate64'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut','mail30Modal'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut · mailDraftBuild · mail30Create · mail30Modal) 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  ['agent64','insNoLocate64','lcSecParts64','split47_64'].forEach(n=>ok(!/spPut|graphMail|fetch\(|\.put\(|localStorage|aiPost/.test(B['doc-core:'+n]),n+' = 쓰기 · 네트워크 · AI 0'));
  ok(B['doc-app:loadFdEngine'].indexOf('FDX=DOC.insNoLocate64((new Function(')>=0,'loadFdEngine = 엔진에 insNoLocate64 (M-76)'); }
ok(!HG.test(JSON.stringify(D.V49664,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49664) 한글 0');

console.log('(a) M-80 lcSec 多部分 L/C');
const L700=[' SEQUENCE OF TOTAL             :27   1/2',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' DATE OF ISSUE                 :31C  DEC  1, 2026',
  ' DESCRIPTION OF GOODS AND/OR SERVICES:45A','        100 MT WASTE PAPER',
  ' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.','        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER MARKED FREIGHT PREPAID NOTIFY APPLICANT.','        3. PACKING LIST IN 3 ORIGINALS.',
  ' ADDITIONAL CONDITIONS         :47A','        1. ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER.','        2. 14 DAYS FREE TIME AT DESTINATION PORT SHOULD BE MENTIONED ON B/L OR ON A SHIPPING CERTIFICATE','        3. INVOICE MUST SHOW NAME OF GOODS, QUANTITY 2.5 MT AND UNIT PRICE',
  '        4. BENEFICIARY MUST FAX TO APPLICANT DETAIL SHIPMENT AS FOLLOWS:','        +THE VESSEL NAME','        +TOTAL INVOICE','TRAILER     -MAC:00000000','** END **','--- Page 2 ---','701  ISSUE OF A DOCUMENTARY CREDIT',' MESSAGE TYPE,PRIORITY 701 N'];
const L701=[' SEQUENCE OF TOTAL             :27   2/2',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' ADDITIONAL CONDITIONS         :47A','        +VESSEL AGENT IN SURABAYA (INCLUDE TELEPHONE NUMBER)',
  '        5. INVOICE MUST INDICATE IMPORT LICENCE NO. 04.PI-TEST-01 DATED 01.01.2026','        6. BILL OF LADING MUST INDICATE NAME, ADDRESS AND TELEPHONE NUMBER OF SHIPPING AGENT IN INDONESIA','        7. ALL DOCUMENTS MUST BE PRESENTED IN ENGLISH.'];
const RAW=L700.concat(L701).join('\n');
const a47=D.lcSec(RAW,'47A');
ok(/^1\. ALL SHIPPING DOCUMENTS/.test(a47)&&/7\. ALL DOCUMENTS MUST BE PRESENTED IN ENGLISH\.$/.test(a47)&&a47.indexOf('+VESSEL AGENT IN SURABAYA')>a47.indexOf('+TOTAL INVOICE'),'47A = 700 (1 〜 4) + 701 (+ · 5 〜 7) 순서대로',a47.slice(0,200));
ok(D0.lcSec(RAW,'47A').indexOf('1. ALL SHIPPING')<0,'옛 판 = 701 의 47A 만 (고치기 전 확인)');
eq(D.lcSec(RAW,'20'),'TESTLC0001','20 = 잇지 않음 (마지막 그대로)'); eq(D.lcSec(RAW,'46A'),D0.lcSec(RAW,'46A'),'46A = 한 부분 = 옛 판과 같음');
eq(D.V49664.CONT,['45A','46A','47A','49G','49H'],'잇는 칸 = MT701 의 칸만');
const ONE=L700.slice(0,15).join('\n'); ['45A','46A','47A','20','31C'].forEach(t=>eq(D.lcSec(ONE,t),D0.lcSec(ONE,t),'부분 1 개 L/C '+t+' = 옛 판과 같음'));
{ const two=[' ADDITIONAL CONDITIONS         :47A','        1. FIRST TEXT',' ADDITIONAL CONDITIONS         :47A','        1. SECOND TEXT'].join('\n'); eq(D.lcSec(two,'47A'),D0.lcSec(two,'47A'),':27 없음 · 같은 칸 2 번 = 옛 판과 같음 (마지막)'); }
{ const amd=RAW+'\n'+[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' LATEST DATE OF SHIPMENT       :44C  JAN 31, 2027'].join('\n'); eq(D.lcSec(amd,'44C'),'JAN 31, 2027','707 (1/1) 의 44C = 마지막 (옛 판과 같음)'); eq(D.lcSec(amd,'47A'),a47,'707 뒤에도 47A = 700 + 701'); }
{ const rev=L701.concat(L700).join('\n'); eq(D.lcSec(rev,'47A'),D0.lcSec(rev,'47A'),'2/2 가 1/2 보다 먼저 = 옛 판과 같음 (마지막 · 새 묶음)'); }
{ const L=D.fdLed51(RAW,{lcNo:'TESTLC0001', blAct:'SWB'}), L0=D0.fdLed51(RAW,{lcNo:'TESTLC0001', blAct:'SWB'}), ids=L.units.filter(u=>u.tag==='47A').map(u=>u.id);
  ok(ids.indexOf('47A-1')>=0&&ids.indexOf('47A-3')>=0&&L.units.find(u=>u.id==='47A-1').text.indexOf('14 DAYS')<0,'FD 원장 47A-1 · 47A-3 (700) 이 행 · 47A-1 에 「2. 14 DAYS」 섞임 0',ids);
  ok(!L0.units.some(u=>u.tag==='47A'&&/PURCHASE ORDER/.test(u.text)),'옛 판 = 700 의 47A 행 없음'); }
{ const s=D.split47_64('1. ALL DOCS MUST SHOW L/C NUMBER. 2. 14 DAYS FREE TIME ON B/L 3. INVOICE QUANTITY 2.5 MT 4. IMPORT LICENCE NO. 5.PI-TEST ON INVOICE');
  eq(s.length,4,'split47_64: 「2. 14 DAYS」 자름 · 「2.5 MT」 · 「NO. 5.PI-」 안 자름',s);
  eq(D.split47_64('11.ALL SHIPPING DOCUMENTS MUST SHOW LC NUMBER 12.14 DAYS FREE TIME DEMURRAGE').length,2,'「NUMBER 12.14 DAYS」 = 자름 (10 이상 · 번호가 이어짐)');
  eq(D.split47_64('1. INVOICE MUST SHOW 2.14 MT NET'),['1. INVOICE MUST SHOW 2.14 MT NET'],'10 미만 「2.14 MT」 = 안 자름 (값)');
  const P='1. ALL DOCUMENTS MUST SHOW L/C NO. 2. INVOICE IN 3 ORIGINALS'; eq(D.split47_64(P),P.split(D.V49653.SPLIT47),'SPLIT47 이 자르는 곳은 그대로'); }

console.log('(b) M-70 B/L チェック 代理店');
const LCA=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.',
  "        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER, MARKED 'FREIGHT PREPAID', NOTIFY APPLICANT, SHOWING THE NAME AND ADDRESS OF SHIPPING AGENT AT HO CHI MINH CITY, VIETNAM.",
  '        3. PACKING LIST IN 3 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.','        2. BENEFICIARY MUST FAX SHIPMENT DETAIL: +VESSEL AGENT IN HAIPHONG +B/L NUMBER'].join('\n');
{ const u0=D.led49(LCA,{lcNo:'TESTLC0001'}), u1=D.led49(LCA,{lcNo:'TESTLC0001', agent:true}), ag=u1.filter(u=>u.kind==='agent');
  eq(JSON.stringify(u0),JSON.stringify(D0.led49(LCA,{lcNo:'TESTLC0001'})),'led49 기본 (FD 원장 · ACL) = 옛 판과 같음');
  eq(ag.map(u=>u.id),['46A:AGENT'],'agent:true = 46A 代理店 행 1 개 (47A 船積通知 「+VESSEL AGENT」 = 행 없음)');
  ok(/SHIPPING AGENT AT HO CHI MINH/.test(ag[0].want)&&ag[0].want.length<=240,'행 이름 = 代理店의 문 (L/C 원문)',ag[0].want);
  const u=ag[0], run=t=>D.ledRun49({u}, D.blkDocText(t), {});
  const r1=run('SHIPPER: EXAMPLE CO\nAGENT AT DESTINATION: EXAMPLE LINES VIETNAM LTD\n1 TEST ROAD HO CHI MINH'); ok(r1.ok===true&&/AGENT AT DESTINATION/.test(r1.near),'B/L 에 代理店 欄 = ✓',r1);
  const r2=run('SHIPPER: EXAMPLE CO\nFORWARDING AGENT-REFERENCES\nAS AGENTS FOR THE CARRIER EXAMPLE LINE\nSHIPPING AGENT REFERENCES (COMPLETE NAME AND ADDRESS)'); ok(r2.ok===null&&r2.why===D.V49664.AGENT_AI,'欄 없음 (FORWARDING AGENT · AGENTS FOR THE CARRIER · 欄 이름) = ? AI で確認 (✗ 아님 · 거짓 ✗ 0)',r2);
  const r3=run('CONSIGNEE: TO ORDER\nFOR DELIVERY OF GOODS PLEASE APPLY TO: EXAMPLE AGENCY'); ok(r3.ok===true,'「FOR DELIVERY … APPLY TO」 = ✓',r3);
  const k=D.ledChk49(u,{all:'EXAMPLE LINES VIETNAM LTD 1 TEST ROAD', ntf:null, aiq:true}); eq(k.st,'ok','AI 인용 (aiq) = ✓');
  const DD=D.blkDocText('EXAMPLE LINES VIETNAM LTD 1 TEST ROAD HO CHI MINH'), c=D.blkAiCheck(DD,{led:true, u},'EXAMPLE LINES VIETNAM LTD'); ok(c.ok===true,'blkAiCheck (B/L 의 字에 있는 인용) = ✓',c);
  const items=D.blkList({kind:'draft', lc:{lc_no:'TESTLC0001'}, lcText:LCA}); ok(items.some(i=>i.id==='led:46A:AGENT'&&i.label===D.V49664.LAB&&i.cls==='C1'),'B/L チェック 항목에 「船社の代理店（L/C 原文）」 C1 행',items.filter(i=>/AGENT/.test(i.id)).map(i=>i.id+' '+i.label)); }
{ const L47=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE.','        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING.',' ADDITIONAL CONDITIONS         :47A','        11. BL MUST SHOW THE NAME, ADDRESS AND TELEPHONE NUMBER OF THE SHIPPING AGENT AT PORT OF DISCHARGE','        12. INSURANCE MUST SHOW SURVEY AGENT IN INDONESIA'].join('\n');
  eq(D.led49(L47,{lcNo:'X', agent:true}).filter(u=>u.kind==='agent').map(u=>u.id),['47A:1:AGENT'],'47A 「BL MUST SHOW … SHIPPING AGENT」 = 행 · 保険 「SURVEY AGENT」 = 행 없음');
  ok(JSON.stringify(D.fdLed51(L47,{lcNo:'X'}).units)===JSON.stringify(D0.fdLed51(L47,{lcNo:'X'}).units),'FD 원장 단위 = 옛 판과 같음 (FD 는 AI 답 · agent62 그대로)'); }
{ const s=B['doc-app:blChkAi']; ok(s.indexOf("(r.led&&r.u&&r.u.kind==='agent'&&r.ok===null)")>=0&&s.indexOf("a.every(y=>y.found===false)){ r.ok=false; r.minor=false; r.why=DOC.V49664.AGENT_NG+'（AI 2 回）'; }")>=0,'blChkAi: 글자 B/L 의 代理店 행 (?) = AI · 2 번 「無い」 = ✗ (△ 아님)'); }
{ const s=B['doc-core:ledRun49']; ok(/k\.ai64\)\{ r\.ok=null; r\.why=V49664\.AGENT_AI; return r; \}/.test(s),'ledRun49: 字で欄 없음 = ? (✗ 로 하지 않음)'); }

console.log('(c) M-76 insNoLocate64');
{ const F={insPick:(f,t,n,o)=>o&&o.noPol?{by:'LOCATE', file:'IV_TO BANK.pdf', pages:null}:{by:'POL', file:'IV_1POL.pdf', pages:[1,2]}, insPicks:()=>[{by:'POL', file:'IV_IP.pdf', pages:[1,2]},{by:'LOCATE', file:'IV_TO BANK.pdf', pages:null}]};
  const G=D.insNoLocate64(F); eq(G.insPick([], null, 'TB', {noPol:true}),null,'LOCATE (TO BANK 축소 화상 찾기) = null');
  eq(G.insPick([], null, 'TB', {}),{by:'POL', file:'IV_1POL.pdf', pages:[1,2]},'保険のファイル (POL) = 그대로');
  eq(G.insPicks().map(x=>x.by),['POL'],'insPicks = LOCATE 뺌'); ok(D.insNoLocate64(G)===G&&G.insPick===D.insNoLocate64(G).insPick,'두 번 = 그대로 (겹쳐 싸지 않음)');
  const T={insPick:()=>({by:'TB_AI', file:'TB', pages:[3]})}; eq(D.insNoLocate64(T).insPick(),{by:'TB_AI', file:'TB', pages:[3]},'TO BANK AI 判別 (저장) 의 頁 = 그대로'); eq(D.insNoLocate64(null),null,'엔진 없음 = 그대로'); }

console.log('(d) M-75 · M-79 DEPO 스레드 답장');
{ const dp=B['doc-app:depoPast60'], da=B['doc-app:depoApply60'];
  ok(dp.indexOf('const out={id:p.m.id, at:p.m.t,')>=0,'depoPast60 = 지난 Deposit 依頼 메일 id');
  const src=da, S={bk:[{cr49f_invoice_no:'NTEST-01'}], extraBk:[]}, DOC2=Object.assign({}, D, {depoForm:()=>({to:['buyer@example.test'], cc:[], toFrom:'前回', subject:'[Deposit Request for NTEST-01]', body:'BODY', bodyFrom:'', warn:[]})});
  const f=new Function('S','DOC','mailVals84','return '+src)(S, DOC2, ()=>({IV:'NTEST-01'}));
  const d1=f({kind:'depo', srcId:'', warn:[]}, 'NTEST-01', {id:'MSG1', sameCt:true}); eq(d1.srcId,'MSG1','같은 계약의 지난 依頼 = 그 메일에 全員に返信 (srcId)');
  const d2=f({kind:'depo', srcId:'', warn:[]}, 'NTEST-01', {id:'MSG2', sameCt:false}); eq(d2.srcId,'','다른 계약 = 새 메일 (옛 판과 같음)');
  const d3=f({kind:'depo', srcId:'', warn:[]}, 'NTEST-01', null); eq(d3.srcId,'','지난 依頼 없음 = 새 메일');
  ok(B['doc-app:mail30Create']===A['doc-app:mail30Create']&&/createReplyAll/.test(B['doc-app:mail30Create'])&&(()=>{ try{ D.guardMail('POST','https://graph.microsoft.com/v1.0/me/messages/MSG1/createReplyAll'); }catch(e){ return false; } try{ D.guardMail('POST','https://graph.microsoft.com/v1.0/me/sendMail'); return false; }catch(e){ return true; } })(),'답장 = mail30Create (createReplyAll · 글자 그대로) · 문지기 = 보내기 0'); }

console.log('(e) M-81 Q-1 genCheck');
const GC=(imp,own)=>D.genCheck([], Object.assign({importer:imp, iv:'NTEST-01', now:'2026-12-18'}, own===undefined?{}:{ownForm:own})).fixed;
eq(GC('TEST_NEW',false),false,'D-03 의 답 = 専用の判 아님 → 固定の判 아님 (L/C の文言で作る判 = 엄격)'); eq(GC('TEST_OWN',true),true,'D-03 의 답 = 専用の判 → 固定の判');
eq(GC('TEST_OWN',false),false,'D-03 답이 이긴다 (이름으로 정하지 않음)'); eq(GC('',undefined),false,'業者なし = 옛 판과 같음'); eq(GC('TEST_OWN',undefined),D0.genCheck([], {importer:'TEST_OWN', iv:'NTEST-01', now:'2026-12-18'}).fixed,'답 없음 (옛 D-03) = 옛 규칙');
ok(!('D03_OWN' in D.V49664),'業者名の一覧을 이 레포에 두지 않음 (절대 규칙 6 · v07 해시 목록)');
ok(B['doc-app:gcRun'].indexOf("ownForm:(typeof cw.d03GenericForm==='function'&&typeof cw.D03EMBED.importer==='function'?!cw.d03GenericForm(cw.D03EMBED.importer()):undefined)")>=0&&B['doc-app:gcRun'].replace(/ ownForm:\(typeof cw\.d03GenericForm[^]*?:undefined\),/,'').replace(/   \/\* v0\.49\.6\.64 \(R96X2 · M-81 Q-1\): 固定の判 = D-03 の一覧の答え \*\//,'')===A['doc-app:gcRun'],'gcRun = D-03 창의 d03GenericForm 답을 넘김 (그 밖 글자 그대로)');
{ const f3=path.join(__dirname,'../../Shipping_Document/index.html'); if(fs.existsSync(f3)){ const t=fs.readFileSync(f3,'utf8'), m=t.match(/const D03_OWN_FORM=\[[^\]]*\];\s*function d03GenericForm\(c\)\{[^}]*\}/); ok(!!m,'D-03 에 D03_OWN_FORM · d03GenericForm (옆 레포)'); if(m){ const L=new Function(m[0]+';return [d03GenericForm, D03_OWN_FORM];')(); ok(L[1].length>0&&L[1].every(x=>L[0](x)===false)&&L[0]('TEST_NEW')===true,'D-03 d03GenericForm: 一覧の業者 = 専用の判 · 一覧に無い = 未登録の判'); } } else console.log('  (D-03 레포 없음 — 대조 생략)'); }

console.log('(f) 使い方 m52');
{ const M=require('./r96s').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), t=JSON.stringify(M);   /* v0.49.6.65: m53 → m52 */
  ok(M.version==='m52'&&M.tool==='v0.49.6.64','manual.json m52 · tool v0.49.6.64',[M.version,M.tool]);
  ok(!HG.test(t),'매뉴얼 한글 0'); ok(/船社の代理店（L\/C 原文）/.test(t)&&/MT701/.test(t)&&/全員に返信/.test(t)&&/保険のファイル（\{IV\}_1POL\.pdf/.test(t)&&/L\/C の文言で作る判/.test(t),'매뉴얼 6 · 8 · 8-2 · 9-2 줄');
  const m0=R.manual(M); ok(m0&&m0.version==='m51','r96x2.manual → m51 (22f0bea)'); }

console.log(fail?'❌ FAIL '+fail+' / '+(pass+fail):'✅ ALL PASS '+pass);
process.exit(fail?1:0);
})();
