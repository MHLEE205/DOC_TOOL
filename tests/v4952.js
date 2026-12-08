/* v0.49.5.2 시험 (지시서 D-00 R29 · 결정 #41 · D-21 = B 변형) — 가짜 L/C 원문 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v4952.js [html]
   呈示期限: 48 なし + 47A 「N WORKING DAYS AFTER SHIPMENT DATE」 → 土日だけ除いて N 日 (祝日 HOL は数える · wkadd) · 暦日の L/C (48 「21」 など) は 今までどおり
   (a) 金曜 B/L + 10 WORKING DAYS → 2 週後の金曜 (b) 間に日本の祝日 → 日付そのまま (祝日を除かない) (c) 31D が先 → 31D (d) 48 「21」 (暦日) → 前の版と同じ
   (e) 社内期限 = −2 営業日 (bsub) そのまま · 文言 (W_WORK · PLAN_W · LC47W) · K1 ~ K6 · 함수 비교 (v0.49.5.1 b149544 ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r31').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.5.3 (R31): R31 바뀜 되돌린 꼴 */
const R=require('./r29');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','b149544:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_/;
const wd=d=>new Date(d+'T00:00:00Z').getUTCDay();

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.5\.2<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.5\.2'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.5.2 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.5.1 + R29 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.5.1 b149544 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|return |document\.|window\.|S\.|\}\)|<\/script)/.test(t)) break; } m[x[2]]=L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['presCalc','presPoint','presView'],'바뀐 함수 = presCalc · presPoint · presView');
  ok(A.prevBday===B.prevBday,'prevBday 그대로');
  eq(added,['wkadd'],'새 함수 = wkadd'); eq(gone,[],'없어진 함수 0');
  ok(['bday','badd','bsub','nextBday','addDays','presInfo','presPeriod','pres48Parse','presJudge','presApply','todoRow','todoGroup','whenLabel'].every(k=>A[k]===undefined||A[k]===B[k]),'bday · badd · bsub · presInfo · presApply · todo* 그대로');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','ptMergeTsAuto','saveLog','saveRemember','saveDupLog','autoUndo','askPut','urgentPut','improvePut','insHoldPut','aclRerun','aclCompareOne','lcSumLoad','readLcJson','lcTextOf','lcPoints'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k])); }
else ok(false,'git 기록 없음 (b149544)');

const LC=(p,{e='270331',s='270310'}={})=>':20: DOCUMENTARY CREDIT NUMBER = TESTLC001\n:31D: DATE AND PLACE OF EXPIRY = '+e+' TESTLAND\n:44C: LATEST DATE OF SHIPMENT = '+s+'\n:47A: ADDITIONAL CONDITIONS =\n+ALL DOCUMENTS MUST BE SENT TO EXAMPLE BANK (OPS@EXAMPLE.TEST)\n'+(p||'');
const WK='+PERIOD FOR PRESENTATION IN DAYS: WITHIN 10 WORKING DAYS AFTER SHIPMENT DATE\n';
const I=DOC.presInfo({}, LC(WK)), I0=DOC0&&DOC0.presInfo({}, LC(WK));

console.log('(a) 金曜 B/L + 10 WORKING DAYS');
{ ok(I.src==='47A'&&I.n===10&&I.work===true,'47A 10 WORKING DAYS 읽음',I);
  ok(wd('2026-12-04')===5,'2026-12-04 = 金曜');
  const C=DOC.presCalc(I,'2026-12-04'); ok(C.due==='2026-12-18'&&wd(C.due)===5&&C.by==='48'&&C.work===true,'→ 2026-12-18 (2 週後の金曜)',C);
  eq(DOC.wkadd('2026-12-04',10),'2026-12-18','wkadd');
  eq(DOC.wkadd('2026-12-05',1),'2026-12-07','土曜から 1 → 月曜'); eq(DOC.wkadd('2026-12-07',5),'2026-12-14','月曜 + 5 → 次の月曜'); eq(DOC.wkadd('2026-12-07',0),'2026-12-07','+0 = そのまま');
  if(DOC0){ const C0=DOC0.presCalc(I0,'2026-12-04'); eq(C0.due,'2026-12-14','前の版 = 暦日 10 日 (12/14)'); } }

console.log('(b) 間に日本の祝日 → 祝日は数える (除かない)');
{ const C=DOC.presCalc(I,'2026-11-20'); ok(C.due==='2026-12-04','11/20 (金) + 10 · 11/23 (祝) を含む → 12/04 (badd なら 12/07)',C);
  const C2=DOC.presCalc(I,'2026-12-25'); ok(C2.due==='2027-01-08','12/25 + 10 · 12/31 · 1/1 (休) を含む → 1/08',C2);
  ok(DOC.badd('2026-11-20',10)==='2026-12-07'&&DOC.badd('2026-12-25',10)==='2027-01-13','比べ: badd (祝日も除く) = 12/07 · 1/13 (今回は使わない)');
  const C3=DOC.presCalc(I,'2026-12-24'); ok(C3.due==='2027-01-07','12/24 + 10 → 1/07',C3); }

console.log('(c) 31D が先 → 31D (今の規則)');
{ const J=DOC.presInfo({}, LC(WK,{e:'261215',s:'261205'})); const C=DOC.presCalc(J,'2026-12-04'); ok(C.by==='31D'&&C.due==='2026-12-15'&&C.work===true,'12/04 + 10 営業日 = 12/18 > 31D 12/15 → 12/15 · 31D',C);
  const J2=DOC.presInfo({}, LC(WK,{e:'261220',s:'261205'})); const C2=DOC.presCalc(J2,'2026-12-04'); ok(C2.by==='48'&&C2.due==='2026-12-18','31D 12/20 (日) → 前の営業日 12/18 = 同じ日 → 48 (今の規則 e<d1 · 日付は同じ)',C2);
  const v=DOC.presView(J,{pay:'LC', etd:'2026-12-04', blT:null, today:'2026-12-01'}); ok(/ · 31D まで$/.test(v.line),'FD タブ 「· 31D まで」',v.line); }

console.log('(d) 48 「21」 (暦日) → 前の版と同じ');
{ const raws=[LC(':48: PERIOD FOR PRESENTATION IN DAYS = 21/AFTER SHIPMENT DATE\n'.replace(/^/,'')).replace(':47A:',':48: PERIOD FOR PRESENTATION IN DAYS = 21/AFTER SHIPMENT DATE\n:47A:'), LC(''), LC(':48: = 14/AFTER SHIPMENT DATE\n').replace(':47A:',':48: PERIOD FOR PRESENTATION IN DAYS = 14/AFTER SHIPMENT DATE\n:47A:'), LC('+PERIOD FOR PRESENTATION: WITHIN 10 DAYS AFTER SHIPMENT DATE\n')];
  for(const r of raws){ const a=DOC.presInfo({}, r); ok(!a.work,'暦日の L/C (work でない) · n='+a.n+' · src='+a.src);
    for(const b of ['2026-12-04','2026-11-20','2026-12-25','2027-03-05']){ const c=DOC.presCalc(a,b); if(DOC0){ const c0=DOC0.presCalc(DOC0.presInfo({}, r),b); eq([c.due,c.by,c.shanai],[c0.due,c0.by,c0.shanai],'前の版と同じ · '+a.n+' 日 · '+b); } eq(c.due<='2027-03-31'?c.due:'',c.due===DOC.addDays(b,a.n)||c.by==='31D'?c.due:'x','暦日 = addDays · '+b); } }
  const a=DOC.presInfo({}, raws[0]); ok(a.src==='48'&&a.n===21,'48 「21」 읽음'); eq(DOC.presPoint(a).v,'船積後 21 日（L/C 48）','要点 = 前の版と同じ');
  eq(DOC.presPoint(DOC.presInfo({}, LC(''))).v,'船積後 21 日（48 なし · UCP）','48 なし = 前の版と同じ');
  const v=DOC.presView(a,{pay:'LC', etd:'2026-12-04', blT:null, today:'2026-12-01'}); ok(/（ETD \+ 21 日 · 社内 /.test(v.line),'予定 = 「ETD + 21 日」 そのまま',v.line);
  if(DOC0){ eq(v.line, DOC0.presView(DOC0.presInfo({}, raws[0]),{pay:'LC', etd:'2026-12-04', blT:null, today:'2026-12-01'}).line,'FD タブ 1 行 = 前の版と同じ'); } }

console.log('(e) 社内期限 = −2 営業日 (bsub) · 文言');
{ const C=DOC.presCalc(I,'2026-12-04'); ok(C.shanai==='2026-12-16'&&C.shanai===DOC.bsub(C.due,2),'12/18 → 社内 12/16 (bsub 2)',C);
  const C2=DOC.presCalc(I,'2026-12-25'); ok(C2.shanai==='2027-01-06','1/08 → 社内 1/06',C2);
  const C3=DOC.presCalc(I,'2026-12-24'); ok(C3.shanai==='2027-01-05','1/07 → 社内 1/05',C3);
  const C4=DOC.presCalc(I,'2026-12-22'); ok(C4.due==='2027-01-05'&&C4.shanai==='2026-12-30','12/22 + 10 = 1/05 → 社内 12/30 (12/31 · 1/1 · 土日を飛ばす)',C4);
  const w=I.warn.join(' · '); ok(w.indexOf('営業日の指定（10 WORKING DAYS AFTER SHIPMENT DATE）— 土日を除いて数えています（祝日は数えません）· 原文を確認')>=0&&!/暦日/.test(w),'W_WORK 문구 (노랑 그대로)',w);
  eq(DOC.presPoint(I).v,'船積後 10 営業日（土日除く）（L/C 47A）','要点 47A 줄 = 「10 営業日（土日除く）」');
  const J48=DOC.presInfo({}, LC('').replace(':47A:',':48: PERIOD FOR PRESENTATION IN DAYS = 7 BANKING DAYS AFTER SHIPMENT DATE\n:47A:')); ok(J48.src==='48'&&J48.work,'48 に BANKING DAYS',J48); eq(DOC.presPoint(J48).v,'船積後 7 営業日（土日除く）（L/C 48）','48 の営業日 = 同じ形');
  const g1=DOC.presView(I,{pay:'LC', etd:'2026-12-04', blT:null, today:'2026-12-01'}); eq(g1.line,'呈示期限（予定）12/18（ETD + 10 営業日 · 社内 12/16）','予定 = 「ETD + 10 営業日」');
  const g2=DOC.presView(I,{pay:'LC', etd:'2026-12-01', blDate:'2026-12-04', blT:Date.parse('2026-12-05T09:00:00Z'), today:'2026-12-10'}); eq(g2.line,'呈示期限 12/18（あと 8 日 · 社内 12/16）','確定 = B/L date 基準 · 文言は前と同じ形');
  const row=DOC.presApply({gkey:'fdlc', due:null, why:''},{pay:'LC', blDate:'2026-12-04'}, I, Date.parse('2026-12-10T00:00:00Z')); ok(row.pres&&row.pres.due==='2026-12-18'&&row.pres.shanai==='2026-12-16'&&/呈示期限 12\/18（社内 12\/16）/.test(row.why),'次にやること FD 行 = 新しい期限',row);
  ok(DOC.presView(I,{pay:'TT', etd:'2026-12-04'})===null,'T/T = 表示 0'); }

console.log('K1 ~ K6');
{ const g1=DOC.presView(I,{pay:'LC', etd:'2026-12-04', blT:null, today:'2026-12-01'}), p=DOC.presPoint(I), txt=[g1.line, p.v, p.warn, DOC.V495.W_WORK, DOC.V495.PLAN_W, DOC.V495.LC47W, DOC.V495.LC48W];
  ok(txt.every(t=>/[ぁ-んァ-ヶ一-龯]/.test(t)),'K1 日本語');
  ok(!HG.test(JSON.stringify(DOC.V495))&&txt.every(t=>!HG.test(t)),'K2 한글 0 (V495 · 화면 글)');
  ok(txt.every(t=>!K3.test(t)),'K3 undefined · null · 内部名 0');
  ok(!/暦日で数えています/.test(HTML),'K4 옛 문구 「暦日で数えています」 0');
  ok([g1.line, p.v].every(t=>!/\n/.test(t)&&t.length<=60),'K5 1 줄 · 60 字以内');
  ok(I.warn.length===2&&/呈示期間が短い（10 日）/.test(I.warn[1]),'K6 노랑 이유 수 (営業日 · 短い) = 前と同じ 2',I.warn); }

console.log((fail?'❌':'✅')+' v4952 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
