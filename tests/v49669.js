/* v0.49.6.69 시험 (지시서 D-00 R96H · 결정 #88 · #89 · #90 · #91 · #92 · #99 · #100 · #52 · #20) — 가짜 값만 (TST2699 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.69 · 푸터 ✦ · r96h 로 되돌리면 v0.49.6.68 (d5e313b) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 = 허용 4 개만 (그 줄만) · chainUpdate · guard* 글자 그대로 · 使い方 m57
   (a) 문구 — 지시서 그대로 · 한글 0 · ng69
   (b) Part 1 siLcCtx — 읽기 실패 (429 · 목록 S.lcErr · 도중 오류) = ng.e · 읽힘 = '' · 확인 창 빨강 1 줄 · 推薦 위 빨강 (lcReadSlim · 학습)
   (c) Part 3 learnLoad — 읽기 실패 = 빈 목록 기억 0 (다음에 다시 읽음) · 읽힘 = 기억 · 패널 빨강
   (d) Part 4 insRender — dropErr 동안 chainUpdate 0 (부르는 조건만 · chainUpdate 글자 그대로)
   (e) Part 5 保存の入口 — saveLogKeys · autoTodayLoad · autoUndoneLoad · lcNeedRead · lcCtx 읽기 실패 = SAVE.ng69 · 자동 저장 0 · 사람 保存する 그대로 · 읽히면 이어서 · 「まだ / 古い」 0
   (f) Part 6 — loadAll 순서 mailDoneLoad → aclAutoDraftRun · 기록 못 읽음 · 읽는 중 = 자동 下書き 0 · 동시 호출 = 같은 읽기 기다림
   (g) Part 7 — 置き場 못 읽음 = 「フォルダを読めない」 (?) · 1 분 뒤 1 번 (반복 0) · 정말 없음 = 未作成 · 保存の入口 = 再確認 (フォルダなし 아님)
   (h) Part 8 — _fd_ai 읽기 실패 (429 · 깨짐) = AI 0 (옛 판 = AI 부름 · 호출 수 표) · 404 = AI · 저장 실패 = 1 줄 · 409 = 줄 0
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96e1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.70 (R96E1): R96E1 바뀜 되돌림 (새 시험 = v49670.js) */
const R=require('./r96h');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','d5e313b:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const mapLimit=async(arr,n,fn)=>{ for(const x of arr) await fn(x); };
const V=DOC.V49669, SHA='ab'+'0'.repeat(62);

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.69<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.69'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.69 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96h 로 되돌리면 v0.49.6.68 (d5e313b) 와 바이트 같음');
const hashes=h=>{ const M=fnMap(h), o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(OLD), B=hashes(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:aclAutoDraftRun','doc-app:autoTodayLoad','doc-app:autoUndoneLoad','doc-app:fdInsAi','doc-app:fdTabHtml0','doc-app:fdTbAi','doc-app:insRender','doc-app:lcCtx','doc-app:lcNeedRead','doc-app:learnLoad','doc-app:learnPanel','doc-app:loadAll','doc-app:loadFolder','doc-app:loadFoldersBatch','doc-app:loadRoots','doc-app:mailDoneLoad','doc-app:openIv','doc-app:saveDo','doc-app:saveExisting','doc-app:saveJudgeRow','doc-app:saveLogKeys','doc-app:saveMailScan','doc-app:siEditField','doc-app:siLcCtx','doc-app:siTabHtml','doc-app:siRecommend','doc-app:siTtRecommend','doc-app:siWrite0','doc-app:renderInbox','doc-app:openSettings'].filter(k=>k in A).sort(),'바뀐 함수 = 지시서 Part 1 ~ 8 의 곳 (목록)');
  eq(gone,[],'없어진 함수 0');
  eq(added.map(k=>k.split(':')[1]).sort(),['fdAi69Html','fdAiNg69','fdAiSave69','rootRetry69','saveRd69','saveStop69','siLcNg69Html'],'새 함수');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const ALLOW=['doc-app:siWrite0','doc-app:saveDo','doc-app:aclAutoDraftRun','doc-app:fdInsAi'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20&&keys.filter(k=>ALLOW.indexOf(k)<0).every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) = 허용 4 개 밖 글자 그대로 (chainUpdate · fdRun · spPut · dvWrite · siExecute …)',keys.filter(k=>ALLOW.indexOf(k)<0&&A[k]!==B[k]));
  const MA=fnMap(OLD), MB=fnMap(HTML);
  /* 허용 줄의 범위 — 바뀐 줄만 빼면 옛 함수와 같음 */
  const minus=(t, lines)=>lines.reduce((s,l)=>s.split(l).join(''), t);
  ok(minus(MB['doc-app:saveDo'],["\n  if(auto&&saveStop69()) return;   /* v0.49.6.69 (R96H · 決定 #91): 記録を読めない間 = 自動保存しない (人の「保存する」は同じ) */"])===MA['doc-app:saveDo'],'saveDo = 자동 저장 조건 1 줄만 (몸통 · 저장 경로 · 문지기 같음)');
  ok(minus(MB['doc-app:aclAutoDraftRun'],[" if(!MAILD.loaded||MAILD.err||MAILD.p) return;   /* v0.49.6.69 (R96H · 決定 #92): 下書きの記録を読めた時だけ (読めない · 読んでいる途中 = 今回は作らない · 次の読み込みで) */"])===MA['doc-app:aclAutoDraftRun'],'aclAutoDraftRun = 부르는 조건 1 개만 (下書き 몸통 같음)');
  ok(minus(MB['doc-app:siWrite0'],["ng69={e:''}, ","siLcNg69Html(ng69)+   /* v0.49.6.69 (R96H · 決定 #88): L/C を読めなかった = 赤 1 行 (書き込みは止めない) */"]).replace('siLcCtx(id, ng69)','siLcCtx(id)')===MA['doc-app:siWrite0'],'siWrite0 = 확인 창 빨강 1 줄만 (쓰기 동작 · 저장 경로 · 문지기 같음)');
  { const a=MA['doc-app:fdInsAi'], b=MB['doc-app:fdInsAi'];
    const b2=b.replace("catch(e){ throw fdAiNg69(iv, e); }   /* v0.49.6.69 (R96H · 決定 #100): 読めない (404 でない) = AI を呼ばない */\n    delete S.fdAi69[DOC.up(iv)];","catch(e){ cache=null; }")
      .replace(" fdAiSave69(iv, DOC.V49669.W_INS, null); }catch(e){ /* 他の人が先に保存 (409) */ fdAiSave69(iv, DOC.V49669.W_INS, e); }   /* v0.49.6.69 (R96H · 決定 #100) */"," }catch(e){ /* 他の人が先に保存 (409) */ }");
    ok(b2===a,'fdInsAi = 저장본 읽기 실패 · 저장 실패 2 곳만 (AI 판독 · 저장 경로 같음)'); }
  { const t=MB['doc-app:insRender']; ok(t.indexOf("if(blChkAutoOn()&&!X.chained&&!X.reqErr&&!X.dropErr){")>=0&&t.split('chainUpdate(').length===2,'insRender = chainUpdate 부르는 조건에 dropErr (R92 reqErr 꼴)'); }
  ok(MA['doc-app:chainUpdate']===MB['doc-app:chainUpdate'],'chainUpdate 몸통 글자 그대로'); }
{ const M=require('./r96e1').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), t=JSON.stringify(M);
  ok(M.version==='m57'&&M.tool==='v0.49.6.69','使い方 m57 · tool v0.49.6.69',{v:M.version,t:M.tool});
  ok([V.LC_NG, V.LEARN_NG, V.FD_AI_NG, V.SAVE_NG, 'フォルダを読めない'].every(x=>t.indexOf(x)>=0),'使い方 = 새 빨강 줄 문구 (2 · 4 · 8-4 · 9 장)'); ok(!HG.test(t),'使い方 한글 0'); }

console.log('(a) 문구');
eq([V.LC_NG,V.LEARN_NG,V.SAVE_NG,V.FD_AI_NG],['L/C を読めなかったので L/C と比べていません','過去の修正を読めませんでした','保存の記録を読めませんでした — 自動保存は止めています','AI の読み取り結果を読めませんでした — 1 分後にもう一度'],'지시서 문구 그대로 (4)');
ok(!HG.test(JSON.stringify(V)+V.DUP_RE.source),'문구 한글 0'); eq(V.RETRY_MS,60000,'1 분');
eq(DOC.ng69('LC_NG','SP 429'),V.LC_NG+'（SP 429）','ng69 = 문구 + 이유'); eq(DOC.ng69('LC_NG',''),V.LC_NG,'이유 없음 = 문구만');

console.log('(b) Part 1 — L/C 못 읽음 (확인 창 · AI 推薦)');
{ const mk=(o)=>{ const S={lcErr:o.lcErr||null}; return appFns(HTML,['siLcCtx','siLcNg69Html'],{S, DOC, esc, isLcCt:()=>true, loadAclEngine:async()=>null, lcFilesReady80:async()=>{ if(o.listThrow) throw new Error('x'); },
    readLcJson:async()=>{ if(o.read instanceof Error) throw o.read; return o.read; }, lcOfCt:()=>({files:o.files||[]}), lcTextOf:async()=>'LC TEXT', lcTextNg38:()=>!!o.noText}); };
  let ng={e:''}, F=mk({read:new Error('SP 429')}); ok(await F.siLcCtx('c',ng)===null&&ng.e==='SP 429','readLcJson 429 = null + 이유');
  ok(F.siLcNg69Html(ng).indexOf(esc(V.LC_NG))>=0&&/id="dtSiLc69"/.test(F.siLcNg69Html(ng)),'확인 창 빨강 1 줄 (dtSiLc69)');
  ng={e:''}; F=mk({read:null, lcErr:new Error('Graph 503'), files:[]}); await F.siLcCtx('c',ng); ok(ng.e==='Graph 503','L/C 보관소 목록 못 읽음 (S.lcErr · 파일 0) = 이유 (전에는 조용히 null)');
  ng={e:''}; F=mk({read:null, files:[]}); await F.siLcCtx('c',ng); ok(ng.e==='','정말 L/C 없음 (목록 읽힘) = 빨강 0');
  ng={e:''}; F=mk({read:{lc:{lc_no:'X'}}}); const x=await F.siLcCtx('c',ng); ok(x&&x.lcText==='LC TEXT'&&ng.e===''&&F.siLcNg69Html(ng)==='','읽힘 = 지금과 같음 (빨강 0)');
  ng={e:''}; F=mk({read:{lc:{lc_no:'X'}}, noText:true}); await F.siLcCtx('c',ng); ok(ng.e==='L/C 原文','원문 못 읽음 = 이유 「L/C 原文」 (R93 그대로)');
  F=mk({read:new Error('SP 429')}); ok(await F.siLcCtx('c')===null,'ng 없이 = 지금과 같음 (null)');
  const B=fnMap(HTML), w0=B['doc-app:siWrite0'], ef=B['doc-app:siEditField'];
  ok(w0.indexOf("lcx=await siLcCtx(id, ng69)")>=0&&w0.indexOf("scModalHtml(id)+siLcNg69Html(ng69)+")>=0&&w0.indexOf("siExecute(id, ops, cur, fin, meta)")>=0,'siWrite0 확인 창 = 빨강 줄 · 「書き込む」 그대로');
  ok(ef.indexOf("lcx=await siLcCtx(id, ng69)")>=0&&ef.indexOf("siLcNg69Html(ng69)+")>=0&&/disabled=!\$\('dtSiFixOk'\)\.checked\|\|!!ov/.test(ef),'✏ 直す 확인 창 = 빨강 줄 · 버튼 조건 그대로 (L/C 못 읽음으로 막지 않음)');
  const rc=B['doc-app:siRecommend']; ok(rc.indexOf("lcReadSlim(no).catch(e=>{ lcRd69=")>=0&&rc.indexOf("if(lcRd69) out.lcReadNg69=lcRd69; if(lrn69) out.learnNg69=lrn69;")>=0,'AI 推薦 = lcReadSlim 실패 · 학습 실패 표시 (AI 입력 바뀜 0)');
  ok(rc.indexOf("input.r2Extra.learn=DOC.learnExamples(LR, lctx)")>=0,'AI 에 넘기는 학습 = 같은 줄 (읽은 만큼)');
  const rh=B['doc-app:siRecHtml']||Object.keys(B).map(k=>B[k]).find(t=>t.indexOf('lcNg38h+ng69h+fixHead')>=0)||''; ok(rh.indexOf("lcNg38h+ng69h+fixHead")>=0&&rh.indexOf("id=\"dtSiLcRd69\"")>=0&&rh.indexOf("id=\"dtSiLrn69\"")>=0,'推薦 위 빨강 (L/C 읽기 · 학습) 자리'); }

console.log('(c) Part 3 — S/I 학습 (learnLoad)');
{ const mk=plan=>{ const calls=[], LEARN={recs:null, off:null, at:0}; const take=p=>{ calls.push(p); const q=plan[p]; const v=Array.isArray(q)&&q.length>1?q.shift():Array.isArray(q)?q[0]:q; if(v instanceof Error) throw v; return v===undefined?null:v; };
    const F=new Function('DOC','spChildren','spText','mapLimit','LEARN', fnMap(HTML)['doc-app:learnLoad']+';return learnLoad;')(DOC, async p=>take('LS:'+p), async p=>take(p), mapLimit, LEARN); return {F, LEARN, calls}; };
  const ROOT=DOC.OUT_ROOT+DOC.V38.LEARN_DIR.replace(/\/$/,''), REC={schema:'si_learn/1', contract:'TST2699', at:'2026-12-01'};
  let E=mk({['LS:'+ROOT]:[new Error('SP 429'), [{folder:{}, name:'202612'}]], ['LS:'+ROOT+'/202612']:[[{file:{}, name:'a.json'}]], [ROOT+'/202612/a.json']:JSON.stringify(REC)});
  let r=await E.F(); ok(r.length===0&&E.LEARN.err&&E.LEARN.err.e==='SP 429'&&E.LEARN.at===0,'목록 429 = 빈 목록 + err · 기억 0');
  r=await E.F(); ok(r.length===1&&E.LEARN.err===null&&E.LEARN.at>0,'다음 推薦 = 다시 읽음 → 읽힘 = 기억 · err 0');
  const n=E.calls.length; await E.F(); ok(E.calls.length===n,'읽힌 뒤 = 10 분 기억 (지금과 같음)');
  E=mk({['LS:'+ROOT]:[[{folder:{}, name:'202612'}]], ['LS:'+ROOT+'/202612']:[[{file:{}, name:'a.json'},{file:{}, name:'b.json'}]], [ROOT+'/202612/a.json']:JSON.stringify(REC), [ROOT+'/202612/b.json']:'{broken'});
  r=await E.F(); ok(r.length===1&&E.LEARN.err&&E.LEARN.err.n===1&&E.LEARN.err.e==='形が違う','일부 깨짐 = 읽은 만큼 + err (기억 0)');
  E=mk({['LS:'+ROOT]:[undefined]}); r=await E.F(); ok(r.length===0&&!E.LEARN.err&&E.LEARN.at>0,'404 (폴더 없음) = 없음 (빨강 0 · 지금과 같음)');
  const lp=fnMap(HTML)['doc-app:learnPanel']; ok(lp.indexOf("id=\"dtLearn69\"")>=0&&lp.indexOf("LEARN.err?'':esc(V.L_NONE)")>=0,'⚙ 学習した規則 = 빨강 1 줄 · 「まだありません」 0');
  const tt=fnMap(HTML)['doc-app:siTtRecommend']; ok(tt.indexOf("lrn69=!tent&&LEARN.err?LEARN.err.e:''")>=0&&tt.indexOf("if(lrn69) res.learnNg69=lrn69;")>=0,'T/T 推薦 도 같은 빨강 (같은 원인)'); }

console.log('(d) Part 4 — 「外す」 못 읽음 = 鎖 0');
{ const t=fnMap(HTML)['doc-app:insRender'], i=t.indexOf('&&!X.dropErr'), j=t.indexOf('chainUpdate(iv'); ok(i>0&&j>i,'조건 (dropErr) 이 chainUpdate 앞'); }

console.log('(e) Part 5 — 保存の入口 기록');
{ const mkS=()=>({ng69:{}, logLocal:new Set(), logKeys:null, undone:null, undoneOk:false, undoneP:null, rows:[], autoToday:null});
  const base=(SAVE, sp)=>({SAVE, DOC, mapLimit, spChildren:async p=>sp('LS:'+p), spText:async p=>sp(p)});
  const plan=P=>{ const calls=[]; return {calls, fn:p=>{ calls.push(p); const q=P[p]; const v=Array.isArray(q)&&q.length>1?q.shift():Array.isArray(q)?q[0]:q; if(v instanceof Error) throw v; return v===undefined?null:v; }}; };
  const LD=DOC.OUT_ROOT+DOC.SAVE_RULES.LOG_DIR.replace(/\/$/,'');
  let SAVE=mkS(), p=plan({['LS:'+LD]:[new Error('SP 429'), [{folder:{}, name:'20261218'}]], ['LS:'+LD+'/20261218']:[[{file:{}, name:'x.json'}]], [LD+'/20261218/x.json']:JSON.stringify({mailId:'m1', att:'a.pdf', result:'保存'})});
  let F=appFns(HTML,['saveLogKeys','saveRd69','saveStop69'],base(SAVE,p.fn));
  let k=await F.saveLogKeys('20261201'); ok(SAVE.ng69.log&&SAVE.logKeys===null&&F.saveStop69(),'save_log 못 읽음 = ng (log) · 기억 0 · 자동 멈춤');
  k=await F.saveLogKeys('20261201'); ok(k.has('m1|a.pdf')&&!SAVE.ng69.log&&!F.saveStop69()&&SAVE.logKeys===k,'다시 읽힘 = 이어서 (ng 지움 · 기억)');
  /* autoUndoneLoad — 1 건 못 읽음 = 자동 0 */
  const AD=DOC.OUT_ROOT+DOC.V34.AUTO_DIR.replace(/\/$/,''), d0=new Date(), pp=n=>String(n).padStart(2,'0'), day=d0.getFullYear()+pp(d0.getMonth()+1)+pp(d0.getDate());
  SAVE=mkS(); p=plan({['LS:'+AD]:[[{folder:{}, name:day}]], ['LS:'+AD+'/'+day]:[[{file:{}, name:'u.json'}]], [AD+'/'+day+'/u.json']:[new Error('SP 503'), JSON.stringify({undo:true, hash:'h1'})]});
  F=appFns(HTML,['autoUndoneLoad','saveRd69','saveStop69'],base(SAVE,p.fn)); await F.autoUndoneLoad();
  ok(SAVE.undoneOk===false&&SAVE.undoneP===null&&SAVE.ng69.undo&&SAVE.ng69.undo.e==='SP 503','取り消し 1 건 못 읽음 = 자동 0 · 다시 읽게 (전에는 undoneOk = true)');
  await F.autoUndoneLoad(); ok(SAVE.undoneOk===true&&!SAVE.ng69.undo&&SAVE.undone.some(u=>u.hash==='h1'),'다시 읽힘 = 자동 이어서');
  /* autoTodayLoad */
  SAVE=mkS(); p=plan({['LS:'+AD+'/'+day]:[new Error('SP 429'), []]}); F=appFns(HTML,['autoTodayLoad','saveRd69'],base(SAVE,p.fn));
  await F.autoTodayLoad(); ok(SAVE.ng69.today&&Array.isArray(SAVE.autoToday),'今日の自動保存 못 읽음 = ng (today)'); await F.autoTodayLoad(); ok(!SAVE.ng69.today,'다시 읽힘 = 지움');
  ok(fnMap(HTML)['doc-app:saveMailScan'].indexOf("if(SAVE.autoToday===null||SAVE.ng69.today)")>=0,'「メールを確認」 = 못 읽은 今日 다시 읽음');
  /* lcNeedRead — 못 읽음 ≠ 「まだ / 古い」 */
  const RI=DOC.V36.READ_DIR+'/_index.json';
  SAVE=mkS(); p=plan({[RI]:[new Error('SP 429'), JSON.stringify({items:[{contract:'TST2699', created_at:'2026-12-10', version:2}]})]}); F=appFns(HTML,['lcNeedRead','saveRd69'],base(SAVE,p.fn));
  let row={ct:'TST2699', msg:'m'}; await F.lcNeedRead(row,[{lastModifiedDateTime:'2026-12-01'}]); ok(row.msg==='m'&&row.lcNoRead===undefined&&SAVE.ng69.idx,'_index 못 읽음 = 「まだ / 古い」 0 · ng (idx)');
  row={ct:'TST2699', msg:'m'}; await F.lcNeedRead(row,[{lastModifiedDateTime:'2026-12-01'}]); ok(row.lcNoRead===false&&row.readVer===2&&!SAVE.ng69.idx,'읽힘 = 지금과 같음 · ng 지움');
  SAVE=mkS(); p=plan({[RI]:[undefined]}); F=appFns(HTML,['lcNeedRead','saveRd69'],base(SAVE,p.fn)); row={ct:'TST2699', msg:'m'}; await F.lcNeedRead(row,[]); ok(row.lcNoRead===true&&row.msg.indexOf(DOC.V36.NOREAD)>0&&!SAVE.ng69.idx,'정말 없음 (404) = 「まだ / 古い」 (지금과 같음)');
  /* lcCtx — _index 못 읽음 = 기억 0 */
  SAVE=mkS(); p=plan({['LS:'+DOC.V36.LC_DIR]:[[]], [RI]:[new Error('SP 429'), JSON.stringify({items:[]})]});
  F=appFns(HTML,['lcCtx','saveRd69'],Object.assign(base(SAVE,p.fn),{S:{ct:{}, buyers:{}, saleDet:{}, sis:{}}, isLcCt:()=>false, loadSaleDet:async()=>{}, FV:()=>''}));
  await F.lcCtx(); ok(SAVE.ng69.ctx&&!SAVE.lcCtx,'lcCtx _index 못 읽음 = ng (ctx) · 5 분 기억 0'); await F.lcCtx(); ok(!SAVE.ng69.ctx&&SAVE.lcCtx,'다시 읽힘 = 지움 · 기억');
  /* saveDo — 자동 0 · 사람 그대로 */
  const mkDo=ng=>{ const puts=[], SAVE2=Object.assign(mkS(),{ng69:ng?{log:{e:'SP 429'}}:{}, rows:[], extra:{}}); const F2=appFns(HTML,['saveDo','saveStop69'],{SAVE:SAVE2, DOC, saveTest:()=>false, renderInbox:()=>{}, saveKd:()=>'ACL', lcSaveDo:async()=>{}, Blob:function(){}, spPut:async p=>{ puts.push(p); return {}; }, saveLog:async()=>{}, autoRecord:async()=>{}, saveAfter:async()=>{}, saveJudgeRow:async()=>{}}); return {F2, puts}; };
  const rw=()=>({res:'新規', iv:'TST2699', target:'TST2699_ACL.pdf', folder:'F', bytes:new Uint8Array(1)});
  let D=mkDo(true), r1=rw(); await D.F2.saveDo(r1,{auto:true}); ok(D.puts.length===0&&r1.res==='新規','기록 못 읽음 + 자동 = 저장 0 (행 그대로)');
  D=mkDo(true); r1=rw(); await D.F2.saveDo(r1); ok(D.puts.length===1&&r1.res==='保存済','기록 못 읽음 + 사람 「保存する」 = 저장 (지금과 같음)');
  D=mkDo(false); r1=rw(); await D.F2.saveDo(r1,{auto:true}); ok(D.puts.length===1&&r1.res==='保存済','읽힘 + 자동 = 저장 (지금과 같음)');
  ok(fnMap(HTML)['doc-app:saveJudgeRow'].indexOf("SAVE.undoneOk&&!saveStop69()&&DOC.autoOk(row)) await saveDo(row,{auto:true})")>=0,'자동 저장 부르는 조건 = !saveStop69()');
  const ri=fnMap(HTML)['doc-app:renderInbox']; ok(ri.indexOf("+head+(saveStop69()?'<div class=\"av-concl av-ng\" id=\"dtSv69\">'+esc(DOC.ng69('SAVE_NG'")>=0,'保存の入口 카드 빨강 1 줄 (접혀도 보임)'); }

console.log('(f) Part 6 — 下書き 기록 먼저');
{ const la=fnMap(HTML)['doc-app:loadAll'], i=la.indexOf('await mailDoneLoad().catch(()=>{});   /* v0.49.6.69'), j=la.indexOf('await aclAutoDraftRun()'); ok(i>0&&j>i,'loadAll = mailDoneLoad → aclAutoDraftRun');
  const lo=fnMap(OLD||HTML)['doc-app:loadAll']||''; ok(!OLD||lo.indexOf('await aclAutoDraftRun()')<lo.indexOf('await mailDoneLoad()'),'옛 판 = aclAutoDraftRun 먼저 (기록 읽기 전 · 고친 까닭)');
  const mk=(MAILD)=>{ let built=0; const S={bk:[{x:1}], aclAutoBusy:false, me:{code:'T'}, docStaff:{}}; const F=appFns(HTML,['aclAutoDraftRun'],{S, DOC, MAILD, aclAutoOn:()=>true, mailMe:()=>({}), ivRow:()=>{ built++; return {cells:{acl:{fresh:true, s:'todo'}}, iv:'TST2699'}; }, mailDraftBuild:async()=>{ built+=100; }, mail30Auto:async()=>false, toast:()=>{}, render:()=>{}}); return {F, S, n:()=>built}; };
  let E=mk({done:{}, loaded:false}); await E.F.aclAutoDraftRun(); ok(E.n()===0&&!E.S.aclAutoBusy,'기록 안 읽힘 = 자동 下書き 0');
  E=mk({done:{}, loaded:false, err:{e:'SP 429', at:Date.now()}}); await E.F.aclAutoDraftRun(); ok(E.n()===0,'기록 못 읽음 = 0');
  E=mk({done:{}, loaded:true, p:Promise.resolve()}); await E.F.aclAutoDraftRun(); ok(E.n()===0,'기록 읽는 중 = 0');
  E=mk({done:{}, loaded:true, err:null}); await E.F.aclAutoDraftRun(); ok(E.n()===1,'기록 읽힘 = 지금과 같음 (행 판단으로 감)');
  /* mailDoneLoad 동시 호출 = 같은 읽기 기다림 */
  const MAILD={done:{}, loaded:false}; let rel; const gate=new Promise(r=>{ rel=r; });
  const F=appFns(HTML,['mailDoneLoad'],{MAILD, DOC, spChildren:async()=>{ await gate; return [{file:{}, name:'TST2699_hon_20261218-010000.json'}]; }});
  const a=F.mailDoneLoad(), b=F.mailDoneLoad(); let bDone=false; b.then(()=>{ bDone=true; }); await new Promise(r=>setTimeout(r,5)); ok(!bDone,'두 번째 호출 = 읽기 끝까지 기다림');
  rel(); await a; await b; ok(MAILD.done['TST2699|acl']&&!MAILD.p&&MAILD.loaded,'끝나면 기록 · p 지움');
  const ta=fnMap(HTML)['doc-app:openSettings']||Object.values(fnMap(HTML)).find(t=>t.indexOf("$('dtAclAuto').onchange")>=0)||''; ok(ta.indexOf("mailDoneLoad().catch(()=>{}).then(()=>aclAutoDraftRun())")>=0,'⚙ 자동 下書き 켬 = 기록 읽고 나서'); }

console.log('(g) Part 7 — 置き場 못 읽음 ≠ 未作成');
{ const W0=DOC.SRC.wip, Y=2026, O1=DOC.SRC.old+'/'+Y, O2=DOC.SRC.old+'/'+(Y-1);
  const mk=(plan)=>{ const timers=[], S={today:'2026-12-18', folders:{}, loadSeq:1}; const take=p=>{ const q=plan[p]||[]; const v=q.length>1?q.shift():q[0]; if(v instanceof Error) throw v; return v===undefined?null:v; };
    const env={S, DOC, spChildren:async p=>take('LS:'+p), setTimeout:(f,ms)=>{ timers.push({f,ms}); return timers.length; }, loadFoldersBatch:async L=>{ L.forEach(iv=>{ const loc=S.wip[iv]||S.old[iv]; S.folders[iv]=loc?{files:[]}:(S.rootErr41?rootNg69():'missing'); }); }, renderSoon:()=>{}};
    const M=fnMap(HTML); const F=new Function(...Object.keys(env), 'const rootNg69 = () => ({error:DOC.ng69(\'ROOT_NG\', S.rootErr41&&S.rootErr41.e), rd69:1});\n'+['loadRoots','rootRetry69','loadFolder'].map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {loadRoots, rootRetry69, loadFolder, rootNg69};')(...Object.values(env).map((v,i)=>Object.keys(env)[i]==='loadFoldersBatch'?(L=>v(L)):v));
    return {F, S, timers}; };
  /* loadFoldersBatch 가짜는 rootNg69 를 밖에서 못 보므로 같은 꼴로 다시 */
  const E=mk({['LS:'+W0]:[new Error('SP 429'), new Error('SP 429'), [{folder:{}, name:'TST2699'}]], ['LS:'+O1]:[[]], ['LS:'+O2]:[[]]});
  await E.F.loadRoots(); ok(E.S.rootErr41&&E.timers.length===1&&E.timers[0].ms===60000,'置き場 못 읽음 = 1 분 뒤 1 번 예약');
  await E.F.loadRoots(); ok(E.timers.length===1,'예약이 있는 동안 = 더 예약 0');
  await E.F.loadFolder('TST2699'); const f=E.S.folders.TST2699; ok(f&&f.rd69&&f.error.indexOf(V.ROOT_NG)===0,'폴더 = 「読めない」 (missing 아님)');
  const cells=DOC.judgeIv({iv:'TST2699', folder:f, etdPast:false}); const cs=Object.keys(cells).map(k=>cells[k]).filter(c=>c&&c.s);
  ok(cs.length>0&&cs.every(c=>c.s!=='wait'||!/未作成/.test(c.why))&&cs.some(c=>c.s==='unk'&&/^フォルダを読めない: /.test(c.why)),'Invoice 칸 = 「フォルダを読めない」 (?) · 「フォルダ未作成」 0',cs.slice(0,2));
  E.S.rootT69=0; const t0=E.timers.length; E.S.folders.TST2699=f; await E.F.rootRetry69(); ok(!E.S.rootErr41&&E.S.folders.TST2699&&!E.S.folders.TST2699.rd69,'1 분 뒤 다시 읽힘 = 그 Invoice 폴더 다시');
  const E2=mk({['LS:'+W0]:[new Error('SP 429')], ['LS:'+O1]:[[]], ['LS:'+O2]:[[]]}); await E2.F.loadRoots(); E2.S.rootT69=0; await E2.F.rootRetry69(); ok(E2.timers.length===1,'다시 읽기도 못 읽음 = 더 예약 0 (반복 0)');
  const E3=mk({['LS:'+W0]:[[]], ['LS:'+O1]:[[]], ['LS:'+O2]:[[]]}); await E3.F.loadRoots(); await E3.F.loadFolder('TST2698'); ok(E3.S.folders.TST2698==='missing'&&E3.timers.length===0,'置き場 읽힘 + 정말 없음 = missing (未作成 · 지금과 같음)');
  const c3=DOC.judgeIv({iv:'TST2698', folder:'missing', etdPast:false}); ok(Object.keys(c3).some(k=>c3[k]&&c3[k].why==='Invoice フォルダ未作成'),'정말 없음 = 「Invoice フォルダ未作成」 그대로');
  const lb=fnMap(HTML)['doc-app:loadFoldersBatch']; ok(lb.indexOf("if(!loc) S.folders[iv]=S.rootErr41?rootNg69():'missing'")>=0,'loadFoldersBatch 도 같은 꼴');
  const sj=fnMap(HTML)['doc-app:saveJudgeRow'], se=fnMap(HTML)['doc-app:saveExisting']; ok(se.indexOf("err:(f&&f.error)||''")>=0&&sj.indexOf("if(!ex.folder&&!saveTest()&&ex.err){ row.res='再確認'")>=0,'保存の入口 = 폴더 못 읽음 → 再確認 (フォルダなし 아님 · 저장 버튼 0)');
  const oi=Object.values(fnMap(HTML)).filter(t=>t.indexOf("S.folders[iv].rd69&&DOC.due40(S.rootErr41)")>=0).length; ok(oi===2,'Invoice 열기 · 保存の入口 = 1 분 지나면 다시 읽음 (2 곳)'); }

console.log('(h) Part 8 — _fd_ai (AI 호출 수 옛 · 새)');
{ const mkEnv=(o)=>{ const cnt={ai:0, put:[]}, S={me:{code:'T'}, fdAi69:{}, fdAiSave69:{}, fdAiT69:{}, fdAi:{}};
    const F={AI:{cachePath:s=>'X/_fd_ai/'+s+'.json', usable:(c,s)=>!!c&&c.sha256===s, pending:()=>[], schema:'fd_ai/1', model:'m', effort:'low', dpi:150, parse:x=>x, cost:()=>0.01, prompt:'p'},
      INS_AI:{cachePath:s=>'X/_fd_ai/'+s+'.ins.json', usable:(c,s)=>!!c&&c.sha256===s, schema:'fd_ins_ai/1', model:'m', effort:'low', dpi:150, thumbDpi:50, maxPages:2, maxTokens:100, parse:x=>x, cost:()=>0.01, locatePrompt:()=>'l', readPrompt:'r'},
      insPick:()=>({file:'TST2699_IP.pdf', pages:[1], by:'x'}), insMerge:()=>({blank:false})};
    const env={S, DOC, esc, F0:F, graphFetch:async()=>({ok:true, arrayBuffer:async()=>new ArrayBuffer(4)}), drv:()=>'D', sha256hex:async()=>SHA,
      spText:async p=>{ if(o.read instanceof Error) throw o.read; return o.read==null?null:o.read; }, spPut:async p=>{ cnt.put.push(p); if(o.put&&/_fd_ai/.test(p)) throw o.put; return {}; },
      lsGet:()=>'KEY', LS:{apikey:'k'}, ensurePdfJs:async()=>{}, window:{pdfjsLib:{getDocument:()=>({promise:Promise.resolve({numPages:1, destroy:async()=>{}})})}}, CMAPS:'',
      INS_PNG:{fn:async()=>'b64'}, FD_PNG:{fn:async()=>'b64'}, insAsk:async()=>{ cnt.ai++; return {j:{}, cost:0.01}; }, fdAsk:async()=>{ cnt.ai++; return {res:{}, cost:0.01}; }, mapLimit,
      setTimeout:(f,ms)=>{ cnt.t=(cnt.t||0)+1; return 1; }, renderIv:()=>{}};
    return {env, cnt, F, S}; };
  const run=async(h, names, fn, o)=>{ const E=mkEnv(o); const X=appFns(h, names, E.env); let err=null, r=null; try{ r=await X[fn](E.F,'TST2699',[{name:'TST2699_IP.pdf', id:'1'}],null,null,null); }catch(e){ err=e; } return {E, X, err, r}; };
  const runTb=async(h, names, o)=>{ const E=mkEnv(o); const X=appFns(h, names, E.env); let err=null, r=null; try{ r=await X.fdTbAi(E.F,'TST2699',{id:'1', name:'TST2699_TO BANK.pdf'}); }catch(e){ err=e; } return {E, X, err, r}; };
  const NEWN=['fdInsAi','fdAiNg69','fdAiSave69','fdAi69Html'], NEWT=['fdTbAi','fdAiNg69','fdAiSave69','fdAi69Html'];
  const rows=[];
  for(const [lab,o] of [['429',{read:new Error('SP 429')}],['503',{read:new Error('SP 503')}],['깨짐',{read:'{broken'}],['404',{read:null}]]){
    const n=await run(HTML, NEWN, 'fdInsAi', o), old=OLD?await run(OLD, ['fdInsAi'], 'fdInsAi', o):null; rows.push([lab, old?old.E.cnt.ai:'-', n.E.cnt.ai]);
    if(lab==='404'){ ok(n.E.cnt.ai===2&&n.r&&n.r.from==='run'&&!n.err,'保険 404 = AI (지금과 같음 · 2 회 읽기)'); }
    else { ok(n.E.cnt.ai===0&&n.err&&n.err.fdAi69&&n.err.message.indexOf(V.FD_AI_NG)===0,'保険 '+lab+' = AI 0 · 「'+V.FD_AI_NG+'」',n.err&&n.err.message); ok(n.E.S.fdAi69.TST2699&&n.E.cnt.t===1,'保険 '+lab+' = 빨강 상태 + 1 분 뒤 1 번'); ok(n.X.fdAi69Html('TST2699').indexOf('id="dtFdAi69"')>=0,'FD タブ 빨강 1 줄'); }
    const tn=await runTb(HTML, NEWT, o); if(lab!=='404') ok(tn.E.cnt.ai===0&&tn.err&&tn.err.fdAi69,'TO BANK '+lab+' = AI 0 (읽기 실패 = 멈춤)'); }
  if(OLD) ok(rows.filter(r=>r[0]!=='404').every(r=>r[1]===2&&r[2]===0),'옛 판 = 읽기 실패에도 AI 2 회 → 새 판 0',rows);
  console.log('  AI 호출 수 (保険 1 파일 · 옛 → 새): '+rows.map(r=>r[0]+' '+r[1]+' → '+r[2]).join(' · '));
  { const n=await run(HTML, NEWN, 'fdInsAi', {read:null, put:new Error('SP PUT 503: x')}); const h=n.X.fdAi69Html('TST2699'); ok(h.indexOf(esc(V.FD_AI_SAVE.replace('{iv}','TST2699').replace('{w}',V.W_INS).replace('{e}','SP PUT 503: x')))>=0,'저장 실패 (503) = 1 줄 (어느 IV · 무엇 · 이유)',h); }
  { const n=await run(HTML, NEWN, 'fdInsAi', {read:null, put:new Error('SP PUT 409: nameAlreadyExists')}); ok(n.X.fdAi69Html('TST2699')==='','저장 409 (다른 사람이 먼저) = 줄 0 (지금과 같음)'); }
  { const n=await run(HTML, NEWN, 'fdInsAi', {read:JSON.stringify({sha256:SHA, reads:[{},{}]})}); ok(n.E.cnt.ai===0&&n.r.from==='saved'&&!n.E.S.fdAi69.TST2699,'저장본 읽힘 = AI 0 (지금과 같음) · 빨강 0'); }
  ok((fnMap(HTML)['doc-app:fdTabHtml0']||'').indexOf("+head+fdAi69Html(r.iv)+body+")>=0,'FD タブ 맨 위 자리'); }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')');
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack); process.exitCode=1; });
