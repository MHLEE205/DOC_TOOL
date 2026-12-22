/* v0.49.6.33 시험 (지시서 D-00 R87 · 결정 #66 D-52 ① ② (가) · #20 · #52 · D-55 앞부분) — 가짜 값만 (TESTLC · TESTCO · example.test) · 네트워크 없음 · 쓰기 = 가짜 세계 안만
   (0) 판 0.49.6.33 · 푸터 ✦ · r87 로 되돌리면 v0.49.6.32 (985a3a8) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 새 화면 글 한글 0 · 使い方 m24
   (a) doc-core: lcState87 · lcLine87 · aclHide87 · fdHide87 (FD_KEEP = 고정 엔진 fd_bench 에서 L/C 를 안 쓰는 행) · fdcHide87
   (b) Part 4 lcNoOf — MT710 꼴 「SENDER'S REFERENCE :20 …  DOCUMENTARY CREDIT NUMBER :21 …」 = :21 (옛 판 = :20 재현) · MT700 · Amend · 그 밖 = 옛 판과 같음
   (c) B/L チェック — 支払区分 L/C + 판독 0 = 빨강 「L/C がまだ読み取られていません」 (검사 0 · 対象外 0 · 되돌린 판 = 対象外 재현) · T/T = 対象外 그대로 · 一覧 429 = lcErr 그대로 · 정상 = 바뀜 0
   (d) aclFetchCompass meta.lcNone87 · lcAt87 (結果の時刻より前の状態)
   (e) 화면 — ACL 照合 · B/L 照合 · FD タブ · FD チェック: lcError / 판독 0 = 맨 위 한 줄 + L/C 쪽 행 0 (✓ 0 · 「未登録 · 参考」 0) · 정상 = 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake'), R=require('./acl_fx/pdfread'), BF=require('./bl_fx/draft');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r87b').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.34 (R87B): R87B 바뀜 되돌린 꼴 */
const R87=require('./r87');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f,repo)=>{ try{ return cp.execFileSync('git',['-C',repo||path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('985a3a8','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.33<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.33'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.33 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R87.html(HTML)===OLD,'r87 로 되돌리면 v0.49.6.32 (985a3a8) 와 바이트 같음');
ok(!HG.test(R87.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (화면 글 · 주석 = 일본어)');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:aclFetchCompass','doc-app:aclTabHtml','doc-app:blCheckIv0','doc-app:blChkPanel','doc-app:blCompareOne','doc-app:blTabHtml','doc-app:fdTabHtml0','doc-app:fdcHtml','doc-app:fdcRun','doc-app:oblHtml','doc-core:lcNoOf'],'바뀐 함수 = L/C 상태 (aclFetchCompass) · B/L チェック · 4 화면 · lcNoOf');
  eq(added,['doc-app:lc87Note','doc-app:lcAt87','doc-core:aclHide87','doc-core:fdHide87','doc-core:fdcHide87','doc-core:lcLine87','doc-core:lcState87'],'새 함수'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|aclCompareOne|loadLcFiles|lcFilesReady80|lcFilesRead80)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') · fdRun · blChkRun · oblRun · blSave · aclCompareOne · loadLcFiles 바뀜 0');
  ok(/rec\.lcNone=true; return rec;/.test(B['doc-app:blCheckIv0'])&&/rec\.noLc=true; return rec;/.test(B['doc-app:blCheckIv0']),'blCheckIv0 = L/C 이면 lcNone · 그 밖 noLc (둘 다 검사 0 = 바로 돌아감)'); }
else ok(false,'985a3a8 를 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=24&&/^v0\.49\.6\.(3[3-9]|[4-9]\d)$/.test(MJ.tool),'使い方 m24 이상 · tool v0.49.6.33 이상',[MJ.version,MJ.tool]);
  ok(/L\/C がまだ読み取られていません/.test(JSON.stringify(MJ))&&/L\/C を読めませんでした/.test(JSON.stringify(MJ)),'使い方 = 「L/C がまだ読み取られていません」 · 「L/C を読めませんでした」'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('(a) doc-core V87');
const V=DOC.V87;
const VN={NONE:core(fs.readFileSync(HFILE,'utf8')).V87.NONE};   /* v0.49.6.48 (R96F · #85): 화면 (지금 파일) 의 문구 = 「L/C を読み取る」 안내 (뜻 · 자리 그대로) */
ok(V.NONE==='L/C がまだ読み取られていません — 保存の入口から L/C を入れてください'&&/^L\/C を読めませんでした（\{e\}）— 少し待ってもう一度$/.test(V.LCERR)&&!/対象外|参考|未登録/.test(V.NONE+V.LCERR)&&!HG.test(V.NONE+V.LCERR),'문구 (형님 결정 그대로 · 対象外 · 参考 · 未登録 0 · 한글 0)');
eq([DOC.lcState87(null),DOC.lcState87({}),DOC.lcState87({lcNone87:true}),DOC.lcState87({lcError:'Graph 429'}),DOC.lcState87({lcError:'Graph 429',lcNone87:true}),DOC.lcState87({lcError:new SyntaxError('Unexpected token < in JSON')})],
  [null,null,{none:true},{err:'Graph 429'},{err:'Graph 429'},{err:'保管所の形が違う'}],'lcState87 — 読めない が先 · 判読なし · 정상 = null');
eq([DOC.lcLine87(null),DOC.lcLine87({none:true}),DOC.lcLine87({err:'Graph 429'})],['',V.NONE,'L/C を読めませんでした（Graph 429）— 少し待ってもう一度'],'lcLine87');
{ const res={meta:{lcError:'Graph 429'}, verdict:'完全一致', items:[{group:'S/I',key:'consignee',status:'MATCH'},{group:'L/C',key:'lc:none',label:'L/C 判読',status:'INFO',detail:'L/C 判読なし — 保管所 (古紙/LC/_READ) に未登録'},{group:'L/C',key:'blform',status:'MATCH'},{group:'コンテナ',key:'set:TSTU0000001',status:'MATCH'}]};
  const h=DOC.aclHide87(res); eq(h.items.map(i=>i.key),['consignee','set:TSTU0000001'],'aclHide87 — lcError = L/C 행 (未登録 · 参考 · ✓) 0 · 그 밖 그대로'); ok(res.items.length===4&&h.verdict==='完全一致','원본 바꿈 0 · 판정 그대로 (기록 · 下書き 그대로)');
  eq(DOC.aclHide87(Object.assign({},res,{meta:{lcNone87:true}})).items.length,2,'aclHide87 — 판독 0 도 L/C 행 0');
  ok(DOC.aclHide87(Object.assign({},res,{meta:{}}))===Object.assign({},res,{meta:{}})||DOC.aclHide87(Object.assign({},res,{meta:{}})).items.length===4,'aclHide87 — 정상 = 바뀜 0'); const n=Object.assign({},res,{meta:{}}); ok(DOC.aclHide87(n)===n,'aclHide87 — 정상 = 같은 물건'); }
/* FD_KEEP = 고정 엔진 (FD_ENGINE.commit) 의 CHECKS 에서 c.lc · c.lb · c.req47 · c.bene · c.insRead · c.tbCount 를 안 쓰는 행과 같음 */
{ const fc=(HTML.match(/const FD_ENGINE = \{commit:'([0-9a-f]{40})'/)||[])[1], E=fc?git(fc,'fd_bench.html',path.join(__dirname,'../../CONTRACT_SEND')):'';
  if(E){ const blk=E.slice(E.indexOf('const CHECKS'),E.indexOf('function check(')), parts=blk.split(/(?=\{key:'fd:)/).slice(1), free=parts.filter(p=>!/c\.lc\b|c\.lb\b|c\.req47|c\.bene|c\.insRead|c\.tbCount|lcBits|c0\.lc/.test(p)).map(p=>p.match(/key:'([^']+)'/)[1]);
    eq(V.FD_KEEP.slice().sort(),free.slice().sort(),'FD_KEEP = fd_bench @'+fc.slice(0,7)+' 의 L/C 를 안 쓰는 행 ('+free.length+' / '+parts.length+')'); }
  else ok(false,'고정 fd_bench 를 읽지 못함 (CONTRACT_SEND 레포)'); }
{ const its=[{key:'fd:iv:42c',group:'Invoice',trial:true,would:'MATCH'},{key:'fd:iv:bene',group:'Invoice',trial:true,would:'INFO',detail:'L/C 59 を読めない'},{key:'fd:iv:origin',group:'Invoice',trial:true,would:'MATCH'},{key:'fd:tb:count:IV',group:'TO BANK',trial:true,would:'DIFF'},{key:'fd:pl:qty',group:'P/L',trial:true,would:'DIFF'},{key:'fd:new:x',group:'Invoice',trial:true,would:'MATCH'}];
  eq(DOC.fdHide87(its).map(i=>i.key),['fd:iv:origin','fd:pl:qty'],'fdHide87 — L/C 를 쓰는 행 · TO BANK 枚数 · 모르는 새 행 = 안 보임 (엄격 쪽)'); }
{ const its=[{id:'b_con',grp:'BL',ok:true},{id:'INS34',grp:'INS',ok:true},{id:'x_vessel',grp:'CROSS',ok:true},{id:'x_lc',grp:'CROSS',ok:false},{id:'x_hs_IV',grp:'CROSS',ok:true},{id:'bldate',grp:'CROSS',ok:true},{id:'d_1',grp:'DOCS',ok:false}];
  eq(DOC.fdcHide87(its).map(i=>i.id),['b_con','x_vessel','bldate'],'fdcHide87 — 保険 · 当社書類の文言 · L/C 番号 · HS (L/C) = 안 보임 · B/L · 船名 · B/L date = 그대로'); }

console.log('(b) Part 4 lcNoOf :21');
{ const T710="MT710 ADVICE OF A THIRD BANK'S DOCUMENTARY CREDIT SENDER'S BANK TEST BANK (EXAMPLE.TEST) SENDER'S REFERENCE :20 TESTREF0012800 DOCUMENTARY CREDIT NUMBER :21 TESTLC0096100 DATE OF ISSUE :31C NOV 23, 2026 APPLICANT :50 TESTCO LTD";
  eq(DOC.lcNoOf(T710),'TESTLC0096100','MT710 꼴 = :21 (DOCUMENTARY CREDIT NUMBER) 이 L/C 번호');
  eq(ODOC?ODOC.lcNoOf(T710):'(old?)','TESTREF0012800','옛 판 = :20 SENDER\'S REFERENCE (R83 거짓 값 재현)');
  eq(DOC.lcNoOf(':20: SENDER\'S REFERENCE TESTREF0012800\n:21: DOCUMENTARY CREDIT NUMBER TESTLC0096100\n:31C: 261123'),'TESTLC0096100','「21: DOCUMENTARY CREDIT NUMBER 値」 꼴도 :21');
  const same=["ISSUE OF A DOCUMENTARY CREDIT :27: SEQUENCE OF TOTAL 1/1 :20: DOCUMENTARY CREDIT NUMBER TESTLC0099 :31C: DATE OF ISSUE 261101",
    "DOCUMENTARY CREDIT NUMBER :20 TESTLC0099 DATE OF ISSUE :31C 261101", "AMENDMENT SENDER'S REFERENCE :20 TESTLC0099 RECEIVER'S REFERENCE :21 NONREF NUMBER OF AMENDMENT :26E 1",
    "MAIN REF NO : TESTLC0077", ":20: TESTLC0055 :31C: 261101", "DOCUMENTARY CREDIT NUMBER TESTLC0044 DATE", "NOTHING HERE", ""];
  ok(!!ODOC&&same.every(t=>DOC.lcNoOf(t)===ODOC.lcNoOf(t)),'MT700 · Amend (RECEIVER\'S REFERENCE :21) · MAIN REF · :20 · 그 밖 = 옛 판과 같음',same.map(t=>[DOC.lcNoOf(t),ODOC&&ODOC.lcNoOf(t)]));
  eq(DOC.lcNoOf(same[2]),'TESTLC0099','Amend 의 「RECEIVER\'S REFERENCE :21」 = L/C 번호로 잡지 않음 (:20 그대로)');
  eq(DOC.lcNoOf("SENDER'S REFERENCE :20 TESTREF0012800 DOCUMENTARY CREDIT NUMBER :21 AB"),'TESTREF0012800',':21 값이 너무 짧음 = 옛 길 그대로 (넓히지 않음)'); }

/* 가짜 세계 — AA 계약 = L/C · BB 계약 = T/T (fake.js) */
const WIP='古紙/-. 古紙書類/▲ 書類作成中', W0=X.world(), IV=W0.bookings[0].cr49f_invoice_no, IVT=W0.bookings[2].cr49f_invoice_no, FP=WIP+'/'+IV, LCD='古紙/LC/_READ';
const DRAFT=await BF.mkPdf([BF.draftItems({})]);
function mk(noRead){ const W=X.world(); W.itemBytes={}; const f=W.sp[FP].find(x=>x.name===IV+'_DRAFT.pdf'); if(f) W.itemBytes[f.id]=DRAFT; if(noRead) W.sp[LCD]=W.sp[LCD].filter(x=>!/^LRS-2611AA1\./.test(x.name)); return W; }
const isLcList=u=>/^GET /.test(u)&&decodeURIComponent(u).indexOf('/root:/'+LCD+':/children')>=0;
const INIT=W=>({init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); const f0=w.fetch; w.fetch=async(u,i)=>{ const m=((i&&i.method)||'GET').toUpperCase(); if(m==='GET'&&isLcList('GET '+u)&&W.lcFail>0){ W.lcFail--; W.req.push('GET '+u+' #429'); return {ok:false,status:429,statusText:'429',headers:{get:k=>/retry-after/i.test(k)?'0':null},json:async()=>({error:{code:'TooManyRequests'}}),text:async()=>''}; } return f0(u,i); }; }});
const OLDF=path.join(os.tmpdir(),'doc_tool_v49632_r87.html'); if(OLD) fs.writeFileSync(OLDF,OLD);
const open=async(W,h)=>{ const w=await X.page(W,{...INIT(W), html:h}); await X.until(()=>w.eval('CPS.state')==='ok',20000); await X.until(()=>w.eval("!!(S.folders['"+IV+"']&&S.folders['"+IV+"'].files)"),20000); return w; };
const run=async(w,js)=>{ w.__r=undefined; w.eval('Promise.resolve().then(async()=>{ try{ window.__r={ok:await ('+js+')}; }catch(e){ window.__r={err:String(e&&e.message||e)}; } })'); await X.until(()=>w.__r!==undefined,60000); return w.__r; };
const chk=iv=>"(async()=>{ const rec=await blCheckIv('"+iv+"'); S.blChk['"+iv+"']={rec, obl:rec}; const d=document.createElement('div'); d.innerHTML=blChkPanel('"+iv+"'); const o=document.createElement('div'); o.innerHTML=oblHtml('"+iv+"'); return {rec, t:d.textContent, red:[...d.querySelectorAll('.dt-c-diff')].map(e=>e.textContent), obl:o.textContent}; })()";

console.log('(c) B/L チェック (Part 1)');
{ const W=mk(true), w=await open(W,HFILE); const r=(await run(w,chk(IV))).ok||{};
  ok(r.rec&&r.rec.lcNone===true&&!r.rec.noLc&&!r.rec.lcErr&&/^L\/?C$/i.test(r.rec.pay)&&(r.rec.files||[]).length===0&&!r.rec.si,'L/C 계약 + 판독 0 = lcNone (검사 0 · noLc 0 · lcErr 0)',r.rec);
  ok(r.red&&r.red.indexOf(VN.NONE)>=0&&!/対象外/.test(r.t)&&!/フォルダにありません/.test(r.t),'화면 = 빨강 「L/C がまだ読み取られていません — 保存の入口から L/C を入れてください」 · 「対象外」 0',r.t);
  ok(r.obl&&r.obl.indexOf(VN.NONE)>=0,'OBL 쪽 (oblHtml) 도 같은 한 줄',r.obl);
  const a=(await run(w,"aclFetchCompass('"+IV+"').then(c=>({none:!!c.meta.lcNone87, err:c.meta.lcError||'', lc:!!c.lc, st:lcAt87('"+IV+"')}))")).ok;
  ok(a&&a.none&&!a.err&&!a.lc&&a.st&&a.st.none,'(d) aclFetchCompass — meta.lcNone87 · lcAt87 = {none}',a);
  const t=(await run(w,chk(IVT))).ok||{};
  ok(t.rec&&t.rec.noLc===true&&!t.rec.lcNone&&!t.rec.lcErr&&/対象外/.test(t.t)&&t.red.indexOf(VN.NONE)<0,'T/T 계약 = 「対象外」 그대로 (빨강 0)',[t.rec&&t.rec.pay,t.t]);
  const tt=(await run(w,"aclFetchCompass('"+IVT+"').then(c=>({none:!!c.meta.lcNone87, err:c.meta.lcError||'', st:lcAt87('"+IVT+"')}))")).ok; ok(tt&&!tt.none&&!tt.err&&tt.st===null,'(d) T/T = lcNone87 0 · lcAt87 null',tt); }
if(OLD){ const W=mk(true), w=await open(W,OLDF); const r=(await run(w,"(async()=>{ const rec=await blCheckIv('"+IV+"'); S.blChk['"+IV+"']={rec}; const d=document.createElement('div'); d.innerHTML=blChkPanel('"+IV+"'); return {rec, t:d.textContent}; })()")).ok||{};
  ok(r.rec&&r.rec.noLc&&/L\/C の契約ではない（または L\/C 保管所なし）— 対象外/.test(r.t),'되돌린 판 (v0.49.6.32) = 「対象外」 (고친 증상 재현)',r.t); }
{ const W=mk(false), w=await open(W,HFILE); const r=(await run(w,chk(IV))).ok||{};
  ok(r.rec&&!r.rec.lcNone&&!r.rec.noLc&&!r.rec.lcErr&&r.rec.lc==='TESTLC001'&&(r.rec.files||[]).length>0&&r.red.indexOf(VN.NONE)<0,'판독 있음 = 정상 검사 (바뀜 0)',r.rec&&[r.rec.lc,r.rec.files.length]);
  const a=(await run(w,"aclFetchCompass('"+IV+"').then(c=>({none:!!c.meta.lcNone87, err:c.meta.lcError||'', lc:!!c.lc, st:lcAt87('"+IV+"')}))")).ok; ok(a&&!a.none&&!a.err&&a.lc&&a.st===null,'(d) 판독 있음 = lcNone87 0 · lcAt87 null',a); }
{ const W=mk(false); W.lcFail=Infinity; const w=await open(W,HFILE); const r=(await run(w,chk(IV))).ok||{};
  ok(r.rec&&r.rec.lcErr==='Graph 429'&&!r.rec.lcNone&&!r.rec.noLc,'一覧 429 = lcErr 그대로 (R80 · lcNone 0)',r.rec);
  const a=(await run(w,"aclFetchCompass('"+IV+"').then(c=>({none:!!c.meta.lcNone87, err:String(c.meta.lcError||''), st:lcAt87('"+IV+"')}))")).ok; ok(a&&!a.none&&a.err==='Graph 429'&&a.st&&a.st.err==='Graph 429','(d) 一覧 429 = meta.lcError · lcAt87 = {err}',a);
  /* lcAt87 — 結果の時刻より前の いちばん新しい状態 */
  const z=(await run(w,"(()=>{ const k='TSTZ2699-01'; S.lc87=S.lc87||{}; S.lc87[k]=[{t:1000, st:{err:'A'}},{t:2000, st:null},{t:3000, st:{none:true}}]; return [lcAt87(k, new Date(1500).toISOString()), lcAt87(k, new Date(2500).toISOString()), lcAt87(k, new Date(3500).toISOString()), lcAt87(k, new Date(500).toISOString()), lcAt87('NONE-IV', new Date(3500).toISOString())]; })()")).ok;
  eq(z,[{err:'A'},null,{none:true},null,null],'lcAt87 — 그 결과를 만든 때의 상태 (뒤의 읽기 = 안 씀)'); }

console.log('(e) 화면 4 곳');
{ const W=mk(false), w=await open(W,HFILE);
  /* FD チェック — fdcHtml (결과 = 가짜) */
  const fdc=(await run(w,`(()=>{ const its=[{id:'b_con',grp:'BL',label:'Consignee',ok:true},{id:'INS34',grp:'INS',label:'保険金額',ok:true},{id:'INS35',grp:'INS',label:'保険条件',ok:false,why:'TEST'},{id:'x_vessel',grp:'CROSS',label:'船名',ok:true},{id:'x_lc',grp:'CROSS',label:'L/C 番号',ok:false,why:'IV にない'},{id:'d_1',grp:'DOCS',label:'受益者証明',ok:false,why:'TEST'}];
    const out={}; for(const [k,l] of [['err',{err:'Graph 429'}],['none',{none:true}],['ok',null]]){ S.fdc['TSTZ2699-0'+k.length]={res:{iv:'TSTZ2699-0'+k.length, lc87:l, items:its, sum:DOC.fdcSummary(its), counts:[{label:'Invoice',text:'3 通',src:'46A'}], pages:['IV'], file:'TSTZ_FD.pdf', at:new Date().toISOString()}};
      const d=document.createElement('div'); d.innerHTML=fdcHtml('TSTZ2699-0'+k.length); out[k]={t:d.textContent, first:(d.querySelector('.av-concl')||{}).textContent||'', cls:[...d.querySelectorAll('.av-concl')].map(e=>e.className).join('|'), rows:[...d.querySelectorAll('td')].map(e=>e.textContent).join('|')}; } return out; })()`)).ok;
  ok(fdc&&fdc.err.first==='L/C を読めませんでした（Graph 429）— 少し待ってもう一度'&&!/保険金額|保険条件|受益者証明|L\/C 番号|46A|3 通/.test(fdc.err.t)&&/船名|B\/L/.test(fdc.err.t)&&!/av-ok/.test(fdc.err.cls),'FD チェック lcError = 맨 위 한 줄 · 保険 · 文言 · L/C 番号 · L/C 通数 0 · 緑 0',fdc&&fdc.err);
  ok(fdc&&fdc.none.first===VN.NONE&&!/受益者証明|保険条件/.test(fdc.none.t),'FD チェック 판독 0 = 「まだ読み取られていません」 + L/C 행 0',fdc&&fdc.none.first);
  ok(fdc&&!/L\/C を読めませんでした|まだ読み取られていません/.test(fdc.ok.t)&&/保険条件/.test(fdc.ok.t)&&/受益者証明/.test(fdc.ok.t)&&/3 通/.test(fdc.ok.t),'FD チェック 정상 = 바뀜 0',fdc&&fdc.ok.t.slice(0,300));
  /* FD タブ — fdTabHtml0 (S.fdRes = 가짜 · lc87Note = その時の状態) */
  const fdt=(await run(w,`(async()=>{ await loadFdEngine(); const its=[{key:'fd:iv:42c',group:'Invoice',label:'決済条件 = L/C 42C',trial:true,would:'DIFF',status:'INFO',detail:''},{key:'fd:iv:bene',group:'Invoice',label:'BENEFICIARY',trial:true,would:'INFO',status:'INFO',detail:'L/C 59 を読めない'},{key:'fd:iv:origin',group:'Invoice',label:'COUNTRY OF ORIGIN',trial:true,would:'MATCH',status:'INFO',detail:''},{key:'fd:pl:qty',group:'P/L',label:'P/L 数量',trial:true,would:'NOTATION',status:'INFO',detail:''}];
    const out={}; for(const [k,m] of [['err',{lcError:'Graph 429'}],['none',{lcNone87:true}],['ok',{}]]){ const iv='TSTY2699-0'+k.length; lc87Note(iv, m); const at=new Date(Date.now()+5).toISOString(); S.fdRes[iv]={res:{items:its, trialDiff:1, read:[]}, at, webs:{}, aiNote:''};
      const d=document.createElement('div'); d.innerHTML=fdTabHtml0({iv, cells:{fd:{s:'todo', why:''}}, x:{}}); out[k]={t:d.textContent, first:(d.querySelector('.av-concl')||{}).textContent||'', cls:[...d.querySelectorAll('.av-concl')].map(e=>e.className).join('|')}; } return out; })()`));
  const F=fdt&&fdt.ok;
  ok(F&&F.err.first==='L/C を読めませんでした（Graph 429）— 少し待ってもう一度'&&!/決済条件|BENEFICIARY|L\/C 59/.test(F.err.t)&&/COUNTRY OF ORIGIN/.test(F.err.t)&&/相違 0（試験）/.test(F.err.t)&&!/av-ok/.test(F.err.cls),'FD タブ lcError = 맨 위 한 줄 · L/C 쪽 행 0 · 수 = 보인 행만 · 緑 0',F?F.err:fdt);
  ok(F&&F.none.first===VN.NONE&&!/決済条件/.test(F.none.t),'FD タブ 판독 0 = 「まだ読み取られていません」',F&&F.none.first);
  ok(F&&!/L\/C を読めませんでした|まだ読み取られていません/.test(F.ok.t)&&/決済条件/.test(F.ok.t)&&/相違 1（試験）/.test(F.ok.t),'FD タブ 정상 = 바뀜 0',F&&F.ok.t.slice(0,300));
  /* B/L 照合 — blTabHtml (엔진 viewHtml · B = L/C 保管所 의 REF_NOLC 행) */
  const bl=(await run(w,`(async()=>{ await loadBlEngine(); S.blRes=S.blRes||{}; const B=[{item:'L/C 判読', result:'REF_NOLC', lc_quote:'', draft:'', note:''}]; const out={};
    for(const [k,l] of [['err',{err:'Graph 429'}],['none',{none:true}],['ok',null]]){ const iv='TSTX2699-0'+k.length; S.blRes[iv]={res:Object.assign({iv, verdict:'一致', conclusion:'一致 (表記差 0 · 参考 0)', A:[{field:'POL', class:'SAME', why:''}], B, CP:[], file:'TSTX_DRAFT.pdf', editions:[1], src:'TEST', allEditions:[]}, l?{lc87:l}:{}), at:new Date().toISOString(), files:{}};
      const d=document.createElement('div'); d.innerHTML=blTabHtml({iv, cells:{bl:{s:'todo', why:''}}, x:{}}); out[k]={t:d.textContent, first:(d.querySelector('.av > .av-concl, details .av-concl')||{}).textContent||''}; } return out; })()`));
  const L=bl&&bl.ok;
  ok(L&&/L\/C を読めませんでした（Graph 429）— 少し待ってもう一度/.test(L.err.t)&&!/保管所に未登録|B\. L\/C 保管所/.test(L.err.t)&&/積地/.test(L.err.t),'B/L 照合 lcError = 한 줄 · 「参考 (保管所に未登録)」 행 0 · S/I 쪽 그대로',L?L.err.t.slice(0,400):bl);
  ok(L&&L.err.t.indexOf('L/C を読めませんでした')<L.err.t.indexOf('一致 (表記差'),'B/L 照合 — 한 줄이 결론보다 위',L&&L.err.t.slice(0,300));
  ok(L&&L.none.t.indexOf(VN.NONE)>=0&&!/保管所に未登録/.test(L.none.t),'B/L 照合 판독 0 = 「まだ読み取られていません」 · 未登録 0',L&&L.none.t.slice(0,300));
  ok(L&&/保管所に未登録/.test(L.ok.t)&&!/L\/C を読めませんでした|まだ読み取られていません/.test(L.ok.t),'B/L 照合 정상 (L/C 아님 · lc87 없음) = 바뀜 0',L&&L.ok.t.slice(0,300));
  /* B/L 照合 — blCompareOne 이 lc87 을 결과에 (판독 0 세계) */
  const W2=mk(true), w2=await open(W2,HFILE); const bc=(await run(w2,"blCompareOne('"+IV+"').then(r=>({lc87:r.lc87||null, pay:r.pay}))")).ok;
  ok(bc&&bc.pay==='LC'&&bc.lc87&&bc.lc87.none,'blCompareOne — L/C 계약 + 판독 0 = res.lc87 {none} (기록에도)',bc);
  const bc2=(await run(w,"blCompareOne('"+IV+"').then(r=>({lc87:r.lc87||null, pay:r.pay}))")).ok; ok(bc2&&bc2.lc87===null,'blCompareOne — 판독 있음 = lc87 없음 (기록 바뀜 0)',bc2);
  /* ACL 照合 — aclTabHtml (엔진 viewHtml) */
  const ac=(await run(w,`(async()=>{ await loadAclEngine(); if(!S.aclE) return {skip:'aclE'}; const out={};
    for(const [k,m] of [['err',{lcError:'Graph 429'}],['none',{lcNone87:true}],['ok',{}]]){ const res={verdict:'完全一致', conclusion:'完全一致', meta:m, items:[{group:'S/I',key:'consignee',label:'Consignee',status:'MATCH',expected:'A',actual:'A',detail:'',kind:''},{group:'L/C',key:'lc:none',label:'L/C 判読',status:'INFO',expected:'',actual:'',detail:'L/C 判読なし — 保管所 (古紙/LC/_READ) に未登録',kind:''}], expected:{}, totals:{}, kinds:{}};
      const r={iv:'TSTW2699-01', cells:{acl:{s:'todo', fresh:true, why:''}}, x:{acl:{result:res, runId:'T'}}}; let t=''; try{ const d=document.createElement('div'); d.innerHTML=aclTabHtml(r); t=d.textContent; out[k]={t, first:(d.querySelector('.av-concl')||{}).textContent||''}; }catch(e){ out[k]={err:String(e.message||e)}; } } return out; })()`));
  const AC=ac&&ac.ok;
  if(AC&&AC.skip) ok(false,'ACL 엔진 없음 — 시험 못 함',AC);
  else { ok(AC&&AC.err.first==='L/C を読めませんでした（Graph 429）— 少し待ってもう一度'&&!/L\/C 判読/.test(AC.err.t),'ACL 照合 lcError = 맨 위 한 줄 · L/C 행 (未登録 · 参考) 0',AC?AC.err:ac);
    ok(AC&&AC.none.first===VN.NONE&&!/L\/C 判読/.test(AC.none.t),'ACL 照合 판독 0 = 「まだ読み取られていません」 · 未登録 0',AC&&AC.none);
    ok(AC&&!/L\/C を読めませんでした|まだ読み取られていません/.test(AC.ok.t)&&/L\/C 判読/.test(AC.ok.t),'ACL 照合 정상 (meta 에 lcError · lcNone87 없음) = 바뀜 0',AC&&AC.ok&&AC.ok.t.slice(0,300)); } }

console.log((fail?'❌':'✅')+' v49633 '+pass+'/'+(pass+fail));
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL (예외)',e&&e.stack||e); process.exit(1); });
