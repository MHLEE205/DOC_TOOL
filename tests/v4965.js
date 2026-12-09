/* v0.49.6.5 시험 (지시서 D-00 R39 · REQ-15) — FD 「当社書類の文言」 L/C 番号の行 = 番号の探し (blkFindStrict)
   가짜 거래처 example.test · 가짜 L/C 번호 TST… · 네트워크 없음 · 쓰기 0. node v4965.js [html]
   (0) 판 0.49.6.5 · 푸터 ✦ · r39 로 되돌리면 v0.49.6.4 (cc05732) 와 바이트 같음 · 바뀐 함수 = fdcDocReq 만 · 새 함수 = isLcNoWant 만 · 쓰기 함수 바뀜 0
   (a) 번호 뒤 낱말 붙음 「TST2699001DATED ON …」 (REQ-15 실제 꼴) → ✓ (옛 판 △) · 「L/C NO.TST2699001」 = 옛 판도 ✓ (b) 줄 나뉨 「TST2699 / 001」 → ✓ (c) 한 글자 다름 → ✗ (d) 번호 없음 → ✗
   (e) 문장 줄 空白 차이 → △ 그대로 (f) AI 줄 「L/C number」 → lc_no 로 바꿔 (a) 와 같음 (g) B/L 체크 · spaceOnly · missWhy 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r40').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.6 (R40): R40 바뀜 되돌린 꼴 (새 줄 = v4966.js) */
const R39=require('./r39'), acorn=require('acorn');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','cc05732:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.5<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.5'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.5 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R39.html(HTML)===OLD,'r39 로 되돌리면 v0.49.6.4 (cc05732) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-core:fdcDocReq'],'바뀐 함수 = fdcDocReq 만'); eq(gone,[],'없어진 함수 0'); eq(added,['doc-core:isLcNoWant'],'새 함수 = isLcNoWant 만');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|genCheck)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>=12&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · saveDo · lcReadNow …) 문자 그대로 ('+ks.length+')',ks.filter(k=>A[k]!==B[k]));
  ['blkRun','blkFindStrict','blkFindAll','missWhy','genCheck','blkDocText'].forEach(f=>ok(A['doc-core:'+f]&&A['doc-core:'+f]===B['doc-core:'+f],'(g) '+f+' 그대로'));
  ok(String(DOC.spaceOnly)===String(DOC0.spaceOnly),'(g) spaceOnly 그대로');
  eq(R39.PAIRS.length,5,'바뀐 곳 5 곳 (title · isLcNoWant · fdcDocReq miss · 내보내기 · CFG)'); }
else ok(false,'cc05732 를 읽지 못함');

console.log('(a) ~ (f) fdcDocReq');
const LC='TST2699001';
const req={lc_no:LC, rows:[
  {id:'R001', source:'46A-3', topic:'lc_no', check:'has_text', severity:'相違', expect:LC, ja:'L/C 番号'},
  {id:'R002', source:'47A-2', topic:'contact', check:'has_text', severity:'相違', expect:'EMAIL OLS', ja:'連絡先'},
  {id:'R003', source:'47A-9', topic:'ai', by:'ai', quote:'EVERY DOCUMENT PRESENTED MUST SHOW THE L/C NUMBER', expect:['L/C number'], check:'has_text', severity:'相違'}],
  by_doc:{CO:['R001','R002'], PL:['R003']}};
const run=(D,t)=>{ const o={}; D.fdcDocReq(req,t).forEach(r=>{ o[r.id]=r; }); return o; };
const st=r=>!r?'-':r.ok===true?'✓':r.ok===null?'不明':r.minor?'△':'✗';
const CO=n=>'CERTIFICATE OF ORIGIN\nEXPORTER TEST TRADING CO., LTD. example.test\n'+n+'\nEMAIL OLS';
const T={
  a:{CO:CO('L/C NO. '+LC+'DATED ON NOV 01, 2026'), PL:'PACKING LIST\nL/C NO. '+LC+'DATED ON NOV 01, 2026'},
  a2:{CO:CO('L/C NO.'+LC), PL:'PACKING LIST\nL/C NO.'+LC},
  b:{CO:CO('L/C NO. TST2699\n001'), PL:'PACKING LIST\nL/C NO. TST2699 / 001'},
  c:{CO:CO('L/C NO.TST2699002DATED ON NOV 01, 2026'), PL:'PACKING LIST\nL/C NO.TST2699002'},
  d:{CO:CO('REMARKS NONE'), PL:'PACKING LIST'},
  w:{CO:CO('L/C NO. '+LC), PL:'PACKING LIST\nL/C NO. '+LC}};
const N={}, O={}; Object.keys(T).forEach(k=>{ N[k]=run(DOC,T[k]); if(DOC0) O[k]=run(DOC0,T[k]); });
eq(st(N.a.d_CO_R001),'✓','(a) 「TST2699001DATED ON …」 붙음 → ✓'); eq([st(N.a2.d_CO_R001),DOC0?st(O.a2.d_CO_R001):'✓'],['✓','✓'],'(a) 「L/C NO.TST2699001」 = 새 판 · 옛 판 둘 다 ✓'); if(DOC0) ok(st(O.a.d_CO_R001)==='△'&&/表記: 空白/.test(O.a.d_CO_R001.why),'(a) 옛 판 = △ 表記: 空白 (REQ-15 같은 꼴)',O.a.d_CO_R001);
eq(st(N.b.d_CO_R001),'✓','(b) 줄 나뉨 「TST2699 / 001」 → ✓');
eq([st(N.c.d_CO_R001),st(N.c.d_PL_R003)],['✗','✗'],'(c) 번호 한 글자 다름 → ✗ (AI 줄도)'); ok(!N.c.d_CO_R001.minor&&!/空白/.test(N.c.d_CO_R001.why),'(c) △ 아님 · 이유 = 없음',N.c.d_CO_R001);
eq([st(N.d.d_CO_R001),st(N.d.d_PL_R003)],['✗','✗'],'(d) 번호 없음 → ✗');
if(DOC0){ eq([st(O.c.d_CO_R001),st(O.d.d_CO_R001)],['✗','✗'],'(c)(d) 옛 판도 ✗ (바뀜 0)'); eq(N.c.d_CO_R001.why,O.c.d_CO_R001.why,'(c) 이유 글 옛 판과 같음'); }
eq(st(N.w.d_CO_R001),'✓','번호가 낱말로 그대로 → ✓ (바뀜 0)');
{ const t={CO:CO('L/C NO.'+LC).replace('EMAIL OLS','EMAILOLS')}, n=run(DOC,t); eq(st(n.d_CO_R002),'△','(e) 문장 줄 空白 차이 (EMAIL OLS ↔ EMAILOLS) → △ 그대로'); ok(/表記: 空白/.test(n.d_CO_R002.why),'(e) 이유 = 表記: 空白',n.d_CO_R002);
  if(DOC0){ const o=run(DOC0,t); eq(n.d_CO_R002,o.d_CO_R002,'(e) 옛 판과 같음'); } }
eq([st(N.a.d_PL_R003),N.a.d_PL_R003.want],['✓',LC],'(f) AI 줄 「L/C number」 → lc_no 로 바꿔 붙음도 ✓');
eq(st(N.b.d_PL_R003),'✓','(f) AI 줄 줄 나뉨도 ✓');
if(DOC0) ok(st(O.a.d_PL_R003)==='△','(f) 옛 판 AI 줄 붙음 = △',O.a.d_PL_R003);
Object.keys(T).forEach(k=>{ if(DOC0) eq(N[k].d_CO_R002,O[k].d_CO_R002,'문장 줄 ('+k+') 옛 판과 같음'); });

console.log('isLcNoWant');
eq([DOC.isLcNoWant(LC,req),DOC.isLcNoWant('tst 2699-001',req),DOC.isLcNoWant('TST2699002',req),DOC.isLcNoWant('EMAIL OLS',req),DOC.isLcNoWant('AB1',{lc_no:'AB1'}),DOC.isLcNoWant(LC,{}),DOC.isLcNoWant(LC,null)],[true,true,false,false,false,false,false],'영숫자 같음 · 6 자 이상 · lc_no 없음 = false');

console.log(`v4965 ${pass} / ${pass+fail}`); if(fail) process.exit(1);
