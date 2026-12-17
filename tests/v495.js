/* v0.49.5 시험 (지시서 D-00 R26 · 결정 #20 · #21) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v495.js [html]
   呈示期限 = min(船積日 + L/C 48 の日数 (無ければ 21 日 · UCP 14(c)) , 31D) · 休日でも延ばさない · 31D が休日 = 前の営業日 · 社内期限 = −2 営業日
   (a) 48 「21 DAYS AFTER THE DATE OF SHIPMENT」 → 21 (b) 48 = 10 日 → 黄 (c) 48 なし → 21 · 「48 なし」 (d) 31D が先 → 31D (e) 土日 · 休日でも延ばさない
   (f) 社内期限 = −2 営業日 (休日を飛ばす) (g) 予定 (ETD) → 確定 (On Board) (h) FD送付日 ✓ · △ · ✗ (i) T/T = 表示 0 (j) K1 ~ K6 (FD タブ · L/C タブ · 日本語)
   함수 비교 (v0.49.4.2 7d5bb82 ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r28').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.5.1 (R28): R28 바뀜 되돌린 꼴 */
const X=require('./fake'), R=require('./r26');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','7d5bb82:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.5<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.5'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.5 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.4.2 + R26 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.4.2 7d5bb82 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|return |document\.|window\.|S\.|\}\)|<\/script)/.test(t)) break; } m[x[2]]=L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['fdTabHtml','lcSumHtml','loadAll','reqHtml','todoOf'],'바뀐 함수 = FD 탭 맨 위 (fdTabHtml) · 읽기 (loadAll) · 要点 (reqHtml) · L/C 탭 표 (lcSumHtml) · 次にやること 기한 (todoOf) 만');
  eq(added,['bsub','pres48Parse','presApply','presCalc','presDay','presFdHtml','presInfo','presJudge','presLoad','presLoadAll','presPeriod','presPoint','presPts','presTr','presView','prevBday'],'새 함수 = 呈示期限 (doc-core 계산 · 판정 · 앱 읽기 · 표시)'); eq(gone,[],'없어진 함수 0');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','ptMergeTsAuto','saveLog','saveRemember','saveDupLog','autoUndo','askPut','urgentPut','improvePut','insHoldPut','aclRerun','aclCompareOne','todoRow','todoGroup','whenLabel','badd','lcSumLoad','readLcJson','lcTextOf','lcPoints'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 …) + 판정 (todoRow · todoGroup · whenLabel · badd · lcPoints) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  const nl=(k)=>{ const a=A[k].split('\n'), b=B[k].split('\n'); return {add:b.filter(l=>a.indexOf(l)<0), del:a.filter(l=>b.indexOf(l)<0)}; };
  { const d=nl('todoOf'); ok(d.add.length===2&&d.del.length===1&&/DOC\.presApply\(row, x, presOf\(/.test(d.add[0])&&d.add[1].indexOf(d.del[0].replace('  if(!row) return null; ',''))>=0,'todoOf = presApply 1 줄 + 빨강 (presRed) 만',d); }
  { const d=nl('fdTabHtml'); ok(d.add.length===1&&d.del.length===1&&d.add[0].replace(".replace(/^<section class=\"dt-card dt-panel\" style=\"gap:12px\">/, m=>m+presFdHtml(r))",'')===d.del[0],'fdTabHtml = 맨 위에 presFdHtml 만',d); }
  { const d=nl('reqHtml'); ok(d.add.length===1&&d.del.length===1&&/presPts\(DOC\.lcPoints\(q, R\.rec\), R\)/.test(d.add[0]),'reqHtml = 要点 표에 呈示期間 1 줄',d); }
  { const d=nl('loadAll'); ok(d.add.length===1&&d.del.length===0&&/presLoadAll\(seq\)/.test(d.add[0]),'loadAll = presLoadAll 1 줄 (읽기만)',d); }
  ok(!HG.test(JSON.stringify(DOC.V495,(k,v)=>v instanceof RegExp?String(v):v)),'V495 글자 한글 0 (K4)'); }
else ok(false,'git 기록 없음 (7d5bb82)');

console.log('(a) (b) (c) 48 읽기 (presPeriod · 가짜 L/C 원문)');
const LCN=(p48)=>'DOCUMENTARY CREDIT NUMBER :20\nTESTLC001\nDATE AND PLACE OF EXPIRY :31D\n270131 IN JAPAN\nLATEST DATE OF SHIPMENT :44C\n261231\n'+(p48?'PERIOD FOR PRESENTATION :48\n'+p48+'\n':'')+'CONFIRMATION INSTRUCTIONS :49\nWITHOUT\n';
{ const a=DOC.presPeriod(LCN('21 DAYS AFTER THE DATE OF SHIPMENT')); ok(a.src==='48'&&a.n===21&&a.ok,'(a) 통지서 꼴 「… :48」 21 DAYS AFTER THE DATE OF SHIPMENT → 21',a);
  const b=DOC.presPeriod(LCN('10 DAYS AFTER B/L DATE')); ok(b.n===10&&b.ok,'(b) 10 日',b); const bi=DOC.presInfo({expiry_date:'2027-01-31',latest_shipment:'2026-12-31'},LCN('10 DAYS AFTER B/L DATE'));
  ok(bi.warn.length===1&&/短い（10 日）/.test(bi.warn[0])&&DOC.presPoint(bi).v==='船積後 10 日（L/C 48）'&&!!DOC.presPoint(bi).warn,'(b) N ≤ 14 = 黄 (이유 1 줄)',bi);
  const c=DOC.presPeriod(LCN('')); ok(c.src==='none'&&c.n===21&&c.ok,'(c) 48 なし → 21 (UCP 14(c))',c); eq(DOC.presPoint(DOC.presInfo({expiry_date:'2027-01-31',latest_shipment:'2026-12-31'},LCN(''))).v,'船積後 21 日（48 なし · UCP）','(c) 「48 なし · UCP」');
  eq(DOC.presInfo({expiry_date:'2027-01-31',latest_shipment:'2026-12-31'},LCN('')).warn,[],'(c) 21 日 · 31D 여유 = 黄 0');
  const M=t=>DOC.presPeriod(':20: DOCUMENTARY CREDIT NUMBER = TESTLC001\n:48: PERIOD FOR PRE IN DAYS = '+t+'\n:49: CONFIRMATION INSTRUCTIONS = WITHOUT\n');
  eq(['14/AFTER SHIPMENT DATE','21/DAYS AFTER B/L DATE','007','021','05/ DAYS SINCE THE BILL OF LADING DATE','10'].map(t=>[M(t).n,M(t).ok]),[[14,true],[21,true],[7,true],[21,true],[5,true],[10,true]],'읽기 머리 꼴 「:48: … = 값」 (실제 꼴 6 가지 · 앞 0 · 슬래시)');
  const mt=DOC.presPeriod(':20:TESTLC001\n:48:14/AFTER SHIPMENT DATE\n'); ok(mt.n===14&&mt.ok,'MT 꼴 「:48:14/…」',mt);
  const u=DOC.presInfo({},LCN('21 DAYS AFTER INVOICE DATE')); ok(!u.ok&&u.warn.indexOf(DOC.V495.UNREAD)>=0&&/48 を読めない/.test(DOC.presPoint(u).v)&&DOC.presCalc(u,'2026-12-10')===null,'기준일이 船積 · B/L 아님 = 「48 を読めない — 原文を確認」 노랑 · 계산 안 함',u);
  const w=DOC.presInfo({},'47A: ADDITIONAL CONDITIONS\n10. PERIOD FOR PRESENTATION IN DAYS: WITHIN 10 WORKING DAYS AFTER SHIPMENT DATE BUT WITHIN THE VALIDITY OF THE CREDIT.\n');
  ok(w.src==='47A'&&w.n===10&&w.work&&w.warn.some(x=>/営業日の指定/.test(x))&&DOC.presCalc(w,'2026-12-01').due==='2026-12-11','48 없고 47A 에 「10 WORKING DAYS」 = 暦日 10 (먼저 오는 쪽) + 노랑 「原文を確認」',w);
  const w2=DOC.presPeriod('[47A-19] 19.FIELD 48 (PERIOD FOR PRESENTATION IN DAYS) : WITHIN 15 DAYS AFTER BL DATE\n'); ok(w2.src==='47A'&&w2.n===15&&w2.ok,'47A 「FIELD 48 (…) : WITHIN 15 DAYS AFTER BL DATE」',w2);
  ok(DOC.presPeriod(':48: PERIOD FOR PRE IN DAYS = 7\n[47A-1] PERIOD FOR PRESENTATION: WITHIN 21 DAYS AFTER SHIPMENT DATE\n').n===7,'48 이 있으면 48 먼저'); }

console.log('31D · 44C 날짜 (presDay)');
eq(['2026-12-31','261231','DEC 31, 2026','APR  5, 2026,IN JAPAN','31 DEC 2026','','ABC'].map(DOC.presDay),['2026-12-31','2026-12-31','2026-12-31','2026-04-05','2026-12-31','',''],'날짜 꼴 5 가지 · 못 읽음 = 빈칸');
eq(DOC.presInfo({},':31D: DATE AND PLACE OF EXPIRY = JAN 22, 2027,JAPAN\n:44C: LATEST DATE OF SHIPMENT = DEC 15, 2026\n').exp,'2027-01-22','읽기 기록 없음 → 원문 :31D');

console.log('(d) (e) (f) 계산 (presCalc · 휴일 = TODO_RULES.HOLIDAYS)');
{ const I=(n,exp)=>({n, ok:true, exp:exp||''});
  eq(DOC.presCalc(I(21,'2027-01-31'),'2026-12-01'),{base:'2026-12-01',n:21,due:'2026-12-22',by:'48',shanai:'2026-12-18'},'기본: 12/1 + 21 = 12/22 (화) · 社内 = 2 営業日 前 12/18 (금)');
  eq(DOC.presCalc(I(21,'2026-12-27'),'2026-12-10'),{base:'2026-12-10',n:21,due:'2026-12-25',by:'31D',shanai:'2026-12-23'},'(d) 31D (12/27 일요일) 가 먼저 → 앞 영업일 12/25 · 31D');
  eq(DOC.presCalc(I(21,'2027-01-31'),'2026-12-05').due,'2026-12-26','(e) 12/5 + 21 = 12/26 토요일 → 그대로 (늘리지 않음 · UCP 29(a) 안 씀)');
  eq(DOC.presCalc(I(21,'2027-01-31'),'2026-12-10').due,'2026-12-31','(e) 12/31 (휴일) → 그대로');
  eq(DOC.presCalc(I(25,'2027-01-31'),'2026-12-10'),{base:'2026-12-10',n:25,due:'2027-01-04',by:'48',shanai:'2026-12-29'},'(f) 1/4 (월) 의 2 営業日 前 = 1/1 · 12/31 휴일 건너 12/29');
  eq(DOC.bsub('2026-12-14',2),'2026-12-10','(f) bsub 월 → 앞 목 (토 · 일 건너뜀)');
  ok(DOC.presCalc(I(21,''),'2026-12-01').due==='2026-12-22','31D 모름 = 48 만'); ok(DOC.presCalc(I(21,''),'')===null&&DOC.presCalc(null,'2026-12-01')===null,'기준일 없음 · L/C 없음 = null'); }

console.log('(g) (h) (i) FD 탭 줄 (presView)');
{ const I=DOC.presInfo({expiry_date:'2027-01-31',latest_shipment:'2026-12-31'},LCN('21 DAYS AFTER SHIPMENT'));
  const g1=DOC.presView(I,{pay:'LC', etd:'2026-12-10', blDate:'', blT:null, fdDate:'', today:'2026-12-08'});
  eq(g1.line,'呈示期限（予定）12/31（ETD + 21 日 · 社内 12/29）','(g) On Board 전 = 予定 (ETD + N 日)'); ok(!g1.fixed&&g1.color==='ok','(g) 予定 · 색 보통 (社内까지 21 일)',g1);
  const g2=DOC.presView(I,{pay:'LC', etd:'2026-12-10', blDate:'2026-12-12', blT:Date.parse('2026-12-13T09:00:00Z'), fdDate:'', today:'2026-12-28'});
  eq(g2.line,'呈示期限 1/02（あと 5 日 · 社内 12/29）','(g) On Board 확정 = B/L date 12/12 + 21 → 1/02 (토 · 늘리지 않음) · 社内 12/29'); ok(g2.fixed&&g2.color==='ng','(g) 社内 1 일 전 = 빨강',g2);
  eq(['2026-12-23','2026-12-24','2026-12-27','2026-12-28','2027-01-05'].map(d=>DOC.presView(I,{pay:'LC', blDate:'2026-12-12', blT:1, today:d}).color),['ok','note','ng','ng','ng'],'색: 社内 6 일 전 보통 · 5 일 전 노랑 · 2 일 전 · 지남 빨강');
  const C=DOC.presCalc(I,'2026-12-12');
  eq(['2026-12-29','2026-12-30','2027-01-02','2027-01-03'].map(f=>DOC.presJudge(C,f)),['ok','near','near','ng'],'(h) FD送付日 ≤ 社内 ✓ · ≤ 呈示期限 △ · 넘음 ✗');
  const h3=DOC.presView(I,{pay:'LC', blDate:'2026-12-12', blT:1, fdDate:'2027-01-03', today:'2027-01-03'}); ok(h3.judge==='ng'&&h3.jline==='✗ FD送付日 1/03 — 呈示期限を過ぎています — 銀行に確認'&&h3.color==='ng','(h) ✗ 문구 「呈示期限を過ぎています — 銀行に確認」',h3);
  ok(/^△ /.test(DOC.presView(I,{pay:'LC', blDate:'2026-12-12', blT:1, fdDate:'2026-12-30', today:'2026-12-30'}).jline),'(h) △ ぎりぎり');
  ok(DOC.presView(I,{pay:'TT', etd:'2026-12-10'})===null&&DOC.presView(I,{pay:'DP', etd:'2026-12-10'})===null,'(i) T/T · D/P = 표시 0'); }

console.log('Part ③ 次にやること FD 줄 기한 (presApply)');
{ const T18=d=>Date.parse(d+'T18:00:00Z'), I=n=>DOC.presInfo({expiry_date:'2027-01-31'},LCN(n+' DAYS AFTER SHIPMENT'));
  const row=()=>({gkey:'fdlc', stage:8, due:T18('2026-12-14'), why:'B/L date 12/10 確定 · L/C', blDay:'2026-12-11', fdToday:true});
  const a=DOC.presApply(row(),{pay:'LC', blDate:'2026-12-10'},I(21),Date.parse('2026-12-11T10:00:00Z')); ok(a.due===T18('2026-12-14')&&/呈示期限 12\/31（社内 12\/29）$/.test(a.why)&&!a.presRed,'FD 기한 (12/14) 이 社内 (12/29) 보다 먼저 → 그대로 · 이유에 呈示期限',a);
  const b=DOC.presApply(row(),{pay:'LC', blDate:'2026-12-10'},I(3),Date.parse('2026-12-11T10:00:00Z')); ok(b.due===T18('2026-12-10')&&b.presRed&&b.pres.due==='2026-12-13','짧은 48 (3 日) → 社内 12/10 18:00 = 기한 · 2 日 전 이내 = 빨강',b);
  ok(DOC.todoGroup(b,Date.parse('2026-12-11T10:00:00Z'))==='late','기한 지남 = 기존 색 규칙 (late)');
  const c=DOC.presApply(row(),{pay:'TT', blDate:'2026-12-10'},I(3),0); eq(c,row(),'(i) T/T = 그대로');
  eq(DOC.presApply(Object.assign(row(),{gkey:'acl'}),{pay:'LC', blDate:'2026-12-10'},I(3),0).due,T18('2026-12-14'),'FD 단계 밖 = 그대로');
  eq(DOC.presApply(row(),{pay:'LC', blDate:'2026-12-10'},null,0),row(),'L/C 를 아직 못 읽음 = 그대로');
  eq(DOC.presApply(row(),{pay:'LC', blDate:'2026-12-10'},DOC.presInfo({},LCN('21 DAYS AFTER INVOICE DATE')),0),row(),'48 을 못 읽음 = 그대로 (FD 기한)'); }

/* ── 화면 (가짜 세계 · jsdom) ── */
console.log('화면 — 가짜 세계 (L/C 계약 · 원문 _text · 48 = 10 日)');
const TXT='古紙/LC/_READ/_text/LRS-2611AA1.txt';
const mkW=()=>{ const W=X.world(); const rd=JSON.parse(W.content['古紙/LC/_READ/LRS-2611AA1.json']); rd.source.lc_text=TXT; rd.expiry_date='2027-01-31'; rd.latest_shipment='2026-12-31';
  rd.schema='lc_read/2'; rd.doc_requirements={clauses:[], rows:[{id:'R001',source:':31D',topic:'tag:31D',ja:'有効期限',expect:'2027-01-31',quote:':31D: 270131'}]};
  W.content['古紙/LC/_READ/LRS-2611AA1.json']=JSON.stringify(rd); W.content[TXT]=LCN('10 DAYS AFTER B/L DATE'); return W; };
const IVL=X.world().bookings[0].cr49f_invoice_no, IVT=X.world().bookings[2].cr49f_invoice_no;
const openTab=async(w,iv,tab)=>{ w.eval("openIv('"+iv+"','"+tab+"')"); await X.until(()=>w.eval('S.curTab')===tab&&!!w.document.getElementById('dtIvBody'),15000).catch(()=>{}); await X.sleep(200); };
{ const W=mkW(); const w=await X.page(W,{first:true, email:'boss@example.test', ls:{doc_tool_who:'all'}});
  await X.until(()=>w.eval('S.bk.length>0&&!!S.lcFiles'),20000).catch(()=>{});
  await openTab(w,IVL,'fd'); await X.until(()=>/呈示期限/.test((w.document.getElementById('dtIvBody')||{}).textContent||''),8000).catch(()=>{});
  const body=w.document.getElementById('dtIvBody'), t=body?body.textContent:'', h=body?body.innerHTML:'';
  ok(/呈示期限（予定）\d{1,2}\/\d{2}（ETD \+ 10 日 · 社内 \d{1,2}\/\d{2}）/.test(t),'(g) 화면 FD 탭 맨 위 = 呈示期限（予定）(ETD + 10 日 · 社内)',t.slice(0,300));
  ok(t.indexOf('呈示期間が短い（10 日）')>=0,'(b) 화면 노랑 이유 1 줄');
  const sec=body&&body.querySelector('section'); const f0=sec&&sec.firstElementChild, f1=f0&&f0.id==='ps96'?f0.nextElementSibling:f0;   /* v0.49.6.56 (R96T): 맨 위 = 「ミツナリ確認」 카드 (L/C) → 그 다음 */ ok(!!f1&&f1.classList.contains('v495-pres'),'FD 탭 맨 위 1 줄 (section 첫 칸 · ミツナリ確認 다음)');
  ok(!HG.test(t),'K4 한글 0 (FD 탭)'); ok(!K3.test(t.replace(/FD_DATA/g,'')),'K3 내부 글자 0',t.match(K3)); ok(!/font-size:(?:[0-9]|1[01])(?:\.\d+)?px/.test((h.match(/<div class="v495-pres"[\s\S]*?<\/div><\/div>/)||[''])[0]),'K6 12 px 미만 0');
  /* (i) T/T 계약 = 표시 0 */
  await openTab(w,IVT,'fd'); const tT=(w.document.getElementById('dtIvBody')||{}).textContent||''; ok(!!tT&&!/呈示/.test(tT),'(i) 화면 T/T 계약 FD 탭 = 呈示 0');
  /* L/C 탭 표 */
  const ctId=w.eval("S.bk.find(b=>b.cr49f_invoice_no==='"+IVL+"')._cr49f_sale_contract_id_value"); w.eval("openCt('"+ctId+"','lc')"); await X.until(()=>/呈示期間 \(48\)/.test(w.document.body.textContent)&&/船積後 10 日/.test(w.document.body.textContent),8000).catch(()=>{});
  const tl=w.document.body.textContent; ok(/呈示期間 \(48\)船積後 10 日（L\/C 48）呈示期間が短い（10 日）/.test(tl),'Part ① L/C 탭 표 = 呈示期間 (48) · 黄 이유',(tl.match(/有効期限[\s\S]{0,120}/)||[''])[0]);
  /* S/I 탭 「この L/C の要点」 — 有効期限 다음 */
  w.eval("openCt('"+ctId+"','si')"); await X.until(()=>/この L\/C の要点/.test(w.document.body.textContent)&&/呈示期間/.test((w.document.querySelector('.v474-pts')||{}).textContent||''),10000).catch(()=>{});
  const pts=[...w.document.querySelectorAll('.v474-pts th')].map(x=>x.textContent); const ie=pts.indexOf('有効期限');
  ok(ie>=0&&pts[ie+1]==='呈示期間','Part ① 「この L/C の要点」 = 有効期限 다음 줄 呈示期間',pts);
  const tp=(w.document.querySelector('.v474-pts')||{}).textContent||''; ok(/船積後 10 日（L\/C 48）/.test(tp)&&/呈示期間が短い（10 日）/.test(tp)&&!HG.test(tp),'要点 = 「船積後 10 日（L/C 48）」 + 노랑 이유 · 한글 0',tp.slice(0,300));
  ok(W.writes.filter(x=>/PUT|POST|PATCH|DELETE/.test(x.method)&&decodeURIComponent(x.url).indexOf('D-00/doc_tool/fd/')<0).length===0&&!(W.mailWrites||[]).length,'쓰기 0 · 메일 · 下書き 0 (읽기만 · doc_tool/fd/ = 기존 v0.22 「FD 탭을 열면 결과 기록」 그대로)',W.writes.map(x=>x.method+' '+decodeURIComponent(x.url).slice(-160)));
  w.close(); }

console.log((fail?'❌':'✅')+' v495 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
