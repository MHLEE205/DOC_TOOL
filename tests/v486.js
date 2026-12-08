/* v0.48.6 시험 (지시서 D-00 R22 · 결정 #19 · REQ-6) — 가짜 L/C · 가짜 B/L (example.test) · 네트워크 없음 · 메일 · 下書き 0. node v486.js [html]
   B/L Consignee · Notify 의 「TO THE ORDER OF」 ↔ 「TO ORDER OF」 (THE 의 유무) = ✗ (전 △) · 다른 略語 (FL · CO · LTD …) · 空白 = △ 그대로
   (a) 문자 B/L L/C THE ↔ B/L 없음 = ✗ (b) 반대 방향 = ✗ (c) 같은 문구 = ✓ (d) FL ↔ FLOOR (S/I FL) · CO ↔ COMPANY · LTD ↔ LIMITED = △
   (e) 공백만 = △ 공백 (f) 스캔 B/L (blkAiCheck · blkAiMinor) (g) Notify (h) S/I 추천 N118 그대로 (i) 欄 없는 様式 · S/I 체크 (j) 바뀐 함수 · 쓰기 함수
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r23').html(fs.readFileSync(HFILE,'utf8'));   /* v0.48.7 (R23): R23 바뀜 (메일 L/C · 판) 을 되돌린 꼴로 v0.48.6 시험 */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const LACK='L/C は TO THE ORDER OF、B/L は TO ORDER OF（THE が抜けています · L/C 原文どおりではありません）', EXTRA='L/C は TO ORDER OF、B/L は TO THE ORDER OF（THE が入っています · L/C 原文どおりではありません）';

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.48\.6<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.6'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.48.6 (title · CFG 1 곳) · 푸터');
ok(DOC.V486&&typeof DOC.theDiff==='function'&&DOC.V486.LACK.indexOf('{a}')>=0&&!HANGUL.test(DOC.V486.LACK+DOC.V486.EXTRA),'DOC.V486 · theDiff · 문구 한글 0');

/* 가짜 L/C (_READ 꼴) · 가짜 B/L 글자 */
const LC=(con, ntf)=>({lc_no:'TESTLC0486', applicant:{name:'SAMPLE PAPER MILL CO.,LTD'}, bl:{consignee_text:con, notify_text:ntf, freight:'PREPAID'}, docs_46A:[], conditions_47A:[]});
const items=(con, ntf)=>DOC.blkList({lc:LC(con, ntf), lcText:'', kind:'draft', si:{}, cp:{booking:{}, containers:[]}}).filter(x=>x.id==='consignee'||x.id==='notify');
const BL=(con, ntf)=>DOC.blkDocText('BILL OF LADING\nSHIPPER\nSAMPLE SELLER CORPORATION\nCONSIGNEE\n'+con+'\nNOTIFY PARTY\n'+ntf+'\nFREIGHT PREPAID');
const run=(lcCon, lcNtf, blCon, blNtf, opt)=>{ const r=DOC.blkRun(items(lcCon, lcNtf), BL(blCon, blNtf), opt); return {con:r.items.find(x=>x.id==='consignee'), ntf:r.items.find(x=>x.id==='notify')}; };
const X=r=>r?{ok:r.ok, minor:!!r.minor, space:!!r.space, the:!!r.the, why:r.why}:null;
const NTF='SAMPLE NOTIFY CO, 1 TEST STREET, TEST CITY';

console.log('(a) L/C 「TO THE ORDER OF」 ↔ B/L 「TO ORDER OF」 = ✗');
{ const r=run('TO THE ORDER OF ABC BANK', NTF, 'TO ORDER OF ABC BANK', NTF);
  ok(r.con.ok===false&&!r.con.minor&&r.con.the===true,'Consignee = ✗ (△ 아님)',X(r.con)); eq(r.con.why, LACK, '이유 = THE が抜けています (K4 문구)'); ok(r.ntf.ok===true,'Notify (같음) = ✓',X(r.ntf));
  const c=DOC.blkCount({items:[r.con, r.ntf]}); ok(c.ng===1&&c.minor===0,'세기 = ✗ 1 · △ 0',c);
  const r2=run('TO THE ORDER OF ABC BANK, TEST CITY', NTF, 'TO ORDER OF ABC BANK, TEST CITY', NTF); ok(r2.con.ok===false&&!r2.con.minor&&r2.con.why===LACK,'부분 2 개 (「,」) 도 ✗',X(r2.con));
  const r3=run('TO THE ORDER OF ABC BANK', NTF, 'TO ORDER\nOF ABC BANK', NTF); ok(r3.con.ok===false&&r3.con.why===LACK,'줄 바꿈이 끼어도 ✗',X(r3.con)); }

console.log('(b) 반대 방향 L/C 「TO ORDER OF」 ↔ B/L 「TO THE ORDER OF」 = ✗');
{ const r=run('TO ORDER OF ABC BANK', NTF, 'TO THE ORDER OF ABC BANK', NTF);
  ok(r.con.ok===false&&!r.con.minor&&r.con.the===true,'Consignee = ✗ (전 v0.48.5 = ✓ · 느슨한 찾기가 THE 를 건너뜀)',X(r.con)); eq(r.con.why, EXTRA, '이유 = THE が入っています');
  const r2=run('TO ORDER', NTF, 'TO THE ORDER', NTF); ok(r2.con.ok===false&&r2.con.the&&/L\/C は TO ORDER、B\/L は TO THE ORDER（THE が入って/.test(r2.con.why),'「OF」 없는 꼴도 같은 원칙 (原文どおり)',X(r2.con)); }

{ ok(DOC.abbr('TO THE ORDER OF ABC BANK')!==DOC.abbr('TO ORDER OF ABC BANK')&&DOC.blkMinor(['TO THE ORDER OF ABC BANK'],'TO ORDER OF ABC BANK',{})===false,'ABBR 에 THE 항목 없음 · blkMinor = △ 아님 (규칙 자체)');
  ok(DOC.blkAiMinor({id:'notify', pos:'ntf', want:'TO THE ORDER OF ABC COMPANY'},'TO ORDER OF ABC CO',false)==='','THE 빠짐 + 略語 (AI 인용) = △ 아님'); }
console.log('(c) 같은 문구 = ✓');
{ ok(run('TO THE ORDER OF ABC BANK', NTF, 'TO THE ORDER OF ABC BANK', NTF).con.ok===true,'THE 있음 ↔ 있음 = ✓');
  ok(run('TO ORDER OF ABC BANK', NTF, 'TO ORDER OF ABC BANK', NTF).con.ok===true,'THE 없음 ↔ 없음 = ✓');
  ok(run('TO THE ORDER OF ABC BANK', NTF, 'TO THE ORDER OF ABC BANK', NTF).con.the!==true&&DOC.theDiff('TO THE ORDER OF ABC BANK','TO THE ORDER OF ABC BANK')==='','theDiff = 빈 값');
  const r=run('TO THE ORDER OF ABC BANK', NTF, 'TO ORDER OF XYZ BANK', NTF); ok(r.con.ok===false&&!r.con.the&&/がない/.test(r.con.why),'은행 이름도 다름 = THE 이유가 아닌 원래 ✗ (없는 부분)',X(r.con)); }

console.log('(d) 다른 略語 = △ 그대로 (FL ↔ FLOOR 는 S/I 도 FL 일 때만 · N89)');
{ const A='SAMPLE NOTIFY COMPANY LIMITED, 9TH FLOOR, 1 TEST STREET';
  const r1=run('TO THE ORDER OF ABC BANK', A, 'TO THE ORDER OF ABC BANK', 'SAMPLE NOTIFY CO LTD, 9TH FLOOR, 1 TEST STREET'); ok(r1.ntf.ok===false&&r1.ntf.minor===true&&!r1.ntf.the,'CO ↔ COMPANY · LTD ↔ LIMITED = △',X(r1.ntf));
  const r2=run('TO THE ORDER OF ABC BANK', A, 'TO THE ORDER OF ABC BANK', 'SAMPLE NOTIFY COMPANY LIMITED, 9TH FL, 1 TEST STREET', {siFL:true}); ok(r2.ntf.ok===false&&r2.ntf.minor===true,'FL ↔ FLOOR (S/I FL) = △',X(r2.ntf));
  const r3=run('TO THE ORDER OF ABC BANK', A, 'TO THE ORDER OF ABC BANK', 'SAMPLE NOTIFY COMPANY LIMITED, 9TH FL, 1 TEST STREET', {siFL:false}); ok(r3.ntf.ok===false&&!r3.ntf.minor,'FL ↔ FLOOR (S/I FLOOR) = ✗ (N89 그대로)',X(r3.ntf));
  const r4=run('TO THE ORDER OF ABC BANK, NO. 5 TEST ROAD', NTF, 'TO THE ORDER OF ABC BANK, NUMBER 5 TEST RD', NTF); ok(r4.con.ok===false&&r4.con.minor===true&&!r4.con.the,'NO ↔ NUMBER · RD ↔ ROAD = △',X(r4.con));
  const r5=run('TO THE ORDER OF ABC BANK COMPANY LIMITED', NTF, 'TO ORDER OF ABC BANK CO LTD', NTF); ok(r5.con.ok===false&&!r5.con.minor&&r5.con.why===LACK,'THE 빠짐 + 略語 같이 = ✗ (THE 이 이김)',X(r5.con)); }

console.log('(e) 공백만 다름 = △ 공백 그대로');
{ const r=run('TO THE ORDER OF ABC BANK, EMAIL OLS@EXAMPLE.TEST', NTF, 'TO THE ORDER OF ABC BANK, EMAILOLS@EXAMPLE.TEST', NTF); ok(r.con.ok===false&&r.con.minor===true&&r.con.space===true&&!r.con.the,'空白だけ = △ 表記: 空白',X(r.con)); }

console.log('(f) 스캔 B/L (AI 인용) — blkAiCheck · blkAiMinor');
{ const it={id:'consignee', pos:'con', want:'TO THE ORDER OF ABC BANK, TEST CITY'};
  const c=DOC.blkAiCheck(null, it, 'TO ORDER OF ABC BANK, TEST CITY'); ok(c.ok===false&&c.the===true&&c.why===LACK+'（AI · スキャン）','(a) 꼴 = ✗ · 같은 이유 (AI · スキャン)',c);
  eq(DOC.blkAiMinor(it, 'TO ORDER OF ABC BANK, TEST CITY', false), '', '(a) 꼴 blkAiMinor = △ 아님 (전 minor)');
  const it2={id:'consignee', pos:'con', want:'TO ORDER OF ABC BANK'}, c2=DOC.blkAiCheck(null, it2, 'TO THE ORDER OF ABC BANK'); ok(c2.ok===false&&c2.why===EXTRA+'（AI · スキャン）','(b) 꼴 = ✗ (전 ✓)',c2);
  ok(DOC.blkAiCheck(null, it, 'TO THE ORDER OF ABC BANK, TEST CITY').ok===true,'(c) 같은 문구 = ✓');
  eq(DOC.blkAiMinor({id:'notify', pos:'ntf', want:'SAMPLE NOTIFY COMPANY LIMITED, 1 TEST STREET'}, 'SAMPLE NOTIFY CO LTD, 1 TEST STREET', false), 'minor', '(d) CO · LTD = △');
  ok(DOC.blkAiMinor({id:'x', pos:'con', want:'SAMPLE BANK, 9TH FLOOR'},'SAMPLE BANK, 9TH FL',true)==='minor'&&DOC.blkAiMinor({id:'x', pos:'con', want:'SAMPLE BANK, 9TH FLOOR'},'SAMPLE BANK, 9TH FL',false)==='','(d) FL = S/I FL 일 때만 △');
  eq(DOC.blkAiMinor({id:'notify', pos:'ntf', want:'SAMPLE CO, EMAIL OLS@EXAMPLE.TEST'},'SAMPLE CO, EMAILOLS@EXAMPLE.TEST',false), 'space', '(e) 空白 = space');
  const D=DOC.blkDocText('BILL OF LADING\nCONSIGNEE\nTO ORDER OF ABC BANK, TEST CITY\nNOTIFY PARTY\nX'), c3=DOC.blkAiCheck(D, it, 'TO ORDER OF ABC BANK, TEST CITY'); ok(c3.ok===false&&c3.why===LACK+'（AI ）','문자 B/L 의 AI 다시 보기도 ✗ (✓ 로 뒤집지 않음)',c3);
  const its=[Object.assign({}, it, {ok:false, ai:{q:'TO ORDER OF ABC BANK, TEST CITY'}, why:c.why})]; DOC.blkV46(its, null); eq(its[0].why, c.why, 'blkV46 (뒤 처리) 가 이유를 바꾸지 않음'); }

console.log('(g) Notify 칸도 (a) · (b) 와 같음');
{ const r=run('TO THE ORDER OF ABC BANK', 'TO THE ORDER OF XYZ BANK', 'TO THE ORDER OF ABC BANK', 'TO ORDER OF XYZ BANK'); ok(r.ntf.ok===false&&!r.ntf.minor&&r.ntf.why===LACK&&r.con.ok===true,'Notify THE 빠짐 = ✗',X(r.ntf));
  const r2=run('TO THE ORDER OF ABC BANK', 'TO ORDER OF XYZ BANK', 'TO THE ORDER OF ABC BANK', 'TO THE ORDER OF XYZ BANK'); ok(r2.ntf.ok===false&&r2.ntf.why===EXTRA,'Notify 반대 방향 = ✗',X(r2.ntf)); }

console.log('(h) S/I 추천 N118 (TO ORDER → TO THE ORDER) 그대로');
{ const raw=['DOCUMENTARY CREDIT NUMBER :20','TESTLC0486','APPLICANT :50','SAMPLE PAPER MILL CO.,LTD','BENEFICIARY :59','SAMPLE SELLER CORPORATION','DOCUMENTS REQUIRED :46A','+ FULL SET OF CLEAN ON BOARD BILLS OF LADING MADE OUT TO THE ORDER OF SAMPLE BANK, TEST CITY MARKED FREIGHT PREPAID NOTIFY APPLICANT'].join('\n');
  const res={rec:{sinos:{1:{crcf9_consignee:'TO ORDER OF SAMPLE BANK, TEST CITY'}}, basis:{}}}, fx=DOC.siConsignee39(res,{raw});
  ok(fx.length===1&&res.rec.sinos[1].crcf9_consignee==='TO THE ORDER OF SAMPLE BANK, TEST CITY','前回 TO ORDER OF → L/C 대로 TO THE ORDER OF (N118)',fx);
  const res2={rec:{sinos:{1:{crcf9_consignee:'TO THE ORDER OF SAMPLE BANK, TEST CITY'}}, basis:{}}}; DOC.siConsignee39(res2,{raw:raw.replace('TO THE ORDER OF SAMPLE BANK','TO ORDER OF SAMPLE BANK')}); ok(res2.rec.sinos[1].crcf9_consignee==='TO ORDER OF SAMPLE BANK, TEST CITY','L/C 가 TO ORDER OF 면 그대로 (THE 넣지 않음)'); }

console.log('(i) 다른 길 — 欄 이름이 없는 様式 · S/I 체크 (S/I に まず)');
{ const its=items('TO THE ORDER OF ABC BANK', NTF).filter(x=>x.id==='consignee'), D1=DOC.blkDocText('SEA WAYBILL\nTO ORDER OF ABC BANK\nSAMPLE NOTIFY CO');
  const r=DOC.blkRun(its, D1).items[0]; ok(r.ok===false&&!r.minor&&r.why===LACK,'欄 없음 · THE 빠짐 = ✗',X(r));
  const its2=items('TO ORDER OF ABC BANK', NTF).filter(x=>x.id==='consignee'), r2=DOC.blkRun(its2, DOC.blkDocText('SEA WAYBILL\nTO THE ORDER OF ABC BANK\nSAMPLE NOTIFY CO')).items[0]; ok(r2.ok===false&&r2.why===EXTRA,'欄 없음 · 반대 방향 = ✗ (전 ✓)',X(r2));
  const it=Object.assign({}, items('TO ORDER OF ABC BANK', NTF).find(x=>x.id==='consignee'), {cls:'C1'}), s1=DOC.blkRunSi([it], {crcf9_consignee:'TO THE ORDER OF ABC BANK'}, []);
  ok(s1.items[0].ok===false&&/L\/C は TO ORDER OF、S\/I は TO THE ORDER OF/.test(s1.items[0].why),'S/I 체크 · L/C TO ORDER ↔ S/I TO THE ORDER = ✗ (전 ✓ · 문구 S/I)',s1.items[0]);
  const it2=Object.assign({}, items('TO THE ORDER OF ABC BANK', NTF).find(x=>x.id==='consignee'), {cls:'C1'}), s2=DOC.blkRunSi([it2], {crcf9_consignee:'TO ORDER OF ABC BANK'}, []);
  ok(s2.items[0].ok===false&&/S\/I は TO ORDER OF（THE が抜けて/.test(s2.items[0].why),'S/I 체크 · THE 빠짐 = ✗ · 이유 THE',s2.items[0]);
  ok(DOC.blkRunSi([it2], {crcf9_consignee:'TO THE ORDER OF ABC BANK'}, []).items[0].ok===true,'S/I 같음 = ✓'); }

console.log('(j) 함수 문자 대조 (v0.48.5 9957f96 ↔ v0.48.6) · 쓰기 함수');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9957f96:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(OLD){ const acorn=require('acorn'), R22=require('./r22'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(OLD), B=fns(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq({changed,gone,added},{changed:['doc-core:blkAiCheck','doc-core:blkAiMinor','doc-core:blkRun','doc-core:blkRunSi','doc-core:blkV46'],gone:[],added:['doc-core:theDiff']},'바뀐 함수 = 판정 5 개 · 새 = theDiff · 없어진 0');
  changed.forEach(k=>ok(R22.fn(B[k])===A[k],'바뀜 = R22 허용 줄뿐: '+k));
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','aclAutoDraftRun','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','openSettings','autoSaveRun','svAutoRun','blChkSave','blChkAi']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  ok(Object.keys(A).filter(k=>/:guard/.test(k)).every(k=>A[k]===B[k]),'guard* = 문자 그대로');
  ok(Object.keys(A).filter(k=>/^doc-app:/.test(k)).every(k=>A[k]===B[k]),'doc-app 함수 = 전부 문자 그대로 (화면 · 저장 · AI 부르기 바뀜 0)');
  ok(R22.html(HTML)===OLD,'index.html 전체 = v0.48.5 + R22 허용 바뀜뿐 (되돌리면 바이트 같음)');
  const nl=[...HTML.split('\n')].filter((l,i)=>OLD.split('\n').indexOf(l)<0); const nc=l=>l.replace(/\/\*[\s\S]*?(?:\*\/|$)/g,''); ok(nl.every(l=>!HANGUL.test(nc(l))),'새 줄 한글 0 (주석 밖 · hangul.js 와 같은 기준)',nl.filter(l=>HANGUL.test(nc(l))).map(l=>l.slice(0,80))); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log(fail?'FAIL v486 — pass '+pass+' fail '+fail:'PASS v486 — pass '+pass+' fail 0');
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v486 — 예외',e&&e.stack||e); process.exit(1); });
