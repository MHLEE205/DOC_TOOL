/* v0.49.6.71 시험 (지시서 D-00 R96N1 · ミツナリ M-114) — 가짜 값만 (LRS-2699TST1 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 fetch · 가짜 spPut)
   (0) 판 0.49.6.71 · 푸터 ✦ · r96n1b 로 되돌리면 v0.49.6.70 (9989c2f) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m59 · 바뀐 줄 한글 0
   ① 오류 → err_log 1 개 · 같은 오류 1 분 안 = 1 개 · 기록 실패 = 화면 그대로 (던지지 않음) · 다른 사람 메일 · 토큰 · 금액 가림 · saveRd69 · toast danger → 기록
   ② 잠금 있음 (10 분 안 · 다른 사람) = AI 0 · 쓰기 0 · 문구  ③ 낡은 잠금 (10 분 넘음) · 자기 잠금 = 진행 (start → done ok)
   ④ 5 분 안 다른 사람 판독 = 확인 창 · 「いいえ」 = AI 0 · 쓰기 0 · 「はい」 = 진행 · 동시에 먼저 시작한 사람 = 물러남 (done ok:false · AI 0) · 판독 오류 = done ok:false + err_log
   ⑤ 保存の記録 Failed to fetch → 1 분 다시 읽기 → 풀림 · 401 = 옛 동작 (1 번 다시 → 그대로 돌려줌)
   ⑥ 429 → 그 열 전체 쉼 · 동시 4 넘지 않음 · 같은 경로 동시 2 번 = 요청 1 번 · 안 바뀌는 置き場 캐시 = 요청 0 · lastModified 바뀜 = 다시 · _READ = 캐시 0 · GET TypeError = 다시 · 오프라인 · PUT = 바로 실패
   ⑦ 첫 로드 · 「↻ 更新」 요청 수 · 429 수 — 옛 (9989c2f) ↔ 새 (가짜 서버: 동시 6 넘으면 429)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r98b').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.72 (R98B): R98B 바뀜 되돌림 (새 시험 = v49672.js) */
const R=require('./r96n1b');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9989c2f:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const constLine=(h,name)=>{ const m=h.match(new RegExp('^const '+name+'\\s*=.*$','m')); if(!m) throw new Error('없는 const '+name); return m[0]; };
/* 앱 함수 + const 줄을 가짜 환경에서 */
const appFns=(h, names, env, consts)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, (consts||[]).map(c=>constLine(h,c)).join('\n')+'\n'+names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+(consts&&consts.length?','+consts.join(','):'')+'};')(...K.map(k=>env[k])); };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const spEnc=p=>p.split('/').map(encodeURIComponent).join('/');
const ME='tester@example.test', OTHER='other@example.test', CT='LRS-2699TST1';
const STAFF=[{code:'t1', mail:ME, name:'テスト一郎'},{code:'t2', mail:OTHER, name:'テスト二郎'}];

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.71<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.71'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.71 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96n1b 로 되돌리면 v0.49.6.70 (9989c2f) 와 바이트 같음');
const hashes=h=>{ const M=fnMap(h), o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(OLD), B=hashes(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(changed,['doc-app:graphFetch','doc-app:graphJson','doc-app:lcAfterSave','doc-app:lcReadClick48','doc-app:lcReadHtml48','doc-app:loadA1Engine0','doc-app:saveLogKeys','doc-app:saveRd69','doc-app:spChildren','doc-app:spText','doc-app:v8Start'].filter(k=>k in A).sort(),'바뀐 함수 = graphFetch · graphJson · spChildren · spText · lcAfterSave · lcReadClick48 · lcReadHtml48 · loadA1Engine0 (fetch 1 곳) · saveRd69 · saveLogKeys (+ 1 분 타이머 줄)',changed);
  eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 (lcReadNow · spPut · guardOut · guardLc 포함)',keys.filter(k=>A[k]!==B[k])); }
{ const add=R.PAIRS.map(p=>p[0]).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''); ok(!HG.test(add),'바뀐 줄 (주석 밖) 한글 0'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), t=JSON.stringify(M);
  ok(M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m59 · tool v0.49.6.71',{v:M.version,t:M.tool});
  ok(t.indexOf('1 人が押せば十分')>=0&&t.indexOf('もう一度読みますか')>=0,'使い方 = L/C タブ 1 문단'); ok(!HG.test(t),'使い方 한글 0');
  ok(R.manual(M).version==='m58','r96n1b manual 되돌림 = m58'); }
ok((HTML.match(/spPut\(/g)||[]).length-(OLD.match(/spPut\(/g)||[]).length===2,'spPut 부르는 곳 2 개 더함 (errLog · lk71Put)');
ok(/const toast = \(m,t\) => \{[^\n]*errLog\('toast'/.test(HTML),'toast danger → errLog');
ok(/save69Retry71\(\)\.catch/.test(HTML)&&/setInterval\(\(\)=>\{ renderToday\(\); autoRefresh\(false\); save69Retry71/.test(HTML),'1 분 타이머 = save69Retry71');

console.log('① 오류 기록 (err_log)');
{ const puts=[]; let failPut=false, t=1000;
  const env={DOC, CFG:{version:'0.49.6.71'}, LEENAI:{user:{email:ME}}, navigator:{onLine:true}, spPut:async(p,b)=>{ if(failPut) throw new Error('SP PUT 429'); puts.push({p, j:JSON.parse(b)}); return {}; }, Date:{now:()=>t, prototype:Date.prototype}};
  const RealDate=Date; env.Date=function(...a){ return new RealDate(...a); }; env.Date.now=()=>t;
  const F=appFns(HTML,['errMsg71','errLog'],env,['ERRL']);
  await F.errLog('lc_read',{contract:CT, step:'L/C を読み取り中 1 / 2', msg:new Error('Graph 429 from '+OTHER+' Bearer abc.def '+'gh'+'p_x1 US$ 0.94')});
  eq(puts.length,1,'오류 1 → 파일 1');
  const r=puts[0].j; ok(/^古紙\/-\. AI 活用\/D-00\/doc_tool\/err_log\/\d{8}\/\d{8}-\d{6}_tester_lc_read_[a-z0-9]{1,4}\.json$/.test(puts[0].p),'경로 doc_tool/err_log/{yyyymmdd}/{UTC}_{user}_{kind}',puts[0].p);
  ok(r.kind==='lc_read'&&r.contract===CT&&r.step==='L/C を読み取り中 1 / 2'&&r.http===429&&r.online===true&&r.user===ME&&r.ver==='0.49.6.71','칸 {at, user, ver, kind, contract, step, http, online}',r);
  ok(r.msg.indexOf(OTHER)<0&&r.msg.indexOf('abc.def')<0&&r.msg.indexOf('gh'+'p_x1')<0&&r.msg.indexOf('0.94')<0,'다른 사람 메일 · 토큰 · 금액 가림',r.msg);
  await F.errLog('lc_read',{contract:CT, msg:new Error('Graph 429 from '+OTHER+' Bearer abc.def '+'gh'+'p_x1 US$ 0.94')}); eq(puts.length,1,'같은 kind · msg 1 분 안 = 1 개');
  await F.errLog('save_log',{step:'log', msg:'Failed to fetch'}); eq(puts.length,2,'다른 kind = 새 파일');
  t+=61e3; await F.errLog('lc_read',{msg:new Error('Graph 429 from '+OTHER+' Bearer abc.def '+'gh'+'p_x1 US$ 0.94')}); eq(puts.length,3,'1 분 지나면 다시 1 개');
  failPut=true; t+=61e3; let threw=false; try{ await F.errLog('si',{msg:'x'}); }catch(e){ threw=true; } ok(!threw,'기록 쓰기 실패 = 조용히 (던지지 않음)');
  const own=F.errMsg71('to '+ME+' and '+OTHER); ok(own.indexOf(ME)>=0&&own.indexOf(OTHER)<0,'자기 메일만 남김',own);
  /* saveRd69 → errLog */
  const logs=[]; const G=appFns(HTML,['saveRd69'],{SAVE:{ng69:{}}, errLog:(k,o)=>logs.push([k,o])}); G.saveRd69('log', new TypeError('Failed to fetch')); ok(logs.length===1&&logs[0][0]==='save_log'&&logs[0][1].step==='log','saveRd69 (읽기 실패) → err_log save_log'); G.saveRd69('log', null); eq(logs.length,1,'읽힘 = 기록 0'); }

console.log('②③④ L/C 読み取り 錠');
const mkLock=(o)=>{ o=o||{}; const store=o.store||{}, puts=[], st={ai:0, ask:0, errs:[]}; let now=o.now||Date.parse('2026-12-18T08:00:00Z');
  const D=DOC.OUT_ROOT+DOC.V49671.LOCK_DIR;
  const env={DOC, CFG:{version:'0.49.6.71'}, S:{staff:STAFF, me:{code:'t1', name:'テスト一郎'}}, LEENAI:{user:{email:ME, name:'テスト一郎'}},
    Date:Object.assign(function(...a){ return a.length?new Date(...a):new Date(now); },{now:()=>now, parse:Date.parse, UTC:Date.UTC}),
    spChildren:async p=>{ if(o.listFail) throw new Error('Graph 503'); return Object.keys(store).map(n=>({name:n, file:{}, lastModifiedDateTime:store[n].lm})); },
    spText:async p=>{ const n=p.slice(D.length); return store[n]?JSON.stringify(store[n].j):null; },
    spPut:async(p,b)=>{ const n=p.slice(D.length); if(!p.startsWith(D)) throw new Error('bad path '+p); store[n]={j:JSON.parse(b), lm:new Date(now).toISOString()}; puts.push(n); if(o.afterPut) o.afterPut(n, store); return {}; },
    graphJson:async url=>{ st.meta=url; if(o.meta) return o.meta; return null; }, drv:()=>'DRV', spEnc,
    lcReadNow:async(c,say)=>{ st.ai++; say&&say('L/C を読み取り中 1 / 2'); if(o.readFail) throw new Error('Anthropic 529 overloaded'); return {rec:{version:2}}; },
    errLog:(k,x)=>{ st.errs.push([k,x]); }, lk71Ask:async text=>{ st.ask++; st.askText=text; return !!o.yes; }};
  const F=appFns(HTML,['lk71Who','lk71List','lk71Rec','lk71Put','lk71Err','lcReadGo71','lk71Peek'],env,['LK71']);
  return {F, store, puts, st, tick:ms=>{ now+=ms; }, now:()=>now}; };
const lockFile=(store, c, iso, run, stt, j)=>{ const n=DOC.lock71Name(c, new Date(iso), run, stt); store[n]={j:Object.assign({contract:c, state:stt, run, at:iso}, j||{}), lm:iso}; return n; };
{ /* ② 다른 사람 잠금 (10 분 안) */
  const store={}; lockFile(store, CT, '2026-12-18T07:55:00Z', 'aaaa11', 'start', {user:OTHER, name:'テスト二郎'});
  const X=mkLock({store}); let err=null; try{ await X.F.lcReadGo71(CT, ()=>{}); }catch(e){ err=e; }
  ok(err&&err.lk71&&err.message==='テスト二郎 さんが 16:55 から読み取り中です — 終わるまで待ってください','② 다른 사람 잠금 = 「… さんが hh:mm から読み取り中です …」',err&&err.message);
  eq([X.st.ai, X.puts.length, X.st.ask],[0,0,0],'② AI 0 · 쓰기 0 · 묻기 0');
  /* 다른 계약 잠금 = 상관없음 */
  const s2={}; lockFile(s2, 'LRS-2698TST1', '2026-12-18T07:55:00Z', 'bbbb22', 'start', {user:OTHER}); const Y=mkLock({store:s2}); await Y.F.lcReadGo71(CT); eq(Y.st.ai,1,'다른 계약의 잠금 = 진행');
  /* L/C タブ 회색 1 줄 */
  const Z=mkLock({store}); let painted=0; Z.F.lk71Peek(CT, ()=>painted++); await sleep(20); ok(painted===1&&Z.F.LK71.peek[CT].msg==='テスト二郎 さんが 16:55 から読み取り中','L/C タブ 灰色 1 行 (lk71Peek)',Z.F.LK71.peek[CT]);
}
{ /* ③ 낡은 잠금 (11 분) · 자기 잠금 · done 있는 잠금 = 진행 */
  const store={}; lockFile(store, CT, '2026-12-18T07:49:00Z', 'cccc33', 'start', {user:OTHER});
  const X=mkLock({store}); const R1=await X.F.lcReadGo71(CT); eq(X.st.ai,1,'③ 10 분 넘은 잠금 = 진행 (AI 1)');
  eq(X.puts.map(n=>n.split('_').pop()),['start.json','done.json'],'③ start → done (새 파일만)');
  const done=X.store[X.puts[1]].j; ok(done.ok===true&&done.user===ME&&done.contract===CT,'③ done ok:true',done); ok(R1&&R1.rec&&R1.rec.version===2,'lcReadNow 결과 그대로 돌려줌');
  const s2={}; lockFile(s2, CT, '2026-12-18T07:58:00Z', 'dddd44', 'start', {user:ME}); const Y=mkLock({store:s2}); await Y.F.lcReadGo71(CT); eq(Y.st.ai,1,'③ 자기 잠금 (전에 멈춘 창) = 진행');
  const s3={}; lockFile(s3, CT, '2026-12-18T07:50:00Z', 'eeee55', 'start', {user:OTHER}); lockFile(s3, CT, '2026-12-18T07:51:00Z', 'eeee55', 'done', {user:OTHER, ok:true}); const Z=mkLock({store:s3}); await Z.F.lcReadGo71(CT); eq([Z.st.ai,Z.st.ask],[1,0],'③ 끝난 잠금 (9 분 전 done) = 진행 · 5 분 밖 = 묻지 않음');
  const W=mkLock({listFail:true}); await W.F.lcReadGo71(CT); ok(W.st.ai===1&&W.st.errs.some(e=>e[1].step==='錠の一覧'),'錠の一覧を読めない = 止めない (前と同じ) + 記録');
}
{ /* ④ 5 분 안 다른 사람 판독 */
  const store={}; lockFile(store, CT, '2026-12-18T07:56:00Z', 'ffff66', 'start', {user:OTHER, name:'テスト二郎'}); lockFile(store, CT, '2026-12-18T07:57:00Z', 'ffff66', 'done', {user:OTHER, name:'テスト二郎', ok:true});
  const X=mkLock({store}); let err=null; try{ await X.F.lcReadGo71(CT); }catch(e){ err=e; }
  ok(X.st.ask===1&&X.st.askText==='テスト二郎 さんが 16:57 に読み取りました。もう一度読みますか（AI 費用がかかります）','④ 확인 창 문구',X.st.askText);
  ok(err&&err.lk71&&/やめました/.test(err.message),'④ 「いいえ」 = 그만둠 (회색 1 줄)',err&&err.message); eq([X.st.ai, X.puts.length],[0,0],'④ 「いいえ」 = AI 0 · 쓰기 0');
  const Y=mkLock({store:Object.assign({},store), yes:true}); await Y.F.lcReadGo71(CT); eq([Y.st.ask,Y.st.ai,Y.puts.length],[1,1,2],'④ 「はい」 = 진행 (AI 1 · start · done)');
  /* _READ 의 마지막 변경자 (錠 없음 · 옛 판에서 읽은 것) */
  const Z=mkLock({meta:{lastModifiedDateTime:'2026-12-18T07:58:30Z', lastModifiedBy:{user:{email:OTHER, displayName:'Test Jiro'}}}}); try{ await Z.F.lcReadGo71(CT); }catch(e){}
  ok(Z.st.ask===1&&/^Test Jiro さんが 16:58 に読み取りました/.test(Z.st.askText)&&Z.st.ai===0,'④ _READ 를 5 분 안 다른 사람이 만듦 = 묻기 · 「いいえ」 = AI 0',Z.st.askText);
  ok(/\?\$select=lastModifiedDateTime,lastModifiedBy$/.test(Z.st.meta)&&Z.st.meta.indexOf(encodeURIComponent(CT+'.json'))>=0,'_READ 정보 = GET 1 (lastModifiedBy)');
  const Z2=mkLock({meta:{lastModifiedDateTime:'2026-12-18T07:58:30Z', lastModifiedBy:{user:{email:ME}}}}); await Z2.F.lcReadGo71(CT); eq([Z2.st.ask,Z2.st.ai],[0,1],'④ 자기가 5 분 안에 읽음 = 묻지 않음');
  const Z3=mkLock({meta:{lastModifiedDateTime:'2026-12-18T07:50:00Z', lastModifiedBy:{user:{email:OTHER}}}}); await Z3.F.lcReadGo71(CT); eq([Z3.st.ask,Z3.st.ai],[0,1],'④ 10 분 전 = 묻지 않음');
  /* 거의 동시: 내가 start 를 쓴 뒤 다른 사람이 더 이른 시각으로 start → 물러남 */
  const s4={}; const Q=mkLock({store:s4, afterPut:(n,st)=>{ if(/_start\.json$/.test(n)&&!st.__x){ st.__x=1; lockFile(st, CT, '2026-12-18T07:59:59Z', '0000aa', 'start', {user:OTHER, name:'テスト二郎'}); } }}); delete s4.__x;
  let e4=null; try{ await Q.F.lcReadGo71(CT); }catch(e){ e4=e; }
  ok(e4&&e4.lk71&&/テスト二郎 さんが 16:59 から読み取り中/.test(e4.message)&&Q.st.ai===0,'④ 거의 동시 · 먼저 시작한 사람 = 그 사람 · 나는 물러남 (AI 0)',e4&&e4.message);
  const mine=Q.puts.filter(n=>/_done\.json$/.test(n)).map(n=>Q.store[n].j); ok(mine.length===1&&mine[0].ok===false&&mine[0].yielded===true,'④ 물러남 = done ok:false yielded',mine);
  /* 판독 오류 */
  const E=mkLock({readFail:true}); let e5=null; try{ await E.F.lcReadGo71(CT, ()=>{}); }catch(e){ e5=e; }
  ok(e5&&!e5.lk71&&/529/.test(e5.message),'판독 오류 = 그대로 던짐 (옛 화면 문구)'); const d5=E.puts.filter(n=>/_done/.test(n)).map(n=>E.store[n].j);
  ok(d5.length===1&&d5[0].ok===false,'판독 오류 = done ok:false (지우기 0)'); ok(E.st.errs.some(x=>x[0]==='lc_read'&&x[1].contract===CT&&x[1].step==='L/C を読み取り中 1 / 2'),'판독 오류 → err_log (어느 단계)',E.st.errs);
}
/* 부르는 곳 2 개 = lcReadGo71 · lcReadNow 를 직접 부르는 곳 0 */
{ const app=HTML.match(/<script id="doc-app">([\s\S]*?)<\/script>/); const body=app?app[1]:HTML; const direct=(body.match(/await lcReadNow\(/g)||[]).length; eq(direct,1,'lcReadNow 를 부르는 곳 = lcReadGo71 안 1 곳만'); eq((body.match(/lcReadGo71\(/g)||[]).length,3,'lcReadGo71 = 정의 1 + 부르는 곳 2 (lcAfterSave · lcReadClick48)'); }

console.log('⑤ 保存の記録 Failed to fetch → 1 분 다시 읽기 · 401');
{ let fails=1; const SAVE={ng69:{}, logKeys:null, logLocal:new Set(), scanning:false};
  const env={DOC, SAVE, AR:{busy:false}, mapLimit:async(a,n,fn)=>{ for(let i=0;i<a.length;i++) await fn(a[i],i); }, errLog:()=>{}, renderInbox:()=>{},
    spChildren:async p=>{ if(fails>0){ fails--; throw new TypeError('Failed to fetch'); } return /save_log$/.test(p)?[{name:'20261218', folder:{}}]:[{name:'a.json', file:{}}]; },
    spText:async()=>JSON.stringify({mailId:'m1', att:'x.pdf', result:'保存'}), autoTodayLoad:async()=>{}, autoUndoneLoad:async()=>{}, lcCtx:async()=>{}};
  const F=appFns(HTML,['saveRd69','saveStop69','saveLogKeys','save69Retry71'],env);
  await F.saveLogKeys('20261218'); ok(F.saveStop69()&&SAVE.ng69.log&&SAVE.logSince71==='20261218','Failed to fetch = 赤 1 行 (saveStop69) · 범위 기억');
  const r=await F.save69Retry71(); ok(r===true&&!F.saveStop69()&&SAVE.logKeys&&SAVE.logKeys.has('m1|x.pdf'),'1 분 tick 다시 읽기 → 풀림');
  ok(await F.save69Retry71()===false,'멈춤 없음 = 아무것도 안 함');
  SAVE.ng69.log={e:'x'}; SAVE.scanning=true; ok(await F.save69Retry71()===false&&F.saveStop69(),'メール確認中 = 기다림'); SAVE.scanning=false; }

console.log('⑥ graphFetch 대기열 · 함께 쉼 · 공유 · 캐시');
const mkNet=(h, o)=>{ o=o||{}; const st={n:0, max:0, cur:0, starts:[], urls:[]}; let k=0;
  const fetch=async(url, opts)=>{ st.n++; st.cur++; st.max=Math.max(st.max, st.cur); st.starts.push(Date.now()); st.urls.push(String(url)); const i=k++;
    try{ if(o.handler){ const r=await o.handler(url, opts, i, st); return r; } await sleep(o.ms||15); return {ok:true, status:200, headers:{get:()=>null}, text:async()=>/children/.test(String(url))?'{"value":[]}':'T:'+url, json:async()=>({value:[]})}; } finally{ st.cur--; } };
  const env={fetch, sleep, LEENAI:{auth:{token:async()=>'tok'}, SP:{DRIVE_ID:'D1'}}, navigator:o.nav||{onLine:true}, DOC, GRAPH:'https://graph.example.test/v1.0/', spEnc};
  env.drv=()=>env.GRAPH+'drives/D1';
  const F=appFns(h,['gqLane','gqTake','gqGive','gqPause','gqForget','graphFetch','gcFix','gcGet','gcPut','gcFly','graphJson','spChildren','spText'],env,['GQ','GC71','GC_FIX']); return {F, st}; };
const RES=(s,ra)=>({ok:s>=200&&s<300, status:s, headers:{get:k=>k==='Retry-After'?ra:null}, text:async()=>'x', json:async()=>({})});
{ const N=mkNet(HTML); await Promise.all(Array.from({length:20},(_,i)=>N.F.graphFetch('https://graph.example.test/v1.0/drives/D1/root:/a'+i+':/content')));
  ok(N.st.max<=4&&N.st.n===20,'동시 4 넘지 않음 (20 개 = 4 개씩)',{max:N.st.max, n:N.st.n});
  const M=mkNet(HTML); await Promise.all([M.F.graphFetch('https://graph.example.test/v1.0/me/messages?x'),M.F.graphFetch('https://graph.example.test/v1.0/drives/D1/root:/b:/content')]); ok(M.F.GQ.lanes.me&&M.F.GQ.lanes.sp,'열 = me/ 와 그 밖 (따로 4)'); }
{ /* 429 → 그 열 전체가 Retry-After 만큼 쉼 · 1 번만 다시 */
  let first=true; const N=mkNet(HTML,{handler:async(url,o,i,st)=>{ await sleep(10); if(first&&/a0:/.test(url)){ first=false; return RES(429,'1'); } return RES(200); }});
  const t0=Date.now(); await Promise.all(Array.from({length:12},(_,i)=>N.F.graphFetch('https://graph.example.test/v1.0/drives/D1/root:/a'+i+':/content')));
  const s429=N.st.starts.filter(t=>t-t0>30&&t-t0<900).length; ok(s429===0,'429 뒤 1 초 = 그 열 새 요청 0 (함께 쉼)',N.st.starts.map(t=>t-t0));
  ok(N.st.n===13&&N.F.GQ.n429===1,'다시 보냄 = 429 받은 1 개만 (요청 13)',{n:N.st.n, n429:N.F.GQ.n429}); ok(N.st.max<=4,'쉰 뒤에도 동시 4'); }
{ /* 같은 경로 동시 2 번 = 요청 1 · 캐시 */
  const N=mkNet(HTML); const P=DOC.OUT_ROOT+'state/fd/TST1_20261218-000000.json';
  const [a,b]=await Promise.all([N.F.spText(P),N.F.spText(P)]); ok(a===b&&N.st.n===1,'같은 경로 동시 2 번 = 요청 1 번 (같은 답)',N.st.n);
  await N.F.spText(P); eq(N.st.n,1,'안 바뀌는 置き場 (state/) = 두 번째 요청 0 (캐시)');
  N.F.GC71.lm.set(P,'2026-12-18T00:00:00Z'); await N.F.spText(P); eq(N.st.n,2,'목록의 lastModified 가 기억과 다름 = 다시 읽음');
  await N.F.spText(P); eq(N.st.n,2,'다시 읽은 뒤 = 캐시');
  const RD='古紙/LC/_READ/LRS-2699TST1.json'; await N.F.spText(RD); await N.F.spText(RD); eq(N.st.n,4,'_READ (덮어쓰는 곳) = 캐시 0 (매번 읽음)');
  const PO=DOC.OUT_ROOT+'clearance_status.json'; await N.F.spText(PO); await N.F.spText(PO); eq(N.st.n,6,'doc_tool 의 다른 곳 = 캐시 0');
  const kids=await N.F.spChildren(DOC.OUT_ROOT+'acl'); ok(Array.isArray(kids),'spChildren 그대로');
  /* JSON 공유 = 부르는 곳마다 새 객체 */
  const J=mkNet(HTML,{handler:async()=>{ await sleep(10); return {ok:true, status:200, headers:{get:()=>null}, text:async()=>'{"value":[{"name":"x"}]}'}; }});
  const [j1,j2]=await Promise.all([J.F.graphJson('U1'),J.F.graphJson('U1')]); ok(J.st.n===1&&j1!==j2&&j1.value[0].name==='x','graphJson 공유 = 요청 1 · 객체는 따로');
  const N4=mkNet(HTML,{handler:async()=>RES(404)}); ok(await N4.F.spText(P)===null&&await N4.F.graphJson('U')===null,'404 = null (그대로)');
  const N5=mkNet(HTML,{handler:async()=>RES(403)}); let e=null; try{ await N5.F.spText(P); }catch(x){ e=x; } ok(e&&e.message==='SP 403','403 = 「SP 403」 (그대로)'); }
{ /* Failed to fetch (TypeError) */
  let n=0; const N=mkNet(HTML,{handler:async()=>{ if(n++===0) throw new TypeError('Failed to fetch'); return RES(200); }});
  const r=await N.F.graphFetch('https://graph.example.test/v1.0/drives/D1/root:/x:/content'); ok(r.status===200&&N.st.n===2&&N.F.GQ.nNet===1,'GET Failed to fetch = 쉬고 다시 (2 번까지)');
  let m=0; const N2=mkNet(HTML,{handler:async()=>{ m++; throw new TypeError('Failed to fetch'); }}); let e=null; try{ await N2.F.graphFetch('https://graph.example.test/v1.0/drives/D1/root:/x:/content'); }catch(x){ e=x; } ok(e instanceof TypeError&&m===3,'계속 실패 = 3 번 뒤 TypeError (빨간 줄 = 옛 동작)',m);
  let k=0; const N3=mkNet(HTML,{nav:{onLine:false}, handler:async()=>{ k++; throw new TypeError('Failed to fetch'); }}); e=null; try{ await N3.F.graphFetch('https://graph.example.test/v1.0/x'); }catch(x){ e=x; } ok(e&&k===1,'오프라인 = 바로 실패');
  let p=0; const N4=mkNet(HTML,{handler:async()=>{ p++; throw new TypeError('Failed to fetch'); }}); e=null; try{ await N4.F.graphFetch('https://graph.example.test/v1.0/drives/D1/root:/x:/content',{method:'PUT', body:'b'}); }catch(x){ e=x; } ok(e&&p===1,'PUT 의 Failed to fetch = 다시 안 보냄 (쓰기 두 번 0)');
  let q=0; const N5=mkNet(HTML,{handler:async()=>{ q++; return RES(401); }}); const r5=await N5.F.graphFetch('https://graph.example.test/v1.0/x'); ok(r5.status===401&&q===2,'401 = 옛 동작 (1 번 다시 → 401 그대로)');
  const N6=mkNet(HTML); const P=DOC.OUT_ROOT+'state/fd/TST1_20261218-000001.json'; await N6.F.spText(P); await N6.F.graphFetch(N6.F.GC71?('https://graph.example.test/v1.0/drives/D1/root:/'+spEnc(P)+':/content'):'',{method:'PUT'}); await N6.F.spText(P); eq(N6.st.n,3,'그 경로에 쓰기 = 기억 버림'); }

{ /* a1 エンジンの fetch = Graph だけ 列へ */
  const calls=[]; const F=appFns(HTML,['a1Fetch71'],{graphFetch:async(u,o)=>{ calls.push(['g',u]); return 'G'; }, fetch:async(u,o)=>{ calls.push(['f',u]); return 'F'; }});
  await F.a1Fetch71('https://graph.microsoft.com/v1.0/drives/D/root:/x:/content'); await F.a1Fetch71('https://api.anthropic.com/v1/messages',{method:'POST'}); await F.a1Fetch71('https://tenant.sharepoint.example.test/upload?x');
  eq(calls.map(c=>c[0]),['g','f','f'],'a1 엔진 fetch = graph.microsoft.com 만 graphFetch (AI · 업로드 = 그대로)');
  ok(/return new Function\('LEENAI', 'fetch', code\)\(shim, a1Fetch71\);/.test(HTML),'loadA1Engine0 = 엔진에 a1Fetch71 을 fetch 로'); }
console.log('⑦ 첫 로드 · 「↻ 更新」 Graph 요청 수 · 429 — 옛 (9989c2f) ↔ 새 (가짜 서버: 동시 6 넘으면 429)');
const measure=async(h)=>{ const st={n:0, n429:0, cur:0, max:0, fail:0}; const no=()=>{ st.fail++; return null; }, noL=()=>{ st.fail++; return []; };
  const fetch=async(url)=>{ st.n++; st.cur++; try{ st.max=Math.max(st.max,st.cur); if(st.cur>6){ st.n429++; await sleep(5); return RES(429,null); } await sleep(8);
      const u=decodeURIComponent(String(url)); if(/:\/children/.test(u)){ const m=u.match(/root:\/(.+?):\/children/), p=m[1], k=/save_log$/.test(p)?['20261214','20261215','20261216','20261217','20261218'].map(n=>({name:n, folder:{}})):Array.from({length:40},(_,i)=>({name:'F'+i+'_20261201-0000'+String(i).padStart(2,'0')+'.json', file:{}, lastModifiedDateTime:'2026-12-01T00:00:00Z'})); return {ok:true,status:200,headers:{get:()=>null},text:async()=>JSON.stringify({value:k}),json:async()=>({value:k})}; }
      return {ok:true,status:200,headers:{get:()=>null},text:async()=>'{"at":"x"}',json:async()=>({})}; } finally{ st.cur--; } };
  const env={fetch, sleep:ms=>sleep(Math.min(ms,40)), LEENAI:{auth:{token:async()=>'tok'}, SP:{DRIVE_ID:'D1'}}, navigator:{onLine:true}, DOC, GRAPH:'https://graph.example.test/v1.0/', spEnc};
  env.drv=()=>env.GRAPH+'drives/D1'; const isNew=/const GQ=/.test(h);
  const F=appFns(h,(isNew?['gqLane','gqTake','gqGive','gqPause','gqForget','gcFix','gcGet','gcPut','gcFly']:[]).concat(['graphFetch','graphJson','spChildren','spText']),env,isNew?['GQ','GC71','GC_FIX']:[]);
  const ML=async(a,n,fn)=>{ let i=0; await Promise.all(Array.from({length:Math.min(n,a.length)},async()=>{ while(i<a.length){ const k=i++; await fn(a[k]); } })); };
  const R0=DOC.OUT_ROOT; const one=async()=>{   /* loadState (4 種 · 6 本ずつ) + loadAclLocal 一覧 + saveLogKeys (5 日 · 8 本) + 同じファイルを 3 か所から */
    await Promise.all([ ...['fd','fname','done','si_lc'].map(async k=>{ const L=await F.spChildren(R0+'state/'+k).catch(noL); await ML(L.filter(x=>x.file),6,x=>F.spText(R0+'state/'+k+'/'+x.name).catch(no)); }),
      (async()=>{ const D=await F.spChildren(R0+'save_log').catch(noL); for(const d of D) { const L=await F.spChildren(R0+'save_log/'+d.name).catch(noL); await ML(L.filter(x=>x.file),8,x=>F.spText(R0+'save_log/'+d.name+'/'+x.name).catch(no)); } })(),
      ...[1,2,3].map(()=>F.spText(R0+'acl/F1_20261201-000001.json').catch(no)) ]); };
  const t0=Date.now(); await one(); const first={n:st.n, n429:st.n429, fail:st.fail, ms:Date.now()-t0}; const n1=st.n, q1=st.n429, f1=st.fail; await one(); const again={n:st.n-n1, n429:st.n429-q1, fail:st.fail-f1};
  return {first, again, max:st.max}; };
let MO=null, MN=null;
if(OLD){ MO=await measure(OLD); MN=await measure(HTML);
  console.log('   옛 판: 첫 로드 요청 '+MO.first.n+' (429 '+MO.first.n429+' · 읽기 실패 '+MO.first.fail+') · ↻ 更新 '+MO.again.n+' (429 '+MO.again.n429+' · 실패 '+MO.again.fail+') · 동시 최대 '+MO.max);
  console.log('   새 판: 첫 로드 요청 '+MN.first.n+' (429 '+MN.first.n429+' · 읽기 실패 '+MN.first.fail+') · ↻ 更新 '+MN.again.n+' (429 '+MN.again.n429+' · 실패 '+MN.again.fail+') · 동시 최대 '+MN.max);
  fs.writeFileSync(path.join(require('os').tmpdir(),'v49671_measure.json'), JSON.stringify({old:MO, new:MN}));
  ok(MN.first.n429===0&&MN.again.n429===0&&MN.first.fail===0&&MN.again.fail===0,'새 판 429 = 0 · 읽기 실패 0 (동시 4 · 서버 한도 6)',MN); ok(MO.first.n429>0,'옛 판 = 429 생김 (같은 가짜 서버)',MO);
  ok(MN.first.n<MO.first.n,'첫 로드 요청 수 줄어듦',{old:MO.first.n, neu:MN.first.n}); ok(MN.again.n<MO.again.n&&MN.again.n<=10,'↻ 更新 = 목록만 (안 바뀐 파일 요청 0)',{old:MO.again.n, neu:MN.again.n}); ok(MN.max<=4,'새 판 동시 최대 4'); }
else ok(false,'옛 판 (9989c2f) 을 못 읽음');

console.log(`v49671: ${pass} PASS / ${fail} FAIL`); if(fail) process.exit(1);
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exit(1); });
