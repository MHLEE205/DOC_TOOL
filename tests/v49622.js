/* v0.49.6.22 시험 (지시서 D-00 R75 · 결정 #20 · #52 · R74 「Draft なし」 6 건) — 가짜 값만 (example.test · TEST) · 네트워크 없음 · 쓰기 = 가짜 세계 안만
   (0) 판 0.49.6.22 · 푸터 ✦ · r75 로 되돌리면 v0.49.6.21 (8a6a29c) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · FD 엔진 v0.8 고정 · 使い方 m16
   (a) doc-core blUnread75 — 후보 0 = null (Draft なし 그대로) · 전부 못 읽음 = 「Draft を読めません（n 件）」 · 하나라도 읽음 = null
   (b) 화면을 연 뒤 Draft 를 넣음 → 照合 · B/L チェック · LG · ACL の B/L 確認 네 길 모두 새 Draft 를 찾음 (되돌린 판 = 「Draft なし」)
   (c) PDF 받기 실패 → 「Draft を読めません（1 件）」 · 黄 (read) · LG 멈춤 · 기록에 candidates · readErrors
   (d) 후보 0 → 「Draft なし」 그대로 · (e) 폴더 다시 읽기 실패 → 옛 목록 · 「フォルダを読み直せませんでした」 · 판정 = 되돌린 판과 같음 (거짓 一致 0)
   (f) 같은 Invoice 동시에 3 번 → 폴더 GET 1 번 · 끝난 뒤 다시 = 또 읽음 (시간 기억 없음)
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake'), R=require('./acl_fx/pdfread'), BF=require('./bl_fx/draft'), ENG=require('./engine');
const HFILE0=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r77').html(fs.readFileSync(HFILE0,'utf8')), HFILE=path.join(os.tmpdir(),'doc_tool_v49622_r77.html'); fs.writeFileSync(HFILE,HTML);   /* v0.49.6.23 (R77): R77 바뀜을 되돌려 v0.49.6.22 로 봄 (새 줄 = v49623.js · 최신 Draft 만 못 읽음 = 이제 「最新の Draft を読めません」) */
const R75=require('./r75');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('8a6a29c','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.22<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.22'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.22 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R75.html(HTML)===OLD,'r75 로 되돌리면 v0.49.6.21 (8a6a29c) 와 바이트 같음');
ok(!HG.test((HTML.match(/v0\.49\.6\.22[^\n]*/g)||[]).join('')+(HTML.match(/const V75 = \{[^\n]*/)||[''])[0]),'v0.49.6.22 주석 · 문구 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:aclBlFixOne','doc-app:blCheckIv','doc-app:blChkPanel','doc-app:blCompareOne','doc-app:blRun','doc-app:blTabHtml','doc-app:lgPrepare'],'바뀐 함수 = 照合 · B/L チェック · LG · ACL の B/L 確認 · 표시만');
  eq(added,['doc-app:blCandIds','doc-app:blView75','doc-app:refreshFolder75','doc-core:blUnread75'],'새 함수'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainApply|mailDraft\w*|graphMail|lcReadNow\w*|autoSave\w*|saveDo|saveAfter\w*|blSave|blRecord|blChkSave|lgSave\w*|loadFolder|loadFoldersBatch)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') · blSave · blRecord · blChkSave · loadFolder 바뀜 0'); }
else ok(false,'8a6a29c 를 읽지 못함');
{ const m=HTML.match(/const FD_ENGINE = \{commit:'([0-9a-f]{40})', sha256:'([0-9a-f]{64})', ver:'([\d.]+)'\}/); eq(m&&[m[1].slice(0,7),m[3]],['7360c38','0.8'],'FD エンジン 고정 = fd_bench v0.8 (7360c38)');
  let F=null; try{ F=ENG.fdEngine(HTML); }catch(e){ ok(false,'FD エンジン 원문 sha256',e.message); } ok(!!F&&F.VERSION==='0.8','고정 원문 = sha256 같음 · VERSION 0.8'); }
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=16&&/^v0\.49\.6\.(2[2-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m16 이상 · tool v0.49.6.22 이상 (v0.49.6.23 = m17)',[MJ.version,MJ.tool]);
  const s6=MJ.sections.find(s=>s.id==='6'); ok(!!s6&&/Draft を読めません/.test(s6.md)&&/読み直/.test(s6.md),'使い方 6 = 読み直し · 「Draft を読めません」 1 줄'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('(a) blUnread75');
eq(DOC.blUnread75([]),null,'후보 0 = null (엔진의 「Draft なし」 그대로)');
eq(DOC.blUnread75([{name:'a',L:null}]),{verdict:'Draft 読めず',conclusion:'Draft を読めません（1 件）— 開いて目で確認'},'1 개 못 읽음 = 「Draft を読めません（1 件）」');
eq(DOC.blUnread75([{L:null},{L:null},{L:null}]).conclusion,'Draft を読めません（3 件）— 開いて目で確認','3 개 다 못 읽음 = 3 件');
eq(DOC.blUnread75([{L:null},{L:[{t:'X'}]}]),null,'하나라도 읽음 = null (엔진이 판정)');
ok(['別の件','Draft なし','スキャン','Draft 読めず'].every(v=>DOC.V75.STOP_RE.test(v))&&!['一致','相違','読めず'].some(v=>DOC.V75.STOP_RE.test(v)),'LG · ACL の B/L 確認 멈춤 = 옛 3 개 + 「Draft 読めず」 (一致 · 相違 · 読めず 는 그대로)');

/* 가짜 세계 (fake.js 의 첫 Invoice · 이름은 fake.js 에서 그대로 꺼냄) = 처음 폴더에 Draft 없음 · 화면을 연 뒤 Draft 를 넣음 */
const WIP='古紙/-. 古紙書類/▲ 書類作成中', IV=X.world().bookings[0].cr49f_invoice_no, FP=WIP+'/'+IV, BLD='古紙/-. AI 活用/D-00/doc_tool/bl';
const DRAFT=await BF.mkPdf([BF.draftItems({consignee:['TO THE ORDER OF OTHER BANK']})]);
const Bk=(id,key)=>({id, kind:'基本', stage:'BL_DRAFT', pay:/^bl:lc:/.test(key)?'LC':'ALL', scope_type:'all', scope:'ALL', engine_key:key, title_ja:'B/L 基本 '+id, why_ja:'なぜ '+id, example:'', status:'有効', approved_by:'BOSS', approved_at:'2026-11-01'});
const ROWS=[Bk('CP-B56','bl:consignee'),Bk('CP-B67','bl:lc:consignee')];
function mk(noDraft){ const W=X.world(); W.itemBytes={}; const k=W.sp[FP], f=k.find(x=>x.name===IV+'_DRAFT.pdf'); if(noDraft) W.sp[FP]=k.filter(x=>x!==f); else W.itemBytes[f.id]=DRAFT;
  W.masters={checkpoint:ROWS, port_alias:[]}; W.metaId={'古紙/-. AI 活用/MASTER/master_checkpoint.json':'MCP','古紙/-. AI 活用/MASTER/master_port_alias.json':'MPA'};
  W.versions={MCP:[{id:'6.0', by:'boss@example.test', items:ROWS}], MPA:[{id:'2.0', by:'boss@example.test', items:[]}]}; return W; }
const addDraft=(W,bytes)=>{ const f={id:'iDRAFT75',name:IV+'_DRAFT.pdf',file:{},size:10,lastModifiedDateTime:'2026-11-12T00:00:00Z',webUrl:'https://example.test/sp/'+encodeURIComponent(IV+'_DRAFT.pdf')}; W.sp[FP]=W.sp[FP].concat([f]); if(bytes) W.itemBytes[f.id]=bytes; return f; };
const INIT={init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); }};
const OLDF=path.join(os.tmpdir(),'doc_tool_v49621_r75.html'); if(OLD) fs.writeFileSync(OLDF,OLD);
const txt=(w,id)=>w.document.getElementById(id).textContent;
const open=async(W,h)=>{ const w=await X.page(W,{...INIT, html:h}); await X.until(()=>w.eval('CPS.state')==='ok',20000); await X.until(()=>w.eval("!!(S.folders['"+IV+"']&&S.folders['"+IV+"'].files)"),20000); return w; };
const openBl=async(w)=>{ w.document.getElementById('dtQ').value=IV; w.document.getElementById('dtGo').click();
  await X.until(()=>w.document.getElementById('dtIv').style.display==='flex'&&!!w.document.querySelector('#dtIvTabs button[data-tab="bl"]'));
  w.document.querySelector('#dtIvTabs button[data-tab="bl"]').click(); await X.until(()=>!!w.document.getElementById('dtBlRun')); };
const kids=W=>W.req.filter(u=>/^GET /.test(u)&&decodeURIComponent(u).indexOf('/'+IV+':/children')>=0).length;
const run=async(w,js)=>{ w.__r=undefined; w.eval('Promise.resolve().then(async()=>{ try{ window.__r={ok:await ('+js+')}; }catch(e){ window.__r={err:String(e&&e.message||e)}; } })'); await X.until(()=>w.__r!==undefined,30000); return w.__r; };

console.log('(b) 화면을 연 뒤 Draft → 네 길');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.21)';
  /* 照合する */
  { const W=mk(true), w=await open(W,h); ok(!w.eval("S.folders['"+IV+"'].files.some(x=>/_DRAFT/.test(x.name))"),tag+' — 화면을 열 때 Draft 없음'); await openBl(w); addDraft(W,DRAFT);
    w.document.getElementById('dtBlRun').click(); await X.until(()=>/照合しました|照合できません/.test(txt(w,'dtIvBody')),30000); const t=txt(w,'dtIvBody');
    if(isNew) ok(/照合しました \(相違\)/.test(t)&&!/Draft が見つからない/.test(t),tag+' — 照合する → 새 Draft 를 찾아 실제 판정 (相違)',t.slice(0,240));
    else ok(/照合しました \(Draft なし\)/.test(t),tag+' — 照合する → 「Draft なし」 (고친 증상 재현)',t.slice(0,240));
    if(isNew){ const ws=W.writes.filter(x=>/doc_tool\/bl\//.test(decodeURIComponent(x.url))); const b=ws[0]&&ws[0].body, t2=b&&typeof b.text==='function'?await b.text():String(b||''), rec=t2?JSON.parse(t2):{};
      eq([rec.verdict,rec.result&&rec.result.candidates,rec.result&&rec.result.readErrors],['相違',[IV+'_DRAFT.pdf'],[]],tag+' — 기록 (doc_tool/bl/) 에 candidates · readErrors'); ok(!HG.test(t2),'기록 한글 0'); } }
  /* B/L チェック */
  { const W=mk(true), w=await open(W,h); addDraft(W,DRAFT); const r=await run(w,"blCheckIv('"+IV+"')"), fs2=(r.ok&&r.ok.files)||[];
    if(isNew) ok(fs2.some(o=>o.kind==='draft'&&o.name===IV+'_DRAFT.pdf'&&o.res)&&!r.ok.folderNote,tag+' — B/L チェック → 새 Draft 를 체크',r);
    else ok(!fs2.some(o=>o.kind==='draft'),tag+' — B/L チェック → Draft 0 (고친 증상 재현)',r); }
  /* LG を作る (양식 · 서명 앞까지 — 양식 읽기에서 멈추게 바꿔 끼움) */
  { const W=mk(true), w=await open(W,h); addDraft(W,DRAFT);
    w.eval("lgPatterns=async()=>({}); DOC.lgCarrier=()=>({key:'TEST', pat:{status:'auto'}}); lgTemplate=async()=>{ throw new Error('TPL_STOP'); };");
    const r=await run(w,"lgPrepare('"+IV+"', function(){})");
    if(isNew) ok(r.err==='TPL_STOP'&&w.eval("S.blRes['"+IV+"'].res.file")===IV+'_DRAFT.pdf',tag+' — LG → 새 Draft 로 照合 · 다음 단계 (양식) 로 감',r);
    else ok(r.ok&&/B\/L Draft が見つからない/.test(r.ok.stop||''),tag+' — LG → 「Draft が見つからない」 로 멈춤 (고친 증상 재현)',r); }
  /* ACL の B/L 確認 (覚えた照合 = Draft 넣기 전) */
  { const W=mk(true), w=await open(W,h); await run(w,"blCompareOne('"+IV+"')"); ok(w.eval("S.blRes['"+IV+"'].res.verdict")==='Draft なし',tag+' — (준비) Draft 넣기 전 照合 = Draft なし'); addDraft(W,DRAFT);
    w.eval("ivRow=(function(f){ return function(b){ const r=f(b); r.x=r.x||{}; r.x.acl=Object.assign({},r.x.acl||{},{result:r.x.acl&&r.x.acl.result||{items:[]}}); return r; }; })(ivRow); S.blFix={};");
    const r=await run(w,"aclBlFixOne('"+IV+"')");
    if(isNew) ok(r.ok&&r.ok.why!=='Draft なし'&&r.ok.file===IV+'_DRAFT.pdf',tag+' — ACL の B/L 確認 → 폴더 다시 읽고 새 Draft 로',r);
    else ok(r.ok&&r.ok.why==='Draft なし',tag+' — ACL の B/L 確認 → 覚えた 「Draft なし」 (고친 증상 재현)',r); }
}

console.log('(c) PDF 받기 실패 → 「Draft を読めません」');
{ const W=mk(true), w=await open(W,HFILE); await openBl(w); addDraft(W,null);
  w.document.getElementById('dtBlRun').click(); await X.until(()=>/照合しました|照合できません/.test(txt(w,'dtIvBody')),30000); const t=txt(w,'dtIvBody');
  ok(/照合しました \(Draft 読めず\)/.test(t)&&/Draft を読めません（1 件）— 開いて目で確認/.test(t)&&!/Draft が見つからない/.test(t),'照合 → 「Draft を読めません（1 件）— 開いて目で確認」',t.slice(0,300));
  ok(!!w.document.querySelector('#dtIvBody .av-concl.av-read')&&!w.document.querySelector('#dtIvBody .av-concl.av-na'),'결론 = 黄 (av-read · na 아님)');
  ok(t.indexOf('Draft の候補: '+IV+'_DRAFT.pdf')>=0,'후보 이름 1 줄');
  ok(!w.document.getElementById('dtBlOk')&&!w.document.getElementById('dtBlFix'),'「Draft OK」 · 訂正依頼 버튼 없음 (LG 버튼 = Deposit 단계면 옛 규칙대로 보임 → 아래 LG 멈춤 시험)');
  const ws=W.writes.filter(x=>/doc_tool\/bl\//.test(decodeURIComponent(x.url))); const b=ws[0]&&ws[0].body, t2=b&&typeof b.text==='function'?await b.text():'', rec=t2?JSON.parse(t2):{};
  eq([rec.verdict,rec.conclusion,rec.result&&rec.result.candidates,(rec.result&&rec.result.readErrors||[]).map(x=>[x.name,/PDF 取得 404/.test(x.err)])],['Draft 読めず','Draft を読めません（1 件）— 開いて目で確認',[IV+'_DRAFT.pdf'],[[IV+'_DRAFT.pdf',true]]],'기록 = verdict · candidates · readErrors (오류 한 줄)');
  w.eval("lgPatterns=async()=>({}); DOC.lgCarrier=()=>({key:'TEST', pat:{status:'auto'}}); lgTemplate=async()=>{ throw new Error('TPL_STOP'); };");
  const r=await run(w,"lgPrepare('"+IV+"', function(){})"); ok(r.ok&&/Draft を読めません/.test(r.ok.stop||'')&&/LG を作りません/.test(r.ok.stop),'LG = 멈춤 (「Draft を読めません」)',r);
  w.eval("ivRow=(function(f){ return function(b){ const r=f(b); r.x=r.x||{}; r.x.acl=Object.assign({},r.x.acl||{},{result:r.x.acl&&r.x.acl.result||{items:[]}}); return r; }; })(ivRow); S.blFix={};");
  const r2=await run(w,"aclBlFixOne('"+IV+"')"); ok(r2.ok&&r2.ok.ok===false&&r2.ok.why==='Draft 読めず','ACL の B/L 確認 = 쓰지 않음 (ok false · Draft 読めず)',r2); }
{ /* 2 개 중 1 개만 못 읽음 = 엔진이 읽은 것으로 판정 (「読めません」 아님) · 기록에 못 읽은 1 개 */
  const W=mk(false), w=await open(W,HFILE); W.sp[FP]=W.sp[FP].concat([{id:'iREV75',name:IV+'_DRAFT REV.pdf',file:{},size:10,lastModifiedDateTime:'2026-11-13T00:00:00Z',webUrl:'https://example.test/sp/x'}]);
  const r=await run(w,"blCompareOne('"+IV+"')"); ok(r.ok&&r.ok.verdict!=='Draft 読めず'&&r.ok.verdict!=='Draft なし'&&JSON.stringify(r.ok.readErrors.map(x=>x.name))===JSON.stringify([IV+'_DRAFT REV.pdf']),'1 개만 못 읽음 = 엔진 판정 그대로 + readErrors 1',r.ok&&[r.ok.verdict,r.ok.readErrors]); }

console.log('(d) 후보 0 → 「Draft なし」 그대로');
{ const W=mk(true), w=await open(W,HFILE); const r=await run(w,"blCompareOne('"+IV+"')"); eq([r.ok&&r.ok.verdict,r.ok&&r.ok.conclusion,r.ok&&r.ok.candidates],['Draft なし','B/L Draft が見つからない',[]],'후보 0 = Draft なし (엔진 글 그대로) · candidates []'); }

console.log('(e) 폴더 다시 읽기 실패');
{ const res={};
  for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const W=mk(false), w=await open(W,h); await openBl(w); delete W.sp[FP];
    w.document.getElementById('dtBlRun').click(); await X.until(()=>/照合しました|照合できません/.test(txt(w,'dtIvBody')),30000); const t=txt(w,'dtIvBody'); res[isNew?'n':'o']=(t.match(/照合しました \(([^)]+)\)/)||[])[1];
    if(isNew){ ok(/フォルダを読み直せませんでした — 前の一覧で照合しています（見つかりません）/.test(t),'새 판 — 「フォルダを読み直せませんでした」 (상태 줄 · 결과)',t.slice(0,300));
      ok(w.eval("S.folders['"+IV+"'].files.some(x=>x.name==='"+IV+"_DRAFT.pdf')"),'옛 목록 그대로 씀 (S.folders 를 missing 으로 바꾸지 않음)');
      const r=await run(w,"blCheckIv('"+IV+"')"); ok(r.ok&&/フォルダを読み直せませんでした/.test(r.ok.folderNote||'')&&r.ok.files.some(o=>o.kind==='draft'),'B/L チェック — 옛 목록 + folderNote',r); } }
  ok(!!res.n&&(!OLD||res.n===res.o)&&res.n!=='一致','판정 = 되돌린 판과 같음 (거짓 一致 0)',res); }

console.log('(f) 같은 Invoice 동시 3 번 → GET 1 번');
{ const W=mk(false), w=await open(W,HFILE); const k0=kids(W); await run(w,"Promise.all([refreshFolder75('"+IV+"'),refreshFolder75('"+IV+"'),refreshFolder75('"+IV+"')])"); eq(kids(W)-k0,1,'refreshFolder75 ×3 동시 = 폴더 GET 1');
  const k1=kids(W); await run(w,"Promise.all([blCompareOne('"+IV+"'),blCompareOne('"+IV+"'),blCompareOne('"+IV+"')])"); eq(kids(W)-k1,1,'blCompareOne ×3 동시 = 폴더 GET 1');
  const k2=kids(W); await run(w,"refreshFolder75('"+IV+"')"); eq(kids(W)-k2,1,'끝난 뒤 다시 = 또 읽음 (시간 기억 없음)'); }
{ const W=mk(false), w=await open(W,HFILE); const k0=kids(W); await run(w,"blCheckIv('"+IV+"', {engine:true})"); eq(kids(W)-k0,1,'B/L チェック (엔진 照合 포함) = 폴더 GET 1 (안의 照合은 다시 안 읽음)'); }

try{ fs.unlinkSync(OLDF); }catch(e){} try{ fs.unlinkSync(HFILE); }catch(e){}
console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS ('+pass+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL (예외)',e&&e.stack||e); process.exit(1); });
