/* v0.47 시험 (지시서 THOR_47 · N123 ~ N125) — 가짜 거래처 (example.test · TEST) · 네트워크 없음 · 쓰기 0. node v47.js [html]
   V1 본선 · 컨테이너 · BKG 다름 = ✗ · V2 항구 (다른 항구 ✗ · 표기만 △) · V3 당사 서류의 B/L date ↔ On Board · V4 COMPASS B/L date ≠ B/L = ✗ + 今日やること
   V5 ETD 옆 「B/L · 計画」 표시 0 · Part ② S/I ↔ L/C 차이 = 今日やること (乙仲 下書き 0) · Part ③ 이어짐 꼴 3 가지 · v0.46 ↔ v0.47 바뀐 함수 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24c').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.0 (R24C · 決定 #29): Draft 근거 = 빨강 0 (v490.js) — 되돌린 꼴로 옛 시험 */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const HEAD='BILL OF LADING  B/L NO. TEST0001\nSHIPPER\nTEST SHIPPER CO\nCONSIGNEE\nTO ORDER\nNOTIFY PARTY\nTEST NOTIFY CO\n';
const BL=b=>DOC.blkDocText(HEAD+b), one=(txt,it)=>DOC.blkRun([it], BL(txt)).items[0];

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[789](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[789](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.47 (title · CFG) · 푸터');
ok(typeof DOC.blkV47==='function'&&typeof DOC.stageRank==='function'&&DOC.V47,'DOC 에 V47 · blkV47 · stageRank');

console.log('V1 (N123) 본선 · 컨테이너 · BKG 다름 = ✗');
{ const V={id:'vessel', cls:'C2', label:'本船', want:'OCEAN BAY'};
  const a=one('VESSEL OTHER SHIP V.001E\nPORT OF LOADING TOKYO', V);
  ok(a.ok===false&&a.minor===false&&a.why===DOC.V47.VESSEL.replace('{w}','OCEAN BAY'),'다른 배 = ✗ 「本船が違う（COMPASS …）」 (v0.46 = △)',a);
  ok(one('VESSEL OCEAN BAY V.001E\nPORT OF LOADING TOKYO', V).ok===true,'같은 배 (항차 V. 붙음) = ✓');
  const b=one('VESSEL OCEAN / BAY VOY 001E\nPORT OF LOADING TOKYO', V);
  ok(b.ok===true||(b.ok===false&&b.minor===true&&/^本船の表記が違う/.test(b.why)),'표기만 (/ · VOY · 띄어쓰기) = ✓ 또는 △ (✗ 아님)',b);
  const b2=DOC.blkV47([{id:'vessel', cls:'C2', want:'OCEAN BAY', ok:false, minor:true, compass:true, ai:{q:'M/V OCEAN SUN BAY 001E'}}], null)[0];
  ok(b2.ok===false&&b2.minor===true&&/^本船の表記が違う/.test(b2.why),'배 이름 낱말이 순서대로 가까이 (사이 1 낱말 · AI 인용) = △ 「本船の表記が違う」',b2);
  const b3=one('VESSEL BAY STAR\nSHIPPER TEST\nPORT OF LOADING TOKYO', V);
  ok(b3.ok===false&&b3.minor===false,'낱말이 흩어져 있거나 순서 다름 = ✗',b3);
  const c=one('CONTAINER TSTU0000002 SEAL ML0001', {id:'cn0', cls:'C2', label:'コンテナ TSTU0000001', want:'TSTU0000001', strict:true});
  ok(c.ok===false&&!c.minor&&c.why===DOC.V47.CN.replace('{w}','TSTU0000001'),'컨테이너 번호 다름 = ✗',c);
  const k=one('B/L NO TESTX9', {id:'bkg', cls:'C2', label:'BKG / B/L 番号', want:'TESTBL0001', alt:['TESTBK0001','TESTBL0001'], strict:true});
  ok(k.ok===false&&!k.minor&&/^BKG \/ B\/L 番号が違う（COMPASS TESTBL0001 \/ TESTBK0001）/.test(k.why),'BKG / B/L 번호 다름 = ✗',k);
  const s=one('SEAL JP362031', {id:'seal0', cls:'C2', label:'シール', want:'MLJP362031', strict:true});
  ok(s.ok===true&&s.note===DOC.V46.PREFIX.replace('{x}','ML'),'봉인 선사 접두어 ML = 같은 것 (그대로)',s);
  const e=one('SEAL JPF000001', {id:'seal0', cls:'C2', label:'シール', want:'JPE000001', strict:true});
  ok(e.ok===false&&e.minor===true,'봉인 다름 = v0.46 그대로 △ (지시서 범위 밖)',e);
  const ai=DOC.blkV47([{id:'vessel', cls:'C2', want:'TEST BAY', ok:false, minor:true, compass:true, why:'確認（COMPASS と違う）', ai:{q:'OTHER SHIP'}}], null)[0];
  ok(ai.ok===false&&ai.minor===false&&/^本船が違う/.test(ai.why),'AI (스캔) 결과에도 같은 규칙 = ✗',ai); }

console.log('V2 (N125 ①) 항구 — 다른 항구 ✗ · 표기만 △');
{ const P=(w,alt)=>({id:'pod', cls:'C2', label:'揚地 (POD)', want:w, alt:alt||[w]});
  const a=one('PORT OF DISCHARGE BUSAN, KOREA', P('HAIPHONG'));
  ok(a.ok===false&&!a.minor&&a.why===DOC.V47.PORT.replace('{w}','HAIPHONG'),'다른 항구 = ✗ 「港が違う」',a);
  ok(one('PORT OF DISCHARGE HAIPHONG PORT, VIETNAM', P('HAIPHONG')).ok===true,'같은 항구 (나라 이름 · PORT 붙음) = ✓');
  { const h=one('PORT OF DISCHARGE HAI PHONG, VIETNAM', P('HAIPHONG')); ok(h.ok===true||(h.ok===false&&h.minor===true&&/^港の表記が違う/.test(h.why)),'띄어쓰기만 (HAIPHONG ↔ HAI PHONG) = ✓ 또는 △ (실측 NVD 2 건 · ✗ 아님)',h); }
  const b=one('PORT OF LOADING TOKYO, JAPAN', {id:'pol', cls:'C2', label:'積地 (POL)', want:'TOKYO PORT'});
  ok(b.ok===false&&b.minor===true&&/^港の表記が違う/.test(b.why),'표기만 (TOKYO PORT ↔ TOKYO, JAPAN) = △ 「港の表記が違う」',b);
  ok(DOC.portCore('PORT OF OSAKA, JAPAN').join(' ')==='OSAKA'&&DOC.portCore('HO CHI MINH CITY, VIETNAM').join(' ')==='CHI MINH','portCore = 나라 · PORT · CITY 빼고 (3 자 이상)');
  /* FD チェック ③ */
  const T={IV:'PORT OF LOADING: TOKYO, JAPAN', PL:'FROM OSAKA JAPAN', BL:'PORT OF LOADING TOKYO PORT'};
  const x=DOC.fdcV47(DOC.fdcCross({pol:'TOKYO PORT'},T),T).find(i=>i.id==='x_pol');
  ok(x&&x.ok===false&&x.minor===false&&/^港が違う/.test(x.why),'FD — 다른 항구 쓴 서류 (PL = OSAKA) 가 있으면 ✗',x);
  const T2={IV:'PORT OF LOADING: TOKYO, JAPAN', PL:'TOKYO', BL:'PORT OF LOADING TOKYO PORT'};
  const y=DOC.fdcV47(DOC.fdcCross({pol:'TOKYO PORT'},T2),T2).find(i=>i.id==='x_pol');
  ok(y&&y.ok===false&&y.minor===true&&/^港の表記が違う/.test(y.why),'FD — 표기만 다름 = △',y);
  ok(/DOC\.fdcV47\(cross, T\)/.test(HTML),'fdcRun 이 fdcV47 을 부름'); }

console.log('V3 (N125 ②) 당사 서류의 B/L date ↔ B/L On Board');
{ ok(DOC.blOnBoardIn('SHIPPED ON BOARD\nDATE: 15 OCT 2026 BY TEST')==='2026-10-15'&&DOC.blOnBoardIn('LADEN ON BOARD THE VESSEL OCT. 3, 2026')==='2026-10-03'&&DOC.blOnBoardIn('ON BOARD DATE 2026/10/09')==='2026-10-09'&&DOC.blOnBoardIn('NO DATE HERE')==='','blOnBoardIn — 3 가지 날짜 꼴 · 없음 = 빈칸');
  ok(DOC.firstDate('PLACE 2026-10-20 AND 15 OCT 2026')==='2026-10-20','firstDate = 글에서 맨 앞 날짜');
  const T={IV:'INVOICE NO TEST-01  B/L DATE: 15 OCT 2026', PL:'SHIPMENT DATE: OCT 12, 2026', CO:'NOTHING'};
  const r=DOC.fdcBlDates(T,'2026-10-15'), iv=r.find(i=>i.id==='x_bldate_IV'), pl=r.find(i=>i.id==='x_bldate_PL');
  ok(iv&&iv.ok===true,'IV 의 B/L DATE = On Board = ✓',iv);
  ok(pl&&pl.ok===false&&!pl.minor&&/^B\/L date が違う/.test(pl.why)&&/10\/12/.test(pl.why),'PL 의 SHIPMENT DATE 다름 = ✗',pl);
  ok(!r.find(i=>i.id==='x_bldate_CO'),'날짜 없는 서류 = 항목 없음');
  ok(DOC.fdcBlDates(T,'').length===0,'On Board 모름 = 항목 0');
  ok(!DOC.fdcBlDates({INS:'B/L DATE: 01 OCT 2026'},'2026-10-15').length,'보험증 = 여기서 안 봄 (N110 그대로)'); }

console.log('V4 (N125 ③) COMPASS B/L date ≠ B/L = ✗ + 今日やること');
{ const it={id:'bldate', cls:'C2', label:'B/L date（COMPASS）', want:'2026-10-14', bldate:true};
  const a=one('SHIPPED ON BOARD 15 OCT 2026', it);
  ok(a.ok===false&&!a.minor&&a.why===DOC.V47.BLDATE.replace('{c}','10/14').replace('{b}','10/15')&&a.near==='2026-10-15','다름 = ✗ 「COMPASS の B/L date が違う（COMPASS 10/14 · B/L 10/15）」',a);
  ok(one('SHIPPED ON BOARD 14 OCT 2026', it).ok===true,'같음 = ✓');
  ok(one('NO ON BOARD NOTATION', it).ok===null,'On Board 없음 (Draft 전 등) = 판정 없음');
  ok(one('SHIPPED ON BOARD 06 JUL 2023', it).ok===null,'45 일 넘게 떨어진 날짜 (FRT MEMO 의 옛 날짜 등) = B/L date 아님 → 판정 없음');
  ok(/\.map\(k=>row\.cells\[k\]\)\[0\]; if\(cell&&/.test(HTML),'今日やること = 가장 나중 단계 칸의 날짜만 (나중 원본이 스캔이면 옛 Draft 날짜로 안 띄움)');
  ok(/if\(b\.crcf9_bl_etd\) add\(\{id:'bldate'/.test(HTML)&&/filter\(r=>!r\.bldate\)/.test(HTML),'blkItems 에 bldate 항목 · AI 에는 안 물음');
  const f=DOC.fdcBlDateCompass('2026-10-15','2026-10-14T00:00:00Z')[0];
  ok(f&&f.key==='bldate'&&f.ok===false&&f.near==='2026-10-15','FD チェック 도 같은 鎖 행 (bldate) · near = B/L date',f);
  ok(DOC.fdcBlDateCompass('','2026-10-14').length===0&&DOC.fdcBlDateCompass('2026-10-15','').length===0,'둘 중 하나 없음 = 항목 0');
  const x={iv:'NTE2699-01', blDateFix:{b:'2026-10-15', c:'2026-10-14'}};
  const rows=DOC.todoExtra(x, new Date('2026-12-01T09:00:00+09:00')), r=rows.find(o=>/^COMPASS の B\/L date を直す/.test(o.what));
  ok(r&&r.what==='COMPASS の B/L date を直す（B/L: 10/15）'&&r.red===true,'今日やること 「COMPASS の B/L date を直す（B/L: MM/DD）」 빨강',rows);
  ok(/async function chainActiveLoad\(seq\)/.test(HTML)&&/await chainActiveLoad\(seq\)/.test(HTML)&&/x\.blDateFix=\{b:cell\.near, c:cb\}/.test(HTML),'처음 읽을 때 진행 중 Invoice 의 鎖 → 今 COMPASS 값과 다르면 줄 (COMPASS 고치면 사라짐)');
  ok(!/crcf9_bl_etd['"]?\s*:/.test(HTML.match(/async function chainActiveLoad[\s\S]*?\n\}/)[0]),'COMPASS 쓰기 0 (읽기만)'); }

console.log('V5 (N125 ④) ETD 옆 「B/L · 計画 MM/DD」 = 안 보임');
{ ok(!/etdOtherLabel\(x\.b\)/.test(HTML)&&!/DOC\.etdOther\(b\)\?' \('/.test(HTML),'표 · 오른쪽 패널 둘 다 표시 0'); }

console.log('Part ② (N124) S/I ↔ L/C 차이 = 今日やること');
{ const res={verdict:'相違あり', items:[
    {group:'S/I 文面', key:'marks', label:'Marks', status:'DIFF', expected:'A', actual:'B'},
    {group:'L/C', key:'lc:goods', label:'品名 (45A)', status:'DIFF', expected:'OLD CORRUGATED CARTON', actual:'OCC'},
    {group:'L/C', key:'lc:shipment', label:'船積期限 (44C)', status:'DIFF', expected:'2026-10-15', actual:'2026-10-17'},
    {group:'L/C', key:'lc:amount', label:'金額', status:'DIFF', expected:'1000', actual:'1000', allowed:true}]};
  const d=DOC.siLcDiffs(res);
  ok(d.length===2&&d[0].key==='lc:shipment'&&d[0].label==='船積期限'&&d[0].lc==='2026-10-15'&&d[0].si==='2026-10-17'&&d[1].key==='lc:goods','L/C 군만 · 허용 제외 · 44C 먼저 · 라벨 괄호 떼기',d);
  const now=new Date('2026-12-01T09:00:00+09:00'), rows=DOC.todoExtra({iv:'NTE2699-01', siLc:d}, now).filter(o=>/^S\/I が L\/C と違う/.test(o.what));
  ok(rows.length===1&&rows[0].what==='S/I が L/C と違う — 確認（船積期限 · 品名）'&&rows[0].why==='船積期限: L/C 「2026-10-15」 · S/I 「2026-10-17」 · ほか 1'&&rows[0].red===true,'1 Invoice 1 줄 · 항목 · L/C 인용 · S/I 값',rows);
  ok(DOC.todoExtra({iv:'NTE2699-01', siLc:[]}, now).filter(o=>/^S\/I が L\/C/.test(o.what)).length===0,'차이 없음 = 줄 없음');
  const ml=DOC.aclMailDraft(res,{iv:'NTE2699-01'}); ok(!/船積期限|品名/.test(ml.body||''),'乙仲 訂正依頼 下書き 에 안 넣음',ml);
  ok(/chainUpdate\(r\.iv,'si@lc'/.test(HTML)&&DOC.stageRank('si@lc')===DOC.stageRank('si'),'鎖 S/I 열 (si@lc) = ✗');
  ok(/x\.siLc=d/.test(HTML)&&/DOC\.aclAllowApply\(res, S\.aclAllow\.rules/.test(HTML),'todoExtraOf — ACL 결과 (허용 규칙 적용) 에서'); }

console.log('Part ③ 이어짐 꼴 3 가지');
{ const L=(rows)=>DOC.blkDoc(rows.map(([t,y,x])=>({p:1,y,x:x||30,t})));   /* y = 위에서 아래로 */
  const W='TEST PAPER JOINT STOCK COMPANY, 1 TEST ROAD, HANOI';
  const a=DOC.blkRun([{id:'consignee', cls:'C1', label:'Consignee', pos:'con', want:W}], L([['CONSIGNEE',10],['TEST PAPER JOINT STOCK **   PLACE OF RECEIPT TOKYO',20],['NOTIFY PARTY',40],['TEST NOTIFY',50],['DESCRIPTION OF GOODS',300],['** COMPANY, 1 TEST ROAD, HANOI',400]])).items[0];
  ok(a.ok===true&&DOC.blkBox(DOC.blkDoc([['CONSIGNEE',10],['TEST PAPER JOINT STOCK **   PLACE OF RECEIPT TOKYO',20],['NOTIFY PARTY',40],['** COMPANY, 1 TEST ROAD, HANOI',400]].map(([t,y])=>({p:1,y,x:30,t}))),'con').indexOf('COMPANY')>=0,'① 「JOINT STOCK **」 (같은 줄 옆 칸 글이 이어 붙음) → 欄 에 「** COMPANY」 이어짐 → 「** COMPANY」 이어짐',a);
  const b=DOC.blkRun([{id:'consignee', cls:'C1', label:'Consignee', pos:'con', want:W}], L([['CONSIGNEE',10],['TEST PAPER JOINT STOCK ** ** COMPANY',20],['1 TEST ROAD, HANOI',30],['NOTIFY PARTY',40],['TEST NOTIFY',50]])).items[0];
  ok(b.ok===true,'② 「** ** COMPANY」 (같은 줄 별표) = 그대로 ✓',b);
  const c=DOC.blkRun([{id:'consignee', cls:'C1', label:'Consignee', pos:'con', want:W}], L([['CONSIGNEE',10],['TEST PAPER JOINT STOCK',20],['** TO BE CONTINUED ON ATTACHED LIST **',30],['NOTIFY PARTY',40],['TEST NOTIFY',50],['ATTACHED LIST',600],['COMPANY, 1 TEST ROAD, HANOI',610]])).items[0];
  ok(c.ok===true,'③ 「** TO BE CONTINUED ON ATTACHED LIST **」 → 별지에서 이어짐',c);
  const d=DOC.blkRun([{id:'consignee', cls:'C1', label:'Consignee', pos:'con', want:W}], L([['CONSIGNEE',10],['TEST PAPER JOINT STOCK',20],['** TO BE CONTINUED ON ATTACHED LIST **',30],['NOTIFY PARTY',40],['TEST NOTIFY',50]])).items[0];
  ok(d.ok!==true&&(d.ok===null||d.why===DOC.V39.WHY.NOATT||/別紙/.test(d.why||'')),'별지 없음 = 「別紙なし — 確認不可」 (✓ 아님)',d); }

console.log('v0.46 ↔ v0.47 — 바뀐 함수');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5a3a4c5:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const cur=/version:'0\.47(?:\.\d+){0,2}'/.test(HTML)?HTML:(()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','899b796:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })();   /* v0.48: この版 (v0.47.1) の commit と比べる — 後の版の変化は後の版の試験 */
  const a=fns(old), b=fns(cur), changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-core:blkList','doc-core:blkRun','doc-core:blkBox','doc-core:blkFindAll','doc-core:todoExtra','doc-app:blChkAi','doc-app:fdcRun','doc-app:todoExtraOf','doc-app:aclTabAfter','doc-app:loadAll','doc-app:renderTable','doc-app:dtRowHtml','doc-app:ivPanel','doc-app:renderIv','doc-app:v8RowHtml','doc-app:panelIv','doc-app:v8IvRowH','doc-app:renderIvSum','doc-core:blkBoxCheck'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = V1 ~ V5 · Part ② · ③ 만 ('+changed.length+': '+changed.join(' ')+')',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone});
  ['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','guardLearn','judgeIv','todoRow','insPlan','aclMailDraft','mailDraft19'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n)); }
else console.log('  (git 기록 없음 — 비교 생략)');
console.log('v0.47.1 — ACL タブ 見落とし報告 · 試験の行 (コメントの閉じ忘れ · 코드 검사 · 네트워크 0)');
{ const acorn=require('acorn'); const fnsA=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]={src:m[2].slice(n.start,n.end), node:n}; for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const ids=n=>{ const s=new Set(); const w=x=>{ if(!x||typeof x.type!=='string') return; if(x.type==='Identifier') s.add(x.name); if(x.type==='Literal'&&typeof x.value==='string') s.add('"'+x.value); for(const k in x){ const v=x[k]; if(Array.isArray(v)) v.forEach(w); else if(v&&typeof v.type==='string') w(v); } }; w(n); return s; };
  const B=fnsA(HTML), f=B['doc-app:aclTabAfter']; const I=f?ids(f.node):new Set();
  ok(!!f&&I.has('"dtAclMiss')&&I.has('cpReportModal'),'aclTabAfter = 「見落とし報告」 단추 연결 (dtAclMiss → cpReportModal) 이 코드 (주석 아님)');
  ok(!!f&&I.has('trialAppend')&&I.has('"ACL'),'aclTabAfter = 「試験中のチェック」 줄 (trialAppend · ACL) 이 코드 (주석 아님)');
  ok(!!f&&!/\/\*(?![\s\S]*?\*\/)/.test(f.src.split('\n').filter(l=>/\/\*/.test(l)&&!/\*\//.test(l.slice(l.indexOf('/*')))).join('\n')),'aclTabAfter = 줄 안에서 닫히지 않은 /* 0');
  let prev=''; try{ prev=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','fef91c5:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
  let p471=''; try{ p471=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','899b796:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}   /* v0.47.2: v0.47.1 の commit で比べる */
  if(prev&&p471){ const A=fnsA(prev), B1=fnsA(p471), ch=Object.keys(B1).filter(k=>A[k]&&A[k].src!==B1[k].src), gone=Object.keys(A).filter(k=>!B1[k]);
    ok(ch.length===1&&ch[0]==='doc-app:aclTabAfter'&&!gone.length,'v0.47 ↔ v0.47.1 바뀐 함수 = aclTabAfter 하나 (주석 1 곳)',{ch,gone}); }
  else console.log('  (v0.47 기록 없음 또는 다른 판 — 비교 생략)'); }
console.log((fail?'FAIL':'PASS')+' v47 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
