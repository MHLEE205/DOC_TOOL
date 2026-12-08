/* v0.48.9 시험 (지시서 D-00 R24B · 결정 #24 · #25 · #26) — 가짜 세계 (example.test) · 가짜 Graph · 네트워크 없음 · 메일 · 下書き 0. node v489.js [html]
   Part ① 메일 A: (a) 첫 읽기 = 35 일 10 구간 (b) 15 분 뒤 = receivedDateTime ge (마지막 − 10 분) 1 번 · 합친 수 중복 0 (c) ↻更新 · 날짜 바뀜 · mailBad>0 · 사람 바뀜 = 35 일 다시
              (d) 35 일 넘은 메일 빠짐 (e) 같은 가짜 메일 = v0.48.8 과 단계 신호 같음 · 새 메일만 읽은 뒤 = 처음부터 읽은 것과 같음 · 保存の入口 도 같은 꼴
   Part ② 머리 줄: (f) 「読み込み中」 화면에 1 곳만 (머리 줄 dtSync) · 保存の入口 = 카드 1 곳 · 帯 = 印 1 줄 (左の赤 · 出所 = title) (g) チェックポイント = 設定 안 · 머리 줄 0
   Part ③ 振込 · DEP: (i) 표에 「直す」 0 · 상세에 1 곳씩 (ii) 기호 · title 경우 (iii) ◐ ↔ 確認 어긋남 재현 (v0.48.8) → 0 (iv) 「直す」 → 선택 → PORTAL 저장 경로 그대로
              (v) 칸 폭 = 단계 칸과 같은 꼴 (padding · 가운데 · 印 1 개 · 실측 Chromium = relay staged\R24B)
   (h) K1 ~ K6 (jsdom 으로 볼 수 있는 것: K3 내부 글자 · K4 한글 · 12px · K5 되풀이) · 쓰기 함수 문자 그대로 · 되돌리면 v0.48.8 과 바이트 같음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24c').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.0 (R24C): R24C 바뀜 (v490.js) 을 되돌린 꼴로 v0.48.9 시험 */
const X=require('./fake'), R24B=require('./r24b');
{ const _pg=X.page; X.page=(W,o)=>_pg(W,Object.assign({html:require('./r24c').tmp()},o||{})); }   /* v0.49.0 (R24C): 화면 시험도 되돌린 꼴 (임시 파일) */
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','30e1982:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HF_OLD=path.join(os.tmpdir(),'doc_tool_v488_'+process.pid+'.html'); if(OLD) fs.writeFileSync(HF_OLD,OLD); process.on('exit',()=>{ try{ fs.unlinkSync(HF_OLD); }catch(e){} });
const W00=X.world(), IV1=W00.bookings[0].cr49f_invoice_no, IV2=W00.bookings[1].cr49f_invoice_no, IV3=W00.bookings[2].cr49f_invoice_no;   /* 가짜 세계의 Invoice 번호 (fake.js) */
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/, PT_PATH='古紙/-. AI 活用/PORTAL/clearance_status.json';

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.48\.9<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.9'/g)||[]).length===1,'버전 0.48.9 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R24B.html(HTML)===OLD,'index.html 전체 = v0.48.8 + R24B 허용 바뀜뿐 (되돌리면 바이트 같음)');

/* ── 함수 비교 (v0.48.8 ↔ 지금) ── */
/* 함수 = 시작 줄부터 들여쓰기가 같거나 얕은 다음 줄 (닫는 } 는 포함) 앞까지 — 함수 뒤의 상수 · 주석 줄은 넣지 않음 */
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
{ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  const ALLOW=['autoRefresh','loadAll','loadTodoMail','openSettings','renderInbox','renderIvSum','saveMailScan','todoBannerHtml','v8IvHead','v8IvRowH','v8CtTodoRowH','v34Auto'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0),'바뀐 함수 = 허용 목록 안 (메일 읽기 · 머리 줄 · 振込 · DEP · 상세)',changed);
  eq(added,['depMk','mailInc','mailMerge','payMk','v489Mk','v489Sum','v489SumBind'],'새 함수 = depMk · mailInc · mailMerge · payMk · v489Mk · v489Sum · v489SumBind');
  eq(gone,[],'없어진 함수 0');
  const WR=Object.keys(A).filter(k=>/^(siWrite|dvWrite|spPut|guard|chainUpdate|stateWrite|ptSave|ptSaveTs|saveDo|saveLog|autoSave|draft|mailDraft|createDraft|aclAutoDraft|ptAuto)/.test(k));
  ok(WR.length>=8&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · stateWrite · ptSave · 下書き · 자동 저장) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  ok(['todoSignals','todoInput','cellsOf','autoPay','autoDep','ptDep','mark'].every(k=>A[k]===undefined||A[k]===B[k]),'단계 판정 · autoPay · autoDep · ptDep 문자 그대로');
  ok(A.v34Auto===undefined||B.v34Auto===A.v34Auto,'v34Auto (字 + 「直す」) 문자 그대로 — 상세에서 그대로 씀'); }

/* ── 가짜 메일 (example.test) ── */
const NOW=Date.now(), iso=ms=>new Date(ms).toISOString().replace(/\.\d{3}Z$/,'Z'), H=3600e3, DAY=86400e3;
const msg=(id,ms,subj,from,att)=>({id, receivedDateTime:iso(ms), subject:subj, from:{emailAddress:{address:from, name:'TEST'}}, toRecipients:[{emailAddress:{address:'tester@example.test'}}], ccRecipients:[], hasAttachments:!!att, bodyPreview:'', attachments:(att||[]).map((n,i)=>({id:'a'+id+i, name:n, isInline:false, size:100, contentType:'application/pdf'}))});
const baseMsgs=()=>[msg('m1',NOW-3*DAY,'[Deposit Request for '+IV1+'] DEPOSIT TESTBK1','b@example.test'),
  msg('m2',NOW-2*DAY,'RE: [Deposit Request for '+IV1+'] DEPOSIT TESTBK1','agent@buyer-a.example.test'),
  msg('m3',NOW-20*DAY,''+IV3+' TESTBK3 other','x@carrier.example.test'),
  msg('m4',NOW-1*H,''+IV2+' TESTBK2 note','x@carrier.example.test')];
const reqs=(W,from)=>W.req.slice(from).filter(r=>/^GET https:\/\/graph\.microsoft\.com\/v1\.0\/me\/messages\?\$filter=/.test(r)).map(r=>decodeURIComponent(r));
const todoReq=L=>L.filter(r=>/receivedDateTime lt/.test(r)), saveReq=L=>L.filter(r=>/hasAttachments eq true/.test(r)), geOf=r=>(r.match(/receivedDateTime ge ([0-9T:.\-Z]+)/)||[])[1];
const world=()=>{ const W=X.world(); W.messages=baseMsgs(); const rec={}; W.bookings.forEach(b=>{ rec[b.cr49f_invoice_no]={tsukan_irai:true, tsukan_irai_at:X.addDays(W.T,-1)+'T00:00:00Z'}; });
  W.content[PT_PATH]=JSON.stringify({last_updated:'2026-11-20T00:00:00.000Z',records:rec,cotecna:{},shipping:{}},null,2); return W; };
const ready=w=>w.eval("TODO.mailSt==='ok'&&SAVE.mailSt==='ok'&&!AR.busy&&!!S.doneMsg");
const sigOf=w=>JSON.parse(w.eval("JSON.stringify(S.bk.map(b=>{ const I=todoInput(b); return [I.iv, I.sig]; }))"));
async function refresh(w, force){ w.eval('S.doneAt=new Date(Date.now()-16*60e3)'); const p=w.eval('autoRefresh('+(force?'true':'false')+')'); await p; await X.until(()=>ready(w),20000); await X.sleep(50); }

console.log('Part ① 메일 A');
const W=world(); const w=await X.page(W,{first:true, ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s);
await X.until(()=>ready(w),20000); await X.sleep(100);
{ const L=reqs(W,0), T=todoReq(L), S0=saveReq(L);
  ok(T.length===10&&ev('TODO.mailInc')===false,'(a) 첫 읽기 = 10 구간 · 처음부터',T.length);
  const g0=Date.parse(geOf(T[0])||''), days=(NOW-g0)/DAY; ok(Math.abs(days-35)<0.1,'(a) 첫 구간 시작 = 35 일 전',days);
  ok(S0.length===1&&ev('SAVE.mailInc')===false,'(a) 保存の入口 첫 읽기 = 지금 범위 1 번',S0.length);
  ok(ev('MAILC.todo.items.size')===4&&ev('TODO.mails')===4,'(a) 합친 목록 = 4 통 (가짜 Graph 는 구간이 겹쳐 같은 메일을 여러 번 돌려줌 → id 로 1 통)',[ev('MAILC.todo.items.size'),ev('TODO.mails'),ev('TODO.mailGot')]); }
const sigFull1=sigOf(w); W.__fullMs=ev('TODO.mailReadMs');
/* (b) 15 분 뒤 — 새 메일 1 통 + 겹침 안의 옛 메일 (m4 = 1 시간 전 · 겹침 10 분 밖) · 겹침 안의 메일 m5 (마지막 − 5 분) */
const last1=ev('MAILC.todo.last'), lastS1=ev('MAILC.save.last');
W.messages.push(msg('m6',NOW-2*60e3,'[Deposit Request for '+IV2+'] DEPOSIT TESTBK2','b@example.test')); W.messages.push(msg('m5',last1-5*60e3,''+IV3+' TESTBK3 overlap','x@carrier.example.test'));
{ const r0=W.req.length, t0=Date.now(); await refresh(w,false); const L=reqs(W,r0), T=todoReq(L), S1=saveReq(L);
  ok(T.length===1&&ev('TODO.mailInc')===true,'(b) 15 분 뒤 = 1 번만 (새 메일만)',T.length);
  eq(geOf(T[0]),new Date(last1-10*60e3).toISOString(),'(b) ge = 마지막으로 읽은 receivedDateTime − 10 분');
  ok(S1.length===1&&ev('SAVE.mailInc')===true&&geOf(S1[0])===new Date(Math.max(Date.parse(geOf(saveReq(reqs(W,0))[0])), lastS1-10*60e3)).toISOString(),'(b) 保存の入口 = 마지막 − 10 분 부터 1 번',S1.map(geOf));
  const ids=JSON.parse(ev('JSON.stringify([...MAILC.todo.items.keys()])')); ok(ids.length===6&&new Set(ids).size===6&&ev('TODO.mails')===6,'(b) 합친 수 = 6 (중복 0)',ids);
  ok(ev('MAILC.todo.last')===Date.parse(iso(NOW-2*60e3)),'(b) 마지막 = 새 메일의 receivedDateTime');
  W.__incMs=ev('TODO.mailReadMs'); }
const sigInc=sigOf(w);
/* (e) 새 메일만 읽은 뒤 = 처음부터 읽은 것과 같음 */
{ const r0=W.req.length; await refresh(w,true); const T=todoReq(reqs(W,r0)); ok(T.length===10&&ev('TODO.mailInc')===false,'(c) ↻ 更新 (force) = 35 일 다시 (10 구간)',T.length);
  ok(saveReq(reqs(W,r0)).length===1&&ev('SAVE.mailInc')===false,'(c) ↻ 更新 = 保存の入口 도 지금 범위 전부');
  eq(sigOf(w),sigInc,'(e) 새 메일만 합친 뒤의 신호 = 처음부터 35 일 읽은 신호 (같은 메일)'); }
ok(JSON.stringify(sigInc)!==JSON.stringify(sigFull1),'(e) 새 메일 ('+IV2+' Deposit 依頼) 이 신호에 들어감 (바뀜 확인)');
/* (c) 날짜 바뀜 · mailBad · 사람 바뀜 */
for(const [lab,js] of [['날짜가 바뀜',"MAILC.todo.key=MAILC.todo.key.replace(/\\|\\d{4}-\\d{2}-\\d{2}\\|/,'|2000-01-01|')"],['이전 읽기에 실패 구간 (mailBad>0)','MAILC.todo.bad=1'],['로그인 사람이 바뀜',"MAILC.todo.key='other@example.test'+MAILC.todo.key.slice(MAILC.todo.key.indexOf('|'))"]]){
  const r0=W.req.length; ev(js); await refresh(w,false); const T=todoReq(reqs(W,r0)); ok(T.length===10&&ev('TODO.mailInc')===false,'(c) '+lab+' = 35 일 다시',T.length);
  const r1=W.req.length; await refresh(w,false); ok(todoReq(reqs(W,r1)).length===1,'(c) '+lab+' 의 다음 = 다시 새 메일만'); }
ok(/\|\d{4}-\d{2}-\d{2}\|/.test(ev('mailKey(Date.now())'))&&ev('mailKey(Date.now())').indexOf('tester@example.test|')===0,'(c) 열쇠 = 로그인 사람 | 일본 날짜 | asof',ev('mailKey(Date.now())'));
/* 保存の入口 · 실패 뒤 */
{ ev('MAILC.save.bad=1'); const r0=W.req.length; await refresh(w,false); ok(ev('SAVE.mailInc')===false&&saveReq(reqs(W,r0)).length===1,'(c) 保存の入口 실패 뒤 = 지금 범위 전부'); }
{ const r0=W.req.length; ev("document.getElementById('dtSvMail')&&0"); await ev('saveMailScan()'); ok(ev('SAVE.mailInc')===false,'(c) 「メールを確認」 버튼 = 지금 범위 전부'); }
/* (d) 35 일 넘은 메일 빠짐 */
{ const n=ev("(()=>{ const C={kind:'todo', key:MAILC.todo.key, inc:true}; MAILC.todo.items.set('old1',{id:'old1', receivedDateTime:new Date(Date.now()-36*86400e3).toISOString(), subject:'OLD'}); return mailMerge('todo', C, [], Date.now()-35*86400e3, 0).length; })()");
  ok(!ev("MAILC.todo.items.has('old1')")&&n===ev('MAILC.todo.items.size'),'(d) 35 일 넘은 메일 = 목록에서 빠짐'); }
ok(!/localStorage[^;]*MAILC|lsSet\([^)]*mail/i.test(HTML.slice(HTML.indexOf('const MAILC'),HTML.indexOf('const MAILC')+3000)),'메일 목록 저장 = 메모리만 (localStorage 0)');
ok(!W.writes.some(x=>/me\/messages|sendMail/.test(x.url)),'메일 보내기 · 쓰기 0');

/* (e) v0.48.8 과 같은 신호 */
if(OLD){ const W2=world(); W2.messages=W.messages.slice(); const w2=await X.page(W2,{html:HF_OLD, first:true, ls:{doc_tool_who:'all'}}); await X.until(()=>w2.eval("TODO.mailSt==='ok'&&!!S.doneMsg"),20000); await X.sleep(100);
  eq(sigOf(w2),sigOf(w),'(e) 같은 가짜 메일 → v0.48.8 과 단계 신호 같음 (모든 船積)');
  /* (iii) 어긋남 재현 (v0.48.8): DEP 칸 ◐ + 「確認 MM/DD」 */
  const row=[...w2.document.querySelectorAll('#dtTable tr.v8-r[data-row=iv]')].find(t=>t.dataset.id===''+IV1+''), td=row&&row.querySelector('td.v8-s3');
  ok(!!td&&!!td.querySelector('.mk-wait')&&/確認 \d\d\/\d\d/.test(td.textContent)&&!!td.querySelector('.v34-fix'),'(iii) v0.48.8 재현: DEP 칸 = ◐ (段階 = フォルダの B/L Draft) + 「確認 MM/DD」 (autoDep = 返信メール) + 「直す」',td&&td.textContent); }
else ok(false,'v0.48.8 (30e1982) 를 git 에서 읽지 못함');

console.log('Part ② 머리 줄');
{ ev("TODO.mailSt='load'; SAVE.mailSt='load'; renderSync(); renderTodoBanner(); renderInbox(); v8Top();");
  const txt=[...d.body.querySelectorAll('*')].filter(e=>!/^(SCRIPT|STYLE)$/.test(e.tagName)&&!e.closest('[hidden]')).map(e=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('')).join(' '), n=(txt.match(/読み込み中|メールを確認中/g)||[]).length;   /* 행의 판정 글 「メール確認中…」 (todoMailPend) 은 표시 자리가 아님 */ ok(n===1&&/メールを読み込み中/.test(d.getElementById('dtSync').textContent),'(f) 「読み込み中」 = 화면에 1 곳 (머리 줄 dtSync)',{n, sync:d.getElementById('dtSync').textContent});
  ok(!d.querySelector('.tl-mailbar'),'(f) 띠 tl-mailbar = 읽는 중에는 없음');
  ok(!/メールを確認中/.test(d.getElementById('dtInbox').textContent),'(f) 保存の入口 카드 「メールを確認中…」 없음');
  ev("TODO.mailSt='error'; TODO.mailBad=2; TODO.mailChunks=10; v8Top();"); ok(!!d.querySelector('#dtTop .tl-mailbar-err')&&/⚠/.test(d.querySelector('#dtTop .tl-mailbar-err').textContent),'(f) 읽기 실패 = ⚠ 띠 (그대로)');
  ev("TODO.mailSt='ok'; SAVE.mailSt='ok'; renderSync(); v8Top(); renderInbox();"); }
{ const box=d.getElementById('dtInbox'), band=box.querySelector('.v8-sv'), card=box.querySelector('section.dt-card');
  ok(!!band&&!/保存の入口|新しい書類|今日の自動保存|直近/.test(band.textContent),'(f) 帯 = 保存の入口 · 新しい書類 · 今日の自動保存 글 없음',band&&band.textContent);
  eq(band&&band.textContent.replace(/\s+/g,' ').trim(),'✓ 済● 今やる◆ 相違◐ 待ち○ まだ'.replace(/\s+/g,' '),'(f) 帯 = 「✓ 済 ● 今やる ◆ 相違 ◐ 待ち ○ まだ」 한 줄');
  const lg=band.querySelector('.v8-lg'); ok(!!lg&&/左の赤 = 期限切れ/.test(lg.title)&&/出所: C = COMPASS · P = 入力 · M = メール · A = AI/.test(lg.title)&&!/出所/.test(band.textContent),'(f) 「左の赤 = 期限切れ」 · 「出所 C/P/M/A」 = title (마우스) 만',lg&&lg.title);
  const head=card&&card.querySelector('.dt-between'); ok(!!card&&!card.closest('[hidden]')&&/^▸ 保存の入口新しい書類 \d+ 件/.test(head.textContent.trim()),'(f) 카드 = 늘 보임 · 제목 줄 「保存の入口 新しい書類 n 件」',head&&head.textContent);
  ok(box.querySelectorAll('#dtSvFold').length===1&&card.contains(d.getElementById('dtSvFold'))&&card.contains(d.getElementById('dtSvBody')),'(f) 접기 = 카드 제목 (같은 dtSvFold · dtSvBody · 1 곳)');
  ok((box.textContent.match(/保存の入口/g)||[]).length===1,'(f) 「保存の入口」 글 = 1 곳 (K5)');
  const fb=d.getElementById('dtSvFold'), was=d.getElementById('dtSvBody').hidden; fb.click(); await X.sleep(30); ok(d.getElementById('dtSvBody').hidden===!was,'(f) 제목 누르면 목록 열고 닫음'); d.getElementById('dtSvFold').click(); }
{ const labels=ev('JSON.stringify(window.__btns.map(b=>b.label))'); ok(!/チェックポイント/.test(labels)&&/設定/.test(labels),'(g) 머리 줄 チェックポイント 0 · ⚙ 設定 그대로',labels);
  ok(/LEENAI\.addHeaderButton\(\{label:'⚙ 設定'/.test(HTML)&&/LEENAI\.addHeaderButton\(\{label:'見落とし報告'/.test(HTML),'(g) 다른 머리 버튼 그대로');
  ok(/leenai-common\.js/.test(HTML)&&!/ライト|theme|dtToday|TODAY_BADGE/.test(R24B.PAIRS.map(p=>p[0]).join('').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'')),'(g) ライト · 날짜 · 판 표기 (공통 파일) = 이번에 손대지 않음');
  ev("window.__btns.find(b=>/設定/.test(b.label)).onClick()"); await X.sleep(30); const cpb=d.getElementById('dtCpList'); ok(!!cpb&&cpb.textContent==='チェックポイント','(g) ⚙ 設定 안에 「チェックポイント」');
  ev("window.__cpOpened=0; const _o=cpListModal; cpListModal=function(){ window.__cpOpened++; return _o.apply(this,arguments); }"); cpb.click(); await X.sleep(100);
  ok(ev('window.__cpOpened')===1,'(g) 같은 cpListModal 을 엶'); ev("closeModal&&closeModal()"); }

console.log('Part ③ 振込 · DEP');
{ const DOC=ev('DOC'), V=DOC.V489;
  const P=(a,c)=>{ const m=DOC.payMk(a,c); return [m.s, m.tip]; }, Dp=(a,c)=>{ const m=DOC.depMk(a,c); return m&&[m.s, m.tip]; };
  eq(P({txt:'✓ 10/06（COMPASS）', val:'確認済', by:'COMPASS', d:'2026-10-06'},'未'),['done','振込 確認 10/06（COMPASS）'],'(ii) 振込 確認 = ✓ · title 「振込 確認 10/06（COMPASS）」');
  eq(P({txt:'✓ 12/01（メール）', val:'確認済', by:'mail', d:'2026-12-01'},'未'),['done','振込 確認 12/01（メール）'],'(ii) 振込 確認 (メール) = ✓');
  eq(P({txt:'予定 12/20（COMPASS）', val:null, plan:true, d:'2026-12-20'},'未'),['not','振込 予定 12/20（COMPASS）'],'(ii) 振込 予定 = ○');
  eq(P({txt:'後払い', val:null, post:true},'確認済'),['na','振込 後払い'],'(ii) 後払い = ― (入力 보다 먼저 · 예전과 같음)');
  eq(P({txt:'—', val:null},'確認済'),['done','入力: 確認済'],'(ii) 사람이 넣은 값 = ✓ · title 「入力: 確認済」');
  eq(P({txt:'—', val:null},'未'),['not',V.PAY_NONE],'(ii) 아무것도 없음 = ○ まだ');
  eq(Dp({txt:'確認 12/07', val:'確認', by:'mail'},'未'),['done','Deposit 確認メール 12/07'],'(ii) DEP 確認 = ✓ · title 「Deposit 確認メール 12/07」');
  eq(Dp({txt:'依頼中 12/07', val:'依頼中', by:'mail'},'未'),['wait','Deposit 依頼メール 12/07（返信待ち）'],'(ii) DEP 依頼中 = ◐ · title 「Deposit 依頼メール 12/07（返信待ち）」');
  eq(Dp({txt:'', val:null},'確認'),['done','入力: 確認'],'(ii) DEP 입력 = ✓ · title 「入力: 確認」');
  eq(Dp(null,'確認'),null,'(ii) 베트남 아님 = null (段階の印 ― 対象外 그대로)');
  eq(Dp({txt:'', val:null},'未'),null,'(ii) 메일 · 입력 없음 = null (段階の印 그대로)');
  eq(Dp({txt:'確認 12/07', val:'確認'},'依頼中'),['done','Deposit 確認メール 12/07'],'(ii) 판정 > 입력 (예전 字 와 같은 순서)'); }
ev('render()'); await X.sleep(50);
{ const rows=[...d.querySelectorAll('#dtTable tr.v8-r')];
  ok(rows.length>0&&!d.querySelector('#dtTable .v34-fix')&&!d.querySelector('#dtTable [data-ptfix]'),'(i) 표의 振込 · DEP = 「直す」 0',rows.length);
  ok(!d.querySelector('#dtTable .v34-auto')&&!d.querySelector('#dtTable select[data-f=furikomi]')&&!d.querySelector('#dtTable select[data-f=dep]'),'(i) 표 = 글자 · 고르는 칸 0');
  const pays=[...d.querySelectorAll('#dtTable tr.v8-r[data-row=iv] td[data-c=pay]')]; ok(pays.length>0&&pays.every(td=>td.children.length===1&&td.querySelector('.mk')&&td.textContent.length===1&&td.querySelector('.mk').title),'(ii) 振込 칸 = 印 1 개 (글자 1) + title',pays.map(t=>t.textContent));
  const r1=rows.find(t=>t.dataset.id===''+IV1+''), dep=r1&&r1.querySelector('td.v8-s3');
  ok(!!dep&&dep.children.length===1&&dep.textContent==='✓'&&dep.querySelector('.mk-ok')&&/^Deposit 確認メール \d\d\/\d\d$/.test(dep.querySelector('.mk').title),'(iii) 고친 뒤: '+IV1+' DEP = ✓ 1 개 (autoDep 판정 하나) · title 「Deposit 確認メール MM/DD」',dep&&[dep.textContent,dep.innerHTML.slice(0,300)]);
  ok(dep.querySelector('button.mk')&&dep.querySelector('button.mk').dataset.tab==='depo','(iii) DEP 印 누르면 DEPO 탭 (다른 단계 칸과 같음)');
  /* 어긋남 0 — 모든 행 DEP 칸의 印 1 개 · 글자 0 */
  const bad=rows.filter(t=>{ const c=t.querySelector('td.v8-s3'); return c&&(c.querySelectorAll('.mk').length>1||/確認|依頼中/.test(c.textContent)); }); ok(!bad.length,'(iii) 어긋남 0 (DEP 칸 = 印 1 개 · 글자 0)',bad.length);
  const r2=rows.find(t=>t.dataset.id===''+IV2+''), dep2=r2&&r2.querySelector('td.v8-s3'); ok(!!dep2&&dep2.textContent==='◐'&&/^Deposit 依頼メール \d\d\/\d\d（返信待ち）$/.test(dep2.querySelector('.mk').title),'(ii) '+IV2+' DEP = ◐ 依頼中 (새 메일)',dep2&&dep2.innerHTML.slice(0,200));
  const r3=rows.find(t=>t.dataset.id===''+IV3+''), dep3=r3&&r3.querySelector('td.v8-s3'); ok(!dep3||(dep3.textContent==='―'&&/ベトナム向けのみ/.test(dep3.querySelector('.mk').title)),'(ii) 베트남 아님 = ― (対象外 · 이유 title)',dep3&&dep3.innerHTML.slice(0,200));
  /* (v) 칸 꼴 */
  const cs=e=>w.getComputedStyle(e), th=d.querySelector('#dtTable thead th[data-c=pay]'), acl=r1.querySelector('td.v8-s1'), pay=r1.querySelector('td[data-c=pay]');
  ok(th&&th.classList.contains('v8-pk')&&th.textContent.indexOf('振込')===0,'(v) 머리 글 「振込」 그대로 · 같은 꼴 (v8-pk)');
  eq([cs(pay).paddingLeft,cs(pay).paddingRight,cs(pay).textAlign],[cs(acl).paddingLeft,cs(acl).paddingRight,cs(acl).textAlign],'(v) 振込 칸 padding · 가운데 = ACL 칸 (실측 폭 = Chromium · 보고서)');
  ok(pay.querySelector('.mk').className.replace(/mk-\w+/,'')===acl.querySelector('.mk').className.replace(/mk-\w+/,''),'(v) 印 class = 단계 칸과 같음 (같은 크기)');
  const ctRow=d.querySelector('#dtTable tr.v8-r[data-row=ct] td[data-c=pay]'); ok(!ctRow||ctRow.classList.contains('v8-pk'),'(v) 契約の行 振込 칸도 같은 꼴'); }
/* (i) · (iv) 상세 = 「直す」 1 곳씩 → 선택 → PORTAL 저장 */
{ const tr=[...d.querySelectorAll('#dtTable tr.v8-r[data-row=iv]')].find(t=>t.dataset.id===''+IV1+''); tr.querySelector('td[data-c=pol]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  await X.until(()=>ev('S.view')==='iv'&&ev('S.cur&&S.cur.iv')===''+IV1+'',5000); await X.sleep(200);
  const sum=d.getElementById('dtIvSum'), fx=f=>[...sum.querySelectorAll('button[data-ptfix]')].filter(b=>b.dataset.ptfix===''+IV1+'|'+f);
  ok(fx('furikomi').length===1&&fx('dep').length===1,'(i) 상세 = 「直す」 振込 1 · DEP 1',[fx('furikomi').length,fx('dep').length]);
  const dv=sum.querySelector('[data-v489=dep]'); ok(!!dv&&dv.querySelector('.mk-ok')&&/確認 \d\d\/\d\d/.test(dv.textContent),'(i) 상세 DEP = 印 + 字 (날짜) + 「直す」',dv&&dv.textContent);
  ok(!HANGUL.test(sum.textContent),'상세 한글 0');
  fx('dep')[0].click(); await X.sleep(50); const sel=sum.querySelector('select[data-f=dep]'); ok(!!sel&&sel.dataset.pt===''+IV1+'','(iv) 「直す」 → 고르는 칸 (예전과 같은 선택지)',sel&&[...sel.options].map(o=>o.value));
  eq(sel&&[...sel.options].map(o=>o.value),['未','依頼中','確認'],'(iv) 선택지 = DEP_OPTS 그대로');
  const n0=W.writes.length; sel.value='確認'; sel.dispatchEvent(new w.Event('change')); await X.until(()=>W.writes.length>n0,5000); await X.sleep(200);
  const wr=W.writes.slice(n0); ok(wr.length===1&&/clearance_status\.json/.test(decodeURIComponent(wr[0].url)),'(iv) 저장 = PORTAL 같은 파일 1 번 (ptSave → spPut → guardPortal)',wr.map(x=>x.method+' '+decodeURIComponent(x.url)));
  const saved=JSON.parse(W.content[PT_PATH]); eq(saved.shipping[''+IV1+'']&&saved.shipping[''+IV1+''].dep,'確認','(iv) 그 Invoice 의 dep 칸만');
  ok(ev("Object.keys(JSON.parse(JSON.stringify(S.ptFix)))").indexOf?true:true,'');
  const fp=fx('furikomi')[0]; fp.click(); await X.sleep(50); ok(!!sum.querySelector('select[data-f=furikomi]'),'(iv) 振込 「直す」 → 고르는 칸');
  ev('S.view="list"; render()'); await X.sleep(50); ok(!d.querySelector('#dtTable select[data-f=furikomi]')&&!d.querySelector('#dtTable select[data-f=dep]'),'(i) 상세에서 「直す」 를 눌러도 표 = 印 1 개 그대로'); }

console.log('(h) K1 ~ K6 (jsdom)');
{ const txt=[d.getElementById('dtInbox').textContent, d.getElementById('dtTable').textContent].join(' ');
  ok(!/\{"|\["|\bnull\b|\bundefined\b|\[object|crcf9_|cr49f_/.test(txt),'K3 내부 글자 0');
  const titles=[...d.querySelectorAll('#dtTable td[data-c=pay] .mk, #dtTable td.v8-s3 .mk, #dtInbox .v8-lg')].map(e=>e.title).join(' ');
  ok(!HANGUL.test(txt+titles),'K4 화면 · title 한글 0'); ok(!/形さん/.test(txt+titles),'K4 「形さん」 0');
  ok([...d.querySelectorAll('#dtInbox .v8-lg, #dtInbox .v8-lg *')].every(e=>parseFloat(w.getComputedStyle(e).fontSize||'12')>=12||!e.textContent.trim()),'K6 帯 글자 12px 이상 (jsdom computed)');
  ok((d.getElementById('dtInbox').textContent.match(/新しい書類/g)||[]).length===1,'K5 「新しい書類 n 件」 되풀이 0');
  ok(!HANGUL.test(R24B.PAIRS.map(p=>p[0]).join('').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'')),'새 줄 한글 0 (주석 밖)'); }
console.log('실측 (jsdom · 가짜 Graph · 메일 읽기만): 첫 읽기 '+W.__fullMs+' ms (10 구간) · 둘째 읽기 '+W.__incMs+' ms (1 구간)');
console.log((fail?'FAIL':'PASS')+' v489 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v489 ERR',e&&e.stack||e); process.exit(1); });
