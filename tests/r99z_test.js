/* v0.49.6.103 시험 (지시서 D-00 R99Z · 직원 요청 REQ-59 · 미츠나리 M-225 · M-226 · 결정 #52 · #20 · #47 · N69 · N70 · N103) — 가짜 값만 (TEST2699-01 · TSTU0000001 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.103 · r99z 로 되돌리면 v0.49.6.102 (af3f12a) 과 바이트 같음 · 바뀐 함수 = fdcCross · blCheckIv0 만 · 새 = blk44B99Z · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m80
   (가) FD チェック HS — 「H.S CODE NO. : 4707.20.00」 (REQ-59 꼴) · 「HS CODE : 4707」 · 「H.S. NO. 4707.20」 · 「HS CODE NUMBER: 4707.20.00」 · 「HS CODE - 4707.20」 = 번호를 읽음 · 정말 없음 = ✗ 「HS がない」 · 桁 다름 = ✗ 그대로 · 折れた 「H.S / CODE NO. :」
   (나) 주 B/L チェック 44B — Maersk Draft 공란 + 44B 1 항구 = ✗ · 다항구 + 후보 안 = ✓ · 후보 밖 = ✗ · 44B 없는 L/C = 항목 0 · 다른 선사 공란 = ✗ · 欄 없음 · 스캔 · 44B 못 읽음 = ？ (ok null · 수 0) · 47A 참조 = ？
   (다) 옛 판과 같음 — 옛 판이 읽던 HS 꼴 = 같은 답 · 44B 항목 밖의 B/L チェック 항목 = 그대로
   OLDCODE=1 node r99z_test.js = 옛 판 (af3f12a) 으로 (가) (나) (다) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99z'), ENG=require('./engine');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','af3f12a:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, NEW=require('./r99za').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:NEW;   /* v0.49.6.104 (R99ZA): R99ZA 바뀜 먼저 되돌림 */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

const D=core(HTML), D0=OLD?core(OLD):null, B=ENG.blEngine(NEW);
/* 가짜 Invoice 글 (실제 꼴의 순서 · 값은 가짜) */
const IV=hs=>['COMMERCIAL INVOICE','Invoice No TEST2699-01','COUNTRY OF ORIGIN :','JAPAN',(hs==null?'VESSEL FLAG: XX SHIPPERS TAX':'VESSEL FLAG: XX '+hs+' SHIPPERS TAX'),'ID:0000000000000 PURCHASE ORDER NO. TEST-PO-1'].join('\n');
const hsRow=(DD, ivText, lcHs, bl)=>DD.fdcCross({hsLc:lcHs}, {IV:ivText, BL:bl==null?'':bl}).filter(x=>/^x_hs_/.test(x.id));
const ivRow=(DD, t, lcHs)=>hsRow(DD, t, lcHs).find(x=>x.id==='x_hs_IV');

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.103<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.103'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.103 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99z 로 되돌리면 v0.49.6.102 (af3f12a) 과 바이트 같음');
  ok(!HG.test((HTML.match(/[^\n]*v0\.49\.6\.103[^\n]*/g)||[]).join('')+R.PAIRS.map(p=>p[0]).join('')),'v0.49.6.103 줄 · 새 글 한글 0');
  if(OLD){ const A=fnMap(OLD), Bm=fnMap(HTML), ch=Object.keys(Bm).filter(k=>A[k]!==undefined&&A[k]!==Bm[k]).sort(), nw=Object.keys(Bm).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>Bm[k]===undefined);
    eq(ch,['doc-app:blCheckIv0','doc-core:fdcCross'],'바뀐 함수 = fdcCross (HS 1 곳) · blCheckIv0 (1 줄) 만');
    eq(nw,['doc-core:blk44B99Z'],'새 함수 = blk44B99Z');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(Bm).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===Bm[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-core:blkList','doc-core:blkRun','doc-core:blkRunSi','doc-core:blkV46','doc-core:hsStrict','doc-core:lcPodCands37','doc-core:blMaersk44Only','doc-core:blMailDraft','doc-app:blChkPanel','doc-app:blChkMailBody','doc-app:blChkAi','doc-app:fdcRun','doc-app:blCompareOne'].forEach(k=>ok(A[k]&&A[k]===Bm[k],k+' 글자 그대로'));
    { const a=A['doc-core:fdcCross'].split('\n'), b=Bm['doc-core:fdcCross'].split('\n'), add=b.filter(l=>a.indexOf(l)<0);
      ok(add.length===1&&/up\(T\[k\]\)\.match\(V99Z\.HS_RE\)/.test(add[0])&&add[0].replace(/\.match\(V99Z\.HS_RE\);.*?const h=/,'').length>0,'fdcCross = HS 정규식 1 줄만 (상수 V99Z.HS_RE)', add);
      ok(a.length===b.length,'fdcCross 줄 수 그대로'); }
    { const a=A['doc-app:blCheckIv0'].split('\n'), b=Bm['doc-app:blCheckIv0'].split('\n'), add=b.filter(l=>a.indexOf(l)<0);
      ok(a.every(l=>b.indexOf(l)>=0)&&add.length===1&&/DOC\.blk44B99Z\(o\.res, lcText, L44\.length\?B\.deliveryOf\(L44\)/.test(add[0])&&/B\.fdMatch/.test(add[0]),'blCheckIv0 = 옛 줄 전부 그대로 + 44B 1 줄 (엔진 deliveryOf · fdMatch)', add); }
    ok(!/spPut|graphFetch|graphMail|dvWrite|siWrite|chainUpdate|fetch\(|localStorage/.test(Bm['doc-core:blk44B99Z']),'blk44B99Z = 쓰기 0'); }
  const MJ=require('./r99za').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.104 (R99ZA): m81 → m80 */
  ok(MJ.version==='m80'&&MJ.tool==='v0.49.6.103','使い方 m80 (tool v0.49.6.103)', {v:MJ.version, t:MJ.tool});
  { const s6=(MJ.sections||[]).find(x=>/^6\./.test(x.title||'')||x.id==='6')||{}, s8=(MJ.sections||[]).find(x=>/^8\./.test(x.title||'')||x.id==='8')||{}; const all=J(MJ);
    ok(/Place of Delivery \(L\/C 44B\)/.test(all)&&/44B 最終仕向地がない（Place of Delivery 空欄）/.test(all),'使い方 6 장 = 44B 1 줄');
    ok(/H\.S CODE NO\. :/.test(all)&&/HS がない/.test(all),'使い方 8 장 = HS 읽기 1 줄'); }
  ok(!HG.test(J(MJ)),'使い方 한글 0');
  ok(R.manual(MJ).version==='m79','r99z.manual = m79 로 되돌림');
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99z\.js',/.test(t)&&(V=>V.ge(V.runAll(t),'0.49.6.103'))(require('./ver')),'run_all = r99z · check.js 판 0.49.6.103'); }
  ok(typeof D.V99Z==='object'&&!HG.test(J(Object.assign({},D.V99Z,{HS_RE:String(D.V99Z.HS_RE)}))),'V99Z 글 · 한글 0');
  ok(String(D.V99Z.HS_RE).indexOf('CODE\\s*NO')>=0&&String(D.V99Z.HS_RE).indexOf('CODE\\s*NO')<String(D.V99Z.HS_RE).indexOf('|CODE|'),'HS_RE = 긴 머리 (CODE NO.) 를 CODE 보다 앞');
}

/* (가) FD チェック HS */
function suiteA(DD){ console.log('(가) FD チェック HS 번호 읽기');
  const r1=ivRow(DD, IV('H.S CODE NO. : 4707.20.00'), '4707.20.00');
  ok(!!r1&&r1.ok===true&&r1.got==='4707.20.00'&&r1.why!=='HS がない','REQ-59 꼴 「H.S CODE NO. : 4707.20.00」 + L/C 4707.20.00 = ✓', r1);
  const r2=ivRow(DD, IV('H.S CODE NO. : 4707.20.00'), '4707.20'); ok(!!r2&&r2.why!=='HS がない'&&r2.got==='4707.20.00','「H.S CODE NO.」 + L/C 4707.20 = 번호를 읽음 (桁 규칙대로 · 「HS がない」 아님)', r2);
  [['HS CODE : 4707','4707'],['H.S. NO. 4707.20','4707.20'],['HS CODE NUMBER: 4707.20.00','4707.20.00'],['HS CODE - 4707.20','4707.20'],['HS NO.4707.20.00','4707.20.00'],['H.S CODE NO.: 4707 20 00','4707 20 00']].forEach(([t,lc])=>{ const r=ivRow(DD, IV(t), lc); ok(!!r&&r.ok===true&&r.got.replace(/\s/g,'')===lc.replace(/\s/g,''),'「'+t+'」 = 읽음 ✓', r); });
  const n=ivRow(DD, IV(null), '4707.20.00'); ok(!!n&&n.ok===false&&n.why==='HS がない'&&n.got==='—','HS 가 정말 없음 = ✗ 「HS がない」 그대로', n);
  const n2=ivRow(DD, IV('CODE NO. : 4707.20.00'), '4707.20.00'); ok(!!n2&&n2.ok===false&&n2.why==='HS がない','「HS」 머리 없이 「CODE NO.」 만 = ✗ 그대로 (머리 없는 번호를 줍지 않음)', n2);
  const d=ivRow(DD, IV('H.S CODE NO. : 4707.20'), '4707.20.00'); ok(!!d&&d.ok===false&&d.why!=='HS がない'&&/桁/.test(d.why||''),'桁 모자람 (L/C 4707.20.00 · 書類 4707.20) = ✗ 그대로 (N103)', d);
  const d2=ivRow(DD, IV('H.S CODE NO. : 4707.10.00'), '4707.20.00'); ok(!!d2&&d2.ok===false,'번호 다름 = ✗', d2);
  const bl=hsRow(DD, IV(null), '4707.20.00', 'B/L TEST\nHS CODE NO.: 4707.20.00').find(x=>x.id==='x_hs_BL'); ok(!!bl&&bl.ok===true,'B/L 글 「HS CODE NO.:」 도 같은 줄 = ✓', bl); }

/* (나) 주 B/L チェック 44B */
const LC=(v44b, extra)=>{ const head=[':40A: FORM OF DOCUMENTARY CREDIT = IRREVOCABLE',':20: DOCUMENTARY CREDIT NUMBER = TESTLC0001',':44F: PORT OF DISCHARGE/AIRPORT OF DESTINATION = CAT LAI PORT, VIETNAM'].concat(v44b==null?[]:[':44B: PLACE OF FINAL DESTINATION/FOR TRANSPORTATION TO .../PLACE OF DELIVERY = '+v44b]).concat([':44C: LATEST DATE OF SHIPMENT = JAN 15, 2027']);
  const body=[' FORM OF DOCUMENTARY CREDIT    :40A  IRREVOCABLE',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' PORT OF DISCHARGE/AIRPORT OF DESTINATION:44F','        CAT LAI PORT, VIETNAM'].concat(v44b==null?[]:[' PLACE OF FINAL DESTINATION/FOR TRANSPORTATION TO .../PLACE OF DELIVERY:44B','        '+v44b]).concat(extra||[]).concat([' LATEST DATE OF SHIPMENT       :44C  JAN 15, 2027']);
  return head.concat(['','='.repeat(40)],body).join('\n'); };
const RES=()=>({items:[{id:'vessel', cls:'C2', label:'本船', want:'TEST VESSEL', ok:true}], n:1, ok:1, ng:0, minor:0, scan:false});
const run44=(DD, lc, dp, scan)=>{ const r=RES(); if(scan) r.scan=true; if(typeof DD.blk44B99Z!=='function') return {r, it:undefined}; DD.blk44B99Z(r, lc, dp, B.fdMatch); return {r, it:r.items.find(x=>x.id==='pod44b')}; };
/* 가짜 B/L 글자층 (줄) → 엔진 deliveryOf (실제 길) */
const L=(rows)=>rows.map(([t,x,y])=>({p:1, x, y, t, rawT:t}));
const BLL=pod=>L([['BILL OF LADING',250,20],['Shipper',30,40],['TEST SHIPPER EXAMPLE',30,50],['Port of Loading',30,200],['Port of Discharge',200,200],['Place of Delivery',370,200],['NAGOYA, JAPAN',30,212],['CAT LAI PORT, VIETNAM',200,212]].concat(pod?[[pod,370,212]]:[]).concat([['Container No.',30,260],['TSTU0000001',30,272]]));
function suiteB(DD){ console.log('(나) 주 B/L チェック 44B');
  const dpE=B.deliveryOf(BLL('')), dpV=B.deliveryOf(BLL('CAT LAI PORT, VIETNAM')), dpX=B.deliveryOf(BLL('HAIPHONG PORT, VIETNAM'));
  ok(dpE.label===true&&!String(dpE.text||'').trim()&&/CAT LAI/.test(dpV.text||''),'엔진 deliveryOf = 가짜 B/L 의 欄 읽기 (빈칸 · 값)', {dpE, dpV});
  { const {r, it}=run44(DD, LC('CAT LAI PORT, VIETNAM'), dpE); ok(!!it&&it.ok===false&&it.why==='44B 最終仕向地がない（Place of Delivery 空欄）'&&it.cls==='C4'&&it.want==='CAT LAI PORT, VIETNAM'&&r.ng===1,'44B 1 항구 + Place of Delivery 공란 = ✗ (Maersk Draft 꼴 · ng 1)', {it, ng:r.ng});
    ok(!!it&&DD.V39.CLS[it.cls]==='位置'&&it.label==='Place of Delivery (L/C 44B)','표의 칸 = 「位置」 · 項目 「Place of Delivery (L/C 44B)」', it); }
  { const {it}=run44(DD, LC('CAI MEP/ VUNG TAU / CAT LAI/SP-ITC/ HO CHI MINH PORT IN VIETNAM'), dpV); ok(!!it&&it.ok===true&&/CAT LAI/.test(it.note||''),'다항구 (「/」) + 후보 안 = ✓', it); }
  { const {it}=run44(DD, LC('LAT KRABANG OR TEST PORT, THAILAND'), B.deliveryOf(BLL('LATKRABANG,THAILAND'))); ok(!!it&&it.ok===true,'「A OR B」 + 붙여 쓴 「LATKRABANG」 = ✓ (엔진 fdMatch)', it); }
  { const {r, it}=run44(DD, LC('CAT LAI PORT OR SP-ITC PORT, VIETNAM'), dpX); ok(!!it&&it.ok===false&&/44B 最終仕向地と違う/.test(it.why)&&/HAIPHONG/.test(it.near)&&r.ng===1,'후보 밖 = ✗ 「44B 最終仕向地と違う」', it); }
  { const {r, it}=run44(DD, LC(null), dpE); ok(it===undefined&&r.items.length===1&&r.ng===0,'44B 없는 L/C = 항목 0 (지금처럼)', r.items.map(x=>x.id)); }
  { const {r, it}=run44(DD, LC('CAT LAI PORT, VIETNAM'), {label:false, text:''}); ok(!!it&&it.ok===null&&it.lcChk===true&&/欄が見つからない/.test(it.why)&&r.ng===0&&r.n===1,'B/L 에 欄 없음 = ？ (ok null · 수 0 · ✓ 아님)', it); }
  { const {r, it}=run44(DD, LC('CAT LAI PORT, VIETNAM'), {label:false, text:''}, true); ok(!!it&&it.ok===null&&it.lcChk===true&&/スキャン/.test(it.why)&&r.ng===0,'스캔 B/L = ？ 「目で確認」', it); }
  { const {it}=run44(DD, 'Place of Final Destination/For    :44B:  TEST PORT OR TEST2 PORT, VIET NAM', dpV); ok(!!it&&it.ok===null&&it.lcChk===true&&/44B を読めない/.test(it.why),'L/C 원문에 :44B: 가 있는데 못 읽음 (SWIFT Viewer 꼴) = ？ (✓ 0)', it); }
  { const {it}=run44(DD, LC('PLS SEE FIELD 47A'), dpV); ok(!!it&&it.ok===null&&it.lcChk===true,'44B → 47A 참조 · 지명 못 읽음 = ？', it); }
  if(typeof DD.blk44B99Z!=='function') ok(false,'blk44B99Z 없음 (옛 판)'); else { const r=RES(); DD.blk44B99Z(r, LC('CAT LAI PORT, VIETNAM'), dpE, B.fdMatch); DD.blk44B99Z(r, LC('CAT LAI PORT, VIETNAM'), dpE, B.fdMatch); ok(r.items.filter(x=>x.id==='pod44b').length===1,'두 번 불러도 1 줄'); }
  { const {r}=run44(DD, LC('CAT LAI PORT, VIETNAM'), dpE); ok(DD.blMaersk44Only({verdict:'相違', carrier:'MAERSK', A:[], B:[{item:DD.V36.FD44B_ITEM, result:'DIFF'}]})===true&&r.ng>0,'Maersk = ng > 0 → 화면은 「相違（Maersk — 下書きは作りません）」 (blChkPanel 그대로) · 旧照合 blMaersk44Only 그대로'); }
  { const {r, it}=run44(DD, LC('CAT LAI PORT, VIETNAM'), {label:true, text:'  '}); ok(!!it&&it.ok===false&&it.near==='(空欄)','다른 선사 공란 = ✗ (訂正依頼 흐름 · C4 = 下書き 본문에 들어감)', it); } }

/* (다) 옛 판과 같음 */
function suiteC(DD){ console.log('(다) 옛 판과 같음');
  if(!D0){ ok(false,'옛 판 없음'); return; }
  const T=['HS CODE: 4707.20.00','HS CODE 4707 10 00','H.S. 4707.20','HS: 470720','HS 4707.1000','HS NO. 4707','HSCODE 4707','NO HS HERE 4707.20.00',null];
  const LCS=['4707.20.00','4707.20','4707.1000','4707.10.00 OR 4707.20.00'];
  let n=0; const diff=[]; T.forEach(t=>LCS.forEach(lc=>{ n++; const a=hsRow(D0, IV(t), lc, 'B/L '+(t||'')), b=hsRow(DD, IV(t), lc, 'B/L '+(t||'')); if(J(a)!==J(b)) diff.push({t, lc, a, b}); }));
  eq(diff,[],'옛 판이 읽던 HS 꼴 '+n+' = 같은 답');
  const C={hsLc:'', vessel:'TEST VESSEL', pol:'NAGOYA, JAPAN', pod:'CAT LAI PORT, VIETNAM', bales:10, gw:20000, lcNo:'TESTLC0001'}, TT={IV:'TEST VESSEL NAGOYA CAT LAI TESTLC0001', PL:'10 BALES 20,000 KGS', BL:'TEST VESSEL NAGOYA CAT LAI 10 20000'};
  eq(DD.fdcCross(C,TT), D0.fdcCross(C,TT), 'HS 없는 L/C = fdcCross 결과 그대로'); }

const run=DD=>{ suiteA(DD); suiteB(DD); suiteC(DD); };
run(D);
console.log((OLDCODE?'[OLDCODE af3f12a] ':'')+'r99z: '+pass+' PASS · '+fail+' FAIL');
if(!OLDCODE&&fail) process.exit(1);
