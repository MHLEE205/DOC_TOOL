/* v0.49.6.36 시험 (지시서 D-00 R91 · 결정 #52 · #20) — 가짜 값만 (가짜 선사 꼴 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.36 · 푸터 ✦ · r91 로 되돌리면 v0.49.6.35 (decf2ec) 와 바이트 같음 · 바뀐 함수 = blkRun 만 · 새 함수 = origNum36 · blkOrig36 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) 原本の通数 — 欄の名前の行 + 下の行 「1/THREE」 (같은 열 · 24pt 안) · 「1/TWO」 = ✗ · 欄の名前だけ = ✗ · 한 줄 「THREE (3)」 「3/3」 = ✓ · 「ORIGINAL」 낱말만 = ✗
   (b) 欄の総通数 읽기 (origNum36) · 다른 열 · 먼 줄 · 約款 「IN WITNESS WHEREOF THE NUMBER OF ORIGINAL …」 = 欄 아님 · blkDocText (줄만) = 다음 2 줄
   (c) 되돌린 옛 판 = (a) ① 이 ✗ (거짓 ✗ 재현) · L/C 표시 문구 (V87.NONE) 그대로 (Part ② = 이번 판에서 안 바꿈)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r92').html(fs.readFileSync(HFILE,'utf8'));
const R91=require('./r91');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('decf2ec','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.36<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.36'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.36 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R91.html(HTML)===OLD,'r91 로 되돌리면 v0.49.6.35 (decf2ec) 와 바이트 같음');
ok(!HG.test(R91.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:blkRun'],'바뀐 함수 = blkRun 만'); eq(added,['doc-core:blkOrig36','doc-core:origNum36'],'새 함수 = blkOrig36 · origNum36'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|insSave\w*|insHold\w*)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0'); }
else ok(false,'decf2ec 을 읽지 못함');

const DOC=core(HTML), ODOC=OLD?core(OLD):null;
/* 가짜 선사 꼴 — 1 頁 · 왼쪽 열 (x 36) = 欄の名前 · 그 아래 (14pt) = 값 · 오른쪽 열 (x 301) = 約款 · 가운데 (x 166) = 発行日 */
const LN=(p,x,y,t,x1)=>({p,x,y,x1:x1==null?x+85:x1,t});   /* 실제 꼴의 欄の名前 폭 ≈ 85pt */
const FORM=(val,opt)=>{ const o=opt||{}; const L=[LN(1,36,600,'SHIPPER: TEST SHIPPER CO., LTD.'), LN(1,301,652,"is drawn in particular to the Carrier's liberties"), LN(1,36,653,o.label||'Number & Sequence of Original B(s)/L'), LN(1,166,653,'Date of Issue of B/L'),
    LN(1,301,657,'lading is non-negotiable the Carrier may give'), LN(1,166,660,'2026-12-14'), LN(1,301,662,'surrender of an original bill of lading. Where'), LN(1,301,666,'for the Goods. The Carrier accepts a duty')];
  if(val!=null) L.push(LN(1,o.x==null?36:o.x,o.y==null?667:o.y,val)); L.push(LN(1,301,671,'genuine and original. If the Carrier complies'), LN(1,36,700,'IN WITNESS WHEREOF THE NUMBER OF ORIGINAL BILLS OF LADING STATED ON THIS SIDE HAVE BEEN SIGNED'), LN(1,36,705,'1'));
  return L.concat(o.more||[]); };
const run=(D0,L,want)=>{ const D=D0.blkDoc(L); return D0.blkRun([{id:'norig', cls:'C5', label:'原本の通数', want:String(want)}], D).items[0]; };
const st=r=>r.ok===true?'✓':r.ok===false?'✗':'?';

console.log('(a) 原本の通数 — 지시서 ① ~ ⑤');
{ const r=run(DOC, FORM('1/THREE'), 3); eq([st(r), r.near],['✓','1/THREE'],'① 欄の名前の行 + 아래 줄 「1/THREE」 · want 3 → ✓'); }
{ const r=run(DOC, FORM('1/TWO'), 3); eq(st(r),'✗','② 같은 꼴 「1/TWO」 · want 3 → ✗'); ok(/原本 3 通 — B\/L の欄は 2 通（1\/TWO）/.test(r.why),'② 문구 = 「原本 3 通 — B/L の欄は 2 通（1/TWO）」',r.why); }
{ const r=run(DOC, FORM(null), 3); eq([st(r), r.why],['✗','原本 3 通の表示がない'],'③ 欄の名前만 · 숫자 없음 → ✗ (옛 문구)'); }
{ eq(st(run(DOC, [LN(1,36,100,'NUMBER OF ORIGINAL B(S)/L: THREE (3)')], 3)),'✓','④ 한 줄 「NUMBER OF ORIGINAL B(S)/L: THREE (3)」 → ✓');
  eq(st(run(DOC, [LN(1,36,100,'FREIGHT PREPAID'), LN(1,36,120,'THREE (3)')], 3)),'✓','④ 「THREE (3)」 (欄 없음 · 옛 읽기) → ✓ 그대로');
  eq(st(run(DOC, [LN(1,36,100,'FREIGHT PREPAID'), LN(1,36,120,'3/3')], 3)),'✓','④ 「3/3」 → ✓ 그대로'); }
{ eq(st(run(DOC, [LN(1,36,100,'ORIGINAL'), LN(1,36,120,'FREIGHT PREPAID')], 3)),'✗','⑤ 「ORIGINAL」 낱말만 → ✗'); }
{ eq(st(run(DOC, FORM('1/ONE'), 3)),'✗','「1/ONE」 · want 3 → ✗ (1 통 ≠ 3)'); eq(st(run(DOC, FORM('1/ONE'), 1)),'✓','「1/ONE」 · want 1 → ✓');
  eq(st(run(DOC, FORM('THREE/3'), 3)),'✓','Draft 꼴 「THREE/3」 · want 3 → ✓'); eq(st(run(DOC, FORM('2/THREE'), 3)),'✓','「2/THREE」 → 총 3 = ✓'); }
{ const L=FORM('1/THREE',{more:[LN(2,36,653,'Number & Sequence of Original B(s)/L'), LN(2,36,667,'2/TWO')]}); eq(st(run(DOC, L, 3)),'✗','다른 頁의 欄이 2 통 → ✗ (하나라도 다르면)'); }
{ const L=[LN(1,36,90,'TEL:+00-0-0000-0003ORIGINAL'), LN(1,36,653,'Number & Sequence of Original B(s)/L'), LN(1,36,667,'1/TWO')]; eq(st(run(DOC, L, 3)),'✗','欄が 2 통이면 다른 곳의 「3 … ORIGINAL」 (전화번호) 이 있어도 ✗'); }

console.log('(b) 欄の総通数 읽기');
eq(['1/THREE','THREE/3','3/3','THREE (3)','(3)','3','THREE','1 / 3','3 ORIGINALS','1/2','0/3','3/1','THREE (2)','ORIGINAL','1/THREE COPY',''].map(DOC.origNum36),[3,3,3,3,3,3,3,3,3,2,null,null,null,null,null,null],'origNum36 — 총 통수 (슬래시 뒤 · 괄호 안) · 어긋남 = null');
{ eq(DOC.blkOrig36(DOC.blkDoc(FORM('1/THREE',{x:166}))).length,0,'다른 열 (x 166) 의 값 = 안 씀'); eq(DOC.blkOrig36(DOC.blkDoc(FORM('1/THREE',{y:690}))).length,0,'24pt 보다 먼 줄 = 안 씀');
  eq(DOC.blkOrig36(DOC.blkDoc([LN(1,36,700,'IN WITNESS WHEREOF THE NUMBER OF ORIGINAL BILLS OF LADING STATED ON THIS SIDE'), LN(1,36,705,'3')])).length,0,'約款 「IN WITNESS WHEREOF THE NUMBER OF ORIGINAL …」 = 欄 아님');
  eq(DOC.blkOrig36(DOC.blkDoc([LN(1,36,100,'NO. OF ORIGINAL B/L'), LN(1,36,112,'TWO (2)')])).map(o=>o.n),[2],'「NO. OF ORIGINAL B/L」 + 「TWO (2)」 = 2');
  eq(DOC.blkOrig36(DOC.blkDocText('NUMBER & SEQUENCE OF ORIGINAL B(S)/L\nDATE OF ISSUE\n1/THREE')).map(o=>o.n),[3],'blkDocText (줄만) = 다음 2 줄 안');
  eq(DOC.blkOrig36(DOC.blkDocText('NUMBER & SEQUENCE OF ORIGINAL B(S)/L\nA\nB\n1/THREE')).length,0,'blkDocText 3 줄 뒤 = 안 씀');
  eq(DOC.blkOrig36(null),[],'D 없음 = 빈 목록'); }

console.log('(c) 옛 판 (되돌림) · Part ② 문구');
if(ODOC){ eq(st(run(ODOC, FORM('1/THREE'), 3)),'✗','옛 판 = ① 이 ✗ (NTR 꼴 거짓 ✗ 재현)'); eq(st(run(ODOC, FORM('1/TWO'), 3)),'✗','옛 판 ② ✗');
  eq(st(run(DOC, [LN(1,36,100,'FREIGHT PREPAID'), LN(1,36,120,'THREE (3)')], 3)),st(run(ODOC, [LN(1,36,100,'FREIGHT PREPAID'), LN(1,36,120,'THREE (3)')], 3)),'欄 없는 꼴 = 옛 판과 같음'); }
ok(DOC.V87.NONE==='L/C がまだ読み取られていません — 保存の入口から L/C を入れてください','V87.NONE 그대로 (Part ② 안 바꿈)');

console.log(`v49636: ${pass} pass, ${fail} fail`); process.exit(fail?1:0);
