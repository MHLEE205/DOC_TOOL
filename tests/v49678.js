/* v0.49.6.78 시험 (지시서 D-00 R96J3 · 미츠나리 M-111 · 결정 #52 · #20 · R93) — 가짜 값만 (LRS-2699TST1 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.78 · 푸터 ✦ · r96j3 로 되돌리면 v0.49.6.77 (3196489) 와 바이트 같음 · 바뀐 함수 = siTabHtml (빨간 줄 1 곳) 만 · 새 상수 V49678 · siLcNg78 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m63
   (a) siLcNg78 — ① IMG0 = 새 문구 · 단추 없음 ② 다른 이유 = 옛 R93 문구 (+ 괄호 이유) · 단추 있음 ③ ng 없음 · 빈 이유 = 빨간 줄 0
   (b) siTabHtml 의 빨간 줄 (실제 그 줄을 떼어 돌림) — ① ② ③ + 옛 시각 (at 다름) = 0 · 옛 판과 ② 같은 HTML
   (c) ④ 값 · 줄 빼기 = R96E1 과 같음 (siLines71 · siLineApply71 · siDeadlineApply 글자 그대로 · 옛 판 / 새 판 결과 같음)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j4').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.79 (R96J4): R96J4 바뀜 되돌림 (새 판은 v49679) */
const R=require('./r96j3');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3196489:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const ODOC=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const MA=OLD?fnMap(OLD):{}, MB=fnMap(HTML);
const NEWT='画像の L/C の字を読み取れていないので 文の欄の行を L/C の原文に合わせていません — L/C の原本と見比べてください';
const OLDT='L/C を読めなかったので L/C 原文合わせをしていません — 少し待って「もう一度読む」を押してください';

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.78<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.78'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.78 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j3 로 되돌리면 v0.49.6.77 (3196489) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
const hashes=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(MA), B=hashes(MB), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:siTabHtml'],'바뀐 함수 (선언) = siTabHtml 만'); eq(gone,[],'없어진 함수 0'); eq(added,[],'새 함수 선언 0 (V49678 · siLcNg78 = const)');
  const wf=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
  ok(wf.length>=25&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 (허용 줄 없음)',wf.filter(k=>A[k]!==B[k]));
  ['doc-core:siLines71','doc-app:siLineApply71','doc-app:siDeadlineApply','doc-app:siDeadlineApply0','doc-app:siLcCtx','doc-app:lcTextOf','doc-app:readNg75'].forEach(k=>ok(!!MA[k]&&MA[k]===MB[k],k+' 글자 그대로 (판정 · 값 · 기록 바뀜 0)'));
  const strip=s=>s.split('\n').filter(l=>l.indexOf('const ng38=S.siLcNg[id]')<0).join('\n');
  ok(strip(MB['doc-app:siTabHtml'])===strip(MA['doc-app:siTabHtml']),'siTabHtml = 빨간 줄 1 줄만 바뀜');
  ok(/const lcNg38 = /.test(HTML)&&(HTML.match(/const V49638 = [^\n]*\n[^\n]*/)||[''])[0]===(OLD.match(/const V49638 = [^\n]*\n[^\n]*/)||[''])[0],'R93 문구 (V49638) · lcNg38 그대로'); }
else ok(false,'3196489 를 읽지 못함');
{ const MJ=require('./r96l1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(MJ);   /* v0.49.6.81 (R96L1): m64 → m63 */
  ok(MJ.version==='m63'&&MJ.tool==='v0.49.6.78','使い方 m63 · tool v0.49.6.78',{v:MJ.version,t:MJ.tool});
  ok(t.indexOf(NEWT)>=0&&t.indexOf('「もう一度読む」はありません')>=0&&t.indexOf('後ろに（画像の L/C の字を読み取れていません）')<0&&!HG.test(t),'使い方 4 장 = 새 문구 · 단추 없음 · 옛 문장 0 · 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3196489:manual/manual.json'],{maxBuffer:1<<26}).toString())),'r96j3.manual (m63 → m62) = 3196489 의 manual.json'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49678\.js',/.test(t)&&/\[html,'0\.49\.6\.(7[89]|8[0-9]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49678 · check.js 판 0.49.6.78 (v0.49.6.79 = v49679)'); }

console.log('(a) siLcNg78');
eq(DOC.V49678.SI_IMG0,NEWT,'새 상수 = 지시서 문구 그대로'); ok(!HG.test(NEWT),'한글 0');
eq(DOC.siLcNg78({e:DOC.V49670.IMG0, at:'x'}),{text:NEWT, again:false},'① IMG0 = 새 문구 · 단추 없음');
eq(DOC.siLcNg78({e:'429 Too Many Requests'}),{text:OLDT+'（429 Too Many Requests）', again:true},'② 읽기 실패 (429) = 옛 문구 + 이유 · 단추 있음');
eq(DOC.siLcNg78({e:'L/C 原文'}),{text:OLDT+'（L/C 原文）', again:true},'② L/C 原文 을 못 읽음 = 옛 문구 · 단추 있음');
eq(DOC.siLcNg78({e:DOC.V49670.IMG0+' '}),{text:OLDT+'（'+DOC.V49670.IMG0+' ）', again:true},'② IMG0 와 글자가 다르면 옛 꼴 (같음만 새 문구)');
eq([DOC.siLcNg78(null),DOC.siLcNg78(undefined),DOC.siLcNg78({e:''}),DOC.siLcNg78({})],[null,null,null,null],'③ ng 없음 · 빈 이유 = 빨간 줄 0');
if(ODOC) eq(DOC.siLcNg78({e:'Failed to fetch'}).text,ODOC.lcNg38('SI',ODOC.V49638.AGAIN,'Failed to fetch'),'② 옛 판 lcNg38 과 글자 같음');

console.log('(b) siTabHtml 빨간 줄 (그 줄을 떼어 돌림)');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const lineOf=h=>(fnMap(h)['doc-app:siTabHtml'].match(/  const ng38=S\.siLcNg\[id\][^\n]*/)||[''])[0];
const red=(h, D, ng, at)=>new Function('S','id','res','esc','DOC',lineOf(h)+'\nreturn lcNg38h;')({siLcNg:ng?{'id-tst1':ng}:{}}, 'id-tst1', {at:at||'T1'}, esc, D);
{ const h=red(HTML, DOC, {e:DOC.V49670.IMG0, at:'T1'});
  ok(h.indexOf('id="dtSiLc38"')>=0&&h.indexOf('av-ng')>=0&&h.indexOf(esc(NEWT))>=0,'① IMG0 = 빨간 줄 (dtSiLc38 · av-ng) 새 문구');
  ok(h.indexOf('dtSiLcAgain38')<0&&h.indexOf('<button')<0&&h.indexOf('もう一度読む')<0,'① 단추 · 「もう一度読む」 0'); }
{ const h=red(HTML, DOC, {e:'503 Service Unavailable', at:'T1'});
  ok(h.indexOf(esc(OLDT))>=0&&h.indexOf('id="dtSiLcAgain38"')>=0&&h.indexOf('>もう一度読む</button>')>=0,'② 읽기 실패 = 옛 문구 + 단추');
  if(OLD) eq(h, red(OLD, ODOC, {e:'503 Service Unavailable', at:'T1'}),'② 옛 판과 HTML 바이트 같음'); }
eq([red(HTML, DOC, null), red(HTML, DOC, {e:'', at:'T1'}), red(HTML, DOC, {e:DOC.V49670.IMG0, at:'T0'}, 'T1')],['','',''],'③ ng 없음 · 빈 이유 · 다른 推薦 (at 다름) = 빨간 줄 0');
if(OLD){ const o=red(OLD, ODOC, {e:ODOC.V49670.IMG0, at:'T1'}); ok(o.indexOf('dtSiLcAgain38')>=0&&o.indexOf(esc(ODOC.V49670.IMG0))>=0,'옛 판 = IMG0 에도 단추 · 「少し待って」 (재현)'); }
ok((HTML.match(/dtSiLcAgain38/g)||[]).length===2,'「もう一度読む」 단추 id = 그리는 곳 1 + 누름 1 그대로 (단추가 없으면 누름 처리 안 함 · if(lca))');

console.log('(c) ④ 값 · 줄 빼기 = R96E1 과 같음');
const HEAD='﻿【LC 판독 결과 — 0 복원 후 · 전문 】\nLC 번호: (판독 불가)\n\n'+'='.repeat(60)+'\n';
const IMG0=HEAD+'=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---\n';
const IMGB=HEAD+'=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\n:45A: GOODS: TEST PULP GRADE A\n+ ORIGIN: JAPAN\n--- Page 2 ---\n';
const ALL='+ ORIGIN: JAPAN\n+ SHIPMENT TERMS EXAMPLE NOT IN LC\n+ TEST PULP GRADE A';
const mkRes=()=>({no:'LRS-2699TST1', id:'id-tst1', at:'2026-12-18T06:00:00.000Z', engine:'a1_bench test', firstBank:false, lc:{lcNo:'TESTLC00001', image:true},
  rec:{sinos:{'1':{crcf9_all:ALL, crcf9_po_vo:'PO-TST1'}}, basis:{}}, prevSi:{no:'LRS-2698TST1', sinos:{'1':{crcf9_all:'+ ORIGIN: JAPAN', crcf9_po_vo:'PO-TST0'}}}});
const sig=r=>({skip:r.skip, body0:!!r.body0, drops:r.drops.map(d=>d.sn+' '+d.col+' '+JSON.stringify(d.lines))});
for(const [nm,t] of [['IMG0',IMG0],['IMGB',IMGB]]){ const a=mkRes(), r=DOC.siLines71(a,{lcText:t});
  if(ODOC){ const b=mkRes(), o=ODOC.siLines71(b,{lcText:t}); eq(sig(r),sig(o),nm+': siLines71 결과 옛 판과 같음'); eq(a.rec,b.rec,nm+': 값 옛 판과 같음'); } }
eq(sig(DOC.siLines71(mkRes(),{lcText:IMG0})),{skip:'nolc', body0:true, drops:[]},'IMG0 = 줄 빼기 0 (R96E1 그대로)');
const mkApp=(h,D,raw)=>appFns(h,['siLineApply71'],{DOC:D, siLcCtx:async()=>({lcText:raw}), siAltLoad88:async()=>{}, siMaxLoad:async()=>{}});
{ const ng={e:''}, r=await mkApp(HTML,DOC,IMG0).siLineApply71('id-tst1', mkRes(), ng); eq([r.skip,r.body0,ng.e],['nolc',true,DOC.V49670.IMG0],'siLineApply71 = ng.e IMG0 (→ 새 문구)');
  const n2={e:'429'}; await mkApp(HTML,DOC,IMG0).siLineApply71('id-tst1', mkRes(), n2); eq(n2.e,'429','먼저 읽기 실패 = 그 이유 그대로 (옛 문구 + 단추)');
  if(OLD){ const n3={e:''}, o=await mkApp(OLD,ODOC,IMG0).siLineApply71('id-tst1', mkRes(), n3); eq([sig(o),n3.e],[sig(r),ng.e],'옛 판과 같음'); } }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exit(1); });
