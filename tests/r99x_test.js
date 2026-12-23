/* v0.49.6.102 시험 (지시서 D-00 R99X · 미츠나리 M-223 · M-221 · 결정 #20 · #47 · #52) — 가짜 값만 (TEST2699-01 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.102 · r99x 로 되돌리면 v0.49.6.101 (5386284) 과 바이트 같음 · 바뀐 함수 = psState · scState 만 · 새 함수 0 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m79
   (가) ミツナリ確認 · S/I 確認 의 error no_reqs + items 0 = st err (빨강 · OK 아님 · 下書き 前 gate 그대로) · 새 문구 · 「もう一度依頼してください」 없음 · 자동 재의뢰 길 (none · old) 아님
   (나) no_lc 줄 · 다른 오류 (ERR) · FD/S/I 바뀜 (old) · 판정 (ok · ng · review) = 옛 판과 같음 · no_reqs 라도 items 있음 = 옛 판과 같음
   (다) 격자 — 바뀜 = no_reqs + items 0 의 줄 (err → err) 만
   OLDCODE=1 node r99x_test.js = 옛 판 (5386284) 으로 (가) (나) (다) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99x');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5386284:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, NEW=require('./r99z').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:NEW;
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const WANT_PS='ミツナリ確認: 未確認 — L/C の要件（45A · 46A · 47A）を読み取れませんでした — L/C 原文と書類を目で確認（もう一度依頼しても同じです）';
const WANT_SC='ミツナリ S/I 確認: 未確認 — L/C の要件（45A · 46A · 47A）を読み取れませんでした — L/C 原文と書類を目で確認（もう一度依頼しても同じです）';
const AGAIN='もう一度依頼してください';

const D=core(HTML), D0=OLD?core(OLD):null;
/* 가짜 FD · 결과 (R99W 엔진의 no_reqs 꼴: fd {name, size} · cannot 1 줄 · items 0 · verdict review) */
const FD={name:'TEST2699-01_FD.pdf', size:12345, lastModified:'2026-12-23T01:00:00Z'};
const NOW=Date.parse('2026-12-23T03:00:00Z');
const WHY='L/C の要件（45A · 46A · 47A）を読み取れませんでした — L/C 原文と書類を目で確認';
const RES=(error, extra)=>Object.assign({at:'2026-12-23T11:00:00+09:00', verdict:'review', error, items:[], cannot:[{what:'L/C', why:WHY}], counts:{ok:0, ng:0, review:0, cannot:1}, fd:{name:FD.name, size:FD.size}, si_sig:'abcd1234-10'}, extra||{});
const SIG='abcd1234-10';

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.102<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.102'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.102 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99x 로 되돌리면 v0.49.6.101 (5386284) 과 바이트 같음');
  ok(!HG.test((HTML.match(/[^\n]*v0\.49\.6\.102[^\n]*/g)||[]).join('')+R.PAIRS.map(p=>p[0]).join('')),'v0.49.6.102 줄 · 새 글 한글 0');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-core:psState','doc-core:scState'],'바뀐 함수 = psState · scState 만');
    eq(nw,[],'새 함수 0 (상수 V99X 만)');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-core:psGateNeed','doc-app:psFdHtml','doc-app:psAfter','doc-app:psRequest','doc-app:psLoad','doc-app:scAfter','doc-app:scView','doc-app:scRequest','doc-app:scHtml'].forEach(k=>ok(A[k]===B[k],k+' 글자 그대로 (자동 재의뢰 · 버튼 · gate)'));
    [['doc-core:psState'],['doc-core:scState']].forEach(([k])=>{ const a=A[k].split('\n'), b=B[k].split('\n'), add=b.filter(l=>a.indexOf(l)<0);
      ok(a.every(l=>b.indexOf(l)>=0)&&add.length===1&&/res\.error==='no_reqs'&&!\(res\.items\|\|\[\]\)\.length\) return \{st:'err', line:V99X\.NO_REQS/.test(add[0]),k+' = 옛 줄 전부 글자 그대로 + no_reqs 1 줄', add);
      const i=b.findIndex(l=>/res\.error==='no_lc'/.test(l)); ok(i>=0&&/no_reqs/.test(b[i+1]||''),k+' no_reqs 줄 = no_lc 줄 바로 뒤'); }); }
  const MJ=require('./r99z').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.103 (R99Z): m80 → m79 */
  ok(MJ.version==='m79'&&MJ.tool==='v0.49.6.102','使い方 m79 (tool v0.49.6.102)', {v:MJ.version, t:MJ.tool});
  { const s=(MJ.sections||[]).find(x=>x.id==='8-3')||{}; ok(/未確認 — L\/C の要件（45A · 46A · 47A）を読み取れませんでした/.test(s.md||'')&&/もう一度依頼しても同じです/.test(s.md||''),'使い方 8-3 에 no_reqs 1 줄'); }
  ok(!HG.test(J(MJ)),'使い方 한글 0');
  ok(R.manual(MJ).version==='m78','r99x.manual = m78 로 되돌림');
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99x\.js',/.test(t)&&(V=>V.ge(V.runAll(t),'0.49.6.102'))(require('./ver')),'run_all = r99x · check.js 판 0.49.6.102'); }
  ok(typeof D.V99X==='object'&&D.V99X.NO_REQS.indexOf('{h}: 未確認 — ')===0&&!HG.test(J(D.V99X))&&D.V99X.NO_REQS.indexOf(AGAIN)<0,'V99X 글 · 한글 0 · 「もう一度依頼してください」 0');
}

/* (가) no_reqs = 未確認 · 目で確認 · 「もう一度依頼してください」 없음 */
function suiteA(DD){ console.log('(가) no_reqs + items 0 → err · 새 문구');
  const p=DD.psState(RES('no_reqs'), FD, null, NOW);
  eq(p.st,'err','ミツナリ確認 no_reqs = st err (빨강 · OK 아님)');
  eq(p.line, WANT_PS, 'ミツナリ確認 no_reqs 문구');
  ok(String(p.line).indexOf(AGAIN)<0,'ミツナリ確認 no_reqs 에 「もう一度依頼してください」 없음', p.line);
  ok(DD.psGateNeed(p)===true,'下書き 前 gate = 이유 묻기 그대로 (OK 아님)');
  ok(p.st!=='none'&&p.st!=='old','자동 재의뢰 길 (none · old) 아님 — 같은 FD 로 다시 돌지 않음');
  const p2=DD.psState(RES('no_reqs',{fd:{name:FD.name}}), FD, null, NOW); eq(p2.line, WANT_PS, 'fd 크기 없는 결과도 같은 FD = 같은 문구');
  const s=DD.scState(RES('no_reqs'), SIG, null, NOW);
  eq(s.st,'err','S/I 確認 no_reqs = st err');
  eq(s.line, WANT_SC, 'S/I 確認 no_reqs 문구');
  ok(String(s.line).indexOf(AGAIN)<0,'S/I 確認 no_reqs 에 「もう一度依頼してください」 없음', s.line);
  ok(s.st!=='none'&&s.st!=='old','S/I 確認 자동 재의뢰 길 아님'); }

/* (나) 다른 것 = 옛 판과 같음 */
function suiteB(DD){ console.log('(나) no_lc · 다른 오류 · old · 판정 = 옛 판과 같음');
  if(!D0){ ok(false,'옛 판 없음'); return; }
  const NOLC=RES('no_lc',{cannot:[{what:'L/C', why:'L/C 原文なし'}]});
  eq(DD.psState(NOLC, FD, null, NOW), D0.psState(NOLC, FD, null, NOW), 'ミツナリ確認 no_lc 줄 그대로');
  ok(/L\/C 未読取/.test(DD.psState(NOLC, FD, null, NOW).line),'no_lc = 「L/C 未読取」 (R96L1)');
  eq(DD.scState(NOLC, SIG, null, NOW), D0.scState(NOLC, SIG, null, NOW), 'S/I 確認 no_lc 줄 그대로');
  const ERR=RES('engine',{cannot:[{what:'AI', why:'API timeout'}]});
  eq(DD.psState(ERR, FD, null, NOW), D0.psState(ERR, FD, null, NOW), 'ミツナリ確認 다른 오류 (ERR) 그대로');
  ok(DD.psState(ERR, FD, null, NOW).line.indexOf(AGAIN)>0,'다른 오류 = 「もう一度依頼してください」 그대로');
  eq(DD.scState(ERR, SIG, null, NOW), D0.scState(ERR, SIG, null, NOW), 'S/I 確認 다른 오류 그대로');
  const HAS=RES('no_reqs',{items:[{status:'review', tag:'46A-1'}], counts:{review:1}});
  eq(DD.psState(HAS, FD, null, NOW), D0.psState(HAS, FD, null, NOW), 'no_reqs 라도 items 있음 = 옛 판과 같음');
  eq(DD.psState(RES('no_reqs'), {name:'TEST2699-01_FD (2).pdf', size:1}, null, NOW), D0.psState(RES('no_reqs'), {name:'TEST2699-01_FD (2).pdf', size:1}, null, NOW), 'FD 바뀜 = old (재의뢰) 그대로');
  eq(DD.scState(RES('no_reqs'), 'zzzz-1', null, NOW), D0.scState(RES('no_reqs'), 'zzzz-1', null, NOW), 'S/I 바뀜 = old 그대로');
  eq(DD.psState(RES('no_reqs'), FD, {t0:NOW-60e3, hm:'11:59'}, NOW), D0.psState(RES('no_reqs'), FD, {t0:NOW-60e3, hm:'11:59'}, NOW), '기다리는 의뢰 = wait 그대로');
  eq(DD.psState(RES('no_reqs'), null, null, NOW), D0.psState(RES('no_reqs'), null, null, NOW), 'FD 없음 = nofd 그대로'); }

/* (다) 격자 */
function suiteC(DD){ console.log('(다) 격자 — 바뀜 = no_reqs + items 0 만');
  if(!D0){ ok(false,'옛 판 없음'); return; }
  const ERRS=[undefined,'','no_lc','no_reqs','engine','no_fd'], VER=['ok','ng','review',undefined], ITS=[[],[{status:'ng',tag:'46A-1'}]], FDS=[FD,{name:'X_FD.pdf',size:1},null], REQ=[null,{t0:NOW-60e3,hm:'1'},{t0:NOW-60*60e3,hm:'1'}];
  let n=0; const diff=[];
  ERRS.forEach(e=>VER.forEach(v=>ITS.forEach(it=>FDS.forEach(f=>REQ.forEach(q=>{ const r=RES(e,{verdict:v, items:it}); n++;
    const a=D0.psState(r,f,q,NOW), b=DD.psState(r,f,q,NOW); if(J(a)!==J(b)) diff.push({k:'ps',e,v,n:it.length,f:f&&f.name,q:!!q,a,b});
    const sg=f===FD?SIG:'other', c=D0.scState(r,sg,q,NOW), d=DD.scState(r,sg,q,NOW); if(J(c)!==J(d)) diff.push({k:'sc',e,v,n:it.length,q:!!q,a:c,b:d}); })))));
  ok(diff.length>0&&diff.every(x=>x.e==='no_reqs'&&x.n===0&&!x.q&&x.a.st==='err'&&x.b.st==='err'),'격자 '+n+' × 2 꼴 — 바뀜 = no_reqs · items 0 · 의뢰 없음 의 줄만 (st err 그대로 · '+diff.length+')', diff.filter(x=>!(x.e==='no_reqs'&&x.n===0&&!x.q&&x.a.st==='err'&&x.b.st==='err')).slice(0,3));
  ok(diff.every(x=>x.b.line===(x.k==='ps'?WANT_PS:WANT_SC)),'바뀐 줄 = 새 문구 만'); }

const run=DD=>{ suiteA(DD); suiteB(DD); suiteC(DD); };
run(D);
console.log((OLDCODE?'[OLDCODE 5386284] ':'')+'r99x: '+pass+' PASS · '+fail+' FAIL');
if(!OLDCODE&&fail) process.exit(1);
