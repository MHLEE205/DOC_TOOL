/* v0.49.6.29 시험 (지시서 D-00 R84B · R84A 검증 보완 · REQ-26 · #52 · #20) — 가짜 값만 (TST · TESTLC) · 네트워크 없음 · 메일 보내기 0
   (0) 판 0.49.6.29 · 푸터 ✦ · r84b 로 되돌리면 v0.49.6.28 (205a6f8) 와 바이트 같음 · 바뀐 함수 = lcOrigOf 하나 · 쓰기 함수 바뀜 0
   (a) 本 L/C 없음 + 訂正電文 (MT799) 만 → lcOrigOf 빈 목록 · lcArrival 'no' (옛 판 = 'yes' · 거짓 「L/C あり」)
   (b) 本 L/C + MT799 → 本 L/C 1 개만
   (c) Amend · 本 L/C 만 · 다른 계약 · 빈 목록 = 옛 판 (v0.49.6.28) 과 같은 답
   (d) judgeCt L/C 칸 (a) = 「L/C 未着」 (none) · S/I 칸 「L/C 未着」 · 仮 S/I + MT799 만 = 「L/C 着 · S/I 未更新」 빨강 0 (옛 판 = 빨강)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r85').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.30 (R85): R85 바뀜을 되돌려 v0.49.6.29 로 */
const R84B=require('./r84b');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}); }catch(e){ return null; } };
const OLD=(git('205a6f8b','index.html')||'').toString();
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.29<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.29'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.29 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R84B.html(HTML)===OLD,'r84b 로 되돌리면 v0.49.6.28 (205a6f8) 와 바이트 같음');
ok(!HG.test((HTML.match(/v0\.49\.6\.29[^\n]*/g)||[]).join('')),'v0.49.6.29 줄 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:lcOrigOf'],'바뀐 함수 = lcOrigOf 하나 (읽기 함수)'); eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|lcCorrectNow|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (spPut · guardLc799 · guardLc · lcReadNow · lcCorrectNow · saveDo 그대로)');
  ok(B['doc-core:lcOrigOf'].replace("&&!/_MT799_\\d+\\.pdf$/i.test(n)","")===A['doc-core:lcOrigOf'],'lcOrigOf 바뀜 = MT799 이름 빼는 조건 1 개뿐'); }
else ok(false,'205a6f8b 를 읽지 못함');

const CT='TST-2699ZZ1', L1=CT+'_TESTLC0001.pdf', M1=CT+'_TESTLC0001_MT799_1.pdf', M2=CT+'_TESTLC0001_MT799_2.pdf', AM=CT+'_TESTLC0001_AMEND1.pdf', OT='TST-2699YY1_TESTLC0002.pdf', OM='TST-2699YY1_TESTLC0002_MT799_1.pdf';
ok(DOC.V4928.FILE_RE.test(M1)&&DOC.V4928.FILE_RE.test(M2)&&DOC.lc799FileName(CT,'TESTLC0001',1)===M1,'시험 이름 = 실제 보관 이름 꼴 (lc799FileName · V4928.FILE_RE)');

console.log('(a) 本 L/C 없음 + MT799 만');
eq(DOC.lcOrigOf([M1,M2,OT], CT),[],'lcOrigOf = 빈 목록 (MT799 는 本 L/C 아님)');
eq(DOC.lcArrival({pay:'LC', lcRead:[], lcOrig:DOC.lcOrigOf([M1,OT], CT)}),'no','lcArrival = no (L/C 未着)');
if(ODOC){ eq(ODOC.lcOrigOf([M1], CT),[M1],'옛 판 (v0.49.6.28) = MT799 를 本 L/C 로 셈 (고친 틈 확인)'); eq(ODOC.lcArrival({pay:'LC', lcRead:[], lcOrig:ODOC.lcOrigOf([M1], CT)}),'yes','옛 판 = 거짓 yes'); }
eq(DOC.lcOrigOf([M1.toLowerCase(), CT+'_TESTLC0001_mt799_3.PDF'], CT),[],'대소문자가 달라도 MT799 이름 = 뺌');
eq(DOC.lcArrival({pay:'LC', lcRead:undefined, lcOrig:DOC.lcOrigOf([M1], CT)}),'?','_READ 를 아직 못 읽음 = ? (지금과 같음)');

console.log('(b) 本 L/C + MT799');
eq(DOC.lcOrigOf([L1,M1,M2,AM,OT,OM], CT),[L1],'本 L/C 1 개만 (MT799 · Amend · 다른 계약 뺌)');
eq(DOC.lcArrival({pay:'LC', lcRead:[], lcOrig:DOC.lcOrigOf([L1,M1], CT)}),'yes','lcArrival = yes');

console.log('(c) MT799 이름이 없는 목록 = 옛 판과 같은 답');
if(ODOC){ const cases=[[[L1,AM,OT],CT],[[AM],CT],[[],CT],[[OT,'TST-2699YY1_TESTLC0002_AMEND2.pdf'],'TST-2699YY1'],[[L1,'memo.txt','TST-2699ZZ1.pdf',' TST-2699ZZ1 _X.pdf'],CT],[undefined,CT]];
  cases.forEach(([n,c],i)=>eq(DOC.lcOrigOf(n,c),ODOC.lcOrigOf(n,c),'옛 판과 같음 '+i));
  eq(DOC.lcOrigOf([L1,AM], CT),[L1],'Amend 는 지금처럼 뺌'); }

console.log('(d) judgeCt — 계약 표 L/C 칸 · S/I 칸 · 仮 S/I');
const si=lc=>({crcf9_sino:1,cr49f_lc_no:lc,crcf9_consignee:'C',crcf9_notify_party:'N',crcf9_po_vo:'PO',crcf9_place_of_delivery_1:'P'});
{ const c=DOC.judgeCt({pay:'LC', ct:CT, lcFiles:[], lcOrig:DOC.lcOrigOf([M1], CT), sis:[]});
  eq([c.arrival,c.lc.s,c.lc.why,!!c.lc.none,c.lc.files],['no','wait','L/C 未着',true,[]],'L/C 칸 = 「L/C 未着」 (MT799 파일 이름이 files 에 나오지 않음)',c.lc);
  eq([c.si.why,!!c.si.lcNone],['L/C 未着',true],'S/I 칸 = 「L/C 未着」',c.si);
  if(ODOC){ const o=ODOC.judgeCt({pay:'LC', ct:CT, lcFiles:[], lcOrig:ODOC.lcOrigOf([M1], CT), sis:[]}); eq([o.lc.why,o.lc.files],['L/C あり · 読み取り結果まだ',[M1]],'옛 판 = 거짓 「L/C あり · 読み取り結果まだ」',o.lc); } }
{ const c=DOC.judgeCt({pay:'LC', ct:CT, fdDone:false, lcFiles:[], lcOrig:DOC.lcOrigOf([M1], CT), sis:[si('XXX')]});
  ok(!c.si.lcStale&&!/L\/C 着 · S\/I 未更新/.test(c.si.why),'仮 S/I + MT799 만 = 「L/C 着 · S/I 未更新」 빨강 0',c.si);
  if(ODOC){ const o=ODOC.judgeCt({pay:'LC', ct:CT, fdDone:false, lcFiles:[], lcOrig:ODOC.lcOrigOf([M1], CT), sis:[si('XXX')]}); ok(o.si.lcStale===true,'옛 판 = 거짓 빨강 (lcStale)',o.si); } }
{ const c=DOC.judgeCt({pay:'LC', ct:CT, fdDone:false, lcFiles:[], lcOrig:DOC.lcOrigOf([L1,M1], CT), sis:[si('XXX')]});
  ok(c.si.lcStale===true&&c.si.s==='diff','本 L/C 가 있으면 仮 S/I = 「L/C 着 · S/I 未更新」 (지금과 같음 · 엄격 그대로)',c.si);
  const d=DOC.judgeCt({pay:'LC', ct:CT, lcFiles:[], lcOrig:DOC.lcOrigOf([L1,M1], CT), sis:[]}); eq([d.lc.why,d.lc.files],['L/C あり · 読み取り結果まだ',[L1]],'本 L/C + MT799 = files 는 本 L/C 만',d.lc); }
{ const c=DOC.judgeCt({pay:'LC', ct:CT, d01:[{lcNo:'TESTLC0001', at:'2026-12-01T00:00:00Z'}], d01Done:false, lcFiles:[], lcOrig:DOC.lcOrigOf([M1], CT), sis:[]});
  eq(c.lc.s,'todo','D-01 판독만 있음 + MT799 만 = D-01 확인 (노랑) 길 그대로 (MT799 를 本 L/C 로 안 봄)',c.lc); }

console.log((fail?'❌':'✅')+' v0.49.6.29 '+pass+' PASS · '+fail+' FAIL');
process.exit(fail?1:0);
