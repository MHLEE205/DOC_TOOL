/* v0.49.6.24 시험 (지시서 D-00 R80 · 결정 #20 · #52 · R79 다음 후보 1) — 가짜 값만 (example.test · TEST) · 네트워크 없음 · 쓰기 = 가짜 세계 안만
   (0) 판 0.49.6.24 · 푸터 ✦ · r80 으로 되돌리면 v0.49.6.23 (6db8050) 과 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 使い方 m18
   (a) doc-core V80 · lcErrJa80
   (b) L/C 保管所 一覧 429 (계속) → noLc 아님 · lcErr 「Graph 429」 · 화면 「L/C を読めませんでした」 · 기록 lcErr · 현황 표 B/L 칸 「L/C 読めない」 (되돌린 판 = 「対象外」 재현)
   (c) 계약에 L/C 파일 정말 0 개 → 지금처럼 対象外 · 支払区分 T/T + 429 → 対象外 그대로 · L/C 파일 JSON 깨짐 → 「保管所の形が違う」
   (d) 一覧 1 번 실패 → 다음 체크에서 다시 읽어 성공 → 정상 검사 (lcErr 지움 · 되돌린 판 = 다시 안 읽음 재현) · 동시에 불러도 一覧 GET 1 번
   (e) B/L チェック 10 건 동시 → 동시 최대 3 · 모두 끝남 · 손으로 누른 1 건 = 줄 맨 앞
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake'), R=require('./acl_fx/pdfread'), BF=require('./bl_fx/draft');
const HFILE0=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r81').html(fs.readFileSync(HFILE0,'utf8')), HFILE=path.join(os.tmpdir(),'doc_tool_v49624_r81.html'); fs.writeFileSync(HFILE,HTML);   /* v0.49.6.25 (R81): R81 바뀜을 되돌려 v0.49.6.24 로 봄 (새 줄 = v49625.js) */
const R80=require('./r80');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('6db8050','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.24<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.24'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.24 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R80.html(HTML)===OLD,'r80 으로 되돌리면 v0.49.6.23 (6db8050) 과 바이트 같음');
ok(!HG.test((HTML.match(/const V80 = \{[^\n]*/)||[''])[0]+(HTML.match(/v0\.49\.6\.24[^\n]*/g)||[]).join('')),'V80 문구 · v0.49.6.24 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:aclFetchCompass','doc-app:askBtnGo','doc-app:blCheckIv','doc-app:blChkAfter','doc-app:blChkPanel','doc-app:ivRow40','doc-app:loadLcFiles','doc-app:oblHtml','doc-core:judgeIv'],'바뀐 함수 = L/C 읽기 · B/L チェック · 표시 · 「再チェック」 두 곳 (askBtnGo = AI相談 「チェックし直す」) 만');
  eq(added,['doc-app:blCheckIv0','doc-app:blGate80','doc-app:lcFilesRead80','doc-app:lcFilesReady80','doc-core:lcErrJa80'],'새 함수'); eq(gone,[],'없어진 함수 0');
  ok(/^async function blCheckIv\(iv, opt\)\{ const front=BLFRONT80\.delete\(iv\)\|\|!!\(opt&&opt\.obl\), rel=await blGate80\(front\); try\{ return await blCheckIv0\(iv, opt\); \} finally\{ rel\(\); \} \}$/.test(B['doc-app:blCheckIv']||'')&&/^async function blCheckIv0\(iv, opt\)\{ opt=opt\|\|\{\}; const B=await loadBlEngine\(\), rf=await refreshFolder75\(iv\)/.test(B['doc-app:blCheckIv0']||''),'blCheckIv = 줄 (blGate80) + blCheckIv0 (옛 본체 · r80 으로 되돌리면 같음)');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainApply|mailDraft\w*|graphMail|lcReadNow\w*|autoSave\w*|saveDo|saveAfter\w*|blSave|blRecord|blChkSave|blChkRun|oblRun|fdRun|fdInsAi|blChkAtt|lgSave\w*|loadFolder|loadFoldersBatch|refreshFolder75)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') · blChkRun · oblRun · fdRun · blChkSave · refreshFolder75 바뀜 0'); }
else ok(false,'6db8050 을 읽지 못함');
{ const MJ=JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')); ok(+String(MJ.version).slice(1)>=18&&/^v0\.49\.6\.(2[4-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m18 이상 · tool v0.49.6.24 이상',[MJ.version,MJ.tool]);
  const s6=MJ.sections.find(s=>s.id==='6'); ok(!!s6&&/L\/C を読めませんでした/.test(s6.md)&&/再チェック/.test(s6.md),'使い方 6 = 「L/C を読めませんでした」 1 줄'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('(a) doc-core');
eq([DOC.V80.MAX,DOC.lcErrJa80(new Error('Graph 429')),DOC.lcErrJa80(new SyntaxError('Unexpected token < in JSON at position 0')),DOC.lcErrJa80('SP 503'),DOC.lcErrJa80('')],[3,'Graph 429','保管所の形が違う','SP 503','?'],'lcErrJa80 — 짧은 이유 한 줄');
ok(/読めませんでした/.test(DOC.V80.LCERR)&&!/対象外/.test(DOC.V80.LCERR)&&/再チェック/.test(DOC.V80.LCERR),'문구 = 読めませんでした · 対象外 0 · 再チェック');

/* 가짜 세계 — 첫 Invoice = L/C 계약 (LRS-2611AA1 · 保管所 _READ 에 json 있음) · 두 번째 계약 = T/T */
const WIP='古紙/-. 古紙書類/▲ 書類作成中', W0=X.world(), IV=W0.bookings[0].cr49f_invoice_no, FP=WIP+'/'+IV, LCD='古紙/LC/_READ';
const DRAFT=await BF.mkPdf([BF.draftItems({})]);
function mk(){ const W=X.world(); W.itemBytes={}; const f=W.sp[FP].find(x=>x.name===IV+'_DRAFT.pdf'); if(f) W.itemBytes[f.id]=DRAFT; return W; }
const isLcList=u=>/^GET /.test(u)&&decodeURIComponent(u).indexOf('/root:/'+LCD+':/children')>=0;
/* lcFail = 남은 실패 수 (Infinity = 계속) · 429 + Retry-After 0 (기다림 없이) */
const INIT=W=>({init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); const f0=w.fetch; w.fetch=async(u,i)=>{ const m=((i&&i.method)||'GET').toUpperCase(); if(m==='GET'&&isLcList('GET '+u)&&W.lcFail>0){ W.lcFail--; W.req.push('GET '+u+' #429'); return {ok:false,status:429,statusText:'429',headers:{get:k=>/retry-after/i.test(k)?'0':null},json:async()=>({error:{code:'TooManyRequests'}}),text:async()=>''}; } return f0(u,i); }; }});
const OLDF=path.join(os.tmpdir(),'doc_tool_v49623_r80.html'); if(OLD) fs.writeFileSync(OLDF,OLD);
const open=async(W,h)=>{ const w=await X.page(W,{...INIT(W), html:h}); await X.until(()=>w.eval('CPS.state')==='ok',20000); await X.until(()=>w.eval("!!(S.folders['"+IV+"']&&S.folders['"+IV+"'].files)"),20000); return w; };
const run=async(w,js)=>{ w.__r=undefined; w.eval('Promise.resolve().then(async()=>{ try{ window.__r={ok:await ('+js+')}; }catch(e){ window.__r={err:String(e&&e.message||e)}; } })'); await X.until(()=>w.__r!==undefined,60000); return w.__r; };
const lcList=W=>W.req.filter(isLcList).length;
const chk="(async()=>{ const rec=await blCheckIv('"+IV+"'); S.blChk['"+IV+"']={rec}; const d=document.createElement('div'); d.innerHTML=blChkPanel('"+IV+"'); return {rec, t:d.textContent}; })()";
const bodyOf=async x=>{ const b=x&&x.body; return b&&typeof b.text==='function'?await b.text():String(b||''); };

console.log('(b) L/C 保管所 一覧 429 (계속)');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.23)';
  const W=mk(); W.lcFail=Infinity; const w=await open(W,h); const r=await run(w,chk), rec=r.ok&&r.ok.rec, t=(r.ok&&r.ok.t)||'';
  if(isNew){ ok(rec&&!rec.noLc&&rec.lcErr==='Graph 429'&&!(rec.files||[]).length,tag+' — noLc 아님 · lcErr = Graph 429',rec&&[rec.noLc,rec.lcErr]);
    ok(t.indexOf('L/C を読めませんでした（Graph 429）— もう一度 「再チェック」 を押してください')>=0&&!/対象外/.test(t)&&!/原本がフォルダにありません/.test(t),tag+' — 화면 「L/C を読めませんでした」 · 対象外 0',t.slice(0,300));
    ok(lcList(W)>=2,tag+' — 실패 뒤 다시 읽어 봄 (一覧 GET '+lcList(W)+')');
    /* 기록 · 현황 표 */
    await run(w,"(S.blChk['"+IV+"']={}, blChkRun('"+IV+"'))"); const ws=W.writes.filter(x=>/doc_tool\/blcheck\//.test(decodeURIComponent(x.url))), t2=await bodyOf(ws[ws.length-1]), j=t2?JSON.parse(t2):{};
    ok(j.lcErr==='Graph 429'&&!j.noLc&&j.schema==='blcheck/1','기록 (doc_tool/blcheck/) 에 lcErr · noLc 없음',[j.lcErr,j.noLc]); ok(!HG.test(t2),'기록 한글 0');
    const why=await run(w,"ivRow(S.bk.find(b=>DOC.up(b.cr49f_invoice_no)==='"+IV+"')).cells.bl"); ok(why.ok&&/B\/L チェック L\/C 読めない/.test(why.ok.why||'')&&why.ok.s!=='done','현황 표 B/L 칸 = 「B/L チェック L/C 読めない」 (상태 그대로)',why.ok&&[why.ok.s,why.ok.why]);
    const o=await run(w,"(async()=>{ S.blChk['"+IV+"'].obl={lcErr:'Graph 429', files:[]}; const d=document.createElement('div'); d.innerHTML=oblHtml('"+IV+"'); return d.textContent; })()"); ok(/L\/C を読めませんでした（Graph 429）/.test(o.ok||''),'OBL 줄에도 「L/C を読めませんでした」',o); }
  else ok(rec&&rec.noLc&&/L\/C の契約ではない（または L\/C 保管所なし）— 対象外/.test(t),tag+' — 「対象外」 (고친 증상 재현)',rec&&[rec.noLc,t.slice(0,120)]); }

console.log('(c) 정말 없음 = 対象外 그대로');
{ const W=mk(); W.sp[LCD]=W.sp[LCD].filter(x=>!/^LRS-2611AA1\./.test(x.name)); const w=await open(W,HFILE); const r=await run(w,chk);
  ok(r.ok&&r.ok.rec.noLc&&!r.ok.rec.lcErr&&/対象外/.test(r.ok.t)&&!/読めませんでした/.test(r.ok.t),'L/C 파일 0 개 → 対象外 (그대로)',r.ok&&[r.ok.rec.noLc,r.ok.rec.lcErr]); }
{ const W=mk(); W.lcFail=Infinity; const w=await open(W,HFILE); const IV2=W.bookings.find(b=>b._cr49f_sale_contract_id_value===X.g('d',2));
  if(IV2&&W.sp[WIP+'/'+IV2.cr49f_invoice_no]){ const r=await run(w,"blCheckIv('"+IV2.cr49f_invoice_no+"')"); ok(r.ok&&r.ok.noLc&&!r.ok.lcErr&&r.ok.pay==='TT','支払区分 T/T + 一覧 429 → 対象外 그대로 (lcErr 없음)',r.ok?[r.ok.noLc,r.ok.lcErr,r.ok.pay]:r); }
  else { w.eval("aclFetchCompass=(function(f){ return async function(iv){ const c=await f(iv); if(c.ok){ c.meta.pay='TT'; c.lc=null; } return c; }; })(aclFetchCompass);"); const r=await run(w,"blCheckIv('"+IV+"')");
    ok(r.ok&&r.ok.noLc&&!r.ok.lcErr&&r.ok.pay==='TT','支払区分 T/T + 一覧 429 → 対象外 그대로 (lcErr 없음)',r.ok?[r.ok.noLc,r.ok.lcErr,r.ok.pay]:r); } }
{ const W=mk(); W.content[LCD+'/LRS-2611AA1.json']='{"schema":"lc_read/1",'; const w=await open(W,HFILE); const r=await run(w,chk);
  ok(r.ok&&!r.ok.rec.noLc&&r.ok.rec.lcErr==='保管所の形が違う'&&/読めませんでした（保管所の形が違う）/.test(r.ok.t),'L/C 파일 JSON 깨짐 → 「保管所の形が違う」 (対象外 아님)',r.ok&&[r.ok.rec.noLc,r.ok.rec.lcErr]); }

console.log('(d) 一覧 1 번 실패 → 다시 읽어 성공');
for(const [h,isNew] of [[HFILE,true],[OLDF,false]]){ if(!isNew&&!OLD) continue; const tag=isNew?'새 판':'되돌린 판 (v0.49.6.23)';
  const W=mk(); W.lcFail=4; const w=await open(W,h);   /* 처음 읽기 (graphFetch 다시 하기 3 번 = 4 번) 모두 실패 */
  ok(w.eval('!!S.lcErr')&&W.lcFail===0,tag+' — 화면을 열 때 一覧 읽기 실패 (S.lcErr)',[w.eval('S.lcErr'),W.lcFail]);
  const r=await run(w,chk), rec=r.ok&&r.ok.rec;
  if(isNew){ ok(rec&&!rec.noLc&&!rec.lcErr&&rec.lc==='TESTLC001'&&(rec.files||[]).some(o=>o.kind==='draft'&&o.res),tag+' — 다시 읽어 L/C 있음 → Draft 정상 검사',rec&&[rec.noLc,rec.lcErr,rec.lc,(rec.files||[]).length]);
    ok(w.eval("S.lcErr===''&&!!S.lcFiles['LRS-2611AA1']"),tag+' — 성공하면 S.lcErr 지움'); }
  else ok(rec&&rec.noLc,tag+' — 다시 안 읽고 対象外 (고친 증상 재현)',rec&&[rec.noLc,rec.lc]); }
{ const W=mk(); W.lcFail=4; const w=await open(W,HFILE); const k0=lcList(W); await run(w,"Promise.all([lcFilesReady80(), lcFilesReady80(), lcFilesReady80()])"); eq(lcList(W)-k0,1,'동시에 3 번 불러도 一覧 GET 1 번');
  const k1=lcList(W); await run(w,'lcFilesReady80()'); eq(lcList(W)-k1,0,'읽힌 뒤 = 다시 안 읽음'); }

console.log('(e) 동시 수');
{ const W=mk(); const w=await open(W,HFILE); const r=await run(w,"(async()=>{ BLQ80.max=0; const a=[]; for(let i=0;i<10;i++) a.push(blCheckIv('"+IV+"').then(x=>!!x)); const v=await Promise.all(a); return {n:v.filter(Boolean).length, max:BLQ80.max, run:BLQ80.run, q:BLQ80.q.length}; })()");
  eq(r.ok,{n:10,max:3,run:0,q:0},'B/L チェック 10 건 동시 → 동시 최대 3 · 모두 끝남 · 줄 빔');
  const o=await run(w,"(async()=>{ const out=[], held=[]; for(let i=0;i<3;i++) held.push(await blGate80(false)); const p=[blGate80(false).then(r=>{ out.push('auto1'); r(); }), blGate80(false).then(r=>{ out.push('auto2'); r(); }), blGate80(true).then(r=>{ out.push('hand'); r(); })]; held.forEach(r=>r()); await Promise.all(p); return out; })()");
  eq(o.ok,['hand','auto1','auto2'],'손으로 누른 1 건 = 줄 맨 앞 · 나머지 = 순서 그대로');
  const f=await run(w,"(async()=>{ BLFRONT80.add('"+IV+"'); const held=[]; for(let i=0;i<3;i++) held.push(await blGate80(false)); const out=[]; const p=[blGate80(false).then(r=>{ out.push('auto'); r(); }), blCheckIv('"+IV+"').then(()=>out.push('hand'))]; held.forEach(r=>r()); await Promise.all(p); return {out, left:BLFRONT80.size}; })()");
  ok(f.ok&&f.ok.out[0]==='auto'&&f.ok.out.indexOf('hand')>0&&f.ok.left===0,'「再チェック」 표시 (BLFRONT80) = 한 번 쓰고 지움',f.ok);
  const s=w.eval("String(blChkAfter)"); ok(/BLFRONT80\.add\(r\.iv\); blChkRun\(r\.iv\)/.test(s),'「再チェック」 버튼 = 줄 맨 앞 표시 뒤 blChkRun (blChkRun 바뀜 0)'); }

try{ fs.unlinkSync(OLDF); fs.unlinkSync(HFILE); }catch(e){}
console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS ('+pass+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL (예외)',e&&e.stack||e); process.exit(1); });
