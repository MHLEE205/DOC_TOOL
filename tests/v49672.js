/* v0.49.6.72 시험 (지시서 D-00 R98B · 결정 #123 · #124 ④) — 가짜 값만 (TEST-IV · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 fetch)
   (0) 판 0.49.6.72 · 푸터 ✦ · r98b 로 되돌리면 v0.49.6.71 (ed15f37) 와 바이트 같음 · 바뀐 함수 = graphFetch · spChildren · v8Start (1 분 시계) 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m59 그대로 · 바뀐 줄 한글 0
   ① 목록 파일 이름 · 문지기 (guardIndex98) · 합치기 · 맞추기 계산 (순수 함수)
   ② 쓰기 1 번 = 원본 1 + 목록 고침 1 (If-Match) · 원본 응답은 부르는 쪽이 그대로 읽음
   ③ 412 = 다시 읽어 합침 · 412 × 3 = 목록 실패 → 원본 성공 그대로 + err_log · 목록 500 · 목록 형 다름 = 덮어쓰지 않음
   ④ 처음 만들기 (원본 목록 + 본문 → 새 파일만 · 409 = 누가 먼저 → 그것에 합침) · 같은 창 연속 쓰기 = 한 줄씩 차례
   ⑤ 맞추기 (바뀐 행만 · 원본에 없는 행 버림 · 목록 읽은 뒤 쓴 행은 남김 · 같은 수 · 같은 최신 시각 = 요청 0) · 1 분 시계 (PER_TICK · GAP · 바쁠 때 0)
   ⑥ 목록 대상 아님 (err_log · lc_lock · chain · 하위 폴더 · _old · index 자신) = 목록 요청 0 · 끄는 스위치 · 지우기 0
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r98c').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.73 (R98C): R98C 바뀜 되돌림 (새 시험 = v49673.js) */
const R=require('./r98b');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','ed15f37:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const constLine=(h,name)=>{ const m=h.match(new RegExp('^const '+name+'\\s*=.*$','m')); if(!m) throw new Error('없는 const '+name); return m[0]; };
const appFns=(h, names, env, consts)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, (consts||[]).map(c=>constLine(h,c)).join('\n')+'\n'+names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+(consts&&consts.length?','+consts.join(','):'')+'};')(...K.map(k=>env[k])); };
const ROOT=DOC.OUT_ROOT, GR='https://graph.microsoft.com/v1.0/drives/DRV';
const spEnc=p=>p.split('/').map(encodeURIComponent).join('/');
const ME='tester@example.test';

/* 가짜 SharePoint (파일 = {t, lm, eTag} · 폴더 = 경로 앞부분) — 요청 기록 · If-Match · conflictBehavior=fail · 응답 clone() 있음 */
function server(){ const F=new Map(), log=[]; let n=0, clock=Date.parse('2026-12-18T01:00:00Z');
  const resp=(st,body,text)=>{ const t=text!=null?text:JSON.stringify(body==null?{}:body); const r={ok:st>=200&&st<300,status:st,headers:{get:()=>null},json:async()=>JSON.parse(t),text:async()=>t}; r.clone=()=>resp(st,body,text); return r; };
  const W={F, log, hooks:{}, put(p,t,lm){ n++; F.set(p,{t, lm:lm||new Date(clock+=1000).toISOString(), eTag:'"s'+n+'"'}); return F.get(p); },
    fetch:async(url,init)=>{ init=init||{}; const method=(init.method||'GET').toUpperCase(); const u=decodeURIComponent(url.slice(GR.length)); log.push(method+' '+u);
      let m;
      if(method==='GET'&&(m=u.match(/^\/root:\/(.*):\/children/))){ const d=m[1]+'/', v=[]; for(const [p,x] of F){ if(p.indexOf(d)===0&&p.slice(d.length).indexOf('/')<0) v.push({name:p.slice(d.length), file:{}, size:Buffer.byteLength(x.t), lastModifiedDateTime:x.lm}); } return v.length?resp(200,{value:v}):resp(404,{}); }
      if(method==='GET'&&(m=u.match(/^\/root:\/([^:?]*)\?\$select=id,eTag$/))){ const x=F.get(m[1]); return x?resp(200,{id:'i'+m[1].length, eTag:x.eTag}):resp(404,{}); }
      if(method==='GET'&&(m=u.match(/^\/root:\/(.*):\/content$/))){ if(W.hooks.get){ const st=W.hooks.get(m[1]); if(st) return resp(st,{}); } const x=F.get(m[1]); return x?resp(200,null,x.t):resp(404,{}); }
      if(method==='PUT'&&(m=u.match(/^\/root:\/(.*):\/content(\?.*)?$/))){ const p=m[1], create=/conflictBehavior=fail/.test(m[2]||''), IM=init.headers&&init.headers['If-Match'], t=typeof init.body==='string'?init.body:await init.body.text();
        if(W.hooks.put){ const st=await W.hooks.put(p, IM); if(st) return resp(st,{}); }
        if(IM){ const x=F.get(p); if(!x) return resp(404,{}); if(x.eTag!==IM) return resp(412,{error:{code:'resourceModified'}}); }
        else if(create&&F.get(p)) return resp(409,{error:{code:'nameAlreadyExists'}});
        else if(!create) return resp(400,{error:{code:'no condition'}});
        const x=W.put(p,t); return resp(IM?200:201,{name:p.split('/').pop(), size:Buffer.byteLength(t), lastModifiedDateTime:x.lm, eTag:x.eTag}); }
      return resp(404,{}); } };
  return W; }
const mem=()=>{ const o={}; return {getItem:k=>k in o?o[k]:null, setItem:(k,v)=>{ o[k]=String(v); }, removeItem:k=>{ delete o[k]; }, _o:o}; };
const NAMES=['gqLane','gqTake','gqGive','gqPause','gqForget','graphFetch','gcFix','gcGet','gcPut','gcFly','graphJson','spChildren','spText','spPut','mapLimit',
  'idx98Off','idx98Kids','idxPut98','idx98Read','idx98Who','idx98Rec','idx98Build','idx98Apply','idx98Queue','idx98Note','idx98Memo','idx98MemoSet','idx98Sync','idx98Tick'];
function app(W, opt){ opt=opt||{}; const errs=[];
  const env={DOC, CFG:{version:'0.49.6.72'}, LEENAI:{user:{email:ME}, auth:{token:async()=>'TOK'}}, navigator:{onLine:true}, fetch:W.fetch, drv:()=>GR, spEnc, sleep:async()=>{},
    localStorage:opt.ls||mem(), errLog:(k,o)=>{ errs.push({k, step:o&&o.step, msg:String((o&&o.msg&&o.msg.message)||(o&&o.msg)||'')}); return null; }, AR:opt.AR||{busy:false}, SAVE:opt.SAVE||{scanning:false}, Blob};
  const F=appFns(HTML, NAMES, env, ['GQ','GC71','GC_FIX','IDX98']); F.errs=errs; F.env=env; return F; }
const idxReq=W=>W.log.filter(l=>/\/doc_tool\/index\//.test(l));
const J=(W,p)=>JSON.parse(W.F.get(p).t);

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.72<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.72'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.72 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r98b 로 되돌리면 v0.49.6.71 (ed15f37) 와 바이트 같음');
const hashes=h=>{ const M=fnMap(h), o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(OLD), B=hashes(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), add=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:graphFetch','doc-app:spChildren','doc-app:v8Start'],'바뀐 함수 = graphFetch (끝 1 줄 idx98Note) · spChildren (idx98Kids 1 줄) · v8Start (1 분 시계에 idx98Tick)',changed);
  eq(gone,[],'없어진 함수 0');
  ok(add.length===24&&add.every(k=>/:(idx98|idxPut98|guardIndex98)/.test(k)),'새 함수 = idx98* · idxPut98 · guardIndex98 (24)',add);
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 (spPut · guardOut · stateWrite 부르는 쪽 포함 바뀜 0)',keys.filter(k=>A[k]!==B[k]));
  const M0=fnMap(OLD), M1=fnMap(HTML); ['stateWrite','saveLog','aclRerun','aclRerunQuiet','blSave','blChkSave','gcRun','autoRecord','autoUndo','loadState','saveLogKeys','loadAclLocal','blLatestLoad','autoTodayLoad'].forEach(n=>{ ok(M0['doc-app:'+n]===M1['doc-app:'+n],'원본 쓰기 · 읽기 함수 글자 그대로: '+n); }); }
{ const add=R.PAIRS.map(p=>p[0]).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''); ok(!HG.test(add),'바뀐 줄 (주석 밖) 한글 0'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m59 그대로 (직원 화면 바뀜 0)',{v:M.version,t:M.tool}); }
ok((HTML.match(/spPut\(/g)||[]).length===(OLD.match(/spPut\(/g)||[]).length,'spPut 부르는 곳 수 그대로');
ok((HTML.match(/method:'DELETE'|'DELETE'/g)||[]).length===0,'DELETE 0');
ok(/\n  idx98Note\(url, opts, res\);[^\n]*\n  return res;\n\}\n/.test(HTML),'graphFetch 끝 = idx98Note 1 줄 → return res');
ok(/idx98Tick\(\)\.catch\(\(\)=>\{\}\); \}, 60e3\);/.test(HTML),'1 분 시계 = idx98Tick');

console.log('① 이름 · 문지기 · 합치기 (순수)');
{ const of=p=>{ const f=DOC.idx98Of(p); return f?f.file.slice(ROOT.length)+'|'+f.kind+'|'+f.body+'|'+f.name:null; };
  eq(of(ROOT+'state/fd/TEST-IV1_20261218-010000.json'),'index/state_fd.json|state_fd|true|TEST-IV1_20261218-010000.json','state/fd → index/state_fd.json');
  eq(of(ROOT+'state/fname/TEST-IV1_20261218-010000_abc123.json'),'index/state_fname.json|state_fname|true|TEST-IV1_20261218-010000_abc123.json','state/fname');
  eq(of(ROOT+'state/done/X_20261218-010000.json'),'index/state_done.json|state_done|true|X_20261218-010000.json','state/done');
  eq(of(ROOT+'state/si_lc/TST-2699_20261218-010000.json'),'index/state_si_lc.json|state_si_lc|true|TST-2699_20261218-010000.json','state/si_lc');
  eq(of(ROOT+'save_log/20261218/20261218-010000_TEST-IV1_ab12cd.json'),'index/save_log/20261218.json|save_log|true|20261218-010000_TEST-IV1_ab12cd.json','save_log/{日} → index/save_log/{日}.json');
  eq(of(ROOT+'autosave/20261218/20261218-100000_TEST-IV1.json'),'index/autosave/20261218.json|autosave|true|20261218-100000_TEST-IV1.json','autosave/{日}');
  ['acl','bl','blcheck','gencheck'].forEach(k=>eq(of(ROOT+k+'/TEST-IV1_20261218-010000.json'),'index/'+k+'.json|'+k+'|false|TEST-IV1_20261218-010000.json',k+' (본문 없음)'));
  eq(of(ROOT+'fd/TEST-IV1_20261218-010000_d0_h0123abcd.json'),'index/fd.json|fd|false|TEST-IV1_20261218-010000_d0_h0123abcd.json','fd');
  [ROOT+'err_log/20261218/x.json',ROOT+'lc_lock/x.json',ROOT+'chain/TEST-IV1.json',ROOT+'state/fd/_old/x.json',ROOT+'state/other/x.json',ROOT+'acl/sub/x.json',ROOT+'index/acl.json',ROOT+'index/save_log/20261218.json',
   ROOT+'save_log/2026121/x.json',ROOT+'acl/x.pdf',ROOT+'acl/../acl/x.json','古紙/-. AI 活用/D-00/PORTAL/clearance_status.json','古紙/LC/_READ/TST.json',ROOT+'blcheck_ai/x.json'].forEach(p=>ok(DOC.idx98Of(p)===null,'목록 대상 아님: '+p.slice(ROOT.length>p.length?0:0)));
  const G=(p,b)=>{ try{ return DOC.guardIndex98(p,b); }catch(e){ return 'ERR '+e.message; } }, B=k=>JSON.stringify({schema:'doc_tool_index/1', kind:k, items:{}});
  eq(G(ROOT+'index/state_fd.json',B('state_fd')),'state_fd','문지기 ok state_fd');
  eq(G(ROOT+'index/save_log/20261218.json',B('save_log')),'save_log','문지기 ok save_log/{日}');
  eq(G(ROOT+'index/fd.json',B('fd')),'fd','문지기 ok fd');
  ok(/^ERR 書き込み禁止の場所/.test(G(ROOT+'state/fd/x.json',B('state_fd'))),'문지기: index 밖 = 금지');
  ok(/^ERR 書き込み禁止の名前/.test(G(ROOT+'index/other.json',B('other'))),'문지기: 정해진 이름 밖 = 금지');
  ok(/^ERR 書き込み禁止の名前/.test(G(ROOT+'index/save_log/x/20261218.json',B('save_log'))),'문지기: 하위 폴더 = 금지');
  ok(/^ERR 書き込み禁止の場所/.test(G(ROOT+'index/../acl/x.json',B('acl'))),'문지기: .. = 금지');
  ok(/^ERR 一覧の形/.test(G(ROOT+'index/acl.json',B('bl'))),'문지기: kind ≠ 이름 = 금지');
  ok(/^ERR 一覧の形/.test(G(ROOT+'index/acl.json','{"schema":"x","kind":"acl","items":{}}')),'문지기: schema 다름 = 금지');
  ok(/^ERR 一覧の形/.test(G(ROOT+'index/acl.json','not json')),'문지기: JSON 아님 = 금지');
  ok(/^ERR 一覧の大きさ/.test(G(ROOT+'index/acl.json','{"schema":"doc_tool_index/1","kind":"acl","items":{},"pad":"'+'x'.repeat(4*1024*1024)+'"}')),'문지기: 4 MB 넘음 = 금지');
  const f=DOC.idx98Dir(ROOT+'acl'), who={at:'2026-12-18T01:00:00.000Z', user:ME, ver:'0.49.6.72'};
  let M=DOC.idx98Merge(null, f, {'TEST-IV1_20261218-010000.json':{lm:'a', size:1, eTag:''}, 'TEST-IV1_20261218-020000.json':{lm:'b', size:2, eTag:''}, 'TEST-IV2_20261217-010000.json':{lm:'c', size:3, eTag:''}}, [], who);
  ok(M.changed&&M.j.schema==='doc_tool_index/1'&&M.j.kind==='acl'&&M.j.src==='acl'&&M.j.n===3&&M.j.by===ME&&M.j.ver==='0.49.6.72','처음 = 새 목록 (schema · kind · src · n · by · ver)',M.j);
  eq(M.j.latest,{'TEST-IV1':{name:'TEST-IV1_20261218-020000.json', stamp:'20261218-020000'}, 'TEST-IV2':{name:'TEST-IV2_20261217-010000.json', stamp:'20261217-010000'}},'latest = IV 마다 가장 새 이름 (latestAcl 과 같은 고르기)');
  eq(DOC.idx98Latest('acl', M.j.items),DOC.latestAcl(Object.keys(M.j.items)),'latest = DOC.latestAcl 과 같음');
  const M2=DOC.idx98Merge(M.j, f, {'TEST-IV1_20261218-010000.json':{lm:'a', size:1, eTag:''}}, [], who); ok(!M2.changed,'같은 행 = 바뀜 없음 (쓰지 않음)');
  const M3=DOC.idx98Merge(M.j, f, {}, ['TEST-IV1_20261218-020000.json'], who); ok(M3.changed&&M3.j.n===2&&M3.j.latest['TEST-IV1'].name==='TEST-IV1_20261218-010000.json','drop = 행 빠짐 · latest 다시',M3.j);
  ok(M.j.items['TEST-IV1_20261218-020000.json']&&M3.j.items['TEST-IV1_20261218-020000.json']===undefined,'합치기 = 원래 목록은 그대로 (복사)');
  const fs1=DOC.idx98Dir(ROOT+'state/fd'), Ms=DOC.idx98Merge(null, fs1, {'a.json':{lm:'x', size:1, eTag:'', rec:{invoice:'TEST-IV1'}}}, [], who); ok(Ms.j.latest===undefined&&Ms.j.items['a.json'].rec.invoice==='TEST-IV1','본문 종류 = rec 그대로 · latest 없음');
  const kids=[{name:'a.json', file:{}, size:1, lastModifiedDateTime:'2026-12-18T01:00:00Z'},{name:'b.json', file:{}, size:2, lastModifiedDateTime:'2026-12-18T02:00:00Z'},{name:'sub', folder:{}},{name:'x.pdf', file:{}, size:9, lastModifiedDateTime:'2026-12-18T03:00:00Z'}];
  const j0={items:{'a.json':{lm:'2026-12-18T01:00:00Z', size:1}, 'b.json':{lm:'2026-12-18T00:00:00Z', size:2}, 'gone.json':{lm:'2026-12-17T00:00:00Z', size:1}, 'new.json':{lm:'2026-12-18T05:00:00Z', size:1}}};
  const D=DOC.idx98Diff(j0, kids, Date.parse('2026-12-18T04:00:00Z')); eq(D.need.map(x=>x.name),['b.json'],'맞추기 need = lm 다른 것만'); eq(D.drop,['gone.json'],'맞추기 drop = 원본에 없음 (목록 읽은 뒤에 쓴 new.json 은 남김)');
  eq(DOC.idx98Sig(kids),'2|2026-12-18T02:00:00Z','sig = json 수 | 최신 시각'); }

console.log('② 쓰기 1 번 = 원본 1 + 목록 고침 1');
{ const W=server(), A=app(W), IX=ROOT+'index/state_fd.json';
  W.put(IX, JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'state/fd')))); const e0=W.F.get(IX).eTag; W.log.length=0;
  const p=DOC.statePath('fd','TEST-IV1',new Date('2026-12-18T01:02:03Z')), rec={schema:'doc_tool_state/1', kind:'fd', invoice:'TEST-IV1', at:'2026-12-18T01:00:00Z', subject:'TEST'};
  const r=await A.spPut(p, JSON.stringify(rec)); await A.IDX98.last;
  ok(r&&r.name===p.split('/').pop()&&r.eTag,'spPut 의 답 = 원본 driveItem 그대로 (부르는 쪽이 읽음)',r);
  const puts=W.log.filter(l=>/^PUT /.test(l)); eq(puts.length,2,'PUT = 원본 1 + 목록 1',puts);
  ok(puts[0].indexOf('/state/fd/')>0&&puts[1].indexOf('/index/state_fd.json')>0,'순서 = 원본 먼저 → 목록',puts);
  const j=J(W,IX), row=j.items[p.split('/').pop()]; ok(j.n===1&&row&&JSON.stringify(row.rec)===JSON.stringify(rec),'목록 행 rec = 원본 JSON 그대로',j);
  ok(row.lm===W.F.get(p).lm&&row.eTag===W.F.get(p).eTag&&row.size===Buffer.byteLength(JSON.stringify(rec)),'행 = lm · size · eTag (원본 PUT 의 답)',row);
  ok(W.F.get(IX).eTag!==e0,'목록 = If-Match 로 덮어씀 (eTag 바뀜)'); eq(A.errs,[],'err_log 0'); eq(A.IDX98.n.put,1,'목록 PUT 1');
  ok(W.log.every(l=>!/^DELETE/.test(l)),'DELETE 0'); }
{ /* 본문 없는 종류 (acl) · save_log 날짜 */
  const W=server(), A=app(W); W.put(ROOT+'acl/TEST-IV9_20261201-000000.json','{}');
  await A.spPut(DOC.aclResultPath('TEST-IV1',new Date('2026-12-18T01:00:00Z')), JSON.stringify({verdict:'一致', big:'x'.repeat(5000)})); await A.IDX98.last;
  const j=J(W,ROOT+'index/acl.json'); ok(j.n===2&&!('rec' in j.items['TEST-IV1_20261218-010000.json'])&&j.latest['TEST-IV1'].name==='TEST-IV1_20261218-010000.json'&&j.latest['TEST-IV9'],'acl = 본문 없음 · latest · 처음 = 원본 목록에서 (2 행)',j);
  const sp=ROOT+'save_log/20261218/20261218-010000_TEST-IV1_ab12cd.json'; await A.spPut(sp, JSON.stringify({mailId:'m1', att:'a.pdf', result:'保存'})); await A.IDX98.last;
  const s=J(W,ROOT+'index/save_log/20261218.json'); ok(s.kind==='save_log'&&s.day==='20261218'&&s.items['20261218-010000_TEST-IV1_ab12cd.json'].rec.mailId==='m1','save_log = 날짜별 목록 · rec',s); }

console.log('③ 412 · 실패 · 형 다름');
{ const W=server(), A=app(W), IX=ROOT+'index/state_fd.json'; W.put(IX, JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'state/fd')))); let once=true;
  W.hooks.put=async(p,IM)=>{ if(p===IX&&IM&&once){ once=false; const j=J(W,IX); j.items['OTHER_20261218-000000.json']={lm:'2026-12-18T00:00:00Z', size:5, eTag:'', rec:{invoice:'OTHER'}}; W.put(IX, JSON.stringify(j)); } return 0; };
  await A.spPut(DOC.statePath('fd','TEST-IV1',new Date('2026-12-18T01:00:00Z')), '{"invoice":"TEST-IV1"}'); await A.IDX98.last;
  const j=J(W,IX); ok(j.n===2&&j.items['OTHER_20261218-000000.json']&&j.items['TEST-IV1_20261218-010000.json'],'412 → 다시 읽어 합침 (다른 PC 의 행 + 내 행)',j); eq(A.IDX98.n.c412,1,'412 1 번'); eq(A.errs,[],'err_log 0'); }
{ const W=server(), A=app(W), IX=ROOT+'index/state_fd.json'; W.put(IX, JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'state/fd'))));
  W.hooks.put=async(p,IM)=>{ if(p===IX&&IM){ const x=W.F.get(IX); W.put(IX, x.t); } return 0; };   /* 매번 누가 먼저 */
  const p=DOC.statePath('fd','TEST-IV1',new Date('2026-12-18T01:00:00Z')); let thrown=null; const r=await A.spPut(p, '{"invoice":"TEST-IV1"}').catch(e=>{ thrown=e; }); const okk=await A.IDX98.last;
  ok(!thrown&&r&&W.F.get(p),'412 × 3 = 원본 저장 성공 그대로 (spPut 던지지 않음)'); ok(okk===false&&A.IDX98.n.c412===3&&A.IDX98.n.fail===1,'목록 = 3 번 하고 멈춤',A.IDX98.n);
  ok(A.errs.length===1&&A.errs[0].k==='index'&&/412/.test(A.errs[0].msg)&&A.errs[0].step==='index/state_fd.json','err_log 1 (kind index · 단계 = 목록 이름)',A.errs);
  ok(!JSON.parse(W.F.get(IX).t).items['TEST-IV1_20261218-010000.json'],'목록엔 아직 없음 = 맞추기가 메움 (아래 ⑤)'); }
{ const W=server(), A=app(W), IX=ROOT+'index/acl.json'; W.put(IX, JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'acl')))); W.hooks.put=async(p)=>p===IX?500:0;
  const p=DOC.aclResultPath('TEST-IV1',new Date('2026-12-18T01:00:00Z')); const r=await A.spPut(p,'{}'); await A.IDX98.last;
  ok(r&&W.F.get(p)&&A.errs.length===1&&/500/.test(A.errs[0].msg),'목록 PUT 500 = 원본 성공 + err_log 1',A.errs); }
{ const W=server(), A=app(W), IX=ROOT+'index/acl.json'; W.put(IX, JSON.stringify({schema:'doc_tool_index/9', kind:'acl', items:{}})); const t0=W.F.get(IX).t;
  await A.spPut(DOC.aclResultPath('TEST-IV1',new Date('2026-12-18T01:00:00Z')),'{}'); await A.IDX98.last;
  ok(W.F.get(IX).t===t0&&A.errs.length===1&&/一覧の形/.test(A.errs[0].msg),'목록 형 (schema) 다름 = 덮어쓰지 않음 + err_log',A.errs);
  W.hooks.get=p=>p===ROOT+'index/state_fd.json'?503:0; W.put(ROOT+'index/state_fd.json', JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'state/fd'))));
  const r=await A.spPut(DOC.statePath('fd','TEST-IV2',new Date()),'{}').catch(e=>e); await A.IDX98.last; ok(r&&!(r instanceof Error)&&A.errs.length===2,'목록 못 읽음 (503) = 원본 성공 + err_log',A.errs); }

console.log('④ 처음 만들기 · 연속 쓰기');
{ const W=server(), A=app(W), D=ROOT+'state/fd', IX=ROOT+'index/state_fd.json';
  W.put(D+'/TEST-IVA_20261201-000000.json','{"invoice":"TEST-IVA","at":"2026-12-01"}'); W.put(D+'/TEST-IVB_20261202-000000.json','{"invoice":"TEST-IVB","at":"2026-12-02"}'); W.put(D+'/broken_20261203-000000.json','{x');
  W.log.length=0; await A.spPut(DOC.statePath('fd','TEST-IVC',new Date('2026-12-18T01:00:00Z')),'{"invoice":"TEST-IVC"}'); await A.IDX98.last;
  const j=J(W,IX); ok(j.n===4&&j.items['TEST-IVA_20261201-000000.json'].rec.invoice==='TEST-IVA'&&j.items['TEST-IVB_20261202-000000.json'].rec.at==='2026-12-02'&&j.items['TEST-IVC_20261218-010000.json'].rec.invoice==='TEST-IVC','처음 = 원본 목록 + 본문으로 만듦 (4 행)',j);
  ok(j.items['broken_20261203-000000.json'].rec===null,'깨진 원본 = rec null (읽는 쪽 R98C 가 원본으로)');
  ok(W.log.some(l=>/^PUT .*index\/state_fd\.json:\/content\?@microsoft\.graph\.conflictBehavior=fail$/.test(l)),'처음 = 새 파일만 (conflictBehavior=fail · 덮어쓰지 않음)',idxReq(W)); }
{ const W=server(), A=app(W), IX=ROOT+'index/acl.json'; let first=true;
  W.hooks.put=async(p,IM)=>{ if(p===IX&&!IM&&first){ first=false; W.put(IX, JSON.stringify(DOC.idx98Merge(null, DOC.idx98Dir(ROOT+'acl'), {'OTHER_20261218-000000.json':{lm:'z', size:1, eTag:''}}, [], {}).j)); } return 0; };
  await A.spPut(DOC.aclResultPath('TEST-IV1',new Date('2026-12-18T01:00:00Z')),'{}'); await A.IDX98.last;
  const j=J(W,IX); ok(j.n===2&&j.items['OTHER_20261218-000000.json']&&j.items['TEST-IV1_20261218-010000.json']&&A.errs.length===0,'처음 만들기 409 (누가 먼저 만듦) → 그것을 읽어 합침',{j, e:A.errs}); }
{ const W=server(), A=app(W), IX=ROOT+'index/state_done.json'; W.put(IX, JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'state/done'))));
  await Promise.all([1,2,3,4,5].map(i=>A.spPut(ROOT+'state/done/TEST-IV'+i+'_20261218-01000'+i+'.json','{"iv":"TEST-IV'+i+'"}'))); for(let k=0;k<5;k++){ await A.IDX98.last; await Promise.all(Object.values(A.IDX98.q).map(q=>q.p)); }
  const j=J(W,IX); ok(j.n===5,'같은 창 5 번 동시 쓰기 = 목록 5 행',j.n); ok(A.IDX98.n.c412===0&&A.IDX98.n.put<=5,'같은 창 = 한 줄씩 차례 (412 0)',A.IDX98.n); }

console.log('⑤ 맞추기 · 1 분 시계');
{ const W=server(), ls=mem(), A=app(W,{ls}), D=ROOT+'state/fd', IX=ROOT+'index/state_fd.json', f=DOC.idx98Dir(D);
  W.put(D+'/A_20261201-000000.json','{"v":"A2"}','2026-12-18T00:00:10.000Z'); W.put(D+'/C_20261203-000000.json','{"v":"C"}','2026-12-18T00:00:20.000Z');
  W.put(IX, JSON.stringify(DOC.idx98Merge(null, f, {'A_20261201-000000.json':{lm:'2026-12-01T00:00:00.000Z', size:9, eTag:'', rec:{v:'A1'}}, 'B_20261202-000000.json':{lm:'2026-12-02T00:00:00.000Z', size:9, eTag:'', rec:{v:'B'}}, 'LATE_20991231-000000.json':{lm:'2099-12-31T00:00:00.000Z', size:9, eTag:'', rec:{v:'late'}}}, [], {}).j));
  const k=await A.spChildren(D); ok(k.length===2&&A.IDX98.kids.get(D),'spChildren = 원본 목록을 기억 (요청 더함 0)');
  const n0=W.log.length; ok(await A.idx98Sync(D),'맞추기 ok');
  const j=J(W,IX); ok(j.items['A_20261201-000000.json'].rec.v==='A2'&&j.items['C_20261203-000000.json'].rec.v==='C'&&!j.items['B_20261202-000000.json'],'맞추기 = 바뀐 A 고침 · 새 C 더함 · 원본에 없는 B 버림',j.items);
  ok(!!j.items['LATE_20991231-000000.json'],'목록 읽은 뒤에 쓴 행 = 남김');
  const reads=W.log.slice(n0).filter(l=>/:\/content$/.test(l)&&/^GET /.test(l)&&l.indexOf('/state/fd/')>0); eq(reads.length,2,'원본 본문 = 다른 것만 읽음 (A · C)',reads);
  const n1=W.log.length; ok(await A.idx98Sync(D),'다시 맞추기'); eq(W.log.length-n1,0,'같은 수 · 같은 최신 시각 = 요청 0 (이 PC 기억)'); }
{ const W=server(), A=app(W), D=ROOT+'acl', IX=ROOT+'index/acl.json';
  W.put(D+'/TEST-IV1_20261201-000000.json','{}'); await A.spChildren(D); W.log.length=0; await A.idx98Sync(D);
  const j=J(W,IX); ok(j&&j.n===1&&W.log.some(l=>/conflictBehavior=fail/.test(l))&&!W.log.some(l=>/children/.test(l)),'목록 없음 + 맞추기 = 기억한 원본 목록으로 처음 만들기 (목록 다시 읽기 0)',W.log); }
{ const W=server(), AR={busy:false}, A=app(W,{AR}); const now=Date.now;
  for(const d of ['acl','bl','gencheck']){ W.put(ROOT+d+'/TEST-IV1_20261201-000000.json','{}'); await A.spChildren(ROOT+d); }
  await A.spChildren(ROOT+'lc_lock'); await A.spChildren(ROOT+'err_log/20261218');
  ok(!A.IDX98.kids.has(ROOT+'lc_lock')&&!A.IDX98.kids.has(ROOT+'err_log/20261218'),'목록 대상 아닌 폴더 = 기억 안 함');
  ok(await A.idx98Tick()===0,'방금 읽은 목록 (10 초 안) = 아직 안 함');
  for(const K of A.IDX98.kids.values()) K.at-=20e3;
  AR.busy=true; ok(await A.idx98Tick()===0,'자동 갱신 중 = 0'); AR.busy=false;
  eq(await A.idx98Tick(),2,'1 분에 PER_TICK (2) 개까지'); eq(await A.idx98Tick(),1,'다음 1 분 = 나머지 1'); eq(await A.idx98Tick(),0,'GAP (30 분) 안 = 0');
  ok(W.F.get(ROOT+'index/acl.json')&&W.F.get(ROOT+'index/bl.json')&&W.F.get(ROOT+'index/gencheck.json'),'시계로 3 목록 만들어짐'); }

console.log('⑥ 대상 아님 · 끄기 · 지우기 0');
{ const W=server(), A=app(W);
  for(const p of [ROOT+'err_log/20261218/20261218-010000_t_x_ab.json', ROOT+'lc_lock/TST_20261218-010000_abcd_start.json', ROOT+'state/fd/_old/x.json', ROOT+'blcheck_ai/x.json', ROOT+'cp_report/x.json']) await A.spPut(p,'{}').catch(()=>{});
  await A.IDX98.last; eq(idxReq(W),[],'err_log · lc_lock · _old · 하위 · 다른 폴더 = 목록 요청 0'); eq(A.IDX98.n.note,0,'note 0'); }
{ const W=server(), ls=mem(); ls.setItem('doc_tool_idx98_off','1'); const A=app(W,{ls});
  await A.spPut(DOC.aclResultPath('TEST-IV1',new Date()),'{}'); await A.spChildren(ROOT+'acl'); for(const K of A.IDX98.kids.values()) K.at-=20e3; await A.idx98Tick(); await A.idx98Sync(ROOT+'acl');
  eq(idxReq(W).filter(l=>!/children/.test(l)),[],'끄는 스위치 (localStorage doc_tool_idx98_off = 1) = 목록 요청 0'); }
{ const W=server(), A=app(W); let th=null;
  try{ await A.idxPut98(ROOT+'acl/x.json', JSON.stringify({schema:'doc_tool_index/1', kind:'acl', items:{}}), '"e"'); }catch(e){ th=e.message; } ok(/書き込み禁止/.test(th||'')&&W.log.length===0,'idxPut98 문지기 = index 밖 · 요청 0',th);
  th=null; try{ await A.idxPut98(ROOT+'index/acl.json', JSON.stringify({schema:'doc_tool_index/1', kind:'acl', items:{}}), ''); }catch(e){ th=e.message; } ok(/eTag なし/.test(th||'')&&W.log.length===0,'idxPut98 = eTag 없는 덮어쓰기 0',th);
  W.put(ROOT+'index/acl.json', JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'acl')))); W.log.length=0;
  await A.idxPut98(ROOT+'index/acl.json', JSON.stringify(DOC.idx98New(DOC.idx98Dir(ROOT+'acl'))), W.F.get(ROOT+'index/acl.json').eTag); await new Promise(r=>setTimeout(r,5));
  eq(W.log.filter(l=>/^PUT/.test(l)).length,1,'목록 PUT 자신 = 다시 목록 고침 0 (되풀이 없음)'); }
{ const src=fnMap(HTML), all=Object.keys(src).filter(k=>/:(idx98|idxPut98|guardIndex98)/.test(k)).map(k=>src[k]).join('\n');
  ok(!/DELETE|\/move|parentReference/.test(all),'목록 코드 = 지우기 · 옮기기 0'); ok(!/dvWrite|dvGet|graphMail|me\/messages|anthropic/.test(all),'목록 코드 = COMPASS · 메일 · AI 0');
  ok((all.match(/method:'PUT'/g)||[]).length===1&&/async function idxPut98\(p, body, cond\)\{ const kind=DOC\.guardIndex98\(p, body\);/.test(all),'목록 쓰기 = idxPut98 1 곳 · 문지기 먼저'); }

console.log((fail?'FAIL':'PASS')+' v49672 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })().catch(e=>{ console.log('FAIL 예외',e&&e.stack); process.exit(1); });
