/* v0.49.6.99 시험 (지시서 D-00 R99R · 형님 MSM-35 「가.」 · decisions D-100 · M-184 · 결정 #20) — 가짜 값만 (TST2699-01 · TST2699-02 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.99 · r99r 로 되돌리면 v0.49.6.98 (2d6a5c7) 과 바이트 같음 · 바뀐 함수 = mail30Modal 만 · 새 = eye99R · eye99RHtml · eye99RBind · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · R99G (rr99Check · rr99Bl · rr99G …) 글자 그대로 · 使い方 m76
   (가) eye99R: 船積書類送付 + 읽지 못함 (d.red99) + 다름 아님 (d.block 없음) 일 때만
   (나) 확인 창 (mail30Modal · jsdom · 가짜 Outlook): 못 읽음 → 단추 전 下書き 0 (단추 꺼짐 · 눌러도 0) · 「目で確認しました」 뒤 下書き 1 · 다시 연 화면 = 다시 누름 · 다름 = 단추 없음 · 下書き 단추 없음 · 묶음 2 IV 중 하나만 못 읽음 = 단추 · RR 안 붙임 · ship 아님 = 화면 HTML 이 옛 판과 바이트 같음
   OLDCODE=1 node r99r_test.js = 옛 판 (2d6a5c7) 으로 (가) (나) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99r');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','2d6a5c7:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, NEW=require('./r99s').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:NEW;   /* v0.49.6.100 (R99S): R99S 바뀜 되돌림 (새 시험 = r99s_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.99<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.99'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.99 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99r 로 되돌리면 v0.49.6.98 (2d6a5c7) 과 바이트 같음');
  ok(!HG.test((HTML.match(/const V99R = \{[\s\S]*?\};/)||[''])[0]+(HTML.match(/[^\n]*v0\.49\.6\.99[^\n]*/g)||[]).join('')),'V99R · v0.49.6.99 줄 한글 0');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-app:mail30Modal'],'바뀐 함수 = mail30Modal 만 (빨강 줄 뒤 1 곳 · 下書き 단추 · eye 1 줄 · 누를 때 1 곳)');
    eq(nw,['doc-app:eye99RBind','doc-app:eye99RHtml','doc-core:eye99R'],'새 함수 = eye99R · eye99RHtml · eye99RBind');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-app:rr99Check','doc-app:rr99Bl','doc-core:rr99G','doc-core:rrShipDate99G','doc-core:blOb99G','doc-app:mailDraftModal','doc-app:pre99O','doc-app:ship99Pick','doc-app:mail30Auto','doc-app:mailDraftLog','doc-app:mail30Create'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로'));
    const P=B['doc-core:eye99R']+B['doc-app:eye99RHtml']+B['doc-app:eye99RBind'];
    ok(!/graphMail|sendMail|mail30Create|spPut|graphFetch|stateWrite|dvWrite|siWrite|chainUpdate|fetch\(|localStorage|\.block\s*=/.test(P),'eye99R · eye99RHtml · eye99RBind = 보내기 · 쓰기 · 저장 · 막기 바꿈 0 (누른 것은 화면 안에서만)'); }
  const MJ=require('./r99s').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.100 (R99S): m77 → m76 */
  ok(MJ.version==='m76'&&MJ.tool==='v0.49.6.99','使い方 m76 (tool v0.49.6.99)', {v:MJ.version, t:MJ.tool});
  ok(J(MJ).indexOf('目で確認しました（RR と B/L の日付を見比べました）」を押すまで')>=0,'使い方 = 「目で確認しました」 を押すまで 下書き 단추 1 줄');
  ok(!HG.test(J(MJ)),'使い方 한글 0');
  ok(R.manual(MJ).version==='m75','r99r.manual = m75 로 되돌림');
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99r\.js',/.test(t)&&/\[html,'0\.49\.6\.(99|100|101|102|103|104|105)'\]/.test(t),'run_all = r99r · check.js 판 0.49.6.99'); }
}

/* (가) eye99R */
function suite(D){ console.log('(가) eye99R');
  if(typeof D.eye99R!=='function'){ for(let i=0;i<5;i++) ok(false,'eye99R 없음 ('+i+')'); return; }
  ok(D.eye99R({kind:'ship', red99:['RR の船積日が読めません — 目で確認（RR に字がない（スキャン））']})===true,'船積書類送付 · 못 읽음 · 다름 없음 = 단추');
  ok(D.eye99R({kind:'ship', block:'RR の船積日（2026-11-30）と B/L の On Board 日（2026-12-01）が違います — RR を作り直してください', red99:['x']})===false,'다름 (block) 있음 = 단추 없음 (下書き 그대로 막음)');
  ok(D.eye99R({kind:'ship'})===false&&D.eye99R({kind:'ship', red99:[]})===false,'빨강 없음 = 단추 없음');
  ok(D.eye99R({kind:'depo', red99:['x']})===false&&D.eye99R(null)===false,'船積書類送付 아님 = 단추 없음');
  ok(typeof D.V99R==='object'&&D.V99R.BTN==='目で確認しました（RR と B/L の日付を見比べました）'&&!HG.test(J(D.V99R)),'단추 글 = 지시서 그대로 · 한글 0'); }

/* (나) 확인 창 — mail30Modal 을 꺼내 jsdom + 가짜 부품 (Outlook = 세기만) */
async function modalSuite(H){ console.log('(나) 확인 창 (mail30Modal)');
  const {JSDOM}=require('jsdom'), M=fnMap(H), names=['mail30Modal','eye99RHtml','eye99RBind'].filter(n=>M['doc-app:'+n]);
  if(!M['doc-app:mail30Modal']){ ok(false,'mail30Modal 없음'); return; }
  const DOC=core(H);
  const open=async d=>{ const dom=new JSDOM('<!doctype html><div id="dtModal" hidden><div id="dtModalBox"></div></div>'), W=dom.window, made=[];
    const mk=new Function('DOC','document','navigator','$','esc','modal','bindClose','mailMe','mailSrcInfo','MAIL_OUR_RE','splitAddr','toast','render','mail30Create',
      names.map(n=>M['doc-app:'+n]).join('\n')+';return mail30Modal;');
    const $=id=>W.document.getElementById(id), esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const modal=h=>{ $('dtModalBox').innerHTML=h; $('dtModal').hidden=false; };
    const f=mk(DOC, W.document, {clipboard:{writeText:async()=>{}}}, $, esc, modal, ()=>{}, ()=>({name:'TEST TARO', email:'taro@example.test'}), async()=>{ throw new Error('x'); }, /TESTCO/i,
      s=>String(s||'').split(/[;,\s]+/).map(x=>x.trim()).filter(x=>/@/.test(x)), ()=>{}, ()=>{},
      async(dd,html)=>{ made.push(dd.subject); return {m:{id:'m1'}, quote:'', back:{html, to:dd.to, cc:dd.cc, subject:dd.subject}}; });
    W.document.querySelector('#dtModalBox').classList; await f(d); return {W, $, made, box:()=>$('dtModalBox').innerHTML, click:async id=>{ const e=$(id); if(e&&e.onclick) await e.onclick(); } }; };
  const D=x=>Object.assign({kind:'ship', type:'ship', iv:'TST2699-01', title:'t', subject:'Shipping docs for TST2699-01', body:'b', to:['buyer@example.test'], cc:[], srcId:'', att:[{id:'a1', name:'TST2699-01_RR.pdf', as:'TST2699-01_RR.pdf'}], greet:false, warn:[]}, x||{});
  const RED='RR の船積日が読めません — 目で確認（RR に字がない（スキャン））';
  { const o=await open(D({red99:[RED]})), mk=o.$('dtMdMake'), eb=o.$('dtMdEye99R');
    ok(!!eb&&eb.textContent==='目で確認しました（RR と B/L の日付を見比べました）','못 읽음 = 빨강 줄 아래 「目で確認しました」 단추');
    ok(!!mk&&mk.disabled===true,'못 읽음 = 「下書きを作る」 꺼짐 (누르기 전)');
    await o.click('dtMdMake'); eq(o.made.length,0,'단추 전 下書き 0 (꺼진 단추의 onclick 을 불러도 0)');
    ok(/目で確認しました」 を押してください/.test(o.$('dtMdSt').textContent),'단추 전 누르면 = 안내 1 줄');
    await o.click('dtMdEye99R'); ok(mk.disabled===false&&eb.disabled===true&&!!o.$('dtMdEyeOk'),'누른 뒤 = 「下書きを作る」 켜짐 · 확인 단추 꺼짐 · 「この画面だけ」');
    await o.click('dtMdMake'); eq(o.made.length,1,'누른 뒤 下書き 1');
    const o2=await open(D({red99:[RED]})); ok(o2.$('dtMdMake').disabled===true,'다시 연 화면 = 다시 누름 (꺼짐)'); await o2.click('dtMdMake'); eq(o2.made.length,0,'다시 연 화면 · 단추 전 下書き 0'); }
  { const o=await open(D({block:'RR の船積日（2026-11-30）と B/L の On Board 日（2026-12-01）が違います — RR を作り直してください'}));
    ok(!o.$('dtMdEye99R')&&!o.$('dtMdMake')&&!!o.$('dtMdBlock'),'다름 = 확인 단추 없음 · 下書き 단추 없음 (그대로 막음)'); }
  { const o=await open(D({att:[{id:'a1',name:'TST2699-01_RR.pdf',as:'TST2699-01_RR.pdf'},{id:'a2',name:'TST2699-02_RR.pdf',as:'TST2699-02_RR.pdf'}], bundle:['TST2699-02'], red99:['TST2699-02: '+RED]}));
    ok(!!o.$('dtMdEye99R')&&o.$('dtMdMake').disabled===true,'묶음 2 IV 중 하나만 못 읽음 = 단추 (묶음 전체 下書き 꺼짐)'); await o.click('dtMdEye99R'); await o.click('dtMdMake'); eq(o.made.length,1,'묶음 · 누른 뒤 下書き 1'); }
  { const o=await open(D({att:[{id:'f',name:'TST2699-01_FD.pdf',as:'TST2699-01_FD.pdf'}]})); ok(!o.$('dtMdEye99R')&&o.$('dtMdMake').disabled===false,'RR 안 붙임 = 단추 없음 · 下書き 켜짐'); await o.click('dtMdMake'); eq(o.made.length,1,'RR 안 붙임 = 下書き 1 (옛 판과 같음)'); }
  return open; }

(async()=>{
  if(OLDCODE){ const D0=core(OLD); const f0=fail; suite(D0); await modalSuite(OLD); console.log('OLDCODE (2d6a5c7) 결과', pass,'PASS', fail-f0,'FAIL'); return; }
  suite(core(HTML)); await modalSuite(HTML);
  /* (다) RR 안 붙임 · ship 아님 · 같음 = 화면 HTML 이 옛 판과 바이트 같음 */
  if(OLD){ console.log('(다) 옛 판과 같은 화면');
    const tm=s=>s.replace(/\s+/g,' ');
    const run=async(H,d)=>{ const {JSDOM}=require('jsdom'), M=fnMap(H), names=['mail30Modal','eye99RHtml','eye99RBind'].filter(n=>M['doc-app:'+n]), DOC=core(H), W=new JSDOM('<!doctype html><div id="dtModal" hidden><div id="dtModalBox"></div></div>').window;
      const $=id=>W.document.getElementById(id), esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      const f=new Function('DOC','document','navigator','$','esc','modal','bindClose','mailMe','mailSrcInfo','MAIL_OUR_RE','splitAddr','toast','render','mail30Create', names.map(n=>M['doc-app:'+n]).join('\n')+';return mail30Modal;')(DOC, W.document, {}, $, esc, h=>{ $('dtModalBox').innerHTML=h; }, ()=>{}, ()=>({name:'TEST TARO', email:'taro@example.test'}), async()=>{ throw new Error('x'); }, /TESTCO/i, s=>String(s||'').split(/[;,\s]+/).filter(x=>/@/.test(x)), ()=>{}, ()=>{}, async()=>({}));
      await f(JSON.parse(J(d))); return $('dtModalBox').innerHTML; };
    const base={kind:'ship', type:'ship', iv:'TST2699-01', title:'t', subject:'s', body:'b', to:['buyer@example.test'], cc:[], srcId:'', att:[{id:'f',name:'TST2699-01_FD.pdf',as:'TST2699-01_FD.pdf'}], greet:false, warn:['w']};
    for(const [d,m] of [[base,'RR 안 붙임'],[Object.assign({},base,{kind:'depo', type:'depo', red99:['x']}),'ship 아님 (빨강 있어도)'],[Object.assign({},base,{att:base.att.concat([{id:'r',name:'TST2699-01_RR.pdf',as:'TST2699-01_RR.pdf'}])}),'RR 붙임 · 날짜 같음 (빨강 없음)'],[Object.assign({},base,{block:'違います'}),'다름 (block)']]){
      const a=await run(OLD,d), b=await run(HTML,d); ok(a===b&&a.length>500,m+' = 확인 창 HTML 이 옛 판과 바이트 같음',{a:tm(a).slice(0,200), b:tm(b).slice(0,200)}); }
    { const d=Object.assign({},base,{red99:['RR の船積日が読めません — 目で確認（x）']}), a=await run(OLD,d), b=await run(HTML,d);
      ok(a!==b&&b.indexOf('id="dtMdEye99R"')>0&&a.indexOf('id="dtMdMake">')>0&&/id="dtMdMake" disabled/.test(b),'못 읽음만 = 확인 단추 + 下書き 단추 disabled (옛 판 = 바로 만들 수 있었음)'); } }
  /* R99G 시험 기대값: rr99Check 결과 (d.block · d.red99) 바뀜 0 → r99g_test 기대값 바꿈 0 (r99g_test 는 r99h 사슬로 되돌린 html 을 봄) */
  console.log((fail?'❌':'✅')+' r99r '+pass+' PASS · '+fail+' FAIL'); if(fail) process.exitCode=1; })();
