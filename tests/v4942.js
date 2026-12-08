/* v0.49.4.2 시험 (지시서 D-00 R24H2) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v4942.js [html]
   Part ① 「S/I が L/C と違う」 · 「ACL が L/C と違う」 줄을 누르면 근거 3 칸 (L/C 원문 전부 · 서류에 적힌 값 · 다른 곳 빨강) + 버튼 2 개
   Part ② ACL 대조 결과의 file 이 폴더에 없음 (OLD 로 옮김) → 그 결과는 버리고 남은 최신판의 결과 · 있으면 지금과 같음
   (a) 펼침에 L/C 원문 전부 · 서류 이름 · 날짜 · 버튼 2 개 (b) S/I 줄 → 「S/I を開く」 · ACL 줄 → 「ACL を開く」 (c) 파일 없음 → 남은 최신판 결과 (d) 파일 있음 → 지금과 같음
   K1 ~ K6 · 함수 비교 (v0.49.4.1 f091bad ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r26').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.5 (R26): R26 바뀜 되돌린 꼴 */
const X=require('./fake'), R=require('./r24h2');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','f091bad:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.4\.2<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.4\.2'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.4.2 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.4.1 + R24H2 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.4.1 f091bad ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|return |document\.|window\.|S\.|\}\)|<\/script>)/.test(t)) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['ivRow','loadAclLocal','renderSide','renderTodo','todoExtra','todoExtraOf','v8Next'],'바뀐 함수 = 결과 고르기 (ivRow · todoExtraOf · loadAclLocal) · 줄 표시 (todoExtra 의 ev · v8Next · renderSide · renderTodo) 만');
  eq(added,['aclFileGone','aclOf','aclOlderLoad','aclRedoRun','aclResPick','evAttr','evBlocks','evHtml','evOpen','lcClauseOf'],'새 함수 = 근거 (lcClauseOf · evBlocks · evHtml · evOpen · evAttr) · 결과 고르기 (aclFileGone · aclResPick · aclOf · aclOlderLoad · aclRedoRun)'); eq(gone,[],'없어진 함수 0');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','ptMergeTsAuto','saveLog','saveRemember','saveDupLog','autoUndo','askPut','urgentPut','improvePut','insHoldPut','insHoldSave','aclRerun','autoOk','guardSave','saveBump','saveJudge','aclCompareOne','stateWrite'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 · saveLog · aclRerun · aclCompareOne …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  const nl=(k)=>{ const a=A[k].split('\n'), b=B[k].split('\n'); return {add:b.filter(l=>a.indexOf(l)<0), del:a.filter(l=>b.indexOf(l)<0)}; };
  { const d=nl('ivRow'); ok(d.add.length===1&&d.del.length===1&&/acl:aclOf\(iv\)/.test(d.add[0])&&d.add[0]===d.del[0].replace(/acl:\(S\.aclLocal&&S\.aclLocal\[iv\]\)\|\|\(S\.acl&&S\.acl\.by\[iv\]\?\{result:S\.acl\.by\[iv\], runId:S\.acl\.runId\}:null\)/,'acl:aclOf(iv)'),'ivRow = 결과 고르기 1 곳 → aclOf (그 밖 그대로)',d); }
  { const d=nl('todoExtraOf'); ok(d.add.length===2&&d.add.every(l=>/aclOf\(iv\)/.test(l))&&d.del.length===2,'todoExtraOf = 결과 고르기 2 곳 → aclOf',d); }
  { const d=nl('todoExtra'); ok(d.add.length===2&&d.add.every(l=>/ev:'(si|acl)'/.test(l))&&d.add.map(l=>l.replace(/, ev:'(si|acl)'/,'').replace(/ · v0\.49\.4\.2 \(R24H2\): ev = 押すと 根拠/,'')).join('\n')===d.del.join('\n'),'todoExtra = 두 줄에 ev 만 더함 (문구 · 이유 · 동작 그대로)',d); }
  ok(!HG.test(JSON.stringify(DOC.V4942,(k,v)=>v instanceof RegExp?String(v):v)),'V4942 글자 한글 0 (K4)'); }
else ok(false,'git 기록 없음 (f091bad)');

/* ── 가짜 _READ 요구사항 표 (실제 꼴 · 값은 가짜) ── */
const Q46='2/ FULL SET (3/3) OF ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILL OF LADING, MADE OUT TO THE ORDER OF SAMPLE BANK FOR TEST TRADE, TEST BRANCH, MARKED FREIGHT PREPAID AND NOTIFY THE APPLICANT.';
const REQ={clauses:[{key:':20',sec:'TAG',label:'DOCUMENTARY CREDIT NUMBER',quote:'TESTLC001',rows:['R002']},{key:':44F',sec:'TAG',quote:'SAMPLE PORT, VIETNAM',rows:['R016']},{key:':44C',sec:'TAG',quote:'JAN 15, 2027',rows:['R018']},
  {key:'46A-1',sec:'46A',quote:'1/ SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS.',rows:['R030']},{key:'46A-2',sec:'46A',quote:Q46,rows:['R032','R033']},{key:'47A-3',sec:'47A',quote:'3/ ALL DOCUMENTS MUST SHOW L/C NUMBER AND DATE.',rows:['R050']}],
  rows:[{source:':20',topic:'tag:20',id:'R002'},{source:':44F',topic:'tag:44F',id:'R016'},{source:':44C',topic:'tag:44C',id:'R018'},{source:'46A-2',topic:'count:BL',id:'R032'},{source:'46A-2',topic:'bl_consignee',id:'R033'}]};
const it=(key,label,st,exp,act)=>({key,label,group:'L/C',status:st,expected:exp,actual:act});
const WANT='SAMPLE BANK FOR TEST TRADE, TEST BRANCH';

console.log('L/C 원문 (lcClauseOf) — _READ 요구사항 표 · 자르지 않음');
{ eq(DOC.lcClauseOf(REQ,'lc:consignee_acl',WANT),{src:'46A-2',text:Q46},'ACL Consignee → 46A-2 문장 전부');
  eq(DOC.lcClauseOf(REQ,'lc:consignee',WANT),{src:'46A-2',text:Q46},'S/I Consignee → 46A-2 문장 전부');
  eq(DOC.lcClauseOf(REQ,'lc:pod','SAMPLE PORT, VIETNAM'),{src:'44F',text:'SAMPLE PORT, VIETNAM'},'揚地 → 44F');
  eq(DOC.lcClauseOf(REQ,'lc:shipment','2027-01-15'),{src:'44C',text:'JAN 15, 2027'},'船積期限 → 44C (값 꼴이 달라도 표로)');
  eq(DOC.lcClauseOf(REQ,'lc:other','L/C NUMBER AND DATE'),{src:'47A-3',text:'3/ ALL DOCUMENTS MUST SHOW L/C NUMBER AND DATE.'},'표에 topic 없음 → L/C 값이 들어 있는 문장 (47A-3)');
  eq(DOC.lcClauseOf(REQ,'lc:other','ZZZ'),null,'못 찾음 = null (짧은 값 · 없는 값)'); eq(DOC.lcClauseOf(null,'lc:consignee',WANT),null,'요구사항 표 없음 = null'); eq(DOC.lcClauseOf({},'lc:consignee',WANT),null,'clauses 없음 = null'); }

console.log('(c) (d) 결과의 파일이 폴더에 있는가 (aclFileGone · aclResPick)');
const WIP='古紙/-. 古紙書類/▲ 書類作成中', IV='TST2612-01', FP=WIP+'/'+IV;
const FO={path:FP, files:[{name:IV+'_ACL.pdf'},{name:IV+'_ED.pdf'},{name:IV+'_IV.pdf',sub:'通関'}], subs:['OLD','通関','PHOTO']};
const rREV={file:FP+'/'+IV+'_ACL_REV.pdf', items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','DIFF',WANT,'PT SAMPLE OTHER')]}, r1={file:FP+'/'+IV+'_ACL.pdf', items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','MATCH',WANT,'TO THE ORDER OF '+WANT)]};
{ ok(DOC.aclFileGone(rREV,FO)===true,'(c) REV 가 폴더에 없음 (OLD 로 옮김) = 없음'); ok(DOC.aclFileGone(r1,FO)===false,'(d) 初版 있음');
  ok(DOC.aclFileGone({file:FP+'/'+IV.toLowerCase()+'_acl.pdf'},FO)===false,'대소문자 무시 (SharePoint 와 같음)');
  ok(DOC.aclFileGone({file:FP+'/通関/'+IV+'_IV.pdf'},FO)===false&&DOC.aclFileGone({file:FP+'/通関/'+IV+'_X.pdf'},FO)===true,'읽은 하위 폴더 (通関) 안 = 그 안에서 봄');
  ok(DOC.aclFileGone({file:FP+'/PHOTO/a.pdf'},FO)===false,'안 읽은 하위 폴더 = 모름 → 그대로 씀');
  ok(DOC.aclFileGone(rREV,undefined)===false&&DOC.aclFileGone(rREV,'missing')===false&&DOC.aclFileGone(rREV,{error:'x'})===false,'폴더를 못 읽음 = 모름 → 그대로 씀 (지금과 같음)');
  ok(DOC.aclFileGone({},FO)===false&&DOC.aclFileGone(null,FO)===false,'file 없는 결과 = 그대로');
  ok(DOC.aclFileGone({file:'古紙/_OLD_DOC/2026/'+IV+'/'+IV+'_ACL.pdf'},FO)===false,'폴더가 _OLD_DOC 로 가도 (마지막 이름 같음) 파일 있으면 = 있음');
  eq(DOC.aclResPick([rREV,r1],FO),{i:1,gone:[0]},'(c) 새 결과 (REV) 의 파일 없음 → 남은 初版 결과');
  eq(DOC.aclResPick([r1,rREV],FO),{i:0,gone:[]},'(d) 새 결과의 파일 있음 → 지금처럼 새 결과');
  eq(DOC.aclResPick([rREV],FO),{i:-1,gone:[0]},'(c) 남은 결과 없음 → -1 (화면이 다시 대조)');
  eq(DOC.aclResPick([null,r1],FO),{i:1,gone:[]},'null 건너뜀');
  eq(DOC.aclLcDiffs(DOC.aclResPick([rREV,r1],FO).i===1?r1:rREV),[],'(c) 고른 결과 = 「ACL が L/C と違う」 0'); }

console.log('(a) (b) 근거 3 칸 (evBlocks · evHtml)');
{ const dA=DOC.aclLcDiffs(rREV), bA=DOC.evBlocks('acl',dA,{req:REQ,lcNo:'TESTLC001',file:IV+'_ACL_REV.pdf',fileAt:'2026-12-08T03:59:19Z',from:'SAMPLE FORWARDER'});
  eq(bA.length,1,'ACL 차이 1 → 칸 1 묶음');
  eq(bA[0].lcSrc,'L/C TESTLC001 · 46A-2','출처 「L/C {번호} · 46A-2」'); eq(bA[0].lcText,Q46,'(a) L/C 원문 = 문장 전부 (자르지 않음)');
  eq(bA[0].docHead,'ACL（'+IV+'_ACL_REV.pdf · 12/08 受取 · SAMPLE FORWARDER）','(a) ACL（파일 이름 · 받은 날 (日本時間) · 보낸 곳）'); eq(bA[0].docText,'PT SAMPLE OTHER','서류 값 전부');
  const hA=DOC.evHtml('acl',IV,bA,{ctId:'CT1',aclUrl:'https://example.test/sp/a.pdf'});
  ok(hA.indexOf(Q46.replace(/&/g,'&amp;'))>=0,'(a) 화면 글에 L/C 원문 전부'); ok(hA.indexOf(IV+'_ACL_REV.pdf')>=0&&hA.indexOf('12/08 受取')>=0,'(a) 서류 이름 · 날짜');
  ok(/class="av-hl">PT<\/span>/.test(hA)&&/class="av-hl">OTHER<\/span>/.test(hA)&&!/class="av-hl">SAMPLE<\/span>/.test(hA),'③ 다른 곳 = 빨강 (wordDiffTable · av-hl 재사용)');
  const btn=h=>[...h.matchAll(/<button class="dt-btn ghost" (data-ev(?:lc|si|acl))="[^"]*"( disabled)?>([^<]*)<\/button>/g)].map(m=>[m[1],m[3],!m[2]]);
  eq(btn(hA),[['data-evlc','L/C を開く',true],['data-evacl','ACL を開く',true]],'(a)(b) ACL 줄 → 버튼 2 개 「L/C を開く」 · 「ACL を開く」');
  ok(/<button class="dt-btn" data-close>閉じる<\/button>/.test(hA),'閉じる');
  const rSI={sino:1, items:[it('lc:consignee','Consignee (S/I ↔ L/C)','DIFF',WANT,'TO ORDER OF SAMPLE BANK')]}, bS=DOC.evBlocks('si',DOC.siLcDiffs(rSI),{req:REQ,lcNo:'TESTLC001',sino:rSI.sino});
  eq(bS[0].docHead,'S/I（COMPASS sino 1）','S/I（COMPASS sino n）'); eq(bS[0].lcText,Q46,'S/I 줄도 L/C 원문 전부');
  const hS=DOC.evHtml('si',IV,bS,{ctId:'CT1'}); eq(btn(hS),[['data-evlc','L/C を開く',true],['data-evsi','S/I を開く',true]],'(b) S/I 줄 → 「L/C を開く」 · 「S/I を開く」');
  const bU=DOC.evBlocks('si',DOC.siLcDiffs(rSI),{req:null,lcNo:'TESTLC001',sino:1}); ok(bU[0].lcUnk&&bU[0].lcText===WANT&&DOC.evHtml('si',IV,bU,{ctId:'CT1'}).indexOf(DOC.V4942.LC_UNK)>=0,'L/C 원문 자리 모름 = 「分かりません」 + 대조 값 (꾸미지 않음)');
  const hN=DOC.evHtml('acl',IV,[],{}); ok(hN.indexOf(DOC.V4942.NONE)>=0&&btn(hN).every(b=>!b[2]),'차이 없음 = 「今は違いがありません」 · 버튼 못 누름');
  ok(DOC.evHtml('si',IV,[],{loading:true}).indexOf(DOC.V4942.LOADING)>=0,'읽는 중');
  const bX=DOC.evBlocks('acl',dA,{}); ok(/送り元 不明/.test(bX[0].docHead)&&/ · — 受取/.test(bX[0].docHead)&&bX[0].lcSrc==='L/C —','모르는 값 = 「—」 · 「送り元 不明」',bX[0]);
  [hA,hS,hN].forEach((h,i)=>{ const t=h.replace(/<[^>]+>/g,' '); ok(!HG.test(t),'K4 한글 0 ('+i+')'); ok(!K3.test(t),'K3 내부 글자 0 ('+i+')',t.match(K3)); });
  ok(!/<script|<img|<b>/i.test(DOC.evHtml('si',IV,DOC.evBlocks('si',[{key:'lc:x',label:'<img onerror=x>',lc:'<script>',si:'"><b>'}],{}),{})),'K5 값은 이스케이프 (HTML 끼어들기 0)'); }

console.log('todoExtra — 줄에 ev (나머지는 v0.49.4.1 그대로)');
{ const now=Date.parse('2026-12-08T03:00:00Z'), xs={iv:'TEST2699-01', siLc:DOC.siLcDiffs({items:[it('lc:consignee','Consignee (S/I ↔ L/C)','DIFF','A','B')]}), aclLc:DOC.aclLcDiffs(rREV)};
  const a=DOC.todoExtra(xs,now); eq(a.map(r=>r.ev||''),['si','acl'],'S/I 줄 ev=si · ACL 줄 ev=acl');
  if(DOC0){ const b=DOC0.todoExtra(xs,now); eq(a.map(r=>{ const o=Object.assign({},r); delete o.ev; return o; }),b,'ev 를 빼면 v0.49.4.1 과 같음 (문구 · 이유 · 동작 · 그룹)'); }
  ok(!DOC.todoExtra({iv:'TEST2699-01', blDateFix:{b:'2026-12-01',c:'2026-12-02'}},now).some(r=>r.ev),'다른 줄 = ev 없음'); }

/* ── 화면 (가짜 세계 · jsdom) ── */
console.log('화면 — 가짜 세계 (첫 Invoice · 결과 2 개 · REV 는 OLD 로 옮겨짐)');
const ACLD='古紙/-. AI 活用/D-00/doc_tool/acl';
const W0=X.world(), IVW=W0.bookings[0].cr49f_invoice_no, FW=WIP+'/'+IVW;
const mkW=(revThere)=>{ const W=X.world(); const f=n=>({id:'i'+n.replace(/\W/g,''),name:n,file:{},size:10,lastModifiedDateTime:'2026-12-08T03:59:21Z',webUrl:'https://example.test/sp/'+encodeURIComponent(n)});
  W.sp[ACLD]=[f(IVW+'_20261203-071134.json'),f(IVW+'_20261208-035921.json')];
  W.content[ACLD+'/'+IVW+'_20261208-035921.json']=JSON.stringify({invoice:IVW,file:FW+'/'+IVW+'_ACL REV.pdf',fileModified:'2026-12-08T03:59:19Z',aclVersion:'REV',verdict:'相違あり',at:'2026-12-08T03:59:21Z',sino:1,meta:{forwarderCompany:'SAMPLE FORWARDER'},items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','DIFF',WANT,'PT SAMPLE OTHER')]});
  W.content[ACLD+'/'+IVW+'_20261203-071134.json']=JSON.stringify({invoice:IVW,file:FW+'/'+IVW+'_ACL.pdf',fileModified:'2026-12-03T07:09:17Z',aclVersion:'初版',verdict:'相違あり',at:'2026-12-03T07:11:34Z',sino:1,meta:{forwarderCompany:'SAMPLE FORWARDER'},items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','MATCH',WANT,'TO THE ORDER OF '+WANT),it('lc:consignee','Consignee (S/I ↔ L/C)','DIFF',WANT,'TO ORDER OF SAMPLE BANK')]});
  if(revThere) W.sp[FW].push(f(IVW+'_ACL REV.pdf')); else { W.sp[FW].push({id:'dOLD',name:'OLD',folder:{childCount:1},webUrl:'https://example.test/sp/OLD'}); W.sp[FW+'/OLD']=[f(IVW+'_ACL REV_誤保存.pdf')]; }
  const rd=JSON.parse(W.content['古紙/LC/_READ/LRS-2611AA1.json']); rd.schema='lc_read/2'; rd.doc_requirements=REQ; W.content['古紙/LC/_READ/LRS-2611AA1.json']=JSON.stringify(rd);
  return W; };
const rowsOf=w=>w.eval('JSON.stringify(todoRows().filter(r=>r.iv==='+JSON.stringify(IVW)+').map(r=>({what:r.what, ev:r.ev||""})))');
const ready=async w=>{ await X.until(()=>w.eval('S.bk.length>0&&!!S.aclLocal&&Object.keys(S.aclLocal).length>0&&S.folders['+JSON.stringify(IVW)+']&&typeof S.folders['+JSON.stringify(IVW)+']==="object"'),20000).catch(()=>{}); };
{ const W=mkW(false); const w=await X.page(W,{first:true, email:'boss@example.test', ls:{doc_tool_who:'all'}}); await ready(w);
  ok(w.eval('!!(S.aclLocal['+JSON.stringify(IVW)+']&&/REV/.test(S.aclLocal['+JSON.stringify(IVW)+'].result.file))'),'(준비) 가장 새 결과 = REV (지금은 OLD 로 옮겨짐)');
  rowsOf(w); await X.until(()=>w.eval('Array.isArray(S.aclOld['+JSON.stringify(IVW)+'])'),8000).catch(()=>{}); await X.sleep(200);
  const R1=JSON.parse(rowsOf(w));
  ok(!R1.some(r=>/^ACL が L\/C と違う/.test(r.what)),'(c) 화면: REV 파일 없음 → 「ACL が L/C と違う」 사라짐',R1);
  ok(R1.some(r=>/^S\/I が L\/C と違う/.test(r.what)&&r.ev==='si'),'(c) 화면: 남은 初版 결과를 씀 (그 결과의 S/I 줄)',R1);
  ok(w.eval('/_ACL\\.pdf$/.test(aclOf('+JSON.stringify(IVW)+').result.file)'),'(c) aclOf = 初版 결과 (상세 · 鎖 도 같은 것)');
  ok(w.eval('/_ACL\\.pdf$/.test(ivRow(S.bk.find(b=>b.cr49f_invoice_no==='+JSON.stringify(IVW)+')).x.acl.result.file)')!==false,'(c) 상세 (ivRow) 의 ACL 결과도 初版');
  /* 줄을 누름 → 근거 창 (표 · 왼쪽 목록 · 今日やること 모두 같은 data-ev) */
  w.eval("S.board='todo'; S.view='list'; renderTodo()");
  let el=w.document.querySelector('[data-ev="si"][data-eviv="'+IVW+'"]'); if(!el){ w.eval("S.board='main'; render()"); el=w.document.querySelector('[data-ev="si"][data-eviv="'+IVW+'"]'); }
  ok(!!el&&el.getAttribute('title')===DOC.V4942.TIP,'S/I 줄에 누르는 곳 (data-ev · title)');
  if(el){ el.dispatchEvent(new w.MouseEvent('click',{bubbles:true})); await X.until(()=>/v4942-ev/.test(w.document.getElementById('dtModalBox').innerHTML),8000).catch(()=>{});
    const box=w.document.getElementById('dtModalBox'), h=box.innerHTML, t=box.textContent;
    ok(!w.document.getElementById('dtModal').hidden&&h.indexOf(Q46.replace(/&/g,'&amp;'))>=0,'(a) 화면: 누르면 L/C 원문 전부 (46A-2)',t.slice(0,300));
    ok(t.indexOf('L/C TESTLC001 · 46A-2')>=0&&t.indexOf('S/I（COMPASS sino 1）')>=0,'(a) 출처 · S/I（COMPASS sino 1）');
    ok(/class="av-hl"/.test(h),'(a) 다른 곳 빨강');
    const bs=[...box.querySelectorAll('button')].map(b=>b.textContent); ok(bs.indexOf('L/C を開く')>=0&&bs.indexOf('S/I を開く')>=0&&bs.indexOf('ACL を開く')<0,'(b) S/I 줄 → 「L/C を開く」 · 「S/I を開く」',bs);
    ok(!HG.test(t),'K4 한글 0'); ok(!K3.test(t),'K3 내부 글자 0',t.match(K3)); ok(!/font-size:(?:[0-9]|1[01])(?:\.\d+)?px/.test(h),'K6 12 px 미만 0');
    const sib=box.querySelector('[data-evsi]'); sib.click(); await X.sleep(300); ok(w.document.getElementById('dtModal').hidden&&w.eval('S.cur&&S.cur.type')==='ct'&&w.eval('S.curTab')==='si','「S/I を開く」 = 창 닫고 계약 S/I 탭',{cur:w.eval('JSON.stringify(S.cur)'),tab:w.eval('S.curTab')}); }
  /* ACL 줄의 창 (S.aclLocal 에 직접 · 파일 있음) */
  w.eval("closeModal()"); await w.eval('evOpen('+JSON.stringify(IVW)+',"acl")').catch(e=>ok(false,'evOpen acl',String(e)));
  { const box=w.document.getElementById('dtModalBox'), bs=[...box.querySelectorAll('button')].map(b=>b.textContent); ok(box.textContent.indexOf(DOC.V4942.NONE)>=0,'(c) 初版 결과 = ACL ↔ L/C 차이 없음 → 「今は違いがありません」'); ok(bs.indexOf('ACL を開く')>=0,'(b) ACL 줄 → 「ACL を開く」 버튼',bs); }
  ok(W.writes.filter(x=>/PUT|POST|PATCH|DELETE/.test(x.method)&&decodeURIComponent(x.url).indexOf(ACLD)>=0).length===0,'결과 고르기 · 근거 창 = doc_tool/acl 쓰기 0 (읽기만)');
  ok(W.writes.filter(x=>/DELETE/.test(x.method)).length===0&&!(W.mailWrites||[]).length,'지우기 0 · 메일 · 下書き 0');
  w.close(); }

console.log('(d) 화면 — REV 파일이 폴더에 있음 = 지금과 같음');
{ const W=mkW(true); const w=await X.page(W,{first:true, email:'boss@example.test', ls:{doc_tool_who:'all'}}); await ready(w); rowsOf(w); await X.sleep(400);
  const R2=JSON.parse(rowsOf(w)); ok(R2.some(r=>/^ACL が L\/C と違う — 確認（Consignee 銀行）/.test(r.what)&&r.ev==='acl'),'(d) REV 결과 그대로 → 「ACL が L/C と違う」 줄 (ev=acl)',R2);
  ok(w.eval('S.aclOld['+JSON.stringify(IVW)+']')===undefined,'(d) 옛 결과를 읽으러 가지 않음 (지금과 같은 통신)');
  await w.eval('evOpen('+JSON.stringify(IVW)+',"acl")'); const box=w.document.getElementById('dtModalBox'), t=box.textContent, bs=[...box.querySelectorAll('button')];
  ok(t.indexOf('ACL（'+IVW+'_ACL REV.pdf · 12/08 受取 · SAMPLE FORWARDER）')>=0&&t.indexOf('PT SAMPLE OTHER')>=0,'(a) ACL 창: 파일 이름 · 받은 날 · 보낸 곳 · 값',t.slice(0,400));
  const ab=bs.find(b=>b.textContent==='ACL を開く'); ok(!!ab&&!ab.disabled&&ab.dataset.evacl==='https://example.test/sp/'+encodeURIComponent(IVW+'_ACL REV.pdf'),'(b) 「ACL を開く」 = 그 PDF',ab&&ab.dataset.evacl);
  ok(!HG.test(t)&&!K3.test(t),'K3 · K4');
  w.close(); }

console.log((fail?'❌':'✅')+' v4942 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
