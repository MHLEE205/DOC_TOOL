/* v0.49.6.23 시험 (지시서 D-00 R77 · 결정 #20 · #52 · R75 다음 후보 1 · 2) — 가짜 값만 (example.test · TEST) · 네트워크 없음 · 쓰기 = 가짜 세계 안만
   (0) 판 0.49.6.23 · 푸터 ✦ · r77 로 되돌리면 v0.49.6.22 (134d599) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 使い方 m17
   (a) doc-core blLatest77 · blUnread77 — 최신 판 = 엔진 editions 와 같은 줄 (DRAFT 먼저 · rev → 수정 시각)
   (b) 화면을 연 뒤 넣은 파일 → ACL 照合 (새 ACL REV) · FD タブ (새 FD 부품) · FD チェック (새 _FD) 가 봄 (되돌린 판 = 못 봄)
   (c) 폴더 다시 읽기 실패 → 옛 목록 + 「フォルダを読み直せませんでした」 · 판정 그대로 · FD 기록에 folderNote
   (d) B/L 照合 — 최신 Draft 받기 실패 · 옛 판 성공 → 「最新の Draft を読めません」 (되돌린 판 = 옛 판으로 판정) · 옛 판만 실패 → 판정 그대로 + 한 줄 · 후보 0 → Draft なし · LG 멈춤
   (e) 같은 Invoice 를 ACL 照合 · FD チェック 동시에 → 폴더 GET 1 번
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake'), R=require('./acl_fx/pdfread'), BF=require('./bl_fx/draft');
const HFILE0=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r80').html(fs.readFileSync(HFILE0,'utf8')), HFILE=path.join(os.tmpdir(),'doc_tool_v49623_r80.html'); fs.writeFileSync(HFILE,HTML);   /* v0.49.6.24 (R80): R80 바뀜을 되돌려 v0.49.6.23 으로 봄 (새 줄 = v49624.js) */
const R77=require('./r77');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('134d599','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.23<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.23'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.23 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R77.html(HTML)===OLD,'r77 로 되돌리면 v0.49.6.22 (134d599) 와 바이트 같음');
ok(!HG.test((HTML.match(/const V77 = \{[^\n]*/)||[''])[0]),'V77 문구 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:aclCompareOne','doc-app:aclRerun','doc-app:aclTabHtml','doc-app:blCompareOne','doc-app:blView75','doc-app:fdRun','doc-app:fdTabHtml0','doc-app:fdcHtml','doc-app:fdcRun'],'바뀐 함수 = ACL 照合 · FD タブ · FD チェック · B/L 照合 · 표시만');
  eq(added,['doc-core:blLatest77','doc-core:blUnread77'],'새 함수'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainApply|mailDraft\w*|graphMail|lcReadNow\w*|autoSave\w*|saveDo|saveAfter\w*|aclRerunQuiet|blSave|blRecord|blChkSave|lgSave\w*|loadFolder|loadFoldersBatch|refreshFolder75|fdInsAi|fdTbAi)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') · saveAfter · aclRerunQuiet · loadFolder · refreshFolder75 바뀜 0'); }
else ok(false,'134d599 를 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=17&&/^v0\.49\.6\.(2[3-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m17 이상 · tool v0.49.6.23 이상 (v0.49.6.24 = m18)',[MJ.version,MJ.tool]);
  const s6=MJ.sections.find(s=>s.id==='6'); ok(!!s6&&/最新の Draft を読めません/.test(s6.md)&&/ACL 照合 · FD 確認 · FD チェックも/.test(s6.md)&&/読めなかった古い Draft/.test(s6.md),'使い方 6 = 読み直し (ACL · FD も) · 「最新の Draft を読めません」 1 줄'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('(a) blLatest77 · blUnread77');
{ const dn=n=>/OTHER/.test(n)?{excl:'x'}:/MEMO/.test(n)?{kind:'MEMO',rev:/REV/.test(n)?1:0}:/DRAFT/.test(n)?{kind:'DRAFT',rev:/REV2/.test(n)?2:/REV/.test(n)?1:0}:null, L=[{t:'X'}];
  eq(DOC.blUnread77([],dn),null,'후보 0 = null (엔진 「Draft なし」 그대로)');
  eq(DOC.blUnread77([{name:'A_DRAFT.pdf',L:null}],dn).stop.conclusion,'Draft を読めません（1 件）— 開いて目で確認','전부 못 읽음 = R75 글 그대로');
  const s=DOC.blUnread77([{name:'A_DRAFT.pdf',L,mod:'2026-11-10'},{name:'A_DRAFT REV.pdf',L:null,mod:'2026-11-11'}],dn);
  eq([s.stop.verdict,s.stop.conclusion,s.latest],['Draft 読めず','最新の Draft を読めません — 開いて目で確認（A_DRAFT REV.pdf）','A_DRAFT REV.pdf'],'최신 (REV) 못 읽음 · 옛 판 읽음 = 「最新の Draft を読めません」');
  eq(DOC.blUnread77([{name:'A_DRAFT.pdf',L:null,mod:'2026-11-10'},{name:'A_DRAFT REV.pdf',L,mod:'2026-11-11'}],dn),{old:['A_DRAFT.pdf']},'옛 판만 못 읽음 = 판정 (stop 없음) + old');
  eq(DOC.blUnread77([{name:'A_DRAFT.pdf',L},{name:'A_DRAFT REV.pdf',L}],dn),null,'모두 읽음 = null');
  eq(DOC.blUnread77([{name:'A_DRAFT REV.pdf',L,mod:'2026-11-12'},{name:'A_FRT MEMO REV.pdf',L:null,mod:'2026-11-13'}],dn),{old:['A_FRT MEMO REV.pdf']},'DRAFT 가 있으면 최신 = DRAFT 쪽 (엔진과 같음) · MEMO 못 읽음 = 옛 줄');
  eq(DOC.blUnread77([{name:'A_FRT MEMO.pdf',L},{name:'A_FRT MEMO REV.pdf',L:null}],dn).latest,'A_FRT MEMO REV.pdf','DRAFT 없음 = MEMO 의 최신');
  eq(DOC.blUnread77([{name:'A_DRAFT.pdf',L:null,mod:'2026-11-12'},{name:'A_DRAFT (2).pdf',L,mod:'2026-11-10'}],n=>({kind:'DRAFT',rev:0})).latest,'A_DRAFT.pdf','같은 rev = 수정 시각 늦은 쪽이 최신');
  eq(DOC.blUnread77([{name:'A_DRAFT.pdf',L},{name:'A_OTHER_DRAFT.pdf',L:null}],dn),{old:['A_OTHER_DRAFT.pdf']},'외한 후보 (excl) 는 최신으로 안 셈');
  ok(DOC.V75.STOP_RE.test('Draft 読めず'),'LG · ACL の B/L 確認 멈춤 (R75 STOP_RE 그대로)'); }

/* 가짜 세계 (fake.js 의 첫 Invoice · 이름은 fake.js 에서 그대로 꺼냄) */
const WIP='古紙/-. 古紙書類/▲ 書類作成中', IV=X.world().bookings[0].cr49f_invoice_no, FP=WIP+'/'+IV;
const DRAFT=await BF.mkPdf([BF.draftItems({consignee:['TO THE ORDER OF OTHER BANK']})]);
const Bk=(id,key)=>({id, kind:'基本', stage:'BL_DRAFT', pay:/^bl:lc:/.test(key)?'LC':'ALL', scope_type:'all', scope:'ALL', engine_key:key, title_ja:'B/L 基本 '+id, why_ja:'なぜ '+id, example:'', status:'有効', approved_by:'BOSS', approved_at:'2026-11-01'});
const ROWS=[Bk('CP-B56','bl:consignee'),Bk('CP-B67','bl:lc:consignee')];
function mk(noDraft){ const W=X.world(); W.itemBytes={}; const k=W.sp[FP], f=k.find(x=>x.name===IV+'_DRAFT.pdf'); if(noDraft) W.sp[FP]=k.filter(x=>x!==f); else W.itemBytes[f.id]=DRAFT;
  W.masters={checkpoint:ROWS, port_alias:[]}; W.metaId={'古紙/-. AI 活用/MASTER/master_checkpoint.json':'MCP','古紙/-. AI 活用/MASTER/master_port_alias.json':'MPA'};
  W.versions={MCP:[{id:'6.0', by:'boss@example.test', items:ROWS}], MPA:[{id:'2.0', by:'boss@example.test', items:[]}]}; return W; }
const addFile=(W,id,name,mod,bytes)=>{ const f={id,name,file:{},size:10,lastModifiedDateTime:mod||'2026-11-12T00:00:00Z',webUrl:'https://example.test/sp/'+encodeURIComponent(name)}; W.sp[FP]=W.sp[FP].concat([f]); if(bytes) W.itemBytes[id]=bytes; return f; };
const INIT={init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); }};
const OLDF=path.join(os.tmpdir(),'doc_tool_v49622_r77old.html'); if(OLD) fs.writeFileSync(OLDF,OLD);
const txt=(w,id)=>w.document.getElementById(id).textContent;
const open=async(W,h)=>{ const w=await X.page(W,{...INIT, html:h}); await X.until(()=>w.eval('CPS.state')==='ok',20000); await X.until(()=>w.eval("!!(S.folders['"+IV+"']&&S.folders['"+IV+"'].files)"),20000); return w; };
const openBl=async(w)=>{ w.document.getElementById('dtQ').value=IV; w.document.getElementById('dtGo').click();
  await X.until(()=>w.document.getElementById('dtIv').style.display==='flex'&&!!w.document.querySelector('#dtIvTabs button[data-tab="bl"]'));
  w.document.querySelector('#dtIvTabs button[data-tab="bl"]').click(); await X.until(()=>!!w.document.getElementById('dtBlRun')); };
const kids=W=>W.req.filter(u=>/^GET /.test(u)&&decodeURIComponent(u).indexOf('/'+IV+':/children')>=0).length;
const run=async(w,js)=>{ w.__r=undefined; w.eval('Promise.resolve().then(async()=>{ try{ window.__r={ok:await ('+js+')}; }catch(e){ window.__r={err:String(e&&e.message||e)}; } })'); await X.until(()=>w.__r!==undefined,60000); return w.__r; };
/* ACL 照合 = 고른 파일 이름을 readPdf 에서 꺼냄 (그 뒤는 이번 범위 밖) · FD チェック = 고른 PDF id 를 blChkPdf 에서 꺼냄 */
const STUB_ACL="readPdf=async function(t){ throw new Error('PICK:'+t.name); };";
const STUB_FDC="blChkPdf=async function(o){ throw new Error('FDC:'+o.id); };";
const fdcOf=w=>w.eval("JSON.stringify((function(X){ return {err:X.err||'', none:!!X.none, note:X.folderNote||''}; })(S.fdc['"+IV+"']||{}))");

console.log('(b) 화면을 연 뒤 넣은 파일 → ACL 照合 · FD タブ · FD チェック');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.22)';
  /* ACL 照合 — 正式 REV 추가 */
  { const W=mk(false), w=await open(W,h); addFile(W,'iACLR77',IV+'_ACL REV.pdf','2026-11-12T00:00:00Z'); w.eval(STUB_ACL); const r=await run(w,"aclCompareOne('"+IV+"')");
    if(isNew) ok(r.err==='PICK:'+IV+'_ACL REV.pdf',tag+' — ACL 照合 → 새 ACL (REV) 를 고름',r);
    else ok(r.err==='PICK:'+IV+'_ACL.pdf',tag+' — ACL 照合 → 옛 ACL 로 照合 (고친 증상 재현)',r); }
  /* FD タブ — FD 부품 (FD_DATA) 추가 */
  { const W=mk(false), w=await open(W,h); addFile(W,'iFDD77',IV+'_FD_DATA.pdf','2026-11-12T00:00:00Z',DRAFT); await run(w,"fdRun('"+IV+"')");
    const got=W.req.some(u=>/^GET /.test(u)&&u.indexOf('/items/iFDD77/content')>=0);
    if(isNew) ok(got&&w.eval("(S.fdRes['"+IV+"'].res.read||[]).some(x=>x.file==='"+IV+"_FD_DATA.pdf')"),tag+' — FD タブ → 새 FD 부품을 읽음',w.eval("JSON.stringify(S.fdRes['"+IV+"']&&S.fdRes['"+IV+"'].res.read)"));
    else ok(!got,tag+' — FD タブ → 새 부품을 못 봄 (고친 증상 재현)'); }
  /* FD チェック — _FD 추가 */
  { const W=mk(false), w=await open(W,h); addFile(W,'iFD77',IV+'_FD.pdf','2026-11-12T00:00:00Z'); w.eval(STUB_FDC); await run(w,"fdcRun('"+IV+"')"); const o=JSON.parse(fdcOf(w));
    if(isNew) ok(o.err==='FDC:iFD77'&&!o.none&&!o.note,tag+' — FD チェック → 새 _FD 를 고름',o);
    else ok(o.none&&!o.err,tag+' — FD チェック → 「FD がない」 (고친 증상 재현)',o); }
}

console.log('(c) 폴더 다시 읽기 실패 → 옛 목록 + 한 줄');
{ const W=mk(false), w=await open(W,HFILE); delete W.sp[FP]; w.eval("readPdf=async function(t){ window.__pick=t.name; return []; }; scanAiFor=async function(){ return {why:'TEST'}; };");
  const r=await run(w,"aclCompareOne('"+IV+"')"); ok(r.ok&&/フォルダを読み直せませんでした — 前の一覧で照合しています（見つかりません）/.test(r.ok.folderNote||'')&&w.__pick===IV+'_ACL.pdf'&&r.ok.verdict==='読取対象外','ACL 照合 — 옛 목록의 ACL · folderNote · 판정 그대로 (거짓 一致 0)',r);
  ok(w.eval("S.folders['"+IV+"'].files.some(x=>x.name==='"+IV+"_ACL.pdf')"),'옛 목록 그대로 (missing 으로 바꾸지 않음)'); }
{ const W=mk(false), w=await open(W,HFILE); delete W.sp[FP]; w.eval(STUB_FDC); await run(w,"fdcRun('"+IV+"')"); const o=JSON.parse(fdcOf(w));
  ok(/フォルダを読み直せませんでした/.test(o.note)&&o.none,'FD チェック — 옛 목록 (FD 없음 그대로) + folderNote',o); }
{ const W=mk(false), w=await open(W,HFILE); w.eval("delete S.folders['"+IV+"'];"); delete W.sp[FP]; w.eval(STUB_FDC); await run(w,"fdcRun('"+IV+"')"); const o=JSON.parse(fdcOf(w));
  ok(/Invoice フォルダを読めていません（見つかりません）/.test(o.err),'FD チェック — 옛 목록도 없음 = 오류 (빈 결과로 보이지 않음)',o); }
{ const W=mk(false), w=await open(W,HFILE); delete W.sp[FP]; await run(w,"fdRun('"+IV+"')");
  ok(/フォルダを読み直せませんでした/.test(w.eval("S.fdRes['"+IV+"'].folderNote||''")),'FD タブ — folderNote');
  const ws=W.writes.filter(x=>/doc_tool\/fd\//.test(decodeURIComponent(x.url))); const b=ws[0]&&ws[0].body, t2=b&&typeof b.text==='function'?await b.text():String(b||''), rec=t2?JSON.parse(t2):{};
  ok(/フォルダを読み直せませんでした/.test(rec.folderNote||'')&&rec.schema==='fd_result/1'&&!!rec.result,'FD 기록 = folderNote 만 더함 (schema · result 그대로)',Object.keys(rec)); }
{ const W=mk(false), w=await open(W,HFILE); await run(w,"fdRun('"+IV+"')"); const ws=W.writes.filter(x=>/doc_tool\/fd\//.test(decodeURIComponent(x.url))); const b=ws[0]&&ws[0].body, t2=b&&typeof b.text==='function'?await b.text():String(b||''), rec=t2?JSON.parse(t2):{};
  eq(Object.keys(rec),['schema','iv','at','hash','engine','by','result'],'FD 기록 — 다시 읽기 성공 = 칸 옛 그대로 (folderNote 없음)'); }

console.log('(d) B/L 照合 — 최신 Draft 만 못 읽음');
{ const res={};
  for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const W=mk(false), w=await open(W,h); addFile(W,'iREV77',IV+'_DRAFT REV.pdf','2026-11-13T00:00:00Z',null);
    const r=await run(w,"blCompareOne('"+IV+"')"); res[isNew?'n':'o']=r.ok&&r.ok.verdict;
    if(isNew){ eq([r.ok.verdict,r.ok.conclusion,r.ok.candidates,(r.ok.readErrors||[]).map(x=>x.name)],['Draft 読めず','最新の Draft を読めません — 開いて目で確認（'+IV+'_DRAFT REV.pdf）',[IV+'_DRAFT.pdf',IV+'_DRAFT REV.pdf'],[IV+'_DRAFT REV.pdf']],'새 판 — 최신 (REV) 못 읽음 = 「最新の Draft を読めません」 · 기록 candidates · readErrors');
      w.eval("lgPatterns=async()=>({}); DOC.lgCarrier=()=>({key:'TEST', pat:{status:'auto'}}); lgTemplate=async()=>{ throw new Error('TPL_STOP'); };");
      const l=await run(w,"lgPrepare('"+IV+"', function(){})"); ok(l.ok&&/最新の Draft を読めません/.test(l.ok.stop||'')&&/LG を作りません/.test(l.ok.stop),'LG = 멈춤',l);
      w.eval("ivRow=(function(f){ return function(b){ const r=f(b); r.x=r.x||{}; r.x.acl=Object.assign({},r.x.acl||{},{result:r.x.acl&&r.x.acl.result||{items:[]}}); return r; }; })(ivRow); S.blFix={};");
      const a=await run(w,"aclBlFixOne('"+IV+"')"); ok(a.ok&&a.ok.ok===false&&a.ok.why==='Draft 読めず','ACL の B/L 確認 = 쓰지 않음',a); }
    else ok(r.ok&&r.ok.verdict!=='Draft 読めず'&&r.ok.verdict!=='Draft なし'&&r.ok.file===IV+'_DRAFT.pdf','되돌린 판 — 옛 판 (DRAFT) 으로 판정 (고친 증상 재현)',r.ok&&[r.ok.verdict,r.ok.file]); }
  ok(res.n==='Draft 読めず'&&(!OLD||(!!res.o&&res.o!=='Draft 読めず')),'판정 바뀜 = 「옛 판 판정 → 読めず」 만 (✓ 쪽 0)',res); }
{ /* 화면 — 黄 · 후보 1 줄 · Draft OK 버튼 0 */
  const W=mk(false), w=await open(W,HFILE); addFile(W,'iREV77',IV+'_DRAFT REV.pdf','2026-11-13T00:00:00Z',null); await openBl(w);
  w.document.getElementById('dtBlRun').click(); await X.until(()=>/照合しました|照合できません/.test(txt(w,'dtIvBody')),30000); const t=txt(w,'dtIvBody');
  ok(/照合しました \(Draft 読めず\)/.test(t)&&t.indexOf('最新の Draft を読めません — 開いて目で確認（'+IV+'_DRAFT REV.pdf）')>=0,'화면 — 결론 「最新の Draft を読めません」',t.slice(0,300));
  ok(!!w.document.querySelector('#dtIvBody .av-concl.av-read')&&!w.document.getElementById('dtBlOk')&&!w.document.getElementById('dtBlFix'),'黄 (av-read) · Draft OK · 訂正依頼 버튼 없음');
  ok(t.indexOf('Draft の候補: '+IV+'_DRAFT.pdf · '+IV+'_DRAFT REV.pdf')>=0,'후보 1 줄'); }
{ /* 옛 판만 못 읽음 = 판정 그대로 + 한 줄 */
  const W=mk(true), w=await open(W,HFILE); addFile(W,'iOLD77',IV+'_DRAFT.pdf','2026-11-12T00:00:00Z',null); addFile(W,'iREV77',IV+'_DRAFT REV.pdf','2026-11-13T00:00:00Z',DRAFT); await openBl(w);
  w.document.getElementById('dtBlRun').click(); await X.until(()=>/照合しました|照合できません/.test(txt(w,'dtIvBody')),30000); const t=txt(w,'dtIvBody'), r=w.eval("S.blRes['"+IV+"'].res");
  ok(r.verdict!=='Draft 読めず'&&r.verdict!=='Draft なし'&&r.file===IV+'_DRAFT REV.pdf'&&JSON.stringify(r.oldUnread)===JSON.stringify([IV+'_DRAFT.pdf']),'옛 판만 못 읽음 = 최신 (REV) 으로 판정 + oldUnread',[r.verdict,r.file,r.oldUnread]);
  ok(t.indexOf('読めなかった古い Draft 1 件（'+IV+'_DRAFT.pdf）')>=0,'결론 아래 「読めなかった古い Draft 1 件」',t.slice(0,400));
  const ws=W.writes.filter(x=>/doc_tool\/bl\//.test(decodeURIComponent(x.url))); const b=ws[0]&&ws[0].body, t2=b&&typeof b.text==='function'?await b.text():'', rec=t2?JSON.parse(t2):{};
  eq(rec.result&&rec.result.oldUnread,[IV+'_DRAFT.pdf'],'기록 result 에 oldUnread'); ok(!HG.test(t2),'기록 한글 0'); }
{ const W=mk(true), w=await open(W,HFILE); const r=await run(w,"blCompareOne('"+IV+"')"); eq([r.ok&&r.ok.verdict,r.ok&&r.ok.candidates,r.ok&&r.ok.oldUnread],['Draft なし',[],undefined],'후보 0 = 「Draft なし」 그대로'); }
{ const W=mk(false), w=await open(W,HFILE); const r=await run(w,"blCompareOne('"+IV+"')"); ok(r.ok&&r.ok.verdict!=='Draft 読めず'&&r.ok.oldUnread===undefined&&JSON.stringify(r.ok.readErrors)==='[]','모두 읽음 = 판정 그대로 · oldUnread 없음',r.ok&&[r.ok.verdict,r.ok.oldUnread]); }

console.log('(e) 같은 Invoice 동시 → 폴더 GET 1 번');
{ const W=mk(false), w=await open(W,HFILE); w.eval(STUB_ACL+STUB_FDC); const k0=kids(W); await run(w,"Promise.all([aclCompareOne('"+IV+"').catch(e=>e.message), fdcRun('"+IV+"'), refreshFolder75('"+IV+"')])"); eq(kids(W)-k0,1,'ACL 照合 · FD チェック · 다시 읽기 동시 = GET 1');
  const k1=kids(W); await run(w,"aclCompareOne('"+IV+"').catch(e=>e.message)"); eq(kids(W)-k1,1,'끝난 뒤 다시 = 또 읽음 (시간 기억 없음)'); }

try{ fs.unlinkSync(OLDF); }catch(e){}
console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS ('+pass+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL (예외)',e&&e.stack||e); process.exit(1); });
