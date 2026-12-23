/* v0.49.6.90 시험 (지시서 D-00 R99I · 미츠나리 M-189 · M-190 · 결정 #20 · #47 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · TEST BANK · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.90 · r99i 로 되돌리면 v0.49.6.89 (fc07fe5) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m71
   (가) HS 꺾인 칸 = B/L Draft (blk99F) 에도 · S/I 生成直後 (blChk96 표) 에 HS の字 △ — 꺾인 칸 = 행 없음 · 꺾이지 않은 「CODE … FOR」 = △ 그대로 · ✗ 수 같음
   (나) 폴더 S/I PDF ↔ COMPASS S/I (Consignee · Notify) — 다름 = △ · 같음 · 스캔 · 꼴 다름 = 행 없음 · THE 하나 = 다름 · 다른 sino 와 같음 = 행 없음 · 鎖 · ✗ 수 그대로
   (다) L/C 판독 전 ACL 결과 = 노랑 1 줄 (판정 바뀜 0)
   (라) B/L チェック ✗ 남은 날 (Draft 의 ✗ 만 · △ 안 셈 · 새 Draft 로 ✗ 0 = 없음 · 발행 B/L = OBL 문구) · 今日やること 빨강 (FD 済여도)
   OLDCODE=1 node r99i_test.js = 옛 판 (fc07fe5) 으로 (가) ~ (라) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99j').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.91 (R99J): R99J 바뀜 되돌림 (새 판은 r99j) */
const R=require('./r99i');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','fc07fe5:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

/* ── 가짜 L/C · 서류 ── */
const Q11="11. PLEASE USE HS CODE 4707 30 00 FOR OMG AND ONP AND HS CODE 4707 10 00 FOR OCC.", c47=[{no:'47A-11', quote:Q11}];
const HS1='4707'+'1000', HS3='4707'+'3000';
const dOf=(DOC,t)=>DOC.blkDoc(String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x})));
const WRAP='BILL OF LADING\n1 WASTEPAPER FOR NEWSPRINT MANUFACTURING (ONP)HS\nP7\nTSTU1234567\n42GP\nCODE 4707 30 00 FOR ONP\nWASTE PAPER FOR PACKAGING (OCC) HS CODE 4707 10 00 FOR OCC';
const NOWRAP='BILL OF LADING\nWASTE PAPER (OCC) CODE 4707 10 00 FOR OCC\nWASTEPAPER (ONP) HS CODE 4707 30 00 FOR ONP';
/* 가짜 S/I PDF 의 줄 (D-03 꼴 · 왼쪽 열 x=28 · 오른쪽 열 x=369) */
const L1=(p,x,y,t)=>({p,x,y,t});
const siPdf=(con,ntf,o)=>{ const q=o||{}, a=[L1(1,28,12,'SHIPPER'), L1(1,28,24,'TEST SELLER CO'), L1(1,388,53,'SHIPPING INSTRUCTION'), L1(1,28,78,'CONSIGNEE'), L1(1,369,79,'FORWARDING AGENT')];
  con.forEach((t,i)=>a.push(L1(1,28,87+i*8,t))); a.push(L1(1,28,128,'NOTIFY PARTY/INTERMEDIATE CONSIGNEE'), L1(1,369,128,'FAX NUMBER:'), L1(1,369,141,'00-0000-0000'));
  ntf.forEach((t,i)=>a.push(L1(1,28,137+i*10,t))); a.push(L1(1,369,170,'ALSO NOTIFY/DOMESTIC ROUTING/')); if(!q.noEnd) a.push(L1(1,28,221,'INITIAL CARRIAGE (MODE)'), L1(1,208,221,'PLACE OF RECEIPT'));
  return q.noRight?a.filter(l=>l.x<300||l.t==='SHIPPING INSTRUCTION'):a; };
const SI={crcf9_sino:1, crcf9_consignee:'TO THE ORDER OF TEST BANK', crcf9_notify_party:'TEST BUYER CO', crcf9_address:'1 TEST ROAD, TEST CITY', crcf9_tel:'TEL: 00 0000 0000', crcf9_fax:''};
const PDF_OLD=siPdf(['TO ORDER OF TEST BANK'], ['TEST BUYER CO','1 TEST ROAD, TEST CITY','TEL: 00 0000 0000']), PDF_SAME=siPdf(['TO THE ORDER OF','TEST BANK'], ['TEST BUYER CO','1 TEST ROAD,','TEST CITY','TEL: 00 0000 0000']);
const res0=()=>({items:[{id:'consignee', cls:'C1', ok:true},{id:'notify', cls:'C1', ok:false, why:'x'}], n:2, ok:1, ng:1});
/* 가짜 B/L チェック 기록 */
const rec=(at, drafts, o)=>Object.assign({schema:'blcheck/1', iv:'TST2699-01', at, files:drafts.map((d,i)=>({id:'d'+i, kind:'draft', name:'TST2699-01_BL_DRAFT'+(i?'_REV':'')+'.pdf', res:{items:d.map((s,k)=>({id:'i'+k, cls:'C1', label:'Consignee'+k, ok:s==='✓'?true:s==='?'?null:false, minor:s==='△'||undefined})), n:d.length}}))}, o||{});

function suite(DOC, T){ const ok=T.ok, eq=T.eq; const has=['blChkHs99I','siPdf99I','siFold99I','blkSiFold99I','aclOld99I','drNg99I','blx99I','blxText99I'].every(k=>typeof DOC[k]==='function');
  if(!has){ for(let i=0;i<22;i++) ok(false,'R99I 함수 없음 ('+i+')'); return T; }
  console.log('(가) HS 꺾인 칸 — Draft · S/I 生成直後');
  { const lc={conditions_47A:c47, docs_46A:[]}, r=DOC.blk99F({items:[{id:'x', cls:'C1', ok:false}], n:1, ok:0, ng:1}, dOf(DOC,WRAP), {lc, why:'-'});
    eq(r.items.filter(i=>/_hs_/.test(i.id)).length,0,'Draft 표의 欄에서 折れた 「(ONP)HS」 / 「CODE 4707 30 00」 = 행 없음 (거짓 △ 0)'); ok(r.ng===1,'Draft ✗ 수 그대로',r.ng); }
  { const lc={conditions_47A:c47, docs_46A:[]}, r=DOC.blk99F({items:[{id:'x', cls:'C1', ok:false}], n:1, ok:0, ng:1}, dOf(DOC,NOWRAP), {lc, why:'-'}), h=r.items.filter(i=>/_hs_/.test(i.id));
    ok(h.length===1&&h[0].id==='v99f_hs_'+HS1&&h[0].minor===true&&h[0].ok===false,'Draft 꺾이지 않은 「CODE 4707 10 00 FOR OCC」 = △ 그대로 (R99F id · 문구)',h); ok(r.ng===1&&r.minor===1,'✗ 수 그대로 · △ +1',{ng:r.ng,m:r.minor}); }
  { const R0={rows:[{id:'a', kind:'marked', st:'ok'},{id:'b', kind:'notify', st:'ng'}], ok:1, tri:0, ng:1}, si={crcf9_bl_text1:'WASTE PAPER (OCC) CODE 4707 10 00 FOR OCC'}, r=DOC.blChkHs99I(R0, c47, si, []);
    const h=r.rows.filter(x=>/^v99i_hs_si96_/.test(x.id)); ok(h.length===1&&h[0].id==='v99i_hs_si96_'+HS1&&h[0].st==='tri'&&h[0].why==='「HS」 の字がありません（4707 10 00 FOR OCC）','S/I 生成直後 「CODE 4707 10 00 FOR OCC」 = △ (R99H 와 같은 문구)',h);
    ok(r.ng===1&&r.ok===1&&r.tri===1&&R0.rows.length===2,'✗ · ✓ 수 그대로 · △ +1 · 원래 결과 안 바꿈',{ng:r.ng,ok:r.ok,tri:r.tri});
    eq(r.rows.slice(0,2),R0.rows,'기존 행 그대로 (뒤에 더하기만)'); }
  { const R0={rows:[], ok:0, tri:0, ng:0}; eq(DOC.blChkHs99I(R0, c47, {crcf9_bl_text1:'(OCC) HS CODE 4707 10 00 FOR OCC'}, []).rows.length,0,'S/I 生成直後 「HS CODE」 있음 = 행 없음');
    eq(DOC.blChkHs99I(R0, c47, {crcf9_bl_text1:''}, [{crcf9_productname:'WASTE PAPER (OCC)', crcf9_hs_code:'4707.10.00'}]).rows.length,0,'TOOL 이 붙이는 「HS CODE {hs_code}」 열은 안 봄 (번호 없음 = 행 없음)');
    eq(DOC.blChkHs99I(R0, [], {crcf9_bl_text1:'CODE 4707 10 00 FOR OCC'}, []).rows.length,0,'L/C 47A 없음 (읽기 실패 포함) = 행 없음'); }
  console.log('(나) 폴더 S/I PDF ↔ COMPASS S/I');
  { const P=DOC.siPdf99I(PDF_OLD); ok(P&&P.con==='TO ORDER OF TEST BANK'&&/^TEST BUYER CO\n1 TEST ROAD, TEST CITY\nTEL: 00 0000 0000$/.test(P.ntf),'S/I 頁의 Consignee · Notify 읽기 (오른쪽 열 FORWARDING AGENT · FAX NUMBER 안 섞음)',P); }
  { const it=DOC.siFold99I(PDF_OLD, [SI], SI, {file:'通関/TST2699-01_SI.pdf', at:'12/08 16:58'});
    ok(it&&it.id==='v99i_sifold'&&it.ok===false&&it.minor===true&&it.v99f===true&&it.why==='フォルダの S/I（12/08 16:58）と COMPASS の S/I で Consignee が違います — フォルダの S/I を入れ替え','「TO ORDER OF」 ↔ 「TO THE ORDER OF」 (THE 하나) = △ · 문구',it);
    ok(it&&it.src==='フォルダの S/I: 通関/TST2699-01_SI.pdf（12/08 16:58）'&&/TO ORDER OF TEST BANK/.test(it.near)&&/TO THE ORDER OF TEST BANK/.test(it.want),'출처 = 파일 · 날짜 · near = 폴더 글 · want = COMPASS',it); }
  eq(DOC.siFold99I(PDF_SAME, [SI], SI, {}),null,'같음 (줄바꿈 · 공백만 다름) = 행 없음');
  { const s2=Object.assign({}, SI, {crcf9_notify_party:'test buyer co'}); eq(DOC.siFold99I(PDF_SAME, [s2], s2, {}),null,'대소문자만 다름 = 같음'); }
  { const s2=Object.assign({}, SI, {crcf9_tel:'TEL: 00 0000 0001'}), it=DOC.siFold99I(PDF_SAME, [s2], s2, {at:'x'}); ok(it&&/で Notify が違います/.test(it.why),'Notify 번호 1 자 다름 = △ Notify',it&&it.why); }
  eq(DOC.siFold99I([], [SI], SI, {}),null,'스캔 (글자 없음) = 행 없음');
  eq(DOC.siFold99I(siPdf(['TO ORDER OF TEST BANK'],['X'],{noRight:true}), [SI], SI, {}),null,'오른쪽 열 x 를 못 읽음 = 행 없음 (꼴 다름)');
  eq(DOC.siFold99I(siPdf(['TO ORDER OF TEST BANK'],['X'],{noEnd:true}), [SI], SI, {}),null,'Notify 다음 칸 없음 = 행 없음');
  eq(DOC.siFold99I(PDF_OLD.filter(l=>l.t!=='SHIPPING INSTRUCTION'), [SI], SI, {}),null,'S/I 頁 아님 (SHIPPING INSTRUCTION 없음) = 행 없음');
  { const s2=Object.assign({}, SI, {crcf9_sino:2, crcf9_consignee:'TO ORDER OF TEST BANK'}); eq(DOC.siFold99I(PDF_OLD, [SI, s2], SI, {}),null,'폴더 글 = COMPASS 다른 sino 와 2 칸 모두 같음 = 행 없음'); }
  { const ov=siPdf(['TO THE ORDER OF'], ['TEST BANK','TEST BUYER CO','1 TEST ROAD, TEST CITY','TEL: 00 0000 0000']); eq(DOC.siFold99I(ov, [SI], SI, {}),null,'Consignee 가 NOTIFY 칸까지 넘침 (2 칸 이어 같음) = 행 없음'); }
  { const it=DOC.siFold99I(PDF_OLD, [SI], SI, {at:'x'}), r=DOC.blkSiFold99I(res0(), it); ok(r.n===3&&r.ok===1&&r.ng===1&&r.minor===1,'S/I 셈: n+1 · minor+1 · ✓ · ✗ 수 그대로',r); eq(r.items.slice(0,2),res0().items,'기존 행 그대로');
    eq(DOC.blkSiFold99I(res0(), null),res0(),'행 없음 = 결과 그대로');
    const st=DOC.chainStagesFromRec({si:{items:[{id:'consignee'}, it]}, files:[]},{}); eq(st.map(g=>[g.stage, g.items.map(x=>x.id)]),[['si',['consignee']]],'鎖 (S/I) = 새 행 안 넣음 (v99f)'); }
  console.log('(다) L/C 판독 전 ACL');
  { const o=DOC.aclOld99I({at:'2026-12-08T07:47:35Z'}, '2026-12-17T05:11:00Z'); ok(o&&o.a==='2026-12-08T07:47:35Z'&&o.l==='2026-12-17T05:11:00Z','ACL 12/08 < L/C 판독 12/17 = 노랑',o);
    eq(DOC.aclOld99I({at:'2026-12-18T00:00:00Z'}, '2026-12-17T05:11:00Z'),null,'ACL 이 판독 뒤 = 없음'); eq(DOC.aclOld99I({at:'2026-12-08T00:00:00Z'}, ''),null,'판독 시각 모름 = 없음'); eq(DOC.aclOld99I(null, '2026-12-17T05:11:00Z'),null,'ACL 없음 = 없음');
    ok(DOC.V99I.ACL_OLD==='L/C を読む前の照合です（照合 {a} · L/C 読み取り {l}）— もう一度照合'&&!HG.test(DOC.V99I.ACL_OLD),'문구 (일본어)'); }
  console.log('(라) B/L ✗ 남은 날');
  { const a=rec('2026-12-17T05:39:00Z',[['✓','✗']]), b=rec('2026-12-20T00:00:00Z',[['✓','✗','△']]), c=rec('2026-12-22T05:28:00Z',[['✓'],['✓','✗','?']]), z=rec('2026-12-10T00:00:00Z',[['✓']]);
    const m=DOC.blx99I([c,b,a,z]); ok(m&&m.ng===1&&m.first==='2026-12-17T05:39:00Z'&&m.last==='2026-12-22T05:28:00Z'&&m.file==='TST2699-01_BL_DRAFT_REV.pdf','✗ 가 이어진 첫 기록 = 12/17 · 마지막 Draft (REV) 의 ✗ 만 (△ · ? 안 셈)',m);
    eq(DOC.blxText99I(m,'2026-12-22',false),'B/L チェック ✗ 1 件が 5 日 残っています（12/17 から）— 発行依頼の前に船社へ訂正','문구 · 5 일');
    eq(DOC.blxText99I(m,'2026-12-22',true),'B/L チェック ✗ 1 件が 5 日 残っています（12/17 から）— 発行依頼の前に船社へ訂正 · 発行 B/L が来ています — OBL チェックを押してください','발행 B/L 있음 = OBL 문구 (자동 실행 0)');
    eq(DOC.blxText99I(DOC.blx99I([c]),'2026-12-22',false),'B/L チェック ✗ 1 件が残っています（今日）— 発行依頼の前に船社へ訂正','오늘 처음 = 「今日」');
    eq(DOC.blx99I([rec('2026-12-22T06:00:00Z',[['✓','✗'],['✓','△']]), c, b, a]),null,'새 Draft 로 ✗ 0 = 없음');
    eq(DOC.blx99I([rec('2026-12-22T06:00:00Z',[['✓']],{lcErr:'429'}), c]).first,'2026-12-22T05:28:00Z','L/C 읽기 실패 기록 = 건너뜀 (판정 없음)');
    eq(DOC.blx99I([z]),null,'✗ 없음 = 없음'); eq(DOC.blx99I([]),null,'기록 없음 = 없음'); }
  { const now=Date.parse('2026-12-22T01:00:00Z')+9*3600e3, x={iv:'TST2699-01', blx99I:{text:'B/L チェック ✗ 1 件が 5 日 残っています（12/17 から）— 発行依頼の前に船社へ訂正', why:'Draft x · ✗ Consignee'}, fdDone:true};
    const r=DOC.todoExtra(x, now), h=r.filter(e=>e.blx99I); ok(h.length===1&&h[0].red===true&&h[0].gkey==='draft'&&h[0].what===x.blx99I.text,'今日やること = 빨강 1 줄 (FD 済여도 · Draft 그룹)',h);
    eq(DOC.todoExtra({iv:'TST2699-01'}, now).filter(e=>e.blx99I).length,0,'없음 = 줄 없음'); }
  return T; }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; const T={ok:(c,m)=>{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}; try{ suite(D0,T); }catch(e){ f++; console.log('  옛 판 예외',e.message); } console.log('옛 판 (fc07fe5): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.90<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.90'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.90 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99i 로 되돌리면 v0.49.6.89 (fc07fe5) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:aclTabHtml','doc-app:autoRefresh','doc-app:blCheckIv0','doc-app:blChkPanel','doc-app:flowTabHtml','doc-app:loadAll','doc-app:siBl96Html','doc-app:siBl96Run','doc-app:todoExtraOf','doc-core:blk99F','doc-core:todoExtra'],'바뀐 함수 = 11 (표시 · 읽기 · 판정 행 더하기만 · autoRefresh = ↻ で B/L ✗ の記録を読み直す 1 句)');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }),[],'쓰기 함수 (WRITE_FNS · guard*) 바뀜 0');
  eq(Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).filter(k=>A[k]!==B[k]),[],'쓰기 함수 글자 그대로 (함수 단위)');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-app:aclOld99IOf','doc-app:blx99ILine','doc-app:blx99ILoad','doc-app:siFold99IRead','doc-core:aclOld99I','doc-core:blChkHs99I','doc-core:blkSiFold99I','doc-core:blx99I','doc-core:blxText99I','doc-core:drNg99I','doc-core:siFold99I','doc-core:siPdf99I'],'새 함수 12 (guard* 새로 0)');
  ok(A['doc-core:hsLab99F']===B['doc-core:hsLab99F']&&A['doc-core:hsWrap99H']===B['doc-core:hsWrap99H']&&A['doc-core:blChk96']===B['doc-core:blChk96']&&A['doc-core:blkRunSi']===B['doc-core:blkRunSi'],'R99F hsLab99F · R99H hsWrap99H · blChk96 · blkRunSi 글자 그대로');
  ok(A['doc-core:chainStagesFromRec']===B['doc-core:chainStagesFromRec']&&A['doc-app:blChkAi']===B['doc-app:blChkAi'],'鎖 (chainStagesFromRec) · AI (blChkAi) 그대로 — 새 행 = v99f');
  const nb=B['doc-app:siFold99IRead']||''; ok(/blChkPdf\(x, B\)/.test(nb)&&!/aiPost|spPut|graphMail|chainUpdate/.test(nb),'폴더 S/I = 글자층만 (AI 0 · 쓰기 0)');
  const nl=B['doc-app:blx99ILoad']+B['doc-app:aclOld99IOf']; ok(!/spPut|chainUpdate|aiPost|graphMail|dvWrite/.test(nl),'B/L ✗ · ACL 판독 시각 읽기 = 쓰기 0 · AI 0'); }
console.log('(1) 화면 연결 · 문구');
ok(/id="dtAcl99I"/.test(HTML)&&/id="dtFlow99I"/.test(HTML)&&/id="dtBlx99I"/.test(HTML),'ACL 탭 · チェックの流れ (노랑) · B/L 탭 (빨강) 줄');
ok(/await blx99ILoad\(seq\)/.test(HTML)&&/x\.blx99I=b99/.test(HTML),'loadAll · 今日やること 연결');
{ const D=core(HTML); ok(!Object.values(D.V99I).filter(v=>typeof v==='string').some(v=>HG.test(v)),'V99I 문구 한글 0'); suite(D,{ok,eq}); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99i\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99i · check.js 판 0.49.6.90'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(M); ok(M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m71 · tool v0.49.6.90',{v:M.version,t:M.tool}); ok(/フォルダの S\/I/.test(J)&&/L\/C を読む前の照合/.test(J)&&/B\/L チェック ✗ が/.test(J),'使い方 = 폴더 S/I · L/C 전 ACL · B/L ✗ 남은 날'); ok(!HG.test(J),'使い方 한글 0'); }
console.log((fail?'❌':'✅')+' r99i: PASS '+pass+' · FAIL '+fail); if(fail) process.exitCode=1;
})();
