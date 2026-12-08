/* v0.49.2 시험 (지시서 D-00 R24E · REQ-11 · 결정 #38) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v492.js [html]
   Part ①: 通関 탭 왼쪽 서류 (IV · PL · S/I) — (a) 셋 = 3 개 · 순서 (b) REV 우선 (c) 없음 = 안내 · dv-empty (d) ACL · B/L · FD 탭 바뀜 0 (e) K1 ~ K6
   Part ②: 輸出許可 (ED) → PORTAL 「通関依頼済」 자동 — (a) ED + 항목 없음 = 켬 · at = ED 시각 · by 自動（輸出許可） (b) 이미 켜짐 = 0 (c) 사람이 끔 = 0
     (d) ED 없음 = 0 (e) ED_NOT 이름 = 0 (f) 試験モード = TEST_PATH 만 (g) eTag 충돌 = 다시 읽고 1 번 (h) 관리자 끔 = 0
   함수 비교 (v0.49.1 0480328 ↔ 지금) · 쓰기 함수 = 허용 (ptAutoRun) 만 · r24e 로 되돌리면 v0.49.1 과 바이트 같음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24f').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.3 (R24F): R24F 바뀜 되돌린 꼴 */
{ const _pg=require('./fake').page; require('./fake').page=(W,o)=>_pg(W,Object.assign({html:require('./r24f').tmp()},o||{})); }   /* v0.49.3 (R24F): 화면 시험도 되돌린 꼴 */
const X=require('./fake'), R=require('./r24e'), PR=require('./acl_fx/pdfread');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','0480328:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.2<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.2'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.2 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.1 + R24E 허용 바뀜뿐 (되돌리면 바이트 같음)');

const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
{ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['dvAfter','dvDocsFor','ptAutoHtml','ptAutoRun'],'바뀐 함수 = dvAfter · dvDocsFor (表示) · ptAutoRun (허용 #38) · ptAutoHtml (관리자 표 글자)');
  eq(added,['customsDocs','customsKinds','edAt','ptMergeTsAuto','tsAutoOk'],'새 함수 = customsKinds · customsDocs · edAt · tsAutoOk · ptMergeTsAuto');
  eq(gone,[],'없어진 함수 0');
  const WR=Object.keys(A).filter(k=>/^(siWrite|dvWrite|spPut|guard|chainUpdate|chainApply|stateWrite|ptSave|ptMerge|saveDo|saveLog|autoSave|autoRecord|draft|mailDraft|createDraft|aclAutoDraft|askPut|urgentPut|improvePut|insHoldPut|insHoldSave|blChkSave|graphMail|mail30|siExecute)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · ptSave · ptSaveTs · ptMergeTs · 下書き · 자동 저장 · askPut · insHoldPut …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  ok(['judgeIv','ivTabHtml','aclTabHtml','blTabHtml','fdTabHtml','dvBindRows','dvItemDoc'].every(k=>A[k]===undefined||A[k]===B[k]),'판정 (judgeIv) · 오른쪽 通関 내용 (ivTabHtml) · 다른 탭 · 줄 누르기 문자 그대로');
  const d0=A.dvDocsFor.split('\n'), d1=B.dvDocsFor.split('\n'); ok(d1.length===d0.length+1&&d1.filter(l=>d0.indexOf(l)<0).length===1&&/tab==='customs'/.test(d1.filter(l=>d0.indexOf(l)<0)[0]),'(d) dvDocsFor = 通関 1 줄 더함뿐 (acl · bl · fd 줄 그대로)');
  ok(/const DV_TABS = \{acl:1, bl:1, fd:1, customs:1\};/.test(HTML),'DV_TABS = acl · bl · fd + customs');
  ok(HG.test(JSON.stringify(DOC.V492))===false,'V492 글자 한글 0 (화면 = 일본어)'); }

const F=(name,mod,sub)=>({id:'id-'+name, name, lastModified:mod||'2026-12-01T00:00:00Z', sub});
console.log('Part ① 通関 탭 서류 고르기 (DOC.customsDocs · 이름 규칙 = NAME.CUSTOMS 1 곳)');
{ const r=DOC.customsDocs([F('TEST2611-01_SI.pdf'),F('TEST2611-01_ACL.pdf'),F('TEST2611-01_PL.pdf'),F('TEST2611-01_IV.pdf'),F('TEST2611-01_ED.pdf')]);
  eq(r.map(x=>x.label),['IV · TEST2611-01_IV.pdf','PL · TEST2611-01_PL.pdf','S/I · TEST2611-01_SI.pdf'],'(a) IV · PL · S/I 셋 = 3 개 · 이 순서 · label = 「IV · 이름」'); }
{ const r=DOC.customsDocs([F('TEST2611-01_IV.pdf','2026-12-03T00:00:00Z'),F('TEST2611-01_IV_REV.pdf','2026-12-01T00:00:00Z'),F('TEST2611-01_IV REV2.pdf','2026-12-02T00:00:00Z'),F('TEST2611-01_PL.pdf','2026-12-01T00:00:00Z'),F('TEST2611-01_PL_REV.pdf','2026-11-30T00:00:00Z')]);
  eq(r.map(x=>x.f.name),['TEST2611-01_IV REV2.pdf','TEST2611-01_PL_REV.pdf'],'(b) REV 우선 (REV2 > REV > 없음 · 시각보다 REV 먼저)'); }
{ const r=DOC.customsDocs([F('TEST2611-01_IV.pdf','2026-12-01T00:00:00Z'),F('TEST2611-01_IV.pdf'.replace('.pdf','_copy.pdf')),F('TEST2611-01_SI.pdf','2026-12-01T00:00:00Z'),Object.assign(F('TEST2611-01_SI.pdf','2026-12-05T00:00:00Z'),{id:'id-si2'})]);
  ok(r.length===2&&r[1].f.id==='id-si2','(b) 같은 REV = 새 것',r.map(x=>x.f.id)); }
{ const r=DOC.customsDocs([F('TEST2611-01_IV_PL_SI.pdf'),F('TEST2611-01_PL_REV.pdf')]);
  eq(r.map(x=>x.label),['IV · S/I · TEST2611-01_IV_PL_SI.pdf','PL · TEST2611-01_PL_REV.pdf'],'묶음 {IV}_IV_PL_SI = 한 번 (IV · S/I) · PL = REV 따로'); }
{ eq(DOC.customsDocs([F('TEST2611-01_SI.pdf','', '通関'),F('TEST2611-01_IV.xlsx'),F('TEST2611-01_ACL.pdf'),F('TEST2611-01_ED.pdf')]),[],'(c) 하위 폴더 · PDF 아님 · 다른 서류 = 0 개');
  eq(DOC.customsKinds('X_IV,PL.pdf'),{kinds:['IV','PL'],rev:0},'「_IV,PL」 = IV · PL'); eq(DOC.customsKinds('X_SI_REV3.pdf'),{kinds:['SI'],rev:3},'REV3 = 3'); ok(DOC.customsKinds('X_INVOICE.pdf')===null,'「INVOICE」 = NAME.CUSTOMS 에 없음 (규칙 그대로 · 보고)'); }

console.log('Part ② 輸出許可 → 通関依頼済 (DOC 부품)');
{ const ED=[F('TEST2611-01_ED REV.pdf','2026-12-02T01:00:00Z'),F('TEST2611-01_ED.pdf','2026-12-01T03:00:00Z'),F('TEST2611-01_ED.pdf','2026-11-01T00:00:00Z','通関')];
  eq(DOC.edAt(ED),'2026-12-01T03:00:00Z','edAt = 직하 ED 중 가장 이른 시각 (하위 폴더 제외)'); eq(DOC.edAt([F('TEST2611-01_ED_再輸入.pdf')]),'','(e) ED_NOT 이름 (再輸入) = 시각 없음');
  const now='2026-12-08T09:00:00.000Z', base=JSON.stringify({last_updated:'x', shipping:{'TEST2611-01':{dep:'未'}}, records:{'TEST2611-02':{tsukan_irai:true, tsukan_status:'ED未', updated_by:'SAMPLE STAFF'}}},null,2);
  const M=DOC.ptMergeTsAuto(base,'TEST2611-01','2026-12-01T03:00:00Z',now), e=M.entry;
  ok(M.changed&&e.tsukan_irai===true&&e.tsukan_irai_at==='2026-12-01T03:00:00Z'&&e.tsukan_irai_off_at===''&&e.tsukan_status==='ED未'&&e.updated_by==='自動（輸出許可）'&&e.updated_at===now,'(a) 항목 없음 → 켬 · at = ED 시각 · 状態 ED未 · by 自動（輸出許可）',e);
  ok(JSON.parse(M.text).shipping['TEST2611-01'].dep==='未'&&JSON.parse(M.text).records['TEST2611-02'].updated_by==='SAMPLE STAFF'&&M.text===JSON.stringify(M.obj,null,2),'다른 Invoice · shipping 그대로 · PORTAL 과 같은 글 모양');
  ok(DOC.ptMergeTsAuto(base,'TEST2611-01','',now).entry.tsukan_irai_at===now,'ED 시각 없음 = 지금');
  ok(!DOC.ptMergeTsAuto(base,'TEST2611-02','2026-12-01T03:00:00Z',now).changed,'(b) 이미 켜짐 = 변경 0');
  const off=JSON.stringify({records:{'TEST2611-01':{tsukan_irai:false, tsukan_irai_off_at:'2026-12-05T00:00:00Z', tsukan_status:'未', updated_by:'SAMPLE STAFF'}}});
  ok(!DOC.ptMergeTsAuto(off,'TEST2611-01','2026-12-01T03:00:00Z',now).changed&&!DOC.tsAutoOk(true,JSON.parse(off).records['TEST2611-01']),'(c) 사람이 끔 (off_at + 사람 이름) = 다시 켜지 않음');
  ok(DOC.tsAutoOk(true,{tsukan_irai:false, tsukan_status:'未'})&&DOC.tsAutoOk(true,null),'켜짐 아님 · 끈 기록 없음 = 켬');
  ok(!DOC.tsAutoOk(false,null)&&!DOC.tsAutoOk(undefined,null),'(d) ED 없음 (permit 아님) = 0');
  const st=DOC.ptMergeTsAuto(JSON.stringify({records:{'TEST2611-01':{tsukan_irai:false, tsukan_status:'済'}}}),'TEST2611-01','',now).entry; ok(st.tsukan_status==='済','状態 이 다른 값 = 그대로 (「ED済」 로 올리지 않음)'); }

/* 화면 · 자동 쓰기 (가짜 세계 — IVA · IVB = {IV}_ED.pdf 있음 · IVA2 = 폴더 없음 · 번호는 fake.js 에서 읽음) */
const BK0=X.world().bookings, IVA=BK0[0].cr49f_invoice_no, IVA2=BK0[1].cr49f_invoice_no, IVB=BK0[2].cr49f_invoice_no, IVC=BK0[3].cr49f_invoice_no;
const PT='古紙/-. AI 活用/PORTAL/clearance_status.json', PTT='古紙/-. AI 活用/D-00/doc_tool/save_test/clearance_status_test.json', WIP='古紙/-. 古紙書類/▲ 書類作成中';
const pj=(rec)=>JSON.stringify({last_updated:'2026-12-01T00:00:00.000Z', shipping:{}, records:rec||{}},null,2);
const ptW=W=>W.writes.filter(x=>decodeURIComponent(x.url).indexOf('PORTAL/clearance_status.json')>=0), ptT=W=>W.writes.filter(x=>decodeURIComponent(x.url).indexOf('clearance_status_test.json')>=0);
const recOf=(W,p,iv)=>(JSON.parse(W.content[p]).records||{})[iv];
const fl=(W,iv,n)=>{ W.sp[WIP+'/'+iv].push({id:'i'+n, name:n, file:{}, size:10, lastModifiedDateTime:'2026-12-01T05:00:00Z', webUrl:'https://example.test/sp/'+n}); };

console.log('Part ② 화면 — ptAutoRun (가짜 PORTAL)');
{ const W=X.world(); W.content[PT]=pj({[IVB]:{tsukan_irai:false, tsukan_irai_off_at:'2026-12-05T00:00:00Z', tsukan_status:'未', updated_by:'SAMPLE STAFF'}});
  W.sp[WIP+('/'+IVA)][0].lastModifiedDateTime='2026-12-01T03:00:00Z';
  const w=await X.page(W,{ptauto:true, ls:{doc_tool_who:'all'}}); await X.until(()=>w.eval('S.ptAuto')&&ptW(W).length>0, 8000).catch(()=>{});
  const a=recOf(W,PT,(IVA)), c=recOf(W,PT,(IVB));
  ok(a&&a.tsukan_irai===true&&a.tsukan_irai_at==='2026-12-01T03:00:00Z'&&a.updated_by==='自動（輸出許可）'&&a.tsukan_status==='ED未','(a) ED + 항목 없음 → 켬 · at = ED 파일 시각 · by 自動（輸出許可）',a);
  ok(c&&c.tsukan_irai===false&&c.updated_by==='SAMPLE STAFF',('(c) 사람이 끈 '+IVB+' = 그대로'),c);
  ok(!recOf(W,PT,(IVA2))&&!recOf(W,PT,(IVC)),'(d) ED 없음 (폴더 없음) = 항목 0');
  ok(ptW(W).length===1&&ptT(W).length===0,'PUT 1 번 (eTag · 한 번에)',ptW(W).length);
  const A=w.eval('S.ptAuto'); ok(A.changes.some(x=>x.field==='tsukan_irai'&&x.iv===IVA)&&A.written>=1,'「今日の自動」 기록 (S.ptAuto) 에 通関依頼済',A);
  w.eval("S.me.admin=true"); ok(/通関依頼済 の自動/.test(w.eval('ptAutoHtml()'))&&new RegExp(IVA+'</td><td>通関依頼済</td><td>未 → 済').test(w.eval('ptAutoHtml()')),'관리자 표 = 「通関依頼済 · 未 → 済」');
  ptW(W).length=0; W.writes.length=0; await w.eval('ptAutoRun()'); ok(ptW(W).length===0,'(b) 다시 돌려도 = 이미 켜짐 → 쓰기 0'); w.close(); }
{ const W=X.world(); W.content[PT]=pj({}); W.sp[WIP+('/'+IVA)]=W.sp[WIP+('/'+IVA)].filter(f=>!/_ED\.pdf$/.test(f.name)); fl(W,(IVA),(IVA+'_ED_再輸入.pdf'));
  W.sp[WIP+('/'+IVB)]=W.sp[WIP+('/'+IVB)].filter(f=>!/_ED\.pdf$/.test(f.name));
  const w=await X.page(W,{ptauto:true, ls:{doc_tool_who:'all'}}); await X.sleep(300); await w.eval('ptAutoRun()');
  ok(!recOf(W,PT,IVA)&&!(w.eval('S.ptAuto').changes||[]).some(x=>x.field==='tsukan_irai'),'(e) ED_NOT 이름 (再輸入) 만 = 0'); w.close(); }
{ const W=X.world(); W.content[PT]=pj({}); W.content[PTT]=pj({}); W.staff.find(s=>s.email==='tester@example.test').portal_admin=true;
  const w=await X.page(W,{ptauto:true, ls:{doc_tool_who:'all', doc_tool_save_test:'1'}}); await X.until(()=>ptT(W).length>0, 8000).catch(()=>{});
  ok(ptT(W).length>=1&&ptW(W).length===0&&recOf(W,PTT,(IVA))&&recOf(W,PTT,(IVA)).tsukan_irai===true&&!recOf(W,PT,(IVA)),'(f) 試験モード = TEST_PATH 만 (PORTAL 0)'); w.close(); }
{ const W=X.world(); W.content[PT]=pj({}); let n=0; W.beforePut=async p=>{ if(p===PT&&!n++){ const o=JSON.parse(W.content[p]); o.records[(IVC)]={tsukan_irai:true, updated_by:'SAMPLE STAFF'}; W.content[p]=JSON.stringify(o,null,2); W.etag[p]='"other"'; } };
  const w=await X.page(W,{ptauto:true, ls:{doc_tool_who:'all'}}); await X.until(()=>(W.puts412||0)>=1&&ptW(W).length>=2, 8000).catch(()=>{}); await X.sleep(50);
  ok(W.puts412===1&&ptW(W).length===2&&recOf(W,PT,(IVA)).tsukan_irai===true&&recOf(W,PT,(IVC)).updated_by==='SAMPLE STAFF','(g) eTag 충돌 412 → 다시 읽고 1 번 (남의 변경 그대로)',{p412:W.puts412, n:ptW(W).length}); w.close(); }
{ const W=X.world(); W.content[PT]=pj({}); const w=await X.page(W,{ls:{doc_tool_who:'all'}}); await X.sleep(300); await w.eval('ptAutoRun()');
  const A=w.eval('S.ptAuto'); ok(ptW(W).length===0&&A.off===true&&A.changes.some(x=>x.field==='tsukan_irai'),'(h) 관리자 끔 = 쓰기 0 (후보만)'); w.close(); }
{ const W=X.world(); W.content[PT]=pj({}); const w=await X.page(W,{ptauto:true, ls:{doc_tool_who:'all', doc_tool_pt_auto_max:'1'}}); await X.sleep(500);
  ok(ptW(W).length===1&&w.eval('S.ptAuto').changes.length===1,'상한 (doc_tool_pt_auto_max = 1) = 1 건만'); w.close(); }

console.log('Part ① 화면 — 通関 탭 (jsdom)');
const INIT={init:w=>{ w.pdfjsLib=PR.pdfjsForWindow(); }};
const openTab=async(w,iv,tab)=>{ w.eval("openIv('"+iv+"','"+tab+"')"); await X.until(()=>w.eval('S.curTab')===tab&&!!w.document.getElementById('dtIvBody'),15000); await X.sleep(150); };
{ const W=X.world(); [(IVA+'_SI.pdf'),(IVA+'_PL.pdf'),(IVA+'_IV.pdf'),(IVA+'_IV_REV.pdf')].forEach((n,i)=>fl(W,(IVA),n));
  const w=await X.page(W,{...INIT, ls:{doc_tool_who:'all'}}), d=w.document; await openTab(w,(IVA),'customs');
  const sel=d.querySelector('.dv-split .dv-left #dtDV .dv-sel'), rt=d.querySelector('.dv-split .dv-right .dt-panel');
  eq(sel?[...sel.options].map(o=>o.textContent):null,[('IV · '+IVA+'_IV_REV.pdf'),('PL · '+IVA+'_PL.pdf'),('S/I · '+IVA+'_SI.pdf')],'(a)(b) 왼쪽 서류 고르기 = IV (REV) · PL · S/I');
  ok(!!rt&&/乙仲へ送付/.test(rt.textContent)&&/輸出許可/.test(rt.textContent),'오른쪽 = 지금의 通関 내용 (乙仲へ送付 · 輸出許可)');
  ok(!d.querySelector('.dv-split.dv-empty'),'서류 있음 = dv-empty 아님');
  ok(w.eval("ivTabHtml(ivRow(S.bk.find(b=>b.cr49f_invoice_no==='"+IVA+"')),'customs')")===rt.outerHTML,'(오른쪽 HTML = ivTabHtml 그대로)');
  ok(W.writes.filter(x=>/PUT|POST|PATCH|DELETE/.test(x.method)).length===0,'쓰기 0 (읽기 · 표시만)',W.writes.map(x=>x.method+' '+decodeURIComponent(x.url)).slice(0,3));
  /* (d) 다른 탭 = 그대로 */
  await openTab(w,(IVA),'acl'); ok(!!d.querySelector('.dv-split .dv-left #dtDV')&&new RegExp(IVA+'_ACL\.pdf').test(d.getElementById('dtDV').textContent),'(d) ACL 탭 = ACL 서류 그대로');
  await openTab(w,(IVA),'depo'); ok(!d.querySelector('.dv-split'),'(d) DV 없는 탭 (DEPO) = 분할 없음 그대로');
  /* K1 ~ K6 — 가로 넘침 0 · 한글 0 · 12 px 미만 글자 0 (화면 HTML) · 内部 글자 0 */
  await openTab(w,(IVA),'customs'); const t=d.getElementById('dtIvBody').innerHTML;
  ok(!HG.test(d.getElementById('dtIvBody').textContent),'K4 한글 0'); ok(!/font-size:(?:[0-9]|1[01])(?:\.\d+)?px/.test(t),'K6 12 px 미만 0');
  ok(!/undefined|null|\[object|\{"/.test(d.getElementById('dtIvBody').textContent),'K3 JSON · 내부 글자 0'); w.close(); }
{ const W=X.world(); const w=await X.page(W,{...INIT, ls:{doc_tool_who:'all'}}), d=w.document; await openTab(w,(IVA),'customs'); await X.sleep(100);
  const msg=d.querySelector('#dtDV .dv-msg'); ok(msg&&msg.textContent==='IV · PL · S/I の PDF がフォルダにありません'&&!!d.querySelector('.dv-split.dv-empty'),'(c) 없음 = 「IV · PL · S/I の PDF がフォルダにありません」 · dv-empty (빈 칸 좁힘)',msg&&msg.textContent);
  await openTab(w,(IVA),'acl'); const m2=d.querySelector('#dtDV .dv-msg'); ok(!m2||m2.textContent!==DOC.V492.EMPTY,'(d) 다른 탭의 안내 = 그대로 (通関 글 0)'); w.close(); }

console.log((fail?'❌':'✅')+' v492 '+pass+' / '+fail); if(fail) process.exitCode=1;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
