/* v0.49.5.3 시험 (지시서 D-00 R31 · 결정 #20 · #21 · #41) — 가짜 L/C 원문 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v4953.js [html]
   呈示期限 L/C 원문 읽기 4 꼴: (B) 47A 「DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS AFTER …」 (1 줄 · 2 줄 걸침) (A) 48 「014/BUT WITHIN THE VALIDITY OF CREDIT」
   (C) 読み取り 31D ≠ 원문 31D → 빠른 쪽 + 노랑 W_EXP2 (D) 원문 없음 → n null · 날짜 0 · 노랑 UNREAD_RAW / 그대로: 48 「14/AFTER B/L DATE」 · 「21」 · 48 · 47A 없음 = 21 日 · WORKING DAYS (#41)
   K1 ~ K6 · 함수 비교 (v0.49.5.2 1123836 ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r32').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.5.4 (R32): R32 바뀜 되돌린 꼴 */
const R=require('./r31');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1123836:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.5\.3<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.5\.3'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.5.3 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.5.2 + R31 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.5.2 1123836 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|return |document\.|window\.|S\.|\}\)|<\/script)/.test(t)) break; } m[x[2]]=L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['pres48Parse','presInfo','presPeriod','presPoint'],'바뀐 함수 = pres48Parse · presInfo · presPeriod · presPoint (읽기 · 표시만)');
  eq(added,['presRawOk'],'새 함수 = presRawOk'); eq(gone,[],'없어진 함수 0');
  ok(['bday','badd','bsub','prevBday','wkadd','addDays','presCalc','presDay','presJudge','presView','presApply','todoRow','todoGroup','whenLabel','lcSections'].every(k=>A[k]===undefined||A[k]===B[k]),'presCalc · presView · presApply · wkadd · bsub · todo* 그대로');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k])); }
else ok(false,'git 기록 없음 (1123836)');

const LC=(p,{e='270331',s='270310',a=''}={})=>':20: DOCUMENTARY CREDIT NUMBER = TESTLC001\n:31D: DATE AND PLACE OF EXPIRY = '+e+' TESTLAND\n:44C: LATEST DATE OF SHIPMENT = '+s+'\n'+a+':47A: ADDITIONAL CONDITIONS =\n+ALL DOCUMENTS MUST BE SENT TO EXAMPLE BANK (OPS@EXAMPLE.TEST)\n'+p+'+ALL DOCUMENTS MUST INDICATE L/C NUMBER\n';
const B1='+DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS AFTER THE DATE OF ISSUANCE OF THE TRANSPORT DOCUMENT BUT WITHIN VALIDITY OF CREDIT\n';
const B2='        +DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS AFTER THE DATE OF\n        ISSUANCE OF THE TRANSPORT DOCUMENT BUT WITHIN VALIDITY OF\n        CREDIT\n';

console.log('(1) 47A 「DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS …」 → 7 日 · src 47A');
{ const I=DOC.presInfo({}, LC(B1)); ok(I.src==='47A'&&I.n===7&&I.ok===true&&!I.work,'47A 7 日',I);
  eq(DOC.presPoint(I).v,'船積後 7 日（L/C 47A）','要点 = 船積後 7 日（L/C 47A）');
  const C=DOC.presCalc(I,'2026-12-01'); ok(C.due==='2026-12-08'&&C.shanai==='2026-12-04'&&C.by==='48','12/01 + 7 = 12/08 · 社内 12/04',C);
  if(DOC0){ const I0=DOC0.presInfo({}, LC(B1)); ok(I0.src==='none'&&I0.n===21,'前の版 = 読めず 21 日 (R30 ✗ の再現)',I0); const C0=DOC0.presCalc(I0,'2026-12-01'); ok(C.due<=C0.due,'早くなる方だけ ('+C0.due+' → '+C.due+')'); }
  for(const v of ['TO','SHOULD','SHALL']){ const J=DOC.presInfo({}, LC(B1.replace('MUST',v))); ok(J.src==='47A'&&J.n===7,'「'+v+' BE PRESENTED」 も',J); }
  const J=DOC.presInfo({}, LC('  [47A-6] +DOCUMENTS TO BE PRESENTED WITHIN 21 DAYS AFTER SHIPMENT DATE BUT WITHIN VALIDITY OF THE CREDIT\n')); ok(J.src==='47A'&&J.n===21&&J.ok,'読み取りの [47A-n] 行 · 21 DAYS AFTER SHIPMENT DATE',J);
  const P=DOC.presInfo({}, LC('+PERIOD FOR PRESENTATION: DOCUMENTS MUST BE PRESENTED WITHIN 10 DAYS AFTER SHIPMENT DATE BUT WITHIN THE VALIDITY OF THE CREDIT.\n')); ok(P.src==='47A'&&P.n===10&&P.ok,'「PERIOD FOR PRESENTATION:」 꼴 = 前と同じ (先に見る)',P);
  if(DOC0){ const P0=DOC0.presInfo({}, LC('+PERIOD FOR PRESENTATION: DOCUMENTS MUST BE PRESENTED WITHIN 10 DAYS AFTER SHIPMENT DATE BUT WITHIN THE VALIDITY OF THE CREDIT.\n')); eq([P.src,P.n,P.ok,P.text],[P0.src,P0.n,P0.ok,P0.text],'PERIOD FOR PRESENTATION = 前の版と同じ'); }
  const X=DOC.presInfo({}, LC('+DOCUMENTS MUST BE PRESENTED WITHIN THE VALIDITY OF THE CREDIT\n')); ok(X.src==='none'&&X.n===21,'数のない文 (WITHIN THE VALIDITY) = 呈示期間ではない → 21 日',X); }

console.log('(2) 같은 문 두 줄 걸침 → 7 日');
{ const I=DOC.presInfo({}, LC(B2)); ok(I.src==='47A'&&I.n===7&&I.ok===true,'2 ~ 3 줄 걸침 → 7 日',I);
  ok(/TRANSPORT DOCUMENT$/.test(I.text)&&!/BUT WITHIN/.test(I.text),'読んだ文 = 「… TRANSPORT DOCUMENT」 (BUT WITHIN … は除く)',I.text);
  const I2=DOC.presInfo({}, LC('+DOCUMENTS MUST BE PRESENTED WITHIN 07\nDAYS AFTER SHIPMENT DATE\n')); ok(I2.src==='47A'&&I2.n===7&&I2.ok,'数と DAYS の間で改行',I2);
  const I3=DOC.presInfo({}, LC('+DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS AFTER THE DATE OF\n+INSURANCE POLICY IN DUPLICATE\n')); ok(I3.src==='47A'&&I3.n===7&&!I3.ok,'次の + 行は続けない → 基準が読めない = 「48 を読めない」 (日付 0)',I3); ok(DOC.presCalc(I3,'2026-12-01')===null,'→ 日付 0'); }

console.log('(3) 48 「014/BUT WITHIN THE VALIDITY OF CREDIT」 → 14 日 ok');
{ const raw=LC('',{a:':48: PERIOD FOR PRE IN DAYS = 014/BUT WITHIN THE VALIDITY OF CREDIT\n'}); const I=DOC.presInfo({}, raw);
  ok(I.src==='48'&&I.n===14&&I.ok===true,'48 14 日 ok',I); eq(DOC.presPoint(I).v,'船積後 14 日（L/C 48）','要点');
  ok(I.warn.indexOf(DOC.V495.UNREAD)<0&&I.warn.some(w=>/呈示期間が短い（14 日）/.test(w)),'「48 を読めない」 消え · 「短い」 だけ',I.warn);
  const C=DOC.presCalc(I,'2026-12-15'); ok(C.due==='2026-12-29'&&C.shanai==='2026-12-25','12/15 + 14 = 12/29 · 社内 12/25',C);
  if(DOC0){ const I0=DOC0.presInfo({}, raw); ok(!I0.ok&&DOC0.presCalc(I0,'2026-12-15')===null,'前の版 = 日付 0 (読めない)'); }
  eq(DOC.pres48Parse('014/BUT WITHIN THE VALIDITY OF CREDIT.'),{n:14, ok:true, text:'014/BUT WITHIN THE VALIDITY OF CREDIT.'},'pres48Parse 終わりの点');
  ok(DOC.pres48Parse('14/BUT WITHIN 10 WORKING DAYS').ok===true&&DOC.pres48Parse('14/AFTER INVOICE DATE BUT WITHIN VALIDITY').ok===false,'BUT WITHIN の後は見ない · 前に別の基準 (INVOICE) = 読めないのまま'); }

console.log('(4) 48 「14/AFTER B/L DATE」 · 「21」 → 前と同じ');
{ for(const v of ['14/AFTER B/L DATE','21','021','21/AFTER SHIPMENT DATE','14/FROM INVOICE DATE','15 DAYS AFTER THE DATE OF SHIPMENT']){ const raw=LC('',{a:':48: PERIOD FOR PRESENTATION IN DAYS = '+v+'\n'}); const a=DOC.presInfo({}, raw);
    if(DOC0){ const b=DOC0.presInfo({}, raw); eq([a.src,a.n,a.ok,!!a.work,a.text,a.warn],[b.src,b.n,b.ok,!!b.work,b.text,b.warn],'48 「'+v+'」 = 前の版と同じ'); eq(DOC.presPoint(a),DOC0.presPoint(b),'要点 同じ · '+v);
      for(const d of ['2026-12-04','2027-03-05']) eq(DOC.presCalc(a,d),DOC0.presCalc(b,d),'presCalc 同じ · '+v+' · '+d); } } }

console.log('(5) 読み取り 31D 12/17 · 原文 31D DEC 25 → 12/17 + 노랑 W_EXP2');
{ const raw=LC(B1,{e:'261225',s:'261201'}); const I=DOC.presInfo({expiry_date:'2026-12-17'}, raw);
  ok(I.exp==='2026-12-17','exp = 早い方 12/17',I.exp); ok(I.warn[0]==='31D の読みが 2 つ（12/17 / 12/25）— 早い方で数えています · 原文を確認','W_EXP2 文言',I.warn);
  const I2=DOC.presInfo({expiry_date:'2026-12-25'}, LC(B1,{e:'261217',s:'261201'})); ok(I2.exp==='2026-12-17'&&/12\/25 \/ 12\/17/.test(I2.warn[0]),'逆 (読み取りが遅い) でも 早い方',I2);
  const I3=DOC.presInfo({expiry_date:'DEC 17, 2026'}, LC('',{e:'261217',s:'261201'})); ok(I3.exp==='2026-12-17'&&!I3.warn.some(w=>/2 つ/.test(w)),'書き方の違う同じ日付 (DEC 17, 2026 · 261217) = 1 つ (presDay で比べる)',I3);
  const C=DOC.presCalc(DOC.presInfo({expiry_date:'2026-12-17'}, LC('',{e:'261225',s:'261201'})),'2026-12-01'); ok(C.due==='2026-12-17'&&C.by==='31D','21 日 (12/22) より 31D 12/17 が先 → 12/17 · 31D',C);
  if(DOC0){ const C0=DOC0.presCalc(DOC0.presInfo({expiry_date:'2026-12-25'}, LC('',{e:'261217',s:'261201'})),'2026-12-01'), C1=DOC.presCalc(DOC.presInfo({expiry_date:'2026-12-25'}, LC('',{e:'261217',s:'261201'})),'2026-12-01'); ok(C1.due<=C0.due,'早くなる方だけ ('+C0.due+' → '+C1.due+')'); }
  const v=DOC.presView(I,{pay:'LC', etd:'2026-12-01', blT:null, today:'2026-12-01'}); ok(v&&v.warn.length===I.warn.length&&v.color,'FD タブ 表示 OK',v); }

console.log('(6) 같은 값 → 노랑 0');
{ const I=DOC.presInfo({expiry_date:'2026-12-25'}, LC(B1,{e:'261225',s:'261201'})); ok(I.exp==='2026-12-25'&&!I.warn.some(w=>/31D の読みが 2 つ/.test(w)),'같은 값 = W_EXP2 0',I.warn);
  const J=DOC.presInfo({expiry_date:'2026-12-25'}, LC(B1).replace(/^:31D:.*\n/m,'')); ok(J.exp==='2026-12-25'&&!J.warn.some(w=>/2 つ/.test(w)),'한쪽만 (원문 31D 없음) = 그대로',J);
  const K=DOC.presInfo({}, LC(B1,{e:'261225'})); ok(K.exp==='2026-12-25'&&!K.warn.some(w=>/2 つ/.test(w)),'한쪽만 (読み取り 없음) = 그대로',K); }

console.log('(7) 원문 빈 L/C → n null · 날짜 0 · 노랑');
{ const blank='【LC 판독 결과 — TEST】\nLC 번호: (판독 불가)\n=== TEST_LC.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---\n';
  for(const raw of ['', '   \n', blank]){ const I=DOC.presInfo({expiry_date:'2026-12-31', latest_shipment:'2026-12-10'}, raw);
    ok(I.n===null&&I.ok===false&&I.raw===false&&I.src==='none','原文なし → n null ('+JSON.stringify(raw.slice(0,12))+')',I);
    ok(DOC.presCalc(I,'2026-12-10')===null,'presCalc = null (日付 0)'); eq(DOC.presPoint(I).v,'L/C 原文を読めない — 原文を確認','要点 = 「L/C 原文を読めない」');
    ok(I.warn.indexOf('L/C 原文を読めない — 原文を確認')>=0&&I.warn.indexOf(DOC.V495.UNREAD)<0,'노랑 UNREAD_RAW (48 を読めない は出さない)',I.warn);
    const v=DOC.presView(I,{pay:'LC', etd:'2026-12-10', blT:null, today:'2026-12-01'}); ok(v&&v.C===null&&v.color==='note'&&v.line==='L/C 原文を読めない — 原文を確認','FD タブ = 黄 · 日付 0',v);
    const row={gkey:'fdlc', due:123, why:'x'}; eq(DOC.presApply(Object.assign({},row),{pay:'LC', blDate:'2026-12-10'}, I, Date.parse('2026-12-11T00:00:00Z')),row,'次にやること = そのまま (期限 · 理由 変えない)'); }
  ok(DOC.presRawOk(':31D: 261231 TESTLAND')&&DOC.presRawOk('  [47A-1] +TEST')&&!DOC.presRawOk('')&&!DOC.presRawOk(blank),'presRawOk'); }

console.log('(8) 원문 있고 48 · 47A 呈示 문 없음 → 21 日 그대로');
{ const I=DOC.presInfo({}, LC('')); ok(I.src==='none'&&I.n===21&&I.ok===true&&I.raw===undefined,'21 日 (UCP)',I); eq(DOC.presPoint(I).v,'船積後 21 日（48 なし · UCP）','要点 そのまま');
  if(DOC0){ const I0=DOC0.presInfo({}, LC('')); eq(I,I0,'前の版と同じ (全部)'); }
  const N=DOC.presInfo({}, 'DOCUMENTARY CREDIT NOTIFICATION (TEST)\n  DATE AND PLACE OF EXPIRY       :31D  261231 TESTLAND\n  ADDITIONAL CONDITIONS          :47A  +ALL DOCUMENTS MUST INDICATE L/C NUMBER\n');
  ok(N.src==='none'&&N.n===21,'通知書の形 (:31D 見出し) = 原文あり → 21 日',N); }

console.log('(9) WORKING DAYS (#41) → 前と同じ');
{ for(const p of ['+PERIOD FOR PRESENTATION IN DAYS: WITHIN 10 WORKING DAYS AFTER SHIPMENT DATE\n','+DOCUMENTS MUST BE PRESENTED WITHIN 10 WORKING DAYS AFTER SHIPMENT DATE\n']){ const I=DOC.presInfo({}, LC(p)); ok(I.n===10&&I.work===true&&I.src==='47A','WORKING 10 · 47A · '+p.slice(1,30),I);
    const C=DOC.presCalc(I,'2026-12-04'); ok(C.due==='2026-12-18'&&C.work===true,'金曜 + 10 営業日 = 2 週後の金曜',C); eq(DOC.presPoint(I).v,'船積後 10 営業日（土日除く）（L/C 47A）','要点'); }
  if(DOC0){ const p='+PERIOD FOR PRESENTATION IN DAYS: WITHIN 10 WORKING DAYS AFTER SHIPMENT DATE\n'; eq(DOC.presInfo({}, LC(p)),DOC0.presInfo({}, LC(p)),'PERIOD FOR PRESENTATION + WORKING = 前の版と同じ');
    const q=LC('',{a:':48: = 7 BANKING DAYS AFTER SHIPMENT DATE\n'}); eq(DOC.presInfo({}, q),DOC0.presInfo({}, q),'48 BANKING DAYS = 前の版と同じ'); } }

console.log('K1 ~ K6');
{ const I5=DOC.presInfo({expiry_date:'2026-12-17'}, LC(B1,{e:'261225',s:'261201'})), I7=DOC.presInfo({}, ''), p1=DOC.presPoint(I5), p7=DOC.presPoint(I7);
  const txt=[p1.v, p1.warn, p7.v, p7.warn, DOC.V495.UNREAD_RAW, DOC.V495.W_EXP2, DOC.presView(I5,{pay:'LC', etd:'2026-12-01', blT:null, today:'2026-12-01'}).line];
  ok(txt.every(t=>/[ぁ-んァ-ヶ一-龯]/.test(t)),'K1 日本語');
  ok(!HG.test(JSON.stringify(DOC.V495))&&txt.every(t=>!HG.test(t)),'K2 한글 0 (V495 · 화면 글)');
  ok(txt.every(t=>!K3.test(t)),'K3 undefined · null · 内部名 0',txt);
  ok(!/\{[ab]\}/.test(p1.warn),'K4 置き換え漏れ 0');
  ok([p1.v, p7.v].every(t=>!/\n/.test(t)&&t.length<=60)&&I5.warn.every(w=>w.length<=80),'K5 1 줄 · 짧음');
  ok(I5.warn.length===2&&I7.warn.length===1,'K6 노랑 이유 수 (2 つ · 短い (31D 12/17 − 44C 12/01 = 16 日 ≥ 7 → 有効期限 0) / 原文なし 1)',[I5.warn,I7.warn]); }

console.log((fail?'❌':'✅')+' v4953 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
