/* v0.49.6.48 시험 (지시서 D-00 R96F · 결정 #83 D-66 (가) · #85 D-68 (가) · REQ-26 · #52) — 가짜 값만 (TEST · TST · TESTEAR · example.test) · 네트워크 없음 · 메일 0 · AI 0
   (0) 판 0.49.6.48 · 푸터 ✦ · r96f 로 되돌리면 v0.49.6.47 (a1c159a) 와 바이트 같음 · 바뀐 함수 = renderCt · openCt · lcAfterSave (문구) 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 새 화면 글 한글 0 · 使い方 m37
   (a) doc-core: lc799ReadFail (「電文を読めない（…）」 경고만) · lc799Files48 · lc799Due48 (1 분)
   (b) 가짜 fetch 실패 → 경고 (保存の入口 직후 lcCorrectNow) → 다시 열기 (lc799Retry48) 또 실패 = 쓰기 0 · 빨강 1 줄 + 「もう一度読む」 · 1 분 안 반복 0 → 「もう一度読む」 = 반영 (v3 · :59 정정 · 경고 없앰 · _old) → 다음 = 쓰기 0
   (c) L/C タブ 「L/C を読み取る」: 본 L/C 보관 + _READ 없음 = 버튼 · _READ 있음 · L/C 없음 = 버튼 0 · 누름 = lcReadNow 1 번 (두 번 눌러도 1) · 키 없음 = 0 번 · 실패 = 빨강 · V87.NONE / lcAfterSave 틀린 안내 0
   (d) 정정 뒤 FD (fd_bench) Invoice 受益者 = 一致
   (e) 「0」 이 그림인 은행 꼴 (SMBC) = lc799Load 가 0 복원 글자 (lcExactText · 결정 #103 기존 규칙) · 못 하면 전 글자
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn'),os=require('os'),{pathToFileURL}=require('url');
const X=require('./fake'), ENG=require('./engine'), PR=require('./acl_fx/pdfread'), {PDFDocument,StandardFonts}=require('pdf-lib');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96n').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.49 (R96N): R96N 바뀜 되돌림 */
const R96F=require('./r96f');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const REPO=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
const git=(c,f,r)=>{ try{ return cp.execFileSync('git',['-C',r||path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}); }catch(e){ return null; } };
const OLD=(git('a1c159a','index.html')||'').toString();
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), V=DOC.V49648, W4=DOC.V4928;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.48<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.48'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.48 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R96F.html(HTML)===OLD,'r96f 로 되돌리면 v0.49.6.47 (a1c159a) 와 바이트 같음');
eq(R96F.PAIRS.length,10,'바뀐 곳 10 (title · CFG · V87.NONE · doc-core V49648 덩어리 · lcAfterSave 문구 · app 덩어리 · L/C タブ 2 · openCt 1 · lc799Load 0 복원 1 줄)');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:lc799Load','doc-app:lcAfterSave','doc-app:openCt','doc-app:renderCt'],'바뀐 함수 = renderCt (L/C タブ 행 · 버튼) · openCt (열 때 1 줄) · lcAfterSave (읽기 실패 문구만) · lc799Load (0 복원 글자 · 결정 #103 기존 규칙)',changed);
  eq(added,['doc-app:lc799Html48','doc-app:lc799NamesOf48','doc-app:lc799Paint48','doc-app:lc799Retry48','doc-app:lcReadClick48','doc-app:lcReadHtml48','doc-app:lcReadNeed48','doc-app:lcTabBind48','doc-core:lc799Due48','doc-core:lc799Files48','doc-core:lc799ReadFail'],'새 함수',added); eq(gone,[],'없어진 함수 0');
  const WF=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];
  const W=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WF.indexOf(n)>=0||/^guard/.test(n); });
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+' · verify WRITE_FNS + guard*) 글자 그대로 — lcReadNow · spPut 은 부르는 곳만 늘어남');
  ok(A['doc-app:lcCorrectNow']===B['doc-app:lcCorrectNow']&&A['doc-app:lc799After']===B['doc-app:lc799After']&&A['doc-core:lc799Apply']===B['doc-core:lc799Apply']&&A['doc-core:mt799Of']===B['doc-core:mt799Of']&&A['doc-app:lcExactText']===B['doc-app:lcExactText'],'lcCorrectNow · lc799After · lc799Apply · mt799Of · lcExactText 몸 그대로 (반영 범위 #78 그대로)');
  ok(B['doc-app:lc799Load'].indexOf('ex=await lcExactText({bytes:buf, name:f.name}); out.push({file:f.name, text:ex||plain});')>0&&/catch\(e\)\{ out\.push\(\{file:f\.name, text:'', err:String\(e\.message\|\|e\)\}\); \}/.test(B['doc-app:lc799Load']),'lc799Load = 0 복원 글자 (보존の入口 lcExactText 와 같은 규칙) · 못 하면 전 글자 · 읽기 실패 = err 그대로');
  ok(B['doc-app:lcAfterSave'].replace("契約の L/C タブ 「L/C を読み取る」）'); } }","契約の S/I 「推薦を作る」）'); } }")===A['doc-app:lcAfterSave'],'lcAfterSave 바뀜 = 읽기 실패 문구 1 곳뿐'); }
else ok(false,'a1c159a 을 읽지 못함');
ok(!HG.test(JSON.stringify(V)+R96F.PAIRS.map(p=>p[0]).join('\n')),'새 문구 · 바뀐 곳 한글 0');
ok(!/保存の入口から L\/C を入れて/.test(HTML)&&/「L\/C を読み取る」/.test(DOC.V87.NONE),'V87.NONE = 「L/C を読み取る」 안내 (「保存の入口から L/C を入れて」 = 重複 안내 0)');
ok(!/もう一度: 契約の S\/I 「推薦を作る」/.test(HTML)&&/もう一度: 契約の L\/C タブ 「L\/C を読み取る」/.test(HTML),'保存の入口 L/C 읽기 실패 문구 = 「L/C を読み取る」 (「推薦を作る」 는 _READ 를 안 만듦)');
ok(/lc799Retry48\(r\.ct\)/.test(B['doc-app:openCt']||'')&&/lcTabBind48\(r\); lc799Retry48\(r\.ct\)/.test(B['doc-app:renderCt']||'')&&/lc799Html48\(r\)\+lcReadHtml48\(r\)/.test(B['doc-app:renderCt']||''),'계약을 열 때 · L/C タブ = 다시 반영 부름 · L/C タブ = 행 + 버튼');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=37&&/^v0\.49\.6\.(4[8-9]|[5-9]\d)$/.test(MJ.tool),'使い方 m37 이상 · tool v0.49.6.48 이상',[MJ.version,MJ.tool]);
  ok(/L\/C を読み取る/.test(JSON.stringify(MJ))&&/訂正電文を読めませんでした/.test(JSON.stringify(MJ)),'使い方 = 「L/C を読み取る」 · 訂正電文 다시 읽기 안내'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); const M0=git('a1c159a','manual/manual.json'); ok(!!M0&&JSON.stringify(R96F.manual(MJ))===JSON.stringify(JSON.parse(M0.toString())),'使い方 m37 바뀜 = 4-1 (題 · 2 行 · keys 4) · 6 章 「まだ読み取られていません」 문장 · 판 만 (r96f.manual 로 되돌리면 m36 과 같음)'); }

console.log('(a) doc-core');
{ const E=W4.W_ERR.replace('{e}','Failed to fetch');
  eq(DOC.lc799ReadFail({correction_warn:[{file:'a.pdf', why:E},{file:'b.pdf', why:W4.W_NOAM},{file:'c.pdf', why:W4.W_ERR.replace('{e}','503')}]}),['a.pdf','c.pdf'],'읽기 실패 경고만 (꼴이 다름 · Amend 문구 없음 = 넣지 않음 — 그것은 다시 읽어도 같음)');
  eq([DOC.lc799ReadFail(null),DOC.lc799ReadFail({}),DOC.lc799ReadFail({correction_warn:'x'}),DOC.lc799ReadFail({correction_warn:[{file:'a', why:W4.W_TEXT}]})],[[],[],[],[]],'경고 없음 · 꼴 다름 · 글자 없는 스캔 = []');
  eq(DOC.lc799Files48(['LRS-2699TS1_TST1_MT799_1.pdf','LRS-2699TS1_TST1.pdf','LRS-2699TS2_TST1_MT799_1.pdf','LRS-2699TS1_TST1_AMEND1.pdf','LRS-2699TS1_TST1_MT799_2.pdf'],'lrs-2699ts1'),['LRS-2699TS1_TST1_MT799_1.pdf','LRS-2699TS1_TST1_MT799_2.pdf'],'그 계약의 _MT799_n.pdf 만 (본 L/C · Amend · 다른 계약 0)');
  eq([DOC.lc799Due48(0,1000),DOC.lc799Due48(undefined,5),DOC.lc799Due48(1000,1000+59999),DOC.lc799Due48(1000,1000+60000)],[true,true,false,true],'1 분 안 반복 0 (60,000 ms)'); }

/* 가짜 값 — R84A 시험 (v49628) 과 같은 꼴: 계약 LRS-2699TS1 · L/C TST2699IL0001 · 受益者 (L/C 오타) TASTEAR → 정정 TESTEAR */
const LCN='TST2699IL0001', CT='LRS-2699TS1', BAD='TASTEAR CORPORATION', GOOD='TESTEAR CORPORATION', ADDR='TEST BLDG 5FL, 1-2-3 TESTCHO, CHIYODA, TOKYO, JAPAN 100-0000';
const M799=['FIN 799 FREE FORMAT MESSAGE','SENDER TESTBANKXXX RECEIVER TESTADVXXX','DATE 2026-12-08',':20: '+LCN,':21: NONREF',':79: NARRATIVE','RE: OUR L/C NO. '+LCN,'PLS RE-READ NAME OF BENEFICIARY IN F.59 AS: '+GOOD+' INSTEAD OF '+BAD+'.','PLEASE DO NOT TREAT THIS MESSAGE AS AN AMENDMENT. THIS IS A RECTIFICATION AND FORMS PART OF THE ABOVE L/C.','BEST REGARDS'].join(' ');
const recOf=()=>({schema:'lc_read/2', contract:CT, version:1, created_at:'2026-12-03T00:00:00Z', source:{run:'test', reads:2, image:false, lc_pdf:[CT+'_'+LCN+'.pdf'], lc_text:'古紙/LC/_READ/_text/'+CT+'.txt', amends:[]}, lc_no:LCN,
  amount:{text:'USD 1,000.00'}, tolerance:{text:'5'}, payment:{}, pol:{text:'JAPAN'}, pod:{text:'TEST PORT', list:['TEST PORT']}, bl:{}, applicant:{name:'SAMPLE BUYER JOINT STOCK COMPANY', address:'TEST ROAD'}, beneficiary:BAD+' '+ADDR, goods:[], docs_46A:[], conditions_47A:[], checks:[],
  fields:{beneficiary:{value:BAD+' '+ADDR, loc:':59 1〜4行', quote:'BENEFICIARY :59 '+BAD+' '+ADDR, note:'原文のまま'}, applicant_name:{value:'SAMPLE BUYER JOINT STOCK COMPANY', loc:':50'}},
  doc_requirements:{schema:'lc_req/1', contract:CT, lc_no:LCN, coverage:{rate:100, assigned:1, total:1, unassigned:[]}, unclear:[], by_doc:{IV:['R008','R007']}, rows:[{source:':59', quote:BAD+' / '+ADDR, check:'issuer', expect:BAD+' / '+ADDR, id:'R008'},{source:':50', quote:'SAMPLE BUYER JOINT STOCK COMPANY', expect:'SAMPLE BUYER JOINT STOCK COMPANY', id:'R007'}], clauses:[{key:':59', sec:'TAG', label:'BENEFICIARY', quote:BAD+' / '+ADDR, rows:['R008']}]}});
const LCM=/* v0.49.6.74 (R96X4): 돌리는 화면의 LC_LIB 고정 (되돌린 글자 아님) */fs.readFileSync(HFILE,'utf8').match(/const LC_LIB = \{commit:'([0-9a-f]{40})', path:'([^']+)'/), RQM=/* v0.49.6.67 (R96X3): 돌리는 화면의 LC_REQ 고정 (되돌린 글자 아님) */fs.readFileSync(HFILE,'utf8').match(/const LC_REQ = \{commit:'([0-9a-f]{40})', path:'([^']+)'/);
const LIBB=git(LCM[1],LCM[2],REPO), REQB=git(RQM[1],RQM[2],REPO); ok(!!LIBB&&!!REQB,'lc_read_lib · lc_req_lib 고정 판 (CONTRACT_SEND git)');
const LIBF=path.join(os.tmpdir(),'dt_v49648_lib_'+process.pid+'.mjs'), REQF=path.join(os.tmpdir(),'dt_v49648_req_'+process.pid+'.mjs'); fs.writeFileSync(LIBF,LIBB); fs.writeFileSync(REQF,REQB);
const LIB=await import(pathToFileURL(LIBF).href), Q=await import(pathToFileURL(REQF).href);
const pdfOf=async text=>{ const d=await PDFDocument.create(), f=await d.embedFont(StandardFonts.Helvetica), p=d.addPage([595,842]); let y=800; const words=text.split(' '); let line='';
  for(const w of words){ if((line+' '+w).length>80){ p.drawText(line,{x:30,y,size:9,font:f}); y-=14; line=w; } else line=line?line+' '+w:w; } if(line) p.drawText(line,{x:30,y,size:9,font:f}); return Buffer.from(await d.save()); };
const RD='古紙/LC/_READ', D=DOC.V36.LC_DIR, NAME=CT+'_'+LCN+'_MT799_1.pdf';
const mk=async(rec)=>{ const W=X.world(), js=JSON.stringify(rec,null,1); W.content[RD+'/'+CT+'.json']=js; W.content[RD+'/'+CT+'.md']='# old md'; W.content[RD+'/_index.json']=JSON.stringify({schema:'lc_read_index/1', items:[{contract:CT, lc_no:LCN, version:rec.version}], contracts:1},null,1);
  W.etag={[RD+'/'+CT+'.json']:'"j1"', [RD+'/'+CT+'.md']:'"m1"', [RD+'/_index.json']:'"i1"'};
  W.sp[D]=[{id:'lc1', name:CT+'_'+LCN+'.pdf', size:10, file:{}},{id:'m799', name:NAME, size:10, file:{}}]; W.itemBytes=Object.assign(W.itemBytes||{},{m799:await pdfOf(M799)});
  const w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}, init:w=>{ w.pdfjsLib=PR.pdfjsForWindow(); }});
  const inner=w.fetch, F={down:false, gets:[]}; w.fetch=async(url,init)=>{ url=String(url); if(/lc_read_lib\.mjs$/.test(url)) return {ok:true,status:200,arrayBuffer:async()=>LIBB.buffer.slice(LIBB.byteOffset,LIBB.byteOffset+LIBB.length)};
    if(/lc_req_lib\.mjs$/.test(url)) return {ok:true,status:200,arrayBuffer:async()=>REQB.buffer.slice(REQB.byteOffset,REQB.byteOffset+REQB.length)};
    if(!(init&&init.method&&init.method!=='GET')) F.gets.push(decodeURIComponent(url).replace(X.GR,''));
    if(F.down&&/\/items\/m799\/content$/.test(url)) throw new TypeError('Failed to fetch');   /* 12/15 16:32 의 꼴 = 전문 읽기 「Failed to fetch」 */
    if(F.jsonDown&&/_READ\/LRS-2699TS1\.json:\/content$/.test(decodeURIComponent(url))) throw new TypeError('Failed to fetch');
    return inner(url,init); };
  return {W,w,F}; };
const wr=(W,n0)=>W.writes.slice(n0).map(x=>decodeURIComponent(x.url).replace(X.GR,'').replace(/\?.*$/,''));
const cur=W=>JSON.parse(W.content[RD+'/'+CT+'.json']);

console.log('(b) 가짜 fetch 실패 → 경고 → 다시 열기 → 반영');
{ const {W,w,F}=await mk(recOf());
  w.eval("S.lcFiles={"+JSON.stringify(CT)+":[{name:"+JSON.stringify(CT+'.json')+"}]}; S.lcErr=''; S.lcOrigY=Object.assign(S.lcOrigY||{},{'2026':["+JSON.stringify(CT+'_'+LCN+'.pdf')+","+JSON.stringify(NAME)+"]});");
  F.down=true; let n0=W.writes.length; const r1=await w.eval('lcCorrectNow('+JSON.stringify(CT)+')');   /* 保存の入口 直後 (lc799After) 와 같은 부름 */
  const j2=cur(W); eq([wr(W,n0).length,j2.version,j2.beneficiary,(j2.correction_warn||[]).map(x=>x.why),r1.applied.length],[4,2,BAD+' '+ADDR,[W4.W_ERR.replace('{e}','Failed to fetch')],0],'① 保存の入口 직후 전문 읽기 실패 = 경고만 넣은 _READ v2 (受益者 옛 철자 = R90 의 DC1 꼴)');
  ok(DOC.lc799ReadFail(j2).length===1,'_READ v2 = 읽기 실패 경고 1');
  n0=W.writes.length; const s1=await w.eval('lc799Retry48('+JSON.stringify(CT)+').then(s=>JSON.parse(JSON.stringify(s)))');
  eq([wr(W,n0),cur(W).version,s1.fail,s1.busy],[[],2,true,false],'② 다시 열기 (lc799Retry48) — 또 실패 = 쓰기 0 · 경고 그대로 · fail',s1);
  const h1=await w.eval('lc799Html48({ct:'+JSON.stringify(CT)+'})'); ok(h1.indexOf(V.FAIL)>=0&&/av-ng/.test(h1)&&/data-lc79948="LRS-2699TS1"/.test(h1)&&h1.indexOf(V.AGAIN)>=0&&/Failed to fetch/.test(h1),'빨강 1 줄 「訂正電文を読めませんでした — もう一度」 + 「もう一度読む」 버튼 (지어낸 반영 0)',h1);
  const g0=F.gets.length; F.down=false; await w.eval('lc799Retry48('+JSON.stringify(CT)+')'); eq([F.gets.length-g0,W.writes.length-n0],[0,0],'③ 같은 계약 1 분 안 = 다시 안 부름 (GET 0 · 쓰기 0)');
  n0=W.writes.length; const s2=await w.eval('lc799Retry48('+JSON.stringify(CT)+', true).then(s=>JSON.parse(JSON.stringify(s)))');   /* 「もう一度読む」 */
  const j3=cur(W); eq(wr(W,n0),['/root:/'+RD+'/_old/'+CT+'_v2.json:/content','/root:/'+RD+'/'+CT+'.json:/content','/root:/'+RD+'/'+CT+'.md:/content','/root:/'+RD+'/_index.json:/content'],'④ 「もう一度読む」 = 반영 — _old v2 → json → md → _index (lcCorrectNow 그대로 · _text 0)');
  eq([j3.version,j3.beneficiary,j3.fields.beneficiary.orig_value,j3.correction_warn===undefined,j3.corrections.map(c=>[c.tag,c.from,c.to]),s2.fail,s2.done.length],[3,GOOD+' '+ADDR,BAD+' '+ADDR,true,[['59',BAD,GOOD]],false,1],'v3 · :59 정정 (주소 그대로 · 원래 값 남김) · 경고 없앰 · done',s2);
  ok(/conflictBehavior=fail/.test(decodeURIComponent(W.writes[n0].url))&&W.writes.slice(n0+1).every(x=>!/conflictBehavior/.test(decodeURIComponent(x.url))),'_old = 새 파일만 (conflictBehavior=fail) · json · md · _index = eTag 덮어쓰기');
  eq([j3.applicant.name,j3.doc_requirements.rows[1].expect,j3.doc_requirements.rows[0].expect],['SAMPLE BUYER JOINT STOCK COMPANY','SAMPLE BUYER JOINT STOCK COMPANY',GOOD+' / '+ADDR],'반영 범위 = :59 이름 철자만 (:50 · 다른 줄 0 · #78)');
  const h2=await w.eval('lc799Html48({ct:'+JSON.stringify(CT)+'})'); ok(h2.indexOf(W4.DONE.replace('{t}',':59 '+BAD+' → '+GOOD))>=0&&!/av-ng/.test(h2),'반영 뒤 = 「訂正電文（MT799）を L/C の読み取りに反映しました」 (빨강 0)',h2);
  n0=W.writes.length; const g1=F.gets.length; await w.eval('S.lc799['+JSON.stringify(CT)+'].at=Date.now()-61000; lc799Retry48('+JSON.stringify(CT)+')');
  eq([W.writes.length-n0,F.gets.slice(g1).filter(u=>/items\/m799/.test(u)).length,F.gets.slice(g1).filter(u=>/_READ\/LRS-2699TS1\.json/.test(u)).length],[0,0,1],'⑤ 1 분 뒤 다시 열기 = _READ 1 번 읽고 끝 (경고 없음 · 전문 GET 0 · 쓰기 0)');
  ok(W.mailWrites===undefined&&!W.aiCalls,'메일 · AI 0'); }
{ const {W,w,F}=await mk(Object.assign(recOf(),{version:2, correction_warn:[{file:NAME, why:W4.W_ERR.replace('{e}','Failed to fetch')}]}));
  w.eval("S.lcFiles={"+JSON.stringify(CT)+":[{name:"+JSON.stringify(CT+'.json')+"}]}; S.lcErr=''; S.lcOrigY=Object.assign(S.lcOrigY||{},{'2026':["+JSON.stringify(CT+'_'+LCN+'.pdf')+"]});");
  const g0=F.gets.length, n0=W.writes.length; await w.eval('lc799Retry48('+JSON.stringify(CT)+')'); eq([F.gets.length-g0,W.writes.length-n0],[0,0],'MT799 PDF 가 古紙/LC/{年} 에 없음 = 아무것도 안 함 (GET 0)');
  w.eval("S.lcOrigY['2026'].push("+JSON.stringify(NAME)+"); S.lcFiles={};"); await w.eval('lc799Retry48('+JSON.stringify(CT)+')'); eq([F.gets.length-g0,W.writes.length-n0],[0,0],'_READ 없음 = 아무것도 안 함 (판독 뒤 lcReadNow 가 반영)');
  w.eval("S.lcFiles={"+JSON.stringify(CT)+":[{name:"+JSON.stringify(CT+'.json')+"}]};"); F.jsonDown=true; const s=await w.eval('lc799Retry48('+JSON.stringify(CT)+').then(s=>JSON.parse(JSON.stringify(s)))');
  eq([W.writes.length-n0,!!s.fail],[0,false],'_READ 를 읽지 못함 = 쓰기 0 · 빨강 0 (경고가 있는지 모름 · 다음에 열 때)',s);
  F.jsonDown=false; const s2=await w.eval('lc799Retry48('+JSON.stringify(CT)+', true).then(s=>JSON.parse(JSON.stringify(s)))'); const j=cur(W);
  eq([j.version,j.beneficiary,j.correction_warn===undefined,s2.fail],[3,GOOD+' '+ADDR,true,false],'R90 DC1 꼴 (_READ v2 · 읽기 실패 경고 남음) → 열어서 반영 = v3 · 정정 · 경고 없앰'); }

console.log('(c) L/C タブ 「L/C を読み取る」');
{ const W=X.world(); const w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}});
  const id='ct-test-r96f'; w.eval("S.ct["+JSON.stringify(id)+"]={cr49f_sale_contractid:"+JSON.stringify(id)+", cr49f_sale_contract_no:"+JSON.stringify(CT)+", cr49f_pay_cls:'LC', cr49f_sale_contract_date:'2026-12-01'}; S.sis["+JSON.stringify(id)+"]=[]; S.lcErr=''; S.lcFiles={}; S.lcOrigY=Object.assign(S.lcOrigY||{},{'2026':["+JSON.stringify(CT+'_'+LCN+'.pdf')+"]});");
  w.eval("window.__rd=[]; lcReadNow=async(c,say)=>{ window.__rd.push(c); say('書類別の要件を作っています'); await new Promise(r=>setTimeout(r,30)); if(window.__rdFail) throw new Error('TEST 503'); S.lcFiles[c]=[{name:c+'.json'}]; return {rec:{version:1}, same:false, cost:0}; }; loadLcFiles=async()=>{};");
  const tab=async()=>{ w.eval("S.view='ct'; S.cur={type:'ct', id:"+JSON.stringify(id)+"}; S.curTab='lc'; show('ct'); renderCt();"); return w.document.getElementById('dtCtBody'); };
  let b=await tab(), btn=b.querySelector('[data-lcread48]');
  ok(!!btn&&btn.textContent===V.READ_BTN&&!btn.disabled&&b.textContent.indexOf(V.READ_NOTE)>=0,'본 L/C 보관 + _READ 없음 = 빨강 「L/C がまだ読み取られていません」 + 「L/C を読み取る」',b.textContent.slice(0,300));
  btn.click(); await X.sleep(20); b=w.document.getElementById('dtCtBody'); eq([w.__rd.length,b.querySelector('[data-lcread48]')&&b.querySelector('[data-lcread48]').textContent,/設定でキー/.test(b.textContent)],[0,V.READ_BTN,true],'API 키 없음 = lcReadNow 0 번 · 「⚙ 設定でキーを保存してから」');
  w.eval("LS.apikey&&localStorage.setItem(LS.apikey,'TEST-KEY-0000')");
  b=await tab(); btn=b.querySelector('[data-lcread48]'); btn.click(); btn.click(); const p=w.eval("lcReadClick48("+JSON.stringify(id)+")");
  await X.sleep(5); b=w.document.getElementById('dtCtBody'); const bt2=b.querySelector('[data-lcread48]'); ok(!!bt2&&bt2.disabled&&b.textContent.indexOf(V.READ_BUSY)>=0,'누르는 동안 = 버튼 잠금 · 「L/C を読み取っています…」',b.textContent.slice(0,200));
  await X.sleep(80); await p; eq(w.__rd,[CT],'세 번 눌러도 lcReadNow 1 번 (1 계약 1 번)');
  b=w.document.getElementById('dtCtBody'); ok(!b.querySelector('[data-lcread48]')&&b.textContent.indexOf(V.READ_OK.replace('{v}','1'))>=0,'읽은 뒤 = 버튼 0 · 「L/C を読み取りました（v1）」',b.textContent.slice(0,300));
  w.eval("S.lcFiles={}; S.lcRd={}; window.__rd=[]; window.__rdFail=true;"); b=await tab(); b.querySelector('[data-lcread48]').click(); await X.sleep(80);
  b=w.document.getElementById('dtCtBody'); ok(b.textContent.indexOf(V.READ_NG.replace('{e}','TEST 503'))>=0&&!!b.querySelector('[data-lcread48]')&&!b.querySelector('[data-lcread48]').disabled,'실패 = 빨강 「L/C を読めませんでした（…）— もう一度「L/C を読み取る」」 + 버튼 다시',b.textContent.slice(0,300));
  w.eval("S.lcFiles={"+JSON.stringify(CT)+":[{name:"+JSON.stringify(CT+'.json')+"}]};"); b=await tab(); ok(!b.querySelector('[data-lcread48]'),'_READ 있음 = 버튼 0');
  w.eval("S.lcFiles={}; S.lcOrigY['2026']=[];"); b=await tab(); ok(!b.querySelector('[data-lcread48]'),'L/C PDF 없음 (L/C 未着) = 버튼 0 (保存の入口 안내 그대로)');
  w.eval("S.lcFiles=null; S.lcErr='TEST 503'; S.lcOrigY['2026']=["+JSON.stringify(CT+'_'+LCN+'.pdf')+"];"); b=await tab(); ok(!b.querySelector('[data-lcread48]'),'보관소 목록을 못 읽음 = 버튼 0 (있는지 모름 · 「L/C の保管所を読めませんでした」 그대로)');
  w.eval("S.ct["+JSON.stringify(id)+"].cr49f_pay_cls='TT'; S.lcErr=''; S.lcFiles={};"); b=await tab(); ok(!b.querySelector('[data-lcread48]'),'T/T = 버튼 0');
  ok(!W.aiCalls&&!W.writes.length,'AI 0 · 쓰기 0 (가짜 lcReadNow)'); }


console.log('(e) 「0」 이 그림인 은행 꼴 (SMBC 통지 · 결정 #103 기존 규칙) — lc799Load 가 0 복원 글자를 씀');
{ const Z=s=>s.replace(/0/g,' ');   /* 글자층에서 0 이 빠진 꼴 (실제 DC1 MT799 = 0 이 그림 62 개) */
  const M0=M799.replace(LCN,'TST2699IL0001').replace('2026-12-08','2026-12-08');
  const mk0=async(exact)=>{ const o=await mk(Object.assign(recOf(),{version:2, correction_warn:[{file:NAME, why:W4.W_ERR.replace('{e}','Failed to fetch')}]})); o.W.itemBytes.m799=await pdfOf(Z(M0));
    o.w.eval("S.lcFiles={"+JSON.stringify(CT)+":[{name:"+JSON.stringify(CT+'.json')+"}]}; S.lcErr=''; S.lcOrigY=Object.assign(S.lcOrigY||{},{'2026':["+JSON.stringify(CT+'_'+LCN+'.pdf')+","+JSON.stringify(NAME)+"]}); window.__ex=[]; lcExactText=async row=>{ window.__ex.push([row.name, row.bytes&&row.bytes.byteLength>0]); return "+JSON.stringify(exact)+"; };"); return o; };
  { const {W,w}=await mk0(''); const K=await w.eval('lc799Load('+JSON.stringify(CT)+')'); const a=DOC.lc799Apply(recOf(),K);
    eq([K[0].text.indexOf('TST2699IL0001')<0, a.applied.length, a.warn.map(x=>x.why)],[true,0,[W4.W_LC]],'0 복원 못 함 (엔진 없음) = 전 글자 (0 빠짐) → 「電文に この L/C の番号がない」 (전과 같음 · 지어낸 반영 0)');
    const s=await w.eval('lc799Retry48('+JSON.stringify(CT)+').then(s=>JSON.parse(JSON.stringify(s)))'), h=await w.eval('lc799Html48({ct:'+JSON.stringify(CT)+'})'), j=cur(W); eq([j.beneficiary,(j.correction_warn||[]).map(x=>x.why),s.fail],[BAD+' '+ADDR,[W4.W_LC],false],'다시 열기 = 읽기 실패 경고 → 「番号がない」 경고 (값 그대로)'); ok(h.indexOf(W4.WARN)>=0&&/v495-w/.test(h)&&h.indexOf(W4.SAME)<0,'화면 = 노랑 「訂正電文あり — 原文を確認（電文に この L/C の番号がない）」 (「反映済み」 0)',h); eq([w.__ex[0][0],w.__ex[0][1]],[NAME,true],'lcExactText 를 그 전문 이름 · 바이트로 부름'); }
  { const {W,w}=await mk0(M0); const n0=W.writes.length; const s=await w.eval('lc799Retry48('+JSON.stringify(CT)+').then(s=>JSON.parse(JSON.stringify(s)))'); const j=cur(W);
    eq([j.version,j.beneficiary,j.correction_warn===undefined,s.fail,(s.done||[]).length,W.writes.length-n0],[3,GOOD+' '+ADDR,true,false,1,4],'0 복원 글자 = L/C 번호 찾음 → :59 정정 · 경고 없앰 (R96F 의 DC1 꼴)'); } }

console.log('(d) 정정 뒤 FD 受益者');
{ const F=ENG.fdEngine(HTML), IVN='NTST2699-01', rec=recOf(), fixd=DOC.lc799Apply(rec,[{file:NAME, text:M799}]).rec;
  const pages=[{page:1, lines:['COMMERCIAL INVOICE','Seller Date 2026/12/10',GOOD,ADDR,'Invoice No '+IVN,'SAMPLE BUYER JOINT STOCK COMPANY','Trade Term CIF TEST PORT','L/C No. '+LCN,'WASTE PAPER TEST OCC 10 10.00 100 1,000.00','TOTAL 10 10.00 1,000.00','COUNTRY OF ORIGIN : JAPAN']}];
  const run=lc=>{ const r=F.check({iv:IVN, files:[{name:IVN+'_.pdf', modified:'2026-12-10T01:00:00Z', pages}], lc, lcText:'', meta:{}, today:'2026-12-17'}); const i=r.items.find(x=>x.key==='fd:iv:bene')||{}; return i.trial?i.would:i.status; };
  const b0=run(rec), b1=run(fixd); ok(b0!=='MATCH'&&b1==='MATCH','FD Invoice 受益者: 경고만 남은 _READ = '+b0+' → 다시 반영 뒤 = 一致',[b0,b1]); }
try{ fs.unlinkSync(LIBF); fs.unlinkSync(REQF); }catch(e){}
console.log((fail?'❌':'✅')+' v0.49.6.48 '+pass+' PASS · '+fail+' FAIL');
process.exit(fail?1:0);
})().catch(e=>{ console.log('❌ 예외',e&&e.stack||e); process.exit(1); });
