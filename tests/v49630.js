/* v0.49.6.30 시험 (지시서 D-00 R85 · 결정 #64 D-47 (가) · #20 · #52) — 가짜 값만 (SAMPLE · TEST) · 네트워크 없음 (엔진 = CONTRACT_SEND 클론) · 메일 보내기 0
   (0) 판 0.49.6.30 · 푸터 ✦ · r85 로 되돌리면 v0.49.6.29 (e36efa1) 와 바이트 같음 · 바뀐 함수 0 · 쓰기 함수 바뀜 0 · 바뀐 곳 = BL_ENGINE 고정 · 판 2 곳 · バイヤー用 Draft 出所 주석 (@7d1a259)
   (a) BL_ENGINE = bl_bench v0.11 (7d1a259) · 원문 sha256 = 고정 값 (engine.js) · ovfCont
   (b) 고정한 엔진으로 B/L 照合 L/C 쪽: Notify 欄の最後 「***」 → 別の所 「*** …」 = 一致 「はみ出しの続き」 · 揚地 44F 「…,****」 → 「****CITY,…」 = 一致
   (c) 별표만 · 語の順が違う · 印の数が違う = 相違 그대로 (엄격 #20)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r86').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.31 (R86): R86 바뀜을 되돌려 v0.49.6.30 으로 봄 (새 줄 = v49631.js) */
const R85=require('./r85'), ENG=require('./engine');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}); }catch(e){ return null; } };
const OLD=(git('e36efa1d','index.html')||'').toString();

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.30<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.30'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.30 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R85.html(HTML)===OLD,'r85 로 되돌리면 v0.49.6.29 (e36efa1) 와 바이트 같음');
eq(R85.PAIRS.length,4,'바뀐 줄 4 (title · バイヤー用 Draft の出所の注 · BL_ENGINE 줄 · CFG)');
ok(!HG.test((HTML.match(/v0\.49\.6\.30[^\n]*/g)||[]).join('')),'v0.49.6.30 줄 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]);
  eq(changed,[],'바뀐 함수 0 (엔진 고정 값만)'); eq(Object.keys(B).filter(k=>A[k]===undefined),[],'새 함수 0'); eq(Object.keys(A).filter(k=>B[k]===undefined),[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|lcCorrectNow|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave)$/.test(k));
  ok(W.length>10&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0'); }

console.log('(a) BL_ENGINE');
const P=ENG.blPin?ENG.blPin(HTML):null;
ok(/const BL_ENGINE = \{commit:'7d1a2596fc1fe137712e870bcdcf9f56df3c85d4', sha256:'53d8d4fa9cfd10131a3c8b5f8bcc5feaa026573335c1bbf6522d558b23af03ae', ver:'0\.11'\}/.test(HTML),'BL_ENGINE = bl_bench v0.11 (7d1a259 · sha256 53d8d4fa…)');
const BL=ENG.blEngine(HTML);
ok(BL.VERSION==='0.11'&&typeof BL.ovfCont==='function'&&BL.OVF_MIN===3,'고정 엔진 원문 sha256 일치 · VERSION 0.11 · ovfCont · OVF_MIN 3');

console.log('(b) (c) 고정 엔진의 B/L 照合 L/C 쪽');
const ln=(p,x,y,t)=>({p,x,y,t});
function draft(o){ o=Object.assign({ntf:['SAMPLE PAPER INDUSTRY CO., LTD.'], pod:'TEST HARBOR PORT', desc:[], p2:[]},o);
  const L=[ln(1,35,138,'Consignee'), ln(1,302,138,'Notify Party'), ln(1,35,151,'TO THE ORDER OF SAMPLE BANK NORTH BRANCH')];
  o.ntf.forEach((t,i)=>L.push(ln(1,302,151+i*9,t)));
  L.push(ln(1,35,234,'Port of Loading'), ln(1,161,234,'Port of Discharge'), ln(1,35,241,'TESTPORT, JAPAN'), ln(1,161,241,o.pod), ln(1,34,268,'Description of goods'), ln(1,38,285,'WASTE PAPER 99 BALES'));
  o.desc.forEach((t,i)=>L.push(ln(1,38,386+i*10,t)));
  if(o.p2.length) L.push(ln(2,179,140,'DESCRIPTION OF PACKAGES AND GOODS')); o.p2.forEach((t,i)=>L.push(ln(2,167,226+i*9,t)));
  return L; }
const store={schema:'lc_read/1', contract:'LRS-2699TS1', lc_no:'TESTLC0001', latest_shipment:'2026-10-31', pol:{text:'ANY JAPANESE PORT', any_japan:true}, pod:{text:'TESTCITY, VIETNAM', list:['TESTCITY']},
  applicant:{name:'SAMPLE PAPER INDUSTRY CO., LTD.'}, bl:{consignee_text:'TO ORDER OF SAMPLE BANK NORTH BRANCH', consignee_bank:'SAMPLE BANK NORTH BRANCH', notify_text:'APPLICANT', notify_is_applicant:true, originals:3, freight:'PREPAID'},
  docs_46A:[{doc_type:'B/L', quote:'FULL SET (3/3) OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO THE ORDER OF SAMPLE BANK NORTH BRANCH MARKED FREIGHT PREPAID NOTIFY APPLICANT'}], conditions_47A:[], checks:[], source:{amends:[]}};
const run=L=>BL.lcCheck(L,[{field:'POL',draft:'TESTPORT, JAPAN'},{field:'POD',draft:(L.find(l=>l.p===1&&l.y===241&&l.x===161)||{}).t}],BL.lcView(store,null),[],'TEST');
const r=(B,i)=>B.find(b=>b.item===i)||{};
let B=run(draft({ntf:['SAMPLE ***'], desc:['*** PAPER INDUSTRY CO., LTD','1-2 TEST ROAD']}));
ok(r(B,'Notify (APPLICANT)').result==='SAME'&&/^はみ出しの続き/.test(r(B,'Notify (APPLICANT)').note),'(b) Notify 「***」 続き = 一致 · 理由 はみ出しの続き',r(B,'Notify (APPLICANT)'));
B=run(draft({pod:'TEST HARBOR PORT,****', p2:['****TESTCITY,VIETNAM']}));
ok(r(B,'揚地 (44F)').result==='SAME'&&/^はみ出しの続き/.test(r(B,'揚地 (44F)').note),'(b) 揚地 44F 「****」 続き = 一致',r(B,'揚地 (44F)'));
B=run(draft({ntf:['SAMPLE ***']}));
ok(r(B,'Notify (APPLICANT)').result==='DIFF','(c) 별표만 = 相違 그대로');
B=run(draft({ntf:['SAMPLE ***'], desc:['*** INDUSTRY PAPER CO., LTD']}));
ok(r(B,'Notify (APPLICANT)').result==='DIFF','(c) 続きの語の順が違う = 相違');
B=run(draft({ntf:['SAMPLE ***'], desc:['** PAPER INDUSTRY CO., LTD']}));
ok(r(B,'Notify (APPLICANT)').result==='DIFF','(c) 印の数が違う = 相違');
B=run(draft({pod:'TEST HARBOR PORT,****', p2:['****OTHERCITY,VIETNAM']}));
ok(r(B,'揚地 (44F)').result==='DIFF','(c) 44F 続きが別の地名 = 相違');
ok(!HG.test(JSON.stringify(run(draft({ntf:['SAMPLE ***'], desc:['*** PAPER INDUSTRY CO., LTD']})))),'(b) 結果の文字 한글 0');

console.log((fail?'FAIL':'PASS')+' v49630 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
