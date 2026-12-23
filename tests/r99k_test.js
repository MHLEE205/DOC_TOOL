/* v0.49.6.92 시험 (지시서 D-00 R99K · 미츠나리 M-196 · M-197 · 결정 #20 · #47 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · TEST BANK · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.92 · r99k 로 되돌리면 v0.49.6.91 (d8f5823) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · blx99ILoad · 폴더 S/I 규칙 글자 그대로
   (가) loadAll 끝 (진짜 글자를 잘라 가짜 함수로) — B/L ✗ 읽기를 기다리지 않음 (aclAutoDraftRun 이 먼저) · 끝나면 renderSoon 1 번 · 결과 S.blx99I 옛 판과 같음 · seq 바뀌면 안 그림 · 겹쳐 불러도 1 번 읽음
   (나) 관리자 「フォルダ S/I 回帰を書き出す」 — 관리자만 · 쓰기 함수 부름 0 · 칸 꼴 · 읽기 실패 = err · S/I PDF 없는 IV = 빼기 · 파일 이름 · 푸터
   OLDCODE=1 node r99k_test.js = 옛 판 (d8f5823) 으로 (가) · (나) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99l').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.93 (R99L): R99L 바뀜 되돌림 (새 판은 r99l) */
const R=require('./r99k');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','d8f5823:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idx98Put','idxPut98'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const IV='TST2699-01';
const BLREC=(at,ng)=>({schema:'blcheck/1', iv:IV, at, files:[{kind:'draft', name:IV+'_BL_DRAFT.pdf', res:{items:ng?[{ok:false, label:'Consignee'}]:[{ok:true, label:'Consignee'}]}}]});

/* (가) loadAll 의 끝 (blLatestLoad ~ try 끝) 을 진짜 글자 그대로 잘라 가짜 함수로 돌림 */
function tailOf(H){ const F=fnMap(H), la=F['doc-app:loadAll']; if(!la) return null; const a=la.indexOf('    if(seq===S.loadSeq) await blLatestLoad(seq)'), b=la.indexOf("  }catch(e){ prog('読み込み失敗"); if(a<0||b<0) return null; return {src:la.slice(a,b), F}; }
async function part1(H, DOC, opt){ const T=tailOf(H); if(!T) return null; const o=opt||{}, ev=[], S={loadSeq:1, bk:[{cr49f_invoice_no:IV, cr49f_etd:'2026-12-20'}], today:'2026-12-22'}; let lists=0;
  const spChildren=async()=>{ lists++; ev.push('list'); await sleep(o.listMs||60); return [{file:{}, name:IV+'_20261222-052800.json'},{file:{}, name:IV+'_20261217-053900.json'}]; };
  const spText=async p=>{ await sleep(5); return JSON.stringify(/20261222/.test(p)?BLREC('2026-12-22T05:28:00Z',1):BLREC('2026-12-17T05:39:00Z',1)); };
  const st=n=>async()=>{ ev.push(n); }; const renderSoon=()=>ev.push(o.blxDone&&o.blxDone()?'render':'render');
  const stubs={S, DOC, spChildren, spText, readNg75:()=>{}, renderSoon, blLatestLoad:st('blLatest'), presLoadAll:st('pres'), chainActiveLoad:st('chain'), mailDoneLoad:st('mailDone'), blChkAutoRun:st('blChkAuto'), aclBlFixRun:st('aclBlFix'),
    aclAutoDraftRun:async()=>{ ev.push('aclAuto'+(S.blx99I?'_afterBlx':'_beforeBlx')); if(o.bumpSeq) S.loadSeq=2; } };
  const names=Object.keys(stubs), fns=['blx99ILoad','blx99IBg'].filter(n=>T.F['doc-app:'+n]).map(n=>T.F['doc-app:'+n]).join('\n');
  const f=new Function(...names, fns+'\nreturn async function tail(seq){\n'+T.src+'\n};');
  const tail=f(...names.map(n=>stubs[n])); const t0=Date.now(); await tail(1); const tailMs=Date.now()-t0; ev.push('tailEnd');
  await sleep((o.listMs||60)+200); return {ev, S, tailMs, lists:()=>lists, mk:f, stubs, names}; }

async function suite(DOC, H, T){ const ok=T.ok, eq=T.eq; const F=fnMap(H);
  console.log('(가) loadAll — B/L ✗ 읽기를 기다리지 않음 (M-197)');
  const r=await part1(H, DOC, {listMs:80}); ok(!!r,'loadAll 끝 잘라냄');
  if(r){ const i=n=>r.ev.indexOf(n);
    ok(i('aclAuto_beforeBlx')>=0,'aclAutoDraftRun 이 B/L ✗ 읽기 끝나기 전에 불림 (기다리지 않음)',r.ev);
    ok(i('blChkAuto')>=0&&i('aclBlFix')>=0&&i('tailEnd')>=0&&i('tailEnd')<r.ev.lastIndexOf('render'),'loadAll 이 먼저 끝나고 · 읽은 뒤 다시 그림',r.ev);
    ok(r.tailMs<70,'loadAll 끝 부분 시간 < 가짜 목록 읽기 80 ms (전: 목록 + 기록 읽기만큼 기다림)',r.tailMs);
    eq(r.ev.filter(x=>x==='render').length,3,'renderSoon = 呈示期間 1 + 下書き記録 1 + B/L ✗ 읽은 뒤 1');
    const m=r.S.blx99I&&r.S.blx99I[IV]; ok(m&&m.ng===1&&m.first==='2026-12-17T05:39:00Z'&&m.last==='2026-12-22T05:28:00Z','결과 S.blx99I (✗ 1 · 12/17 부터) — 今日やること · B/L 탭 표시는 이 값 그대로',m);
    eq(r.lists(),1,'목록 읽기 1 번'); }
  { const r2=await part1(H, DOC, {listMs:60, bumpSeq:true}); if(r2){ ok(!r2.S.blx99I,'seq 바뀜 = 결과 안 씀',r2.S.blx99I); eq(r2.ev.filter(x=>x==='render').length,1,'seq 바뀜 = B/L ✗ 뒤 다시 안 그림 (呈示期間 1 만)'); } }
  { const r3=await part1(H, DOC, {listMs:60}); if(r3){ const g=r3.mk(...r3.names.map(n=>r3.stubs[n])); ok(!!F['doc-app:blx99IBg'],'blx99IBg 있음');
      if(F['doc-app:blx99IBg']){ const S=r3.stubs.S; S.blx99IAt=0; S.blx99I=null; const f2=new Function(...r3.names, F['doc-app:blx99ILoad']+'\n'+F['doc-app:blx99IBg']+'\nreturn blx99IBg;')(...r3.names.map(n=>r3.stubs[n]));
        const n0=r3.lists(); await Promise.all([f2(1), f2(1), f2(1)]); eq(r3.lists()-n0,1,'겹쳐 3 번 불러도 목록 읽기 1 번 (1 시간 기억 · 같이 읽지 않음)'); ok(!S.blx99IP,'끝나면 잠금 풀림');
        S.blx99IAt=0; const p1=f2(1); S.loadSeq=2; S.blx99IAt=0; const p2=f2(2); await Promise.all([p1,p2]); eq(r3.lists()-n0,3,'↻ 更新 (새 seq) = 앞의 것 끝난 뒤 1 번 더 (동시 0)'); ok(S.blx99I&&S.blx99I[IV],'새 seq 결과 씀'); } } }
  if(OLD&&H!==OLD){ const r0=await part1(OLD, core(OLD), {listMs:80}); const a=r&&r.S.blx99I, b=r0&&r0.S.blx99I; eq(a,b,'S.blx99I = 옛 판 (기다리던 때) 과 같음 (표시 같음)'); }

  console.log('(나) 관리자 「フォルダ S/I 回帰を書き出す」 (M-196)');
  const has=!!DOC.V99K&&typeof DOC.siRgRow99K==='function'&&!!F['doc-app:siRgRun99K']; ok(has,'V99K · siRgRow99K · siRgRun99K 있음'); if(!has){ for(let i=0;i<14;i++) ok(false,'R99K 함수 없음 ('+i+')'); return T; }
  eq(DOC.siRgName99K(new Date(2026,11,22,9,5)),'folder_si_regress_20261222_0905.json','파일 이름 folder_si_regress_{YYYYMMDD_HHMM}.json');
  ok(DOC.V99K.FOOTER==='✦ Powered by LEENAI Automation System'&&DOC.V99K.MAX===80&&!HG.test(JSON.stringify(DOC.V99K)),'푸터 · 최대 80 · 문구 한글 0');
  { const set=F['doc-app:openSettings']||Object.keys(F).map(k=>F[k]).find(s=>/dtSiRg99K/.test(s)&&/dtFxAdm/.test(s))||''; const line=set.split('\n').find(l=>/id="dtSiRg99K"/.test(l))||''; ok(/^\s*\(S\.me\.admin\?'/.test(line)&&/dtFxAdm/.test(line),'버튼 = 관리자 줄 안 (기존 COMPASS 固定資料 와 같은 조건)'); }
  const L1=(p,x,y,t)=>({p,x,y,t});
  const siPdf=(con,ntf)=>{ const a=[L1(1,28,12,'SHIPPER'), L1(1,388,53,'SHIPPING INSTRUCTION'), L1(1,28,78,'CONSIGNEE'), L1(1,369,79,'FORWARDING AGENT')]; con.forEach((t,i)=>a.push(L1(1,28,87+i*8,t))); a.push(L1(1,28,128,'NOTIFY PARTY/INTERMEDIATE CONSIGNEE')); ntf.forEach((t,i)=>a.push(L1(1,28,137+i*10,t))); a.push(L1(1,28,221,'INITIAL CARRIAGE (MODE)')); return a; };
  const SI={cr49f_s_iid:'s1', crcf9_sino:1, crcf9_consignee:'TO THE ORDER OF TEST BANK', crcf9_notify_party:'TEST BUYER CO', crcf9_address:'1 TEST ROAD, TEST CITY', crcf9_tel:'TEL: 00 0000 0000', crcf9_fax:''};
  const NTF=['TEST BUYER CO','1 TEST ROAD, TEST CITY','TEL: 00 0000 0000'];
  function box(opt){ const o=opt||{}, calls={w:[], get:[], saved:null, toast:0, modal:0}, PDF={'TST2699-01':siPdf(['TO THE ORDER OF TEST BANK'], NTF), 'TST2699-02':siPdf(['TO ORDER OF TEST BANK'], NTF)};
    const bk=[{cr49f_invoice_no:'TST2699-01', cr49f_etd:'2026-12-20'},{cr49f_invoice_no:'TST2699-02', cr49f_etd:'2026-12-21'},{cr49f_invoice_no:'TST2699-03', cr49f_etd:'2026-12-19'},{cr49f_invoice_no:'TST2699-04', cr49f_etd:'2026-12-18'}];
    const S={me:{admin:o.admin!==false, code:'T1'}, bk, folders:{}, blChkPdf:{}};
    bk.forEach(b=>{ const iv=b.cr49f_invoice_no; S.folders[iv]={files:iv==='TST2699-03'?[{id:'x3', name:iv+'_IV.pdf'}]:[{id:'p_'+iv, name:iv+'_SI.pdf', lastModified:'2026-12-20T00:00:00Z'}]}; });
    const w=n=>(...a)=>{ calls.w.push(n); return Promise.resolve(); }, W={}; WRITE_FNS.concat(['aiPost','dvPatch','spDelete']).forEach(n=>W[n]=w(n));
    const stub=Object.assign({}, W, {S, DOC, CFG:{version:'0.49.6.92'}, CU_SUB:{}, SIRG99K:{busy:false, stop:false},
      ACLX:{pickBlSi:s=>s[0]}, loadBlEngine:async()=>({}), loadAclEngine:async()=>({}), cuSubLoad:async()=>{}, refreshFolder75:async()=>({ok:true}), jstHM:t=>String(t).slice(5,16),
      blChkPdf:async x=>{ calls.get.push('pdf:'+x.name); const iv=x.name.slice(0,10); return S.blChkPdf[x.id]=S.blChkPdf[x.id]||{L:PDF[iv]||[]}; },
      dvAll:async q=>{ calls.get.push('dv:'+q.split('?')[0]); if(o.failIv&&q.indexOf(o.failIv)>=0) throw new Error('Dataverse 403'); if(/^cr49f_bookings/.test(q)) return [{cr49f_bookingid:'b', _cr49f_sale_contract_id_value:'c1'}]; if(/^cr49f_s_is/.test(q)) return [Object.assign({}, SI)]; return []; },
      dvGet:async q=>{ calls.get.push('dvGet'); return {cr49f_sale_contract_no:'TESTLC9001'}; },
      fxSave:(name, obj)=>{ calls.saved={name, obj}; }, toast:()=>{ calls.toast++; }, modal:()=>{ calls.modal++; }, $:()=>null, esc:x=>x});
    const need=['siFold99IRead','siReadNow','siRgOne99K','siRgRun99K','siRgModal99K'], src=need.map(n=>F['doc-app:'+n]).join('\n'), names=Object.keys(stub);
    const A=new Function(...names, src+';return {siRgRun99K, siRgModal99K, SIRG99K};')(...names.map(n=>stub[n])); return {A, calls, S}; }
  { const X=box({}); const msgs=[]; const r=await X.A.siRgRun99K(t=>msgs.push(t)); const J=X.calls.saved&&X.calls.saved.obj;
    ok(r&&r.n===3&&r.same===1&&r.diff===1&&r.err===0,'결과 수 (같음 1 · △ 1 · 그 밖 1)',r); ok(J&&J.items.length===3,'S/I PDF 없는 IV (TST2699-03) = 뺌',J&&J.items.map(x=>x.iv));
    eq(J&&J.items.map(x=>x.iv),['TST2699-02','TST2699-01','TST2699-04'],'ETD 새로운 순');
    const it=J&&J.items[0]; eq(it&&Object.keys(it),['iv','contract','si_pdf','compass','compass_all','folder','result','why','at'],'칸 꼴 (iv · contract · si_pdf · COMPASS 원문 · 폴더 원문 · 결과 · 이유 · at)');
    ok(it&&it.result==='△'&&/Consignee が違います/.test(it.why)&&it.folder.consignee==='TO ORDER OF TEST BANK'&&it.compass.consignee==='TO THE ORDER OF TEST BANK'&&it.contract==='TESTLC9001'&&it.si_pdf==='TST2699-02_SI.pdf','△ 행 = 원문 양쪽 · 이유 (siFold99I 그대로)',it);
    ok(J&&J.items[1].result==='同じ'&&J.items[1].why==='','같음 행',J&&J.items[1]);
    ok(J&&J.footer==='✦ Powered by LEENAI Automation System'&&Object.keys(J).pop()==='footer'&&J.schema==='folder_si_regress/1','맨 끝 칸 footer · schema');
    ok(/^folder_si_regress_\d{8}_\d{4}\.json$/.test(X.calls.saved.name),'내려받기 이름',X.calls.saved.name);
    eq(X.calls.w,[],'쓰기 함수 부름 0 (WRITE_FNS · aiPost · dvPatch · spDelete 가짜)'); ok(X.calls.get.every(g=>/^(pdf:|dv:|dvGet)/.test(g)),'읽기 = PDF · COMPASS GET 만');
    eq(Object.keys(X.S.blChkPdf),[],'PDF 기억을 남기지 않음 (메모리)'); ok(msgs.length===4&&/^読んでいます 1 \/ 4/.test(msgs[0]),'진행 표시 n / 전체',msgs); }
  { const X=box({failIv:'TST2699-01'}); const r=await X.A.siRgRun99K(()=>{}); const J=X.calls.saved.obj, e=J.items.find(x=>x.iv==='TST2699-01');
    ok(e&&e.err==='Dataverse 403'&&!('compass' in e)&&!('result' in e),'읽기 실패 = err (대신 값 0)',e); ok(r.err===1&&J.items.length===3,'실패해도 나머지 계속',r); }
  { const X=box({admin:false}); let th=''; try{ await X.A.siRgRun99K(()=>{}); }catch(e){ th=e.message; } eq(th,'管理者だけです','관리자 아님 = 실행 안 됨'); eq(X.calls.get,[],'관리자 아님 = 읽기 0'); X.A.siRgModal99K(); ok(X.calls.toast===1&&X.calls.modal===0,'관리자 아님 = 창 안 열림'); }
  { const X=box({}); X.A.SIRG99K.stop=false; const p=X.A.siRgRun99K(t=>{ if(/ 2 \//.test(t)) X.A.SIRG99K.stop=true; }); const r=await p; ok(r&&r.n===2&&X.calls.saved.obj.stopped===true,'中止 = 읽던 1 건까지 하고 거기까지 내려받음',r); }
  { const src=['siRgOne99K','siRgRun99K','siRgModal99K'].map(n=>F['doc-app:'+n]).join('\n'); ok(!new RegExp('\\b('+WRITE_FNS.concat(['aiPost','graphFetch\\([^)]*method','dvPatch']).join('|')+')\\b').test(src),'글자에도 쓰기 함수 · AI 0'); }
  return T; }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; const T={ok:(c,m)=>{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}; try{ await suite(D0,OLD,T); }catch(e){ f++; console.log('  옛 판 예외',e.message); } console.log('옛 판 (d8f5823): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.92<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.92'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.92 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99k 로 되돌리면 v0.49.6.91 (d8f5823) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:loadAll','doc-app:openSettings'],'바뀐 함수 = loadAll (blx 한 줄) · openSettings (관리자 버튼)');
  { const a=A['doc-app:loadAll'].split('\n'), b=B['doc-app:loadAll'].split('\n'); const d=b.filter(l=>a.indexOf(l)<0), g=a.filter(l=>b.indexOf(l)<0); ok(d.length===1&&g.length===1&&/await blx99ILoad\(seq\)/.test(g[0])&&/blx99IBg\(seq\)\.then/.test(d[0])&&!/await/.test(d[0]),'loadAll = blx 한 줄만 (await 없앰)',{d,g}); }
  eq(Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).filter(k=>A[k]!==B[k]),[],'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-app:blx99IBg','doc-app:siRgModal99K','doc-app:siRgOne99K','doc-app:siRgRun99K','doc-core:siRgName99K','doc-core:siRgRow99K'],'새 함수 6 (guard* 새로 0)');
  ok(['doc-app:blx99ILoad','doc-app:blx99ILine','doc-app:blChkPanel','doc-app:todoExtraOf','doc-core:todoExtra','doc-core:blx99I','doc-core:drNg99I','doc-core:siFold99I','doc-core:siPdf99I','doc-app:siFold99IRead','doc-app:siReadNow','doc-app:fxSave','doc-app:aclAutoDraftRun','doc-app:blChkAutoRun','doc-app:aclBlFixRun'].every(k=>A[k]&&A[k]===B[k]),'blx99ILoad · 표시 (blx99ILine · blChkPanel · 今日やること) · 폴더 S/I 규칙 · 뒤 단계 글자 그대로');
  { const sq=s=>(s.match(/const siSq99I = [^\n]*/)||[''])[0]; ok(sq(OLD)!==''&&sq(OLD)===sq(HTML),'siSq99I 글자 그대로'); }
  { const v=s=>(s.match(/NAME_RE:[^\n]*EVERY_MS:3600e3 \};/)||[''])[0]; ok(v(OLD)!==''&&v(OLD)===v(HTML)&&/MAX_IV:80, MAX_REC:40/.test(v(HTML)),'MAX_IV · MAX_REC · EVERY_MS 그대로'); } }
else ok(false,'git d8f5823 을 읽지 못함');
{ const D=core(HTML); await suite(D,HTML,{ok,eq}); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99k\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[2-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99k · check.js 판 0.49.6.92'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(M.version==='m72'&&M.tool==='v0.49.6.91','使い方 그대로 m72 (관리자 기능 · 직원 화면 바뀜 0)',{v:M.version,t:M.tool}); }
console.log((fail?'❌':'✅')+' r99k: PASS '+pass+' · FAIL '+fail); if(fail) process.exitCode=1;
})();
