/* v0.49.6.34 시험 (지시서 D-00 R87B · REQ-33 · 결정 #52 · v1.8 「L/C · PO · VO の番号が もう Goods にあれば 足さない」) — 가짜 값만 (TESTLC · TESTPO · TESTPAPER) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.34 · 푸터 ✦ · r87b 로 되돌리면 v0.49.6.33 (26c99f4) 와 바이트 같음 · 바뀐 함수 = insPlan 만 · 새 함수 insLcNoGrow · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) insLcNoGrow — 「L/C NO. 번호」 뒤 「… DATED ON 날」 = 그 줄 자리 · 번호 다름 · 품목 줄 · 다른 글 = -1
   (b) insPlan Goods — 날짜 없는 요건 → 날짜 요건 순 (옛 판 = 2 줄 재현 · 새 판 = 1 줄 · 자리 그대로 · map 행 2 개 그대로) · 반대 순 · 날짜 없는 요건만 · 31C 없음 · 번호 다른 L/C · PO 줄 · 품목 머리에 이미 L/C NO. · 참고 줄만
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r87c').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.35 (R87C): R87C 바뀜 되돌린 꼴 */
const R87B=require('./r87b');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('26c99f4','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.34<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.34'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.34 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R87B.html(HTML)===OLD,'r87b 로 되돌리면 v0.49.6.33 (26c99f4) 와 바이트 같음');
ok(!HG.test(R87B.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:insPlan'],'바뀐 함수 = insPlan 만 (doc-core return 목록은 함수 밖)'); eq(added,['doc-core:insLcNoGrow'],'새 함수'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|insSave\w*|insHold\w*)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0'); }
else ok(false,'26c99f4 를 읽지 못함');

console.log('(a) insLcNoGrow');
const G=DOC.insLcNoGrow;
eq(G(['H1','L/C NO. TESTLC1','X'],'L/C NO. TESTLC1 DATED ON JAN 05, 2026','TESTLC1',1),1,'짧은 줄 자리 = 1');
eq(G(['L/C NO. TESTLC1'],'L/C NO. TESTLC1 DATED ON JAN 05, 2026','TESTLC1',1),-1,'품목 줄 (from 앞) = 손대지 않음');
eq(G(['H','L/C NO. TESTLC2'],'L/C NO. TESTLC1 DATED ON JAN 05, 2026','TESTLC1',1),-1,'번호 다른 L/C = -1');
eq(G(['H','L/C NO. TESTLC1'],'L/C NO. TESTLC12 DATED ON JAN 05, 2026','TESTLC1',1),-1,'번호가 더 긴 다른 L/C = -1');
eq(G(['H','L/C NO. TESTLC1'],'L/C NO. TESTLC1','TESTLC1',1),-1,'날짜 없는 새 줄 = -1');
eq(G(['H','PURCHASE ORDER TESTPO1'],'PURCHASE ORDER TESTPO1 DATED ON JAN 05, 2026','TESTLC1',1),-1,'PO 줄 = -1');
eq(G(['H','L/C NO. TESTLC1'],'L/C NO. TESTLC1 DATED ON JAN 05, 2026','',1),-1,'L/C 번호 없음 = -1');

console.log('(b) insPlan Goods');
const CFG='{"schema":"ins_policy/1","open_policy":"TEST-0000"}';
const ROW={NO:{id:'R1', source:'47A-5', topic:'ai', check:'has_text', severity:'相違', by:'ai', quote:'ALL DOCUMENTS MUST INDICATE L/C NUMBER', expect:'L/C number'},
  DT:{id:'R2', source:'47A-5', topic:'ai', check:'has_text', severity:'相違', by:'ai', quote:'L/C ISSUING DATE', expect:'L/C issuing date'},
  TX:{id:'R3', source:'47A-12', topic:'ai', check:'has_text', severity:'注意', by:'ai', quote:'TAX IDENTIFICATION NUMBER: 0000000000-000', expect:'TAX IDENTIFICATION NUMBER: 0000000000-000'}};
const req=rs=>({lc_no:'TESTLC1', rows:rs, by_doc:{INS:rs.map(r=>r.id+':all')}, clauses:[]});
const ctx=(rs,o)=>Object.assign({req:req(rs), lcNo:'TESTLC1', lcDate:'JAN 05, 2026', items:[{productname:'TESTPAPER', bales:10, nwKg:10000}], insCfg:CFG, pod:'X'}, o||{});
const goods=(D,c)=>D.insPlan(c).goods.value.split('\n'), lcl=L=>L.filter(x=>/L\/C NO\./.test(x));
const HEAD='TESTPAPER EX JAPAN, 10BALES, 10.00MT', LD='L/C NO. TESTLC1 DATED ON JAN 05, 2026', LN='L/C NO. TESTLC1';
{ const c=ctx([ROW.NO, ROW.DT, ROW.TX]), n=goods(DOC,c), p=DOC.insPlan(c);
  eq(n,[HEAD,LD,'TAX IDENTIFICATION NUMBER: 0000000000-000'],'날짜 없는 → 날짜 순 = L/C 줄 1 개 (긴 줄 · 짧은 줄 자리)');
  eq(p.map.filter(m=>m.field==='goods').map(m=>m.row),['R1','R2','R3'],'map 행 = 두 요건 모두 Goods (R1 · R2 · R3)');
  ok(!p.map.some(m=>m.row==='ref:lcno'),'참고 줄 ref:lcno 0 (이미 번호 있음)');
  if(ODOC){ eq(goods(ODOC,c),[HEAD,LN,LD,'TAX IDENTIFICATION NUMBER: 0000000000-000'],'옛 판 = 2 줄 재현 (REQ-33 꼴)'); eq(ODOC.insPlan(c).map,p.map,'map 은 옛 판과 같음'); eq(ODOC.insPlan(c).warn,p.warn,'warn 같음'); eq(ODOC.insPlan(c).todo,p.todo,'todo 같음'); } }
{ const c=ctx([ROW.DT, ROW.NO]); eq(goods(DOC,c),[HEAD,LD],'반대 순 = 1 줄'); if(ODOC) eq(goods(ODOC,c),goods(DOC,c),'반대 순 = 옛 판과 같음'); }
{ const c=ctx([ROW.NO]); eq(goods(DOC,c),[HEAD,LN],'날짜 없는 요건만 = 「L/C NO. 번호」 1 줄 (참고 줄 0)'); if(ODOC) eq(goods(ODOC,c),goods(DOC,c),'옛 판과 같음'); }
{ const c=ctx([ROW.NO, ROW.DT],{lcDate:''}); eq(goods(DOC,c),[HEAD,LN],'31C 없음 = 1 줄'); if(ODOC) eq(goods(ODOC,c),goods(DOC,c),'옛 판과 같음'); }
{ const c=ctx([]); eq(goods(DOC,c),[HEAD,LD],'요건 없음 = 참고 줄 1 개 (DATED)'); if(ODOC) eq(goods(ODOC,c),goods(DOC,c),'옛 판과 같음'); }
{ const r={id:'R4', source:'47A-3', topic:'ai', check:'has_text', severity:'相違', by:'code', quote:'L/C NO. TESTLC9999', expect:['L/C NO. TESTLC9999']};
  const c=ctx([r, ROW.DT]), n=goods(DOC,c); eq(lcl(n),['L/C NO. TESTLC9999',LD],'번호 다른 두 L/C = 둘 다 그대로'); if(ODOC) eq(goods(ODOC,c),n,'옛 판과 같음'); }
{ const c=ctx([ROW.NO, ROW.DT],{po:'TESTPO1'}), n=goods(DOC,c); eq(n,[HEAD,LD,'PURCHASE ORDER TESTPO1'],'PO 줄 1 개 · L/C 줄 1 개'); }
{ const c=ctx([ROW.NO],{items:[{productname:'TESTPAPER L/C NO. TESTLC1', bales:10, nwKg:10000}]}), n=goods(DOC,c);
  eq(n,['TESTPAPER L/C NO. TESTLC1 EX JAPAN, 10BALES, 10.00MT'],'품목 머리에 이미 L/C NO. = L/C 줄 더함 0 (1 줄)'); if(ODOC) eq(goods(ODOC,c),n,'옛 판과 같음'); }
{ const c=ctx([ROW.NO, ROW.DT],{items:[{productname:'TESTPAPER L/C NO. TESTLC1', bales:10, nwKg:10000}]}), n=goods(DOC,c);
  eq(n[0],'TESTPAPER L/C NO. TESTLC1 EX JAPAN, 10BALES, 10.00MT','품목 머리 줄은 바꾸지 않음'); if(ODOC) eq(goods(ODOC,c),n,'품목 머리 + 날짜 요건 = 옛 판과 같음'); }
{ const c=ctx([ROW.NO, ROW.DT, ROW.NO]); eq(lcl(goods(DOC,c)),[LD],'같은 요건이 또 와도 1 줄'); }

console.log(`v49634: ${pass} pass · ${fail} fail`); if(fail) process.exit(1);
