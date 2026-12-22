/* v0.49.6.73 시험 (지시서 D-00 R98C · 결정 #123 · #124 ④ ⑤) — 가짜 값만 (NAA26xx · example.test) · 네트워크 없음 · AI 0 · 쓰기 = 가짜 fetch
   (0) 판 0.49.6.73 · 푸터 ✦ · r98c 로 되돌리면 v0.49.6.72 (6f6cecd) 와 바이트 같음 · 바뀐 함수 · 새 함수 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m59 그대로 · 바뀐 줄 한글 0
   ① 순수 함수: idx98Use (원본 목록과 lm · 크기 같은 행만 · rec 없음 · 형 다름 = 안 씀) · c98Fresh (판 · 사람 · 30 일) · dvCacheable (S/I · S/I 明細 = 늘 읽음)
   ② 앱 함수: idx98Pre (목록 행 → 화면 기억 · 다 기억함 = 목록 안 읽음 · 형 다름 = err_log + 옛 길 · 끔 = 0) · IndexedDB 기억 (lm 같을 때만) · dvGet 3 분 (같은 쿼리 1 번 · 실패 = 기억 0 · 끔 = 늘) · 메일 갈래 동시 3
   ③ 가짜 화면 (옛 v0.49.6.72 ↔ 새): 첫 로드 · ↻ · 1 시간 (15 분 자동 4 번) · 다음 날 (같은 PC 기억) 요청 수 (SharePoint · 메일 · COMPASS 따로) + 판정 서명 같음 · 비상 길 (목록 없음 · 형 다름 · 행 lm 다름) · 캐시 끔 = 옛과 같은 값 · 같은 요청 수
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96x4').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.74 (R96X4): R96X4 바뀜 되돌림 (새 시험 = v49674.js) */
const R=require('./r98c'), F=require('./fake.js'), IDB=require('./fakeidb.js');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','6f6cecd:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const constLine=(h,name)=>{ const m=h.match(new RegExp('^const '+name+'\\s*=.*$','m')); if(!m) throw new Error('없는 const '+name); return m[0]; };
const appFns=(h, names, env, consts)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, (consts||[]).map(c=>constLine(h,c)).join('\n')+'\n'+names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+(consts&&consts.length?','+consts.join(','):'')+'};')(...K.map(k=>env[k])); };
const ROOT=DOC.OUT_ROOT, GR='https://graph.microsoft.com/v1.0/drives/DRV', ME='tester@example.test';
const spEnc=p=>p.split('/').map(encodeURIComponent).join('/');
const mem=()=>{ const o={}; return {getItem:k=>k in o?o[k]:null, setItem:(k,v)=>{ o[k]=String(v); }, removeItem:k=>{ delete o[k]; }, _o:o}; };
const resp=(st,body,text)=>{ const t=text!=null?text:JSON.stringify(body==null?{}:body); return {ok:st>=200&&st<300,status:st,headers:{get:()=>null},json:async()=>JSON.parse(t),text:async()=>t,clone(){ return resp(st,body,text); }}; };

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.73<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.73'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.73 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r98c 로 되돌리면 v0.49.6.72 (6f6cecd) 와 바이트 같음');
const hashes=h=>{ const M=fnMap(h), o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(OLD), B=hashes(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), add=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:autoRefresh','doc-app:autoTodayLoad','doc-app:autoUndoneLoad','doc-app:dvGet','doc-app:gcGet','doc-app:gcPut','doc-app:gqLane','doc-app:gqTake','doc-app:loadAll','doc-app:loadState','doc-app:openSettings','doc-app:saveLogKeys'],'바뀐 함수 = 읽는 쪽 (목록 1 줄 · 기억) · 대기열 · COMPASS 기억 (dvGet = 겉 · 몸 = dvGet0) · 자동 갱신 · 설정 (판정 함수 0)',changed);
  eq(gone,[],'없어진 함수 0');
  eq(add,['doc-app:c98Clear','doc-app:c98Get','doc-app:c98Off','doc-app:c98Open','doc-app:c98Put','doc-app:c98Who','doc-app:dvGet0','doc-app:idx98Pre','doc-app:idxList98C','doc-app:idxText98C','doc-core:c98Fresh','doc-core:dvCacheable','doc-core:idx98Use'],'새 함수 13 (dvGet0 = 옛 dvGet 몸 그대로 · 이름만)',add);
  const M0=fnMap(OLD), M1=fnMap(HTML); ok(M0['doc-app:dvGet'].replace('async function dvGet(','async function dvGet0(')===M1['doc-app:dvGet0'],'dvGet0 = 옛 dvGet 글자 그대로 (이름만)');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=21&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  ['stateWrite','saveLog','aclRerun','loadAclLocal','blLatestLoad','fdLatestLoad','graphFetch','spText','spChildren','graphJson','idx98Note','idx98Sync','loadTodoMail','saveMailScan','loadHon','mailInc','mailMerge','manDoneApply','todoSignals','judgeIv'].forEach(n=>{ ok(!M0['doc-app:'+n]||M0['doc-app:'+n]===M1['doc-app:'+n],'글자 그대로: '+n); });
  ['todoRow','todoSignals','judgeIv','judgeCt','latestAcl','idx98Merge','idx98Diff'].forEach(n=>{ ok(!M0['doc-core:'+n]||M0['doc-core:'+n]===M1['doc-core:'+n],'판정 · 목록 함수 글자 그대로 (core): '+n); }); }
{ const add=R.PAIRS.map(p=>p[0]).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''); ok(!HG.test(add),'바뀐 줄 (주석 밖) 한글 0'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m59 그대로 (직원 화면 바뀜 0 · 관리자 설정 1 줄만)',{v:M.version,t:M.tool}); }

console.log('① 순수 함수');
const V=DOC.V49673; ok(V&&V.OFF==='doc_tool_cache_off_v98'&&V.ME_MAX===3&&V.DV_MS===180000&&V.MAIL_FULL===false&&V.KEEP===30*864e5,'V49673 값');
{ const f=DOC.idx98Dir(ROOT+'state/fd'), lm='2026-12-01T00:00:00Z';
  const j={schema:'doc_tool_index/1', kind:'state_fd', src:'state/fd', items:{'A_1.json':{lm, size:10, rec:{invoice:'A'}}, 'B_1.json':{lm, size:10, rec:{invoice:'B'}}, 'C_1.json':{lm, size:10, rec:null}, 'D_1.json':{lm, size:null, rec:{invoice:'D'}}, 'E_1.json':{lm:'', size:10, rec:{invoice:'E'}}}};
  const kids=[{name:'A_1.json', file:{}, size:10, lastModifiedDateTime:lm},{name:'B_1.json', file:{}, size:11, lastModifiedDateTime:lm},{name:'C_1.json', file:{}, size:10, lastModifiedDateTime:lm},{name:'D_1.json', file:{}, size:10, lastModifiedDateTime:lm},{name:'E_1.json', file:{}, size:10, lastModifiedDateTime:''},{name:'F_1.json', file:{}, size:10, lastModifiedDateTime:lm},{name:'sub', folder:{}}];
  eq(DOC.idx98Use(j,f,kids),{'A_1.json':'{"invoice":"A"}'},'idx98Use = lm · 크기 같고 rec 있는 행만 (크기 다름 · rec null · 크기 없음 · lm 없음 · 목록에 없음 · 폴더 = 원본)');
  eq(DOC.idx98Use(Object.assign({},j,{schema:'x'}),f,kids),{},'형 다름 = 안 씀');
  eq(DOC.idx98Use(Object.assign({},j,{kind:'state_done'}),f,kids),{},'종류 다름 = 안 씀');
  eq(DOC.idx98Use(j,DOC.idx98Dir(ROOT+'acl'),kids),{},'본문 없는 종류 (acl) = 안 씀');
  eq(DOC.idx98Use(j,f,kids.map(k=>Object.assign({},k,{lastModifiedDateTime:'2026-12-02T00:00:00Z'}))),{},'원본이 바뀜 (lm 다름) = 원본'); }
{ const now=Date.parse('2026-12-18T00:00:00Z'), e={k:'x', ver:'0.49.6.73', user:'a@example.test', at:now-1000};
  ok(DOC.c98Fresh(e,'0.49.6.73','a@example.test',now),'c98Fresh 같은 판 · 사람 · 30 일 안');
  ok(!DOC.c98Fresh(e,'0.49.6.74','a@example.test',now)&&!DOC.c98Fresh(e,'0.49.6.73','b@example.test',now)&&!DOC.c98Fresh(Object.assign({},e,{at:now-31*864e5}),'0.49.6.73','a@example.test',now)&&!DOC.c98Fresh(null,'0.49.6.73','a@example.test',now),'판 다름 · 사람 다름 · 30 일 넘음 · 빈 = 버림'); }
ok(DOC.dvCacheable('cr49f_bookings?$select=a')&&DOC.dvCacheable('EntityDefinitions(LogicalName=\'cr49f_s_i\')/Attributes')&&!DOC.dvCacheable('cr49f_s_is?$filter=x')&&!DOC.dvCacheable('crcf9_s_i_details?$select=a')&&!DOC.dvCacheable('cr49f_s_is(00000000-0000-0000-0000-000000000000)')&&!DOC.dvCacheable(''),'dvCacheable — S/I · S/I 明細 (書く表) = 늘 읽음');

console.log('② 앱 함수');
const NAMES=['gqLane','gqTake','gqGive','gqPause','gqForget','graphFetch','gcFix','gcGet','gcPut','gcFly','graphJson','spChildren','spText','mapLimit','idx98Off','idx98Kids','idx98Note',
  'c98Off','c98Who','c98Open','c98Put','c98Get','c98Clear','idxList98C','idxText98C','idx98Pre','dvGet','dvGet0'];
function app(opt){ opt=opt||{}; const log=[], errs=[], files=opt.files||{};
  const fetch=async(url,init)=>{ init=init||{}; const method=(init.method||'GET').toUpperCase(); log.push(method+' '+decodeURIComponent(url));
    if(url.indexOf('DVAPI/')===0){ if(opt.dvFail&&opt.dvFail()) return resp(500,{error:{message:'x'}}); return resp(200,{value:[{n:log.length}]}); }
    const u=decodeURIComponent(url.slice(GR.length)); let m;
    if((m=u.match(/^\/root:\/(.*):\/children/))){ const d=m[1]+'/', v=[]; Object.keys(files).forEach(p=>{ if(p.indexOf(d)===0&&p.slice(d.length).indexOf('/')<0) v.push(Object.assign({name:p.slice(d.length), file:{}, size:Buffer.byteLength(files[p].t), lastModifiedDateTime:files[p].lm}, files[p].eTag?{eTag:files[p].eTag}:{})); }); return v.length?resp(200,{value:v}):resp(404,{}); }
    if((m=u.match(/^\/root:\/(.*):\/content$/))){ const x=files[m[1]]; return x?resp(200,null,x.t):resp(404,{}); }
    return resp(404,{}); };
  const env={DOC, CFG:{version:'0.49.6.73'}, LEENAI:{user:{email:opt.email||ME}, auth:{token:async()=>'TOK'}}, navigator:{onLine:true}, fetch, drv:()=>GR, spEnc, sleep:async()=>{}, setTimeout,
    localStorage:opt.ls||mem(), errLog:(k,o)=>{ errs.push({k, step:o&&o.step, msg:String((o&&o.msg&&o.msg.message)||(o&&o.msg)||'')}); }, indexedDB:opt.idb, AR:{busy:false}, SAVE:{scanning:false}, DV_API:'DVAPI', Blob};
  const A=appFns(HTML, NAMES, env, ['GQ','GC71','GC_FIX','IDX98','C98']); A.log=log; A.errs=errs; return A; }
const lm='2026-12-01T00:00:00Z', SD=ROOT+'state/fd', IX=ROOT+'index';
const stFiles=()=>{ const o={}; ['A','B','C'].forEach(k=>{ o[SD+'/'+k+'_20261215-000000.json']={t:JSON.stringify({invoice:k, at:'2026-12-15T00:00:00Z'}), lm}; }); return o; };
const idxOf=(files, alter)=>{ const items={}; Object.keys(files).filter(p=>p.indexOf(SD+'/')===0).forEach(p=>{ items[p.slice(SD.length+1)]={lm:files[p].lm, size:Buffer.byteLength(files[p].t), eTag:'', rec:JSON.parse(files[p].t)}; }); if(alter) alter(items); return JSON.stringify({schema:'doc_tool_index/1', kind:'state_fd', src:'state/fd', upd:'', by:'', ver:'', n:Object.keys(items).length, items}); };
{ const files=stFiles(); files[IX+'/state_fd.json']={t:idxOf(files), lm, eTag:'"i1"'}; const A=app({files});
  const k=await A.spChildren(SD); const n=await A.idx98Pre(SD,k); eq(n,3,'idx98Pre = 목록 행 3 개 → 화면 기억');
  const before=A.log.length; const ts=[]; for(const x of k) ts.push(await A.spText(SD+'/'+x.name)); eq(A.log.length,before,'그 뒤 spText = 요청 0');
  ok(ts.every((t,i)=>JSON.parse(t).invoice===['A','B','C'][i]),'값 = 원본과 같음');
  ok(A.log.filter(l=>/\/index/.test(l)).length===2,'목록 요청 = 목록의 목록 1 + 목록 파일 1',A.log);
  const n2=await A.idx98Pre(SD,k); eq(n2,0,'다 기억함 (↻ · 자동 갱신) = 목록 안 읽음'); ok(A.log.filter(l=>/\/index/.test(l)).length===2,'↻ 덧요청 0'); }
{ const files=stFiles(); files[IX+'/state_fd.json']={t:idxOf(files, it=>{ it['B_20261215-000000.json'].lm='2026-11-30T00:00:00Z'; it['B_20261215-000000.json'].rec={invoice:'ZZZ'}; }), lm, eTag:'"i1"'}; const A=app({files});
  const k=await A.spChildren(SD); eq(await A.idx98Pre(SD,k),2,'lm 다른 행 = 안 씀');
  ok(JSON.parse(await A.spText(SD+'/B_20261215-000000.json')).invoice==='B','lm 다른 행 = 원본을 읽음 (목록의 옛 값 0)'); }
{ const files=stFiles(); files[IX+'/state_fd.json']={t:'{"schema":"other"}', lm, eTag:'"i1"'}; const A=app({files});
  const k=await A.spChildren(SD); eq(await A.idx98Pre(SD,k),0,'형 다른 목록 = 0 (옛 길)'); ok(A.errs.length===1&&A.errs[0].k==='index'&&/^read /.test(A.errs[0].step),'형 다름 = err_log index 1',A.errs); }
{ const files=stFiles(); const A=app({files}); const k=await A.spChildren(SD); eq(await A.idx98Pre(SD,k),0,'목록 없음 (404) = 0 · 옛 길'); eq(A.errs.length,0,'목록 없음 = err_log 0 (정상)'); }
{ const files=stFiles(); files[IX+'/state_fd.json']={t:idxOf(files), lm, eTag:'"i1"'}; const ls=mem(); ls.setItem('doc_tool_cache_off_v98','1'); const A=app({files, ls});
  const k=await A.spChildren(SD); eq(await A.idx98Pre(SD,k),0,'캐시 끔 = 목록 안 씀'); ok(!A.log.some(l=>/\/index/.test(l)),'캐시 끔 = 목록 요청 0'); }
{ const files=stFiles(); files[IX+'/state_fd.json']={t:idxOf(files), lm, eTag:'"i1"'}; const ls=mem(); ls.setItem('doc_tool_idx98_off','1'); const A=app({files, ls});
  const k=await A.spChildren(SD); eq(await A.idx98Pre(SD,k),0,'목록 끄기 (doc_tool_idx98_off) = 목록 안 씀'); }
{ const files=stFiles(); files[IX+'/state_fd.json']={t:idxOf(files), lm, eTag:'"i1"'}; files[ROOT+'acl/X_20261217-000000.json']={t:'{"verdict":"完全一致"}', lm};
  const idb=IDB.make(); const A=app({files, idb}); ok(await A.c98Open(),'IndexedDB 열림'); const k=await A.spChildren(ROOT+'acl'); await A.spText(ROOT+'acl/X_20261217-000000.json'); await A.idx98Pre(SD, await A.spChildren(SD)); await new Promise(r=>setTimeout(r,20));
  const B=app({files, idb}); await B.c98Open(); await B.spChildren(ROOT+'acl'); const n0=B.log.length; const t=await B.spText(ROOT+'acl/X_20261217-000000.json'); ok(B.log.length===n0&&JSON.parse(t).verdict==='完全一致','다음 날 (같은 PC) = 기억의 본문 (lm 같음) · 요청 0');
  await B.idx98Pre(SD, await B.spChildren(SD)); ok(B.log.filter(l=>/state_fd\.json:\/content/.test(l)).length===0&&B.C98.n.idxHit===1,'목록 파일 = eTag 같음 = 다시 받지 않음',B.log);
  files[ROOT+'acl/X_20261217-000000.json']={t:'{"verdict":"相違"}', lm:'2026-12-02T00:00:00Z'};
  const Cc=app({files, idb}); await Cc.c98Open(); await Cc.spChildren(ROOT+'acl'); ok(JSON.parse(await Cc.spText(ROOT+'acl/X_20261217-000000.json')).verdict==='相違','원본 lm 바뀜 = 다시 읽음 (새 값)');
  const D=app({files, idb, email:'other@example.test'}); await D.c98Open(); ok(D.C98.mem.size===0,'로그인 사람 다름 = 기억 버림');
  const ls=mem(); ls.setItem('doc_tool_cache_off_v98','1'); const E=app({files, idb, ls}); ok(!(await E.c98Open())&&E.C98.mem.size===0,'캐시 끔 = IndexedDB 안 엶');
  const G=app({files}); ok(!(await G.c98Open()),'IndexedDB 없음 (jsdom · 내긴 창) = 옛 길'); }
{ const A=app({}); const a=await A.dvGet('cr49f_bookings?$select=a'), b=await A.dvGet('cr49f_bookings?$select=a'); ok(A.log.length===1&&JSON.stringify(a)===JSON.stringify(b)&&a!==b,'COMPASS 같은 쿼리 3 분 안 = 1 번 (새 객체)');
  await A.dvGet('cr49f_s_is?$select=a'); await A.dvGet('cr49f_s_is?$select=a'); ok(A.log.length===3,'S/I = 늘 읽음');
  A.C98.dv.forEach(v=>{ v.at-=181e3; }); await A.dvGet('cr49f_bookings?$select=a'); ok(A.log.length===4,'3 분 지남 = 다시 읽음');
  A.C98.dv.clear(); await A.dvGet('cr49f_bookings?$select=a'); ok(A.log.length===5,'↻ (기억 지움) = 다시 읽음');
  let f=true; const B=app({dvFail:()=>f}); let er=null; try{ await B.dvGet('cr49f_x?$select=a'); }catch(e){ er=e; } f=false; const r=await B.dvGet('cr49f_x?$select=a'); ok(er&&r&&r.value,'실패 = 기억 0 (다음에 다시)');
  const ls=mem(); ls.setItem('doc_tool_cache_off_v98','1'); const Cc=app({ls}); await Cc.dvGet('cr49f_bookings?$select=a'); await Cc.dvGet('cr49f_bookings?$select=a'); ok(Cc.log.length===2,'캐시 끔 = 늘 읽음 (옛과 같음)'); }
{ const A=app({}); ok(A.gqLane('https://graph.microsoft.com/v1.0/me/messages').max===3&&A.gqLane(GR+'/root:/x:/content').max===4,'메일 갈래 동시 3 · SharePoint 4');
  const L=A.gqLane('https://graph.microsoft.com/v1.0/me/messages?x'); let run=0, mx=0; await Promise.all(Array.from({length:8},async()=>{ await A.gqTake(L); run++; mx=Math.max(mx,run); await new Promise(r=>setTimeout(r,5)); run--; A.gqGive(L); })); eq(mx,3,'메일 8 개 동시 → 한때 3 개까지'); }

console.log('③ 가짜 화면 (옛 ↔ 새)');
function world(opt){ opt=opt||{}; const W=F.world(); const base=W.bookings[0], WIP='古紙/-. 古紙書類/▲ 書類作成中';
  for(let i=0;i<8;i++){ const iv='NAA2612-'+String(10+i); const b=JSON.parse(JSON.stringify(base)); b.cr49f_bookingid=F.g('e',100+i); b.cr49f_invoice_no=iv; b.cr49f_etd=F.addDays(W.T,(i%20)-5)+'T00:00:00Z'; b.crcf9_bl_etd=b.cr49f_etd; W.bookings.push(b);
    W.sp[WIP].push({id:'d'+iv,name:iv,folder:{childCount:1},webUrl:'https://example.test/sp/'+iv,lastModifiedDateTime:'2026-11-10T00:00:00Z'}); W.sp[WIP+'/'+iv]=[{id:'f1'+i,name:iv+'_ED.pdf',file:{},size:10,lastModifiedDateTime:'2026-11-10T00:00:00Z',webUrl:'https://example.test/sp/x'}]; }
  const Rt=ROOT, ivs=W.bookings.map(b=>b.cr49f_invoice_no), IDX={}, lmF='2026-12-01T00:00:00Z';
  const put=(dir,name,obj,kind)=>{ const t=JSON.stringify(obj); (W.sp[Rt+dir]=W.sp[Rt+dir]||[]).push({id:'b'+name,name,file:{},size:Buffer.byteLength(t),lastModifiedDateTime:lmF,webUrl:'https://example.test/sp/'+name}); W.content[Rt+dir+'/'+name]=t; if(kind) (IDX[kind]=IDX[kind]||{})[name]={lm:lmF, size:Buffer.byteLength(t), eTag:'', rec:obj}; };
  ['fd','fname','done','si_lc'].forEach(k=>ivs.forEach((iv,i)=>put('state/'+k, iv+'_20261215-000000.json', {schema:'doc_tool_state/1', kind:k, invoice:iv, contract:'LRS-2611AA1', at:'2026-12-15T0'+(i%9)+':00:00Z', name:'x_'+i, decision:'this', mailId:'m'+i, subject:'S'+i}, 'state_'+k)));
  const days=['20261216','20261217','20261218']; W.sp[Rt+'save_log']=days.map(d=>({id:'d'+d,name:d,folder:{childCount:1}}));
  days.forEach(dy=>{ for(let i=0;i<6;i++) put('save_log/'+dy, dy+'-00000'+i+'_X'+i+'.json', {mailId:'m'+dy+i, att:'a'+i+'.pdf', result:i%3?'保存':'取消'}, 'save_log/'+dy); });
  W.sp[Rt+'acl']=[]; ivs.forEach(iv=>put('acl', iv+'_20261217-000000.json', {invoice:iv, verdict:'完全一致', items:[]}));
  if(opt.idx){ const X=Rt+'index', p2=(sub,name,o)=>{ const t=typeof o==='string'?o:JSON.stringify(o); (W.sp[X+sub]=W.sp[X+sub]||[]).push({id:'i'+name,name,file:{},size:Buffer.byteLength(t),lastModifiedDateTime:lmF,eTag:'"i'+name+'"'}); W.content[X+sub+'/'+name]=t; };
    const sch=(kind,key,src,day)=>Object.assign({schema:'doc_tool_index/1', kind, src}, day?{day}:{}, {upd:'', by:'', ver:'0.49.6.72', n:Object.keys(IDX[key]||{}).length, items:IDX[key]||{}});
    ['fd','fname','done','si_lc'].forEach(k=>p2('', 'state_'+k+'.json', opt.idx==='bad'&&k==='fd'?'{"schema":"doc_tool_index/9"}':sch('state_'+k,'state_'+k,'state/'+k)));
    if(opt.idx==='stale'){ const j=JSON.parse(W.content[X+'/state_done.json']); Object.values(j.items).forEach(r=>{ r.lm='2026-11-01T00:00:00Z'; r.rec=Object.assign({},r.rec,{decision:'other', undo:true}); }); W.content[X+'/state_done.json']=JSON.stringify(j); }
    days.forEach(dy=>p2('/save_log', dy+'.json', sch('save_log','save_log/'+dy,'save_log/'+dy,dy))); W.sp[X].push({id:'dsl',name:'save_log',folder:{childCount:3}}); }
  return W; }
const br=r=>{ const [m,...rest]=r.split(' '); let u=rest.join(' '); try{u=decodeURIComponent(u);}catch(e){} if(u.indexOf('dynamics.com/api/data')>=0) return 'COMPASS'; if(u.indexOf('graph.microsoft.com')>=0){ if(/\/me\//.test(u)) return 'MAIL'; if(m!=='GET'&&!/\$batch/.test(u)) return 'W'; return 'SP'; } return 'OTHER'; };
/* v0.49.6.90 (R99I · M-189 c): B/L チェック ✗ の残り = doc_tool/blcheck を読む (新しい表示 · 1 時間に 1 回 · ↻) — 옛 판과의 요청 수 비교에서 뺌 */
const tally=L=>{ const o={SP:0,MAIL:0,COMPASS:0}; L.filter(r=>{ let u=r; try{u=decodeURIComponent(r);}catch(e){} return u.indexOf('doc_tool/blcheck')<0; }).forEach(r=>{ const k=br(r); o[k]=(o[k]||0)+1; }); return o; };
const mailList=L=>L.filter(r=>/\/me\/messages\?/.test(decodeURIComponent(r))&&/receivedDateTime/.test(decodeURIComponent(r))).length;
async function settle(w){ await F.until(()=>{ const t=w.document.getElementById('dtProg').textContent; return /読み込み完了|読み込み失敗/.test(t)&&!t.includes('中'); },30000).catch(()=>{}); await F.sleep(700); }
const sig=w=>w.eval(`JSON.stringify({fd:Object.keys(TODO.fdState).sort().map(k=>k+TODO.fdState[k].at), fn:Object.keys(TODO.fnameDec).sort().map(k=>k+JSON.stringify(TODO.fnameDec[k])), siLc:Object.keys(TODO.siLc).sort().map(k=>k+TODO.siLc[k]), log:SAVE.logKeys?[...SAVE.logKeys].sort():null, acl:Object.keys(S.aclLocal||{}).sort().map(k=>k+':'+((S.aclLocal[k].result||{}).verdict||'')), bk:S.bk.length, rows:[...document.querySelectorAll('#dtMain tr')].map(t=>t.textContent.replace(/\\d{1,2}:\\d{2}/g,'').replace(/\\s+/g,' ')).join('|')})`);
async function run(opt){ const W=world(opt), idb=opt.idb?IDB.make():null, init=w=>{ if(idb) w.indexedDB=idb; };
  const w=await F.page(W,{html:opt.html, first:true, autosave:true, ls:opt.ls||{}, init}); await settle(w); const out={first:W.req.slice(), s1:sig(w)}; W.req.length=0;
  w.document.getElementById('dtRefresh').click(); await F.sleep(200); await settle(w); out.ref=W.req.slice(); out.s2=sig(w); W.req.length=0;
  for(let k=0;k<4;k++){ w.eval('S.doneAt=new Date(Date.now()-16*60e3)'); try{ w.eval('C98.dv.forEach(v=>{v.at-=16*60e3;}); C98.lists.forEach(v=>{v.at-=16*60e3;});'); }catch(e){} await w.eval('autoRefresh(false)'); await settle(w); }
  out.hour=W.req.slice(); out.s3=sig(w); const keep={}; for(let i=0;i<w.localStorage.length;i++){ const k=w.localStorage.key(i); keep[k]=w.localStorage.getItem(k); } out.diag=(W.diag||[]).map(d=>d.path); w.close();
  if(opt.day2){ W.req.length=0; const w2=await F.page(W,{html:opt.html, first:true, autosave:true, ls:keep, init}); await settle(w2); out.day2=W.req.slice(); out.s4=sig(w2); w2.close(); }
  return out; }
const OLDF=path.join(require('os').tmpdir(),'dt_v49672_'+process.pid+'.html'); fs.writeFileSync(OLDF, OLD||R.html(HTML));
const HFILE_R=(()=>{ const t=path.join(require('os').tmpdir(),'v49673_r99o_'+process.pid+'.html'); fs.writeFileSync(t, require('./r99o').html(fs.readFileSync(HFILE,'utf8'))); return t; })();   /* v0.49.6.96 (R99O): 화면의 「次にやること」 이 바뀐 것 (FD送付日を入力 → 船積書類送付) 은 되돌리고 캐시 · 목록의 같음만 본다 (R99O 는 캐시 · 목록 바뀜 0) */
const o=await run({html:OLDF, idx:true, day2:true}), n=await run({html:HFILE_R, idx:true, idb:true, day2:true}), off=await run({html:HFILE_R, idx:true, idb:true, day2:true, ls:{doc_tool_cache_off_v98:'1'}});
const T=(x)=>({first:tally(x.first), ref:tally(x.ref), hour:tally(x.hour), day2:tally(x.day2)});
const to=T(o), tn=T(n), tf=T(off); console.log('   요청 수 (옛 v0.49.6.72 / 새 / 새·캐시 끔):', JSON.stringify({old:to, neu:tn, off:tf}));
ok(o.s1===n.s1&&n.s1===n.s2&&n.s1===n.s3&&n.s1===n.s4&&o.s1===o.s4,'판정 서명 같음 — 옛 ↔ 새 (첫 로드 · ↻ · 1 시간 · 다음 날)');
ok(off.s1===o.s1&&off.s4===o.s1,'캐시 끔 = 옛과 같은 값');
eq(tf,to,'캐시 끔 = 옛과 같은 요청 수 (SharePoint · 메일 · COMPASS · 첫 · ↻ · 1 시간 · 다음 날)');
ok(tn.first.SP<to.first.SP,'첫 로드 SharePoint 줄어듦 (목록 파일)',{n:tn.first.SP,o:to.first.SP});
ok(tn.day2.SP<tn.first.SP&&tn.day2.SP<to.day2.SP,'다음 날 SharePoint 더 줄어듦 (이 PC 기억)',{n:tn.day2.SP,o:to.day2.SP});
ok(tn.hour.SP<=to.hour.SP,'1 시간 SharePoint 늘지 않음',{n:tn.hour.SP,o:to.hour.SP});
eq(tn.first.COMPASS,to.first.COMPASS,'첫 로드 COMPASS 같음 (한 로드 안 같은 쿼리 0)');
ok(mailList(o.ref)>=10&&mailList(n.ref)<=2,'↻ 메일 = 35 일 10 구간 → 앞 회 뒤 1 구간 (今日やること 1 + 保存の入口 1)',{o:mailList(o.ref), n:mailList(n.ref)});
eq(mailList(off.ref),mailList(o.ref),'캐시 끔 = ↻ 메일 옛 (35 일 처음부터)');
ok(!n.diag.some(p=>/err_log/.test(p)),'새 = 오류 기록 0',n.diag);
const nb=await run({html:HFILE_R, idx:'bad'}); ok(nb.s1===o.s1,'목록 형 다름 = 옛 길 · 같은 값'); ok(nb.diag.some(p=>/err_log\/.*_index_/.test(p)),'목록 형 다름 = err_log (kind index)',nb.diag);
const ns=await run({html:HFILE_R, idx:'stale'}); ok(ns.s1===o.s1,'목록 행 lm 다름 (옛 값) = 원본을 읽음 · 같은 값');
const nn=await run({html:HFILE_R}); ok(nn.s1===o.s1,'목록 없음 (처음 · 404) = 옛 길 · 같은 값');
try{ fs.unlinkSync(OLDF); }catch(e){}
console.log((fail?'FAIL':'PASS')+' v49673 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('ERR',e&&e.stack||e); process.exit(1); });
