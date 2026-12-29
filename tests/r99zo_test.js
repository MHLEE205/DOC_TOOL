/* v0.49.6.116 시험 (지시서 D-00 R99ZO · 미츠나리 M-278 · M-279 · REQ-72 · #20 · #52 · #47) — 가짜 값만 (EXAMPLE · SAMPLE · TEST) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.116 · 푸터 ✦ · r99zo 로 되돌리면 v0.49.6.115 (bd0ec4a9) 와 바이트 같음 · 바뀐 함수 = aclBlKind · blTextKind 만 · 쓰기 함수 글자 그대로 · 엔진 pin · 使い方 m91
   (가) HEUNG-A 꼴 「WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □」 (r99zm_fx.json = REV2 글자 위치) + 원본 3 = CHECKBOX → 要目視 (READ_CHECK · ✓ 0 · ✗ 0 · NOTE 안 붙음) — 옛 판 = OBL ✓ (재현)
   (나) 표시 글자가 붙은 체크 칸 (SURRENDERED B/L ☒ · ■ · SEA WAYBILL ☒ · RECEIVED B/L ☒ + 원본 3) = 그 형 · 행 NOTE = 「印の字 · 文の字で決めました」
   (다) NACCS · NAHA D/R · 문장 속 SURRENDERED / TELEX RELEASE / SEA WAYBILL (체크 칸과 함께여도) = 앞과 같음 · 체크 칸 없는 글 = 옛 판과 같은 답
   (라) blTextKind (B/L 글자) — 빈 □ 만 = 형 없음 (옛 판 SURRENDERED) · ☒ SURRENDERED = SURRENDERED · 문장 속 SURRENDERED = SURRENDERED · 빈 □ + 원본 3 = 형 없음 · SEA WAYBILL □ = 형 없음 (옛 판 SWB) · 체크 칸 없는 글 = 옛 판과 같음
   OLDCODE=1 node r99zo_test.js = 옛 판 (bd0ec4a9) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('bd0ec4a9','index.html');
const OLDCODE=!!process.env.OLDCODE, CUR=require('./r99zp').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:CUR;   /* v0.49.6.117 (R99ZP): R99ZP 바뀜 (판) 먼저 되돌림 */
const R=require('./r99zo');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD), DN=core(CUR);
const A=fnMap(OLD), B=fnMap(HTML);
ok(require('./engine').pin(CUR).commit===require('./engine').pin(OLD).commit,'엔진 고정 (ACL_ENGINE) 바뀜 0');
const WHY='B/L の形 — 印は図形（文字で読めない）— ACL を開いて確認', NOTE='チェック欄の印は図形（文字で読めない）— 形は 印の字 · 文の字で決めました';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.116<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.116'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.116 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zo 로 되돌리면 v0.49.6.115 (bd0ec4a9) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-core:aclBlKind','doc-core:blTextKind'],'바뀐 함수 = aclBlKind · blTextKind 만');
  eq(add,[],'더한 함수 0'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['aclFormItem','aclBoxNote99ZN','box99ZN','aclWbNote99U','aclWb99U','blIssuedKind','blkForm','blkOrigBox66','aclCompareOne','blCompareOne','aclCompareFromPages','blChkRun'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(k&&A[k]===B[k],n+' 글자 그대로'); });
  const k1=B['doc-core:aclBlKind']||'', k0=A['doc-core:aclBlKind']||'';
  ok(k1.replace(/\n    if\(bx\.n&&!V99ZN\.MARK_RE\.test\(t\)\) return V99ZN\.BOX;[^\n]*/,'')===k0,'aclBlKind = 체크 칸 줄 1 개 더함만 (SWB 줄 뒤 · 원본 수 앞)');
  const b1=B['doc-core:blTextKind']||'', b0=A['doc-core:blTextKind']||'';
  ok(b1.replace('const bz=box99ZN(t), t1=bz.t.replace(','const t1=t.replace(').replace(/\n    if\(bz\.n&&!surr&&!swb&&!V99ZN\.MARK_RE\.test\(bz\.t\)\) return \{k:null, n, why:V99ZN\.BL_WHY\};[^\n]*/,'')===b0,'blTextKind = 체크 칸 구절 지운 글 · 줄 1 개 더함만'); }
{ const MJ=JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')), J=JSON.stringify(MJ);
  ok(MJ.version==='m91'&&MJ.tool==='v0.49.6.116','使い方 m91 (tool v0.49.6.116)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('D/R・B/L の「B/L の形」')>=0&&J.indexOf('原本の数があっても形を決めず')>=0&&J.indexOf('ACL / B/L を開いて 目で確認')>=0,'使い方 5 장 1 줄 (D/R・B/L チェック欄 = 原本 수와 상관없이 要目視)');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('bd0ec4a9','manual/manual.json'))),'manual m91 → m90 되돌림 = bd0ec4a9'); }
ok(DN.V99ZN&&!HG.test(JSON.stringify(DN.V99ZN,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글 (V99ZN) 한글 0');
ok(DN.V99ZN&&DN.V99ZN.NOTE.indexOf('原本の数')<0,'NOTE 에 「原本の数などで決めました」 없음 (원본 수로 정하는 길 없앰)');

/* ── 가짜 글 ── */
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'r99zm_fx.json'),'utf8'));
const TX=FX.pages.map(p=>(p.items||[]).map(i=>i.s).join(' ')).join('\n');   /* aclCompareOne 과 같은 이음 */
const O3={originals:{text:'3',conf:'SURE'}}, O1={originals:{text:'1',conf:'SURE'}}, ON={}, F_OBL={allow:['OBL'],status:'確定',loc:'46A'}, F_SUR={allow:['SURRENDERED'],status:'確定',loc:'46A'};
const res=v=>({verdict:v||'完全一致', items:[{group:'ブッキング',key:'booking',label:'Booking No.',status:'MATCH',expected:'X',actual:'X',detail:'',kind:''}], kinds:{}});
const blf=r=>(r.items||[]).find(i=>i.key==='blform');
const run=(Dx,t,f,F)=>{ const a=Dx.aclBlKind(t,f), r=Dx.aclFormItem(res(),F||F_OBL,a); Dx.aclBoxNote99ZN&&Dx.aclBoxNote99ZN(r,t,a); return {a, r, b:blf(r)||{}}; };

console.log('(가) REV2 꼴 (체크 칸 · 표시 없음) + 원본 수 = 要目視');
ok(/WAYB\/L □ RECEIVED B\/L □ SURRENDERED B\/L □/.test(TX),'가짜 = REV2 글자 꼴 그대로 (칸 이름 + 빈 □)');
eq(D.aclBlKind(TX,O3),'CHECKBOX','원본 3 이어도 CHECKBOX (원본 수로 형을 정하지 않음)');
eq(D.aclBlKind(TX,O1),'CHECKBOX','원본 1 이어도 CHECKBOX');
eq(D.aclBlKind(TX,{originals:{text:'0'}}),'CHECKBOX','원본 0 이어도 CHECKBOX');
eq(D.aclBlKind(TX,{originals:{text:'THREE'}}),'CHECKBOX','원본 THREE 여도 CHECKBOX');
eq(D.aclBlKind(TX,ON),'CHECKBOX','원본 없음 = CHECKBOX (앞과 같음)');
eq(D0.aclBlKind(TX,O3),'OBL','(옛 판 = 원본 3 → OBL ✓ · 재현)');
{ const {r,b}=run(D,TX,O3);
  ok(b.status==='READ_CHECK'&&r.verdict==='読取確認要','REV2 + L/C OBL = 要目視 (READ_CHECK · 判定 読取確認要)',{b,v:r.verdict});
  ok(b.detail===WHY,'detail = 「B/L の形 — 印は図形（文字で読めない）— ACL を開いて確認」 (NOTE 안 붙음)',b.detail);
  ok(!r.kinds['相違:L/C:B/L の形']&&r.kinds['読取確認要:B/L の形']===1,'✗ 0 · 読取確認要 1',r.kinds); }
{ const {r,b}=run(D,TX,O3,F_SUR); ok(b.status==='READ_CHECK'&&r.verdict==='読取確認要','L/C SURRENDERED + REV2 원본 3 = 要目視 (✗ 0)',b); }
{ const {r,b}=run(D,TX,{originals:{text:'0'}},{allow:['SWB'],status:'確定',loc:'46A'}); ok(b.status==='READ_CHECK','L/C SWB + 원본 0 + 체크 칸 = 要目視 (✓ 0)',b); }
{ const t='FORM WAYB/L ☐ RECEIVED B/L ☐ SURRENDERED B/L ☐ END'; eq(D.aclBlKind(t,O3),'CHECKBOX','☐ (U+2610) + 원본 3 = CHECKBOX'); }
{ const t='WAYB/L □\nRECEIVED B/L □\nSURRENDERED B/L □'; eq(D.aclBlKind(t,O3),'CHECKBOX','줄 나뉨 + 원본 3 = CHECKBOX'); }
{ const t='RECEIVED B/L □'; eq(D.aclBlKind(t,O3),'CHECKBOX','RECEIVED B/L □ 만 + 원본 3 = CHECKBOX'); }

console.log('(나) 표시 글자가 붙은 체크 칸 = 그 형');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ☒',O3),'SURRENDERED','SURRENDERED B/L ☒ + 원본 3 = SURRENDERED');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ■',O3),'SURRENDERED','SURRENDERED B/L ■ = SURRENDERED');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ✓',ON),'SURRENDERED','SURRENDERED B/L ✓ = SURRENDERED');
eq(D.aclBlKind('SEA WAYBILL ☒ RECEIVED B/L □',O3),'SWB','SEA WAYBILL ☒ = SWB');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L ☒ SURRENDERED B/L □',O3),'OBL','RECEIVED B/L ☒ + 원본 3 = OBL (표시 글자 = 원본 수 그대로)');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L X SURRENDERED B/L □',O3),'OBL','RECEIVED B/L X + 원본 3 = OBL');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L ☒ SURRENDERED B/L □',ON),'CHECKBOX','RECEIVED B/L ☒ + 원본 없음 = CHECKBOX (앞과 같음)');
{ const t='WAYB/L □ RECEIVED B/L ☒ SURRENDERED B/L □', {r,b}=run(D,t,O3); ok(b.status==='MATCH'&&String(b.detail||'').indexOf(NOTE)>=0,'RECEIVED B/L ☒ + L/C OBL = ✓ + 행 「印の字 · 文の字で決めました」',b); }
{ const {r,b}=run(D,'WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ☒',O3); ok(b.status==='DIFF'&&r.verdict==='相違あり','표시 있는 SURRENDERED ↔ L/C OBL = ✗ 그대로 (엄격)',b); }
eq(D.box99ZN('SURRENDERED B/L ☒ RECEIVED B/L □').n,1,'box99ZN 그대로 (표시 붙은 구절은 지우지 않음)');

console.log('(다) NACCS · NAHA D/R · 문장 = 앞과 같음');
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
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □ REMARKS: B/L SURRENDERED AT TOKYO',O3),'SURRENDERED','체크 칸 + 문장 속 SURRENDERED = SURRENDERED (앞과 같음)');
eq(D.aclBlKind('WAYB/L □ RECEIVED B/L □ PLEASE ISSUE TELEX RELEASE',O3),'SURRENDERED','체크 칸 + 문장 속 TELEX RELEASE = SURRENDERED');
eq(D.aclBlKind('RECEIVED B/L □ SEA WAYBILL NON-NEGOTIABLE',O3),'SWB','체크 칸 + 문장 속 SEA WAYBILL = SWB');
['OBL','SWB','SURRENDERED','','CHECKBOX'].forEach(a=>{ const x=D.aclFormItem(res(),F_OBL,a), y=D0.aclFormItem(res(),F_OBL,a); eq(x,y,'aclFormItem '+JSON.stringify(a)+' = 옛 판과 같은 행'); });

console.log('(라) blTextKind (B/L 글자) — 같은 꼴 (M-279)');
const PAD=' SHIPPER EXAMPLE TRADING CO LTD 1-2-3 TEST STREET SAMPLE CITY CONSIGNEE TO ORDER OF EXAMPLE BANK NOTIFY PARTY SAMPLE IMPORTS PORT OF LOADING TEST PORT PORT OF DISCHARGE SAMPLE PORT VESSEL EXAMPLE STAR VOY 001E DESCRIPTION OF GOODS WASTE PAPER FREIGHT PREPAID ';
const BK=(Dx,x)=>Dx.blTextKind(PAD+x+PAD).k;
eq(BK(D,'WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □'),null,'빈 □ 만 = 형 없음 (✓ 0 · ✗ 0)');
eq(BK(D0,'WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □'),'SURRENDERED','(옛 판 = SURRENDERED · 같은 원인 재현)');
eq(D.blTextKind(PAD+'WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □'+PAD).why,'B/L の形 — 印は図形（文字で読めない）— B/L を開いて確認','형 없음 이유 = 「印は図形 … B/L を開いて確認」');
eq(BK(D,'WAYB/L □ RECEIVED B/L □ SURRENDERED B/L ☒'),'SURRENDERED','☒ SURRENDERED = SURRENDERED');
eq(BK(D,'REMARKS: B/L SURRENDERED AT TOKYO'),'SURRENDERED','문장 속 SURRENDERED = SURRENDERED');
eq(BK(D,'WAYB/L □ RECEIVED B/L □ SURRENDERED B/L □ REMARKS: B/L SURRENDERED AT TOKYO'),'SURRENDERED','체크 칸 + 문장 속 SURRENDERED = SURRENDERED');
eq(BK(D,'SURRENDERED B/L □ NUMBER OF ORIGINAL B(S)/L THREE (3)'),null,'빈 □ + 원본 3 = 형 없음 (원본 수로 정하지 않음)');
eq(BK(D,'RECEIVED B/L □ NUMBER OF ORIGINAL B(S)/L THREE (3)'),null,'RECEIVED B/L □ + 원본 3 = 형 없음');
eq(BK(D0,'RECEIVED B/L □ NUMBER OF ORIGINAL B(S)/L THREE (3)'),'OBL','(옛 판 = OBL)');
eq(BK(D,'SEA WAYBILL □ RECEIVED B/L □'),null,'SEA WAYBILL □ = 형 없음');
eq(BK(D0,'SEA WAYBILL □ RECEIVED B/L □'),'SWB','(옛 판 = SWB)');
eq(BK(D,'RECEIVED B/L ☒ SURRENDERED B/L □ NUMBER OF ORIGINAL B(S)/L THREE (3)'),'OBL','RECEIVED B/L ☒ + 원본 3 = OBL');
const BSAME=['NUMBER OF ORIGINAL B(S)/L THREE (3)','SEA WAYBILL NON-NEGOTIABLE','B/L SURRENDERED','TELEX RELEASE','UPON SURRENDER OF ONE ORIGINAL B/L DULY ENDORSED NUMBER OF ORIGINAL B(S)/L THREE (3)','SURRENDERED B/L NUMBER OF ORIGINALS 3','NUMBER OF ORIGINALS ZERO','WHERE ISSUED AS A SEA WAYBILL NUMBER OF ORIGINALS 3',''];
BSAME.forEach(x=>eq(D.blTextKind(PAD+x+PAD),D0.blTextKind(PAD+x+PAD),'blTextKind 「'+(x||'(없음)').slice(0,40)+'」 = 옛 판과 같음'));
eq(D.blTextKind('SHORT').k,null,'짧은 글 = 文字なし (앞과 같음)');

console.log('(마) 부르는 곳 · 등록');
ok((HTML.match(/DOC\.aclBlKind\(/g)||[]).length===1,'aclBlKind 를 부르는 곳 = aclCompareOne 1 곳');
ok((HTML.match(/DOC\.blTextKind\(/g)||[]).length===2,'blTextKind 를 부르는 곳 = blCheckIv0 · FD 確認 2 곳 (.k 만)');
ok(/\['r99zo\.js'/.test(fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8')),'run_all 에 r99zo 등록');

console.log(fail?`❌ r99zo ${pass}/${pass+fail} FAIL ${fail}`:`✅ r99zo ${pass}/${pass} PASS`);
process.exitCode=fail?1:0;
