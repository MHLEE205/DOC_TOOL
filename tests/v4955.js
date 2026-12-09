/* v0.49.5.5 시험 (지시서 D-00 R32W2 · 결정 #46) — L/C 判読 lc_read 1.3 고정 (a174bd6) · 合わせ直し (remerge) で 直した欄に付いたもの (要件の行 · 条項 · .md) も一緒 · remergeCheck
   가짜 L/C (TEST · example.test) · 네트워크 없음 · 메일 · 下書き 0. node v4955.js [html]
   (0) 판 · 고정 판 sha256 · 브라우저와 같은 lcLibEval → 1.3 · 화면 판독 mergeRecords = 1.2 (bf764fe) 와 같음 (판 글자만)
   (a) Amend 31D → 요건 tag:31D expect 도 12/25 → 「この L/C の要点」 有効期限 12/25 · 呈示期限 B/L + 7 日 · 社内 · 「31D の読みが 2 つ」 노랑 없음
   (b) 44C Amend → 요건 줄 · 要点 船積期限 같이  (c) .md = renderMd + reqMd (요건 절 줄 수 ≥ 이전 판)  (d) 옛 값 남음 → remergeCheck ng (쓰기 0)
   (e) 화면 코드 바뀜 = 판 · 고정 판 3 곳뿐 (되돌리면 v0.49.5.4 32e8bc3 과 바이트 같음) · 쓰기 함수 문자 그대로
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r35').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6 (R35): R35 바뀜 되돌린 꼴 */
const REPO=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
const RW=require('./r32w2');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=(repo,spec)=>cp.execFileSync('git',['-C',repo,'show',spec],{maxBuffer:1<<26});
let OLD=''; try{ OLD=git(path.join(__dirname,'..'),'32e8bc3:index.html').toString(); }catch(e){}

console.log('(0) 버전 · 고정 판');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.5\.5<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.5\.5'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.5.5 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&RW.html(HTML)===OLD,'(e)-1 index.html 전체 = v0.49.5.4 (32e8bc3) + R32W2 바뀜뿐 (되돌리면 바이트 같음)');
eq(RW.PAIRS.length,3,'(e)-2 바뀐 곳 3 (title · LC_LIB · CFG.version)');
ok(RW.PAIRS.every(([n,o])=>/<title>|const LC_LIB = |version:'0\.49\.5\./.test(n)),'(e)-3 바뀐 곳 = 판 글자 · LC_LIB 고정 줄만');
const LCM=HTML.match(/const LC_LIB = \{commit:'([0-9a-f]{40})', path:'([^']+)', sha256:'([0-9a-f]{64})', ver:'([\d.]+)'\}/);
ok(!!LCM&&LCM[1].indexOf('a174bd6')===0&&LCM[4]==='1.3'&&LCM[2]==='tools/lc_read_lib.mjs','LC_LIB = a174bd6 · ver 1.3',LCM&&LCM.slice(1));
let LIBT=null; try{ const b=git(REPO,LCM[1]+':'+LCM[2]); ok(crypto.createHash('sha256').update(b).digest('hex')===LCM[3],'원문 sha256 = 도구에 적은 값'); LIBT=b.toString('utf8'); }catch(e){ ok(false,'CONTRACT_SEND 클론에 '+(LCM&&LCM[1].slice(0,7))+' 없음'); }
/* 브라우저와 같은 읽기: index.html 의 lcLibEval 그대로 */
const evSrc=HTML.match(/function lcLibEval\(text\)\{[\s\S]*?\n  return new Function\([^\n]*\)\(\); \}/)[0];
const lcLibEval=new Function('return '+evSrc.replace(/^function lcLibEval/,'function'))();
const LIB=LIBT?lcLibEval(LIBT):null; ok(!!LIB&&LIB.LC_READ_VER==='1.3'&&typeof LIB.mergeRecords==='function'&&typeof LIB.renderMd==='function','lcLibEval (import 줄만 뗌) → lc_read 1.3');
/* 시험만: 같은 본문에서 remerge* 도 꺼냄 (화면은 쓰지 않음) */
const LIBX=LIBT?new Function(evSrc.replace(/^function lcLibEval\(text\)\{/,'').replace(/return new Function\(body\+'\\n;return \{/,"return new Function(body+'\\n;return {remergeRecord, remergeCheck, remergeFiles, remergeReq, ").replace(/\}\s*$/,'').replace(/^/,'const text=arguments[0];'))(LIBT):null;
ok(!!LIBX&&typeof LIBX.remergeFiles==='function'&&typeof LIBX.remergeCheck==='function','remergeFiles · remergeCheck (1.3)');
let LIB12=null; try{ LIB12=lcLibEval(git(REPO,'bf764fe:tools/lc_read_lib.mjs').toString('utf8')); }catch(e){}
const LCQ=HTML.match(/const LC_REQ = \{commit:'([0-9a-f]{40})', path:'([^']+)', sha256:'([0-9a-f]{64})'/);
let Q=null; try{ const b=git(REPO,LCQ[1]+':'+LCQ[2]); ok(crypto.createHash('sha256').update(b).digest('hex')===LCQ[3],'LC_REQ (lc_req_lib) 고정 판 그대로 · sha256');
  const body=b.toString('utf8').split('\n').filter(l=>!/^import\s/.test(l)).join('\n').replace(/^export\s+/gm,''); Q=new Function(body+'\n;return {reqMd};')(); }catch(e){ ok(false,'lc_req_lib 를 읽지 못함',String(e)); }
const A1=(()=>{ try{ const t=git(REPO,'a174bd6:a1_bench.html').toString('utf8'); return new Function(t.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+';return A1C;')(); }catch(e){ return null; } })();
const ACL=(()=>{ try{ const t=git(REPO,'a174bd6:acl_bench.html').toString('utf8'); return new Function('module',t.match(/<script id="acl-core">([\s\S]*?)<\/script>/)[1]+';return ACL;')(undefined); }catch(e){ return null; } })();
ok(!!A1&&!!ACL&&!!Q,'a1-core · acl-core · reqMd 읽음');
const ctx={A1, ACL, now:'2026-12-09T00:00:00Z'};

/* 가짜 L/C (lc_text 꼴) — 원 L/C 31D 12/17 · Amend 1 「:31D: REPLACE DEC 25」 · 47A 「07 DAYS AFTER … BUT WITHIN VALIDITY」 */
const VIEW=[':20: CREDIT NUMBER = TLC0099',':31D: DATE AND PLACE OF EXPIRY = DEC 25, 2026,TESTLAND',':44C: LATEST DATE OF SHIPMENT = DEC 18, 2026'].join('\n');
const RAW=['=== TEST-2612ZZ1_TLC0099.pdf ===','--- Page 1 ---',' DATE AND PLACE OF EXPIRY      :31D  DEC 17, 2026,TESTLAND',' LATEST DATE OF SHIPMENT       :44C  DEC 10, 2026',
  ':46A: 1. COMMERCIAL INVOICE IN 2 ORIGINALS',':47A: 1. ALL DOCUMENTS MUST BE SENT TO OPS@EXAMPLE.TEST','+DOCUMENTS MUST BE PRESENTED WITHIN 07 DAYS AFTER THE DATE OF SHIPMENT BUT WITHIN VALIDITY OF CREDIT'].join('\n');
const am=lines=>['=== TEST-2612ZZ1_TLC0099_AMEND1.pdf (AMEND1) ===','--- Page 2 ---','707  AMENDMENT TO A DOCUMENTARY CREDIT',' SENDER\'S REFERENCE            :20   TLC0099',' NUMBER OF AMENDMENT           :26E  1'].concat(lines,['TRAILER     -MAC:00000000']).join('\n');
const lcText=a=>String.fromCharCode(0xFEFF)+VIEW+'\n\n'+'='.repeat(60)+'\n'+RAW+(a?'\n\n'+a:'');
const F=(value,loc,extra)=>Object.assign({value, loc, quote:value, agree:true, quote_check:'ok', check:null, note:null},extra||{});
const AM1=[{no:1, file:'TEST-2612ZZ1_TLC0099_AMEND1.pdf', date:'2026-12-08'}];
const REQ=(e31,e44,q44)=>({schema:'lc_req/1', version:'1.2', lc_no:'TLC0099', contract:'TEST-2612ZZ1',
  rows:[{source:':20', quote:'TLC0099', when:'INFO', docs:['NONE'], check:'value', expect:'TLC0099', topic:'tag:20', severity:'参考', ja:'L/C 番号', by:'code', id:'R001'},
        {source:':31D', quote:'DEC 25, 2026,TESTLAND', when:'BANK', docs:['SET'], check:'value', expect:e31, topic:'tag:31D', severity:'相違', ja:'有効期限 · 場所 (この日までに提示)', by:'code', id:'R002'},
        {source:':44C', quote:q44, when:'BL', docs:['BL','INS'], check:'value', expect:e44, topic:'tag:44C', severity:'相違', ja:'船積期限 (On board ≤ この日)', by:'code', id:'R003'},
        {source:'47A-1', quote:'1. ALL DOCUMENTS MUST BE SENT TO OPS@EXAMPLE.TEST', when:'DOC', docs:['ALL'], check:'has_text', expect:'OPS@EXAMPLE.TEST', topic:'x', severity:'相違', ja:'送付先', by:'code', id:'R004'}],
  clauses:[{key:':20', sec:'TAG', quote:'TLC0099', rows:['R001']},{key:':31D', sec:'TAG', label:'DATE AND PLACE OF EXPIRY', quote:'DEC 25, 2026,TESTLAND', rows:['R002']},{key:':44C', sec:'TAG', label:'LATEST DATE OF SHIPMENT', quote:q44, rows:['R003']},{key:'47A-1', sec:'47A', quote:'1. ALL DOCUMENTS MUST BE SENT TO OPS@EXAMPLE.TEST', rows:['R004']}],
  coverage:{total:4, assigned:4, rate:100, unassigned:[]}, unclear:[], quote_bad:[], by_doc:{BL:['R003'], IV:['R004:all']}, bl_form:null, doc_names:{}, done:true});
/* R32 전 판 (v3 꼴): 31D 는 1.1 이 놓침 (keep 12/17) · 44C 는 Amend 반영 */
const v3=(o)=>{ o=o||{}; const fields={lc_no:F('TLC0099',':20'), issue_date:F('NOV 6, 2026',':31C',{date:'2026-11-06'}),
    expiry:F('DEC 17, 2026,TESTLAND',':31D',{quote:'DATE AND PLACE OF EXPIRY :31D DEC 17, 2026,TESTLAND', date:'2026-12-17', from:'keep'}),
    latest_shipment:o.ship44?F('DEC 10, 2026',':44C',{date:'2026-12-10', from:'keep'}):F('DEC 18, 2026','AMEND 1 :44C',{date:'2026-12-18', from:'amend'}),
    port_loading:F('ANY PORT IN TESTLAND',':44E',{from:'keep'}), port_discharge:F('SAMPLE PORT A',':44F',{from:'keep'}), beneficiary:F('TEST BENEFICIARY CO',':59',{from:'amend'}),
    tolerance:F('5/5',':39A',{from:'keep'}), payment_term:F('AT SIGHT',':42C',{from:'keep'}), applicant_name:F('SAMPLE IMPORT CO',':50',{from:'keep'}), applicant_address:F('1 SAMPLE ROAD',':50',{from:'keep'}),
    bl_consignee:F('TO ORDER','46A-2',{from:'keep'}), bl_notify:F('APPLICANT','46A-2',{from:'keep'}), po:F(null,null,{from:'keep'}), hs:F('470730','45A-1',{from:'keep'}), price_term:F('CFR SAMPLE PORT','45A-2',{from:'keep'}), port_45A:F('SAMPLE PORT A','45A-2',{from:'keep'}), included_costs:F(null,null,{from:'keep'}),
    bl_originals:{value:'3/3', loc:'46A', quote:null, agree:true, derived:'x', check:null}, bl_consignee_bank:{value:null, derived:'x', agree:true, check:null}, bl_notify_name:{value:{is_applicant:true, words:['SAMPLE']}, derived:'x', agree:true, check:null}};
  if(o.ship44){ fields.expiry=F('DEC 25, 2026,TESTLAND','AMEND 1 :31D',{date:'2026-12-25', from:'amend'}); }
  return {schema:'lc_read/2', contract:'TEST-2612ZZ1', version:3, created_at:'2026-12-08T00:00:00Z', source:{run:'test', reads:2, image:false, lc_pdf:['TEST-2612ZZ1_TLC0099.pdf'], lc_text:'x', amends:AM1},
    lc_no:'TLC0099', issue_date:'2026-11-06', expiry_date:o.ship44?'2026-12-25':'2026-12-17', expiry_place:'TESTLAND', latest_shipment:o.ship44?'2026-12-10':'2026-12-18', amount:{text:'USD 100,000.00'},
    pol:{text:'ANY PORT IN TESTLAND', any_japan:false, list:[]}, pod:{text:'SAMPLE PORT A', list:['SAMPLE PORT A']}, tolerance:{text:'5/5', pct:5}, payment:{source_tag:'42C', tenor_text:'AT SIGHT'}, price_term:'CFR',
    applicant:{name:'SAMPLE IMPORT CO', address:'1 SAMPLE ROAD'}, beneficiary:{name:'TEST BENEFICIARY CO'}, bl:{consignee_text:'TO ORDER', notify_text:'APPLICANT', originals:'3/3'}, image:false, goods:[],
    docs_46A:[{doc_type:'IV', originals:'2', loc:'46A-1', quote:'1. COMMERCIAL INVOICE IN 2 ORIGINALS', agree:true, quote_check:'ok', check:null}], conditions_47A:[{no:'47A-1', quote:'1. ALL DOCUMENTS MUST BE SENT TO OPS@EXAMPLE.TEST', agree:true, quote_check:'ok', check:null}],
    fields, checks:[], merge:{tool:'lc_read 1.1', old_version:2, new_version:1, targets:o.ship44?{'31D':'all','59':'all'}:{'44C':'all','59':'all'}, amend:[], fill:[], deleted:[], fields:{expiry:o.ship44?'amend':'keep', latest_shipment:o.ship44?'keep':'amend'}},
    doc_requirements:o.ship44?REQ('2026-12-25','2026-12-10','DEC 10, 2026'):REQ('2026-12-17','2026-12-18','DEC 18, 2026')}; };
const kv=pts=>Object.fromEntries(pts.map(p=>Array.isArray(p)?p:[p.k,p.v]));

if(LIB&&LIBX&&A1&&ACL&&Q){
  console.log('(0) 화면 판독 (mergeRecords) = 1.2 와 같음');
  { const N=v3(); N.version=1; const O=v3(); O.version=2; delete O.merge; delete N.merge;
    const t=lcText(am([':31D: REPLACE DEC 25, 2026,TESTLAND',':44C: REPLACE DEC 18, 2026']));
    if(LIB12){ const s=r=>{ const x=JSON.parse(JSON.stringify(r)); delete x.source.run; delete x.merge.tool; return x; }; eq(s(LIB.mergeRecords(O,N,t,ctx)), s(LIB12.mergeRecords(O,N,t,ctx)),'(0)-1 mergeRecords 결과 = bf764fe (판 글자 빼고)'); }
    else ok(false,'bf764fe 를 읽지 못함'); }

  console.log('(a) Amend 31D → 요건 · 要点 · 呈示期限 같이');
  const t=lcText(am([':31D: REPLACE DEC 25, 2026,TESTLAND',':44C: REPLACE DEC 18, 2026']));
  const cur=v3(), prevMd=LIB.renderMd(cur)+'\n\n'+Q.reqMd(cur.doc_requirements);
  const W=LIBX.remergeFiles(cur, t, Object.assign({reqMd:Q.reqMd, prevMd}, ctx));
  ok(!!W&&W.check.ok,'(a)-1 remergeFiles → check ok',W&&W.check.problems);
  eq([W.rec.version, W.rec.expiry_date, W.rec.fields.expiry.date, W.rec.doc_requirements.rows[1].expect],[4,'2026-12-25','2026-12-25','2026-12-25'],'(a)-2 v4 · expiry · fields · 요건 tag:31D expect = 12/25');
  const P0=kv(DOC.lcPoints(cur.doc_requirements, cur)), P1=kv(DOC.lcPoints(W.rec.doc_requirements, W.rec)), V=DOC.V474;
  eq([P0[V.P_EXP], P1[V.P_EXP]],['2026-12-17','2026-12-25'],'(a)-3 「この L/C の要点」 有効期限: 전 = 12/17 (R32 판의 잘못) → 후 = 12/25');
  ok(P0[V.P_EXP]!==P1[V.P_EXP]&&/12|25/.test(String(P1[V.P_EXP])),'(a)-4 要点 有効期限 바뀜',[P0[V.P_EXP],P1[V.P_EXP]]);
  /* R32 의 「일부만 바뀐 판」 (expiry 만 12/25 · 요건 12/17) = 要点 12/17 이 남던 꼴 */
  const half=JSON.parse(JSON.stringify(W.rec)); half.doc_requirements.rows[1].expect='2026-12-17';
  eq(kv(DOC.lcPoints(half.doc_requirements, half))[V.P_EXP], P0[V.P_EXP],'(a)-5 (참고) 요건 줄만 옛 값 = 要点 12/17 (R32W 에서 본 잘못)');
  ok(!LIBX.remergeCheck(cur, half, {A1}).ok,'(a)-6 그 꼴은 remergeCheck ng');
  const raw=t, I0=DOC.presInfo(cur, raw), I1=DOC.presInfo(W.rec, raw);
  ok(I0.warn.some(w=>/31D の読みが 2 つ/.test(w))&&I0.exp==='2026-12-17','(a)-7 전: 노랑 「31D の読みが 2 つ」 · 빠른 쪽 12/17',I0.warn);
  ok(!I1.warn.some(w=>/31D の読みが 2 つ/.test(w))&&I1.exp==='2026-12-25','(a)-8 후: 노랑 없음 · 12/25',I1.warn);
  const C0=DOC.presCalc(I0,'2026-12-12'), C1=DOC.presCalc(I1,'2026-12-12');
  eq([C0.due, C0.by, C1.due, C1.by, C1.shanai],['2026-12-17','31D','2026-12-19','48','2026-12-17'],'(a)-9 B/L 12/12 → 呈示期限 12/17 (31D) → 12/19 (B/L + 7 日) · 社内 12/17');

  console.log('(b) 44C Amend → 요건 줄 · 要点 같이');
  { const c2=v3({ship44:true}), W2=LIBX.remergeFiles(c2, t, Object.assign({reqMd:Q.reqMd}, ctx));
    ok(!!W2&&W2.check.ok,'(b)-1 check ok',W2&&W2.check.problems);
    eq([W2.rec.latest_shipment, W2.rec.doc_requirements.rows[2].expect, W2.rec.doc_requirements.rows[2].quote, W2.rec.doc_requirements.clauses[2].quote],['2026-12-18','2026-12-18','DEC 18, 2026','DEC 18, 2026'],'(b)-2 44C → latest_shipment · 요건 tag:44C expect · quote · 条項 12/18');
    ok(kv(DOC.lcPoints(c2.doc_requirements, c2))[V.P_SHIP]!==kv(DOC.lcPoints(W2.rec.doc_requirements, W2.rec))[V.P_SHIP],'(b)-3 要点 船積期限 바뀜');
    eq(kv(DOC.lcPoints(W2.rec.doc_requirements, W2.rec))[V.P_SHIP], '2026-12-18','(b)-4 要点 船積期限 = 12/18'); }

  console.log('(c) .md 통째');
  { ok(W.md===LIB.renderMd(W.rec)+'\n\n'+Q.reqMd(W.rec.doc_requirements),'(c)-1 .md = renderMd + reqMd (書類ツール lcReadNow 와 같은 방식)');
    const n=s=>{ const a=s.split('\n'), i=a.findIndex(l=>/書類別の要件/.test(l)); return i<0?0:a.length-i; };
    ok(n(W.md)>0&&n(W.md)>=n(prevMd),'(c)-2 요건 절 줄 수 '+n(prevMd)+' → '+n(W.md));
    ok(/lcReadNow[\s\S]*LIB\.renderMd\(fin\)\+\(fin\.doc_requirements&&Q\?'\\n\\n'\+Q\.reqMd\(fin\.doc_requirements\):''\)/.test(HTML),'(c)-3 書類ツール 의 평소 쓰기 = renderMd + reqMd (같은 꼴)'); }

  console.log('(d) 옛 값 남음 → 쓰기 0');
  { const b=JSON.parse(JSON.stringify(W.rec)); b.fields.expiry.quote='DATE AND PLACE OF EXPIRY :31D DEC 17, 2026,TESTLAND';
    const C=LIBX.remergeCheck(cur, b, {A1}); ok(!C.ok&&C.problems.some(p=>/DEC 17, 2026/.test(p)),'(d)-1 원문 꼴 옛 값 → ng · 이유',C.problems);
    const C2=LIBX.remergeCheck(cur, W.rec, {A1, md:LIB.renderMd(W.rec), prevMd}); ok(!C2.ok&&C2.problems.some(p=>/書類別の要件/.test(p)),'(d)-2 요건 절 없는 .md (R32 꼴) → ng',C2.problems);
    ok(LIBX.remergeFiles(W.rec, t, Object.assign({reqMd:Q.reqMd}, ctx))===null,'(d)-3 고친 판을 다시 → null (바뀜 0)'); }
}
else ok(false,'lc_read_lib · a1-core · acl-core · lc_req_lib 를 읽지 못함 (CONTRACT_SEND 클론 필요)');

console.log('(e) 함수 비교 (v0.49.5.4 32e8bc3 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|<\/script>)/.test(t)) break; } m[x[2]]=L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq([changed, added, gone],[[],[],[]],'(e)-4 함수 바뀜 0 · 새 0 · 없어짐 0 (LC_LIB 고정 줄 · 판 글자만)');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','lcLibEval','loadLcLib'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'(e)-5 쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · 下書き · 자동 저장 · lcReadNow · lcLibEval …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k])); }
else ok(false,'git 기록 없음 (32e8bc3)');

console.log('가짜 데이터');
{ const me=fs.readFileSync(__filename,'utf8'); ok(!new RegExp('LR'+'S-\\d{4}|leen'+'ear|sumi'+'tomo|@(?!EXAMPLE\\.TEST|example\\.test)[A-Za-z0-9-]+\\.[a-z]','i').test(me),'실제 계약 · 회사 · 메일 0'); }

console.log((fail?'❌':'✅')+' v4955 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
