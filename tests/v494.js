/* v0.49.4 시험 (지시서 D-00 R24G · REQ-11 보완) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v494.js [html]
   通関 탭 왼쪽 서류 = Invoice 폴더 직하 + 通関/ (NAME.CUSTOMS_DIR) — (a) 通関/ 만 (b) 직하만 (c) 둘 다 = 通関/ 우선 (d) 합본 {IV}_IV_PL_SI = 1 개 「IV · PL · S/I」
   (e) OLD 등 다른 하위 폴더 = 제외 (f) ED 가 직하에 있어 一覧 읽기에서 通関/ 를 안 읽은 폴더 = 通関 탭을 열 때만 GET 1 번 · 판정용 S.folders 그대로 (g) K3 · K4 · K6
   함수 비교 (v0.49.3 304961c ↔ 지금) · 쓰기 함수 바뀜 0 · r24g 로 되돌리면 v0.49.3 과 바이트 같음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24h').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.4.1 (R24H): R24H 바뀜 되돌린 꼴 */
const X=require('./fake'), R=require('./r24g'), PR=require('./acl_fx/pdfread');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','304961c:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.4<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.4'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.4 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.3 + R24G 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.3 304961c ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['customsDocs','dvAfter','dvDocsFor'],'바뀐 함수 = customsDocs (고르기) · dvDocsFor · dvAfter (表示) 만');
  eq(added,['cuSubLoad','cuSubNeed'],'새 함수 = cuSubNeed · cuSubLoad (通関/ 읽기 · GET 만)'); eq(gone,[],'없어진 함수 0');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','ptMergeTsAuto','saveLog','askPut','urgentPut','improvePut','insHoldPut','insHoldSave','aclRerun'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · ptSave · ptAutoRun · 下書き · 자동 저장 · askPut · insHoldPut …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  ok(['judgeIv','ivTabHtml','folderFromChildren','loadFolder','loadFoldersBatch','spChildren','edAt','tsAutoOk','customsKinds','dvBindRows','dvItemDoc'].every(k=>A[k]===undefined||A[k]===B[k]),'판정 (judgeIv) · 폴더 읽기 (folderFromChildren · loadFolder · loadFoldersBatch) · 오른쪽 (ivTabHtml) · ED 자동 (edAt · tsAutoOk) · 이름 규칙 (customsKinds) 문자 그대로');
  const d0=A.dvDocsFor.split('\n'), d1=B.dvDocsFor.split('\n'), nl=d1.filter(l=>d0.indexOf(l)<0), gl=d0.filter(l=>d1.indexOf(l)<0);
  ok(gl.length===1&&/tab==='customs'/.test(gl[0])&&nl.length===2&&nl.every(l=>/customs|customsDocs/.test(l)),'dvDocsFor = 通関 줄만 바뀜 (acl · bl · fd 줄 그대로)',{gl,nl});
  ok(/NAME\.CUSTOMS = |CUSTOMS:  \/_\(\?:IV_PL_SI/.test(HTML)&&OLD.indexOf("    CUSTOMS_DIR: /^(?:通関|つうかん)$/,")>=0&&HTML.indexOf("    CUSTOMS_DIR: /^(?:通関|つうかん)$/,")>=0,'이름 규칙 NAME.CUSTOMS · CUSTOMS_DIR 그대로 (새 정규식 0)');
  ok(!HG.test(JSON.stringify(DOC.V494)),'V494 글자 한글 0'); }
else ok(false,'git 기록 없음 (304961c)');

const F=(name,mod,sub,id)=>({id:id||('id-'+(sub?sub+'/':'')+name), name, lastModified:mod||'2026-12-01T00:00:00Z', sub});
const L=r=>r.map(x=>x.label);
console.log('DOC.customsDocs — 通関/ 하위 폴더도');
eq(L(DOC.customsDocs([F('TEST2611-01_IV_PL_SI.pdf','', '通関'),F('TEST2611-01_ED.pdf')])),['IV · PL · S/I · 通関/TEST2611-01_IV_PL_SI.pdf'],'(a)(d) 通関/ 만 · 합본 = 1 개 「IV · PL · S/I」');
eq(L(DOC.customsDocs([F('TEST2611-01_IV.pdf'),F('TEST2611-01_PL.pdf'),F('TEST2611-01_SI.pdf')])),['IV · TEST2611-01_IV.pdf','PL · TEST2611-01_PL.pdf','S/I · TEST2611-01_SI.pdf'],'(b) 직하만 = v0.49.3 과 같음');
eq(L(DOC.customsDocs([F('TEST2611-01_IV_PL_SI REV.pdf','2026-12-05T00:00:00Z'),F('TEST2611-01_IV_PL_SI.pdf','2026-12-01T00:00:00Z','通関')])),['IV · PL · S/I · 通関/TEST2611-01_IV_PL_SI.pdf'],'(c) 둘 다 = 通関/ 우선 (직하가 REV · 새 것이어도 · 보낸 것 = 확정본)');
eq(L(DOC.customsDocs([F('TEST2611-01_IV_PL_SI.pdf','', '通関'),F('TEST2611-01_SI REV.pdf','2026-12-02T00:00:00Z','通関'),F('TEST2611-01_SI REV2.pdf','2026-12-03T00:00:00Z')])),['IV · PL · 通関/TEST2611-01_IV_PL_SI.pdf','S/I · 通関/TEST2611-01_SI REV.pdf'],'(c) 通関/ 안에서는 REV 우선 · 직하 REV2 보다 通関/ 먼저');
eq(L(DOC.customsDocs([F('TEST2611-01_IV_PL.pdf','', '通関'),F('TEST2611-01_SI.pdf')])),['IV · PL · 通関/TEST2611-01_IV_PL.pdf','S/I · TEST2611-01_SI.pdf'],'(c) 通関/ 에 없는 종류 = 직하 것');
eq(L(DOC.customsDocs([F('TEST2611-01_IV_PL_SI.pdf','', 'OLD'),F('TEST2611-01_SI.pdf','', 'TEST2611-01'),F('TEST2611-01_PL.pdf')])),['PL · TEST2611-01_PL.pdf'],'(e) OLD · Invoice 번호 폴더 등 다른 하위 폴더 = 제외 그대로');
eq(L(DOC.customsDocs([F('TEST2611-01_IV.pdf','', 'つうかん')])),['IV · つうかん/TEST2611-01_IV.pdf'],'CUSTOMS_DIR 「つうかん」 도');
eq(DOC.customsDocs([F('TEST2611-01_ACL.pdf','', '通関'),F('TEST2611-01_IV.xlsx','', '通関'),F('TEST2611-01_ED.pdf')]),[],'通関/ 안이라도 PDF 아님 · 다른 서류 = 0');
{ const r=DOC.customsDocs([F('TEST2611-01_IV.pdf','2026-12-01T00:00:00Z','通関','same'),F('TEST2611-01_PL.pdf','', '通関')]); ok(r.length===2&&r[0].f.id==='same','같은 id = 1 번',r.map(x=>x.f.id)); }

/* 화면 (가짜 세계 — IVA = {IV}_ED.pdf 가 직하에 있음 → 一覧 읽기에서 通関/ 를 읽지 않음 · 번호는 fake.js 에서 읽음) */
const BK0=X.world().bookings, IVA=BK0[0].cr49f_invoice_no;
const WIP='古紙/-. 古紙書類/▲ 書類作成中';
const fl=(arr,n,id,mod)=>arr.push({id:id||('i'+n), name:n, file:{}, size:10, lastModifiedDateTime:mod||'2026-12-01T05:00:00Z', webUrl:'https://example.test/sp/'+n});
const INIT={init:w=>{ w.pdfjsLib=PR.pdfjsForWindow(); }};
const openTab=async(w,iv,tab)=>{ w.eval("openIv('"+iv+"','"+tab+"')"); await X.until(()=>w.eval('S.curTab')===tab&&!!w.document.getElementById('dtIvBody'),15000); await X.sleep(150); };
const opts=d=>{ const s=d.querySelector('.dv-split .dv-left #dtDV .dv-sel'); if(s) return [...s.options].map(o=>o.textContent); const n=d.querySelector('.dv-split .dv-left #dtDV .dv-name'); return n?[n.textContent]:null; };   /* 1 개 = 고르기 칸 없이 이름 */
const counted=(W,p)=>{ let n=0, v=W.sp[p]; Object.defineProperty(W.sp,p,{get(){ n++; return v; }, set(x){ v=x; }, enumerable:true, configurable:true}); return ()=>n; };

console.log('화면 — ED 있는 폴더 (通関/ = 탭을 열 때만 읽음)');
{ const W=X.world(), top=W.sp[WIP+'/'+IVA]; ok(top.some(f=>/_ED\.pdf$/.test(f.name)),'가짜 세계: '+IVA+' 직하에 ED');
  top.push({id:'f-cu', name:'通関', folder:{childCount:2}}); top.push({id:'f-old', name:'OLD', folder:{childCount:1}}); fl(top, IVA+'_IV_PL.pdf');
  const cu=W.sp[WIP+'/'+IVA+'/通関']=[]; fl(cu, IVA+'_IV_PL_SI.pdf','c1'); fl(cu, IVA+'_SI REV.pdf','c2','2026-12-02T05:00:00Z');
  const old=W.sp[WIP+'/'+IVA+'/OLD']=[]; fl(old, IVA+'_IV_PL_SI REV9.pdf','o1');
  const nCu=counted(W,WIP+'/'+IVA+'/通関'), nOld=counted(W,WIP+'/'+IVA+'/OLD');
  const w=await X.page(W,{...INIT, ls:{doc_tool_who:'all'}}), d=w.document; await X.sleep(400);
  ok(nCu()===0,'一覧 읽기 = 通関/ GET 0 (ED 있음 · 지금처럼)',nCu());
  ok(w.eval("JSON.stringify(cuSubNeed('"+IVA+"'))")==='["通関"]','cuSubNeed = 通関 (아직 안 읽음)');
  const files0=w.eval("JSON.stringify(S.folders['"+IVA+"'].files)");
  await openTab(w,IVA,'customs'); await X.until(()=>(opts(d)||[]).length>0,8000).catch(()=>{}); await X.sleep(100);
  eq(opts(d),['IV · PL · 通関/'+IVA+'_IV_PL_SI.pdf','S/I · 通関/'+IVA+'_SI REV.pdf'],'(f) 通関 탭 = 通関/ 의 합본 (IV · PL) + S/I REV · 직하 _IV_PL 보다 通関/ 먼저');
  ok(nCu()===1&&nOld()===0,'通関/ GET 1 번 · OLD GET 0',{cu:nCu(), old:nOld()});
  ok(w.eval("JSON.stringify(S.folders['"+IVA+"'].files)")===files0,'판정용 S.folders 그대로 (通関/ 파일을 넣지 않음 → 通関 · ACL 판정 바뀜 0)');
  ok(!d.querySelector('.dv-split.dv-empty'),'서류 있음 = dv-empty 아님');
  await openTab(w,IVA,'acl'); await openTab(w,IVA,'customs'); await X.sleep(150);
  ok(nCu()===1&&(opts(d)||[]).length===2,'탭을 다시 열어도 GET 더 0 (1 Invoice 1 번)',nCu());
  ok(W.writes.filter(x=>/PUT|POST|PATCH|DELETE/.test(x.method)).length===0,'쓰기 0 (읽기 · 표시만)',W.writes.map(x=>x.method+' '+decodeURIComponent(x.url)).slice(0,3));
  const t=d.getElementById('dtIvBody'); ok(!HG.test(t.textContent),'K4 한글 0'); ok(!/font-size:(?:[0-9]|1[01])(?:\.\d+)?px/.test(t.innerHTML),'K6 12 px 미만 0');
  ok(!/undefined|null|\[object|\{"/.test(t.textContent),'K3 JSON · 내부 글자 0'); w.close(); }

console.log('화면 — ED 없는 폴더 (通関/ = 一覧 읽기에서 이미 읽음 · 더 읽지 않음)');
{ const W=X.world(), top=W.sp[WIP+'/'+IVA]=W.sp[WIP+'/'+IVA].filter(f=>!/_ED\.pdf$/.test(f.name));
  top.push({id:'f-cu', name:'通関', folder:{childCount:1}}); const cu=W.sp[WIP+'/'+IVA+'/通関']=[]; fl(cu, IVA+'_IV_PL_SI.pdf','c1');
  const nCu=counted(W,WIP+'/'+IVA+'/通関');
  const w=await X.page(W,{...INIT, ls:{doc_tool_who:'all'}}), d=w.document; await openTab(w,IVA,'customs'); await X.sleep(300);
  eq(opts(d),['IV · PL · S/I · 通関/'+IVA+'_IV_PL_SI.pdf'],'(a)(d) 通関/ 만 · 합본 1 개');
  ok(nCu()===1&&w.eval("JSON.stringify(cuSubNeed('"+IVA+"'))")==='[]','通関/ GET = 一覧 읽기 1 번뿐 (탭에서 더 0)',nCu()); w.close(); }

console.log('화면 — 서류 없음 · 읽는 동안 글');
{ const W=X.world(); const w=await X.page(W,{...INIT, ls:{doc_tool_who:'all'}}), d=w.document; await openTab(w,IVA,'customs'); await X.sleep(150);
  const m=d.querySelector('#dtDV .dv-msg'); ok(m&&m.textContent===DOC.V492.EMPTY&&!!d.querySelector('.dv-split.dv-empty'),'通関/ 없음 · 서류 없음 = 「IV · PL · S/I の PDF がフォルダにありません」 (v0.49.3 그대로)',m&&m.textContent);
  ok(w.eval('Object.keys(CU_SUB).length')===0,'通関/ 없는 폴더 = 읽기 0'); w.close(); }
ok(DOC.V494.LOADING==='通関フォルダを読み込み中…'&&/cuSubNeed\(r\.iv\)\.length&&!CU_SUB\[r\.iv\]\?DOC\.V494\.LOADING:DOC\.V492\.EMPTY/.test(HTML),'通関/ 읽기 전 (서류 0) = 「通関フォルダを読み込み中…」 → 읽은 뒤 다시 그림');

console.log((fail?'❌':'✅')+' v494 '+pass+' / '+fail); if(fail) process.exitCode=1;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
