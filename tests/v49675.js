/* v0.49.6.75 시험 (지시서 D-00 R96H1 · 미츠나리 M-97 ~ M-101 · M-122 · 결정 #52 · #20 · #47) — 가짜 값만 (TST2699 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.75 · 푸터 ✦ · r96h1 로 되돌리면 v0.49.6.74 (fbf75cb) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 = 허용 3 개 (mailDraftLog · fdRun · fdInsAi) 밖 글자 그대로 · 허용 3 개 = 그 줄만 · errLog 글자 그대로 · 使い方 m60
   (a) doc-core 문구 · draftAuto75 (옛 기록 = 不明) · aiSave75 (ok · 409 · ng {status})
   (b) Part 1 — L/C 원문 (lcTextOf) 읽기 실패 (429 · 503) = 빨강 1 줄 (판정 값 그대로) · 404 · 읽힘 = 줄 0 · 같은 꼴 7 곳 + siBl96Run (siLcCtx(id, ng) → S/I 위 R93 빨강 줄)
   (c) Part 2 — mailDraftLog 기록 auto (자동 = true · 사람 = false) · 저장 경로 · 문지기 그대로
   (d) Part 3 — fdRun = AI 기록 읽기 실패 (429 · 503 · 깨짐) 동안 doc_tool/fd/ 쓰기 0 + 1 줄 · 404 · 정상 = 기록 (옛 판 ↔ 새 판 표) · ai_cost save (ok · 409 · ng 503)
   (e) Part 5 — 빨강 1 줄의 읽기 실패 = err_log (kind read_ng) 1 건 · 같은 실패 1 분 안 = 1 건 · 부르는 곳 grep
   (f) Part 4 — run_all = 항목 그대로 · 시험마다 600 초 · 동시 실행 · 자기 임시 폴더 · 마지막 줄 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.76 (R96J1): R96J1 바뀜 되돌림 (새 판은 v49676) */
const R=require('./r96h1');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','fbf75cb:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const mapLimit=async(arr,n,fn)=>{ for(const x of arr) await fn(x); };
const V=DOC.V49675, V69=DOC.V49669, SHA='cd'+'0'.repeat(62);
const MA=OLD?fnMap(OLD):{}, MB=fnMap(HTML);
const minus=(t, parts)=>parts.reduce((s,[a,b])=>s.split(a).join(b===undefined?'':b), t);

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.75<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.75'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.75 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96h1 로 되돌리면 v0.49.6.74 (fbf75cb) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.split('\n').filter(l=>!/^\s*\/\*|\/\*.*\*\/\s*$/.test(l)).join('\n').replace(/\/\*[\s\S]*?\*\//g,''))),'바뀐 줄 (주석 뺌) 한글 0');
const hashes=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(MA), B=hashes(MB), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort();
  eq(changed,['aclCompareOne','aclOlderLoad','aclTabHtml','blCheckIv0','blChkPanel','blCompareOne','blLatestLoad','blPrevLoad','blView75','chainActiveLoad','dropLoadView39','evOpen','fdInsAi','fdLatestLoad','fdRun','fdTabHtml0','fdTbAi','fdcHtml','fdcRun','gcRun','insHoldLoad','insRender','insTabAfter','lcTextOf','loadAclLocal','loadPo','loadRoots','lrnLoad','mail30Auto','mailDoneLoad','mailDraftLog','reqLoad','scanAiFor','siBl96Run','siDeadlineApply','siTrialNg38'],'바뀐 함수 = 빨강 1 줄 (만드는 곳 7 · 보이는 곳 6) · siBl96Run · 읽기 실패 기록 (부르는 곳) · 허용 3 · fdTbAi (ai_cost) · mail30Auto (auto)');
  eq(gone,[],'없어진 함수 0');
  eq(added,['lcNg75','lcNg75Html','readNg75'],'새 함수 = lcNg75 · lcNg75Html · readNg75');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
  const ALLOW=['doc-app:mailDraftLog','doc-app:fdRun','doc-app:fdInsAi'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=25&&keys.filter(k=>ALLOW.indexOf(k)<0).every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) = 허용 3 개 밖 글자 그대로 ('+keys.length+' · errLog · spPut · aclAutoDraftRun · chainUpdate …)',keys.filter(k=>ALLOW.indexOf(k)<0&&A[k]!==B[k]));
  ok(minus(MB['doc-app:mailDraftLog'],[[' auto:d.auto===true,']])===MA['doc-app:mailDraftLog'],'mailDraftLog = 기록에 auto 한 칸만 (저장 경로 · 파일 이름 · 문지기 같음)');
  { const b=minus(MB['doc-app:fdInsAi'],[["let sv75='ok'; ",""],[" sv75=DOC.aiSave75(e);",""],[", save:sv75}","}"],["   /* v0.49.6.75 (R96H1 · M-100) */",""]]);
    ok(b===MA['doc-app:fdInsAi'],'fdInsAi = ai_cost 의 save 한 칸만 (AI 판독 · 저장본 경로 같음)'); }
  { const b=minus(MB['doc-app:fdRun'],[[", aiNg75=false;   /* v0.49.6.75 (R96H1 · M-99): AI の記録 (_fd_ai) を読めなかった = この実行の結果は doc_tool/fd/ に書かない */",";"],["catch(e){ if(e&&e.fdAi69) aiNg75=true; ","catch(e){ "],["}catch(e){ if(e&&e.fdAi69) aiNg75=true; ","}catch(e){ "],
      ["\n    { const m75=lcNg75(lc); if(m75) S.fdRes[iv].lcNg75=m75; }   /* v0.49.6.75 (R96H1 · M-97) */",""],["    if(aiNg75) S.fdRes[iv].saved='ai_ng';   /* v0.49.6.75 (R96H1 · M-99): 画面の結果は見せる · 記録 0 · 1 分後に もう一度 (fdAiNg69) */\n    else try{","    try{"]]);
    ok(b===MA['doc-app:fdRun'],'fdRun = AI 기록 읽기 실패 표시 · 기록 0 조건 · L/C 빨강 1 줄만 (기록 몸통 · 경로 · 문지기 같음)'); }
  ok(minus(MB['doc-app:mail30Auto'],[[", auto:true}), R.m);","}), R.m);"]])===MA['doc-app:mail30Auto'],'mail30Auto (자동 下書き 하나) = auto:true 만');
  ok(MA['doc-app:errLog']===MB['doc-app:errLog']&&MA['doc-app:errMsg71']===MB['doc-app:errMsg71'],'errLog · errMsg71 글자 그대로 (부르는 곳만 더함)');
  ok(MA['doc-app:aclAutoDraftRun']===MB['doc-app:aclAutoDraftRun'],'aclAutoDraftRun 글자 그대로'); }
else ok(false,'fbf75cb 를 읽지 못함');
{ const MJ=require('./r96j1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(MJ);   /* v0.49.6.76 (R96J1): m61 → m60 */
  ok(MJ.version==='m60'&&MJ.tool==='v0.49.6.75','使い方 m60 · tool v0.49.6.75',{v:MJ.version,t:MJ.tool});
  ok(t.indexOf(V69.LC_NG)>=0&&t.indexOf(V.FD_NOSAVE)>=0&&!HG.test(t),'使い方 = 새 빨강 줄 문구 2 (3 장 · 8-4) · 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','fbf75cb:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(JSON.stringify(R.manual(MJ)),JSON.stringify(M0),'r96h1.manual (m60 → m59) = fbf75cb 의 manual.json'); } }

console.log('(a) doc-core');
eq([V.FD_NOSAVE, V.AUTO_NA, V.READ_NG, V69.LC_NG],['AI の記録を読めなかったので結果は保存していません — 1 分後にもう一度','不明','read_ng','L/C を読めなかったので L/C と比べていません'],'지시서 문구 그대로 (L/C = R96H V49669.LC_NG 다시 씀)');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq([DOC.draftAuto75({auto:true}), DOC.draftAuto75({auto:false}), DOC.draftAuto75({kind:'メールの下書き'}), DOC.draftAuto75(null)],[true,false,'不明','不明'],'draftAuto75 — 옛 기록 (칸 없음) = 不明 (소급 0)');
eq([DOC.aiSave75(null), DOC.aiSave75(new Error('SP PUT 409: nameAlreadyExists')), DOC.aiSave75(new Error('SP PUT 503: x')), DOC.aiSave75(new Error('SP PUT 429: x')), DOC.aiSave75(new TypeError('Failed to fetch'))],['ok','409','ng 503','ng 429','ng ?'],'aiSave75 — ok · 409 · ng {status}');

console.log('(b) Part 1 — L/C 원문 읽기 실패 = 빨강 1 줄');
const errEnv=()=>{ const puts=[]; return {puts, env:{ERRL:{seen:{}, n:0, W:60e3}, LEENAI:{user:{email:'staff@example.test'}}, CFG:{version:'0.49.6.75'}, navigator:{onLine:true}, spPut:async(p,t)=>{ puts.push({p, j:JSON.parse(t)}); return {}; }}}; };
{ const mk=(rd)=>{ const E=errEnv(), S={lcText:{}, lcTextErr75:{}}; let n=0; const env=Object.assign({S, DOC, esc, spText:async p=>{ n++; if(rd instanceof Error) throw rd; return rd; }}, E.env);
    const X=appFns(HTML,['lcTextOf','lcTextNg38','lcNg75','lcNg75Html','readNg75','errLog','errMsg71'],env); return {X, S, E, n:()=>n}; };
  const LC={lc_no:'TST0001', source:{lc_text:'古紙/LC/_READ/_text/TST2699.txt'}};
  for(const [lab,rd] of [['429',new Error('SP GET 429')],['503',new Error('SP GET 503')]]){ const T=mk(rd); const t=await T.X.lcTextOf(LC);
    ok(t===''&&T.X.lcNg75(LC)===DOC.ng69('LC_NG','SP GET '+lab),'lc_text '+lab+' = 빈 글 (옛 판과 같은 값) + 「'+V69.LC_NG+'（理由）」');
    ok(T.X.lcNg75Html(T.X.lcNg75(LC),'dtX').indexOf('class="av-concl av-ng lc75" id="dtX"')>=0,'빨강 1 줄 (av-ng)');
    ok(T.E.puts.length===1&&T.E.puts[0].j.kind==='read_ng'&&T.E.puts[0].j.step==='lcTextOf'&&T.E.puts[0].j.contract==='TST2699'&&T.E.puts[0].j.http===+lab&&/err_log\//.test(T.E.puts[0].p),'err_log 1 건 (kind read_ng · step · 계약 · http)',T.E.puts.map(x=>x.j));
    await T.X.lcTextOf(LC); ok(T.n()===2&&T.E.puts.length===1,'같은 실패 1 분 안 = 다시 읽음 (기억 0) · err_log 1 건 그대로'); }
  { const T=mk(null); ok(await T.X.lcTextOf(LC)===''&&T.X.lcNg75(LC)===''&&T.E.puts.length===0,'404 (정말 없음) = 빨강 0 · err_log 0'); }
  { const T=mk('46A: …'); ok(await T.X.lcTextOf(LC)==='46A: …'&&T.X.lcNg75(LC)===''&&T.E.puts.length===0,'읽힘 = 빨강 0'); ok(T.X.lcNg75(null)===''&&T.X.lcNg75({})==='','L/C 없음 · lc_text 없음 = 빨강 0 (그대로)'); } }
{ /* 같은 꼴 7 곳 + 보이는 곳 */
  const prod=[['aclCompareOne','r.lcNg75=m75'],['blCompareOne','x75.lcNg75=lcNg75(lc)'],['insTabAfter',"S.ins[iv].lcNg75=cp.lc?lcNg75(cp.lc):''"],['blCheckIv0','rec.lcNg75=m75'],['fdRun','S.fdRes[iv].lcNg75=m75'],['fdcRun','X.lcNg75=lcNg']];
  prod.forEach(([f,s])=>ok((MB['doc-app:'+f]||'').indexOf(s)>=0&&(MB['doc-app:'+f]||'').indexOf('lcTextOf(')>=0,'만드는 곳: '+f));
  const show=[['aclTabHtml','dtAclLc75'],['blView75','dtBlLc75'],['insRender','dtInsLc75'],['blChkPanel','dtBlChkLc75'],['fdTabHtml0','dtFdLc75'],['fdcHtml','dtFdcLc75']];
  show.forEach(([f,id])=>ok((MB['doc-app:'+f]||'').indexOf("lcNg75Html(")>=0&&(MB['doc-app:'+f]||'').indexOf(id)>=0,'보이는 곳: '+f+' #'+id));
  const calls=Object.keys(MB).filter(k=>/^doc-app:/.test(k)&&MB[k].indexOf('lcTextOf(')>=0&&k!=='doc-app:lcTextOf').map(k=>k.split(':')[1]).sort();
  eq(calls,['aclCompareOne','blCheckIv0','blCompareOne','fdRun','fdcRun','insTabAfter','presLoad','reqLoad','siDeadlineApply0','siLcCtx','siTrialAppend'],'lcTextOf( 부르는 곳 전수 (지금) — 빨강 6 함수 · R93/R96H 이미 빨강 (siLcCtx · siDeadlineApply0 · siTrialAppend) · reqLoad (요건 · R92 빨강) · presLoad (呈示期限 · 「原文を読めない」 노랑)');
  if(OLD){ const c0=Object.keys(MA).filter(k=>/^doc-app:/.test(k)&&MA[k].indexOf('lcTextOf(')>=0&&k!=='doc-app:lcTextOf').map(k=>k.split(':')[1]).sort(); eq(c0,calls,'lcTextOf( 부르는 곳 = 옛 판과 같은 함수 (새로 부르는 곳 0)'); }
  /* blView75 실제 */
  const BV=appFns(HTML,['blView75','lcNg75Html'],{DOC, esc}); const h=BV.blView75({verdict:'相違', lcNg75:DOC.ng69('LC_NG','SP GET 429')}, '<div class="av-concl av-ng">x</div>');
  ok(h.indexOf('id="dtBlLc75"')>=0&&h.indexOf(esc(V69.LC_NG))>=0,'B/L 照合 결론 아래 빨강 1 줄'); ok(BV.blView75({verdict:'相違'}, '<div>x</div>').indexOf('dtBlLc75')<0,'읽힘 = 줄 0'); }
{ /* siBl96Run — siLcCtx(id, ng) */
  const mk=(h,fail)=>{ const seen=[]; const env={DOC:Object.assign({},DOC,{siBl96Apply:(res,o)=>({raw:o.raw})}), siLcCtx:async(id,ng)=>{ seen.push(ng); if(fail&&ng) ng.e='SP GET 429'; return fail?null:{lcText:'46A: …', lc:{lc_no:'TST0001'}}; }};
    return {X:appFns(h,['siBl96Run'],env), seen}; };
  const res={rec:{}, kind:'lc', at:'2026-12-21T00:00:00Z'};
  { const T=mk(HTML,true), ng={e:''}; await T.X.siBl96Run('ID1', res, ng); ok(ng.e==='SP GET 429'&&T.seen[0]===ng,'siBl96Run L/C 못 읽음 = ng.e (S/I 위 빨강 1 줄 = R93 dtSiLc38 「L/C を読めなかったので…」)'); }
  { const T=mk(HTML,false), ng={e:''}; const r=await T.X.siBl96Run('ID1', res, ng); ok(ng.e===''&&r&&r.raw==='46A: …','읽힘 = ng 빈 · 원장 그대로'); }
  { const T=mk(HTML,true); await T.X.siBl96Run('ID1', res); ok(T.seen[0]===undefined,'ng 없이 부름 = 옛 판과 같은 호출 (siLcCtx(id))'); }
  if(OLD){ const T=mk(OLD,true), ng={e:''}; await T.X.siBl96Run('ID1', res, ng); ok(ng.e===''&&T.seen[0]===undefined,'옛 판 = 실패를 말 없이 건너뜀 (고친 원인)'); }
  /* siDeadlineApply 가 ng 를 넘김 → S.siLcNg + err_log */
  const E=errEnv(), S={siLcNg:{}, ct:{ID1:{cr49f_sale_contract_no:'TST2699'}}};
  const env=Object.assign({S, DOC:Object.assign({},DOC,{siBl96Apply:()=>null}), siDeadlineApply0:async()=>{}, siLineApply71:async()=>{}, siLcCtx:async(id,ng)=>{ if(ng) ng.e='SP GET 503'; return null; }}, E.env);
  const X=appFns(HTML,['siDeadlineApply','siBl96Run','readNg75','errLog','errMsg71'],env); await X.siDeadlineApply('ID1', res);
  ok(S.siLcNg.ID1&&S.siLcNg.ID1.e==='SP GET 503'&&S.siLcNg.ID1.at===res.at,'siDeadlineApply → S/I 위 빨강 상태 (R93 줄)');
  ok(E.puts.length===1&&E.puts[0].j.step==='siDeadlineApply'&&E.puts[0].j.contract==='TST2699','err_log 1 건 (siDeadlineApply · 계약 번호)',E.puts.map(x=>x.j)); }

console.log('(c) Part 2 — 下書きの記録 auto');
{ const mk=()=>{ const puts=[]; const env={DOC, MAILD:{done:{}}, CFG:{version:'0.49.6.75'}, LEENAI:{user:{email:'staff@example.test'}}, spPut:async(p,t)=>{ puts.push({p, j:JSON.parse(t)}); return {}; }};
    return {X:appFns(HTML,['mailDraftLog'],env), puts}; };
  const d={iv:'TST2699', kind:'acl', type:'hon', subject:'s', to:['a@example.test'], cc:[], att:[]};
  { const T=mk(); await T.X.mailDraftLog(Object.assign({},d), true); ok(T.puts[0].j.auto===false&&T.puts[0].p===DOC.mailDraftPath('TST2699','hon',new Date(T.puts[0].j.at)),'사람 (확인 창) = auto:false · 경로 · 파일 이름 그대로',T.puts[0]); }
  { const T=mk(); await T.X.mailDraftLog(Object.assign({},d,{auto:true}), true); ok(T.puts[0].j.auto===true,'자동 (mail30Auto · aclAutoDraftRun 길) = auto:true'); }
  ok((MB['doc-app:aclAutoDraftRun']||'').indexOf('mail30Auto(d)')>=0&&Object.keys(MB).filter(k=>MB[k].indexOf('mail30Auto(')>=0&&k!=='doc-app:mail30Auto').map(k=>k.split(':')[1]).join()==='aclAutoDraftRun','mail30Auto 를 부르는 곳 = aclAutoDraftRun 하나');
  ok(Object.keys(MB).filter(k=>/mailDraftLog\(/.test(MB[k])&&k!=='doc-app:mailDraftLog').map(k=>k.split(':')[1]).sort().join()==='mail30Auto,mailDraftModal','mailDraftLog 를 부르는 곳 = 사람 (mailDraftModal 의 d.after · 확인 창) · 자동 (mail30Auto) 둘'); }

console.log('(d) Part 3 — fdRun 기록 0 · ai_cost save');
const runFd=async(h, o)=>{ const cnt={ai:0, fd:[], cache:[], cost:[]}, S={fdBusy:{}, fdRes:{}, folders:{TST2699:{files:[{name:'TST2699_TO BANK.pdf', id:'1', lastModified:'2026-12-20T00:00:00Z'},{name:'TST2699_IP.pdf', id:'2'}]}}, me:{code:'T', admin:true}, cur:null, fdAi:{}, fdAi69:{}, fdAiSave69:{}, fdAiT69:{}, fdLatest:{}, lcText:{}, lcTextErr75:{}};
  const F={fileTier:()=>({tier:0}), check:()=>({trialDiff:0, items:[], read:[]}),
    AI:{cachePath:s=>'X/_fd_ai/'+s+'.json', usable:(c,s)=>!!c&&c.sha256===s, pending:()=>[], schema:'fd_ai/1', model:'m', effort:'low', dpi:150, parse:x=>x, cost:()=>0.01, prompt:'p'},
    INS_AI:{cachePath:s=>'X/_fd_ai/'+s+'.ins.json', usable:(c,s)=>!!c&&c.sha256===s, schema:'fd_ins_ai/1', model:'m', effort:'low', dpi:150, thumbDpi:50, maxPages:2, maxTokens:100, parse:x=>x, cost:()=>0.01, locatePrompt:()=>'l', readPrompt:'r'},
    insPick:()=>({file:'TST2699_IP.pdf', pages:[1], by:'x'}), insMerge:()=>({blank:false})};
  const env={S, DOC, esc, $:()=>null, loadFdEngine:async()=>F, refreshFolder75:async()=>({ok:true}), graphFetch:async()=>({ok:true, arrayBuffer:async()=>new ArrayBuffer(4)}), readPdfBl:async()=>[], drv:()=>'D',
    aclFetchCompass:async()=>({ok:false}), lcTextOf:async()=>'', cpLoad:async()=>null, fdLatestLoad:async()=>({}), FD_ENGINE:{ver:'0.10', commit:'0'.repeat(40)}, TODO:{portal:null}, renderIv:()=>{}, errHtml:()=>'',
    lsGet:()=>'KEY', LS:{apikey:'k'}, sha256hex:async()=>SHA, ensurePdfJs:async()=>{}, window:{pdfjsLib:{getDocument:()=>({promise:Promise.resolve({numPages:1, destroy:async()=>{}})})}}, CMAPS:'',
    INS_PNG:{fn:async()=>'b64'}, FD_PNG:{fn:async()=>'b64'}, insAsk:async()=>{ cnt.ai++; return {j:{}, cost:0.01}; }, fdAsk:async()=>{ cnt.ai++; return {res:{}, cost:0.01}; }, mapLimit, setTimeout:()=>1,
    spText:async p=>{ if(o.read instanceof Error) throw o.read; return o.read==null?null:o.read; },
    spPut:async(p,t)=>{ if(p.indexOf(DOC.V21.FD_DIR)===0) cnt.fd.push(p); else if(/_fd_ai/.test(p)){ cnt.cache.push(p); if(o.put) throw o.put; } else if(p.indexOf(DOC.V21.COST_DIR)===0) cnt.cost.push(JSON.parse(t)); return {}; }};
  const names=['fdRun','fdTbAi','fdInsAi','fdAiNg69','fdAiSave69'].concat(h===HTML?['lcNg75','lcTextNg38']:[]);
  const X=appFns(h, names, env); await X.fdRun('TST2699'); return {cnt, S}; };
{ const rows=[], SAVED=JSON.stringify({sha256:SHA, reads:[{},{}], pages:[]});
  for(const [lab,o] of [['429',{read:new Error('SP 429')}],['503',{read:new Error('SP 503')}],['깨짐',{read:'{broken'}],['404',{read:null}],['정상',{read:SAVED}]]){
    const n=await runFd(HTML,o), old=OLD?await runFd(OLD,o):null; rows.push([lab, old?old.cnt.fd.length:'-', n.cnt.fd.length, n.cnt.ai]);
    if(lab==='404'||lab==='정상'){ ok(n.cnt.fd.length===1&&n.S.fdRes.TST2699.saved==='new','fdRun '+lab+' = doc_tool/fd/ 기록 1 (지금과 같음)'); }
    else { ok(n.cnt.fd.length===0&&n.S.fdRes.TST2699.saved==='ai_ng'&&n.cnt.ai===0&&n.S.fdRes.TST2699.res,'fdRun '+lab+' = 기록 0 · 화면 결과 있음 · AI 0',{fd:n.cnt.fd, saved:n.S.fdRes.TST2699&&n.S.fdRes.TST2699.saved});
      const th=MB['doc-app:fdTabHtml0']||''; ok(th.indexOf("X.saved==='ai_ng'?'<div class=\"av-concl av-ng\" id=\"dtFd75\">'+esc(DOC.V49675.FD_NOSAVE)+'</div>'")>=0,'FD タブ 빨강 1 줄 「'+V.FD_NOSAVE+'」 (saved = ai_ng)'); } }
  if(OLD) ok(rows.filter(r=>r[0]!=='404'&&r[0]!=='정상').every(r=>r[1]===1&&r[2]===0),'옛 판 = 읽기 실패에도 기록 1 → 새 판 0',rows);
  console.log('  doc_tool/fd/ 기록 수 (옛 → 새 · AI 호출): '+rows.map(r=>r[0]+' '+r[1]+' → '+r[2]+' · AI '+r[3]).join(' / '));
  for(const [lab,put,want] of [['정상 저장',null,'ok'],['409',new Error('SP PUT 409: nameAlreadyExists'),'409'],['503',new Error('SP PUT 503: x'),'ng 503']]){
    const n=await runFd(HTML,{read:null, put}); const c=n.cnt.cost.find(x=>x.kind==='insurance');
    ok(c&&c.save===want&&c.usd===0.02&&c.iv==='TST2699'&&c.model==='m','ai_cost (保険証) save = '+want+' · 다른 칸 그대로',c); }
  { const t=MB['doc-app:fdTbAi']||''; ok(t.indexOf("sv75=DOC.aiSave75(e);")>=0&&t.indexOf("at:C.at, save:sv75}")>=0,'fdTbAi 의 ai_cost 도 save (TO BANK AI = 지금 부르지 않음 · R96W)'); } }

console.log('(e) Part 5 — 빨강 1 줄의 읽기 실패 = err_log');
{ const want=[['loadRoots','ng41'],['loadPo','ng41'],['scanAiFor','ng41'],['loadAclLocal','ng40'],['aclOlderLoad','ng40'],['mailDoneLoad','ng40'],['chainActiveLoad','ng40'],['blLatestLoad','ng40'],['blPrevLoad','ng40'],['fdLatestLoad','ng40'],['insHoldLoad','ng39'],['lrnLoad','ng39'],['dropLoadView39','ng39'],['siDeadlineApply','lcNg38'],['siTrialNg38','lcNg38'],['evOpen','lcNg38'],['reqLoad','reqErr'],['gcRun','reqErr (R92 生成直後)'],['lcTextOf','Part 1']];
  want.forEach(([f,k])=>{ const step=f==='siTrialNg38'?'siTrialAppend':f; ok((MB['doc-app:'+f]||'').indexOf("readNg75('"+step+"'")>=0,'부르는 곳: '+f+' ('+k+')'); });
  const n=Object.keys(MB).filter(k=>MB[k].indexOf('readNg75(')>=0&&k!=='doc-app:readNg75').length; ok(n===want.length,'readNg75 부르는 함수 = '+want.length+' (위 표 그대로)',n);
  /* loadRoots 실제 — 실패 1 건 · 1 분 안 같은 실패 = 1 건 */
  const E=errEnv(), S={today:'2026-12-21'}; let t=0;
  const env=Object.assign({S, DOC, spChildren:async()=>{ throw new Error('SP 429'); }, setTimeout:()=>{ t++; return t; }, loadFoldersBatch:async()=>{}, renderSoon:()=>{}}, E.env);
  const X=appFns(HTML,['loadRoots','rootRetry69','readNg75','errLog','errMsg71'],env);
  await X.loadRoots(); ok(E.puts.length===1&&E.puts[0].j.kind==='read_ng'&&E.puts[0].j.step==='loadRoots'&&/^loadRoots — /.test(E.puts[0].j.msg)&&E.puts[0].j.ver==='0.49.6.75','loadRoots 못 읽음 = err_log 1 건',E.puts.map(x=>x.j));
  await X.loadRoots(); ok(E.puts.length===1,'같은 실패 1 분 안 = 1 건 (errLog 그대로)');
  /* mailDoneLoad · insHoldLoad 실제 */
  { const E2=errEnv(), MAILD={done:{}, loaded:false, err:null, p:null}; const X2=appFns(HTML,['mailDoneLoad','readNg75','errLog','errMsg71'],Object.assign({DOC, MAILD, spChildren:async()=>{ throw new Error('SP 503'); }},E2.env));
    await X2.mailDoneLoad(); ok(MAILD.err&&E2.puts.length===1&&E2.puts[0].j.step==='mailDoneLoad'&&E2.puts[0].j.http===503,'mailDoneLoad 못 읽음 = err_log 1 건 (http 503)'); }
  { const E3=errEnv(), S3={insHold:{}, insHoldErr:null, view:'x', cur:null}; const X3=appFns(HTML,['insHoldLoad','readNg75','errLog','errMsg71'],Object.assign({S:S3, DOC, spChildren:async()=>{ throw new Error('SP 429'); }, saveTest:()=>false, toast:()=>{}, render:()=>{}, insRender:()=>{}, spText:async()=>null, mapLimit},E3.env));
    await X3.insHoldLoad(); ok(S3.insHoldErr&&E3.puts.length===1&&E3.puts[0].j.step==='insHoldLoad','insHoldLoad 못 읽음 = err_log 1 건',E3.puts.map(x=>x.j)); }
  { const E4=errEnv(); const X4=appFns(HTML,['readNg75','errLog','errMsg71'],Object.assign({DOC},E4.env)); X4.readNg75('blPrevLoad','SP 429'); X4.readNg75('blLatestLoad','SP 429'); ok(E4.puts.length===2,'다른 빨강 줄의 같은 오류 = 따로 1 건씩 (msg 머리 = 함수 이름)'); } }

console.log('(f) Part 4 — run_all');
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'), n=(t.match(/^\s*\['[^']+\.js',/mg)||[]).length+(t.match(/extra\.forEach/)?0:0);
  ok(n>=154&&/\['v49675\.js',/.test(t),'항목 줄 154 이상 (줄이지 않음) · v49675 포함',n);
  ok(/timeout:600000/.test(t)&&/RUN_ALL_JOBS/.test(t)&&/TEMP:tmp, TMP:tmp, TMPDIR:tmp/.test(t),'시험마다 600 초 상한 그대로 · 동시 실행 · 시험마다 자기 임시 폴더');
  ok(/✅ ALL PASS \('\+T\.length\+' 항목\)/.test(t)&&/❌ FAIL \('\+bad\+' \/ '\+T\.length\+'\)/.test(t),'마지막 줄 꼴 그대로 (verify 가 읽음)');
  ok(/while\(shown<T\.length&&R\[shown\]\)/.test(t),'출력 = 표 순서 그대로'); }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')');
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack); process.exitCode=1; });
