/* v0.49.1 시험 (지시서 D-00 R24D · REQ-7 ② ⑦ · REQ-8 · 결정 #30 · #31 · #34 · #35 · 束ね ① ② ③) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v491.js [html]
   Part 0: S/I 「**」 이어짐 여러 단계 · 줄 가운데 「**」 · near = 欄 전부 · 160 자 접기 (全文) · チェックの流れ S/I 열도 같은 값
   Part ②: AI相談 続けて質問 (thread_id · prev 2 턴 · 3 번까지 · 4 번째 막힘 · 改善依頼 = 마지막 답)
   Part ⑦: 保険 保留（出港後に申請） (ETD 전 ◐ · ETD 당일 ● · 解除 · eTag 충돌 1 번 더 · 試験モード 경로 · 문지기)
   束ね ①: 「使い方」 (버튼 1 · 목차 · 검색 「保留」 → 7 장 · 탭 「？」 → 장 · 못 읽음 · 참고 링크)
   束ね ②: 「直している所 n」 (글 · 순서 · 0 건 · 못 읽음)
   束ね ③: 依頼の画像 (貼る · 落とす · 3 장 · 문지기 · 그림 실패 = JSON 0)
   함수 비교 (v0.49.0.1 251c06b ↔ 지금) · 쓰기 함수 = 허용 목록만 · r24d 로 되돌리면 v0.49.0.1 과 바이트 같음 · K1 ~ K6
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24e').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.2 (R24E): R24E 바뀜 되돌린 꼴 */
{ const _pg=require('./fake').page; require('./fake').page=(W,o)=>_pg(W,Object.assign({html:require('./r24e').tmp()},o||{})); }   /* v0.49.2 (R24E): 화면 시험도 되돌린 꼴 */
const X=require('./fake'), R=require('./r24d');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','251c06b:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.1<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.1'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.1 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.0.1 + R24D 허용 바뀜뿐 (되돌리면 바이트 같음)');

const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
{ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  const ALLOW=['askMake','askSend','askShow','blChkTbl','blkRunSi','blkSiDoc','chainApply','chainCell','flowTabHtml','guardAsk','guardUrg','improvePut','insRender','ivRow','loadAll','renderMe','saveDropZone','tabsHtml','urgMake','urgOpen','urgSend','urgentPut'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0),'바뀐 함수 = 허용 목록 안',changed.filter(k=>ALLOW.indexOf(k)<0));
  eq(added,['askPrev','fixBtnMount','fixCount','fixHtml','fixLoad','fixOpen','fixRows','guardInsHold','insHoldBind','insHoldCell','insHoldHtml','insHoldLoad','insHoldPath','insHoldPut','insHoldRec','insHoldSave','manBind','manBody','manClose','manLoad','manMd','manOpen','manRefHtml','manRefSplit','manRender','manSearch','manTabQ','nearHtml','siContMarks','urgImgAdd','urgImgAddFiles','urgImgBind','urgImgShow'],'새 함수 목록');
  eq(gone,[],'없어진 함수 0');
  const WALLOW=['guardAsk','guardUrg','urgentPut','improvePut'];   /* 지시서 「쓰기 함수 변경 허용」: askPut (이어서 질문 = 문지기 guardAsk) · urgentPut · improvePut · guardUrg (그림) · 새 insHoldPut (+ 문지기 guardInsHold) */
  const WR=Object.keys(A).filter(k=>/^(siWrite|dvWrite|spPut|guard|chainUpdate|stateWrite|ptSave|ptSaveTs|saveDo|saveLog|autoSave|autoRecord|draft|mailDraft|createDraft|aclAutoDraft|ptAuto|askPut|urgentPut|improvePut|blChkSave|manDoneWrite|siConsignee39|siExecute|reqNoteSave|lcSaveDo|lcReadNow|oblRun|blChkRun|fdRun|fdInsAi|certAdd|dropSave|graphMail|mail30Create)/.test(k));
  ok(WR.length>=20&&WR.filter(k=>WALLOW.indexOf(k)<0).every(k=>A[k]===B[k]),'쓰기 함수 (허용 밖) 문자 그대로 ('+WR.length+' 개 · 허용 '+WALLOW.join(' · ')+')',WR.filter(k=>WALLOW.indexOf(k)<0&&A[k]!==B[k]));
  ok(A.askPut===B.askPut,'askPut 자체는 그대로 (이어서 질문 = 문지기 guardAsk 만)');
  ok(/^async function insHoldPut\(p, body, ifMatch\)\{ const kind=DOC\.guardInsHold\(p, body\);/m.test(HTML),'insHoldPut 첫 줄 = 문지기 guardInsHold');
  ok(/^async function urgentPut\(p, body, type\)\{ const kind=DOC\.guardUrg\(p, body, 'urgent'\);/m.test(HTML)&&/^async function improvePut\(p, body, type\)\{ const kind=DOC\.guardUrg\(p, body, 'improve'\);/m.test(HTML),'urgentPut · improvePut 첫 줄 = 문지기 guardUrg');
  ok(['siWrite','dvWrite','spPut','guardOut','chainUpdate','saveDo','theDiff','lcConsignee46','siConsignee39','lcOrderWant','insPlan','insPort'].every(k=>A[k]===B[k]),'판정 부품 · 쓰기 핵심 (siWrite · dvWrite · spPut · guardOut · chainUpdate · saveDo · theDiff · lcOrderWant · insPlan …) 그대로'); }

/* ── Part 0 ── */
console.log('Part 0 — S/I 「**」 이어짐 · near 전체');
{ const SI=(con, t1)=>({crcf9_consignee:con, crcf9_bl_text1:t1||'', crcf9_notify_party:'SAMPLE BUYER CO., LTD.'});
  // (1) 두 단계 — 끝 「**」 → 이어짐의 끝이 다시 「***」 → 「***」 로 시작하는 줄 (옛 = 한 단계만)
  const s1=SI('PT SAMPLE TEST KUMBONG\nWISMA SAMPLE 11TH FL JL. TEST KAV.62, JAKARTA SELATAN **', 'MARKS: N/M\n**INDONESIA 12780, TEL: 62-21-000-0000, FAX: 62-21-000-0001 ***\n***TAX ID NUMBER 0010 0000 0000 2000\n#END');
  const c1=DOC.blkSiDoc(s1).con, o1=DOC0.blkSiDoc(s1).con;
  ok(/INDONESIA 12780/.test(c1)&&/TAX ID NUMBER 0010 0000 0000 2000/.test(c1)&&!/MARKS: N\/M/.test(c1),'(1) 「**」 두 단계 = TAX ID 까지 붙음 (이어짐이 아닌 줄은 안 붙음)',c1);
  ok(/INDONESIA 12780/.test(o1)&&!/TAX ID NUMBER/.test(o1),'(1) 옛 판 = 한 단계만 (TAX ID 못 붙임 · 거짓 ✗ 원인)',o1);
  // (2) 줄 가운데 「**」 (「… SELATAN **INDONESIA」 · 「FAX …, ** **TAX ID」 꼴)
  const s2=SI('PT SAMPLE TEST CO, JAKARTA SELATAN **INDONESIA 12780', 'REMARK\n** TEL: 62-21-000-0000, FAX: 62-21-000-0001, ** **TAX ID NUMBER 0010 0000 0000 2000');
  const c2=DOC.blkSiDoc(s2).con; ok(/TEL: 62-21-000-0000/.test(c2)&&/TAX ID NUMBER 0010/.test(c2),'(2) 줄 가운데 「**」 = 이어짐 따라감 · 「** **」 머리 뗌',c2);
  ok(!/TAX ID/.test(DOC0.blkSiDoc(s2).con),'(2) 옛 판 = 줄 가운데 「**」 못 따라감');
  // (3) 한 단계 (기존) = 같음
  const s3=SI('SAMPLE BUYER CO **', '**1 TEST STREET, TEST CITY\nNEXT LINE');
  eq(DOC.blkSiDoc(s3).con, DOC0.blkSiDoc(s3).con, '(3) 한 단계 (기존 꼴) = 옛 판과 같음');
  // (4) 이어짐 없음 = 그대로
  eq(DOC.blkSiDoc(SI('SAMPLE BUYER CO\n1 TEST STREET','**OTHER LINE')).con,'SAMPLE BUYER CO\n1 TEST STREET','(4) 「**」 없음 = 欄 그대로');
  eq(DOC.siContMarks('A B ** C\nD **\nE ***'),['**','***'],'siContMarks = 끝 · 가운데 · 수 다른 표시');
  // (5) near = S/I 欄 전부 (이어짐 포함 · 160 자 넘어도) · 판정 (진짜 없으면 ✗ 그대로)
  const it={id:'consignee', cls:'C1', label:'Consignee', pos:'con', want:'PT SAMPLE TEST KUMBONG WISMA SAMPLE 11TH FL JL. TEST KAV.62, JAKARTA SELATAN INDONESIA 12780, TEL: 62-21-000-0000, FAX: 62-21-000-0001, TAX ID NUMBER 0010 0000 0000 2000', src:'L/C 46A'};
  const r1=DOC.blkRunSi([it], s1).items[0], r0=DOC0.blkRunSi([it], s1).items[0];
  ok(r1.ok===true,'(5) 두 단계 이어짐 = S/I Consignee ✓ (옛 = ✗)',r1); ok(r0.ok===false,'(5) 옛 판 = ✗ (TAX ID 없음 — 거짓)',{ok:r0.ok, why:r0.why});
  const s5=SI('PT SAMPLE TEST KUMBONG\nWISMA SAMPLE 11TH FL JL. TEST KAV.62, JAKARTA SELATAN **', '**INDONESIA 12780, TEL: 62-21-000-0000, FAX: 62-21-000-0001, EMAIL: SAMPLE@EXAMPLE.TEST, ATTN: MR. SAMPLE TEST PERSON (IMPORT DEPT)');
  const r5=DOC.blkRunSi([it], s5).items[0];
  ok(r5.ok===false&&/TAX ID/.test(r5.why),'(5) S/I 에 정말 TAX ID 없음 = ✗ 그대로 (진짜 ✗)',r5);
  ok(r5.near.length>160&&/^PT SAMPLE TEST KUMBONG/.test(r5.near)&&/\(IMPORT DEPT\)$/.test(r5.near),'(5) near = S/I 欄 전부 (머리 「PT …」 ~ 끝 · '+r5.near.length+' 자 · 옛 = 160 자 조각)',r5.near);
  const r50=DOC0.blkRunSi([it], s5).items[0]; ok(r50.near.length<=160&&!/\(IMPORT DEPT\)$/.test(r50.near),'(5) 옛 판 near = 160 자에서 잘림',r50.near);
  // (6) チェックの流れ (鎖) S/I 열 = 같은 near · 다른 段階 = 200 자 그대로
  const ch=DOC.chainNew?DOC.chainNew('TEST01'):{stages:[], rows:{}, order:[]};
  DOC.chainApply(ch,'si',[Object.assign({},r5,{key:'c1:consignee'})],{label:'S/I'}); DOC.chainApply(ch,'draft@1',[Object.assign({},r5,{key:'c1:consignee'})],{label:'Draft'});
  const row=ch.rows['c1:consignee']; ok(row&&row.cells.si.near===r5.near&&row.cells['draft@1'].near.length===200,'(6) 鎖 S/I 열 near = 欄 전부 · 다른 段階 = 200 자 (그대로)',row&&{si:row.cells.si.near.length, d:row.cells['draft@1'].near.length}); }

/* ── Part ② ── */
console.log('Part ② — AI相談 続けて質問');
{ const a1=DOC.askMake({code:'TEST', scope:'global', text:'Q1', ms:Date.UTC(2026,11,8,1), rnd:'aaaa'});
  ok(!('thread_id' in a1)&&!('prev' in a1),'첫 질문 = thread_id · prev 없음 (지금과 같은 꼴)');
  const long='A'.repeat(2000), a3=DOC.askMake({code:'TEST', scope:'global', text:'Q3', ms:Date.UTC(2026,11,8,2), rnd:'cccc', thread_id:a1.ask_id, prev:[{q:'Q1',a:long},{q:'Q2',a:'A2'}]});
  ok(a3.thread_id===a1.ask_id&&a3.turn===3&&a3.prev.length===2&&a3.prev[0].a.length===1500&&a3.prev[1].q==='Q2','(a) 이어서 질문 파일 = thread_id · turn 3 · prev 2 턴 (답 1,500 자)',a3);
  ok(DOC.guardAsk(DOC.askPath('2026-12-08',a3.ask_id), JSON.stringify(a3))==='ask','(a) 문지기 guardAsk 통과');
  const bad=Object.assign({},a3,{prev:[{q:'1',a:''},{q:'2',a:''},{q:'3',a:''}], turn:4});
  let e1=''; try{ DOC.guardAsk(DOC.askPath('2026-12-08',bad.ask_id), JSON.stringify(bad)); }catch(e){ e1=e.message; } ok(/続けて/.test(e1),'(b) 4 번째 (prev 3) = 문지기가 막음',e1);
  let e2=''; try{ DOC.guardAsk(DOC.askPath('2026-12-08',a3.ask_id), JSON.stringify(Object.assign({},a3,{turn:2}))); }catch(e){ e2=e.message; } ok(!!e2,'turn ≠ prev+1 = 막음');
  const W=X.world(); const w=await X.page(W,{ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s);
  ev('DOC.V48.POLL_MS=30');
  const askW=()=>W.writes.filter(x=>/_actions\/ask\//.test(decodeURIComponent(x.url))), body=async x=>JSON.parse(typeof x.body==='string'?x.body:await x.body.text()), puts=async()=>Promise.all(askW().map(body));
  const reply=async(id,ans)=>{ W.content['古紙/-. AI 活用/D-00/_actions/ask_reply/'+id+'.json']=JSON.stringify({ask_id:id, answer:ans, buttons:[], evidence:[]}); await X.until(()=>d.getElementById('dtAskA')&&d.getElementById('dtAskA').textContent.indexOf(ans)>=0, 8000); };
  ev("askOpen({scope:'global', card:{}})"); d.getElementById('dtAskQ').value='最初の質問'; d.getElementById('dtAskSend').click();
  await X.until(()=>askW().length===1, 5000); const p1=(await puts())[0]; await reply(p1.ask_id,'答え1 参考: マニュアル 7');
  ok(!!d.getElementById('dtAskF')&&/あと 2 回/.test(d.getElementById('dtAskF').placeholder),'답 뒤 「続けて質問」 입력칸 1 개 (あと 2 回)');
  d.getElementById('dtAskF').value='続けて 1'; d.getElementById('dtAskFSend').click(); await X.until(()=>askW().length===2, 5000); const p2=(await puts())[1];
  ok(p2.thread_id===p1.ask_id&&p2.turn===2&&p2.prev.length===1&&p2.prev[0].q==='最初の質問'&&/答え1/.test(p2.prev[0].a)&&p2.scope===p1.scope,'2 번째 = thread_id = 첫 질문 · prev 1 · 같은 scope',p2);
  await reply(p2.ask_id,'答え2');
  ok(d.querySelectorAll('#dtAskA details.v491-old').length===1&&/答え2/.test(d.getElementById('dtAskA').textContent),'앞 답 = 접힘 1 · 마지막 답 보임');
  d.getElementById('dtAskF').value='続けて 2'; d.getElementById('dtAskFSend').click(); await X.until(()=>askW().length===3, 5000); const p3=(await puts())[2];
  ok(p3.turn===3&&p3.prev.length===2&&p3.prev[1].q==='続けて 1'&&p3.prev[1].a==='答え2','3 번째 = prev 2 턴',p3);
  await reply(p3.ask_id,'答え3');
  ok(!d.getElementById('dtAskF')&&!!d.getElementById('dtAskNew')&&/3 回まで/.test(d.getElementById('dtAskA').textContent),'(b) 3 번 뒤 = 입력칸 없음 · 「新しく質問」 안내');
  ev("askSend(ASKS.seq, true)"); await X.sleep(100); ok(askW().length===3,'(b) 4 번째 보내기 = 쓰기 0');
  d.getElementById('dtAskImprove').click(); d.getElementById('dtUrgReason').value='分かりにくい'; d.getElementById('dtUrgGo').click();
  await X.until(()=>W.writes.some(x=>/_actions\/improve\/\d{8}_\d{3}\.json/.test(decodeURIComponent(x.url))), 5000);
  const im=await body(W.writes.find(x=>/_actions\/improve\//.test(decodeURIComponent(x.url))));
  ok(im.answer==='答え3'&&im.question==='続けて 2'&&im.ask_id===p3.ask_id,'改善依頼 = 마지막 답 · 마지막 질문',im);
  ok(/data-man="7"/.test(d.querySelector('#dtAskA details .dt-card').innerHTML)||/data-man="7"/.test(d.getElementById('dtAskA').innerHTML),'답의 「参考: マニュアル 7」 = 使い方 링크');
  d.getElementById('dtAskNew').click(); await X.sleep(30); ok(!d.getElementById('dtAskF')&&!!d.getElementById('dtAskQ')&&!d.getElementById('dtAskQ').disabled,'「新しく質問」 = 새 창 (새 줄기)');
  w.close(); }

/* ── Part ⑦ ── */
console.log('Part ⑦ — 保険 保留（出港後に申請）');
{ const todo={s:'not', why:'未（B/L 受領後に申込）'}, h={on:true, by:'STAFF_A', at:'2026-12-08T10:00:00+09:00', etd:'2026-12-11'};
  const c1=DOC.insHoldCell(todo, h, {today:'2026-12-08', etd:'2026-12-11'});
  ok(c1.s==='wait'&&c1.why==='保留 — 出港後に申請（ETD 12/11）'&&DOC.mark(c1).g==='◐','(a) 保留 · ETD 전 = ◐ · 「保留 — 出港後に申請（ETD 12/11）」 (今やる 아님)',[c1, DOC.mark(c1)]);
  const c1b=DOC.insHoldCell({s:'todo', why:'B/L 受領 · COMPASS 保険料未入力'}, h, {today:'2026-12-08', etd:'2026-12-11'}); ok(c1b.s==='wait','(a) B/L 받은 ● 도 ETD 전이면 ◐ (今やる 에서 빠짐)');
  const c2=DOC.insHoldCell(todo, h, {today:'2026-12-11', etd:'2026-12-11'});
  ok(c2.s==='todo'&&c2.why==='保険 申請（保留 → 出港済）'&&DOC.mark(c2).g==='●','(b) ETD 당일 = ● 「保険 申請（保留 → 出港済）」',c2);
  eq(DOC.insHoldCell(todo, Object.assign({},h,{on:false}), {today:'2026-12-08', etd:'2026-12-11'}), todo, '(c) 解除 (on:false) = 지금 그대로');
  const done={s:'done', why:'COMPASS 保険料入力済'}; eq(DOC.insHoldCell(done, h, {today:'2026-12-08', etd:'2026-12-11'}), done, '申請 끝 (done) = 保留 무시');
  eq(DOC.insHoldCell({s:'na', why:'CIF 以外'}, h, {today:'2026-12-08', etd:'2026-12-11'}).s, 'na', '対象外 = 그대로');
  const r=DOC.insHoldRec({prev:{on:true, by:'A', at:'x', etd:'2026-12-11', hist:[]}, iv:'test01', on:false, by:'B', etd:'2026-12-11', ms:Date.UTC(2026,11,8)});
  ok(r.iv==='TEST01'&&r.on===false&&r.hist.length===1&&r.hist[0].on===true,'(c) 解除 = on:false · 앞 기록 hist 에 남김 (지우기 0)',r);
  const P=DOC.insHoldPath('TEST01'), PT=DOC.insHoldPath('TEST01', true);
  ok(P==='古紙/-. AI 活用/D-00/doc_tool/ins_hold/TEST01.json'&&PT==='古紙/-. AI 活用/D-00/doc_tool/save_test/ins_hold/TEST01.json','(e) 경로 = doc_tool/ins_hold/{IV}.json · 試験モード = save_test/ins_hold/');
  ok(DOC.guardInsHold(P, JSON.stringify(r))==='ins_hold'&&DOC.guardInsHold(PT, JSON.stringify(r))==='ins_hold','(f) 문지기 통과 (본번 · 試験)');
  const thr=(p,b)=>{ try{ DOC.guardInsHold(p,b); return ''; }catch(e){ return e.message; } };
  ok(['古紙/-. AI 活用/D-00/doc_tool/ins_hold/../state/x.json','古紙/-. AI 活用/D-00/doc_tool/ins_hold/TEST01.txt','古紙/-. AI 活用/D-00/doc_tool/other/TEST01.json','古紙/-. AI 活用/D-00/_actions/ins_hold/TEST01.json','古紙/PORTAL/TEST01.json'].every(p=>!!thr(p, JSON.stringify(r))),'(f) 다른 경로 · 이름 = 막음');
  ok(!!thr(DOC.insHoldPath('TEST02'), JSON.stringify(r))&&!!thr(P, JSON.stringify(Object.assign({},r,{on:'yes'})))&&!!thr(P,'x'),'(f) 이름 ≠ 내용 IV · on 형 · JSON 아님 = 막음');
  // 화면 (jsdom) — eTag 충돌 = 다시 읽고 1 번 더 · 試験モード · 표의 保 칸
  const W=X.world(); W.staff.find(s=>s.email==='tester@example.test').portal_admin=true;
  const w=await X.page(W,{ls:{doc_tool_who:'all'}}); const ev=s=>w.eval(s);
  const IVS=JSON.parse(ev("JSON.stringify(S.bk.map(b=>DOC.up(b.cr49f_invoice_no)).sort())")), IVA=IVS[0], IVB=IVS[IVS.length-1];   /* 가짜 세계의 Invoice (fake.js) */
  const path0=ev("DOC.insHoldPath('"+IVA+"', false)"); W.content[path0]=JSON.stringify(DOC.insHoldRec({iv:IVA, on:false, by:'X', etd:'2026-12-11'})); W.etag=W.etag||{}; W.etag[path0]='"e1"';
  let n412=0; W.beforePut=async p=>{ if(p===path0&&!n412){ n412=1; W.etag[p]='"e7"'; } };
  const rec=await ev("insHoldSave('"+IVA+"', true)");
  const ws=W.writes.filter(x=>decodeURIComponent(x.url).indexOf('ins_hold/')>=0);
  ok(W.puts412===1&&ws.length===2&&rec.on===true&&JSON.parse(W.content[path0]).on===true&&JSON.parse(W.content[path0]).hist.length===1,'(d) eTag 충돌 (412) = 다시 읽고 1 번 더 → 保存 · hist 1',{p412:W.puts412, n:ws.length});
  ok(ws.every(x=>x.method==='PUT'),'쓰기 = PUT 만 (지우기 0)');
  const cell=ev("JSON.stringify(ivRow(S.bk.find(b=>DOC.up(b.cr49f_invoice_no)==='"+IVA+"')).cells.ins)"), ce=JSON.parse(cell), etd=ev("DOC.etdOf(S.bk.find(b=>DOC.up(b.cr49f_invoice_no)==='"+IVA+"'))");
  ok(ce.s==='done'||(ev('S.today')<etd?ce.s==='wait'&&ce.hold:ce.s==='todo'&&ce.hold),'표 保 칸 = 保留 반영 (ETD '+etd+' · today '+ev('S.today')+')',ce);
  ev("lsSet(LS.saveTest,'1')"); W.writes.length=0; await ev("insHoldSave('"+IVB+"', true)");
  ok(W.writes.length===1&&decodeURIComponent(W.writes[0].url).indexOf('doc_tool/save_test/ins_hold/'+IVB+'.json')>=0&&/conflictBehavior=fail/.test(decodeURIComponent(W.writes[0].url)),'(e) 試験モード = save_test/ins_hold/ · 처음 = 새 파일만',W.writes.map(x=>decodeURIComponent(x.url)));
  // 保険 탭 버튼
  ev("lsSet(LS.saveTest,'0')"); ev("S.insHold={}");
  const box=w.document.createElement('div'); box.id='dtInsBox'; w.document.body.appendChild(box); box.innerHTML=ev("insHoldHtml('"+IVA+"')");
  ok(/保留（出港後に申請）/.test(box.textContent)&&!!box.querySelector('[data-inshold="1"]'),'保険 탭 위 버튼 「保留（出港後に申請）」');
  ev("S.insHold['"+IVA+"']={on:true, by:'STAFF_A', at:'2026-12-08T10:00:00+09:00'}"); box.innerHTML=ev("insHoldHtml('"+IVA+"')");
  ok(/保留中/.test(box.textContent)&&!!box.querySelector('[data-inshold="0"]')&&/保留を解除/.test(box.textContent),'保留 중 = 「保留中 …」 + 「保留を解除」');
  w.close(); }

/* ── 束ね ① 使い方 ── */
console.log('束ね ① — 使い方');
const MANJ=require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')), MD=JSON.parse(MANJ);
{ ok(MD.sections.length>=13&&MD.sections[0].id==='0'&&MD.sections.some(s=>s.id==='12-1')&&/AI相談/.test(MD.lead)&&/D-00　書類|MITSUNARI_LEENAI · D-00/.test(MD.lead),'manual.json = 0 장 · 12-1 절 · lead');
  ok(!HG.test(MANJ)&&!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(MANJ)&&!/\bN\d{2,3}\b|決定\s*#/.test(MANJ),'manual.json = 한글 · 메일 · 결정 번호 0');
  ok(fs.existsSync(path.join(__dirname,'../manual/img/overview.png'))&&MD.sections[0].md.indexOf('img/overview.png')>=0,'0 장 그림 (가짜 화면) 있음');
  eq(DOC.manSearch(MD,'保留'),['7'],'검색 「保留」 → 7 장');
  ok(DOC.manSearch(MD,'').length===MD.sections.length,'검색 빈칸 = 전부');
  eq(DOC.manSearch(MD,'ありえない語ZZZ'),[],'없는 말 = 0');
  eq(DOC.manRefSplit('答え\n参考: マニュアル 4、99',['4','7']).filter(p=>p.id).map(p=>p.id),['4'],'「参考: マニュアル 4、99」 = 있는 장만 링크');
  const W=X.world(); const w=await X.page(W,{ls:{doc_tool_who:'all'}, init:w0=>{ const f0=w0.fetch; w0.fetch=async(u,o)=>{ if(/manual\/manual\.json/.test(String(u))){ W.manReads=(W.manReads||0)+1; if(W.manNg) return {ok:false,status:404,json:async()=>({})}; return {ok:true,status:200,json:async()=>JSON.parse(MANJ)}; } return f0(u,o); }; }});
  const d=w.document, ev=s=>w.eval(s);
  const IVA=JSON.parse(ev("JSON.stringify(S.bk.map(b=>DOC.up(b.cr49f_invoice_no)).sort())"))[0];
  const labs=w.__btns.map(b=>b.label); ok(labs.filter(l=>l==='使い方').length===1&&labs.indexOf('使い方')===labs.indexOf('AI相談')-1,'머리 줄 「使い方」 1 개 · 「AI相談」 왼쪽',labs);
  await ev("manOpen('')"); await X.until(()=>d.querySelectorAll('#dtMan [data-mansec]').length>0, 5000);
  ok(d.querySelectorAll('#dtMan [data-mansec]').length===MD.sections.length&&/AI相談/.test(d.querySelector('#dtMan .v491-lead').textContent),'목차 = 장 · 절 전부 · 맨 위 lead');
  ok(!!d.querySelector('#dtMan img[src="manual/img/overview.png"]'),'0 장 그림 보임');
  const q=d.getElementById('dtManQ'); q.value='保留'; q.dispatchEvent(new w.Event('input'));
  ok(d.querySelectorAll('#dtMan [data-mansec]').length===1&&/7\. 保険/.test(d.querySelector('#dtMan .v491-body').textContent),'검색 「保留」 → 7 장만 · 본문 7 장');
  d.querySelector('#dtMan [data-manclose]').click(); ok(!d.getElementById('dtMan'),'닫기');
  // タブ 「？」 → 그 장
  ev("openIv('"+IVA+"','acl')"); await X.until(()=>d.querySelector('#dtIvTabs .v491-tq'), 8000);
  const qs=[...d.querySelectorAll('#dtIvTabs .v491-tq')].map(x=>x.closest('button').dataset.tab+'='+x.dataset.man);
  ok(['acl=5','bl=6','ins=7','fd=8'].every(k=>qs.indexOf(k)>=0),'탭 「？」 = ACL 5 · B/L 6 · 保険 7 · FD 8 …',qs);
  const cur=ev('S.curTab'); d.querySelector('#dtIvTabs button[data-tab="ins"] .v491-tq').click(); await X.until(()=>d.querySelector('#dtMan .v491-body')&&/7\. 保険/.test(d.querySelector('#dtMan .v491-body').textContent), 5000);
  ok(ev('S.curTab')===cur,'「？」 = 그 장 (7 保険) · 탭은 안 바뀜');
  ev('manClose()');
  // 참고 링크 (AI相談 답)
  ok(/data-man="12"/.test(ev("manRefHtml('答え\\n参考: マニュアル 12、99')"))&&!/data-man="99"/.test(ev("manRefHtml('答え\\n参考: マニュアル 12、99')")),'답의 「参考: マニュアル 12」 = 링크 (없는 장 99 = 글자)');
  // 못 읽음
  ev('MAN.data=null'); W.manNg=true; await ev("manOpen('3')"); await X.sleep(30);
  ok(/使い方を読めません — 更新してください/.test(d.getElementById('dtMan').textContent)&&!d.querySelector('#dtMan [data-mansec]'),'못 읽음 = 「使い方を読めません — 更新してください」 (빈 창 0)');
  ev('manClose()'); w.close(); }

/* ── 束ね ② 直している所 ── */
console.log('束ね ② — 直している所');
{ const FP='古紙/-. AI 活用/D-00/_actions/status/requests_status.json';
  const J={schema:'d00_requests_status/1', updated_at:'2026-12-08T16:40:00+09:00', items:[
    {no:3, title:'表示が分かりにくい（試験）', by:'山田 太郎', via:'Teams', at:'2026-12-08T09:00:00+09:00', state:'受付', plan:'', done_at:''},
    {no:2, title:'反映済の試験の依頼', by:'佐藤 花子', via:'AI相談', at:'2026-12-07T09:00:00+09:00', state:'反映済', plan:'v0.49.0 で反映', done_at:'2026-12-07T20:00:00+09:00'},
    {no:4, title:'対応中の試験の依頼 '+'とても長い内容 '.repeat(10), by:'山田 太郎', via:'改善依頼', at:'2026-12-08T10:00:00+09:00', state:'対応中', plan:'次の版（v0.49.2）', done_at:''}]};
  eq(DOC.fixRows(J).map(x=>x.no),[4,3,2],'순서 = 対応中 → 受付 → 反映済'); eq(DOC.fixCount(J),2,'수 = 受付 + 対応中');
  const W=X.world(); W.content[FP]=JSON.stringify(J); const w=await X.page(W,{ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s);
  await X.until(()=>d.getElementById('dtFixBtn')&&/2/.test(d.getElementById('dtFixBtn').textContent), 5000);
  ok(d.getElementById('dtFixBtn').textContent==='直している所 2'&&!w.__btns.some(b=>/直している所/.test(b.label)),'버튼 글 「直している所 2」 · 머리 버튼 늘리지 않음 (판 표시 옆)');
  await ev('fixOpen()'); const rows=[...d.querySelectorAll('#dtModalBox .v491-fixt tbody tr')].map(r=>r.children[0].textContent);
  eq(rows,['4','3','2'],'창 표 순서 = 対応中 → 受付 → 反映済');
  ok(/更新 12\/08 16:40/.test(d.getElementById('dtModalBox').textContent)&&/新しい依頼は Teams 「(?:D-00　書類|MITSUNARI_LEENAI · D-00)」 へ/.test(d.getElementById('dtModalBox').textContent),'위 「更新 …」 · 아래 「新しい依頼は Teams …」');
  ok([...d.querySelectorAll('#dtModalBox .v491-fixt td')].every(td=>td.getAttribute('title')!=null&&/nowrap/.test(td.getAttribute('style'))),'각 줄 한 줄 (접음 · 마우스 = 전체)');
  ev('closeModal()');
  W.content[FP]=JSON.stringify({updated_at:'2026-12-08T17:00:00+09:00', items:[]}); await ev('fixLoad()');
  ok(d.getElementById('dtFixBtn').textContent==='直している所'&&d.getElementById('dtFixBtn').style.opacity==='0.55','0 건 = 「直している所」 회색');
  await ev('fixOpen()'); ok(/今 直している依頼はありません/.test(d.getElementById('dtModalBox').textContent),'0 건 창 = 안내 1 줄'); ev('closeModal()');
  W.content[FP]='{broken'; await ev('fixOpen()'); ok(/読めません — 少し待ってから/.test(d.getElementById('dtModalBox').textContent),'못 읽음 = 「読めません — 少し待ってから」'); ev('closeModal()');
  ok(W.writes.filter(x=>/status\/requests_status/.test(decodeURIComponent(x.url))).length===0,'TOOL 은 status 파일에 쓰기 0 (읽기만)');
  w.close(); }

/* ── 束ね ③ 依頼の画像 ── */
console.log('束ね ③ — 依頼の画像');
{ const f=(t,n)=>({type:t, name:n||'x', size:10});
  const a=DOC.urgImgAdd([], [f('image/png'),f('image/jpeg'),f('application/pdf')]); ok(a.list.length===2&&/PNG か JPEG/.test(a.err),'PNG · JPEG 만 (PDF 막힘)');
  const b=DOC.urgImgAdd(a.list, [f('image/png'),f('image/png')]); ok(b.list.length===3&&/3 枚まで/.test(b.err),'(a) 3 장 넘음 = 막힘');
  const IP=DOC.urgImgPath('urgent','20261208',5,2); ok(IP==='古紙/-. AI 活用/D-00/_actions/urgent/20261208_005_img2.png','그림 경로 = {yyyymmdd}_{nnn}_img{n}.png');
  ok(DOC.guardUrg(IP, {size:1000}, 'urgent')==='urgent','(b) 문지기: _img2.png + 그림 몸 = 통과');
  const th=(p,bd,k)=>{ try{ DOC.guardUrg(p,bd,k); return ''; }catch(e){ return e.message; } };
  ok(['古紙/-. AI 活用/D-00/_actions/urgent/20261208_005_img4.png','古紙/-. AI 活用/D-00/_actions/urgent/20261208_005_img1.jpg','古紙/-. AI 活用/D-00/_actions/urgent/20261208_005.png','古紙/-. AI 活用/D-00/_actions/ask/20261208_005_img1.png'].every(p=>!!th(p,{size:10},'urgent')),'(b) 다른 이름 (img4 · jpg · 번호 없음 · 다른 폴더) = 막힘');
  ok(!!th(IP,'text','urgent')&&!!th(IP,{size:0},'urgent')&&!!th(IP,{size:9*1024*1024},'urgent')&&!!th(IP,{size:10},'improve'),'(b) 글 몸 · 0 · 8 MB 넘음 · 종류 다름 = 막힘');
  const o=DOC.urgMake({kind:'urgent', no:5, ms:Date.UTC(2026,11,8,1), reason:'急ぎ', images:['20261208_005_img1.png']});
  ok(DOC.guardUrg(DOC.urgPath('urgent','20261208',5), JSON.stringify(o), 'urgent')==='urgent'&&o.images.length===1,'JSON images = 같은 번호 이름 = 통과');
  ok(!!th(DOC.urgPath('urgent','20261208',5), JSON.stringify(Object.assign({},o,{images:['20261208_006_img1.png']})), 'urgent'),'JSON images 번호 다름 = 막힘');
  ok(!('images' in DOC.urgMake({kind:'urgent', no:1, reason:'x'})),'그림 없음 = images 칸 없음 (옛 꼴 그대로)');
  // 화면 (jsdom)
  const W=X.world(); const w=await X.page(W,{ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s);
  ev("askOpen({scope:'global', card:{}})"); d.getElementById('dtAskUrgent').click();
  ok(/画像を貼る（Ctrl\+V · ドラッグ · 3 枚まで）/.test(d.getElementById('dtUrgBox').textContent),'의뢰 창 「画像を貼る（Ctrl+V · ドラッグ · 3 枚まで）」 칸');
  const png=()=>new w.File([new Uint8Array([0x89,0x50,0x4e,0x47,1,2,3])],'shot.png',{type:'image/png'});
  const pe=new w.Event('paste',{bubbles:true}); Object.defineProperty(pe,'clipboardData',{value:{items:[{kind:'file', getAsFile:()=>png()}]}}); d.getElementById('dtUrgReason').dispatchEvent(pe);
  ok(ev('URGI.list.length')===1&&d.querySelectorAll('#dtUrgImgs [data-urgdel]').length===1,'(a) Ctrl+V 붙여 넣기 = 1 장 · 미리보기 · ✕');
  const de=new w.Event('drop',{bubbles:true}); Object.defineProperty(de,'dataTransfer',{value:{files:[png(),png(),png()]}}); d.getElementById('dtUrgImg').dispatchEvent(de);
  ok(ev('URGI.list.length')===3&&/3 枚まで/.test(d.getElementById('dtUrgSt').textContent),'(a) 끌어 놓기 + 3 장 넘음 = 막힘 (3 장)');
  ok(ev('SAVE.rows.length')===0,'끌어 놓기 = 保存の入口 에 안 감');
  d.querySelector('#dtUrgImgs [data-urgdel="2"]').click(); ok(ev('URGI.list.length')===2,'✕ = 빼기');
  // (c) 그림 실패 → JSON 0
  W.putFail=u=>/_img2\.png/.test(u)?403:0; d.getElementById('dtUrgReason').value='今日 CUT'; d.getElementById('dtUrgGo').click();
  await X.until(()=>/画像を送れませんでした/.test(d.getElementById('dtUrgSt').textContent), 5000);
  const uw=()=>W.writes.filter(x=>/_actions\/urgent\//.test(decodeURIComponent(x.url))).map(x=>decodeURIComponent(x.url).replace(/^.*_actions\/urgent\//,'').replace(/:\/content.*$/,''));
  ok(uw().indexOf('20261208_001.json')<0&&!uw().some(n=>/\.json$/.test(n)),'(c) 그림 1 장 실패 = JSON 안 보냄',uw());
  // 성공 = 그림 먼저 → JSON (images)
  W.putFail=null; W.writes.length=0; d.getElementById('dtUrgGo').disabled=false; d.getElementById('dtUrgReason').disabled=false; d.getElementById('dtUrgGo').click();
  await X.until(()=>/受け付けました/.test(d.getElementById('dtUrgSt').textContent), 5000);
  const names=uw(); ok(names.length===3&&/_img1\.png$/.test(names[0])&&/_img2\.png$/.test(names[1])&&/\.json$/.test(names[2]),'그림 2 장 먼저 → JSON',names);
  const js=JSON.parse(typeof W.writes[2].body==='string'?W.writes[2].body:await W.writes[2].body.text()); ok(js.images.length===2&&js.images.every(n=>new RegExp('^'+names[2].replace('.json','')+'_img[12]\\.png$').test(n)),'JSON images = 같은 번호 그림 이름',js.images);
  ok(W.writes.slice(0,2).every(x=>x.headers?true:true)&&W.writes.every(x=>x.method==='PUT'),'쓰기 = PUT 만');
  w.close(); }

/* ── K1 ~ K6 (jsdom · 글자) ── */
console.log('K1 ~ K6');
{ const ui=JSON.stringify([DOC.V491, DOC.V491I, DOC.V491M, DOC.V48R3.IMG_LABEL, DOC.V48R3.IMG_MANY, DOC.V48R3.IMG_NG]);
  ok(!HG.test(ui),'K4 새 화면 글자 한글 0');
  const seg=HTML.split('v0.49.1 (R24D').slice(1).join(' '); const fs2=(seg.match(/font-size:\s*([\d.]+)px/g)||[]).map(x=>+x.match(/([\d.]+)/)[1]);
  ok(fs2.length>0&&fs2.every(n=>n>=12),'K6 새 부분 글자 12 px 이상',fs2.filter(n=>n<12));
  ok(!/overflow-x:\s*scroll/.test(seg),'K1 새 부분 가로 스크롤 지정 0'); }

console.log('\n'+(fail?'❌':'✅')+' v491 '+pass+' / '+fail); process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외', e.stack); process.exitCode=1; });
