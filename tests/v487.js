/* v0.48.7 시험 (지시서 D-00 R23 · 결정 #22) — 가짜 PDF · 가짜 번호 (TEST · 2699 · example.test) · 네트워크 없음 · 메일 · 下書き 0. node v487.js [html]
   保存の入口: 메일에서 온 L/C (案) = L/C 로 묻지도 · 저장도 · 판독도 하지 않음 (対象外 · 접힌 「済み」 안) · 置いた = 그대로
   (a) 메일 · 이름 LC DRAFT · 글자 있는 L/C → 対象外 · L/C 판독 0 (b) 메일 · 이름 LC · 글자 없음 → 対象外 · 묻기 0 (c) 메일 · その他 + 이름 LC → 対象外
   (d) 置いた (a) (b) (c) = 그대로 (판독 · 「L/C ですか？」) (e) 메일 ACL · B/L Draft = 그대로 (f) 対象外 행 = 접힌 곳만 · 「次にやること」 0 (g) K1 ~ K6 (글자) · 바뀐 함수 · 쓰기 함수
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const X=require('./fake'), R=require('./acl_fx/pdfread'), BF=require('./bl_fx/draft');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24').html(fs.readFileSync(HFILE,'utf8'));   /* v0.48.8 (R24): R24 바뀜 (左一覧の見出し · 판) 을 되돌린 꼴로 v0.48.7 시험 */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/, INIT={init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); }};
const MSG='L/C の案（メール）— 保存しません。正本は銀行サイトからダウンロードして「置く」';

(async()=>{
console.log('버전 · 푸터 · 상수');
ok(/<title>LEENAI D-00 書類ツール v0\.48\.7<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.7'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.48.7 (title · CFG 1 곳) · 푸터');
ok(DOC.V487&&DOC.V487.MSG===MSG&&typeof DOC.mailLcSkip==='function','DOC.V487 (문구 = 지시서 그대로 · 1 곳) · mailLcSkip');
ok((HTML.match(/L\/C の案（メール）— 保存しません/g)||[]).length===1,'문구 = 상수 한 곳뿐');
{ const V=DOC.V487.SUB+DOC.V487.MSG; ok(!HANGUL.test(V),'K4: 문구 한글 0'); ok(!/\{"|\["|null|undefined|\[object|crcf9_|cr49f_|NaN/.test(V),'K3: 문구에 안쪽 값 0'); ok(!/[a-z]+ [a-z]+ [a-z]+ [a-z]+ [a-z]+/.test(V),'K4: 영어 설명 문장 0'); }
{ const m={src:'メール', name:'x.pdf'}, s={src:'メール（担当）', name:'x.pdf'}, p={src:'置いた', name:'x.pdf'};
  ok(DOC.mailLcSkip(m,'text')===true&&m.res==='対象外'&&m.msg===MSG&&m.kind.ok===false&&m.kind.skip===true&&!m.kind.lc&&m.kind.mailLc==='text','メール = 対象外 (kind.lc 없음 · 保存 · 契約 고르기 0)',m);
  ok(DOC.mailLcSkip(s,'scan')===true&&s.res==='対象外','メール（担当） = 対象外');
  ok(DOC.mailLcSkip(p,'text')===false&&p.res===undefined&&p.kind===undefined,'置いた = 손대지 않음'); ok(DOC.mailLcSkip(null)===false,'null 안전');
  const K=n=>DOC.saveKind(n,''); eq([DOC.mailLcName('LC COPY 2699.pdf','',K('LC COPY 2699.pdf')),DOC.mailLcName('LC DRAFT 2699.pdf','',K('LC DRAFT 2699.pdf')),DOC.mailLcName('LC DRAFT 2699.pdf','BLDRAFT',K('LC DRAFT 2699.pdf')),DOC.mailLcName('LC 2699.pdf','NACCS',K('LC 2699.pdf')),DOC.mailLcName('TST2699-01_FD LC.pdf','',K('TST2699-01_FD LC.pdf')),DOC.mailLcName('INVOICE LC 123.pdf','',K('INVOICE LC 123.pdf')),DOC.mailLcName('TST2699-01_ACL LC.pdf','',K('TST2699-01_ACL LC.pdf')),DOC.mailLcName('SAMPLE COPY.pdf','',K('SAMPLE COPY.pdf')),DOC.mailLcName('TST2699-01 LC NO 1_BL DRAFT.pdf','',K('TST2699-01 LC NO 1_BL DRAFT.pdf')),DOC.mailLcName('LC 1 FRT MEMO.pdf','',K('LC 1 FRT MEMO.pdf')),DOC.mailLcName('LC 1_BLDRAFT.pdf','',K('LC 1_BLDRAFT.pdf'))],[true,true,false,false,false,false,false,false,false,false,false],'mailLcName: 이름 L/C + その他 · 이름에 B/L 없는 DRAFT = 案 / 中身 B/L · ACL · FD · IV · 이름에 B/L · FRT MEMO · 다른 이름 = 아님'); }

/* 가짜 PDF */
const LCP=await BF.mkPdf([[{x:40,y:60,t:'ISSUE OF A DOCUMENTARY CREDIT'},{x:40,y:80,t:':20: DOCUMENTARY CREDIT NUMBER TESTLC2699001'},{x:40,y:100,t:':27: SEQUENCE OF TOTAL 1/1'},{x:40,y:120,t:':50: APPLICANT SAMPLE BUYER CO LTD'}]]);
const SCAN=await BF.mkPdf([[]]);
const OTH=await BF.mkPdf([[{x:40,y:60,t:'SAMPLE BUYER CO LTD REVISED TERMS FOR REFERENCE'}]]);
const W=X.world(); const w=await X.page(W,{...INIT, html:require('./r24c').tmp(), ls:{doc_tool_who:'all'}});   /* v0.49.0 (R24C): 保存の入口 の帯 (v490.js) を 되돌린 꼴 (임시 파일) で */ w.pdfjsLib=R.pdfjsForWindow();
await X.until(()=>w.eval('typeof saveProcess==="function"'),5000).catch(()=>{});
w.eval("window.__LCP=[]; lcProcess=(o=>async(r,lk)=>{ window.__LCP.push(r.name); r.res='LCP'; return r; })(lcProcess)");   /* L/C 판독 길 = 부른 것만 기록 (판독 · 저장 0) */
let n=900; const run=async(src, name, bytes)=>{ w.__O={src, name, attName:name, subject:'', mailId:src==='置いた'?'':'m'+n, at:new Date().toISOString(), id:++n}; w.__O.bytes=Uint8Array.from(bytes).buffer; await w.eval('saveProcess(window.__O)'); return w.__O; };
const C=[['LC DRAFT TESTLC2699001.pdf',LCP,'text'],['LC TESTLC2699001 SAMPLE BANK.pdf',LCP,'text'],['LC 0999IL2699001.pdf',SCAN,'scan'],['LC COPY 2699 REVISED.pdf',OTH,'name'],['LC DRAFT 2699.pdf',OTH,'name']];   /* 案 (見出しあり) · 正本らしい · スキャン · その他 · 名前だけ DRAFT (= 前は B/L Draft と誤る) */

console.log('(a) (b) (c) 메일 → 対象外 · 판독 0 · 묻기 0');
const mailRows=[];
for(const src of ['メール','メール（担当）']) for(const [nm,b,how] of C){ const r=await run(src,nm,b); mailRows.push(r);
  ok(r.res==='対象外'&&r.msg===MSG&&r.kind&&r.kind.mailLc===how&&!r.kind.lc,'메일 ('+src+') '+how+' = 対象外 · 「L/C ですか？」 0',{res:r.res,msg:r.msg,kind:r.kind}); }
ok(w.eval('window.__LCP').length===0,'메일 = L/C 판독 길 (lcProcess) 0 번',w.eval('window.__LCP'));

console.log('(d) 置いた = 그대로');
{ const a=await run('置いた',C[1][0],LCP), b=await run('置いた',C[2][0],SCAN), c=await run('置いた',C[3][0],OTH), a0=await run('置いた',C[0][0],LCP), e0=await run('置いた',C[4][0],OTH);
  ok(!(a0.kind&&a0.kind.mailLc)&&a0.msg!==MSG&&!(e0.kind&&e0.kind.mailLc)&&e0.msg!==MSG,'置いた 「LC DRAFT」 = R23 의 対象外 아님 (v0.48.6 그대로)',{a0:[a0.res,a0.kind&&a0.kind.label],e0:[e0.res,e0.kind&&e0.kind.label]});
  ok(a.res==='LCP'&&w.eval('window.__LCP').indexOf(C[1][0])>=0,'置いた 글자 L/C = L/C 판독 길 (lcProcess)',{res:a.res});
  ok(b.res==='L/C ですか？'&&b.kind&&b.kind.lc&&b.msg===DOC.V36.SCAN_MSG,'置いた 스캔 + 이름 LC = 「L/C ですか？」',{res:b.res,msg:b.msg});
  ok(c.res==='L/C ですか？'&&c.kind&&c.kind.lc&&c.msg===DOC.V474.OTHER_WHY,'置いた その他 + 이름 LC = 「L/C ですか？」',{res:c.res,msg:c.msg,kind:c.kind});
  ok(!DOC.mailLcSkip({src:'置いた'}),'置いた 표시 = mailLcSkip false'); }

console.log('(e) 메일 ACL · B/L Draft · 그 밖 = 그대로 (置いた 와 같은 판단)');
{ const D=[['TST2699-01_ACL.pdf',await BF.mkPdf([[{x:40,y:60,t:'DOCK RECEIPT TST2699-01 BOOKING TESTBK1'}]])],['TST2699-01_BL DRAFT.pdf',await BF.mkPdf([[{x:40,y:60,t:'BILL OF LADING DRAFT TST2699-01 SHIPPER SAMPLE EXPORT CO LTD'}]])],['TST2699-01 LC NO TESTLC2699001_BL DRAFT.pdf',await BF.mkPdf([[{x:40,y:60,t:'BILL OF LADING DRAFT TST2699-01 L/C NO. TESTLC2699001'}]])]];
  for(const [nm,b] of D){ const m=await run('メール',nm,b), p=await run('置いた',nm,b);
    ok(m.msg!==MSG&&!(m.kind&&m.kind.mailLc)&&m.res===p.res&&(m.kind&&m.kind.key)===(p.kind&&p.kind.key),'메일 '+nm+' = 置いた 와 같은 판단 ('+m.res+' · '+(m.kind&&m.kind.label)+')',{m:{res:m.res,msg:m.msg,k:m.kind},p:{res:p.res,k:p.kind}}); } }

console.log('(f) 対象外 행 = 접힌 「済み」 안 · 「次にやること」 0');
{ w.eval('SAVE.rows=[]; SAVE.showRest=false;'); w.__M=mailRows; w.eval('window.__M.forEach(r=>SAVE.rows.push(r)); renderInbox();');
  const box=w.document.getElementById('dtInbox'), h=box.innerHTML, t=box.textContent;
  ok(!/data-svscan=/.test(h)&&!/L\/C ですか？/.test(t),'「L/C ですか？」 버튼 · 글 0');
  ok(!(t.indexOf(MSG)>=0),'접힌 동안 = 문구 안 보임 (위 목록 0)');
  ok(/済み 10 件（開く）/.test(t),'「済み 10 件（開く）」 버튼만',t.slice(0,300));
  ok(/新しい書類 <b>0<\/b>|新しい書類 0 件/.test(h),'새 서류 (할 일) 0 건');
  w.eval('SAVE.showRest=true; renderInbox();'); const h2=w.document.getElementById('dtInbox').innerHTML, d=w.document.querySelector('#dtInbox .sv-done');
  ok(d&&(d.textContent.split(MSG).length-1)===10&&/st-na">対象外/.test(d.innerHTML),'열면 = 「済み」 안 · 対象外 (회색) · 문구 10 줄',d&&d.textContent.slice(0,200));
  ok(!/data-svsave=|data-svscan=|data-svlcno=/.test(h2)&&!/data-svsel=/.test(d.innerHTML),'保存する · はい · L/C 번호 · 契約/Invoice 고르기 0');
  const nx=(w.document.body.textContent||''); ok(nx.indexOf(MSG)>=0&&!qa(w,'.tl-row,.v8-next,[data-next]').some(e=>e.textContent.indexOf(MSG)>=0),'次にやること · 今日やること 행에 없음');
  ok(W.writes.every(x=>/doc_tool\/save_log\//.test(decodeURIComponent(x.url))),'쓰기 = 対象外 기록 (save_log · 기존 규칙) 뿐 · L/C 저장 · _READ · 古紙/LC 0',W.writes.map(x=>decodeURIComponent(x.url)).slice(0,5));
  ok(!W.writes.some(x=>/\/LC\/|_READ|lc_read/i.test(decodeURIComponent(x.url))),'古紙/LC · _READ · lc_read 쓰기 0'); }
w.close();

console.log('(g) 바뀐 함수 · 쓰기 함수 (v0.48.6 4641228 ↔ v0.48.7)');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','4641228:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(OLD){ const acorn=require('acorn'), R23=require('./r23'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(OLD), B=fns(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq({changed,gone,added},{changed:['doc-app:saveProcess'],gone:[],added:['doc-core:mailLcName','doc-core:mailLcSkip']},'바뀐 함수 = saveProcess (판단 분기) 하나 · 새 = mailLcSkip · mailLcName · 없어진 0');
  changed.forEach(k=>ok(R23.fn(B[k])===A[k],'바뀜 = R23 허용 줄뿐: '+k));
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','aclAutoDraftRun','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','saveLog','saveRemember','lcProcess','lcScanAnswer','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','openSettings','autoSaveRun','svAutoRun','autoRecord','blChkSave','blChkAi','renderInbox']
    .forEach(nm=>ok(A['doc-app:'+nm]===undefined||B['doc-app:'+nm]===A['doc-app:'+nm],'같음 = '+nm));
  ok(Object.keys(A).filter(k=>/:guard/.test(k)).every(k=>A[k]===B[k]),'guard* = 문자 그대로');
  ok(R23.html(HTML)===OLD,'index.html 전체 = v0.48.6 + R23 허용 바뀜뿐 (되돌리면 바이트 같음)');
  const OL=new Set(OLD.split('\n')), nl=HTML.split('\n').filter(l=>!OL.has(l)), nc=l=>l.replace(/\/\*[\s\S]*?(?:\*\/|$)/g,''); ok(nl.every(l=>!HANGUL.test(nc(l))),'새 줄 한글 0 (주석 밖)',nl.filter(l=>HANGUL.test(nc(l))).map(l=>l.slice(0,80))); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log(fail?'FAIL v487 — pass '+pass+' fail '+fail:'PASS v487 — pass '+pass+' fail 0');
process.exit(fail?1:0);
function qa(w,s){ return [...w.document.querySelectorAll(s)]; }
})().catch(e=>{ console.log('FAIL v487 — 예외',e&&e.stack||e); process.exit(1); });
