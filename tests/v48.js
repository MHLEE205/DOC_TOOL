/* v0.48 시험 (지시서 D-00 R2 · AI 相談 ①) — 가짜 거래처 (example.test · TEST) · 네트워크 없음. node v48.js [html]
   右上 「AI相談」 · Invoice の行 · B/L チェックの ✗ の行 → 質問 JSON (_actions/ask/{日}/{ask_id}.json · 新しいファイルだけ · 門番 guardAsk)
   → 「回答待ち」 → 答え (ask_reply/ · 読むだけ) · 根拠 · ボタン (チェックし直す · 済にする · タブを開く だけ · 押した記録 ask_click/) · 「急ぎで依頼」 · 「改善依頼」 = R3 = 켬 (理由 1 行 · urgentPut · improvePut)
   쓰기 함수 문자 대조 (v0.47.1 899b796 ↔ v0.48) — 새 쓰기 = askPut 하나 · 그 밖 0 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const X=require('./fake');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const V=DOC.V48;

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[89](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[89](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.48 (title · CFG) · 푸터');
ok(V&&typeof DOC.guardAsk==='function'&&typeof DOC.askMake==='function'&&typeof DOC.askBtns==='function','DOC 에 V48 · askMake · guardAsk · askBtns');

console.log('질문 JSON 모양 · 경로');
const MS=Date.parse('2026-12-01T01:02:03Z');
const id=DOC.askId('STAFF_A', MS, 'ab12');
ok(id==='ask_STAFFA_20261201100203_ab12'&&V.ID_RE.test(id),'ask_id = ask_{코드}_{일본 시각}_{4 자}',id);
ok(DOC.askDay(Date.parse('2026-11-30T15:30:00Z'))==='2026-12-01','날짜 = 일본 날짜');
const p=DOC.askPath('2026-12-01', id);
ok(p==='古紙/-. AI 活用/D-00/_actions/ask/2026-12-01/'+id+'.json'&&DOC.askReplyPath(id)==='古紙/-. AI 活用/D-00/_actions/ask_reply/'+id+'.json','경로 = _actions/ask/{日}/{id}.json · 답 = ask_reply/{id}.json',p);
const a=DOC.askMake({code:'STAFF_A', who:'tester@example.test', scope:'iv', iv:'tst2611-01', tab:'bl', card:{iv:'TST2611-01', line:'✗ Consignee', why:'順番が L/C と違う', obj:{x:1}, list:['a','b']}, text:'  この ✗ はなぜですか  ', ver:'0.48', ms:MS, rnd:'ab12'});
ok(JSON.stringify(Object.keys(a))===JSON.stringify(['ask_id','who','scope','iv','tab','card','text','tool_version','at']),'칸 = ask_id · who · scope · iv · tab · card · text · tool_version (+ at)',Object.keys(a));
ok(a.ask_id===id&&a.scope==='iv'&&a.iv==='TST2611-01'&&a.text==='この ✗ はなぜですか'&&a.tool_version==='0.48'&&a.at==='2026-12-01T10:02:03+09:00','값 (대문자 IV · 글 앞뒤 공백 · 일본 시각)',a);
ok(a.card.obj===undefined&&a.card.list.length===2&&a.card.why==='順番が L/C と違う','card = 글자 · 목록만 (객체 빼고)',a.card);
const g=DOC.askMake({scope:'global', iv:'TST2611-01', text:'x'.repeat(1500), ms:MS});
ok(g.scope==='global'&&g.iv===''&&g.text.length===1000,'전체 = iv 빈칸 · 글 1000 자까지');

console.log('문지기 guardAsk');
const J=o=>JSON.stringify(o), thr=f=>{ try{ f(); return false; }catch(e){ return true; } };
ok(DOC.guardAsk(p, J(a))==='ask','좋은 질문 = 통과');
ok(thr(()=>DOC.guardAsk('古紙/-. AI 活用/D-00/doc_tool/'+id+'.json', J(a))),'doc_tool/ = 거부 (AI 相談 자리 밖)');
ok(thr(()=>DOC.guardAsk('古紙/-. AI 活用/D-00/_actions/ask_reply/'+id+'.json', J(a))),'ask_reply/ (답 자리) = 거부 (TOOL 은 답을 쓰지 않음)');
ok(thr(()=>DOC.guardAsk('古紙/-. AI 活用/D-00/_actions/ask/2026-12-01/../x/'+id+'.json', J(a))),'.. 경로 = 거부');
ok(thr(()=>DOC.guardAsk(DOC.askPath('2026-12-01','ask_other_0001'), J(a))),'이름 ≠ ask_id = 거부');
ok(thr(()=>DOC.guardAsk(p, J(Object.assign({},a,{scope:'all'})))),'scope 밖 = 거부');
ok(thr(()=>DOC.guardAsk(p, J(Object.assign({},a,{text:'  '})))),'빈 글 = 거부');
ok(thr(()=>DOC.guardAsk(p, J(Object.assign({},a,{text:'x'.repeat(1001)})))),'1000 자 넘음 = 거부');
ok(thr(()=>DOC.guardAsk(p, J(Object.assign({},a,{iv:'../X'})))),'iv 모양 = 거부');
ok(thr(()=>DOC.guardAsk(p, J(Object.assign({},a,{card:['x']})))),'card 목록 = 거부');
ok(thr(()=>DOC.guardAsk(p, 'not json')),'JSON 아님 = 거부');
ok(thr(()=>DOC.guardAsk(p, J(Object.assign({},a,{card:{big:'x'.repeat(70000)}})))),'64 KB 넘음 = 거부');
const cpath=DOC.askClickPath('2026-12-01', id, 1);
ok(DOC.guardAsk(cpath, J({ask_id:id, action:'recheck', iv:'TST2611-01'}))==='click'&&thr(()=>DOC.guardAsk(cpath, J({ask_id:id, action:'send_mail'}))),'버튼 기록 = 허용 동작만');

console.log('답의 버튼 — 허용 목록');
const rep={buttons:[{action:'send_mail',iv:'TST2611-01',tab:''},{action:'fix_value',iv:'TST2611-01'},{action:'compass_write',iv:'TST2611-01'},{action:'delete',iv:'TST2611-01'},
  {action:'open_tab',iv:'TST2611-01',tab:'mail'},{action:'recheck',iv:'OTHER-01',tab:''},{action:'open_tab',iv:'tst2611-01',tab:'flow'},{action:'mark_done',iv:'TST2611-01'},
  {action:'open_tab',iv:'LRS-2611AA1',tab:'si'},{action:'recheck',iv:'TST2611-01'}]};
const bs=DOC.askBtns(rep, ['TST2611-01','LRS-2611AA1']);
ok(JSON.stringify(bs.map(b=>[b.action,b.iv,b.tab,b.kind,b.label]))===JSON.stringify([['open_tab','TST2611-01','flow','iv','チェックの流れタブを開く'],['mark_done','TST2611-01','','iv','済にする'],['open_tab','LRS-2611AA1','si','ct','S/Iタブを開く']]),
  '메일 · 값 · COMPASS · 지우기 · 모르는 탭 · 다른 Invoice = 버림 · 3 개까지',bs);

console.log('쓰기 함수 문자 대조 (v0.47.4 60ddbd8 ↔ v0.48)');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','60ddbd8:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}   /* R3: 基準 = v0.47.4 (60ddbd8 · main) · R2C の変更は v474.js · R2B: 基準 = v0.47.3 (5eee2d4 · main) · R2A: 基準 = v0.47.2 (093ad84) — R2A の変更は v472.js の試験 */
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(old), B=require('./r9').fns(fns(require('./r21').html(HTML)))   /* v0.48.5 (R21): 詳細画面 위 띠 · 印の順 바뀜은 먼저 되돌림 (v485.js) */
  , changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined);
  const ALLOW=['doc-app:v8Next','doc-app:blChkTbl'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = 행의 버튼 2 곳 (v8Next · blChkTbl) 만 ('+changed.length+': '+changed.join(' ')+')',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone});
  ok(added.every(k=>/^doc-(?:core|app):(?:ask[A-Z][A-Za-z]*|guardAsk|urg[A-Z][A-Za-z]*|guardUrg|urgentPut|improvePut)$/.test(k)),'새 함수 = ask… · urg… (R3) 만 ('+added.join(' ')+')',added);
  const writers=added.filter(k=>/method:'(?:PUT|POST|PATCH|DELETE)'|\.upsert\(|graphMail\(|spPut\(|dvWrite\(|stateWrite\(/.test(B[k]));
  ok(JSON.stringify(writers)===JSON.stringify(['doc-app:askPut','doc-app:urgentPut','doc-app:improvePut']),'새 쓰기 함수 = askPut · urgentPut · improvePut (R3 허용) 만',writers);
  ['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','ptSaveTs','graphMail','mail30Create','chainUpdate','spPut','stateWrite','manDoneWrite','autoRecord','spMoveOld','blChkSave','oblRun','reqNoteSave','fdRun','lcReadNow','lcSaveDo','blChkRun','aclAutoDraftRun','dropSave','certAdd','learnSave','manDoneModal','manUndo','graphFetch','spText','spChildren']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','guardLearn','guardUndo','judgeIv','todoRow'].forEach(n=>ok(A['doc-core:'+n]===undefined||B['doc-core:'+n]===A['doc-core:'+n],'같음 = '+n));
  const strip=h=>h.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"`])\/\/[^\n]*/g,'$1');
  ok(strip(HTML).split('\n').filter(l=>/method:'PUT'/.test(l)&&!/^async function (?:insHoldPut|idxPut98)\(/.test(l)).length===strip(old).split('\n').filter(l=>/method:'PUT'/.test(l)).length+3,'PUT 줄 = 전 + 3 (askPut · urgentPut · improvePut) · v0.49.1 insHoldPut 은 v491 시험');
  /* R3: wip/R2 (1198b02 = R2 + v0.47.4) ↔ 지금 — 바뀐 함수 = askOpen (버튼 켬 · 안내) · askWait (停止中) 만 · askPut · guardAsk 문자 그대로 */
  let r2=''; try{ r2=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1198b02:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
  if(r2){ const C2=fns(r2), ch2=Object.keys(B).filter(k=>C2[k]!==undefined&&C2[k]!==B[k]), gone2=Object.keys(C2).filter(k=>B[k]===undefined);
    ok(JSON.stringify(ch2.sort())===JSON.stringify(['doc-app:askLines','doc-app:askOpen','doc-app:askWait'])&&!gone2.length,'R3 바뀐 함수 = askOpen · askWait 만 + R4 askLines (표시 見出し · v481.js) (wip/R2 기준)',{ch2,gone2});
    ['doc-app:askPut','doc-core:guardAsk','doc-core:askBtns','doc-app:askBtnGo','doc-app:askSend'].forEach(k=>ok(C2[k]===B[k],'R3 같음 = '+k)); } }
else console.log('  (git 기록 없음 — 비교 생략)');
ok(/^async function askPut\(p, body\)\{ const kind=DOC\.guardAsk\(p, body\); const r=await graphFetch\([^\n]*conflictBehavior=fail',\{method:'PUT'/m.test(HTML),'askPut = 첫 줄에 문지기 · 새 파일만 (conflictBehavior=fail)');
ok(!/api\.anthropic\.com[^\n]*ask/i.test(HTML)&&!new RegExp('sk'+'-an'+'t').test(HTML)&&!/x-api-key[^\n]*ask/i.test(HTML),'AI 相談 = TOOL 이 AI 를 직접 부르지 않음 (키 0)');

console.log('화면 — 가짜 세계 (example.test)');
const W=X.world(); const w=await X.page(W,{first:true, ls:{doc_tool_who:'all'}}); const I1=W.bookings[0].cr49f_invoice_no, I2=W.bookings[2].cr49f_invoice_no;   /* 가짜 세계의 Invoice (글자로 쓰지 않음) */ const d=w.document, ev=s=>w.eval(s);
ev('DOC.V48.POLL_MS=30');
const hb=w.__btns.find(b=>b.label==='AI相談');
ok(!!hb&&/AI/.test(hb.title||''),'右上 「AI相談」 버튼 (헤더)');
const putsOf=()=>W.writes.filter(x=>x.method==='PUT'), askPuts=()=>putsOf().filter(x=>/_actions\/ask\//.test(decodeURIComponent(x.url)));
const w0=W.writes.length;
hb.onClick(); await X.sleep(5);
ok(!d.getElementById('dtModal').hidden&&d.getElementById('dtAskQ')&&/AI相談/.test(d.querySelector('#dtModalBox .dt-h').textContent),'창이 열림 (질문 칸)');
const ur=d.getElementById('dtAskUrgent'), im=d.getElementById('dtAskImprove');
ok(ur&&!ur.disabled&&ur.textContent==='急ぎで依頼'&&im&&!im.disabled&&im.textContent==='改善依頼'&&!/準備中/.test(d.getElementById('dtModalBox').textContent),'「急ぎで依頼」 · 「改善依頼」 = 켬 (R3 · 準備中 없음)');
ok(/回答は 1〜5 分/.test(d.getElementById('dtAskNote').textContent),'안내 한 줄 「回答は 1〜5 分」');
d.getElementById('dtAskSend').click(); await X.sleep(5);
ok(/質問を書いてください/.test(d.getElementById('dtAskSt').textContent)&&W.writes.length===w0,'빈 글 = 보내지 않음 (쓰기 0)');
d.getElementById('dtAskQ').value='保険の Goods に何を書きますか';
d.getElementById('dtAskSend').click();
await X.until(()=>askPuts().length===1);
const put=askPuts()[0], url=decodeURIComponent(put.url), body=JSON.parse(typeof put.body==='string'?put.body:await put.body.text());
const today=DOC.askDay(Date.now());
ok(url.indexOf('/root:/古紙/-. AI 活用/D-00/_actions/ask/'+today+'/'+body.ask_id+'.json:/content?@microsoft.graph.conflictBehavior=fail')>0,'PUT 경로 = _actions/ask/{今日}/{ask_id}.json · 새 파일만',url);
ok(body.scope==='global'&&body.iv===''&&body.text==='保険の Goods に何を書きますか'&&/^0\.4[89](?:\.\d+){0,2}$/.test(body.tool_version)&&body.who==='tester@example.test'&&/^ask_STAFFA_\d{14}_[a-z0-9]{4}$/.test(body.ask_id),'질문 JSON (전체 · 글 · 판 · 누가 · ID)',body);
await X.until(()=>/回答待ち/.test(d.getElementById('dtAskSt').textContent));
ok(d.getElementById('dtAskSend').disabled&&d.getElementById('dtAskQ').disabled,'「回答待ち」 · 보낸 뒤 칸 잠금');
const rp=DOC.askReplyPath(body.ask_id);
W.content[rp]=JSON.stringify({ask_id:body.ask_id, status:'ok', answer:'Goods には 品名 · 数量 と L/C が保険証に求める値を書きます。\n参考: マニュアル 7', kind:'guide',
  evidence:[{file:'manual',field:'7 保険'}], buttons:[{action:'send_mail',iv:I1,tab:''},{action:'open_tab',iv:I1,tab:'ins'},{action:'fix_value',iv:I1,tab:''}]});
await X.until(()=>d.querySelector('#dtAskA .dt-card'));
const ansT=d.querySelector('#dtAskA').textContent, btns=[...d.querySelectorAll('[data-askbtn]')];
ok(/Goods には/.test(ansT)&&/参考: マニュアル 7/.test(ansT)&&/根拠: manual · 7 保険/.test(ansT),'답 · 「参考: マニュアル」 · 근거 표시',ansT.slice(0,200));
ok(btns.length===1&&btns[0].textContent==='保険タブを開く'&&/押すのは担当/.test(ansT),'버튼 = 허용된 것만 (메일 · 값 = 안 보임)',btns.map(b=>b.textContent));
const wB=W.writes.length;
btns[0].click();
await X.until(()=>putsOf().some(x=>/_actions\/ask_click\//.test(decodeURIComponent(x.url))));
const ck=putsOf().find(x=>/_actions\/ask_click\//.test(decodeURIComponent(x.url))), ckb=JSON.parse(typeof ck.body==='string'?ck.body:await ck.body.text());
ok(decodeURIComponent(ck.url).indexOf('_actions/ask_click/'+today+'/'+body.ask_id+'_1.json')>0&&ckb.action==='open_tab'&&ckb.iv===I1&&ckb.tab==='ins','누른 기록 = ask_click/{日}/{id}_1.json',ckb);
await X.until(()=>ev('S.cur&&S.cur.iv')===I1&&ev('S.curTab')==='ins');
ok(d.getElementById('dtModal').hidden,'버튼 = 그 Invoice 의 「保険」 탭이 열림 · 창 닫힘');
ok(W.writes.slice(w0).every(x=>x.method==='PUT'&&/_actions\/ask(?:_click)?\//.test(decodeURIComponent(x.url))),'AI 相談 흐름의 쓰기 = _actions/ask · ask_click 만',W.writes.slice(w0).map(x=>x.method+' '+decodeURIComponent(x.url).slice(-80)));

console.log('Invoice の行 · B/L チェックの ✗ の行');
ev("show('list')"); await X.sleep(20); ev('render()'); await X.sleep(20);
const rb=d.querySelector('button[data-ask="iv"][data-askiv="'+I1+'"]');
ok(!!rb&&rb.textContent==='AI相談','Invoice 행 「AI相談」 버튼');
const nA=askPuts().length;
rb.click(); await X.sleep(5);
ok(new RegExp('AI相談 — '+I1).test(d.querySelector('#dtModalBox .dt-h').textContent)&&ev('S.view')==='list','행 버튼 = 그 Invoice 창 (행을 열지 않음)');
const card=ev('ASKS.cur.ctx.card');
ok(card.iv===I1&&card.contract==='LRS-2611AA1'&&Array.isArray(card.cells)&&card.cells.length>0,'card = 화면이 가진 값 (계약 · 단계 · 이유)',card);
d.getElementById('dtAskQ').value='次は何をしますか'; d.getElementById('dtAskSend').click();
await X.until(()=>askPuts().length===nA+1);
const b2=await (async()=>{ const x=askPuts()[nA]; return JSON.parse(typeof x.body==='string'?x.body:await x.body.text()); })();
ok(b2.scope==='iv'&&b2.iv===I1&&b2.card.iv===I1&&b2.card.contract==='LRS-2611AA1','행 질문 JSON = scope iv · iv · card',b2);
/* 済にする 버튼 = 지금의 「済にする」 창 (쓰기는 그 창에서 사람이 누를 때만) */
W.content[DOC.askReplyPath(b2.ask_id)]=JSON.stringify({ask_id:b2.ask_id, status:'ok', answer:'ACL を照合してください。', buttons:[{action:'mark_done',iv:I1},{action:'recheck',iv:I2}]});
await X.until(()=>d.querySelector('[data-askbtn]'));
const bb=[...d.querySelectorAll('[data-askbtn]')];
ok(bb.length===1&&bb[0].textContent==='済にする','다른 Invoice 버튼 = 버림',bb.map(b=>b.textContent));
const wD=W.writes.filter(x=>!/_actions\//.test(decodeURIComponent(x.url))).length;
bb[0].click(); await X.sleep(30);
const mh=d.querySelector('#dtModalBox .dt-h');
ok(!!mh&&new RegExp('済にする — '+I1).test(mh.textContent),'「済にする」 = 그 창 (理由を選ぶ)',mh&&mh.textContent);
ok(W.writes.filter(x=>!/_actions\//.test(decodeURIComponent(x.url))).length===wD,'버튼만으로는 済 기록 0 (사람이 창에서 누를 때만)');
ev('closeModal()');
/* B/L チェック ✗ 행 */
const tbl=ev("blChkTbl([{id:'c1',ok:false,cls:'C1',label:'Consignee',why:'順番が L/C と違う',want:'TO THE ORDER OF TEST BANK',near:'TO ORDER OF TEST BANK'},{id:'c2',ok:false,minor:true,cls:'C1',label:'Notify',why:'表現だけ'}])");
ok(/data-ask="bl" data-askid="c1"/.test(tbl)&&!/data-askid="c2"/.test(tbl),'B/L 체크 ✗ 행 = 「AI相談」 · △ 행 = 없음');
ev("S.blChk['"+I1+"']={rec:{files:[{name:'"+I1+"_BL_DRAFT.pdf',kind:'draft',res:{items:[{id:'c1',ok:false,cls:'C1',label:'Consignee',why:'順番が L/C と違う',want:'TO THE ORDER OF TEST BANK',src:'L/C 46A',near:'TO ORDER OF TEST BANK'}]}}]}}");
const cb=ev("askCardBl('"+I1+"','c1')");
ok(cb.line==='✗ Consignee'&&cb.why==='順番が L/C と違う'&&cb.lc_quote==='TO THE ORDER OF TEST BANK'&&cb.bl_near==='TO ORDER OF TEST BANK'&&cb.file===I1+'_BL_DRAFT.pdf'&&cb.row==='B/L チェック','✗ 행 card = 판정 · 이유 · L/C 인용 · B/L 문 · 파일',cb);
const host=d.createElement('div'); host.innerHTML=tbl; d.body.appendChild(host); ev("S.cur=S.cur||{}; S.cur.iv='"+I1+"'");
host.querySelector('[data-ask="bl"]').click(); await X.sleep(5);
ok(ev('ASKS.cur.ctx.tab')==='bl'&&ev('ASKS.cur.ctx.card.lc_quote')==='TO THE ORDER OF TEST BANK','✗ 행 버튼 = tab bl · 그 행 card');
ev('closeModal()');
/* 문지기 — askPut 으로 다른 곳에 쓰기 = 거부 · 쓰기 0 */
const wE=W.writes.length; let rej=''; await ev("askPut('古紙/-. AI 活用/D-00/doc_tool/x.json', JSON.stringify({ask_id:'x'}))").catch(e=>{ rej=e.message; });
ok(/AI 相談の場所ではありません/.test(rej)&&W.writes.length===wE,'askPut 으로 doc_tool/ = 거부 · 쓰기 0',rej);
/* 5 분 = 그만 기다림 */
ev('DOC.V48.MAX_MS=60'); hb.onClick(); await X.sleep(5); d.getElementById('dtAskQ').value='テスト'; d.getElementById('dtAskSend').click();
await X.until(()=>/AI相談 停止中/.test(d.getElementById('dtAskSt').textContent),3000);
ok(d.getElementById('dtAskSt').textContent==='AI相談 停止中 — Teams 「MITSUNARI_LEENAI · D-00」で連絡してください','5 分 넘게 답 없음 = 「AI相談 停止中 — Teams 「MITSUNARI_LEENAI · D-00」で連絡してください」 (v0.49.6.16 R60 · 決定 #57 ①)');
ev('closeModal()');

/* ══════════ R3 — 急ぎで依頼 · 改善依頼 (理由 1 行 · urgentPut · improvePut · 門番 guardUrg · 新しいファイルだけ) ══════════ */
console.log('R3 急ぎで依頼 · 改善依頼');
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,a);
{ const d8='20261201';
  eq([DOC.urgNext([],d8),DOC.urgNext(['20261201_001.json','20261201_007.json','20261130_009.json','x.json'],d8)],[1,8],'번호 = 그날 최대 + 1');
  eq([DOC.urgPath('urgent',d8,3),DOC.urgPath('improve',d8,12)],['古紙/-. AI 活用/D-00/_actions/urgent/20261201_003.json','古紙/-. AI 活用/D-00/_actions/improve/20261201_012.json'],'경로 = _actions/urgent · improve/{yyyymmdd}_{nnn}.json');
  const u=DOC.urgMake({kind:'urgent',no:3,ms:Date.UTC(2026,11,1,1,0,0),who:'a@example.test',iv:'tst-01',reason:' 今日 CUT \n の S/I ',question:'Q',card:{iv:'TST-01',x:{deep:1}}});
  ok(u.schema==='d00_urgent/1'&&u.kind==='urgent_request'&&u.no===3&&u.iv==='TST-01'&&u.reason==='今日 CUT の S/I'&&u.at==='2026-12-01T10:00:00+09:00'&&!('x' in u.card)&&/✦/.test(u.powered),'urgMake (1 줄 이유 · 판 · 시각 JST · card 얕게)',u);
  const P=DOC.urgPath('urgent',d8,3), J=JSON.stringify(u);
  ok(DOC.guardUrg(P,J,'urgent')==='urgent','문지기 통과 (urgent)');
  const bad=[[DOC.urgPath('improve',d8,3),J,'improve','종류 다름 (improve 칸에 urgent)'],[P,J,'improve','want 다름'],[DOC.urgPath('urgent',d8,4),J,'urgent','번호 ≠ 이름'],
    [P,JSON.stringify(Object.assign({},u,{reason:''})),'urgent','이유 없음'],[P,JSON.stringify(Object.assign({},u,{reason:'a\nb'})),'urgent','이유 2 줄'],[P,JSON.stringify(Object.assign({},u,{reason:'x'.repeat(201)})),'urgent','이유 200 자 넘음'],
    [P,'not json','urgent','JSON 아님'],[P,JSON.stringify(Object.assign({},u,{card:[1]})),'urgent','card 목록'],[P,'x'.repeat(70000),'urgent','64 KB'],
    ['古紙/-. AI 活用/D-00/_actions/ask/2026-12-01/x.json',J,'urgent','ask/ 칸'],['古紙/-. AI 活用/D-00/doc_tool/urgent/20261201_003.json',J,'urgent','doc_tool/'],
    ['HANNYU_TOOL/_actions/urgent/20261201_003.json',J,'urgent','C-01 _actions'],['古紙/-. AI 活用/D-00/_actions/urgent/../doc_tool/20261201_003.json',J,'urgent','..'],[DOC.urgPath('urgent',d8,3)+'x',J,'urgent','이름 꼴']];
  bad.forEach(b=>{ let e=''; try{ DOC.guardUrg(b[0],b[1],b[2]); }catch(x){ e=x.message; } ok(!!e,'문지기 거부 — '+b[3],e); });
  ok(/^async function urgentPut\(p, body(?:, type)?\)\{ const kind=DOC\.guardUrg\(p, body, 'urgent'\); const r=await graphFetch\([^\n]*conflictBehavior=fail',\{method:'PUT'/m.test(HTML)&&/^async function improvePut\(p, body(?:, type)?\)\{ const kind=DOC\.guardUrg\(p, body, 'improve'\); const r=await graphFetch\([^\n]*conflictBehavior=fail',\{method:'PUT'/m.test(HTML),'urgentPut · improvePut = 첫 줄에 문지기 · 새 파일만 (v0.49.1: 그림 = type)'); }
{ const w2=await X.page(W,{first:true, ls:{doc_tool_who:'all'}}), d2=w2.document, e2=s=>w2.eval(s); e2('DOC.V48.POLL_MS=30');
  const hb2=w2.__btns.find(b=>b.label==='AI相談'); const urgPuts=()=>W.writes.filter(x=>x.method==='PUT'&&/_actions\/(?:urgent|improve)\//.test(decodeURIComponent(x.url)));
  const n0=urgPuts().length, wq=W.writes.length;
  hb2.onClick(); await X.sleep(5); d2.getElementById('dtAskQ').value='S/I が開けません';
  d2.getElementById('dtAskUrgent').click(); await X.sleep(5);
  ok(/今日中に必要な時/.test(d2.getElementById('dtUrgBox').textContent)&&d2.getElementById('dtUrgReason'),'急ぎで依頼 → 이유 칸 · 안내 (今日中 · CUT 当日 · 画面が止まる)');
  d2.getElementById('dtUrgGo').click(); await X.sleep(5);
  ok(/理由を 1 行で/.test(d2.getElementById('dtUrgSt').textContent)&&W.writes.length===wq,'이유 없음 = 보내지 않음 (쓰기 0)');
  d2.getElementById('dtUrgReason').value='今日 CUT の S/I が開けない'; d2.getElementById('dtUrgGo').click();
  await X.until(()=>urgPuts().length===n0+1);
  const p1=urgPuts()[n0], u1=decodeURIComponent(p1.url), b1=JSON.parse(typeof p1.body==='string'?p1.body:await p1.body.text()), day8=DOC.urgDay8(Date.now());
  ok(u1.indexOf('/root:/古紙/-. AI 活用/D-00/_actions/urgent/'+day8+'_'+String(b1.no).padStart(3,'0')+'.json:/content?@microsoft.graph.conflictBehavior=fail')>0,'PUT = _actions/urgent/{今日}_{nnn}.json · 새 파일만',u1);
  ok(b1.kind==='urgent_request'&&b1.reason==='今日 CUT の S/I が開けない'&&b1.question==='S/I が開けません'&&b1.who==='tester@example.test'&&/^0\.4[89](?:\.\d+){0,2}$/.test(b1.tool_version)&&b1.source==='screen','급한 의뢰 JSON (이유 · 질문 · 누가 · 판)',b1);
  await X.until(()=>/急ぎ依頼を受け付けました/.test(d2.getElementById('dtUrgSt').textContent));
  ok(/管理者が確認します/.test(d2.getElementById('dtUrgSt').textContent),'「急ぎ依頼を受け付けました（No.…）。管理者が確認します。」');
  /* 改善依頼 — 같은 번호가 이미 있으면 (409) 다음 번호 */
  const pf0=W.putFail; W.putFail=u=>/_actions\/improve\/\d{8}_001\.json/.test(u)?409:(pf0?pf0(u):0);
  d2.getElementById('dtAskImprove').click(); await X.sleep(5);
  ok(/1 日以上/.test(d2.getElementById('dtUrgBox').textContent),'改善依頼 → 안내 (1 日以上)');
  d2.getElementById('dtUrgReason').value='表示が分かりにくい'; d2.getElementById('dtUrgGo').click();
  await X.until(()=>urgPuts().length>=n0+2);
  const p2=urgPuts()[urgPuts().length-1], b2=JSON.parse(typeof p2.body==='string'?p2.body:await p2.body.text());
  ok(/_actions\/improve\//.test(decodeURIComponent(p2.url))&&b2.kind==='improve_request'&&b2.no>=2,'改善依頼 = _actions/improve/ · 번호 2 부터 (001 있음)',{url:decodeURIComponent(p2.url),no:b2.no});
  ok(W.writes.slice(wq).every(x=>x.method==='PUT'&&/_actions\/(?:urgent|improve)\//.test(decodeURIComponent(x.url))),'의뢰 흐름의 쓰기 = _actions/urgent · improve 만');
  const wE2=W.writes.length; let rj=''; await e2("urgentPut('古紙/-. AI 活用/D-00/doc_tool/x.json','{}')").catch(e=>{ rj=e.message; });
  let rj2=''; await e2("improvePut(DOC.urgPath('urgent','20261201',9), JSON.stringify(DOC.urgMake({kind:'urgent',no:9,reason:'x'})))").catch(e=>{ rj2=e.message; });
  ok(/依頼の場所ではありません/.test(rj)&&/依頼の種類が違います/.test(rj2)&&W.writes.length===wE2,'urgentPut → doc_tool = 거부 · improvePut → urgent/ = 거부 · 쓰기 0',[rj,rj2]);
  W.putFail=pf0; e2('closeModal()'); }
console.log((fail?'FAIL':'PASS')+' v48 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })().catch(e=>{ console.log('FAIL v48 —',e&&e.stack||e); process.exit(1); });
