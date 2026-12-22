/* v0.49.6.26 시험 (지시서 D-00 R82 · D-50 (가) · 결정 #62 · REQ-23 · #20 · #52 · N121 이 칸만 좁힘) — 가짜 값만 (TEST · example.test) · 네트워크 없음
   (0) 판 0.49.6.26 · 푸터 ✦ · r82 로 되돌리면 v0.49.6.25 (0d035b7) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 使い方 m20 (6 장 1 줄)
   (a) B/L チェック Consignee · Notify 欄: 부분이 다 있고 칸 안 순서만 다름 (실제 꼴 = 주소 · TAX ID · TEL · FAX) = △ 「L/C と順番が違う（中身は全部ある）— 確認」 · 되돌린 판 = ✗ 재현
   (b) 부분 1 개 빠짐 · 라벨 빠짐 · 번호 다름 · THE 다름 · 끊김 · 칸 사이 이동 · 번호 자리 (원본) = ✗ 그대로
   (c) AI 인용 (스캔 · 별지) 도 같은 규칙 — 2 번 모두 순서만 = △ · 한 번이라도 빠짐 = ✗ (이유 = 옛 문구)
   (d) S/I 체크 = 같은 함수 partsState82 · 같은 분류 (S/I = ✓ + 注 그대로 · 빠짐 = ✗)
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r84').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.27 (R84): R84 바뀜을 되돌려 v0.49.6.26 으로 봄 (새 줄 = v49627.js) */
const R82=require('./r82');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('0d035b7','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.26<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.26'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.26 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R82.html(HTML)===OLD,'r82 로 되돌리면 v0.49.6.25 (0d035b7) 와 바이트 같음');
ok(!HG.test((HTML.match(/const V82 = \{[^\n]*/)||[''])[0]+(HTML.match(/v0\.49\.6\.26[^\n]*/g)||[]).join('')),'V82 문구 · v0.49.6.26 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:blkAiCheck','doc-core:blkAiMinor','doc-core:blkBoxCheck','doc-core:blkQuoteOk','doc-core:blkRun','doc-core:blkRunSi','doc-core:blkV46'],'바뀐 함수 = B/L チェック 칸 · AI 인용 · S/I 체크의 순서 규칙 (doc-core 7 · 앱 0)');
  eq(added,['doc-core:boxOrderOnly82','doc-core:orderOk82','doc-core:partsState82'],'새 함수'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainApply|mailDraft\w*|graphMail|lcReadNow\w*|autoSave\w*|saveDo|saveAfter\w*|blSave|blRecord|blChkSave|blChkRun|oblRun|fdRun|fdInsAi|blChkAtt|lgSave\w*|loadFolder|loadFoldersBatch|refreshFolder75|aclFetchCompass|aclCompareOne|blCompareOne|fdcRun|loadLcFiles|lcFilesReady80)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (blChkRun · blChkAi 밖 · blChkSave · oblRun · chainUpdate · spPut · guard*)');
  eq(['doc-app:blChkAi','doc-app:blChkAtt','doc-app:blChkMailBody','doc-app:blChkTbl','doc-app:oblRun'].filter(k=>A[k]!==B[k]),[],'앱 B/L チェック 함수 (AI · 별지 · 訂正依頼 下書き · 표 · OBL) 바뀜 0'); }
else ok(false,'0d035b7 을 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=20&&/^v0\.49\.6\.(2[6-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m20 이상 · tool v0.49.6.26 이상',[MJ.version,MJ.tool]);
  const s=MJ.sections.find(s=>/^6\b/.test(String(s.id))||/^6\./.test(String(s.title||''))); ok(!!s&&/L\/C と順番が違う（中身は全部ある）— 確認/.test(s.md)&&/✗ のまま/.test(s.md),'使い方 6 장 = 順だけ △ 1 줄',s&&s.id); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

/* 가짜 Notify (실제 꼴 = L/C 「… 주소, TEL, FAX, TAX ID」 · Draft 「주소 / TAX ID / TEL / FAX」) */
const NAME='PT TESTCO EXAMPLE', ADDR='TEST TOWER 9TH FLOOR, JL. TEST RAYA KAV. 99, JAKARTA SELATAN, INDONESIA 99999';
const WANT=NAME+', '+ADDR+', TEL: 99-9999-9999 FAX: 99-9999-9998, TAX ID NUMBER 99.999.999.9-999.999';
const BX={
  same :[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TEL: 99-9999-9999','FAX: 99-9999-9998','TAX ID NUMBER 99.999.999.9-999.999'],
  order:[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TAX ID NUMBER 99.999.999.9-999.999','TEL: 99-9999-9999','FAX: 99-9999-9998'],
  miss :[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TAX ID NUMBER 99.999.999.9-999.999','TEL: 99-9999-9999'],
  label:[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TAX ID NUMBER 99.999.999.9-999.999','99-9999-9999','FAX: 99-9999-9998'],
  num  :[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TAX ID NUMBER 99.999.999.9-999.999','TEL: 99-9999-9990','FAX: 99-9999-9998'],
  cut  :[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELA'],
};
const DOCT=(con,ntf)=>'BILL OF LADING  B/L NO. TEST0082\nSHIPPER\nTEST SHIPPER CO\nCONSIGNEE\n'+con.join('\n')+'\nNOTIFY PARTY\n'+ntf.join('\n')+'\nPORT OF LOADING\nTEST PORT';
const run=(D,ntf,con,it)=>D.blkRun([Object.assign({id:'notify', cls:'C1', label:'Notify', pos:'ntf', want:WANT, draft:true},it||{})], D.blkDocText(DOCT(con||['TO ORDER'],ntf))).items[0];
const st=r=>r.ok===true?'✓':r.ok===false?(r.minor?'△':'✗'):'-';

console.log('(a) 순서만 = △');
ok(/^L\/C と順番が違う（中身は全部ある）— 確認$/.test(DOC.V82.ORDER)&&DOC.V82.ORDER.indexOf(DOC.V82.HEAD)===0&&!HG.test(JSON.stringify(DOC.V82)),'V82 문구 (일본어 · 한글 0)');
{ const r=run(DOC,BX.order); eq([st(r),r.why,!!r.order],['△',DOC.V82.ORDER,true],'실제 꼴 (TAX ID · TEL · FAX) = △ 「L/C と順番が違う（中身は全部ある）— 確認」');
  const s=run(DOC,BX.same); eq(st(s),'✓','L/C 순서 그대로 = ✓');
  if(ODOC){ const o=run(ODOC,BX.order); eq([st(o),o.why],['✗','順番が L/C と違う（欄の中の部分の順）'],'되돌린 v0.49.6.25 = ✗ 재현'); }
  const rs=DOC.blkRun([{id:'notify', cls:'C1', label:'Notify', pos:'ntf', want:WANT}], DOC.blkDocText(DOCT(['TO ORDER'],BX.order)));
  ok(rs.ng===0&&rs.minor===1,'집계 = ✗ 0 · △ 1 (相違 수에서 빠짐)',rs); }
{ const con=['TO ORDER OF TEST BANK LTD','TEST CITY BRANCH']; const it={id:'consignee', label:'Consignee', pos:'con', want:'TO ORDER OF TEST BANK LTD, TEST CITY BRANCH'};
  const r=DOC.blkRun([Object.assign({cls:'C1'},it)], DOC.blkDocText(DOCT(['TEST CITY BRANCH','TO ORDER OF TEST BANK LTD'],BX.same))).items[0]; eq([st(r),r.why],['△',DOC.V82.ORDER],'Consignee 칸도 같음 (부분 2 개 순서만 = △)');
  const t=DOC.blkRun([Object.assign({cls:'C1'},it)], DOC.blkDocText(DOCT(con,BX.same))).items[0]; eq(st(t),'✓','Consignee 같은 순서 = ✓'); }

console.log('(b) ✗ 그대로');
{ const r=run(DOC,BX.num); ok(DOC.partsState82(DOC.blkDocText(BX.num.join('\n')),DOC.blkParts(WANT)).tight===false,'번호 다름 = 느슨한 찾기가 다른 줄 숫자를 주워도 tight 아님 (△ 0)'); }
for(const k of ['miss','label','num','cut']){ const r=run(DOC,BX[k]); ok(st(r)==='✗'&&r.why.indexOf(DOC.V82.HEAD)<0,k+' = ✗ (이유 = 順だけ 아님)',[st(r),r.why]);
  if(ODOC){ const o=run(ODOC,BX[k]); eq([st(o),o.why],[st(r),r.why],k+' = 옛 판과 같은 판정 · 이유'); } }
{ const r=run(DOC,BX.label); ok(/ラベルがない（TEL:）/.test(r.why),'라벨 빠짐 이유',r.why); const c=run(DOC,BX.cut); ok(!!c.why,'끊김 이유 있음',c.why); }
{ /* THE — L/C 「TO THE ORDER OF」 ↔ B/L 「TO ORDER OF」 + 순서 다름 = ✗ (THE 이유) */
  const it={id:'consignee', cls:'C1', label:'Consignee', pos:'con', want:'TO THE ORDER OF TEST BANK LTD, TEST CITY BRANCH'};
  const r=DOC.blkRun([it], DOC.blkDocText(DOCT(['TEST CITY BRANCH','TO ORDER OF TEST BANK LTD'],BX.same))).items[0]; ok(st(r)==='✗'&&/THE/.test(r.why),'THE 다름 (+순서) = ✗',[st(r),r.why]);
  ok(!DOC.boxOrderOnly82(it.want,'TEST CITY BRANCH\nTO ORDER OF TEST BANK LTD'),'boxOrderOnly82 = THE 다름이면 false'); }
{ /* 칸 사이 이동 — Notify 의 TEL 이 Consignee 칸으로 */
  const ntf=BX.same.filter(x=>!/^TEL/.test(x)), con=['TO ORDER','TEL: 99-9999-9999']; const r=run(DOC,ntf,con); ok(st(r)==='✗','칸 사이 이동 (TEL → Consignee) = ✗',[st(r),r.why]);
  const ntf2=BX.order.filter(x=>!/^TEL/.test(x)); const r2=run(DOC,ntf2,con); ok(st(r2)==='✗','칸 사이 이동 + 순서 = ✗',[st(r2),r2.why]); }
{ /* 번호 자리 (#SECURITY DEPOSIT NUMBER#) — 원본 · 번호 없음 + 순서 = ✗ (Draft = 番号待ち △ 그대로) */
  const want=NAME+', '+ADDR+', TAX CODE: 9999999999, #SECURITY DEPOSIT NUMBER#, TEL: 99-9999-9999';
  const box=[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TEL: 99-9999-9999','TAX CODE: 9999999999','SECURITY DEPOSIT NUMBER'];
  const r=run(DOC,box,null,{want, draft:false}); ok(st(r)==='✗'&&r.why.indexOf(DOC.V82.HEAD)<0,'번호 자리 비어 있음 + 순서 (번호를 확인 못 함) = ✗',[st(r),r.why]); if(ODOC){ const o=run(ODOC,box,null,{want, draft:false}); eq([st(o),o.why],[st(r),r.why],'번호 자리 = 옛 판과 같음'); }
  ok(!DOC.boxOrderOnly82(want, box.join('\n'))&&DOC.blkAiMinor({pos:'ntf', want}, box.join('\n'))==='','AI 인용도 번호 자리 확인 못 함 = △ 아님');
  const box2=[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TEL: 99-9999-9999','TAX CODE: 9999999999','SECURITY DEPOSIT NUMBER 123456'];
  const r2=run(DOC,box2,null,{want, draft:false}); ok(st(r2)==='✗','번호 자리 앞뒤 순서가 바뀜 = 번호를 확인 못 함 = ✗',[st(r2),r2.why]);
  const box3=[NAME,'TEST TOWER 9TH FLOOR, JL. TEST RAYA','KAV. 99, JAKARTA SELATAN,','INDONESIA 99999 ,','TAX CODE: 9999999999','SECURITY DEPOSIT NUMBER 123456','TEL: 99-9999-9999']; ok(st(run(DOC,box3,null,{want, draft:false}))==='✓','번호 있음 · L/C 순서 = ✓ (그대로)'); }

console.log('(c) AI 인용 (스캔 · 별지) — blChkAi 와 같은 길');
const scan=(D,it,qs)=>{ const r=Object.assign({},it); const c=qs.map(q=>D.blkAiCheck(null,r,q)), okk=c.every(x=>x.ok); r.ok=okk; r.ai={q:qs[0],q2:qs[1]}; const bad=c.find(x=>!x.ok)||c[0]; r.why=okk?c[0].why:(bad&&bad.quote?bad.why:D.V39.WHY.AI_NG);
  if(!okk){ const k=qs.map(x=>D.blkAiMinor(r,x,false)); if(k.every(Boolean)){ r.minor=true; r.space=k.every(x=>x==='space'); r.why=(r.space?D.V42.SPACE:D.V40B.MINOR).replace('{p}',String(r.want).slice(0,40))+'（AI · スキャン）'; } } D.blkV46([r],null); return r; };
{ const it={id:'notify', cls:'C1', label:'Notify', pos:'ntf', want:WANT}, Q=BX.order.join('\n'), M=BX.miss.join('\n');
  ok(/scan\?/.test(B['doc-app:blChkAi']||'')&&/DOC\.blkAiMinor\(r, x, rec\.siFL\)/.test(B['doc-app:blChkAi']||'')&&/DOC\.blkV46\(o\.res\.items, D\)/.test(B['doc-app:blChkAi']||''),'blChkAi 의 길 (blkAiCheck → blkAiMinor → blkV46) 그대로');
  const c=DOC.blkAiCheck(null,it,Q); eq([c.ok,!!c.minor,!!c.order,c.why],[false,true,true,DOC.V82.ORDER+'（AI · スキャン）'],'blkAiCheck 순서만 = △');
  eq(DOC.blkAiMinor(it,Q),'order','blkAiMinor = order'); eq(DOC.blkAiMinor(it,M),'','blkAiMinor 빠짐 = 빈');
  const r=scan(DOC,it,[Q,Q]); eq([st(r),r.why],['△',DOC.V82.ORDER+'（AI · スキャン）'],'스캔 2 번 모두 순서만 = △ (이유 V82)');
  const x=scan(DOC,it,[Q,M]); eq([st(x),x.why],['✗','順番が L/C と違う（欄の中の部分の順）（AI · スキャン）'],'한 번이라도 빠짐 = ✗ (이유 = 옛 문구)');
  if(ODOC){ const o=scan(ODOC,it,[Q,Q]); eq([st(o),o.why],['✗','順番が L/C と違う（欄の中の部分の順）（AI · スキャン）'],'되돌린 판 스캔 = ✗ 재현'); const ox=scan(ODOC,it,[Q,M]); eq([st(ox),ox.why],[st(x),x.why],'섞인 경우 = 옛 판과 같음'); }
  const a=Object.assign({},it,{ok:false, minor:true, space:false, ai:{q:'x', att:[Q,Q]}, why:'表現だけ違う（…）（AI · 別紙 p.2）'}); DOC.blkV46([a],null); eq([st(a),a.why],['△',DOC.V82.ORDER+'（AI · 別紙 p.2）'],'별지 (att) 순서만 = △ (이유 V82)');
  ok(DOC.blkQuoteOk(it,BX.same.join('\n'))&&!DOC.blkQuoteOk(it,Q)&&!DOC.blkQuoteOk(it,M),'blkQuoteOk = 같은 순서만 ✓ (옛 판과 같음)');
  if(ODOC) ok([BX.same,BX.order,BX.miss,BX.label,BX.cut].every(b=>ODOC.blkQuoteOk(it,b.join('\n'))===DOC.blkQuoteOk(it,b.join('\n'))),'blkQuoteOk 옛 ↔ 새 같은 결과'); }

console.log('(d) S/I 체크 = 같은 함수 · 같은 분류');
{ const it={id:'notify', cls:'C1', label:'Notify', pos:'ntf', want:WANT};
  const si=b=>({crcf9_notify_party:NAME, crcf9_address:b.slice(1).join('\n')}); const sR=b=>DOC.blkRunSi([Object.assign({},it)],si(b),[]).items[0];
  ok(/partsState82\(B, blkParts\(it\.want\)\)\.miss/.test(B['doc-core:blkRunSi']||'')&&/partsState82\(B, blkParts\(it\.want\)\)/.test(B['doc-core:blkBoxCheck']||'')&&/partsState82\(B, P\)/.test(B['doc-core:blkQuoteOk']||''),'S/I · B/L 칸 · AI 인용 = partsState82 한 함수');
  const so=sR(BX.order), bo=run(DOC,BX.order); ok(so.ok===true&&/欄の中の順は L\/C と違う/.test(so.note)&&bo.order&&st(bo)==='△','순서만: S/I = ✓ + 注 · B/L = △ (같은 분류 order)',[so,st(bo)]);
  const sm=sR(BX.miss), bm=run(DOC,BX.miss); ok(sm.ok===false&&st(bm)==='✗','빠짐: S/I = ✗ · B/L = ✗',[sm.why,bm.why]);
  const B1=DOC.blkDocText(BX.order.join('\n')), P=DOC.blkParts(WANT); eq([DOC.partsState82(B1,P).order, DOC.partsState82(DOC.blkDocText(BX.same.join('\n')),P).order, DOC.partsState82(DOC.blkDocText(BX.miss.join('\n')),P).miss.length>0],[true,false,true],'partsState82 분류');
  if(ODOC){ for(const k of Object.keys(BX)){ const a=ODOC.blkRunSi([Object.assign({},it)],si(BX[k]),[]).items[0], b=sR(BX[k]); eq([a.ok,a.note||'',a.why||''],[b.ok,b.note||'',b.why||''],'S/I 체크 옛 ↔ 새 같음 ('+k+')'); } } }

console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS ('+pass+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL (예외)',e&&e.stack||e); process.exit(1); });
