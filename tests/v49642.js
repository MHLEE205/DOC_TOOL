/* v0.49.6.42 시험 (지시서 D-00 R96A · 결정 #74 · D-61 (가)+(가-1)+(가-2) · REQ-30 · 31 · 33 · 36 · 37) — 가짜 값만 (TESTLC… · TESTBUYER · TESTCITY) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.42 · 푸터 ✦ · r96a 로 되돌리면 v0.49.6.41 (b4a3edc) 와 바이트 같음 · 바뀐 함수 = insPlan 만 · 새 함수 (doc-core) · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) SG 꼴 (46A-4 · ICC 2009 · SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY … AGENCY · STATING) — 원문 그대로 · 조각 문장 0 · 옛 판 = 조각 (재현)
   (b) TT 꼴 (46A-5 · INSURANCE CERTIFICATE COVERING … IN INVOICE CURRENCY, BLANK ENDORSED, SHOWING …, STATING … IN 01 ORIGINAL AND 01 DUPLICATE)
   (c) TR 꼴 (46A-4 · SHOWING CLAIM PAYABLE IN … IN INVOICE CURRENCY AND STATING …) · HK 꼴 (46A-5 · FOR … COVERING … SHOWING A NAMED INSURANCE AGENT … AND SHOWING …)
   (d) TQ 꼴 (MUST SHOW · MUST NOT SHOW → 申請時に依頼) · 제출 조건 말 0 · 모든 46A 줄 = 46A 원문 연속 부분 문자열 · 원문에 없는 행 = 원문 문장으로 (ins42Fix)
   (e) 전용 칸 (s1 · s2 · 金額) · warn = 옛 판과 같음 · 条項 원문 없음 = 행 그대로 (+ ICC 1 줄)
   (f) 使い方 m32 (tool v0.49.6.42)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96b').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.43 (R96B): R96B 바뀜 되돌림 (保険タブの新しい形 = v49643) */
const R96A=require('./r96a');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('b4a3edc','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.42<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.42'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.42 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R96A.html(HTML)===OLD,'r96a 로 되돌리면 v0.49.6.41 (b4a3edc) 와 바이트 같음');
ok(!HG.test(R96A.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:insPlan'],'바뀐 함수 = insPlan 만');
  eq(added,['doc-core:ins42Fix','doc-core:insUnits42','doc-core:lead42','doc-core:rest42','doc-core:sents42'],'새 함수 = doc-core 5 (문장 단위 · 글자 대조 · 남은 말 = 確認)'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainLoad|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|aclRerun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|certUndo|dropSave|dropLoad|blSave|blRecord|blChkSave|insSave\w*|insHoldSave|insHoldPut|insHoldBind|lrnPut|lrnOld|learnPut|siEditField|siRun|stateWrite|fdcRun|fdTbAi)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0'); }
else ok(false,'b4a3edc 을 읽지 못함');
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

/* 가짜 요건표 — 실제 L/C 의 꼴 (값 = 가짜) */
const mk=(no, key, clause, rows, extra)=>{ const R=rows.map((r,i)=>Object.assign({id:'R'+(10+i), source:key, check:'has_text', severity:'相違'}, r));
  return {lc_no:no, rows:R.concat(extra||[]), clauses:[{key, quote:clause}], by_doc:{INS:R.map(r=>r.id+(r.how?':'+r.how:'')).concat((extra||[]).map(r=>r.id+':all'))}}; };
const ctxOf=req=>({req, lcNo:req.lc_no, lcDate:'', items:[{productname:'TESTPAPER', bales:10, nwKg:10000}], insCfg:'{"schema":"ins_policy/1","open_policy":"TEST-0000"}', pod:'TESTCITY'});
const sp=s=>String(s||'').replace(/\s+/g,' ').trim();
const G=p=>p.goods.value.split('\n').slice(1);
const in46=(req, l)=>req.clauses.some(c=>sp(c.quote).indexOf(sp(l))>=0);
const SUBW=/FULL SET|IN ASSIGNABLE FORM|BLANK ENDORSED|ENDORSED IN BLANK|IN 0?\d+ ORIGINAL|IN DUPLICATE|IN FULL SET/;

console.log('(a) SG 꼴');
const SG='4/ FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN ASSIGNABLE FORM AND BLANK ENDORSED, COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO TESTBUYER CORPORATION\'S WAREHOUSE (ADDRESS: TEST PARK, TEST WARD, TESTCITY, VIET NAM) FOR 110PCT INVOICE VALUE, IRRESPECTIVE OF PERCENTAGE, SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY THE CLAIM PAYABLE AGENCY OR SURVEY AGENT OR SETTLEMENT AGENT (WITH NAME AND FULL ADDRESS STATED) WHICH IS LOCATED IN TESTCITY, VIETNAM AND STATING TOTAL NUMBER OF ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.';
const sgReq=mk('TESTLC2699SG','46A-4',SG,[{topic:'count:INS', quote:'4/ FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN ASSIGNABLE FORM AND BLANK ENDORSED', check:'count', how:'any'},{topic:'ins_amount', quote:'FOR 110PCT INVOICE VALUE', check:'value'},
  {topic:'ins_clause', quote:'INSTITUTE CARGO CLAUSES A (ICC 2009)'},{topic:'ins_clause', quote:'INSTITUTE WAR CLAUSES'},{topic:'ins_clause', quote:'INSTITUTE STRIKES RIOT AND CIVIL COMMOTION CLAUSES'},{topic:'ins_currency', quote:'IN THE CURRENCY OF CREDIT', expect:['USD']},
  {topic:'ins_endorse', quote:'BLANK ENDORSED', check:'format'},{topic:'ins_route', quote:'TO TESTBUYER CORPORATION\'S WAREHOUSE (ADDRESS: TEST PARK, TEST WARD, TESTCITY, VIET NAM)'},{topic:'ins_iop', quote:'IRRESPECTIVE OF PERCENTAGE', check:'info'}]);
const sg=DOC.insPlan(ctxOf(sgReq)), sgL=G(sg);
ok(sgL.some(l=>l.indexOf('COVERING INSTITUTE CARGO CLAUSES A (ICC 2009)')===0),'Goods 에 「COVERING INSTITUTE CARGO CLAUSES A (ICC 2009)」 (판 표기 그대로)',sgL);
ok(sgL.indexOf('SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY THE CLAIM PAYABLE AGENCY OR SURVEY AGENT OR SETTLEMENT AGENT (WITH NAME AND FULL ADDRESS STATED) WHICH IS LOCATED IN TESTCITY, VIETNAM')>=0,'「SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY THE CLAIM PAYABLE AGENCY …」 원문 그대로 1 줄',sgL);
ok(sgL.indexOf('STATING TOTAL NUMBER OF ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.')>=0,'STATING 문장 원문 그대로',sgL);
ok(!sgL.some(l=>/^(?:SHOWING )?IN THE CURRENCY OF CREDIT$/.test(l)),'조각 문장 「(SHOWING) IN THE CURRENCY OF CREDIT」 0',sgL);
ok(sgL.filter(l=>l.indexOf('(ICC 2009)')>=0).length===1,'ICC 1 번',sgL);
ok(sgL.filter(l=>!/^L\/C NO\./.test(l)).every(l=>in46(sgReq,l)),'모든 46A 줄 = 46A 원문 연속 부분 문자열',sgL);
ok(!sgL.some(l=>SUBW.test(l)),'제출 조건 말 0',sgL);
eq(sg.s1.find(f=>f.key==='cond').value.split('\n')[0],'INSTITUTE CARGO CLAUSES (A)','条件 칸 = 그대로'); eq(sg.s1.find(f=>f.key==='ratio').value,'110 %','付保率 칸 = 그대로');
ok(sg.todo.some(t=>t.kind==='agent'&&/TESTCITY, VIETNAM/.test(t.text)),'代理店 할 일 그대로 (L/C 의 곳)',sg.todo);
eq(sg.fix42,0,'글자 대조 바꿈 0');
if(ODOC){ const o=G(ODOC.insPlan(ctxOf(sgReq))); ok(o.indexOf('IN THE CURRENCY OF CREDIT')>=0&&!o.some(l=>l.indexOf('(ICC 2009)')>=0)&&!o.some(l=>/^SHOWING CLAIM/.test(l)),'옛 판 (b4a3edc) = 조각 「IN THE CURRENCY OF CREDIT」 · ICC 2009 빠짐 · SHOWING CLAIM PAYABLE 빠짐 (재현)',o); }

console.log('(b) TT 꼴');
const TT='5. INSURANCE CERTIFICATE COVERING CLAUSE A FOR 110% INVOICE VALUE IN INVOICE CURRENCY, BLANK ENDORSED, SHOWING CLAIM PAYABLE IN VIETNAM, STATING NUMBER OF ORIGINALS, NAME AND ADDRESS OF A SETTLING AGENT IN VIET NAM IN 01 ORIGINAL AND 01 DUPLICATE.';
const ttReq=mk('TESTLC2699TT','46A-5',TT,[{topic:'count:INS', quote:'5. INSURANCE CERTIFICATE', check:'count'},{topic:'ins_claims', quote:'CLAIM PAYABLE IN VIETNAM', expect:['VIETNAM'], check:'value'},{topic:'ins_endorse', quote:'BLANK ENDORSED', check:'format'}]);
const tt=DOC.insPlan(ctxOf(ttReq)), ttL=G(tt);
eq(ttL.slice(1),['COVERING CLAUSE A FOR 110% INVOICE VALUE IN INVOICE CURRENCY','SHOWING CLAIM PAYABLE IN VIETNAM','STATING NUMBER OF ORIGINALS, NAME AND ADDRESS OF A SETTLING AGENT IN VIET NAM'],'TT: L/C NO. 아래 = COVERING · SHOWING · STATING (원문 · 제출 조건 0)');
eq(tt.s1.find(f=>f.key==='claim').value,'VIETNAM','Claims payable at 칸 = 그대로 (겹쳐도 Goods 에)');

console.log('(c) TR · HK 꼴');
const TR='4/ FULL SET OF ORIGINAL INSURANCE POLICY/CERTIFICATE IN ASSIGNABLE FORM AND ENDORSED IN BLANK, COVERING INSTITUTE CARGO CLAUSE A FOR AT LEAST 110 PERCENT OF INVOICE VALUE, SHOWING CLAIM PAYABLE IN VIETNAM IN INVOICE CURRENCY AND STATING TOTAL NUMBER OF ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.';
const trReq=mk('TESTLC2699TR','46A-4',TR,[{topic:'count:INS', quote:'4/ FULL SET OF ORIGINAL INSURANCE POLICY/CERTIFICATE IN ASSIGNABLE FORM AND ENDORSED IN BLANK', check:'count', how:'any'},{topic:'ins_endorse', quote:'ENDORSED IN BLANK', check:'format'}]);
eq(G(DOC.insPlan(ctxOf(trReq))).slice(1),['COVERING INSTITUTE CARGO CLAUSE A FOR AT LEAST 110 PERCENT OF INVOICE VALUE','SHOWING CLAIM PAYABLE IN VIETNAM IN INVOICE CURRENCY','STATING TOTAL NUMBER OF ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.'],'TR: CLAIM PAYABLE … IN INVOICE CURRENCY · STATING … ISSUED. 원문');
const HK='5. FULL ORIGINAL SET OF INSURANCE CERTIFICATE OR POLICY IN ASSIGNABLE FORM AND ENDORSED IN BLANK FOR 110% INVOICE VALUE COVERING ALL RISKS SHOWING A NAMED INSURANCE AGENT IN VIETNAM IN INVOICE CURRENCY AND SHOWING THE NUMBER OF ORIGINALS ISSUED.';
const hkReq=mk('TESTLC2699HK','46A-5',HK,[{topic:'count:INS', quote:'5. FULL ORIGINAL SET OF INSURANCE CERTIFICATE OR POLICY IN ASSIGNABLE FORM AND ENDORSED IN BLANK', check:'count'},{topic:'ins_endorse', quote:'ENDORSED IN BLANK', check:'format'}]);
const hk=DOC.insPlan(ctxOf(hkReq));
eq(G(hk).slice(1),['FOR 110% INVOICE VALUE','COVERING ALL RISKS','SHOWING A NAMED INSURANCE AGENT IN VIETNAM IN INVOICE CURRENCY','SHOWING THE NUMBER OF ORIGINALS ISSUED.'],'HK: 대리점 문장 · 통수 문장 원문 (L/C 에 이름 · 주소 없음 = 만들지 않음)');
ok(hk.todo.some(t=>t.kind==='agent'),'HK: 代理店 할 일 (이름 · 주소 = 보험사에 의뢰)',hk.todo);

console.log('(d) TQ 꼴 · 글자 대조');
const TQ='4/ INSURANCE POLICY OR INSURANCE CERTIFICATE IN FULL SET FOR NOT LESS THAN THE CIF VALUE PLUS 10PCT AND BLANK ENDORSED, SHOWING CLAIM PAYABLE AT TESTCITY, VIETNAM BY AN AGENT IN VIETNAM (WITH NAME AND ADDRESS), COVERING RISKS UNDER INSTITUTE CARGO CLAUSE (A) 1/1/09. INSURANCE POLICY OR INSURANCE CERTIFICATE MUST SHOW NUMBER OF ORIGINAL(S) ISSUED. INSURANCE POLICY OR INSURANCE CERTIFICATE MUST NOT SHOW APPLICANT AS THE ASSURED PARTY/INSURED PARTY';
const tqReq=mk('TESTLC2699TQ','46A-4',TQ,[{topic:'count:INS', quote:'4/ INSURANCE POLICY OR INSURANCE CERTIFICATE IN FULL SET', check:'count'},{topic:'ins_claims', quote:'CLAIM PAYABLE AT TESTCITY', expect:['TESTCITY'], check:'value'},{topic:'ins_endorse', quote:'BLANK ENDORSED', check:'format'}]);
const tq=DOC.insPlan(ctxOf(tqReq)), tqL=G(tq);
eq(tqL.slice(1),['FOR NOT LESS THAN THE CIF VALUE PLUS 10PCT','SHOWING CLAIM PAYABLE AT TESTCITY, VIETNAM BY AN AGENT IN VIETNAM (WITH NAME AND ADDRESS)','COVERING RISKS UNDER INSTITUTE CARGO CLAUSE (A) 1/1/09.','NUMBER OF ORIGINAL(S) ISSUED.'],'TQ: 원문 문장 · ICC 「(A) 1/1/09」 그대로 · MUST SHOW 뒤');
ok(tq.todo.some(t=>t.kind==='ask'&&t.text.indexOf('MUST NOT SHOW APPLICANT AS THE ASSURED PARTY/INSURED PARTY')>=0)&&!tqL.some(l=>/MUST NOT/.test(l)),'MUST NOT 문장 = Goods 0 · 申請時に依頼 (원문)',tq.todo);
[sgReq,ttReq,trReq,hkReq,tqReq].forEach(q=>{ const L=G(DOC.insPlan(ctxOf(q))).filter(l=>!/^L\/C NO\./.test(l)); ok(L.every(l=>in46(q,l))&&!L.some(l=>SUBW.test(l)),q.lc_no+': 모든 줄 = 46A 연속 부분 문자열 · 제출 조건 말 0',L); });
/* 원문에 없는 요건 행 (AI 의 말 바꿈) = 원문 문장으로 */
const fxReq=mk('TESTLC2699FX','46A-3','3. INSURANCE POLICY IN DUPLICATE, COVERING INSTITUTE CARGO CLAUSES (A) FROM PORT OF LOADING TO TESTCITY WAREHOUSE.',[{topic:'ins_route', quote:'FROM LOADING PORT TO TESTCITY'}]);
const fx=DOC.insPlan(ctxOf(fxReq)); ok(G(fx).filter(l=>!/^L\/C NO\./.test(l)).every(l=>in46(fxReq,l))&&!G(fx).some(l=>l==='FROM LOADING PORT TO TESTCITY'),'원문에 없는 행 = 넣지 않음 (원문 문장이 이미 있음)',G(fx));
eq(DOC.ins42Fix('FROM LOADING PORT TO TESTCITY',['3. INSURANCE POLICY IN DUPLICATE, COVERING INSTITUTE CARGO CLAUSES (A) FROM PORT OF LOADING TO TESTCITY WAREHOUSE.']),'INSURANCE POLICY IN DUPLICATE, COVERING INSTITUTE CARGO CLAUSES (A) FROM PORT OF LOADING TO TESTCITY WAREHOUSE.','ins42Fix: 원문에 없는 꼴 → 원문의 문장');
eq(DOC.ins42Fix('COVERING RISKS UNDER INSTITUTE CARGO CLAUSE (A)',[TQ]),'COVERING RISKS UNDER INSTITUTE CARGO CLAUSE (A)','ins42Fix: 연속 부분 = 그대로');

console.log('(e) 전용 칸 · 옛 판과 같은 곳');
if(ODOC) [sgReq,ttReq,trReq,hkReq,tqReq].forEach(q=>{ const a=ODOC.insPlan(ctxOf(q)), b=DOC.insPlan(ctxOf(q)); ok(JSON.stringify([a.s1,a.s2,a.amount,a.warn,a.icc,a.country])===JSON.stringify([b.s1,b.s2,b.amount,b.warn,b.icc,b.country]),q.lc_no+': s1 · s2 · 金額 · warn = 옛 판과 같음'); });
const noCl=Object.assign({}, sgReq, {clauses:[]}), nc=DOC.insPlan(ctxOf(noCl)), ncL=G(nc);
ok(ncL.indexOf('INSTITUTE CARGO CLAUSES A (ICC 2009)')>=0&&ncL.indexOf('IN THE CURRENCY OF CREDIT')>=0,'条項 원문 없음 = 행 그대로 (옛 판처럼) + ICC 원문 1 줄',ncL);
const noReq=DOC.insPlan({items:[{productname:'TESTPAPER', bales:1, nwKg:1000}], insCfg:'{"schema":"ins_policy/1","open_policy":"TEST-0000"}'}); eq(G(noReq),[],'L/C 없음 = 품목만 (옛 판과 같음)');

/* Goods 状態 = 前と同じ考え (要件の行に無い言葉が残る文 = 確認) — 緩めない */
const trP=DOC.insPlan(ctxOf(trReq)); ok(trP.goods.st!==DOC.V41.INS.ST_OK&&/確認/.test(trP.goods.why),'TR: 요건 행 없는 원문 줄 = 確認 (△ 그대로)',[trP.goods.st,trP.goods.why]);
if(ODOC) [sgReq,ttReq,trReq,hkReq,tqReq].forEach(q=>{ const a=ODOC.insPlan(ctxOf(q)).goods.st, b=DOC.insPlan(ctxOf(q)).goods.st; ok(!(a!==DOC.V41.INS.ST_OK&&b===DOC.V41.INS.ST_OK),q.lc_no+': Goods 상태 △ → ✓ 0',[a,b]); });
console.log('(f) 使い方');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(MJ.version==='m32'&&MJ.tool==='v0.49.6.42'||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m32 · tool v0.49.6.42',[MJ.version,MJ.tool]);
  const s7=(MJ.sections||[]).find(s=>s.title==='保険'); ok(s7&&(MJ.version!=='m32'||/L\/C の原文のまま 文の単位/.test(s7.md)&&/\(ICC 2009\)/.test(s7.md))&&!HG.test(s7.md),'7 章 Goods 1 줄 (원문 · ICC 2009 · 한글 0)'); }
console.log(`v0.49.6.42 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
