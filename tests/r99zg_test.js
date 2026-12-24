/* v0.49.6.108 시험 (지시서 D-00 R99ZG · 미츠나리 M-245 · 결정 #52 · #20 · #47) — 가짜 값만 (TESTLC2699ZG · EXAMPLE · example.test) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.108 · 푸터 ✦ · r99zg 로 되돌리면 v0.49.6.107 (cbe2718) 와 바이트 같음 · 바뀐 함수 = blkRunSi 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m83
   (가) S/I 줄에 lcChk 1 + agent 要目視 1 → 要目視 2 · ✓ 수 = n − ✗ − 2 · 옛 판 = 要目視 1 (lcChk 를 ✓ 로 셈 · 재현)
   (나) 要目視 0 (lcChk 0 · agent 있음) = 옛 꼴 (rv 칸 없음 · 옛 판과 같음)
   (다) lcChk 만 1 → 要目視 1 · 줄 (items) 은 옛 판과 같음 (표시 · 판정 · 저장 글자 그대로) · ✗ 수 같음
   (라) 화면 머리 「必須 n 中 ok ✓ · ✗ ng · 要目視 r」 · blChkTbl 줄 = 옛 판과 같은 HTML · B/L 파일 blkRun = ok:null 을 n 에서 뺌 (꼴 확인 · 바뀜 0)
   OLDCODE=1 node r99zg_test.js = 옛 판 (cbe2718) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('cbe2718','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zh').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.109 (R99ZH): R99ZH 바뀜 먼저 되돌림 */
const R=require('./r99zg'), V=require('./ver');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD);
const A=fnMap(OLD), B=fnMap(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.108<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.108'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.108 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zg 로 되돌리면 v0.49.6.107 (cbe2718) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-core:blkRunSi'],'바뀐 함수 = blkRunSi 만'); eq(add.concat(gone),[],'새 · 없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['ledChk49','ledRun49','led49','agent64','blkList','blkRun','blkAiCheck','lcOrderWant'].forEach(n=>ok(A['doc-core:'+n]&&A['doc-core:'+n]===B['doc-core:'+n],n+' 글자 그대로 (판정 바뀜 0)'));
  ['blChkAi','blChkRun','blChkTbl','blChkPanel','fdcRun'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(!!k&&A[k]===B[k],n+' 글자 그대로 (표 · 머리 글 · 저장 길 · FD 바뀜 0)'); });
  const b=B['doc-core:blkRunSi']; ok(!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost/.test(b),'blkRunSi = 쓰기 · 네트워크 · AI 0');
  ok(A['doc-core:blkRunSi']===b.replace('r.rv99ZF||r.lcChk','r.rv99ZF').replace(' · v0.49.6.108 (R99ZG · M-245): L/C 原文を確認 (lcChk) の「？」行も 要目視 (B/L の blkRun と同じく ✓ に数えない)',''),'blkRunSi 바뀜 = 要目視 셈 한 곳만'); }
{ const MJ=require('./r99zh').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m83'&&MJ.tool==='v0.49.6.108','使い方 m83 (tool v0.49.6.108)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('S/I の行の「？ L/C 原文を確認 …」の行も ✓ には数えず「要目視 n」に入ります。')>=0,'使い方 6 장 = lcChk 줄 要目視 1 문장');
  ok(J.indexOf('黄色の 1 行「COMPASS に未入力: … — 船積み後 COMPASS に入ってから作り直してください」')>=0&&J.indexOf('D-03 v4.32')>=0,'使い方 8-2 = D-03 COMPASS 未入力 노랑 1 문장 (D-03 v4.32)');
  ok(!HG.test(J),'使い方 한글 0'); eq(R.manual(MJ).version,'m82','r99zg.manual = m82 로 되돌림'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99zg\.js',/.test(t)&&V.ge(V.runAll(t),'0.49.6.108'),'run_all = r99zg · check.js 판 0.49.6.108'); }

/* 가짜 L/C · S/I */
const LCA=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.',
  "        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER, MARKED 'FREIGHT PREPAID', NOTIFY APPLICANT, SHOWING THE NAME AND ADDRESS OF SHIPPING AGENT AT HO CHI MINH CITY, VIETNAM.",
  '        3. PACKING LIST IN 3 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.'].join('\n');
const SI=x=>Object.assign({crcf9_consignee:'TO ORDER', crcf9_notify_party:'EXAMPLE BUYER CO LTD', crcf9_address:'1 TEST ROAD HO CHI MINH', crcf9_tel:'TEL: 000-0000', crcf9_bl_text1:'FREIGHT PREPAID', crcf9_all:'L/C NO. TESTLC2699ZG', cr49f_lc_no:'TESTLC2699ZG'}, x||{});
const AGT={crcf9_remark:'AGENT AT DESTINATION: EXAMPLE LINES VIETNAM LTD, 1 TEST ROAD, HO CHI MINH, TEL 000-0000'};
/* lcChk 줄 = blkList :1565 꼴 (L/C 46A に 「TO (THE) ORDER OF {b}」 が見つからない) 그대로 */
const LCK=DD=>({id:'consignee', cls:'C1', label:'Consignee', want:'', lcChk:true, src:'L/C 46A（原文が見つかりません）', why:DD.V4901.LC_CHECK.replace('{b}','EXAMPLE BANK'), pos:'con'});
const items=(DD, lc, lck)=>{ const it=DD.blkList({kind:'si', lc:{lc_no:'TESTLC2699ZG'}, lcText:lc}); if(lck) it.unshift(LCK(DD)); return it; };
const runSi=(DD, lc, si, lck)=>DD.blkRunSi(items(DD, lc, lck), si, []);

console.log('(가) lcChk 1 + agent 要目視 1 → 要目視 2');
{ const s=runSi(D, LCA, SI(), true), s0=runSi(D0, LCA, SI(), true);
  ok(s.items.filter(r=>r.lcChk).length===1&&s.items.filter(r=>r.rv99ZF).length===1,'lcChk 줄 1 · agent 要目視 줄 1',s.items.map(r=>[r.id,r.ok]));
  eq(s.rv,2,'要目視 수 rv = 2 (lcChk + agent)'); eq(s.ok,s.n-s.ng-2,'✓ 수 = 전체 − ✗ − 要目視 2'); eq(s.ng,s0.ng,'✗ 수 = 옛 판과 같음');
  eq(s0.rv,1,'옛 판 = 要目視 1 (lcChk 를 ✓ 로 셈 · R99ZF 결정 필요 ① 재현)'); eq(s.ok,s0.ok-1,'✓ 수 = 옛 판 − 1'); eq(s.items,s0.items,'줄 (판정 · why · near) = 옛 판과 같음'); }

console.log('(나) 要目視 0 = 옛 꼴');
{ const si=SI(AGT), s=runSi(D, LCA, si, false), s0=runSi(D0, LCA, si, false);
  ok(!('rv' in s)&&s.ok===s.n-s.ng,'lcChk 0 · agent ✓ → rv 칸 없음 · ✓ = n − ✗',s); eq(s,s0,'옛 판과 같음'); }

console.log('(다) lcChk 만 1');
{ const si=SI(AGT), s=runSi(D, LCA, si, true), s0=runSi(D0, LCA, si, true), l=s.items.find(r=>r.lcChk);
  eq(s.rv,1,'要目視 1'); eq(s.ok,s.n-s.ng-1,'✓ 수 = n − ✗ − 1'); ok(!('rv' in s0)&&s0.ok===s0.n-s0.ng,'옛 판 = rv 없음 · lcChk 를 ✓ 로 셈 (재현)',s0);
  ok(l&&l.ok===null&&l.why===D.V4901.LC_CHECK.replace('{b}','EXAMPLE BANK'),'lcChk 줄 = ok:null · why 그대로',l); eq(s.items,s0.items,'줄 = 옛 판과 같음'); }

console.log('(라) 화면 머리 · 표 · B/L 쪽 꼴');
{ const s=runSi(D, LCA, SI(), true), V=D.V39, head=V.SUM.replace('{n}',s.n).replace('{ok}',s.ok).replace('{ng}',s.ng)+(s.minor?V.SUM_MINOR.replace('{m}',s.minor):'')+(s.rv?D.V99ZF.SUM_RV.replace('{r}',s.rv):'');
  eq(head,'必須 '+s.n+' 中 '+(s.n-s.ng-2)+' ✓ · ✗ '+s.ng+' · 要目視 2','머리 = 「必須 n 中 ok ✓ · ✗ ng · 要目視 2」 (blChkPanel 글 그대로)');
  const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])), nearHtml=x=>esc(x||'');
  const T=new Function('DOC','esc','nearHtml',B['doc-app:blChkTbl']+';return blChkTbl;')(D,esc,nearHtml), T0=new Function('DOC','esc','nearHtml',A['doc-app:blChkTbl']+';return blChkTbl;')(D0,esc,nearHtml), s0=runSi(D0, LCA, SI(), true);
  const h=T(s.items); eq(h,T0(s0.items),'blChkTbl 표 = 옛 판과 같은 HTML'); ok((h.split('<tr').find(x=>x.indexOf(esc(D.V4901.LC_CHECK.replace('{b}','EXAMPLE BANK')))>=0)||'').indexOf('v40-mrow')>=0,'lcChk 줄 = 노랑 「？」 (그대로)');
  const bl=D.blkRun([LCK(D)], D.blkDocText('SHIPPER: EXAMPLE CO')); ok(bl.items[0].ok===null,'B/L blkRun 의 lcChk 줄 = ok:null (바뀜 0)',bl); }

console.log(`\nr99zg pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
