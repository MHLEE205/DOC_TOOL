/* v0.49.6.93 시험 (지시서 D-00 R99L · 미츠나리 M-200 · 결정 #20 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.93 · r99l 로 되돌리면 v0.49.6.92 (3003e4f) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 단계 함수 본문 그대로 · loadAll 의 await 순서 그대로
   (가) loadAll 끝 (진짜 글자를 잘라 가짜 함수 · 가짜 시간) — 단계 순서 옛 판과 같음 · FD 메일 검색 · B/L 照合 前回 · L/C 呈示期間 은 그대로 기다림 (옮긴 단계 0) · 단계별 시간 1 줄씩 · seq 바뀜 = 안 셈
   (나) 관리자만 — perfStepsHtml99L 은 S.me.admin 조건 안 · 직원 화면 0 · 보존 0 (메모리) · 문구 한글 0 · PERF.note() 그대로
   (다) 왜 옮기지 않았나 (글자 고정) — aclAutoDraftRun → ivRow → TODO.fdState (FD 메일 검색 결과) → FD 済 → ACL 참고 (aclLater) = 쓰기 단계가 결과를 씀
   OLDCODE=1 node r99l_test.js = 옛 판 (3003e4f) 으로 (가) · (나) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99m').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.94 (R99M): R99M 바뀜 되돌림 (새 판은 r99m) */
const R=require('./r99l');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3003e4f:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const IV='TST2699-01';
const STEPS=['メール · 保存の入口 を待つ','PORTAL 自動 (ptAutoRun)','FD メール検索 (fdSearchRun)','B/L 照合 前回 (blLatestLoad)','L/C 呈示期間 (presLoadAll)','鎖 (chainActiveLoad)','下書きの記録 (mailDoneLoad)','ACL 自動下書き (aclAutoDraftRun)','B/L 自動チェック (blChkAutoRun)','ACL 相違 B/L (aclBlFixRun)','下書きの記録 2 回目'];
const perfSrc=H=>{ const a=H.indexOf('const perfNow = '), b=H.indexOf('const PERF = {'), e=H.indexOf('}};',b); if(a<0||b<0||e<0) return null; return H.slice(a, H.indexOf('\n',a))+'\n'+H.slice(b,e+3); };

/* (가) loadAll 의 끝 (await mailP ~ try 끝) 을 진짜 글자 그대로 잘라 가짜 함수로 */
function tailOf(H){ const F=fnMap(H), la=F['doc-app:loadAll']; if(!la) return null; let a=la.indexOf('    if(seq===S.loadSeq) PERF.lap(null); await mailP;'); if(a<0) a=la.indexOf('    await mailP;'); const b=la.indexOf("  }catch(e){ prog('読み込み失敗"); if(a<0||b<0) return null; return {src:la.slice(a,b), F}; }
async function tail(H, opt){ const T=tailOf(H), P=perfSrc(H); if(!T||!P) return null; const o=opt||{}, ev=[], S={loadSeq:1, me:{admin:true}}, TODO={fdState:{}};
  const PERF=new Function(P+';return PERF;')(); PERF.start();
  const st=(n,ms,f)=>async()=>{ ev.push(n+':start'); await sleep(ms); if(f) f(); ev.push(n); };
  const stubs={S, TODO, PERF, renderSoon:()=>ev.push('render'), mailP:sleep(o.mailMs||20).then(()=>ev.push('mailP')),
    ptAutoRun:st('ptAuto',5), fdSearchRun:st('fdSearch',o.fdMs||60,()=>{ TODO.fdState[IV]={at:'2026-12-21T00:00:00Z'}; }), blLatestLoad:st('blLatest',o.blMs||30), presLoadAll:st('pres',o.presMs||40),
    blx99IBg:()=>{ ev.push('blxStart'); return sleep(5); }, chainActiveLoad:st('chain',5), mailDoneLoad:st('mailDone',5),
    aclAutoDraftRun:async()=>{ ev.push('aclAuto'+(TODO.fdState[IV]?'_afterFd':'_beforeFd')); await sleep(5); if(o.bumpSeq) S.loadSeq=2; }, blChkAutoRun:st('blChkAuto',5), aclBlFixRun:st('aclBlFix',5)};
  const names=Object.keys(stubs), f=new Function(...names, 'return async function t(seq){\n'+T.src+'\n};');
  await f(...names.map(n=>stubs[n]))(1); ev.push('tailEnd'); await sleep(20); return {ev, PERF, S}; }

async function suite(H, T){ const ok=T.ok, eq=T.eq; const F=fnMap(H);
  console.log('(가) loadAll 끝 — 순서 · 기다림 그대로 · 단계별 시간');
  const r=await tail(H, {fdMs:60, blMs:30, presMs:40}); ok(!!r,'loadAll 끝 · PERF 잘라냄');
  if(r){ const i=n=>r.ev.indexOf(n);
    ok(i('fdSearch')>=0&&i('blLatest')>i('fdSearch')&&i('pres')>i('blLatest')&&i('aclAuto_afterFd')>i('pres'),'FD 메일 검색 · B/L 照合 前回 · L/C 呈示期間 = 끝난 뒤 ACL 자동 下書き (옮기지 않음 · ACL 은 FD 검색 결과를 본 뒤)',r.ev);
    if(OLD&&H!==OLD){ const r0=await tail(OLD,{}); const strip=e=>e.filter(x=>!/:start$/.test(x)); eq(r0&&strip(r0.ev),strip(r.ev),'단계 순서 = 옛 판 (3003e4f) 과 같음'); }
    const L=r.PERF.st||[]; eq(L.map(x=>x[0]),STEPS,'단계별 시간 11 줄 (메일 ~ 下書きの記録 2 回目 · 순서대로)');
    const g=k=>(L.find(x=>x[0]===k)||[])[1]; ok(g(STEPS[2])>=50&&g(STEPS[2])<400&&g(STEPS[3])>=25&&g(STEPS[4])>=35,'걸린 ms = 그 단계 시간 (가짜 60 · 30 · 40)',L);
    const s=r.PERF.steps?r.PERF.steps():[]; ok(s.length===11&&/^読み込み完了の後 · FD メール検索 \(fdSearchRun\) \d+\.\d 秒 \(\d+ ms\)$/.test(s[2])&&!HG.test(s.join('')),'표시 글 = 일본어 · 초 · ms (한글 0)',s[2]); }
  { const r2=await tail(H, {bumpSeq:true}); if(r2){ const L=(r2.PERF.st||[]).map(x=>x[0]); ok(L.length>0&&L.indexOf('ACL 自動下書き (aclAutoDraftRun)')<0&&L.indexOf('B/L 自動チェック (blChkAutoRun)')<0,'seq 바뀜 (↻ 更新) = 옛 읽기의 시간 안 셈',L); } else ok(false,'seq 시험'); }
  { const P=perfSrc(H); const PERF=P&&new Function(P+';return PERF;')(); ok(!!(PERF&&PERF.lap&&PERF.steps),'PERF.lap · steps 있음');
    if(PERF&&PERF.lap){ PERF.lap('x'); eq(PERF.st,[],'start 전 = 안 셈'); PERF.start(); PERF.lap('y'); eq(PERF.st,[],'lap(null) 전 = 안 셈 (기준 없음)'); PERF.lap(null); PERF.lap('z'); ok(PERF.st.length===1&&PERF.st[0][0]==='z','lap(null) 뒤 1 줄'); PERF.start(); eq(PERF.st,[],'새 읽기 = 지움');
      PERF.marks={first:1200, folders:5400, mail:8000, save:9100}; eq(PERF.note(),'初回表示 1.2 秒 · フォルダ 5.4 秒 · メール 8.0 秒 · 保存の入口 9.1 秒 · 画面が止まった最長 0.0 秒','PERF.note() 글 그대로 (段階 줄은 따로)'); } }

  console.log('(나) 관리자만 · 저장 0');
  const fn=F['doc-app:perfStepsHtml99L']; ok(!!fn,'perfStepsHtml99L 있음');
  if(fn){ const P=perfSrc(H); const mk=new Function('esc', P+'\n'+fn+';return {PERF, perfStepsHtml99L};'); const X=mk(s=>String(s).replace(/</g,'&lt;'));
    eq(X.perfStepsHtml99L(),'','시간 없음 = 아무것도 안 냄'); X.PERF.start(); X.PERF.lap(null); X.PERF.lap('<A>'); X.PERF.lap('B'); const h=X.perfStepsHtml99L();
    ok(/^<div class="dt-note" id="dtPerfSteps">読み込み完了の後 · &lt;A> [\d.]+ 秒 \(\d+ ms\)<br>読み込み完了の後 · B /.test(h),'1 단계 = 1 줄 (<br>) · esc',h); }
  { const uses=(H.match(/[^\n]*perfStepsHtml99L\(\)[^\n]*/g)||[]).filter(l=>!/function perfStepsHtml99L/.test(l));
    ok(uses.length===2&&uses.every(l=>/S\.me\.admin\?(?:'<div class="dt-note">'\+esc\(PERF\.note\(\)\)\+'<\/div>'\+)?perfStepsHtml99L\(\):''/.test(l)),'부르는 곳 2 (使い方 · 今日やること 의 관리자 PERF 줄) = 모두 S.me.admin 조건 안',uses.length);
    ok(!!F['doc-app:v8Help']&&/perfStepsHtml99L\(\)/.test(F['doc-app:v8Help'])&&!!F['doc-app:renderTodo']&&/perfStepsHtml99L\(\)/.test(F['doc-app:renderTodo']),'v8Help · renderTodo 의 관리자 줄'); }
  { const P=perfSrc(H)||'', src=P+(fn||''); ok(!/spPut|lsSet|localStorage|indexedDB|stateWrite|fetch\(/.test(src),'PERF · perfStepsHtml99L = 메모리만 (저장 · 보내기 0)'); }

  console.log('(다) 옮기지 않은 이유 (글자 고정)');
  ok(/const r=ivRow\(b\), c=r\.cells\.acl/.test(F['doc-app:aclAutoDraftRun']||'')&&/fdState:TODO\.fdState\[iv\]/.test(F['doc-app:ivRow']||'')&&/TODO\.fdState\[iv\]=\{at, subject:f\.subject/.test(F['doc-app:fdSearchRun']||''),'aclAutoDraftRun → ivRow → TODO.fdState ← fdSearchRun (FD 메일 검색 결과를 쓰기 단계가 씀)');
  ok(/const later=bl\|\|fd,/.test(H)&&/fs0&&fs0\.at\?cell\('done','FD 送付メールあり/.test(H),'FD 済 (메일) → ACL 참고 (aclLater) — 판정 글자 그대로');
  ok(/await stateWrite\('fd', iv/.test(F['doc-app:fdSearchRun']||''),'fdSearchRun 자체가 SharePoint 에 기록 (stateWrite) = 쓰기 단계 꼴');
  return T; }

(async()=>{
if(process.env.OLDCODE){ let f=0,p=0; const T={ok:(c,m)=>{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}; try{ await suite(OLD,T); }catch(e){ f++; console.log('  옛 판 예외',e.message); } console.log('옛 판 (3003e4f): PASS '+p+' · FAIL '+f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.93<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.93'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.93 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99l 로 되돌리면 v0.49.6.92 (3003e4f) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:loadAll','doc-app:renderTodo','doc-app:v8Help'],'바뀐 함수 = loadAll (단계 시간) · renderTodo · v8Help (관리자 PERF 줄)');
  { const aw=s=>(s.match(/await (\w+)\(/g)||[]).join(','); eq(aw(B['doc-app:loadAll']),aw(A['doc-app:loadAll']),'loadAll 의 await 순서 · 수 그대로 (뒤로 옮긴 단계 0)');
    const a=A['doc-app:loadAll'].split('\n'), b=B['doc-app:loadAll'].split('\n'), norm=l=>l.replace(/if\(seq===S\.loadSeq\) PERF\.lap\((?:null|'[^']*')\);\s?/g,'').replace(/if\(seq===S\.loadSeq\)\{ (await [^;]*;) \}/,'if(seq===S.loadSeq) $1').replace(/ +(?=\})/g,' ');
    const d=b.filter((l,i)=>norm(l)!==norm(a[i]||'')).length; ok(a.length===b.length,'loadAll 줄 수 그대로',[a.length,b.length]);
    ok(b.filter(l=>/PERF\.lap/.test(l)).length===11,'PERF.lap 줄 11 (lap(null) 포함)'); }
  eq(Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).filter(k=>A[k]!==B[k]),[],'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-app:perfStepsHtml99L'],'새 함수 1 (guard* 새로 0)');
  ok(['fdSearchRun','blLatestLoad','presLoadAll','presLoad','blx99ILoad','blx99IBg','chainActiveLoad','mailDoneLoad','ptAutoRun','aclAutoDraftRun','blChkAutoRun','aclBlFixRun','ivRow','ivFdDone','todoExtraOf'].every(n=>A['doc-app:'+n]&&A['doc-app:'+n]===B['doc-app:'+n]),'단계 함수 · 판정 · 표시 본문 글자 그대로');
  { const c=s=>(s.match(/FD_SEARCH:\{[^}]*\}/)||[''])[0]; ok(c(OLD)!==''&&c(OLD)===c(HTML),'FD_SEARCH 상한 (conc 2 · max 40 · 6 시간) 그대로'); } }
else ok(false,'git 3003e4f 을 읽지 못함');
await suite(HTML,{ok,eq});
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99l\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[3-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99l · check.js 판 0.49.6.93'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(M.version==='m72'&&M.tool==='v0.49.6.91','使い方 그대로 m72 (관리자 기능 · 직원 화면 바뀜 0)',{v:M.version,t:M.tool}); }
console.log((fail?'❌':'✅')+' r99l: PASS '+pass+' · FAIL '+fail); if(fail) process.exitCode=1;
})();
