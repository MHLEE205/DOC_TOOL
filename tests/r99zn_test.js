/* v0.49.6.115 시험 (지시서 D-00 R99ZN · 미츠나리 M-273 · REQ-72 · #103 · #20 · #52 · #47) — 가짜 값만 (EXAMPLE · SAMPLE · TEST) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.115 · 푸터 ✦ · r99zn 으로 되돌리면 v0.49.6.114 (10844719cc5) 와 바이트 같음 · 바뀐 함수 = aclBlKind · aclFormItem · aclCompareOne · 더한 함수 = box99ZN · aclBoxNote99ZN · 쓰기 함수 글자 그대로 · 엔진 pin · 使い方 m90
   (가) HEUNG-A 꼴 「WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □」 (r99zm_fx.json = REV2 글자 위치) + 원본 3 = OBL (✓ · 행에 「チェック欄の印は図形」) · 원본 없음 = CHECKBOX → 要目視 (READ_CHECK · ✗ 0 · ✓ 0) — 옛 판 = SURRENDERED ✗ (재현)
   (나) 표시 글자가 붙은 체크 칸 (「SURRENDERED B/L ☒」 · ■ · ✓ · 「SEA WAYBILL ☒」) = 그 형 그대로
   (다) NACCS · NAHA D/R · 문장 속 「B/L SURRENDERED」 · 「TELEX RELEASE」 · SEA WAYBILL · 원본 수 = 옛 판과 같은 답
   (라) aclFormItem — CHECKBOX = READ_CHECK (verdict 完全一致 · 表記差のみ → 読取確認要 · 相違あり 그대로) · 다른 값 = 옛 판과 같은 행
   OLDCODE=1 node r99zn_test.js = 옛 판 (10844719cc5) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('10844719cc5','index.html');
const OLDCODE=!!process.env.OLDCODE, CUR=require('./r99zo').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:CUR;   /* v0.49.6.116 (R99ZO): R99ZO 바뀜 먼저 되돌림 */
const R=require('./r99zn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD), DN=core(CUR), DZ=OLDCODE?D:core(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.116 (R99ZO · M-278): REV2 기대값 = 지금 판 (요목시) */
const A=fnMap(OLD), B=fnMap(HTML);
ok(require('./engine').pin(CUR).commit===require('./engine').pin(OLD).commit,'엔진 고정 (ACL_ENGINE) 바뀜 0');
const WHY='B/L の形 — 印は図形（文字で読めない）— ACL を開いて確認', NOTE='チェック欄の印は図形（文字で読めない）';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.115<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.115'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.115 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zn 으로 되돌리면 v0.49.6.114 (10844719cc5) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:aclCompareOne','doc-core:aclBlKind','doc-core:aclFormItem'],'바뀐 함수 = aclBlKind · aclFormItem · aclCompareOne 만');
  eq(add,['doc-core:aclBoxNote99ZN','doc-core:box99ZN'],'더한 함수 = box99ZN · aclBoxNote99ZN'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['aclWbNote99U','aclWb99U','blTextKind','blIssuedKind','blkForm','aclTidy','aclLed49','aclFmt99ZM','drRead99ZM','blCompareOne','aclCompareFromPages','scanAiFor'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(k&&A[k]===B[k],n+' 글자 그대로'); });
  const a1=B['doc-app:aclCompareOne']||'', a0=A['doc-app:aclCompareOne']||'';
  ok(a1.replace(" DOC.aclBoxNote99ZN(c, tx, r.blForm); }"," }").replace("   /* v0.49.6.115 (R99ZN · M-273): チェック欄の印 = 図形 */","")===a0,'aclCompareOne = aclBoxNote99ZN 부름 1 곳 더함만 (aclWbNote99U 뒤)');
  const f1=B['doc-core:aclFormItem']||'', f0=A['doc-core:aclFormItem']||'';
  ok(f1.replace(/\n    if\(act===V99ZN\.BOX\)\{[^\n]*/,'')===f0,'aclFormItem = CHECKBOX 줄 1 개 더함만');
  const k1=B['doc-core:aclBlKind']||'', k0=A['doc-core:aclBlKind']||'';
  ok(k1.replace("const bx=box99ZN(bkU(text).replace(/\\s+/g,' ')), t=bx.t, t2=","const t=bkU(text).replace(/\\s+/g,' '), t2=").replace("return bx.n?V99ZN.BOX:''; }","return ''; }")===k0,'aclBlKind = 체크 칸 구절을 지운 글자 · 끝 1 곳만');
  ok(!/spPut|graphFetch|fetch\(|localStorage|aiPost|dvWrite/.test((B['doc-core:box99ZN']||'')+(B['doc-core:aclBoxNote99ZN']||'')),'더한 함수 = 쓰기 · 네트워크 · AI 0'); }
{ const MJ=require('./r99zo').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))),   /* v0.49.6.116 (R99ZO): m91 → m90 먼저 */ J=JSON.stringify(MJ);
  ok(MJ.version==='m90'&&MJ.tool==='v0.49.6.115','使い方 m90 (tool v0.49.6.115)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('チェック欄の印は図形')>=0&&J.indexOf(WHY)>=0,'使い方 5 장 (D/R の B/L の形 · チェック欄 = 要目視) 줄');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('10844719cc5','manual/manual.json'))),'manual m90 → m89 되돌림 = 10844719cc5'); }
ok(DN.V99ZN&&!HG.test(JSON.stringify(DN.V99ZN,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글 (V99ZN) 한글 0');
ok(DN.V99ZN&&DN.V99ZN.WHY===WHY,'要目視 글 = 엔진 DR_JA.offNote 와 같은 말 (図形 · 文字で読めない · ACL を開いて確認)');

/* ── 가짜 글 ── */
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'r99zm_fx.json'),'utf8'));
const TX=FX.pages.map(p=>(p.items||[]).map(i=>i.s).join(' ')).join('\n');   /* aclCompareOne 과 같은 이음 */
const O3={originals:{text:'3',conf:'SURE'}}, ON={}, F_OBL={allow:['OBL'],status:'確定',loc:'46A'}, F_SUR={allow:['SURRENDERED'],status:'確定',loc:'46A'};
const res=v=>({verdict:v||'完全一致', items:[{group:'ブッキング',key:'booking',label:'Booking No.',status:'MATCH',expected:'X',actual:'X',detail:'',kind:''}], kinds:{}});
const blf=r=>(r.items||[]).find(i=>i.key==='blform');

console.log('(가) HEUNG-A 꼴 체크 칸 (표시 없음)');
ok(/WAYB\/L □ RECEIVED B\/L □ SURRENDERED B\/L □/.test(TX),'가짜 = REV2 글자 꼴 그대로 (칸 이름 + 빈 □)');
eq(DZ.aclBlKind(TX,O3),'CHECKBOX','원본 3 이어도 CHECKBOX (칸 이름 SURRENDERED 를 형으로 읽지 않음 · R99ZO M-278: 원본 수로 정하지 않음)');
eq(D.aclBlKind(TX,ON),'CHECKBOX','원본 없음 = CHECKBOX (형을 정하지 않음)');
eq(D0.aclBlKind(TX,O3),'SURRENDERED','(옛 판 = SURRENDERED · 거짓 ✗ 재현)');
{ const r=DZ.aclFormItem(res(),F_OBL,DZ.aclBlKind(TX,O3)); DZ.aclBoxNote99ZN&&DZ.aclBoxNote99ZN(r,TX,DZ.aclBlKind(TX,O3)); const b=blf(r)||{};   /* v0.49.6.116 (R99ZO · M-278): ✓ → 要目視 */
  ok(b.status==='READ_CHECK'&&r.verdict==='読取確認要','원본 3 + L/C OBL = 要目視 (✓ 0 · ✗ 0 · R99ZO M-278)',b);
  ok(b.detail===WHY,'행 detail = 「印は図形 … ACL を開いて確認」 (NOTE 안 붙음)',b.detail); }
{ const r=D.aclFormItem(res(),F_OBL,D.aclBlKind(TX,ON)); D.aclBoxNote99ZN&&D.aclBoxNote99ZN(r,TX,D.aclBlKind(TX,ON)); const b=blf(r)||{};
  ok(b.status==='READ_CHECK'&&b.detail===WHY,'원본 없음 = 要目視 (READ_CHECK · 「印は図形 … ACL を開いて確認」)',b);
  ok(r.verdict==='読取確認要'&&!r.kinds['相違:L/C:B/L の形']&&r.kinds['読取確認要:B/L の形']===1,'✗ 0 · 判定 = 読取確認要',{v:r.verdict,k:r.kinds});
  ok(String(b.detail).indexOf(NOTE)<0,'要目視 행에는 NOTE 를 붙이지 않음'); }
{ const r=D.aclFormItem(res(),F_SUR,D.aclBlKind(TX,ON)), b=blf(r)||{}; ok(b.status==='READ_CHECK'&&r.verdict==='読取確認要','L/C 가 SURRENDERED 여도 칸 이름만 = ✓ 0 (要目視)',b); }
{ const r=D.aclFormItem(res('相違あり'),F_OBL,'CHECKBOX'); ok(r.verdict==='相違あり'&&(blf(r)||{}).status==='READ_CHECK','다른 相違 가 있으면 判定 相違あり 그대로'); }
{ const r=D.aclFormItem(res('表記差のみ'),F_OBL,'CHECKBOX'); ok(r.verdict==='読取確認要','表記差のみ + 要目視 = 読取確認要 (엔진 verdictOf 와 같은 순서)'); }
{ const r=D.aclFormItem(res(),{allow:['OBL'],status:'不明'},'CHECKBOX'); ok(!blf(r),'L/C 형 確定 아님 = 행 없음 (앞과 같음)'); }
{ const t='FORM WAYB/L ☐ RECEIVED B/L ☐ SURRENDERED B/L ☐ END'; eq(D.aclBlKind(t,ON),'CHECKBOX','☐ (U+2610) 도 같음'); }
{ const t='WAYB/L □\nRECEIVED B/L □\nSURRENDERED B/L □'; eq(D.aclBlKind(t,ON),'CHECKBOX','줄이 나뉘어도 같음'); }
{ const t='RECEIVED B/L □'; eq(D.aclBlKind(t,ON),'CHECKBOX','RECEIVED B/L □ 만 = CHECKBOX (앞 = 형 없음 → 이제 要目視 · 엄격 쪽)'); eq(D0.aclBlKind(t,ON),'','(옛 판 = 형 없음 · 행 없음)'); }
eq(D.box99ZN&&D.box99ZN('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □').n,3,'box99ZN = 3 구절');
eq(D.box99ZN&&D.box99ZN('SURRENDERED B/L ☒ RECEIVED B/L □').n,1,'표시 글자 붙은 구절은 지우지 않음');

console.log('(나) 표시 글자가 붙은 체크 칸 = 그 형');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ☒',ON),'SURRENDERED','SURRENDERED B/L ☒ = SURRENDERED');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ■',O3),'SURRENDERED','SURRENDERED B/L ■ = SURRENDERED (원본 3 이어도)');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ✓',ON),'SURRENDERED','SURRENDERED B/L ✓ = SURRENDERED');
eq(D.aclBlKind('SURRENDERED B/L X',ON),'SURRENDERED','SURRENDERED B/L X = SURRENDERED');
eq(D.aclBlKind('SEA WAYBILL ☒ RECEIVED B/L □',ON),'SWB','SEA WAYBILL ☒ = SWB');
eq(D.aclBlKind('SEA WAYBILL □ RECEIVED B/L □',ON),'CHECKBOX','SEA WAYBILL □ (표시 없음) = CHECKBOX (앞 = SWB)');
{ const r=D.aclFormItem(res(),F_OBL,D.aclBlKind('SURRENDERED B/L ☒',ON)); ok((blf(r)||{}).status==='DIFF'&&r.verdict==='相違あり','표시 있는 SURRENDERED ↔ L/C OBL = ✗ 그대로 (엄격)'); }

console.log('(다) 옛 판과 같은 답');
const SAME=[
 ['NACCS 꼴 (Way Bill 칸 이름 · 원본 3)','B/L INSTRUCTION NACCS Way Bill Received B/L Freight As Arranged Number of Original B/L 3',O3],
 ['NACCS Way Bill 1 · 원본 1','Way Bill 1 Original 1',{originals:{text:'1'},wayBill:{text:'1',conf:'SURE'}}],
 ['NAHA D/R (WAYBILL · RECEIVED B/L · 원본 THREE)','B/L INSTRUCTIONS (Container Vessel Only) WAYBILL RECEIVED B/L FREIGHT AS ARRANGED NEED AGENT NAME NUMBER OF ORIGINAL B(S)/L THREE (3)',{originals:{text:'THREE (3)'}}],
 ['NAHA D/R + X 표시','X WAYBILL RECEIVED B/L',ON],
 ['문장 속 B/L SURRENDERED','REMARKS: B/L SURRENDERED AT TOKYO',O3],
 ['TELEX RELEASE','PLEASE ISSUE TELEX RELEASE',ON],
 ['SURRENDER OF 문장','UPON SURRENDER OF ONE ORIGINAL B/L DULY ENDORSED',O3],
 ['SEA WAYBILL','SEA WAYBILL NON-NEGOTIABLE',ON],
 ['원본 0','ORIGINALS 0',{originals:{text:'0'}}],
 ['아무것도 없음','SHIPPER EXAMPLE CO.',ON],
 ['SURRENDERED B/L (□ 없음)','SURRENDERED B/L',O3],
 ['T/R','B/L T/R',ON],
];
SAME.forEach(([m,t,f])=>eq(D.aclBlKind(t,f),D0.aclBlKind(t,f),m+' = 옛 판과 같음'));
['OBL','SWB','SURRENDERED',''].forEach(a=>{ const x=D.aclFormItem(res(),F_OBL,a), y=D0.aclFormItem(res(),F_OBL,a); D.aclBoxNote99ZN&&D.aclBoxNote99ZN(x,'SHIPPER EXAMPLE',a); eq(x,y,'aclFormItem '+JSON.stringify(a)+' + 체크 칸 없음 = 옛 판과 같은 행'); });

console.log('(라) 화면 · 부르는 곳');
ok(/DOC\.aclWbNote99U\(c, \(acl&&acl\.fields\)\|\|\{\}, r\.blForm\); DOC\.aclBoxNote99ZN\(c, tx, r\.blForm\);/.test(HTML),'aclCompareOne 이 aclBoxNote99ZN 을 부름 (aclWbNote99U 뒤)');
ok((HTML.match(/DOC\.aclBlKind\(/g)||[]).length===1,'aclBlKind 를 부르는 곳 = aclCompareOne 1 곳');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 글 한글 0');

console.log(fail?`❌ r99zn ${pass}/${pass+fail} FAIL ${fail}`:`✅ r99zn ${pass}/${pass} PASS`);
process.exitCode=fail?1:0;
