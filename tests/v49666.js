/* v0.49.6.66 시험 (지시서 D-00 R96G · 형님 결정 #86 D-69 (가) · #87 D-70 (가) · #52 · #20) — 가짜 값만 (가짜 선사 꼴 · TEST SHIPPER · example.test · 가짜 전화) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.66 · 푸터 ✦ · r96g 로 되돌리면 v0.49.6.65 (066a30a) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 글자 그대로 · 使い方 m54
   (a) D-69 blTextKind — 欄の名前 + 아래 줄 「THREE/3」 「3/THREE」 「1/THREE」 「(3) THREE」 「THREE (3)」 = OBL · 「ZERO (0)」 「SWB」 「NON-NEGOTIABLE」 = SWB · 欄 없음 + SEA WAYBILL = SWB · 欄 없음 + 숫자 없음 = 모름 (지금처럼)
       欄の数が頁で다름 · 数 + SWB = 모름 · 「[3] ORIGINAL BILLS(S) OF」 + 다음 줄 「LADING」 = OBL · 옛 1 줄 꼴 그대로 · SURRENDERED 그대로 · D 없이 (글자만) = blkDocText
   (b) D-69 blkForm — L/C 확정 SWB 만 + Draft OBL (欄 THREE/3) = ✗ 「B/L の形が違う」 · L/C OBL = ✓ · 옛 판 = 판정 없음 (재현)
   (c) D-70 norig 옛 읽기 (欄 없음) — 숫자 바로 앞뒤 숫자 · - · + · . = 세지 않음 (가짜 전화 「+00-00-0000-3 ORIGINAL」 · 「3-3 ORIGINAL」 · 「3.5 ORIGINAL」) · 「THREE (3) ORIGINAL」 「3/3」 「ORIGINAL B/L: 3」 = ✓ 그대로 · 옛 판 = 거짓 ✓ 재현
   (d) origNum36 「(3) THREE」 · 「(3) TWO」 = null · 옛 꼴 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96x3').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.67 (R96X3): R96X3 바뀜 되돌림 (새 시험 = v49667.js) */
const R=require('./r96g');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('066a30a','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.66<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.66'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.66 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96g 로 되돌리면 v0.49.6.65 (066a30a) 와 바이트 같음');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:blCheckIv0','doc-app:fdcRun','doc-core:blTextKind','doc-core:blkRun','doc-core:origNum36'],'바뀐 함수 = blTextKind · blkRun (norig) · origNum36 · 부르는 곳 blCheckIv0 · fdcRun');
  eq(add,['doc-core:blkOrigBox66','doc-core:blkOrigSwb66'],'새 함수 = blkOrigBox66 · blkOrigSwb66'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut','mail30Modal'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut · mail30Modal) 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  ['blkOrigBox66','blkOrigSwb66','blTextKind','origNum36'].forEach(n=>ok(!/spPut|graphMail|fetch\(|\.put\(|localStorage|aiPost/.test(B['doc-core:'+n]),n+' = 쓰기 · 네트워크 · AI 0'));
  const d=(a,b)=>{ const x=a.split('\n'), y=b.split('\n'); return y.filter(l=>x.indexOf(l)<0); };
  eq(d(A['doc-app:blCheckIv0'],B['doc-app:blCheckIv0']).map(l=>/DOC\.blTextKind\(D\.text, D\)/.test(l)).concat([B['doc-app:blCheckIv0'].replace("DOC.blTextKind(D.text, D).k||'';   /* v0.49.6.66 (R96G · D-69): 欄の位置 */","DOC.blTextKind(D.text).k||'';")===A['doc-app:blCheckIv0']]),[true,true],'blCheckIv0 = blTextKind 에 D 를 넘기는 것만');
  ok(B['doc-app:fdcRun'].replace("DOC.blTextKind(blText, blDraft&&drL?DOC.blkDoc(drL):null).k||'':'')}):null, insSrc=[];   /* v0.49.6.66 (R96G · D-69): Draft = 欄の位置 */","DOC.blTextKind(blText).k||'':'')}):null, insSrc=[];")===A['doc-app:fdcRun'],'fdcRun = blTextKind 에 Draft 의 D 를 넘기는 것만'); }
else ok(false,'066a30a 을 읽지 못함');
{ const DOC=core(HTML); ok(!HG.test(JSON.stringify(DOC.V49666,(k,v)=>v instanceof RegExp?v.source:typeof v==='function'?String(v):v)),'V49666 한글 0'); }
{ const M=require('./r96x3').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(M);   /* v0.49.6.67: m55 → m54 */
  ok(M.version==='m54'&&M.tool==='v0.49.6.66','使い方 m54 · tool v0.49.6.66',{v:M.version,t:M.tool});
  ok(/Draft の「B\/L の形（L\/C）」も B\/L の通数の欄で見ます/.test(t)&&/\[3\] ORIGINAL BILLS\(S\) OF/.test(t),'使い方 6 = B/L の形 1 줄');
  ok(!HG.test(t),'使い方 한글 0'); ok(R.manual(M).version==='m53','r96g.manual → m53'); }

const DOC=core(HTML), ODOC=OLD?core(OLD):null;
/* 가짜 선사 꼴 — 1 頁 · 왼쪽 열 (x 36) = 欄の名前 · 그 아래 (14pt) = 값 · 오른쪽 열 (x 301) = 約款 · 가운데 (x 166) = 発行日 · 200 자 넘게 (blTextKind 의 「文字なし」 밑) */
const LN=(p,x,y,t,x1)=>({p,x,y,x1:x1==null?x+85:x1,t});
const FORM=(val,opt)=>{ const o=opt||{}; const L=[LN(1,36,40,o.title||'BILL OF LADING FOR OCEAN TRANSPORT OR MULTIMODAL TRANSPORT'), LN(1,36,600,'SHIPPER: TEST SHIPPER CO., LTD. 1-2-3 TEST STREET EXAMPLE CITY'), LN(1,36,610,'CONSIGNEE: TO THE ORDER OF TEST BANK LTD. EXAMPLE.TEST'),
    LN(1,301,652,"is drawn in particular to the Carrier's liberties"), LN(1,36,653,o.label||'Number & Sequence of Original B(s)/L'), LN(1,166,653,'Date of Issue of B/L'),
    LN(1,301,657,'lading is non-negotiable the Carrier may give'), LN(1,166,660,'2026-12-14'), LN(1,301,662,'surrender of an original bill of lading. Where'), LN(1,301,666,'for the Goods. The Carrier accepts a duty')];
  if(val!=null) L.push(LN(1,o.x==null?36:o.x,o.y==null?667:o.y,val)); L.push(LN(1,301,671,'genuine and original. If the Carrier complies'));
  return L.concat(o.more||[]); };
const kind=(D0,L)=>{ const D=D0.blkDoc(L); return D0.blTextKind(D.text, D); };
const k=(L)=>kind(DOC,L).k;

console.log('(a) D-69 blTextKind — 欄の総通数');
eq(k(FORM('THREE/3')),'OBL','欄 아래 「THREE/3」 = OBL');
eq(k(FORM('3/THREE')),'OBL','「3/THREE」 = OBL');
eq(k(FORM('1/THREE')),'OBL','「1/THREE」 = OBL');
eq(k(FORM('(3) THREE')),'OBL','「(3) THREE」 = OBL');
eq(k(FORM('THREE (3)')),'OBL','「THREE (3)」 = OBL');
eq(kind(DOC,FORM('THREE/3')).n,3,'n = 3');
eq(k(FORM('ZERO (0)')),'SWB','「ZERO (0)」 = SWB (원본 0)');
eq(k(FORM('SWB')),'SWB','欄 값 「SWB」 = SWB');
eq(k(FORM('NON-NEGOTIABLE')),'SWB','欄 값 「NON-NEGOTIABLE」 = SWB');
eq(k(FORM(null,{title:'SEA WAYBILL NON-NEGOTIABLE'})),'SWB','欄 값 없음 + SEA WAYBILL (칸 없는 SWB) = SWB');
eq(k(FORM(null,{title:'TEST LINE'})),null,'欄 값 없음 · 숫자 없음 = 모름 (지금처럼)');
eq(k(FORM('THREE/3',{more:[LN(1,36,900,'SEA WAYBILL TEST LINE')]})),'OBL','欄 THREE/3 + 약관 밖 SEA WAYBILL = OBL (n>0 먼저 · 옛 순서)');
{ const L=FORM('THREE/3').concat(FORM('2/TWO').map(l=>Object.assign({},l,{p:2}))); const r=kind(DOC,L); eq([r.k, /原本の欄の数が頁で違う/.test(r.why)],[null,true],'頁마다 欄の数 다름 (3 · 2) = 모름 「原本の欄の数が頁で違う」'); }
{ const L=FORM('THREE/3').concat(FORM('SWB').map(l=>Object.assign({},l,{p:2}))); const r=kind(DOC,L); eq([r.k, /原本の欄に 数 と SWB の両方/.test(r.why)],[null,true],'數 + SWB 둘 다 = 모름'); }
eq(k(FORM('THREE/3',{x:166})),null,'欄 다른 열 (x 166) 의 「THREE/3」 = 欄 값 아님 → 모름');
eq(k(FORM('THREE/3',{y:690})),null,'欄 아래 24pt 밖 = 欄 값 아님 → 모름');
eq(k(FORM('THREE/3',{title:'BILL OF LADING SURRENDERED'})),null,'SURRENDERED + 원본 3 = 모름 (옛 규칙 그대로)');
eq(k(FORM(null,{title:'BILL OF LADING SURRENDERED'})),'SURRENDERED','SURRENDERED 만 = SURRENDERED 그대로');
eq(k(FORM(null,{title:'BILL OF LADING NUMBER OF ORIGINAL B/L: THREE (3)'})),'OBL','옛 1 줄 「NUMBER OF ORIGINAL B/L: THREE (3)」 = OBL 그대로');
{ const L=[LN(1,36,40,'BILL OF LADING TEST LINE EXAMPLE.TEST'), LN(1,36,100,'SHIPPER: TEST SHIPPER CO., LTD. 1-2-3 TEST STREET EXAMPLE CITY TEST COUNTRY'), LN(1,36,120,'CONSIGNEE: TO THE ORDER OF TEST BANK LTD. EXAMPLE CITY TEST COUNTRY'),
    LN(1,491,550,'[3] ORIGINAL BILLS(S) OF'), LN(1,223,552,'TEST0000001'), LN(1,28,556,'EXAMPLE CITY'), LN(1,491,560,'LADING HAVE BEEN SIGNED,'), LN(1,491,570,'WHERE DELIVERED AGAINST ONE, THE OTHERS(S) TO BE VOID.')];
  eq(k(L),'OBL','「[3] ORIGINAL BILLS(S) OF」 + 다른 열 사이 + 「LADING …」 (줄 나뉨) = OBL');
  ODOC&&eq(kind(ODOC,L).k,null,'옛 판 = 모름 (판정 빠짐 재현)'); }
{ const txt=FORM('THREE/3').sort((a,b)=>a.y-b.y||a.x-b.x).map(l=>l.t).join('\n'); eq(DOC.blTextKind(txt).k,null,'D 없이 글자만 = 줄 순서 (blkDocText) · 欄 값이 6 줄 뒤 = 모름 (D 를 넘겨야 읽음)');
  eq(DOC.blTextKind('NUMBER & SEQUENCE OF ORIGINAL B(S)/L\nTHREE/3\n'+'TEST LINE EXAMPLE '.repeat(15)).k,'OBL','D 없이 글자만 · 바로 다음 줄 = OBL'); }
ODOC&&eq(kind(ODOC,FORM('THREE/3')).k,null,'옛 판 THREE/3 = 모름 (판정 빠짐 재현)');

console.log('(b) D-69 blkForm — B/L の形 판정');
{ const run=(D0,L,f)=>{ const res={items:[]}; D0.blkForm(res, f, kind(D0,L).k||''); return res.items.find(x=>x.id==='blform')||null; };
  const SWB={type:'SWB', allow:['SWB'], status:'確定', loc:'46A-3'}, OBLF={type:'OBL', allow:['OBL'], status:'確定', loc:'46A-3'}, UNK={type:'OBL', allow:['OBL'], status:'未確定'};
  const r1=run(DOC, FORM('THREE/3'), SWB); eq([r1&&r1.ok, r1&&/B\/L の形が違う/.test(r1.why)],[false,true],'L/C SWB 만 + Draft 欄 THREE/3 = ✗ 「B/L の形が違う」');
  const r2=run(DOC, FORM('THREE/3'), OBLF); eq(r2&&r2.ok,true,'L/C OBL + Draft 欄 THREE/3 = ✓');
  eq(run(DOC, FORM('THREE/3'), UNK),null,'L/C 형 未確定 = 판정 없음 (그대로)');
  eq(run(DOC, FORM(null,{title:'TEST LINE'}), SWB),null,'Draft 형 모름 = 판정 없음 (지어낸 판정 0)');
  ODOC&&eq(run(ODOC, FORM('THREE/3'), SWB),null,'옛 판 = 판정 없음 (見落とし 재현)'); }

console.log('(c) D-70 norig 옛 읽기 — 숫자 앞뒤');
{ const N=(D0,lines,w)=>{ const L=lines.map((t,i)=>LN(1,36,100+i*20,t)); return D0.blkRun([{id:'norig',cls:'C5',label:'原本の通数',want:String(w)}], D0.blkDoc(L)).items[0]; };
  const st=r=>r.ok===true?'✓':r.ok===false?'✗':'?';
  eq(st(N(DOC,['TEL +00-00-0000-3 ORIGINAL TEST LINE'],3)),'✗','가짜 전화 끝 「-3 ORIGINAL」 = 세지 않음 → ✗');
  ODOC&&eq(st(N(ODOC,['TEL +00-00-0000-3 ORIGINAL TEST LINE'],3)),'✓','옛 판 = 거짓 ✓ (재현)');
  eq(st(N(DOC,['REF 3-3 ORIGINAL'],3)),'✗','「3-3 ORIGINAL」 = ✗');
  eq(st(N(DOC,['3.5 ORIGINAL TEST'],3)),'✗','「3.5 ORIGINAL」 = ✗');
  eq(st(N(DOC,['+3 ORIGINAL TEST'],3)),'✗','「+3 ORIGINAL」 = ✗');
  eq(st(N(DOC,['ORIGINAL TEST 03'],3)),'✗','「ORIGINAL … 03」 (앞이 숫자) = ✗');
  eq(st(N(DOC,['ORIGINAL B/L ISSUED 3.'],3)),'✗','「ORIGINAL … 3.」 (뒤가 「.」) = ✗ (결정 #87 그대로)');
  eq(st(N(DOC,['THREE (3) ORIGINAL'],3)),'✓','「THREE (3) ORIGINAL」 = ✓ 그대로');
  eq(st(N(DOC,['FREIGHT PREPAID','3/3'],3)),'✓','「3/3」 = ✓ 그대로');
  eq(st(N(DOC,['ORIGINAL B/L: 3 SETS'],3)),'✓','「ORIGINAL B/L: 3 SETS」 = ✓ 그대로');
  eq(st(N(DOC,['ORIGINAL B/L: THREE'],3)),'✓','낱말 「THREE」 = ✓ 그대로 (숫자 규칙 밖)');
  eq(st(N(DOC,['ORIGINAL'],3)),'✗','「ORIGINAL」 낱말만 = ✗ 그대로');
  eq(st(run2()), '✓', '欄 있음 (R91 欄 먼저) = 그대로 ✓');
  function run2(){ const D=DOC.blkDoc(FORM('1/THREE')); return DOC.blkRun([{id:'norig',cls:'C5',label:'原本の通数',want:'3'}], D).items[0]; } }

console.log('(d) origNum36');
eq(DOC.origNum36('(3) THREE'),3,'「(3) THREE」 = 3'); eq(DOC.origNum36('( 3 ) THREE ORIGINALS'),3,'「( 3 ) THREE ORIGINALS」 = 3');
eq(DOC.origNum36('(3) TWO'),null,'「(3) TWO」 = null (數 다름)'); eq(DOC.origNum36('THREE (3)'),3,'「THREE (3)」 = 3 그대로'); eq(DOC.origNum36('1/THREE'),3,'「1/THREE」 = 3 그대로');
eq(DOC.origNum36('3 THREE'),null,'괄호 없는 「3 THREE」 = null'); eq(DOC.origNum36('TEST'),null,'글자 = null');

console.log(pass+' PASS · '+fail+' FAIL'); if(fail) process.exit(1);
