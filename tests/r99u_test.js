/* v0.49.6.101 시험 (지시서 D-00 R99U · 직원 요청 REQ-58 · 미츠나리 M-216 · 결정 #42 · #52 · #20 · #47) — 가짜 값만 (TSTU0000001 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.101 · r99u 로 되돌리면 v0.49.6.100 (9ce74d1) 과 바이트 같음 · 바뀐 함수 = aclBlKind · aclCompareOne 만 · 새 = aclWb99U · aclWbNote99U · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · B/L の形 다른 함수 글자 그대로 · 使い方 m78
   (가) NACCS 「Way Bill」 欄 = 1 (SURE) · 原本 1 → SWB · L/C SWB / Surrendered = 一致 · 行の detail 「ACL 原文 Way Bill 欄 = 1」
   (나) 欄の名前だけ (「Way Bill」 · 「B/L or Way Bill No.」 · D/R 「WAYBILL」) + 原本 3 → OBL · Way Bill 空 + 原本 1 → OBL (数だけの規則なし) · Way Bill 1 + 原本 3 → OBL · 読めない (SURE でない) → OBL
   (다) SEA WAYBILL · SURRENDERED · T/R · 原本 0 · THREE 꼴 = 옛 판과 같음 · 격자 전부 = 바뀜은 「Way Bill 1 · 原本 1」 의 OBL → SWB 만
   (라) L/C OBL 만 + ACL Way Bill 1 · 原本 1 → 相違 (엄격 그대로)
   OLDCODE=1 node r99u_test.js = 옛 판 (9ce74d1) 으로 (가) (나) (다) (라) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99u');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9ce74d1:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, NEW=require('./r99x').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:NEW;   /* v0.49.6.102 (R99X): R99X 바뀜 되돌림 (새 시험 = r99x_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

const D=core(HTML), D0=OLD?core(OLD):null;
/* 가짜 NACCS ACL 의 글자층 (실제 꼴의 순서 · 값은 가짜) — 「Way Bill」 = 欄の名前 · 그 아래 「1」 = 印 */
const NACCS=wb=>['Shipper TEST SHIPPER EXAMPLE','Booking No. TSTU0000001','CY/CFS Code TST01','Way Bill','Received B/L','Freight As Arranged','1',
  '24 IAAJ000000 TSTU0000001 1 1) 2) 3) 4) NO MARK',(wb?'1 ':'')+'Way Bill Notify Party','1','Number of Original B(S)/L','TOKYO, JAPAN JPTYO Place of B(S)/L Issue'].join(' ');
const F=(wb,orig,conf)=>({wayBill:{text:wb, conf:conf||'SURE', page:1}, originals:{text:orig, conf:'SURE', page:1}});
const FORM=allow=>({status:'確定（L/C 46A）', allow, loc:'46A'});
const blRow=(DD, act, allow, fields)=>{ const r={items:[], kinds:{}, verdict:'一致'}; DD.aclFormItem(r, FORM(allow), act); if(typeof DD.aclWbNote99U==='function') DD.aclWbNote99U(r, fields, act); return {r, it:r.items.find(i=>i.key==='blform')}; };

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.101<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.101'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.101 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99u 로 되돌리면 v0.49.6.100 (9ce74d1) 과 바이트 같음');
  ok(!HG.test((HTML.match(/[^\n]*v0\.49\.6\.101[^\n]*/g)||[]).join('')+R.PAIRS.map(p=>p[0]).join('')),'v0.49.6.101 줄 · 새 글 한글 0');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-app:aclCompareOne','doc-core:aclBlKind'],'바뀐 함수 = aclBlKind (1 줄) · aclCompareOne (1 곳) 만');
    eq(nw,['doc-core:aclWb99U','doc-core:aclWbNote99U'],'새 함수 = aclWb99U · aclWbNote99U');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-core:aclFormItem','doc-core:blTextKind','doc-core:blkForm','doc-core:blIssuedKind','doc-core:blkOrigSwb66','doc-core:blkOrigBox66','doc-core:blkOrig36','doc-core:aclTidy','doc-core:aclLed49','doc-app:aclAutoDraftRun'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로'));
    { const a=A['doc-core:aclBlKind'].split('\n'), b=B['doc-core:aclBlKind'].split('\n'), add=b.filter(l=>a.indexOf(l)<0);
      ok(a.every(l=>b.indexOf(l)>=0)&&add.length===1&&/aclWb99U\(fields\)\) return 'SWB';/.test(add[0]),'aclBlKind = 옛 줄 전부 글자 그대로 + 1 줄 (SURRENDERED · SEA WAYBILL · 原本の数 길 그대로)', add); }
    const P=B['doc-core:aclWb99U']+B['doc-core:aclWbNote99U'];
    ok(!/spPut|graphFetch|graphMail|dvWrite|siWrite|chainUpdate|fetch\(|localStorage|verdict|kinds|status/.test(P),'새 함수 = 쓰기 · 판정 (status · verdict · kinds) 바꿈 0 (detail 1 줄만)');
    ok(!/WAY\\s\*BILL|Way\s*Bill\//i.test(B['doc-core:aclBlKind'].replace(/\/\*[\s\S]*?\*\//g,'').replace(/SEA\\s\*-\?\\s\*WAY\\s\*BILL|NON\[- \]NEGOTIABLE\\s\+WAY\\s\*BILL/g,'')),'aclBlKind 에 「Way Bill」 글자 규칙 새로 0 (欄の値만)'); }
  const MJ=require('./r99x').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.102 (R99X): m79 → m78 */
  ok(MJ.version==='m78'&&MJ.tool==='v0.49.6.101','使い方 m78 (tool v0.49.6.101 · 바꿀 문장 없음 = 판 숫자만)', {v:MJ.version, t:MJ.tool});
  ok(!HG.test(J(MJ)),'使い方 한글 0');
  ok(R.manual(MJ).version==='m77','r99u.manual = m77 로 되돌림');
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99u\.js',/.test(t)&&/\[html,'0\.49\.6\.(101|102|103)'\]/.test(t),'run_all = r99u · check.js 판 0.49.6.101'); }
  ok(typeof D.V99U==='object'&&D.V99U.WB==='ACL 原文 Way Bill 欄 = 1 · 原本 1 → SWB'&&!HG.test(J(D.V99U)),'V99U 글 · 한글 0');
}

/* (가) Way Bill 欄 = 1 · 原本 1 */
function suiteA(DD){ console.log('(가) Way Bill 欄 = 1 · 原本 1 → SWB');
  eq(DD.aclBlKind(NACCS(true), F('1','1')),'SWB','NACCS 글자층 (Way Bill 아래 1) + 欄 Way Bill 1 · 原本 1 = SWB');
  eq(DD.aclBlKind('', F('1','1')),'SWB','글자 없음 (스캔 AI 의 欄) + Way Bill 1 · 原本 1 = SWB');
  eq(DD.aclBlKind(NACCS(true), F(' 1 ','1')),'SWB','Way Bill 欄 앞뒤 빈칸 = SWB');
  const {r, it}=blRow(DD, DD.aclBlKind(NACCS(true), F('1','1')), ['SWB','SURRENDERED'], F('1','1'));
  ok(!!it&&it.status==='MATCH'&&r.verdict==='一致'&&!Object.keys(r.kinds).length,'L/C SWB / Surrendered = 一致 (相違 0 · 訂正依頼の 「B/L TYPE」 행 0)', it);
  ok(!!it&&/ACL 原文 Way Bill 欄 = 1/.test(it.detail||'')&&/L\/C 46A の B\/L の形/.test(it.detail||''),'行の detail = 옛 글 + 「ACL 原文 Way Bill 欄 = 1 · 原本 1 → SWB」', it&&it.detail);
  if(typeof DD.aclWbNote99U==='function'){ const x=blRow(DD,'SWB',['SWB'],F('1','1')); DD.aclWbNote99U(x.r, F('1','1'), 'SWB'); ok((x.it.detail.match(/ACL 原文 Way Bill/g)||[]).length===1,'두 번 불러도 1 줄'); }
  else ok(false,'aclWbNote99U 없음'); }

/* (나) 欄の名前だけ · 数だけ · 組合せが合わない */
function suiteB(DD){ console.log('(나) 欄の名前だけ · 数だけ → OBL 그대로');
  eq(DD.aclBlKind(NACCS(false), F('','3')),'OBL','NACCS 「Way Bill」 欄の名前 + 欄 空 + 原本 3 = OBL');
  eq(DD.aclBlKind('SHIPPER TEST B/L or Way Bill No. TSTU0000001 NUMBER OF ORIGINAL B/L 3', {originals:{text:'3', conf:'SURE'}}),'OBL','라벨 「B/L or Way Bill No.」 + 原本 3 = OBL');
  eq(DD.aclBlKind('NO. OF B/L INSTRUCTIONS WAYBILL RECEIVED B/L FREIGHT AS ARRANGED 該当箇所にⅩを入れてください', {originals:{text:'THREE (3)'}}),'OBL','D/R 「WAYBILL」 チェック欄の名前 + THREE (3) = OBL');
  eq(DD.aclBlKind(NACCS(false), F('','1')),'OBL','Way Bill 空 + 原本 1 = OBL (「原本 1 → SWB」 の数だけの規則 0)');
  eq(DD.aclBlKind(NACCS(true), F('1','3')),'OBL','Way Bill 1 + 原本 3 (組合せが合わない) = OBL (今までどおり)');
  eq(DD.aclBlKind(NACCS(true), F('1','1','AMBIG')),'OBL','Way Bill 欄 SURE でない = OBL (今までどおり)');
  eq(DD.aclBlKind(NACCS(true), {wayBill:'1', originals:'1'}),'OBL','Way Bill 欄が 字だけ (欄の形でない) = OBL (今までどおり)');
  eq(DD.aclBlKind(NACCS(true), F('X','1')),'OBL','Way Bill 欄 = 1 以外 = OBL');
  const {it}=blRow(DD,'SWB',['SWB'],F('','0'));
  ok(!!it&&!/Way Bill/.test(it.detail||''),'Way Bill 欄で読んでいない SWB = detail そのまま', it); }

/* (다) 옛 판과 같음 — 격자 */
function suiteC(DD){ console.log('(다) 다른 꼴 = 옛 판과 같음 · 격자');
  if(!D0){ ok(false,'옛 판 없음'); return; }
  const TX=['', NACCS(false), NACCS(true), 'SEA WAYBILL', 'SEA-WAY BILL', 'NON-NEGOTIABLE WAY BILL', 'B/L TYPE: SWB', 'SURRENDERED B/L', 'TELEX RELEASE', 'B/L TO BE T/R', 'ORIGINAL B/L MUST BE SURRENDERED', 'B/L or Way Bill No.'];
  const OR=['1','3','0','THREE (3)','ONE(1)','', null], WB=['1','',null,'X'], CF=['SURE','AMBIG'];
  let n=0, diff=[];
  TX.forEach(t=>OR.forEach(o=>WB.forEach(w=>CF.forEach(c=>{ const f={}; if(o!=null) f.originals={text:o, conf:'SURE'}; if(w!=null) f.wayBill={text:w, conf:c};
    const a=D0.aclBlKind(t,f), b=DD.aclBlKind(t,f); n++; if(a!==b) diff.push({t:t.slice(0,30),o,w,c,a,b}); }))));
  ok(diff.every(x=>x.a==='OBL'&&x.b==='SWB'&&x.o==='1'&&x.w==='1'&&x.c==='SURE'),'격자 '+n+' 꼴 — 바뀜 = OBL → SWB 만 · 모두 Way Bill 1 (SURE) · 原本 1', diff.filter(x=>!(x.a==='OBL'&&x.b==='SWB'&&x.o==='1'&&x.w==='1'&&x.c==='SURE')));
  ok(diff.length>0&&!diff.some(x=>/SEA ?-?WAY ?BILL|NON-NEGOTIABLE|SWB|SURRENDERED B\/L|TELEX|T\/R/.test(x.t)),'바뀐 꼴에 SEA WAYBILL · SWB · SURRENDERED B/L · TELEX · T/R 글자 0 (글자 판정이 먼저 · '+diff.length+')', diff.filter(x=>/SEA|SWB|TELEX|T\/R|SURRENDERED B/.test(x.t)));
  eq(DD.aclBlKind('ORIGINAL B/L MUST BE SURRENDERED', F('1','1')),'SWB','약관 「MUST BE SURRENDERED」 (형 아님 · 옛 판도 원본 수 길) + Way Bill 1 · 原本 1 = SWB');
  eq(DD.aclBlKind('ORIGINAL B/L MUST BE SURRENDERED', F('','3')), D0.aclBlKind('ORIGINAL B/L MUST BE SURRENDERED', F('','3')),'약관 + Way Bill 空 · 原本 3 = 옛 판과 같음');
  [['SEA WAYBILL',F('','3')],['SURRENDERED B/L',F('1','1')],['B/L TO BE T/R',F('','1')],['',F('','0')],['',{originals:{text:'THREE (3)'}}],['',{}]].forEach(([t,f])=>eq(DD.aclBlKind(t,f), D0.aclBlKind(t,f), '옛 판과 같음: '+(t||'(글자 없음)')+' · '+J(f).slice(0,60)));
  eq(DD.aclBlKind('SURRENDERED B/L', F('1','1')),'SURRENDERED','SURRENDERED 글자가 먼저 (순서 그대로)'); }

/* (라) 엄격 그대로 */
function suiteD(DD){ console.log('(라) L/C OBL 만 + ACL Way Bill 1 → 相違');
  const act=DD.aclBlKind(NACCS(true), F('1','1')), {r, it}=blRow(DD, act, ['OBL'], F('1','1'));
  ok(!!it&&it.status==='DIFF'&&r.verdict==='相違あり'&&r.kinds['相違:L/C:B/L の形']===1,'L/C OBL 만 · ACL Way Bill 1 · 原本 1 = 相違 (엄격 그대로)', it);
  const o=blRow(DD, DD.aclBlKind(NACCS(false), F('','3')), ['OBL'], F('','3'));
  ok(o.it.status==='MATCH'&&!/Way Bill/.test(o.it.detail),'L/C OBL · ACL Way Bill 空 · 原本 3 = 一致 (今までどおり)', o.it);
  const s=blRow(DD, DD.aclBlKind(NACCS(false), F('','3')), ['SWB','SURRENDERED'], F('','3'));
  ok(s.it.status==='DIFF','L/C SWB / Surrendered · ACL 原本 3 (Way Bill 空) = 相違 (今までどおり)', s.it); }

const run=DD=>{ suiteA(DD); suiteB(DD); suiteC(DD); suiteD(DD); };
run(D);
console.log((OLDCODE?'[OLDCODE 9ce74d1] ':'')+'r99u: '+pass+' PASS · '+fail+' FAIL');
if(!OLDCODE&&fail) process.exit(1);
