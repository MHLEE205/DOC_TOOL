/* v0.49.6.70 시험 (지시서 D-00 R96E1 · 미츠나리 M-57 = R96E 결정 필요 1 (가)+(다) · 결정 #52 · #20 · R93) — 가짜 값만 (LRS-2699TST1 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.70 · 푸터 ✦ · r96e1 로 되돌리면 v0.49.6.69 (af673e7) 와 바이트 같음 · 바뀐 함수 = siLines71 · siLcCtx · siLineApply71 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m58 · 한글 0
   (a) 前回 (같은 은행) 길 · 画像 L/C 판독 불가 (판독 머리 · 書類の名前 · 頁の印 뿐) = 줄 대조 안 함 (nolc · body0) · 값 그대로 · 빨간 1 줄 (R93 꼴 + 이유) · 옛 판 = 정상 줄을 뺐음
   (b) 画像 L/C 본문 있음 = siLcCtx 가 lcImageText 본문 (lcImg) 을 넘김 → 대조 (본문에 없는 줄만 빠짐) · lcImageText 못 읽음 / 본문 0 = lcImg '' → (a)
   (c) 文字 L/C = 옛 판과 같음 (siLines71 결과 · siLcCtx 결과 · lcImageText 부름 0)
   (d) 直前 S/I 길 (R96E) = 옛 판과 같음 (nolc · 빠짐 0 · 본문 있으면 같은 빠짐)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96n1b').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.71 (R96N1): R96N1 바뀜 되돌림 (새 시험 = v49671.js) */
const R=require('./r96e1');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','af673e7:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const ODOC=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const clone=x=>JSON.parse(JSON.stringify(x));

/* 가짜 자료 — 가짜 계약 LRS-2699TST1 · 前回 LRS-2698TST1 (같은 은행) · 직전 S/I (他行) LRS-2697TST1 */
const HEAD='﻿【LC 판독 결과 — 0 복원 후 · HEX→# 정규화 0곳 · 전문 】\nLC 번호: (판독 불가) / 발행은행 키: (판독 불가) (none)\n\n'+'='.repeat(60)+'\n';
const IMG0=HEAD+'=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---\n\n--- Page 3 ---\n';   /* 画像 L/C 판독 불가 (본문 0) */
const IMGB=HEAD+'=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\n:45A: GOODS: TEST PULP GRADE A\n+ ORIGIN: JAPAN\n:46A: SIGNED COMMERCIAL INVOICE IN 3 COPIES\n--- Page 2 ---\n';   /* 画像 L/C 판독됨 (본문 MT 꼴) */
const TXT='FORM OF DOCUMENTARY CREDIT :40A  IRREVOCABLE\nDESCRIPTION OF GOODS :45A  TEST PULP GRADE A\n+ ORIGIN: JAPAN\nDOCUMENTS REQUIRED :46A  SIGNED COMMERCIAL INVOICE IN 3 COPIES\n';
const ALL='+ ORIGIN: JAPAN\n+ SHIPMENT TERMS EXAMPLE NOT IN LC\n+ TEST PULP GRADE A';
const mkRes=(o)=>Object.assign({no:'LRS-2699TST1', id:'id-tst1', at:'2026-12-18T06:00:00.000Z', engine:'a1_bench test', firstBank:false, lc:{lcNo:'TESTLC00001', image:true},
  rec:{sinos:{'1':{crcf9_all:ALL, crcf9_po_vo:'PO-TST1'}}, basis:{}},
  prevSi:{no:'LRS-2698TST1', sinos:{'1':{crcf9_all:'+ ORIGIN: JAPAN', crcf9_po_vo:'PO-TST0'}}}}, o||{});
const mkAlt=()=>mkRes({firstBank:true, prevSi:null, prevSiAlt:{no:'LRS-2697TST1', alt:true, sinos:{'1':{crcf9_all:'+ ORIGIN: JAPAN', crcf9_po_vo:'PO-TST9'}}}});
const sig=r=>({skip:r.skip, body0:!!r.body0, drops:r.drops.map(d=>d.sn+' '+d.col+' '+JSON.stringify(d.lines))});

/* 앱 함수 (siLcCtx · siLineApply71) — 가짜 환경 */
const mkEnv=(D, o)=>{ const st={img:0, txt:0}, S={lcErr:null, lcText:{}, ct:{'id-tst1':{cr49f_sale_contract_no:'LRS-2699TST1'}}};
  return {st, env:{DOC:D, S, isLcCt:()=>true, loadAclEngine:async()=>null, lcFilesReady80:async()=>{}, lcOfCt:()=>({files:[{name:'LRS-2699TST1.json'}]}),
    readLcJson:async()=>({file:{name:'LRS-2699TST1.json'}, lc:{lc_no:'TESTLC00001', source:{lc_text:'_READ/_text/LRS-2699TST1.txt'}}}),
    lcTextOf:async()=>{ st.txt++; if(o.txtFail) return ''; return o.lcText; }, lcTextNg38:()=>!!o.txtFail,
    lcImageText:async no=>{ st.img++; st.imgNo=no; if(o.imgFail) throw new Error('429 Too Many Requests'); const t=o.imgRaw||''; const i=t.indexOf('='.repeat(60)); return i>=0?D.lcMtText(t.slice(i+60).trim()):''; },
    siAltLoad88:async()=>{}, siMaxLoad:async()=>{} }}; };
const app=(h, D, o)=>{ const E=mkEnv(D, o); return Object.assign(appFns(h, ['siLcCtx','siLineApply71'], E.env), {st:E.st}); };

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.70<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.70'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.70 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96e1 로 되돌리면 v0.49.6.69 (af673e7) 와 바이트 같음');
const hashes=h=>{ const M=fnMap(h), o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(OLD), B=hashes(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:siLcCtx','doc-app:siLineApply71','doc-core:siLines71'],'바뀐 함수 = siLines71 · siLcCtx · siLineApply71 만');
  eq(gone,[],'없어진 함수 0'); eq(added,[],'새 함수 0 (V49670 = 문구 상수)');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); });
  ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 (허용 줄 없음)',keys.filter(k=>A[k]!==B[k])); }
{ const add=R.PAIRS.map(p=>p[0]).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''); ok(!HG.test(add),'바뀐 줄 (주석 밖) 한글 0'); }
{ const M=require('./r96n1b').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(M);   /* v0.49.6.71 (R96N1): m59 → m58 */
  ok(M.version==='m58'&&M.tool==='v0.49.6.70','使い方 m58 · tool v0.49.6.70',{v:M.version,t:M.tool});
  ok(t.indexOf('画像の L/C の字を読み取れていません')>=0&&t.indexOf('文の欄の行を外していません')>=0,'使い方 = 새 이유 문구 (S/I 장)'); ok(!HG.test(t),'使い方 한글 0');
  ok(JSON.stringify(R.manual(M))===cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','af673e7:manual/manual.json'],{maxBuffer:1<<26}).toString().replace(/\s+$/,'')||R.manual(M).version==='m57','r96e1 manual 되돌림 = m57'); }

console.log('(a) 前回 길 · 画像 L/C 판독 불가');
eq(DOC.V49670.IMG0,'画像の L/C の字を読み取れていません','이유 문구');
ok(/^L\/C を読めなかったので /.test(DOC.lcNg38('SI', DOC.V49638.AGAIN, DOC.V49670.IMG0))&&DOC.lcNg38('SI', DOC.V49638.AGAIN, DOC.V49670.IMG0).indexOf('（画像の L/C の字を読み取れていません）')>0,'빨간 줄 = R93 꼴 (L/C を読めなかったので …) + 이유');
{ const res=mkRes(), r=DOC.siLines71(res,{lcText:IMG0}); eq(sig(r),{skip:'nolc', body0:true, drops:[]},'新: 대조 안 함 · body0 · 빠짐 0'); eq(res.rec.sinos['1'].crcf9_all,ALL,'값 그대로');
  ok(!res.lineDrop71&&!res.rec.basis['1'],'근거 · lineDrop71 그대로');
  if(ODOC){ const o=ODOC.siLines71(mkRes(),{lcText:IMG0}); ok(o.skip===''&&o.drops.length===1&&o.drops[0].lines.indexOf('+ ORIGIN: JAPAN')<0&&o.drops[0].lines.length===2,'옛 판 = 판독 머리를 L/C 로 봐 줄을 뺐음 (재현)',sig(o)); } }
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMG0}), res=mkRes(), ng={e:''}; const r=await a.siLineApply71('id-tst1', res, ng);
  eq([r.skip, r.body0, ng.e],['nolc',true,DOC.V49670.IMG0],'siLineApply71: 대조 안 함 + ng.e = 이유 (빨간 1 줄)'); eq(res.rec.sinos['1'].crcf9_all,ALL,'앱: 값 그대로');
  eq([a.st.img,a.st.imgNo],[1,'LRS-2699TST1'],'画像 L/C = lcImageText 1 번 (계약번호)'); }
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMG0}), ng={e:'429 Too Many Requests'}; await a.siLineApply71('id-tst1', mkRes(), ng); eq(ng.e,'429 Too Many Requests','읽기 실패 이유가 먼저 = 덮어쓰지 않음'); }
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMG0}), r=await a.siLineApply71('id-tst1', mkRes(), null); eq(r.skip,'nolc','ng 없음 = 오류 0 (대조 안 함)'); }
{ const res=mkRes({learnCtx:{raw:'=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---'}}), a=app(HTML, DOC, {lcText:TXT}), ng={e:''}; const r=await a.siLineApply71('id-tst1', res, ng);
  eq([r.skip,r.body0,ng.e,a.st.img,a.st.txt],['nolc',true,DOC.V49670.IMG0,0,0],'새 推薦 (learnCtx.raw = lcImageText 의 빈 본문) = 대조 안 함 + 빨간 줄 · 다시 읽기 0');
  if(ODOC){ const o=ODOC.siLines71(mkRes(),{lcText:res.learnCtx.raw}); ok(o.drops.length===1,'옛 판 = 書類の名前 를 L/C 로 봐 줄을 뺐음',sig(o)); } }

console.log('(b) 画像 L/C 본문 있음');
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMGB}), x=await a.siLcCtx('id-tst1', {e:''}, 'LRS-2699TST1');
  ok(x&&x.lcText===IMG0&&/TEST PULP GRADE A/.test(x.lcImg)&&/ORIGIN: JAPAN/.test(x.lcImg),'siLcCtx imgNo = lcImg (본문 · 通知書の形) · lcText 그대로'); }
{ const a=app(HTML, DOC, {lcText:IMGB, imgRaw:IMGB}), res=mkRes(), ng={e:''}; const r=await a.siLineApply71('id-tst1', res, ng);
  eq(sig(r),{skip:'', body0:false, drops:['1 crcf9_all ["+ SHIPMENT TERMS EXAMPLE NOT IN LC"]']},'본문 있음 = 대조 · L/C 에도 前回 에도 없는 줄만 빠짐'); eq(ng.e,'','빨간 줄 0');
  eq(res.rec.sinos['1'].crcf9_all,'+ ORIGIN: JAPAN\n+ TEST PULP GRADE A','L/C 본문의 줄 (TEST PULP GRADE A) 남음'); }
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMGB}), res=mkRes(), ng={e:''}; const r=await a.siLineApply71('id-tst1', res, ng);
  eq(r.skip,'','lcText 머리뿐 · lcImageText 본문 있음 = lcImg 로 대조'); eq(r.drops.length,1,'빠짐 = 근거 없는 줄 1'); }
{ const a=app(HTML, DOC, {lcText:IMG0, imgFail:true}), ng={e:''}; const x=await a.siLcCtx('id-tst1', ng, 'LRS-2699TST1'); eq([x.lcImg, ng.e],['',''],'lcImageText 못 읽음 = lcImg 빔 (lcText 로)');
  const r=await app(HTML, DOC, {lcText:IMG0, imgFail:true}).siLineApply71('id-tst1', mkRes(), ng); eq([r.skip,r.body0,ng.e],['nolc',true,DOC.V49670.IMG0],'→ 본문 0 = (a)'); }
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMG0}), x=await a.siLcCtx('id-tst1', {e:''}, 'LRS-2699TST1'); eq(x.lcImg,'','lcImageText 본문 0 = lcImg 빔'); }

console.log('(c) 文字 L/C = 옛 판과 같음');
{ const n=DOC.siLines71(mkRes({lc:{lcNo:'TESTLC00001', image:false}}),{lcText:TXT}); eq(sig(n),{skip:'', body0:false, drops:['1 crcf9_all ["+ SHIPMENT TERMS EXAMPLE NOT IN LC"]']},'文字 L/C = 대조 · 근거 없는 줄만');
  if(ODOC){ const o=ODOC.siLines71(mkRes({lc:{lcNo:'TESTLC00001', image:false}}),{lcText:TXT}); eq(sig(n),sig(o),'文字 L/C · 前回 길 = 옛 판과 같음');
    for(const t of ['', '   ', TXT+'\n'+'='.repeat(60)+'\nMORE TEXT', 'SOME LC TEXT WITHOUT HEADER\n+ ORIGIN: JAPAN\nTEST PULP GRADE A']){ const a=DOC.siLines71(mkRes(),{lcText:t}), b=ODOC.siLines71(mkRes(),{lcText:t}); eq(sig(a),Object.assign(sig(b),{body0:false}),'文字 L/C 꼴 옛 판과 같음 ('+JSON.stringify(t.slice(0,20))+')'); }
    eq(sig(DOC.siLines71(mkRes({kind:'tt'}),{lcText:''})),sig(ODOC.siLines71(mkRes({kind:'tt'}),{lcText:''})),'T/T = 옛 판과 같음'); } }
{ const a=app(HTML, DOC, {lcText:TXT}), x=await a.siLcCtx('id-tst1', {e:''}), r=await a.siLineApply71('id-tst1', mkRes({lc:{lcNo:'TESTLC00001', image:false}}), {e:''});
  ok(!('lcImg' in x)&&x.lcText===TXT&&a.st.img===0,'文字 L/C · imgNo 없음 = 옛 반환 꼴 · lcImageText 0'); eq(r.drops.length,1,'앱 文字 L/C 대조 그대로');
  if(OLD){ const o=appFns(OLD, ['siLcCtx'], mkEnv(ODOC, {lcText:TXT}).env); eq(await o.siLcCtx('id-tst1', {e:''}), x,'siLcCtx (다른 부르는 곳 = siWrite0 · siEditField · siBl96Run) 반환 = 옛 판과 같음'); } }

console.log('(d) 直前 S/I 길 (R96E) 바뀜 0');
{ const n=DOC.siLines71(mkAlt(),{lcText:IMG0}); eq([n.skip,n.drops.length],['nolc',0],'直前 길 · 판독 불가 = nolc · 빠짐 0');
  if(ODOC){ const o=ODOC.siLines71(mkAlt(),{lcText:IMG0}); eq([n.skip,n.drops.length],[o.skip,o.drops.length],'直前 길 판독 불가 = 옛 판과 같음 (body0 표시만 더함)');
    const a=DOC.siLines71(mkAlt(),{lcText:TXT}), b=ODOC.siLines71(mkAlt(),{lcText:TXT}); eq(sig(a),sig(b),'直前 길 文字 L/C = 옛 판과 같음 (빠짐 · alt)'); eq(a.alt,'LRS-2697TST1','alt 번호 그대로');
    const c=DOC.siLines71(mkAlt(),{lcText:IMGB}), d=ODOC.siLines71(mkAlt(),{lcText:IMGB}); eq(sig(c),sig(d),'直前 길 画像 본문 있음 = 옛 판과 같음'); } }
{ const a=app(HTML, DOC, {lcText:IMG0, imgRaw:IMG0}), ng={e:''}; const r=await a.siLineApply71('id-tst1', mkAlt(), ng); eq([r.skip,ng.e],['nolc',DOC.V49670.IMG0],'直前 길 앱 = 대조 안 함 (같음) + 빨간 줄 (같은 원인 · 알림만)'); }

console.log('\n'+(fail?'❌ FAIL '+fail+' / '+(pass+fail):'✅ PASS '+pass+' / '+pass));
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack); process.exitCode=1; });
