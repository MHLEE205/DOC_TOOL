/* v0.49.6.67 시험 (지시서 D-00 R96X3 · 형님 결정 #117 · #118 · #20) — 가짜 값만 (TEST TRADING · example.test · TSTU…) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.67 · 푸터 ✦ · r96x3 로 되돌리면 v0.49.6.66 (5f6c976) 와 바이트 같음 · 바뀐 함수 = blkRun · fdTabHtml0 · psFdHtml · 새 함수 = late117 · late117Ps · 쓰기 함수 글자 그대로 · LC_REQ = lc_req_lib 1.3 · 使い方 m55
   (a) #117 B/L チェック obdate: On Board > 44C = ✗ 그대로 + 「遅れ船積 — Amend 依頼（44C 延長） / できなければ 銀行へ LG」 · late117 = true / 44C 앞 = ✓ 그대로 · 44C 빈 = 不明 그대로 (옛 판과 같음)
   (b) late117 글: 날짜 · 담당 · 없는 때 = 「銀行に出す前に」 / late117Ps: NG 행 중 L/C 쪽이 44C · 船積期限 + 書類 쪽이 On Board · 船積日 · 後 = 1 · 다른 NG (L/C NO · TEL) = 0 · 要目視 = 0
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96z').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.68 (R96Z): R96Z 바뀜 되돌림 (새 시험 = v49668.js) */
const R=require('./r96x3');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5f6c976:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const st=r=>!r?'-':r.ok===true?'✓':r.ok===null?'不明':r.minor?'△':'✗';
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.67<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.67'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.67 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96x3 로 되돌리면 v0.49.6.66 (5f6c976) 와 바이트 같음');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:fdTabHtml0','doc-app:psFdHtml','doc-core:blkRun'],'바뀐 함수 = blkRun (obdate) · fdTabHtml0 (FD タブ) · psFdHtml (ミツナリ送付前確認)');
  eq(gone,[],'없어진 함수 0'); eq(added.map(k=>k.split(':')[1]),['late117','late117Ps'],'새 함수 = late117 · late117Ps');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.filter(k=>A[k]!==B[k])); }
else ok(false,'5f6c976 을 읽지 못함');
ok(/const LC_REQ = \{commit:'7f78045aa7a05c74bae62d1adf83867439b19164', path:'tools\/lc_req_lib\.mjs', sha256:'37e968655cb1ac025243a4f85fa784062b1a14b19fbf7ce6a1f5580a23eb2713', ver:'1\.3'\}/.test(HTML),'LC_REQ = lc_req_lib 1.3 (7f78045 · sha256)');
ok(!HG.test(JSON.stringify(DOC.V49667,(k,v)=>v instanceof RegExp?v.source:v)),'V49667 한글 0');
{ const M=require('./r96z').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), t=JSON.stringify(M);   /* v0.49.6.68: m56 → m55 */
  ok(M.version==='m55'&&M.tool==='v0.49.6.67','使い方 m55 · tool v0.49.6.67',{v:M.version,t:M.tool});
  ok((t.match(/遅れ船積 — Amend 依頼（44C 延長） \/ できなければ 銀行へ LG/g)||[]).length>=2,'使い方 6 · 8-3 = 遅れ船積 줄'); ok(!HG.test(t),'使い方 한글 0'); }
console.log('(a) #117 B/L obdate');
const BLH='SEA WAYBILL\nSHIPPER TEST TRADING CO., LTD. example.test\nCONSIGNEE TO ORDER\nNOTIFY PARTY SAME AS CONSIGNEE\nB/L NO. TSTU2699001\n';
const ONE=BLH+'DATE LADEN ON BOARD\n08 DEC 2026\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n08 DEC 2026\n';
const obd=(D,t,latest)=>D.blkRun([{id:'obdate', cls:'C5', label:'ON BOARD 表示と日付', want:'ON BOARD', latest, src:'L/C 44C '+latest}], D.blkDocText(t)).items[0];
{ const r=obd(DOC,ONE,'2026-12-01'); eq(st(r),'✗','(a1) On Board 12/08 > 44C 12/01 = ✗ 그대로 (ゆるめない #20)');
  eq(r.why,'船積日 2026-12-08 が 44C 2026-12-01 より後 — 遅れ船積 — Amend 依頼（44C 延長） / できなければ 銀行へ LG · 銀行に出す前に','(a1) 이유 = やること'); ok(r.late117===true,'(a1) late117 표시');
  if(DOC0){ const r0=obd(DOC0,ONE,'2026-12-01'); eq([st(r0),r0.why],['✗','船積日 2026-12-08 が 44C 2026-12-01 より後'],'(a1) 옛 판 = ✗ · 이유만 (할 일 없음)'); } }
{ const r=obd(DOC,ONE,'2027-01-15'); eq([st(r),r.why||'',!!r.late117],['✓','',false],'(a2) 44C 앞 = ✓ 그대로'); if(DOC0) eq(JSON.stringify(r),JSON.stringify(obd(DOC0,ONE,'2027-01-15')),'(a2) 옛 판과 같음'); }
{ const r=obd(DOC,ONE,''); eq(st(r),'不明','(a3) 44C 빈 = 不明 그대로'); if(DOC0) eq(JSON.stringify(r),JSON.stringify(obd(DOC0,ONE,'')),'(a3) 옛 판과 같음'); }
console.log('(b) late117 · late117Ps');
eq(DOC.late117('2026-12-08','2026-12-01','TS'),'遅れ船積 — Amend 依頼（44C 延長） / できなければ 銀行へ LG（On Board 2026-12-08 > 44C 2026-12-01） · 担当 TS · 銀行に出す前に','(b1) 날짜 · 담당');
eq(DOC.late117('','',''),'遅れ船積 — Amend 依頼（44C 延長） / できなければ 銀行へ LG · 銀行に出す前に','(b2) 날짜 · 담당 없음');
const NG=(o)=>Object.assign({status:'ng', tag:'', req:'', doc:'B/L', quote:'', why:'', fix_ja:''},o);
eq(DOC.late117Ps([NG({tag:'44C', req:'LATEST DATE OF SHIPMENT 261201', quote:'SHIPPED ON BOARD 08 DEC 2026', why:'On Board が 44C より後'})]).length,1,'(b3) 44C × On Board 의 NG = 1');
eq(DOC.late117Ps([NG({tag:'47A', req:'ALL DOCUMENTS MUST SHOW L/C NO. TLC0999', quote:'L/C NO. TLC0998', why:'番号が違う'}), NG({tag:'46A', req:'TEL: 000-0000', quote:'TELL: 000-0000', why:'綴り'})]).length,0,'(b4) 다른 NG = 0');
eq(DOC.late117Ps([Object.assign(NG({tag:'44C', req:'LATEST DATE OF SHIPMENT', quote:'ON BOARD', why:'後'}),{status:'review'})]).length,0,'(b5) 要目視 = 0 (NG 만)');
eq(DOC.late117Ps(null).length,0,'(b6) 빈 = 0');
console.log((fail?'FAIL':'PASS')+' v49667 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
