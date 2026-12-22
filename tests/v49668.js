/* v0.49.6.68 시험 (지시서 D-00 R96Z · ミツナリ M-86 · 형님 #120 · M-58 · #52 · #20) — 가짜 값만 (TST2699 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.68 · 푸터 ✦ · r96z 로 되돌리면 v0.49.6.67 (02afd58) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m56
   (a) aclScanMake — 문지기 guardAsk 그대로 통과 (kind acl_scan · scope iv · tab acl · card = sha256 · path · fmt) / 안내 글에 acl_bench 0
   (b) aclScanState — none (안내 + 단추) · wait (약 n 분) · stop (20 분) · done · fail (이유)
   (c) aclCopies68 — 같은 sha256 = 1 개 (가장 옛 것) · 「写し」 이름 · 다른 중身 · hash 빈 = 그대로
   (d) outIv68 — 이름의 Invoice 가 一覧 에 없음 = 그 번호 · 있음 · 번호 없음 = ''
   (e) drIs68 — HEUNG-A 꼴 「… DR.pdf」 · 전각 「ＤＯＣＫ ＲＥＣＥＩＰＴ」 = ACL / B/L · DRAFT · MEMO 이름 · BILL OF LADING 글 = 아님
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96h').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.69 (R96H): R96H 바뀜 되돌림 (새 시험 = v49669.js) */
const R=require('./r96z');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','02afd58:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.68<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.68'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.68 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96z 로 되돌리면 v0.49.6.67 (02afd58) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:aclCompareOne','doc-app:aclTabAfter','doc-app:aclTabHtml','doc-app:saveJudgeRow','doc-app:saveProcess','doc-app:saveRemember','doc-app:scanAiFor'],'바뀐 함수 = ACL 照合 · ACL タブ · 保存の入口 판단 (saveDo 아님)');
  eq(gone,[],'없어진 함수 0');
  eq(added.map(k=>k.split(':')[1]).sort(),['aclCopies68','aclCopyScan68','aclScanMake','aclScanState','as68Html','as68Req','as68Send','as68Wait','drIs68','outIv68','saveSameSha68'],'새 함수');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  ok(['doc-app:askPut','doc-app:askReplyGet','doc-app:aclRerun'].every(k=>A[k]===B[k]),'askPut · askReplyGet · aclRerun 글자 그대로'); }
else ok(false,'02afd58 을 읽지 못함');
ok(!HG.test(JSON.stringify(DOC.V49668,(k,v)=>v instanceof RegExp?v.source:v)),'V49668 한글 0');
ok(!/acl_bench で読むと照合できます/.test(HTML),'「acl_bench で読むと照合できます」 0 (직원에게 떠넘기는 안내 없앰)');
ok(/return ai\?\{why:E\.SCAN_NOT_NACCS\+' — '\+DOC\.V49668\.NEED, ai, need:\{sha\}\}:\{why:DOC\.V49668\.NEED, need:\{sha\}\};/.test(HTML),'scanAiFor 판독 없음 = NEED + need (sha)');
ok(/row\.out68\|\|\['重複','同じ内容','対象外'\]/.test(HTML),'saveRemember: 一覧にない対象外 = 기억 0');
{ const M=require('./r96h').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(M);
  ok(M.version==='m56'&&M.tool==='v0.49.6.68','使い方 m56 · tool v0.49.6.68',{v:M.version,t:M.tool});
  ok(t.indexOf('AI で読み取る（約 5 分）')>=0&&t.indexOf('同じ ACL の写し')>=0&&t.indexOf('対象外（COMPASS の一覧に無い Invoice')>=0&&t.indexOf('保存済（その名前）')>=0,'使い方 5 · 9 장 = 새 줄'); ok(!HG.test(t),'使い方 한글 0'); }
console.log('(a) aclScanMake · 문지기');
const need={sha:'a'.repeat(64), fmt:'OTHER', fileId:'X1', name:'TST2699-01_ACL.pdf', size:80330, path:'古紙/-. 古紙書類/▲ 書類作成中/TST2699-01/TST2699-01_ACL.pdf'};
const ms=Date.UTC(2026,11,18,3,0,0), a=DOC.aclScanMake({code:'T1', who:'t@example.test', iv:'tst2699-01', need, ver:'0.49.6.68', ms, rnd:'ab12'});
eq([a.kind,a.scope,a.iv,a.tab,a.text],['acl_scan','iv','TST2699-01','acl','ACL の AI 読み取り（乙仲様式）'],'(a1) kind · scope · iv · tab · text');
eq([a.card.sha256,a.card.path,a.card.fmt,a.card.file_id,a.card.size],[need.sha,need.path,'OTHER','X1','80330'],'(a2) card');
let gk=''; try{ gk=DOC.guardAsk(DOC.askPath(DOC.askDay(ms), a.ask_id), JSON.stringify(a,null,1)); }catch(e){ gk='ERR '+e.message; } eq(gk,'ask','(a3) 문지기 guardAsk 그대로 통과');
console.log('(b) aclScanState');
const V=DOC.V49668;
eq(DOC.aclScanState(null,null,ms),{st:'none', line:V.NEED},'(b1) 의뢰 없음 = 안내');
eq(V.NEED,'この様式は AI で読み取ります — 下の「AI で読み取る」を押してください','(b1) 안내 글 (지시서 그대로)');
eq(V.BTN.replace('{n}',V.MIN),'AI で読み取る（約 5 分）','(b1) 단추');
eq(DOC.aclScanState({t0:ms, hm:'12:00'},null,ms+60e3).st,'wait','(b2) 기다림'); ok(/^AI 判読中（約 5 分/.test(DOC.aclScanState({t0:ms, hm:'12:00'},null,ms+60e3).line),'(b2) 「AI 判読中（約 n 分）」');
eq(DOC.aclScanState({t0:ms},null,ms+21*60e3).st,'stop','(b3) 20 분 넘음 = stop');
eq(DOC.aclScanState(null,{status:'done'},ms).st,'done','(b4) 끝');
eq(DOC.aclScanState(null,{status:'fail', why:'1 件の上限（USD 0.3）を超えるため止めました'},ms),{st:'fail', line:'AI 判読できませんでした — 目で確認してください（1 件の上限（USD 0.3）を超えるため止めました）'},'(b5) 실패 = 目で確認 (이유)');
eq(DOC.aclScanState(null,{status:'fail'},ms).line,'AI 判読できませんでした — 目で確認してください（理由不明）','(b6) 이유 없음');
console.log('(c) aclCopies68');
const X=(n,h,m)=>({a:{n}, id:n, name:n, mod:m, hash:h});
{ const r=DOC.aclCopies68([X('TST2699-01_acl_bench.pdf','H1','2026-12-18T01'), X('TST2699-01_ACL.pdf','H1','2026-12-17T09'), X('TST2699-01_ACL_REV.pdf','H2','2026-12-18T02')]);
  eq(r.keep.map(a=>a.n),['TST2699-01_ACL.pdf','TST2699-01_ACL_REV.pdf'],'(c1) 같은 sha = 가장 옛 것 1 개 (첫 자리) · 다른 中身 그대로'); eq(r.copies,['TST2699-01_acl_bench.pdf'],'(c1) 写し 이름'); }
{ const r=DOC.aclCopies68([X('A.pdf','','1'), X('B.pdf','','2')]); eq([r.keep.map(a=>a.n),r.copies],[['A.pdf','B.pdf'],[]],'(c2) hash 빈 (크기 다름 · 못 읽음) = 그대로'); }
eq(DOC.aclCopies68([]),{keep:[],copies:[]},'(c3) 빈');
console.log('(d) outIv68');
const SH=['TST2699-01','TST2699-02'];
eq(DOC.outIv68('TST2605-01_FD.pdf',SH),'TST2605-01','(d1) 一覧 에 없는 번호 = 対象外');
eq(DOC.outIv68('REV. TST2698-07 FD.pdf',SH),'TST2698-07','(d2) 「REV. 」 앞붙음');
eq(DOC.outIv68('TST2699-01_FD.pdf',SH),'','(d3) 一覧 에 있음 = Invoice 不明 그대로');
eq(DOC.outIv68('FD.pdf',SH),'','(d4) 번호 없음 = 그대로');
eq(DOC.outIv68('TST2605-01 TST2699-02 FD.pdf',SH),'','(d5) 하나라도 一覧 에 있음 = 그대로');
eq(DOC.V49668.OUT.replace('{iv}','TST2605-01'),'対象外（COMPASS の一覧に無い Invoice TST2605-01）','(d6) 글');
console.log('(e) drIs68');
ok(DOC.drIs68('HASLJ00000000001 DR.pdf','① Shipper ⑩ D/R No. TEST TRADING 本 ＤＯＣＫ ＲＥＣＥＩＰＴ は'),'(e1) HEUNG-A 꼴 (이름 DR · 전각 DOCK RECEIPT)');
ok(DOC.drIs68('scan0001.pdf','THIS DOCK RECEIPT IS ISSUED'),'(e2) 이름 없음 · 글 DOCK RECEIPT');
ok(DOC.drIs68('TST DR.pdf',''),'(e3) 이름 DR 만');
ok(!DOC.drIs68('TST BL DR.pdf',''),'(e4) 이름 B/L + DR = 아님');
ok(!DOC.drIs68('TST2699-01_FRT MEMO.pdf','BILL OF LADING DOCK RECEIPT'),'(e5) BILL OF LADING 글 = 아님');
ok(!DOC.drIs68('DRAFT B L.pdf','SHIPPER CONSIGNEE'),'(e6) DRAFT = 아님');
ok(!DOC.drIs68('ADDRESS LIST.pdf',''),'(e7) 낱말 안 DR = 아님');
ok(!DOC.drIs68('TST DR.pdf','SEA WAYBILL'),'(e8) SEA WAYBILL 글 = 아님');
console.log((fail?'FAIL':'PASS')+' v49668 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
