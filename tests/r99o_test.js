/* v0.49.6.96 시험 (지시서 D-00 R99O · 형님 #126 · 미츠나리 M-166 · M-204 · M-205 · 결정 #20 · #47) — 가짜 값만 (TST2699-01 · TST2699-02 · TESTLC9001 · TEST12345678 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.96 · r99o 로 되돌리면 v0.49.6.95 (3d7727a) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 바뀐 함수 = 정한 것만 · 使い方 m73
   (가) 送る時の表示 — FD 済 + 出港済 + 送付メールなし = 「船積書類送付」 (期限 · 赤 0) · 送付済 {日付} · 메일 읽기 실패 = 「送付の確認ができません」 · FD 前 · 出港前 = 행 0 · 下書き · RE · 바이어 메일 = 送付 아님
   (나) 送付前確認 — ① 29 일 경계 · ③ 같음 / 다름 / 못 읽음 · ④ ESL 없음 / 번호 다름 / 같음 · ⑤ 최신 / 옛 FD / 못 읽음 · 下書き 막힘 0 (R99G 막힘만 그대로)
   (다) 옛 판과 같은 화면 — 메일 단추 · 다른 행 · 확인 창 (mail30Modal) · todoRow · swbRow · fdInputRow 글자 그대로 · 보내기 함수 부름 0
   OLDCODE=1 node r99o_test.js = 옛 판 (3d7727a) 으로 (가) (나) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99o');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3d7727a:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99p').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.97 (R99P): R99P 바뀜 되돌림 (새 시험 = r99p_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const lines=(t)=>String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x}));
const RRT=meas=>lines('2026/12/20 10:00 TST2699-01_RR\n방사성물질 간이측정결과\n선적항 선적일 선적량 입항항구\n선적 정보\nTEST VESSEL\nTESTPORT 2026-12-15 10.00 INCHEON\n0001W\n방사선 증가율\n검사도구 측정일자 기준 판정\nTESTMETER '+meas+' 0.3 0.5\n합격');

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.96<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.96'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.96 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99o 로 되돌리면 v0.49.6.95 (3d7727a) 와 바이트 같음');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-app:mailDraftModal','doc-app:rr99Check','doc-app:todoOf','doc-app:todoRows','doc-app:v8Next'],'바뀐 함수 = mailDraftModal (pre99O 부름 1 줄) · rr99Check (RR 의 字 · B/L 남김) · todoOf · todoRows · v8Next 만');
    eq(nw,['doc-app:pre99O','doc-app:ship99OOf','doc-core:blNo99O','doc-core:esl99O','doc-core:fdNewer99O','doc-core:fdRev99O','doc-core:rrAge99O','doc-core:rrMeas99O','doc-core:shipRow99O','doc-core:shipSent99O'],'새 함수 = R99O 것만');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-app:mail30Modal','doc-core:todoRow','doc-core:swbRow','doc-core:fdInputRow','doc-core:todoGroup','doc-core:v29Zone','doc-app:mailDraftBuild','doc-app:ship99Pick','doc-app:rr99Bl','doc-core:rr99G'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로'));
    const P=fnMap(HTML)['doc-app:pre99O']+fnMap(HTML)['doc-app:ship99OOf'];
    ok(!/graphMail|sendMail|mail30Create|spPut|graphFetch|stateWrite|mailDraftLog|\.block\s*=/.test(P),'pre99O · ship99OOf = 보내기 · 쓰기 · 막기 0 (읽기 = blChkPdf · loadBlEngine 만)');
    ok(/if\(d\.kind==='ship'\) await rr99Check\(d\);[^\n]*\n  if\(d\.kind==='ship'\) await pre99O\(d\);/.test(HTML),'mailDraftModal: R99G 확인 다음에 送付前確認 (같은 자리)'); }
  else ok(false,'git 3d7727a 를 읽지 못함');
  { const M=JSON.parse(require('./r99p').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s=J(M); ok(M.version==='m73'&&M.tool==='v0.49.6.96','使い方 m73 · tool v0.49.6.96',{v:M.version,t:M.tool});
    ok(s.indexOf('「船積書類送付」')>=0&&s.indexOf('送付済 日付')>=0&&s.indexOf('送付の確認ができません')>=0&&s.indexOf('送る前の確認')>=0,'使い方 9-3 = 送付済 · 送る前の確認 2 줄'); ok(!HG.test(s),'使い方 한글 0');
    if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3d7727a:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99o.manual = m72 (3d7727a) 그대로'); } }
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99o\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[6-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99o · check.js 판 0.49.6.96'); }
}

const DOC=core(HTML), has=typeof DOC.shipRow99O==='function'&&typeof DOC.fdNewer99O==='function';
const now=has?DOC.at('2026-12-20','10:00'):0, x0={iv:'TST2699-01', etd:'2026-12-15', mails:[], fdState:null}, X=o=>Object.assign({},x0,o), Sg={fd:has?DOC.at('2026-12-16','09:00'):1};
const row=(x,s,o)=>has?DOC.shipRow99O(x,s,Object.assign({now, mailSt:'ok'},o||{})):undefined;
console.log('(가) 送る時の表示');
{ const r=row(X({}),Sg); ok(r&&r.gkey==='ship99'&&r.st==='todo'&&r.zone==='do'&&r.what==='船積書類送付'&&r.due==null&&!r.red,'FD 済 + 出港 12/15 + 보낸 메일 없음 = 「船積書類送付」 (期限 0 · 赤 0)',r);
  ok(has&&DOC.todoGroup(r,now)==='none'&&DOC.whenLabel(Object.assign({},r,{group:'none'}),now)==='—','todoGroup = none (late · today 아님) · 期限 「—」');
  const m=t=>({t:DOC.at('2026-12-17','11:00'), subj:t, skind:'staff'});
  eq(row(X({mails:[m('[Shipping docs for TST2699-01]')]}),Sg)&&row(X({mails:[m('[Shipping docs for TST2699-01]')]}),Sg).what,'送付済 12/17','보낸 메일 (en) = 「送付済 12/17」');
  eq((row(X({mails:[m('[\uc120\uc801\uc11c\ub958\uc548\ub0b4]#TS-1_TST2699-01_20MT')]}),Sg)||{}).st,'sent','ko 제목 꼴 = 送付済');
  eq((row(X({mails:[m('船積書類送付_TST2699-01: 株式会社テスト')]}),Sg)||{}).st,'sent','ja 제목 꼴 = 送付済');
  eq((row(X({mails:[Object.assign(m('[Shipping docs for TST2699-01]'),{draft:true})]}),Sg)||{}).st,'todo','下書き (isDraft) = 送付 아님');
  eq((row(X({mails:[m('RE: [Shipping docs for TST2699-01]')]}),Sg)||{}).st,'todo','RE: (회신) = 送付 아님 (날짜를 틀리게 하지 않음)');
  eq((row(X({mails:[Object.assign(m('[Shipping docs for TST2699-01]'),{skind:'buyer'})]}),Sg)||{}).st,'todo','바이어가 보낸 메일 = 送付 아님');
  eq((row(X({mails:[m('[Deposit Request for TST2699-01]')]}),Sg)||{}).st,'todo','다른 종류 (Deposit) = 送付 아님');
  eq((row(X({fdState:{at:'2026-12-18T02:00:00Z', subject:'[Shipping docs for TST2699-01]'}}),Sg)||{}).what,'送付済 12/18','FD 메일 검색 기록 = 送付済 (日本時間)');
  const e=row(X({}),Sg,{mailSt:'error'}); ok(e&&e.st==='nochk'&&e.what==='送付の確認ができません'&&e.zone==='wait'&&e.gray,'메일 읽기 실패 = 「送付の確認ができません」 (灰 · 未送付로 내지 않음)',e);
  eq((row(X({}),Sg,{mailSt:'load'})||{}).st,'load','메일 읽는 중 = load (행 안 냄)');
  const o=row(X({etd:'2026-10-01'}),Sg); ok(o&&o.st==='old'&&o.what==='送付の確認ができません','35 일보다 앞 출항 = 확인 못 함 (今日やること 에 안 냄 · #47)',o);
  eq(row(X({portal:{fd_date:'2026-12-18'}}),Sg),null,'PORTAL FD送付日 있음 + 메일 없음 = 행 0 (U14 그대로 · 끝)'); eq((row(X({portal:{fd_date:'2026-12-18'}, mails:[m('[Shipping docs for TST2699-01]')]}),Sg)||{}).st,'sent','PORTAL FD送付日 있음 + 메일 있음 = 送付済 (灰 글자)');
  eq(row(X({}),{fd:null}),null,'FD 전 = 행 0'); eq(row(X({etd:'2026-12-25'}),Sg),null,'출항 전 = 행 0'); eq(row(X({etd:''}),Sg),null,'ETD 없음 = 행 0'); }
{ const src=(HTML.match(/\nconst mailKindOf = [^\n]*/)||[''])[0], mk=src?new Function(src+';return mailKindOf;')():null;
  ok(mk&&mk({gkey:'ship99'})==='ship','mailKindOf ship99 = 船積書類送付 下書き');
  ok(mk&&mk({gkey:'fd'})==='ship'&&!mk({gkey:'fd',fdIn:true})&&mk({gkey:'acl'})==='acl'&&!mk({gkey:'w_otsu'}),'mailKindOf 옛 행 그대로 (fd · fdIn · acl · 待ち)');
  const tr=(HTML.match(/\nfunction todoRows\(\)[^\n]*/)||[''])[0], to=(HTML.match(/\nfunction todoOf\(b\)\{\n[^\n]*/)||[''])[0];
  ok(/TODO\.s99=\{\}/.test(tr)&&/DOC\.swbRow\(x,Sg,now,TODO\.ext\)\|\|\(s99&&\(s99\.st==='todo'\|\|s99\.st==='nochk'\)\?s99:null\)\|\|DOC\.fdInputRow\(x,Sg\)/.test(to),'1 Invoice 1 행 사슬 = todoRow → SWB → 船積書類送付 (todo · nochk 만) → FD送付日を入力');
  ok(has&&DOC.TODO_RULES.TGROUPS.some(g=>g[0]==='ship99'&&g[1]==='do'),'TGROUPS ship99 (do)'); }
console.log('(나) 送付前確認');
{ const A=(r,b)=>has?DOC.rrAge99O(r,b):'x';
  eq(has&&DOC.rrMeas99O(RRT('2026-11-16')),{d:'2026-11-16'},'RR 측정일 읽기 (선적일 · 머리 인쇄 일시 안 봄)');
  eq(A({d:'2026-11-16'},{d:'2026-12-15'}),'','−29 일 = OK (선적일 포함 30 일)');
  ok(/30 日より前/.test(A({d:'2026-11-15'},{d:'2026-12-15'})),'−30 일 = 경고');
  ok(/確認できません/.test(A({why:'x'},{d:'2026-12-15'}))&&/確認できません/.test(A({d:'2026-11-20'},{why:'y'})),'못 읽음 = 確認できません (OK 아님)');
  ok(has&&/確認できません/.test(DOC.rrAge99O(DOC.rrMeas99O(lines('RADIATION REPORT ONLY ENGLISH TEXT 2026-11-20')),{d:'2026-12-15'})),'측정일 칸 없음 = 確認できません');
  const B=(t,c)=>has?DOC.blNo99O(t,c):'x', T='COMMERCIAL INVOICE TST2699-01 example.test\nB/L NO. TEST12345678\n';
  eq(B(T,'TEST12345678'),'','③ 같음 = OK'); eq(B('INVOICE TST2699-01 ...........\nB/L NO: ONEYTEST12345678','TEST12345678'),'','③ 앞 SCAC 4 글자만 다름 = 같음');
  ok(/TEST12345679.*違います/.test(B(T.replace('678','679'),'TEST12345678')),'③ 다름 = 경고');
  ok(/確認できません/.test(B('INVOICE TST2699-01 NO B L HERE ..........','TEST12345678'))&&/確認できません/.test(B(T,''))&&/確認できません/.test(B('','TEST12345678')),'③ 칸 없음 · COMPASS 없음 · 글자 없음 = 確認できません');
  const E=(t,v)=>has?DOC.esl99O(t,v):['x'], V={po:'4500001',hs:'4707.10',lc:'TESTLC9001'};
  eq(E('ESL STATEMENT PO NO 4500001 HS CODE 4707.10.00 LC NO TESTLC9001',V),[],'④ 같음 = 경고 0');
  ok(J(E('ESL STATEMENT PO NO 4500002 HS CODE 4707.10.00 LC NO TESTLC9001',V)).indexOf('PO（4500001）')>=0,'④ PO 다름 = 경고');
  ok(/確認できません/.test(J(E('',V)))&&/確認できません/.test(J(E('ESL STATEMENT .....................',{}))),'④ 못 읽음 · 값 없음 = 確認できません');
  ok(has&&typeof DOC.V99O.ESL_NONE==='string'&&/d\.miss\|\|\[\]\)\.indexOf\('ESL'\)>=0\) L\.push\(V\.PRE\+V\.ESL_NONE\)/.test(HTML),'④ ESL 없음 = 「ESL が付いていません」');
  const F=[{name:'TST2699-01_FD.pdf',lastModified:'2026-12-16T00:00:00Z'},{name:'TST2699-01_FD_REV.pdf',lastModified:'2026-12-17T00:00:00Z'},{name:'TST2699-01_FD_DATA.pdf',lastModified:'2026-12-19T00:00:00Z'},{name:'TST2699-02_FD_REV3.pdf',lastModified:'2026-12-19T00:00:00Z'}], N=(n,f)=>has?DOC.fdNewer99O(n,f,'TST2699-01'):'x';
  ok(/TST2699-01_FD_REV\.pdf/.test(N('TST2699-01_FD.pdf',F)),'⑤ 옛 FD (REV 있음) = 경고'); eq(N('TST2699-01_FD_REV.pdf',F),'','⑤ 최신 = OK (FD_DATA · 다른 IV 안 봄)');
  ok(/TST2699-01_FD_REV2/.test(N('TST2699-01_FD_REV.pdf',F.concat([{name:'TST2699-01_FD_REV2.pdf',lastModified:'2026-12-18T00:00:00Z'}]))),'⑤ REV2 > REV');
  ok(/確認できません/.test(N('TST2699-01_FD.pdf',undefined)),'⑤ 폴더 못 읽음 = 確認できません');
  ok(has&&[DOC.V99O.ROW,DOC.V99O.SENT,DOC.V99O.NOCHK,DOC.V99O.RR_OLD,DOC.V99O.BL_NE,DOC.V99O.ESL_NE,DOC.V99O.FD_OLD].every(t=>!HG.test(t)),'화면 글 한글 0'); }
/* pre99O 를 가짜 세계에서 — 막기 0 · 노랑 줄 · R99G 막힘 그대로 */
(async()=>{ try{ const src=fnMap(HTML)['doc-app:pre99O'];
  if(!src){ ok(false,'pre99O 없음'); }
  else { const TXT={'f1':'COMMERCIAL INVOICE TST2699-01 ................\nB/L NO. TEST12345679','e1':'ESL STATEMENT PO NO 4500001 HS CODE 4707.10.00 LC NO TESTLC9001'};
    const S={bk:[{cr49f_invoice_no:'TST2699-01',cr49f_bl_number:'TEST12345678',_cr49f_sale_contract_id_value:'c1'}], extraBk:[], folders:{'TST2699-01':{files:[{name:'TST2699-01_FD.pdf',lastModified:'2026-12-16T00:00:00Z'},{name:'TST2699-01_FD_REV.pdf',lastModified:'2026-12-17T00:00:00Z'}]}}, sis:{c1:[{crcf9_sino:1,crcf9_po_vo:'4500001',crcf9_hs_code:'4707.10',cr49f_lc_no:'TESTLC9001'}]}};
    const calls=[]; const f=new Function('DOC','S','loadBlEngine','blChkPdf','return ('+src+');')(DOC,S,async()=>({}),async a=>{ calls.push(a.id); if(!TXT[a.id]) throw new Error('x'); return {L:lines(TXT[a.id])}; });
    const d={kind:'ship', iv:'TST2699-01', att:[{id:'f1',name:'TST2699-01_FD.pdf'},{id:'e1',name:'TST2699-01_ESL.pdf'}], warn:['販売先のルール'], block:'', rr99O:[{iv:'TST2699-01', L:RRT('2026-11-10'), bl:{d:'2026-12-15'}}]};
    await f(d); const w=d.warn.join('\n');
    ok(/RR の測定日（2026-11-10）/.test(w)&&/FD_REV\.pdf/.test(w)&&/TEST12345679/.test(w)&&!/ESL/.test(w),'pre99O: ① ③ ⑤ 노랑 줄 · ESL 같음 = 줄 0',d.warn);
    ok(d.warn[d.warn.length-1]==='販売先のルール'&&d.warn.slice(0,-1).every(x=>/^送る前の確認: /.test(x)),'노랑 줄 = d.warn 머리 (R99G 빨강 다음 자리) · 1 줄씩');
    eq(d.block,'','下書き 막힘 0');
    const d2={kind:'ship', iv:'TST2699-01', att:[{id:'zz',name:'TST2699-01_FD_REV.pdf'}], warn:[], block:'RR NG (R99G)'}; await f(d2); eq(d2.block,'RR NG (R99G)','R99G 막힘은 그대로'); ok(/FD の B\/L 番号 — 確認できません（読めない）/.test(d2.warn.join()),'FD 못 읽음 = 確認できません',d2.warn);
    const d3={kind:'acl', iv:'TST2699-01', att:[], warn:[]}; await f(d3); eq(d3.warn,[],'船積書類送付 아님 = 그대로');
    const d4={kind:'ship', iv:'TST2699-01', att:[{id:'x',name:'TST2699-01_RR.pdf'}], warn:['w'], block:''}; const n0=calls.length; await f(d4); eq(d4.warn,['w'],'FD · ESL · RR 기록 없음 = 줄 0 (규칙 없는 판매처 옛 화면)'); eq(calls.length,n0,'읽기 0'); } }
  catch(e){ ok(false,'pre99O 실행 '+e.message); }
  /* 가짜 세계 화면 — 今日やること (v07 과 같은 세계) : FD 済 · 출항 · 送付 메일 없음 = 「船積書類送付」 + 下書き 단추 · 1 Invoice 1 줄 · 期限 「—」 */
  if(!OLDCODE){ try{ const X=require('./fake'), qa=(w,q)=>[...w.document.querySelectorAll(q)], W=X.world(); const w=await X.page(W,{html:HFILE, first:true, ls:{doc_tool_board_v28:'todo', doc_tool_who:'all'}});
    await X.until(()=>!!w.document.querySelector('.tl-zone')); await X.until(()=>w.eval('TODO.mailSt==="ok"'),15000).catch(()=>0); w.eval('renderTodo()');
    const rows=qa(w,'.tl-z-do .tl-row, .tl-z-wait .tl-row'), ivs=rows.map(r=>(r.querySelector('button.dt-link')||{}).textContent).filter(Boolean), sr=rows.filter(r=>/船積書類送付/.test((r.querySelector('.tl-what')||{}).textContent||''));
    ok(sr.length>=1&&sr.every(r=>!!r.querySelector('button[data-mail="ship"]')),'가짜 세계: 「船積書類送付」 행 + 下書きを作る (ship)',sr.length);
    ok(sr.every(r=>!/期限切れ/.test(r.textContent))&&sr.every(r=>!r.closest('.tl-g-late')),'「船積書類送付」 = 期限切れ · 赤 0');
    ok(ivs.length===new Set(ivs).size,'1 Invoice = 1 줄 (그대로)',ivs.length);
    ok((W.mailWrites||[]).every(x=>!/\/send|sendMail/.test(x.url)),'보내기 호출 0'); w.close(); }catch(e){ ok(false,'가짜 세계 '+e.message); } }
  console.log((fail?'❌':'✅')+' r99o '+pass+' PASS · '+fail+' FAIL'); if(fail) process.exitCode=1; })();
