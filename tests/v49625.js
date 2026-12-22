/* v0.49.6.25 시험 (지시서 D-00 R81 · 결정 #20 · #52 · R80 다음 후보 1 · 3 · R80 검증 토르 참고 1 · 2) — 가짜 값만 (example.test · TEST) · 네트워크 없음 · 쓰기 = 가짜 세계 안만
   (0) 판 0.49.6.25 · 푸터 ✦ · r81 로 되돌리면 v0.49.6.24 (2b73d3a) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 使い方 m19
   (a) doc-core V81 · judgeCt (一覧 읽기 실패 = 「読めませんでした」 · 목록 성공 + 파일 0 = 「L/C 未着」 그대로)
   (b) L/C 保管所 一覧 429 (계속) → lcArrivalOf · lcNoneIds · 계약 표 · L/C 칸 = '?' / 「読めませんでした」 (「未着」 0) · S/I 推薦 멈춤 (느슨해짐 0) — 되돌린 v0.49.6.24 = 「未着」 재현
   (c) 一覧 성공 + 파일 0 = 「未着」 그대로
   (d) openCt · presLoad · siTtRecommend (베트남 lcText) = 1 번 실패 뒤 다시 읽어 정상 (되돌린 판 = 다시 안 읽음) · 呈示期間 = 読めない 한 줄 (날짜 0)
   (e) 一覧 실패 동안 B/L チェック 1 건 = 一覧 읽기 1 번 (되돌린 판 = 2 번)
   (f) dvGet 429 + Retry-After: 3 → 약 3 초 · 없으면 1.5 초
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake'), R=require('./acl_fx/pdfread'), BF=require('./bl_fx/draft');
const HFILE0=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r82').html(fs.readFileSync(HFILE0,'utf8')), HFILE=path.join(os.tmpdir(),'doc_tool_v49625_r82.html'); fs.writeFileSync(HFILE,HTML);   /* v0.49.6.26 (R82): R82 바뀜을 되돌려 v0.49.6.25 로 봄 (새 줄 = v49626.js) */
const R81=require('./r81');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('2b73d3a','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.25<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.25'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.25 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R81.html(HTML)===OLD,'r81 로 되돌리면 v0.49.6.24 (2b73d3a) 와 바이트 같음');
ok(!HG.test((HTML.match(/const V81 = \{[^\n]*/)||[''])[0]+(HTML.match(/v0\.49\.6\.25[^\n]*/g)||[]).join('')),'V81 문구 · v0.49.6.25 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:blCheckIv0','doc-app:ctRow','doc-app:dvGet','doc-app:lcArrivalOf','doc-app:lcFilesRead80','doc-app:lcLinks','doc-app:lcOfCt','doc-app:openCt','doc-app:presFdHtml','doc-app:presLoad','doc-app:presTr','doc-app:siRun','doc-app:siTabHtml','doc-app:siTtRecommend','doc-app:todoExtraOf','doc-core:judgeCt','doc-core:ttRecommend'],'바뀐 함수 = L/C 一覧 읽기 실패 표시 · 다시 읽기 · dvGet 만');
  eq(added,['doc-app:lcFilesOnce81','doc-app:lcReadOf81','doc-app:presErr81'],'새 함수'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainApply|mailDraft\w*|graphMail|lcReadNow\w*|autoSave\w*|saveDo|saveAfter\w*|blSave|blRecord|blChkSave|blChkRun|oblRun|fdRun|fdInsAi|blChkAtt|lgSave\w*|loadFolder|loadFoldersBatch|refreshFolder75|aclFetchCompass|aclCompareOne|blCompareOne|fdcRun|loadLcFiles|lcFilesReady80)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') · fdRun · blChkRun · ACL 照合 · B/L 照合 · FD チェック · aclFetchCompass · loadLcFiles · lcFilesReady80 바뀜 0'); }
else ok(false,'2b73d3a 를 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=19&&/^v0\.49\.6\.(2[5-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m19 이상 · tool v0.49.6.25 이상',[MJ.version,MJ.tool]);
  const s=MJ.sections.find(s=>s.id==='4-1'); ok(!!s&&/L\/C の保管所を読めませんでした/.test(s.md)&&/「L\/C 未着」ではありません/.test(s.md),'使い方 4-1 = 「L/C の保管所を読めませんでした」 1 줄'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('(a) doc-core');
ok(/読めませんでした/.test(DOC.V81.LIST)&&!/未着/.test(DOC.V81.LIST)&&/未着」ではありません/.test(DOC.V81.AGAIN)&&/読めませんでした/.test(DOC.V81.PRES)&&/読めませんでした/.test(DOC.V81.TT),'V81 문구 = 読めませんでした (未着 0)');
{ const j=DOC.judgeCt({pay:'LC', ct:'LRS-2611ZZ1', lcFiles:undefined, lcErr:'Graph 429', lcOrig:[], sis:[]});
  ok(j.arrival==='?'&&j.lc.s==='wait'&&j.lc.lcErr&&/L\/C の保管所を読めませんでした（Graph 429）/.test(j.lc.why)&&!j.lc.none&&!/未着/.test(j.si.why)&&!j.si.lcNone,'一覧 실패 (lcFiles undefined + lcErr) = 「読めませんでした」 · arrival ? · S/I 칸 「未着」 0',j);
  const k=DOC.judgeCt({pay:'LC', ct:'LRS-2611ZZ1', lcFiles:[], lcOrig:[], sis:[]}); ok(k.arrival==='no'&&k.lc.why==='L/C 未着'&&k.lc.none&&/L\/C 未着/.test(k.si.why),'一覧 성공 + 파일 0 = 「L/C 未着」 그대로',k);
  const l=DOC.judgeCt({pay:'LC', ct:'LRS-2611ZZ1', lcFiles:undefined, lcOrig:[], sis:[]}); ok(l.lc.s==='load','아직 안 읽음 (lcErr 없음) = 読み込み中 그대로',l.lc);
  ok(['wait','load'].indexOf(j.lc.s)>=0&&j.lc.s!=='done','✓ 로 가는 길 0'); }
ok(/V33\.LIC_FAC[^\n]*\+\(x\.lcErr&&!LT\?V81\.TT/.test(HTML)&&/V34\.LIC_WAIT_LC\+\(x\.lcErr&&!LT\?V81\.TT/.test(HTML),'ttRecommend — 베트남 공장 = L/C 못 읽음 한 마디 (고르는 법 그대로)');

/* 가짜 세계 — LRS-2611AA1 (L/C · _READ 에 json) · LRS-2611BB1 (T/T) · LRS-2611CC1 (L/C · _READ 에 없음 = 未着) */
const WIP='古紙/-. 古紙書類/▲ 書類作成中', W0=X.world(), IV=W0.bookings[0].cr49f_invoice_no, FP=WIP+'/'+IV, LCD='古紙/LC/_READ';
const DRAFT=await BF.mkPdf([BF.draftItems({})]);
function mk(){ const W=X.world(); W.itemBytes={}; const f=W.sp[FP].find(x=>x.name===IV+'_DRAFT.pdf'); if(f) W.itemBytes[f.id]=DRAFT; return W; }
const isLcList=u=>/^GET /.test(u)&&decodeURIComponent(u).indexOf('/root:/'+LCD+':/children')>=0;
const DVRE=/crm7\.dynamics\.com\/api\/data\/v9\.2\/cr49f_regions/;
const INIT=W=>({init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); const f0=w.fetch; w.fetch=async(u,i)=>{ const m=((i&&i.method)||'GET').toUpperCase();
  if(m==='GET'&&isLcList('GET '+u)&&W.lcFail>0){ W.lcFail--; W.req.push('GET '+u+' #429'); return {ok:false,status:429,statusText:'429',headers:{get:k=>/retry-after/i.test(k)?'0':null},json:async()=>({error:{code:'TooManyRequests'}}),text:async()=>''}; }
  if(m==='GET'&&W.dv429&&DVRE.test(String(u))){ const ra=W.dv429.shift(); if(W.dv429.length===0) W.dv429=null; W.dvAt.push(Date.now()); return {ok:false,status:429,statusText:'429',headers:{get:k=>/retry-after/i.test(k)?ra:null},json:async()=>({error:{message:'TooManyRequests'}}),text:async()=>''}; }
  if(W.dvAt&&DVRE.test(String(u))) W.dvAt.push(Date.now());
  return f0(u,i); }; }});
const OLDF=path.join(os.tmpdir(),'doc_tool_v49624_r81b.html'); if(OLD) fs.writeFileSync(OLDF,OLD);
const open=async(W,h)=>{ const w=await X.page(W,{...INIT(W), html:h}); await X.until(()=>w.eval('CPS.state')==='ok',20000); await X.until(()=>w.eval("!!(S.folders['"+IV+"']&&S.folders['"+IV+"'].files)"),20000); await X.until(()=>w.eval('S.lcFiles!==null&&S.lcFiles!==undefined'),20000); return w; };
const run=async(w,js)=>{ w.__r=undefined; w.eval('Promise.resolve().then(async()=>{ try{ window.__r={ok:await ('+js+')}; }catch(e){ window.__r={err:String(e&&e.message||e)}; } })'); await X.until(()=>w.__r!==undefined,60000); return w.__r; };
const lcList=W=>W.req.filter(isLcList).length;
const ID=n=>X.g('d',n);   /* 1 = LRS-2611AA1 · 3 = LRS-2611CC1 */
const view=id=>"(()=>{ const c=ctRow('"+id+"').cells; const d=document.createElement('div'); d.innerHTML=lcLinks('"+id+"'); return {arr:lcArrivalOf('"+id+"'), none:lcNoneIds().indexOf('"+id+"')>=0, lc:c.lc.why, si:c.si.why, link:d.textContent}; })()";

console.log('(b) 一覧 429 (계속) = 「読めませんでした」 (「未着」 0)');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.24)';
  const W=mk(); W.lcFail=Infinity; const w=await open(W,h); ok(w.eval('S.lcErr')==='Graph 429',tag+' — 一覧 읽기 실패',w.eval('S.lcErr'));
  const v=(await run(w,view(ID(3)))).ok, v1=(await run(w,view(ID(1)))).ok;
  if(isNew){ ok(v.arr==='?'&&!v.none&&/L\/C の保管所を読めませんでした（Graph 429）/.test(v.lc)&&!/未着/.test(v.lc+v.si+v.link)&&/読めませんでした/.test(v.link),tag+' — L/C 미판독 계약: lcArrivalOf ? · lcNoneIds 0 · 계약 표 · L/C 칸 「読めませんでした」',v);
    ok(v1.arr==='?'&&/読めませんでした/.test(v1.lc)&&/読めませんでした/.test(v1.link)&&!/未着|読み取り結果なし/.test(v1.lc+v1.link),tag+' — L/C 있는 계약도 「未着」 · 「読み取り結果なし」 0',v1);
    /* S/I 推薦 = 멈춤 (전 = 「未着」 으로 멈춤 · 지금 = 「読めませんでした」 로 멈춤 · 느슨해짐 0) */
    const s=await run(w,"(async()=>{ localStorage.setItem(LS.apikey,'TEST-KEY'); const r=ctRow('"+ID(3)+"'); const d=document.createElement('div'); d.innerHTML=siTabHtml(r); const b=d.querySelector('#dtSiRun'); const t0=[]; const T=LEENAI.toast; LEENAI.toast=(m,k)=>t0.push(m); let threw=''; try{ await siRun('"+ID(3)+"'); }catch(e){ threw=e.message; } LEENAI.toast=T; localStorage.removeItem(LS.apikey); return {dis:!!(b&&b.disabled), t:d.textContent.slice(0,400), toast:t0, busy:!!S.siBusy['"+ID(3)+"'], threw, tent:!!d.querySelector('#dtSiTent')}; })()");
    ok(s.ok&&s.ok.dis&&/L\/C の保管所を読めませんでした/.test(s.ok.t)&&/「L\/C 未着」ではありません/.test(s.ok.t)&&!/L\/C 未着 ·|<b[^>]*>L\/C 未着/.test(s.ok.t),tag+' — S/I タブ: 「推薦を作る」 꺼짐 · 「読めませんでした」',s.ok||s);
    ok(s.ok&&s.ok.toast.some(m=>/L\/C の保管所を読めませんでした/.test(m))&&!s.ok.busy,tag+' — siRun = 「読めませんでした」 로 멈춤 (AI 0)',s.ok||s); }
  else { ok(v.arr==='no'&&v.none&&/L\/C 未着/.test(v.lc),tag+' — 「L/C 未着」 (고친 증상 재현)',v); } }

console.log('(c) 一覧 성공 + 파일 0 = 「未着」 그대로');
{ const W=mk(); const w=await open(W,HFILE); const v=(await run(w,view(ID(3)))).ok, v1=(await run(w,view(ID(1)))).ok;
  ok(w.eval('S.lcErr')===''&&v.arr==='no'&&v.none&&v.lc==='L/C 未着'&&/L\/C 未着/.test(v.si+v.link),'LRS-2611CC1 = 「L/C 未着」 그대로',v);
  ok(v1.arr==='yes'&&/L\/C の読み取り結果あり/.test(v1.lc)&&!/読めませんでした/.test(v1.link),'LRS-2611AA1 = L/C 있음 그대로',v1); }

console.log('(d) 1 번 실패 뒤 다시 읽기');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.24)';
  { const W=mk(); W.lcFail=4; const w=await open(W,h); ok(w.eval('!!S.lcErr'),tag+' — 처음 一覧 실패');
    await run(w,"openCt('"+ID(1)+"','lc')"); const v=(await run(w,view(ID(1)))).ok;
    if(isNew) ok(w.eval('S.lcErr')===''&&v.arr==='yes'&&/読み取り結果あり/.test(v.lc),tag+' — openCt (L/C タブ) = 다시 읽어 정상',v); else ok(!!w.eval('S.lcErr')&&v.arr!=='yes',tag+' — openCt 가 다시 안 읽음 (재현)',v); }
  { const W=mk(); W.lcFail=4; const w=await open(W,h); const r=await run(w,"(async()=>{ const I=await presLoad('"+ID(1)+"'); return {I:!!I, err:S.lcErr}; })()");
    if(isNew) ok(r.ok&&r.ok.I&&r.ok.err==='',tag+' — presLoad (呈示期間) = 다시 읽어 정상',r); else ok(r.ok&&!r.ok.I,tag+' — presLoad 가 다시 안 읽음 (재현)',r); }
  if(isNew){ const W=mk(); W.lcFail=Infinity; const w=await open(W,h); const r=await run(w,"(async()=>{ const I=await presLoad('"+ID(1)+"'); const b=S.bk.find(x=>x._cr49f_sale_contract_id_value==='"+ID(1)+"'); const d=document.createElement('div'); d.innerHTML=presFdHtml({iv:DOC.up(b.cr49f_invoice_no)}); const e=document.createElement('table'); e.innerHTML=presTr('"+ID(1)+"'); const n0=S.lcTry; const again=presFdHtml({iv:DOC.up(b.cr49f_invoice_no)}); return {I, fd:d.textContent, tr:e.textContent, n0, n1:S.lcTry, again:S.pres['"+ID(1)+"']}; })()");
    ok(r.ok&&!r.ok.I&&/呈示期間 — L\/C の保管所を読めませんでした（Graph 429）/.test(r.ok.fd)&&!/\d{4}-\d{2}-\d{2}|\d+\/\d+/.test(r.ok.fd)&&/読めませんでした/.test(r.ok.tr),'一覧 계속 실패 = 呈示期間 「読めませんでした」 한 줄 (날짜 0 · FD 줄 · L/C 탭 표)',r.ok||r);
    ok(r.ok&&r.ok.n1===r.ok.n0&&r.ok.again===null,'같은 실패로 다시 그려도 一覧 다시 안 읽음 (되풀이 0)',r.ok);
    W.lcFail=0; await run(w,'lcFilesReady80()'); const r2=await run(w,"(async()=>{ const b=S.bk.find(x=>x._cr49f_sale_contract_id_value==='"+ID(1)+"'); presErr81('"+ID(1)+"'); await presLoad('"+ID(1)+"'); return {I:!!presOf('"+ID(1)+"'), e:S.presErr81['"+ID(1)+"']||null}; })()");
    ok(r2.ok&&r2.ok.I&&!r2.ok.e,'一覧이 다시 읽힌 뒤 = 呈示期間 다시 읽어 정상',r2); }
  { const W=mk(); W.lcFail=4; const w=await open(W,h);
    const r=await run(w,"(async()=>{ const f0=readLcJson; let n=0; readLcJson=async id=>{ n++; return f0(id); }; ctRow('"+ID(1)+"').country; S.regions=S.regions||{}; let err=''; try{ await siTtRecommend('"+ID(1)+"', ()=>{}, {tent:true}); }catch(e){ err=e.message; } readLcJson=f0; return {n, err, lcErr:S.lcErr, f:Object.keys(S.lcFiles||{})}; })()");
    if(isNew) ok(r.ok&&r.ok.lcErr===''&&r.ok.f.indexOf('LRS-2611AA1')>=0&&r.ok.n>=1,tag+' — siTtRecommend (베트남 lcText) = 다시 읽고 L/C 판독 읽음',r.ok||r);
    else ok(r.ok&&!!r.ok.lcErr,tag+' — siTtRecommend 가 다시 안 읽음 (재현)',r.ok||r); } }

console.log('(e) 一覧 실패 동안 B/L チェック 1 건 = 一覧 읽기 1 번');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.24)';
  const W=mk(); W.lcFail=Infinity; const w=await open(W,h); const k0=lcList(W); const r=await run(w,"blCheckIv('"+IV+"')"); const n=(lcList(W)-k0)/4;   /* 1 번 읽기 = graphFetch 다시 하기 3 번 포함 4 GET */
  if(isNew){ ok(r.ok&&r.ok.lcErr==='Graph 429'&&!r.ok.noLc,tag+' — lcErr 그대로 (R80)',r.ok&&[r.ok.lcErr,r.ok.noLc]); eq(n,1,tag+' — 一覧 읽기 1 번'); }
  else eq(n,2,tag+' — 一覧 읽기 2 번 (aclFetchCompass + blCheckIv0 · 재현)'); }
{ const W=mk(); W.lcFail=Infinity; const w=await open(W,HFILE); const k0=lcList(W); await run(w,"blCheckIv('"+IV+"')"); await run(w,"blCheckIv('"+IV+"')"); eq((lcList(W)-k0)/4,2,'다음 B/L チェック = 다시 읽어 봄 (1 건에 1 번)'); }
{ const W=mk(); const w=await open(W,HFILE); const k0=lcList(W); const r=await run(w,"blCheckIv('"+IV+"')"); ok(r.ok&&!r.ok.lcErr&&r.ok.lc==='TESTLC001',"一覧 성공 상태 = 정상 검사",r.ok&&[r.ok.lcErr,r.ok.lc]); eq(lcList(W)-k0,0,'一覧 성공 상태 = 一覧 GET 0 (바뀜 0)'); }

console.log('(f) dvGet 429 = Retry-After');
{ const W=mk(); const w=await open(W,HFILE);
  for(const [ra,lo,hi,tag] of [['3',2850,4500,'Retry-After: 3 → 약 3 초'],[null,1400,2600,'Retry-After 없음 → 1.5 초 (전과 같음)']]){
    W.dv429=[ra]; W.dvAt=[]; const r=await run(w,"dvGet('cr49f_regions?$select=cr49f_regionid')"); const dt=W.dvAt.length>=2?W.dvAt[1]-W.dvAt[0]:-1;
    ok(r.ok&&Array.isArray(r.ok.value)&&dt>=lo&&dt<hi,tag+' ('+dt+' ms)',[dt,r.err]); W.dvAt=null; }
  ok(/Math\.min\(ra\*1000,30000\)/.test(B['doc-app:dvGet']||'')&&/_r<2/.test(B['doc-app:dvGet']||''),'상한 30 초 · 다시 하기 2 번 그대로'); }

try{ fs.unlinkSync(OLDF); fs.unlinkSync(HFILE); }catch(e){}
console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS ('+pass+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL (예외)',e&&e.stack||e); process.exit(1); });
