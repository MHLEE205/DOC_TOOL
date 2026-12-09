/* v0.49.5.4 시험 (지시서 D-00 R32) — L/C 判読 lc_read 1.2 고정 · Amend を反映できない欄 (amend_unapplied) = 黄 · 가짜 L/C (TEST · example.test) · 네트워크 없음 · 메일 · 下書き 0. node v4954.js [html]
   (a) :31D: REPLACE DEC 25 → expiry 12/25 (화면이 읽는 lc_read_lib = 고정 판 · 브라우저와 같은 lcLibEval)  (b) :31E: → 1.1 (2cc68da) 과 같음
   (c) :46A: REPLACE · :47A: ADD → 46A · 47A 대상  (d) :31D: UNCHANGED → 안 바꿈  (e) 반영 못한 태그 → amend_unapplied + L/C 要約 · 要点 Amend 行 黄
   (f) Amend 없는 L/C → 바뀜 0 (lcSummary · 要点 = 앞 판과 같음) · R31 「31D の読みが 2 つ」 = _READ 12/25 이면 사라짐 · K1 ~ K6 · 함수 비교 (v0.49.5.3 a1f1f00 ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r32w2').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.5.5 (R32W2): R32W2 바뀜 되돌린 꼴 */
const REPO=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
const R=require('./r32');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','a1f1f00:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_|amend_unapplied/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.5\.4<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.5\.4'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.5.4 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.5.3 + R32 바뀜뿐 (되돌리면 바이트 같음)');

console.log('고정 판 (CONTRACT_SEND lc_read_lib 1.2)');
const LCM=HTML.match(/const LC_LIB = \{commit:'([0-9a-f]{40})', path:'([^']+)', sha256:'([0-9a-f]{64})', ver:'([\d.]+)'\}/);
ok(!!LCM&&LCM[1].indexOf('bf764fe')===0&&LCM[4]==='1.2','LC_LIB = bf764fe · ver 1.2',LCM&&LCM.slice(1));
let LIBT=null; try{ const b=cp.execFileSync('git',['-C',REPO,'show',LCM[1]+':'+LCM[2]],{maxBuffer:1<<26}); ok(crypto.createHash('sha256').update(b).digest('hex')===LCM[3],'원문 sha256 = 도구에 적은 값'); LIBT=b.toString('utf8'); }catch(e){ ok(false,'CONTRACT_SEND 클론에 '+(LCM&&LCM[1].slice(0,7))+' 없음'); }
/* 브라우저와 같은 읽기: index.html 의 lcLibEval 그대로 */
const lcLibEval=new Function('return '+HTML.match(/function lcLibEval\(text\)\{[\s\S]*?\n  return new Function\([^\n]*\)\(\); \}/)[0].replace(/^function lcLibEval/,'function'))();
const LIB=LIBT?lcLibEval(LIBT):null; ok(!!LIB&&LIB.LC_READ_VER==='1.2'&&typeof LIB.mergeRecords==='function','lcLibEval (import 줄만 뗌) → lc_read 1.2');
let LIB0=null; try{ LIB0=lcLibEval(cp.execFileSync('git',['-C',REPO,'show','2cc68da:tools/lc_read_lib.mjs'],{maxBuffer:1<<26}).toString('utf8')); }catch(e){}
const A1=(()=>{ try{ const t=cp.execFileSync('git',['-C',REPO,'show','bf764fe:a1_bench.html'],{maxBuffer:1<<26}).toString('utf8'); return new Function(t.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+';return A1C;')(); }catch(e){ return null; } })();
const ACL=(()=>{ try{ const t=cp.execFileSync('git',['-C',REPO,'show','bf764fe:acl_bench.html'],{maxBuffer:1<<26}).toString('utf8'); return new Function('module',t.match(/<script id="acl-core">([\s\S]*?)<\/script>/)[1]+';return ACL;')(undefined); }catch(e){ return null; } })();
ok(!!A1&&!!ACL,'a1-core · acl-core 읽음');
const ctx={A1, ACL, now:'2026-12-09T00:00:00Z'};

/* 가짜 L/C (lc_text 꼴) */
const VIEW=[':20: CREDIT NUMBER = TLC0099',':31D: DATE AND PLACE OF EXPIRY = DEC 25, 2026,TESTLAND',':44C: LATEST DATE OF SHIPMENT = DEC 18, 2026'].join('\n');
const RAW=['=== TEST-2612ZZ1_TLC0099.pdf ===','--- Page 1 ---',' DATE AND PLACE OF EXPIRY      :31D  DEC 17, 2026,TESTLAND',' LATEST DATE OF SHIPMENT       :44C  DEC 10, 2026',
  ':46A: 1. COMMERCIAL INVOICE IN 2 ORIGINALS','2. FULL SET OF CLEAN ON BOARD BILL OF LADING',':47A: 1. ALL DOCUMENTS MUST BE SENT TO OPS@EXAMPLE.TEST','+DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS AFTER THE DATE OF SHIPMENT BUT WITHIN VALIDITY OF CREDIT'].join('\n');
const am=lines=>['=== TEST-2612ZZ1_TLC0099_AMEND1.pdf (AMEND1) ===','--- Page 2 ---','707  AMENDMENT TO A DOCUMENTARY CREDIT',' SENDER\'S REFERENCE            :20   TLC0099',' DATE OF ISSUE                 :31C  NOV  6, 2026',' NUMBER OF AMENDMENT           :26E  1'].concat(lines,['TRAILER     -MAC:00000000']).join('\n');
const lcText=a=>String.fromCharCode(0xFEFF)+VIEW+'\n\n'+'='.repeat(60)+'\n'+RAW+(a?'\n\n'+a:'');
const F=(value,loc,extra)=>Object.assign({value, loc, quote:value, agree:true, quote_check:'ok', check:null, note:null},extra||{});
const rec=(ver, f, amends)=>{ const fields={lc_no:F('TLC0099',':20'), issue_date:F('NOV 6, 2026',':31C',{date:'2026-11-06'}), expiry:F('DEC 17, 2026,TESTLAND',':31D',{date:'2026-12-17'}), latest_shipment:F('DEC 10, 2026',':44C',{date:'2026-12-10'}),
    port_loading:F('ANY PORT IN TESTLAND',':44E'), port_discharge:F('SAMPLE PORT A',':44F'), tolerance:F('5/5',':39A'), payment_term:F('AT SIGHT',':42C'), applicant_name:F('SAMPLE IMPORT CO',':50'), applicant_address:F('1 SAMPLE ROAD',':50'), beneficiary:F('TEST BENEFICIARY CO',':59'),
    bl_consignee:F('TO ORDER','46A-2'), bl_notify:F('APPLICANT','46A-2'), po:F(null,null), hs:F('470730','45A-1'), price_term:F('CFR SAMPLE PORT','45A-2'), port_45A:F('SAMPLE PORT A','45A-2'), included_costs:F(null,null),
    bl_originals:{value:'3/3', loc:'46A', quote:null, agree:true, derived:'x', check:null}, bl_consignee_bank:{value:null, derived:'x', agree:true, check:null}, bl_notify_name:{value:{is_applicant:true, words:['SAMPLE']}, derived:'x', agree:true, check:null}};
  Object.keys(f||{}).forEach(k=>{ fields[k]=Object.assign({},fields[k],f[k]); });
  return {schema:'lc_read/1', contract:'TEST-2612ZZ1', version:ver, created_at:'2026-12-01T00:00:00Z', source:{run:'test', reads:2, image:false, retried:[false,false], lc_pdf:['TEST-2612ZZ1_TLC0099.pdf'], lc_text:'x', amends:amends||[]}, image:false, fields,
    docs_46A:[{doc_type:'IV', originals:'2', copies:null, set_fraction:null, alt_group:null, loc:'46A-1', quote:'1. COMMERCIAL INVOICE IN 2 ORIGINALS', agree:true, quote_check:'ok', check:null}], conditions_47A:[{no:'47A-1', quote:'1. ALL DOCUMENTS MUST BE SENT TO OPS@EXAMPLE.TEST', agree:true, quote_check:'ok', check:null}], goods:[], bl:{freight:null}, checks:[]}; };
const AM1=[{no:1, file:'TEST-2612ZZ1_TLC0099_AMEND1.pdf', date:'2026-12-08'}];

if(LIB&&A1&&ACL){
  console.log('(a) :31D: REPLACE DEC 25 → 12/25');
  { const M=LIB.mergeRecords(rec(1,{}), rec(2,{},AM1), lcText(am([':31D: REPLACE DEC 25, 2026,TESTLAND',':44C: REPLACE DEC 18, 2026'])), ctx);
    eq([M.expiry_date, M.latest_shipment, M.fields.expiry.from],['2026-12-25','2026-12-18','amend'],'(a)-1 화면의 合わせ (mergeRecords) → 31D 12/25 · 44C 12/18');
    ok(!M.amend_unapplied,'(a)-2 다 반영 → amend_unapplied 없음'); eq(DOC.lcSummary(M).amends[0].label,'Amend 1 (12/08) 反映済み','(a)-3 要約 = 「反映済み」 (다 반영)'); eq(DOC.lcAmendPoint(M),null,'(a)-4 要点 Amend 行 없음');
    const M2=LIB.mergeRecords(rec(1,{}), rec(2,{},AM1), lcText(am([' DATE AND PLACE OF EXPIRY      :31D  DEC 25, 2026,TESTLAND'])), ctx); eq(M2.expiry_date,'2026-12-25','(a)-5 MT707 의 :31D 칸 (콜론 1 개) → 12/25');
    if(LIB0){ const M0=LIB0.mergeRecords(rec(1,{}), rec(2,{},AM1), lcText(am([':31D: REPLACE DEC 25, 2026,TESTLAND'])), ctx); eq(M0.expiry_date,'2026-12-17','(a)-6 (참고) 앞 고정 판 2cc68da = 12/17 (이번에 고친 잘못)'); } }
  console.log('(b) :31E: → 앞 판과 같음');
  { const N=rec(2,{expiry:{value:'DEC 25, 2026', loc:'AMEND 1 :31E', date:'2026-12-25'}},AM1), t=lcText(am([' NEW DATE OF EXPIRY            :31E  DEC 25, 2026']));
    const M=LIB.mergeRecords(rec(1,{}), N, t, ctx); eq(M.expiry_date,'2026-12-25','(b)-1 12/25');
    if(LIB0){ const M0=LIB0.mergeRecords(rec(1,{}), N, t, ctx), s=r=>{ const x=JSON.parse(JSON.stringify(r)); delete x.source.run; delete x.merge; return x; }; eq(s(M),s(M0),'(b)-2 = 2cc68da 의 결과 (판 기록 빼고)'); } }
  console.log('(c) :46A: REPLACE · :47A: ADD');
  { const T=LIB.mergeRecords(rec(1,{}), rec(2,{},AM1), lcText(am([':46A: REPLACE 1. COMMERCIAL INVOICE IN 3 ORIGINALS',':47A: ADD 2. ALL DOCUMENTS MUST SHOW L/C NUMBER'])), ctx).merge.targets;
    eq(Object.keys(T).sort(),['46A','47A'],'(c)-1 대상 46A · 47A'); }
  console.log('(d) :31D: UNCHANGED');
  { const M=LIB.mergeRecords(rec(1,{}), rec(2,{},AM1), lcText(am([':31D: UNCHANGED',':44C: REPLACE DEC 18, 2026'])), ctx);
    eq([M.expiry_date, M.latest_shipment, Object.keys(M.merge.targets)],['2026-12-17','2026-12-18',['44C']],'(d)-1 31D 안 바꿈 · 44C 만'); }
  console.log('(e) 반영 못한 태그 → amend_unapplied · 黄');
  { const N=rec(2,{},AM1); delete N.fields.port_discharge; const M=LIB.mergeRecords(rec(1,{}), N, lcText(am([':44F: REPLACE SAMPLE PORT B'])), ctx);
    eq(M.amend_unapplied,['44F'],'(e)-1 amend_unapplied [44F]');
    const S=DOC.lcSummary(M); eq([S.amends[0].label, S.amends[0].un],['Amend 1 — 反映できない欄あり（44F）· 原文を確認',true],'(e)-2 L/C 要約 Amend = 「反映できない欄あり」 (反映済み 아님)');
    eq(DOC.lcAmendPoint(M),{k:'Amend', v:'Amend 1 (12/08)', warn:'Amend 1 — 反映できない欄あり（44F）· 原文を確認'},'(e)-3 要点 Amend 行 (黄 = warn)');
    const two={amend_unapplied:['31D','46A'], source:{amends:[{no:1,date:'2026-12-01'},{no:2,date:'2026-12-08'}]}, merge:{unapplied:[{tag:'31D',amend:[2]},{tag:'46A',amend:[1,2]}]}};
    eq(DOC.lcAmendPoint(two).warn,'Amend 1 — 反映できない欄あり（46A）· 原文を確認 / Amend 2 — 反映できない欄あり（31D · 46A）· 原文を確認','(e)-4 Amend 2 つ · 番号ごと');
    eq(DOC.lcSummary(two).amends.map(a=>!!a.un),[true,true],'(e)-5 要約 두 Amend 모두 黄');
    eq(DOC.lcAmendPoint({amend_unapplied:['31D'], source:{amends:[{no:3}]}}).warn,'Amend 3 — 反映できない欄あり（31D）· 原文を確認','(e)-6 merge.unapplied 없음 = 마지막 Amend');
    /* 화면: L/C 要約 표 · 要点 카드 — index.html 의 함수 그대로 (가짜 S · esc) */
    const fnSrc=n=>{ const m=HTML.match(new RegExp('\\nfunction '+n+'\\([\\s\\S]*?\\n(?=function |async function |/\\*|const |let )')); return m?m[0]:''; };
    const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const sumHtml=L=>new Function('S','DOC','esc','presTr',fnSrc('lcSumHtml')+';return lcSumHtml("x");')({lcJ:{x:L}}, DOC, esc, ()=>'');
    const h1=sumHtml(M); ok(/<tr><th>Amend<\/th><td>—<div class="av-note v495-w">Amend 1 — 反映できない欄あり（44F）· 原文を確認<\/div><\/td><\/tr>/.test(h1),'(e)-7 L/C 要約 표 Amend 줄 = 黄 (v495-w)',h1.slice(-300));
    const M0=LIB.mergeRecords(rec(1,{}), rec(2,{},AM1), lcText(am([':44C: REPLACE DEC 18, 2026'])), ctx), h0=sumHtml(M0);
    ok(/<tr><th>Amend<\/th><td>Amend 1 \(12\/08\) 反映済み<\/td><\/tr>/.test(h0)&&!/v495-w/.test(h0),'(e)-8 다 반영 = 「反映済み」 · 黄 0 (앞 판과 같은 줄)');
    if(OLD){ const old=new Function('S','DOC','esc','presTr',(OLD.match(/\nfunction lcSumHtml\([\s\S]*?\n(?=function |async function |\/\*|const |let )/)||[''])[0]+';return lcSumHtml("x");')({lcJ:{x:M0}}, DOC0, esc, ()=>''); eq(h0,old,'(e)-9 다 반영 L/C 의 要約 표 = v0.49.5.3 과 바이트 같음'); }
    const ap=new Function('DOC',fnSrc('amendPts')+';return amendPts;')(DOC);
    eq(ap([{k:'a',v:'b'}],{rec:M}).map(p=>p.k),['a','Amend'],'(e)-10 要点 = 끝에 Amend 行'); eq(ap([{k:'a',v:'b'}],{rec:M0}),[{k:'a',v:'b'}],'(e)-11 다 반영 = 要点 그대로');
    ok(/amendPts\(presPts\(DOC\.lcPoints\(q, R\.rec\), R\), R\)\.map\(p=>'<tr><th>'\+esc\(p\.k\)\+'<\/th><td>'\+esc\(p\.v\)\+\(p\.warn\?'<div class="av-note v495-w">'/.test(HTML),'(e)-12 reqHtml 要点 카드 = amendPts · warn = 黄'); }
}
else ok(false,'lc_read_lib · a1-core · acl-core 를 읽지 못함 (CONTRACT_SEND 클론 필요)');

console.log('(f) Amend 없는 L/C → 바뀜 0');
{ const L={lc_no:'TLC0099', expiry_date:'2026-12-25', latest_shipment:'2026-12-18', source:{amends:[]}};
  if(DOC0){ eq(DOC.lcSummary(L),DOC0.lcSummary(L),'(f)-1 lcSummary = 앞 판'); const L1=Object.assign({},L,{source:{amends:AM1}}); eq(DOC.lcSummary(L1),DOC0.lcSummary(L1),'(f)-2 Amend 다 반영 = 앞 판 (反映済み)'); }
  eq(DOC.lcAmendPoint(L),null,'(f)-3 要点 Amend 行 없음'); eq(DOC.lcAmendPoint({amend_unapplied:[]}),null,'(f)-4 빈 목록 = 없음');
  if(LIB&&A1&&ACL){ const r2={no:'TEST-2612ZZ1', image:false, retried:[false,false], extract:[{},{}], checks:[]}, t=lcText('');
    if(LIB0) eq(LIB.buildRecord(r2,t,Object.assign({run:'t'},ctx)),LIB0.buildRecord(r2,t,Object.assign({run:'t'},ctx)),'(f)-5 Amend 없는 판독 buildRecord = 2cc68da'); } }

console.log('R31 「31D の読みが 2 つ」 — _READ 가 Amend 값 (12/25) 이면 사라짐');
{ const raw=lcText(am([' DATE AND PLACE OF EXPIRY      :31D  DEC 25, 2026,TESTLAND']));
  const before=DOC.presInfo({expiry_date:'2026-12-17', latest_shipment:'2026-12-18'}, raw), after=DOC.presInfo({expiry_date:'2026-12-25', latest_shipment:'2026-12-18'}, raw);
  ok(before.warn.some(w=>/31D の読みが 2 つ/.test(w))&&before.exp==='2026-12-17','12/17 (고치기 전) = 노랑 + 빠른 쪽',before.warn);
  ok(!after.warn.some(w=>/31D の読みが 2 つ/.test(w))&&after.exp==='2026-12-25','12/25 (고친 뒤) = 노랑 사라짐 · 12/25',after.warn); }

console.log('함수 비교 (v0.49.5.3 a1f1f00 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|return |document\.|window\.|S\.|\}\)|<\/script)/.test(t)) break; } m[x[2]]=L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['lcSumHtml','lcSummary','reqHtml'],'바뀐 함수 = lcSumHtml · lcSummary · reqHtml (표시만)');
  eq(added,['amendPts','lcAmendPoint','lcAmendUn'],'새 함수 = amendPts · lcAmendPoint · lcAmendUn'); eq(gone,[],'없어진 함수 0');
  ok(['lcLibEval','loadLcLib','lcReadNow','presInfo','presPeriod','presPoint','presCalc','presView','presPts','lcPoints'].every(k=>A[k]===B[k]),'lcLibEval · loadLcLib · lcReadNow · pres* · lcPoints 그대로');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k])); }
else ok(false,'git 기록 없음 (a1f1f00)');

console.log('K1 ~ K6');
{ const L={amend_unapplied:['31D'], source:{amends:[{no:1,date:'2026-12-08'}]}}, p=DOC.lcAmendPoint(L), s=DOC.lcSummary(L).amends[0].label, txt=[p.v, p.warn, s, DOC.V4954.AM_UN, DOC.V4954.AM_K];
  ok([p.warn, s].every(t=>/[ぁ-んァ-ヶ一-龯]/.test(t)),'K1 日本語');
  ok(!HG.test(JSON.stringify(DOC.V4954))&&txt.every(t=>!HG.test(t)),'K2 한글 0 (V4954 · 화면 글)');
  ok([p.v, p.warn, s].every(t=>!K3.test(t)),'K3 undefined · null · 内部名 0',txt);
  ok([p.v, p.warn, s].every(t=>!/\{[nt]\}/.test(t)),'K4 置き換え漏れ 0');
  ok([p.v, p.warn, s].every(t=>!/\n/.test(t)&&t.length<=60),'K5 1 줄 · 짧음');
  ok(p.warn===s&&/原文を確認$/.test(p.warn),'K6 要約 · 要点 같은 글 · 「原文を確認」 로 끝남'); }

console.log('가짜 데이터');
{ const me=fs.readFileSync(__filename,'utf8'); ok(!new RegExp('LR'+'S-\\d{4}|leen'+'ear|sumi'+'tomo|@(?!EXAMPLE\\.TEST|example\\.test)[A-Za-z0-9-]+\\.[a-z]','i').test(me),'실제 계약 · 회사 · 메일 0'); }

console.log((fail?'❌':'✅')+' v4954 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
