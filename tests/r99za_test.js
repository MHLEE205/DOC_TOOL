/* v0.49.6.104 시험 (지시서 D-00 R99ZA · 미츠나리 M-231 · M-230 (REQ-60 = ask 엔진 쪽 · 여기는 TOOL) · 결정 #52 · #20 · #47 · N103) — 가짜 값만 (TEST2699-01 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.104 · r99za 로 되돌리면 v0.49.6.103 (cf95183) 과 바이트 같음 · 바뀐 함수 = lcSections · lcHsList 만 · 새 = lcView99ZA · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m81
   (가) SWIFT Viewer 꼴 L/C (「Port of Discharge/Airport of      :44F:  값」) — 44B · 44E · 44F · 45A · 46A · 47A · 50 를 읽음 · 칸 이름의 이어진 줄 (Departure · Delivery …) · 쪽 머리 (Formatted outgoing message · page 1 of 3) 는 값에 안 들어감 · 모르는 소문자 줄 = 값 그대로 (글자 안 버림)
   (나) 옛 꼴 L/C (「PORT OF DISCHARGE :44F」 · 「:44F: …」 · MT700+701) = 옛 판과 같은 결과
   (다) L/C 쪽 HS 머리 — 「H.S CODE NO. : 4707.20.00」 · 「HS CODE NUMBER: 4707 1000」 · 「H.S. CODE: 4707.10」 = 읽음 · 옛 꼴 (HS CODE: · HS NO. · HS CODE.:) = 같은 답 · 번호 桁 그대로 · siHs38 = L/C 번호의 형
   OLDCODE=1 node r99za_test.js = 옛 판 (cf95183) 으로 (가) (다) 를 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99za');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','cf95183:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, NEW=require('./r99zb').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:NEW;   /* v0.49.6.105 (R99ZB): R99ZB 바뀜 먼저 되돌림 */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const D=core(HTML), D0=OLD?core(OLD):null;

/* 가짜 SWIFT Viewer 꼴 L/C (실제 꼴의 줄 순서 · 값은 가짜) */
const VIEW=['【LC 판독 결과】','=== LRS-2699TS1_TEST.pdf ===','--- Page 1 ---',
 'Formatted outgoing message ADV Issuance of a Documentary Credit / SWIFT                          Viewer',
 'Correspondents BIC / TID       :IO:   TESTJPJTXXX','EXAMPLE BANK (example.test)',
 'Sequence of Total              :27:   1/1','Form of Documentary Credit     :40A:  IRREVOCABLE','Documentary Credit Number     :20:   TEST2699LC1',
 'Date and Place of Expiry        :31D:  29.01.2099   IN JAPAN','Applicant                      :50:   EXAMPLE PAPER CO LTD.','NO.1 TEST ROAD, EXAMPLE CITY',
 'Percentage Credit Amount      :39A:  10/10','Tolerance','Available with ... By ...           :41D:  Any Bank','BY NEGOTIATION',
 'Port of Loading/Airport of        :44E:  ANY PORT IN JAPAN','Departure',
 'Port of Discharge/Airport of      :44F:  TEST PORT A OR TEST PORT B, EXAMPLELAND','Destination',
 'Place of Final Destination/For    :44B:  TEST PORT A OR TEST PORT B, EXAMPLELAND','Transportation To/Place of','Delivery',
 'Latest Date of Shipment         :44C:  15.01.2099',
 'Description of Goods and/or     :45A:  COMMODITY: WASTE PAPER - TEST OCC','Services                               + GRADE: 95/5','+ HS CODE NUMBER: 4707 1000','+ QUANTITY: 100 MTS',
 'page 1 of 2','--- Page 2 ---','Formatted outgoing message ADV Issuance of a Documentary Credit / SWIFT                          Viewer',
 'Documents Required            :46A:  DOCUMENTS IN ENGLISH:','1. SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS','Odd Mixed Case Line Kept',
 'Additional Conditions            :47A:  1. ALL BANKING CHARGES OUTSIDE EXAMPLELAND ARE FOR BENEFICIARY.','2. H.S CODE NO. : 4707.10.00 MUST BE SHOWN',
 'Instructions to the Paying/       :78:   1. THE AMOUNT MUST BE ENDORSED ON THE','Accepting/Negotiating Bank              REVERSE OF THE INSTRUMENT.',
 '"Advise Through" Bank          :57D:  YR TEST BRANCH','Trailer                         -','page 2 of 2'].join('\n');
/* 옛 꼴 (통지서 인쇄 · 대문자) */
const PRINT=['SEQUENCE OF TOTAL :27','1/1','PORT OF DISCHARGE :44F','TEST PORT C, EXAMPLELAND','PLACE OF FINAL DESTINATION :44B','TEST PORT C','DESCRIPTION OF GOODS :45A','WASTE PAPER - TEST','HS CODE: 4707.20.00','DOCUMENTS REQUIRED :46A','1. SIGNED COMMERCIAL INVOICE','Odd Mixed Case Line Kept','ADDITIONAL CONDITIONS :47A','1. HS NO. 4707.10.00 ON INVOICE','2. HS CODE.: 4707.30.00'].join('\n');
const VIEW_UPPER_OLD=['DOCUMENTS REQUIRED :46A: X'].join('\n');

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.104<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.104'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.104 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99za 로 되돌리면 v0.49.6.103 (cf95183) 과 바이트 같음');
  ok(!HG.test((HTML.match(/[^\n]*v0\.49\.6\.104[^\n]*/g)||[]).join('')+R.PAIRS.map(p=>p[0]).join('')),'v0.49.6.104 줄 · 새 글 한글 0');
  if(OLD){ const A=fnMap(OLD), Bm=fnMap(HTML), ch=Object.keys(Bm).filter(k=>A[k]!==undefined&&A[k]!==Bm[k]).sort(), nw=Object.keys(Bm).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>Bm[k]===undefined);
    eq(ch,['doc-core:lcHsList','doc-core:lcSections'],'바뀐 함수 = lcSections · lcHsList 만');
    eq(nw,['doc-core:lcView99ZA'],'새 함수 = lcView99ZA');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(Bm).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===Bm[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-core:lcSecParts64','doc-core:lcPodCands37','doc-core:siHs38','doc-core:hsStrict','doc-core:hsFmt','doc-core:fdcCross','doc-core:blk44B99Z','doc-core:amendOps58','doc-core:amendApply58'].forEach(k=>ok(A[k]&&A[k]===Bm[k],k+' 글자 그대로'));
    ok(!/spPut|graphFetch|graphMail|dvWrite|siWrite|chainUpdate|fetch\(|localStorage/.test(Bm['doc-core:lcView99ZA']),'lcView99ZA = 쓰기 0'); }
  const MJ=require('./r99zb').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.107 (R99ZF): m82 → m81 */
  ok(MJ.version==='m81'&&MJ.tool==='v0.49.6.104','使い方 m81 (tool v0.49.6.104|49.6.105)', {v:MJ.version, t:MJ.tool});
  ok(/SWIFT Viewer の印刷の L\/C/.test(J(MJ))&&/H\.S CODE NO\. :/.test(J(MJ)),'使い方 6 장 = Viewer 꼴 · L/C HS 1 줄');
  ok(!HG.test(J(MJ)),'使い方 한글 0');
  ok(R.manual(MJ).version==='m80','r99za.manual = m80 로 되돌림');
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99za\.js',/.test(t)&&(V=>V.ge(V.runAll(t),'0.49.6.104'))(require('./ver')),'run_all = r99za · check.js 판 0.49.6.104'); }
  ok(typeof D.V99ZA==='object'&&!HG.test(J(Object.keys(D.V99ZA).map(k=>String(D.V99ZA[k])))),'V99ZA 글 · 한글 0');
}

/* (가) SWIFT Viewer 꼴 */
function suiteA(DD){ console.log('(가) SWIFT Viewer 꼴 L/C 칸 읽기');
  eq(DD.lcSec(VIEW,'44F'),'TEST PORT A OR TEST PORT B, EXAMPLELAND','44F = 값만 (Destination 줄 뺌)');
  eq(DD.lcSec(VIEW,'44B'),'TEST PORT A OR TEST PORT B, EXAMPLELAND','44B = 값만 (Transportation To/Place of · Delivery 줄 뺌)');
  eq(DD.lcSec(VIEW,'44E'),'ANY PORT IN JAPAN','44E = 값만 (Departure 뺌)');
  eq(DD.lcSec(VIEW,'44C'),'15.01.2099','44C');
  eq(DD.lcSec(VIEW,'45A'),'COMMODITY: WASTE PAPER - TEST OCC\n+ GRADE: 95/5\n+ HS CODE NUMBER: 4707 1000\n+ QUANTITY: 100 MTS','45A = Services 뒤의 값은 남김 · page 1 of 2 · 쪽 머리 뺌');
  eq(DD.lcSec(VIEW,'46A'),'DOCUMENTS IN ENGLISH:\n1. SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS\nOdd Mixed Case Line Kept','46A = 모르는 소문자 줄은 값 그대로 (글자 안 버림)');
  eq(DD.lcSec(VIEW,'47A'),'1. ALL BANKING CHARGES OUTSIDE EXAMPLELAND ARE FOR BENEFICIARY.\n2. H.S CODE NO. : 4707.10.00 MUST BE SHOWN','47A');
  eq(DD.lcSec(VIEW,'50'),'EXAMPLE PAPER CO LTD.\nNO.1 TEST ROAD, EXAMPLE CITY','50 (Applicant)');
  eq(DD.lcSec(VIEW,'39A'),'10/10','39A (Tolerance 뺌)');
  eq(DD.lcSec(VIEW,'41D'),'Any Bank\nBY NEGOTIATION','41D (값의 소문자 그대로)');
  eq(DD.lcSec(VIEW,'78'),'1. THE AMOUNT MUST BE ENDORSED ON THE\nREVERSE OF THE INSTRUMENT.','78 = Accepting/Negotiating Bank 뒤 값만');
  eq(DD.lcSec(VIEW,'57D'),'YR TEST BRANCH','57D (Trailer · page 2 of 2 뺌)');
  { const pc=DD.lcPodCands37(VIEW,'44B'); ok(pc.tag==='44B'&&pc.cands.length===2,'44B 후보 2 (A OR B)', pc); }
  { const s=DD.lcSections(VIEW); ok(s.every(x=>Object.keys(x).join()==='tag,label,text'),'칸 물건 = tag · label · text 만 (v99za · vc 남지 않음)'); }
}
/* (나) 옛 꼴 같음 */
function suiteB(DD, D0){ console.log('(나) 옛 꼴 L/C = 옛 판과 같음');
  if(!D0) return ok(false,'옛 판 없음');
  [PRINT, VIEW_UPPER_OLD, ':44F: TEST PORT\n:46A: 1. INVOICE', '', 'Port of Discharge :44F TEST'].forEach((t,i)=>eq(DD.lcSections(t), D0.lcSections(t), '옛 꼴 '+i+' lcSections 같음'));
  eq(DD.lcSec(PRINT,'46A'),'1. SIGNED COMMERCIAL INVOICE\nOdd Mixed Case Line Kept','옛 꼴 46A 의 소문자 줄 = 그대로 (Viewer 규칙은 Viewer 칸만)');
}
/* (다) L/C 쪽 HS 머리 */
function suiteC(DD, D0){ console.log('(다) L/C 쪽 HS 머리 (lcHsList)');
  const L=x=>'DESCRIPTION OF GOODS :45A\n'+x;
  eq(DD.lcHsList(L('H.S CODE NO. : 4707.20.00')),['4707.20.00'],'H.S CODE NO. :');
  eq(DD.lcHsList(L('HS CODE NUMBER: 4707 1000')),['4707 1000'],'HS CODE NUMBER:');
  eq(DD.lcHsList(L('H.S. CODE: 4707.10')),['4707.10'],'H.S. CODE:');
  eq(DD.lcHsList(L('HS CODE NO: 4707 10 00')),['4707 10 00'],'HS CODE NO: (띄어쓰기 桁 그대로)');
  eq(DD.lcHsList(VIEW),['4707 1000','4707.10.00'],'Viewer 꼴 45A · 47A 의 HS');
  eq(DD.lcHsList(L('CODE NO. 4707.20.00')),[],'HS 머리 없음 = 안 읽음');
  if(D0) ['HS CODE: 4707.20.00','HS NO. 4707.10.00','HS CODE.: 4707.30.00','HS 4707.20','HSCODE:4707 1000','HS CODE: 4707.20.00 AND HS CODE: 4707.10.00'].forEach(x=>eq(DD.lcHsList(L(x)), D0.lcHsList(L(x)), '옛 꼴 같은 답: '+x));
  if(D0) eq(DD.lcHsList(PRINT), D0.lcHsList(PRINT), '옛 꼴 L/C 전체 같은 답');
  /* siHs38 — L/C 번호의 형 (N103) */
  const res=()=>({rec:{details:[{crcf9_hs_code:'4707.10.00'}]}}), ctx={master:[{item_code:'TOCC', hs_code:'4707.10'}], sale:[{item:'TOCC'}], raw:L('H.S CODE NO. : 4707 1000'), prevHs:{TOCC:'4707.10.00'}};
  { const r=res(); DD.siHs38(r, ctx); eq(r.rec.details[0].crcf9_hs_code,'4707 1000','siHs38 = L/C 「H.S CODE NO.」 의 형 (4707 1000)'); }
  { const r=res(); DD.siHs38(r, Object.assign({}, ctx, {raw:L('H.S CODE NO. : 4707.20.00')})); ok(r.rec.details[0].crcf9_hs_code__unk===true&&/4707\.20\.00/.test(r.rec.details[0].crcf9_hs_code__flag),'siHs38 = L/C 분류 다름 → 不明 (엄격 · 전에는 못 읽어 前回 형)', r.rec.details[0]); }
}
suiteA(D); suiteB(D, D0); suiteC(D, D0);
console.log((fail?'❌':'✅')+' r99za '+(OLDCODE?'(OLDCODE) ':'')+pass+' PASS · '+fail+' FAIL');
if(!OLDCODE&&fail) process.exit(1);
