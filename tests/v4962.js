/* v0.49.6.2 시험 (지시서 D-00 R35S · 결정 #50) — 生成直後チェック · 「D-03 をここで開く」 를 書類担当 みんな에게 (管理者だけ · 試験 を外す)
   가짜 직원 (TEST · example.test) · 네트워크 없음 · AI 0 · 메일 · 下書き 0. node v4962.js [html]
   (0) 판 0.49.6.2 · 푸터 ✦ · r35s 로 되돌리면 v0.49.6.1 (22d2a3b) 와 바이트 같음 · 바뀐 함수 = gcCardHtml · gcOpen 뿐 · 새 함수 = gcAllowed 뿐 · 쓰기 함수 바뀜 0
   (a) gcAllowed (관리자 · 담당 · 보조 · 그 밖 · 코드 없음 · 공백)  (b) 화면 3 꼴 (관리자 / 書類担当 · 書類補助 / 그 밖 사람) — FD 카드 · 겹침 창 (試験 표시 0)
   (c) 판정 문구 · 記録 · ✗ 표시 · D-03 단독 길 (머리 D-03 · コピー) 그대로  (d) 화면 글자 한글 0
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r33m').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.3 (R33M): R33M 바뀜 되돌린 꼴 */
const R35S=require('./r35s'), acorn=require('acorn');
let JSDOM=null; try{ JSDOM=require('jsdom').JSDOM; }catch(e){ JSDOM=null; }
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','22d2a3b:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.2<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.2'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.2 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R35S.html(HTML)===OLD,'r35s 로 되돌리면 v0.49.6.1 (22d2a3b) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:gcCardHtml','doc-app:gcOpen'],'바뀐 함수 = gcCardHtml · gcOpen (보는 사람 · 試験 표시) 뿐');
  eq(gone,[],'없어진 함수 0'); eq(added,['doc-core:gcAllowed'],'새 함수 = gcAllowed 뿐');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|genCheck)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>=12&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · saveDo · lcReadNow …) · gcRun · genCheck (판정) 문자 그대로 ('+ks.length+')',ks.filter(k=>A[k]!==B[k])); }
ok(JSON.stringify(DOC.V496)===JSON.stringify(new Function('module',OLD.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined).V496),'V496 (판정 문구 · 記録 문구) 그대로 (엄격 · #20)');

console.log('(a) gcAllowed');
const DS={ZZA:'T01', ZZB:'T02', ZZC:''};
ok(DOC.gcAllowed({code:'T99', admin:true}, DS, [])===true,'관리자 = 보임');
ok(DOC.gcAllowed({code:'', admin:true}, {}, [])===true,'관리자 (담당 표 없음) = 보임');
ok(DOC.gcAllowed({code:'T01', admin:false}, DS, [])===true,'書類担当 (담당 표의 코드) = 보임');
ok(DOC.gcAllowed({code:'T02', admin:false}, DS, ['T05'])===true,'書類担当 둘째 = 보임');
ok(DOC.gcAllowed({code:'T05', admin:false}, DS, ['T05'])===true,'書類補助 (doc_role) = 보임');
ok(DOC.gcAllowed({code:' T01 ', admin:false}, {ZZA:'T01 '}, [])===true,'앞뒤 공백 = 같은 코드');
ok(DOC.gcAllowed({code:'T07', admin:false}, DS, ['T05'])===false,'그 밖 직원 = 안 보임');
ok(DOC.gcAllowed({code:'', admin:false}, DS, [''])===false,'코드 없음 (마스터에 없는 사람) = 안 보임 (빈 담당 칸과 같아도)');
ok(DOC.gcAllowed(null, DS, [])===false&&DOC.gcAllowed(undefined, null, null)===false,'로그인 정보 없음 = 안 보임');

console.log('(b) 화면 3 꼴');
const take=(re)=>{ const m=HTML.match(re); if(!m) throw new Error('not found '+re); return m[0]; };
const SRC=[take(/\nconst gcMay = [^\n]*\n/), take(/\nfunction gcCardHtml\(iv\)\{[\s\S]*?\n(?=function )/), take(/\nfunction gcOpen\(iv\)\{[\s\S]*?\n(?=\/\* D-03 が )/)].join('\n');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const STAFF=[{code:'T01', email:'t01@example.test'},{code:'T05', email:'t05@example.test', doc_role:'書類補助'},{code:'T07', email:'t07@example.test'},{code:'T99', email:'t99@example.test', portal_admin:true}];
const screen=(email)=>{ const dom=JSDOM?new JSDOM('<!doctype html><body></body>'):null, document=dom?dom.window.document:null;
  const S={me:DOC.meOf(email, STAFF), docStaff:DOC.docStaffMap([{iv_code:'ZZZ', staff:'T01'}]), staff:STAFF};
  const assistStaff=()=>S.staff.filter(r=>String(r[DOC.TODO_RULES.ASSIST_FIELD]||'').trim()===DOC.TODO_RULES.ASSIST_ROLE);
  const GC={iv:'', res:{}, busy:false, err:'', saved:{}, openRow:''}, $=id=>document&&document.getElementById(id);
  const f=new Function('S','DOC','esc','jstHM','GC','GC_D03','assistStaff','$','document','gcRender','gcSumHtml', SRC+';return {card:gcCardHtml("ZZZ9912-91"), open:()=>{ gcOpen("ZZZ9912-91"); return $("dtGc"); }, may:gcMay()};');
  return f(S,DOC,esc,()=>'',GC,'https://mhlee205.github.io/Shipping_Document/index.html',assistStaff,$,document,()=>{},()=>''); };
const sc={admin:screen('t99@example.test'), tanto:screen('t01@example.test'), hojo:screen('t05@example.test'), other:screen('t07@example.test'), none:screen('nobody@example.test')};
['admin','tanto','hojo'].forEach(k=>{ const c=sc[k].card;
  ok(sc[k].may===true&&/data-gcopen="ZZZ9912-91"/.test(c)&&/D-03 をここで開く/.test(c)&&/生成直後チェック/.test(c),'카드 보임 — '+k);
  ok(!/試験/.test(c)&&!/fd-tag/.test(c),'카드 試験 표시 없음 — '+k);
  if(JSDOM){ const o=sc[k].open(); ok(!!o&&/\?iv=ZZZ9912-91/.test(o.querySelector('iframe').getAttribute('src'))&&!/試験/.test(o.innerHTML)&&/D-03 を閉じる/.test(o.innerHTML),'겹침 창 열림 · iframe ?iv= · 試験 표시 없음 — '+k); } });
['other','none'].forEach(k=>{ eq(sc[k].card,'','카드 없음 — '+k); ok(sc[k].may===false,'gcMay false — '+k); if(JSDOM){ ok(sc[k].open()==null,'겹침 창 안 열림 (gcOpen 막힘) — '+k); } });
if(!JSDOM) console.log('  (jsdom 없음 — 겹침 창 시험 SKIP)');

console.log('(c) 그대로인 것');
ok(/gcCardHtml\(r\.iv\)\+'<\/section>'/.test(HTML),'FD タブ 끝에 카드 (fdTabHtml 그대로)');
ok(/D03EMBED\.mark\(R\.n\.ng\?W\.MARK\.replace\('\{n\}',R\.n\.ng\):''\)/.test(HTML)&&DOC.V496.MARK==='✗ {n} — 確認してから','인쇄 · 저장 옆 「✗ n — 確認してから」 (막지 않음) 그대로');
ok(/spPut\(DOC\.genCheckPath\(iv\)/.test(HTML)&&DOC.genCheckPath('zzz9912-91', new Date('2026-12-20T01:02:03Z'))==='古紙/-. AI 活用/D-00/doc_tool/gencheck/ZZZ9912-91_20261220-010203.json','記録 = doc_tool/gencheck/ (새 파일만) 그대로');
ok(/toolBtn\('d03',V17UI\.FD_BTN\)/.test(HTML),'FD タブ D-03 단독 열기 버튼 그대로');
ok(OLD&&(()=>{ const pick=h=>(h.match(/copyBtn = [^\n]*/)||[''])[0]+(h.match(/function copyBtn[\s\S]*?\n\}/)||[''])[0]; return pick(HTML)===pick(OLD); })(),'「コピー」 그대로');
ok(R35S.PAIRS.length===7&&R35S.PAIRS.every(([n,o])=>!/toolBtn|copyBtn|data-open|TOOLS/.test(n+o)),'바뀐 곳 7 곳 = toolBtn · copyBtn · 머리 D-03 (data-open) 줄을 건드리지 않음 (D-03 단독 길 그대로)');
const ui=HTML.slice(HTML.indexOf('const GC = {'), HTML.indexOf('function fdTabHtml0(r){')); eq((ui.match(/spPut\(/g)||[]).length,1,'UI 쓰기 = spPut 1 곳 (gencheck 기록) 그대로');
ok(!/dvWrite|siWrite|chainUpdate|stateWrite|createDraft|sendMail|\/messages/.test(ui),'UI: COMPASS · S/I · 鎖 · 메일 · 下書き 0');

console.log('(d) 화면 글자 한글 0');
{ const add=R35S.PAIRS.map(p=>p[0]).join('\n').split('\n').filter(l=>!/^\s*(\/\*|\*|\/\/)/.test(l.trim())).map(l=>l.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/ .*$/,'')).join('\n');
  ok(!/[가-힣]/.test(add),'이번에 더한 코드 줄 = 한글 0 (주석 포함 · 주석 밖)',add.match(/.{0,30}[가-힣].{0,30}/)); ok(!/[가-힣]/.test(R35S.PAIRS.map(p=>p[0]).join('')),'주석도 한글 0'); }

console.log(fail?'❌ FAIL '+fail+' / '+(pass+fail):'✅ ALL PASS '+pass+'/'+pass);
process.exit(fail?1:0);
