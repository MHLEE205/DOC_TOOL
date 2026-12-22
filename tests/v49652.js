/* v0.49.6.52 시험 (지시서 D-00 R96O1 · 미츠나리 M-39 · M-38 · #52) — 가짜 값만 (TESTBUYER · TEST BANK · example.test · TESTLC0001) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.52 · 푸터 ✦ · r96o1 로 되돌리면 v0.49.6.51 (cac840b) 와 바이트 같음 · 함수 바뀜 = reqExpJa · lcPoints 만 (+ 새 tolJa) · 쓰기 함수 글자 그대로 · 화면 글자 한글 0 · 使い方 m41 → m40
   (a) 通数 — DUPLICATE · TRIPLICATE · NON-NEGOTIABLE · 「原本 2/3」 = L/C 原文の語 · 32B 2 번 0 (원문이 다르면 둘 다)
   (b) 39A 許容 — {text, pct} 객체 = [object Object] 0 · 「±n%」 「+a% / −b%」 · 꼴이 다르면 39A 원문 그대로
   (c) 47A — 日本語 요약 없음 (영어 설명) = L/C 원문 문 + 「（原文）」 · 원문도 없음 = 안 냄 · 日本語 = 그대로 · 긴 문 120 자
   (d) 가짜 L/C 3 꼴 (DUPLICATE · 39A 객체 · 47A 영어만) 의 要点 전체
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96p').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.53 (R96P): R96P 바뀜 되돌림 (새 시험 = v49653.js) */
const R=require('./r96o1');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('cac840b','index.html'), OLDM=git('cac840b','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.52<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.52'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.52 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96o1 로 되돌리면 v0.49.6.51 (cac840b) 와 바이트 같음');
eq(R.PAIRS.length,9,'바뀐 곳 9 (reqExpJa 2 · V474 말 · tolJa + lcPoints 머리 · 許容 · 47A · 내보내기 · CFG · title)');
{ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-core:lcPoints','doc-core:reqExpJa'],'바뀐 함수 = reqExpJa · lcPoints 만 (판정 · 쓰기 함수 글자 그대로)'); eq(add,['doc-core:tolJa'],'새 함수 = tolJa 하나'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
ok(!HG.test(JSON.stringify(DOC.V474||{}))&&!HG.test(HTML.match(/CNT_RAW:[^\n]*/)[0]),'화면 글자 (V474 새 말) 한글 0');
{ const M=require('./r96p').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.53: m42 → m41 */ eq([M.version,M.tool],['m41','v0.49.6.52'],'使い方 m41 · tool 판');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m41 → m40 되돌림 = cac840b 의 manual.json');
  const s=M.sections.find(x=>/要点の「金額」の（許容 …）/.test(x.md||'')); ok(!!s&&!HG.test(s.md)&&/（原文）/.test(s.md)&&/DUPLICATE/.test(s.md),'使い方 4-1 장 1 행 (許容 · DUPLICATE · （原文）) · 한글 0'); }

console.log('(a) 通数');
const X=DOC.reqExpJa;
eq(X({original:1,duplicate:1}),'原本 1 · DUPLICATE 1','原本 1 + DUPLICATE 1 (옛 = 「原本 1」 만)');
eq(X({original:1,duplicate:1,non_negotiable:1}),'原本 1 · DUPLICATE 1 · NON-NEGOTIABLE 1','DUPLICATE · NON-NEGOTIABLE 둘 다');
eq(X({original:1,triplicate:1}),'原本 1 · TRIPLICATE 1','TRIPLICATE');
eq(X({full_set:true,non_negotiable:2}),'フルセット · NON-NEGOTIABLE 2','B/L フルセット + NON-NEGOTIABLE (옛 = 「フルセット」 만)');
eq(X({original:2,set_of:3,non_negotiable:3}),'原本 2/3 · NON-NEGOTIABLE 3','「2/3 ORIGINAL … PLUS 3 NON NEGOTIABLE」 = 原本 2/3 (옛 = 「原本 2」)');
eq(X({full_set:true,set_of:3,original:3,copy:3}),'フルセット（3 通） · 原本 3 · 写し 3','full_set + set_of = 옛과 같음');
eq(X({original:3,copy:2}),'原本 3 · 写し 2','원본 · 写し = 옛과 같음');
eq(X({present:true}),'提出','提出 = 옛과 같음');
eq(X({text:'USD 1,000.00',currency:'USD',number:1000}),'USD 1,000.00','32B 원문 = 통화 + 수 → 1 번 (옛 = 2 번)');
eq(X({text:'USD1,000.',currency:'USD',number:1000}),'USD 1,000.00','32B 「USD1,000.」 도 1 번');
eq(X({text:'USD 1,000.00 MAXIMUM',currency:'USD',number:1000}),'USD 1,000.00 · USD 1,000.00 MAXIMUM','원문이 다르면 원문도 (추측으로 지우지 않음)');
eq(X({text:'JPY 1,000',currency:'USD',number:1000}),'USD 1,000.00 · JPY 1,000','통화 다름 = 둘 다');
if(D0){ const same=[{original:3},{copy:1},{full_set:true},{text:'ANY PORT IN JAPAN'},{tolerance_pct:5},{insured_pct_min:110},'english',3,true,[{original:1},{copy:2}]]; ok(same.every(e=>D0.reqExpJa(e)===X(e)),'그 밖의 꼴 = v0.49.6.51 과 같음'); }

console.log('(b) 39A 許容');
const TJ=DOC.tolJa;
eq(TJ({text:'10% MORE OR 10% LESS',pct:10}),'±10%','객체 10/10 = ±10%');
eq(TJ({text:' 5% MORE OR  5% LESS',pct:5}),'±5%','공백 흔들림');
eq(TJ({text:'10% MORE OR  5% LESS',pct:null}),'+10% / −5%','다른 값 = +a% / −b%');
eq(TJ('10/10'),'±10%','「10/10」 = ±10% (옛과 같음)'); eq(TJ({text:'05/05',pct:5}),'±5%','「05/05」 = ±5%'); eq(TJ('10/5'),'+10% / −5%','「10/5」');
eq(TJ({pct:3}),'±3%','text 없음 · pct 만'); eq(TJ({text:'PLUS/MINUS 5 PCT',pct:5}),'PLUS/MINUS 5 PCT','꼴이 다르면 39A 원문 그대로 (추측 0)');
eq(TJ({}),'','빈 객체 = 빈 (「[object Object]」 0)'); eq(TJ(''),'','빈 문자');

console.log('(c) 47A');
const req47=rows=>({rows});
const p47=rows=>(DOC.lcPoints(req47(rows),{}).find(x=>x.k==='特別条件（47A）')||{}).v;
eq(p47([{id:'R1',topic:'ai',source:'47A-1',ja:'All documents must be in English.',quote:'ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.'}]),'ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.（原文）','영어 설명 = 원문 + （原文）');
eq(p47([{id:'R1',topic:'disc_fee',source:'47A-2',ja:'ディスクレ手数料 (情報)',quote:'DISCREPANCY FEE USD 80.00'}]),'ディスクレ手数料','日本語 = 그대로 (옛과 같음)');
eq(p47([{id:'R1',topic:'ai',source:'47A-1',ja:'English only explanation.'}]),undefined,'원문 (quote) 없음 = 안 냄 (영어 설명을 내지 않음)');
{ const q='ONE ADDITIONAL SET OF '+'TESTWORD '.repeat(20)+'END.'; const v=p47([{id:'R1',topic:'ai',source:'47A-1',ja:'Extra set.',quote:q}]); eq(v,q.slice(0,120)+'…（原文）','긴 원문 = 120 자 + …'); }
eq(p47([{id:'R1',topic:'ai',source:'47A-1',ja:'A.',quote:'X  Y'},{id:'R2',topic:'ai',source:'47A-1',ja:'B.',quote:'X Y'}]),'X Y（原文）','같은 원문 = 1 번');

console.log('(d) 가짜 L/C 3 꼴');
const RQ={lc_no:'TESTLC0001',rows:[
  {id:'R002',topic:'tag:20',source:':20',ja:'L/C 番号',expect:'TESTLC0001'},
  {id:'R009',topic:'tag:32B',source:':32B',ja:'L/C 金額',expect:{text:'USD 12,345.00',currency:'USD',number:12345,from:'view :32B'}},
  {id:'R010',topic:'tag:39A',source:':39A',ja:'金額の過不足許容',expect:{text:'10% MORE OR 10% LESS',pct:10}},
  {id:'R034',topic:'count:BL',source:'46A-1',ja:'B/L',expect:{full_set:true,non_negotiable:2}},
  {id:'R036',topic:'count:IV',source:'46A-2',ja:'IV',expect:{original:3}},
  {id:'R041',topic:'count:INS',source:'46A-3',ja:'INS',expect:{original:1,duplicate:1}},
  {id:'R044',topic:'ai',source:'47A-1',ja:'The L/C requires every document to be in English.',quote:'DOCUMENTS MUST BE ISSUED IN ENGLISH.'},
  {id:'R045',topic:'ai',source:'47A-2',ja:'Third party documents are acceptable.',quote:'THIRD PARTY DOCUMENTS ACCEPTABLE'},
  {id:'R050',topic:'disc_fee',source:'47A-3',ja:'ディスクレ手数料 (情報)',expect:null}]};
const PT=DOC.lcPoints(RQ,{tolerance:{text:'10% MORE OR 10% LESS',pct:10},amount:{text:'USD 12,345.00',currency:'USD',number:12345}});
eq(PT,[{k:'L/C 番号',v:'TESTLC0001'},{k:'金額',v:'USD 12,345.00（許容 ±10%）'},{k:'必要書類と通数',v:'B/L フルセット · NON-NEGOTIABLE 2 · Invoice 原本 3 · 保険 原本 1 · DUPLICATE 1'},{k:'特別条件（47A）',v:'DOCUMENTS MUST BE ISSUED IN ENGLISH.（原文） · THIRD PARTY DOCUMENTS ACCEPTABLE（原文） · ディスクレ手数料'}],'要点 전체 (DUPLICATE · 39A 객체 · 47A 영어)');
ok(!PT.some(x=>/\[object Object\]/.test(x.v)),'[object Object] 0');
if(D0){ const P0=D0.lcPoints(RQ,{}); ok(P0.some(x=>/\[object Object\]/.test(x.v))&&P0.some(x=>/USD 12,345\.00 · USD 12,345\.00/.test(x.v))&&P0.some(x=>/保険 原本 1$/.test(x.v)),'옛 판 = 하자 3 꼴이 재현됨 (시험이 실제 꼴을 잡음)'); }
{ const P2=DOC.lcPoints({rows:[]},{tolerance:'10/5',amount:{currency:'USD',number:5}}); eq(P2,[{k:'金額',v:'USD 5.00（許容 +10% / −5%）'}],'_READ 만 (요건 행 없음) · 「10/5」'); }

console.log(fail?'v0.49.6.52 시험: '+pass+' PASS · '+fail+' FAIL':'✅ PASS '+pass); process.exit(fail?1:0);
