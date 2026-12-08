/* v0.49.4.1 시험 (지시서 D-00 R24H) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v4941.js [html]
   保存の入口: ACL 의 Invoice = Booking No. 만 믿지 않음 — PDF 「Invoice No.」 칸 · 메일 件名 의 Invoice 와 갈리면 再確認 (자동 저장 0 · 후보 = 둘 다)
   다음 판 (REV) · コンテナ 0 본 겹침 = 再確認 / 왼쪽 목록: ACL ↔ L/C (key …_acl) = 「ACL が L/C と違う」 (S/I 줄 0) · 鎖 si@lc 에 _acl 0
   (a) Booking = A · Invoice No. = B · 件名 B → 再確認 (실제 PDF 문자 배치 고정본 · 번호는 가짜) (b) 셋 다 같음 = 지금과 같음 (c) REV · コンテナ 0 겹침 → 再確認 (d) 1 본 이상 = 지금과 같음
   (e) siLcDiffs 에 lc:consignee_acl 만 → S/I 줄 0 · ACL 줄 1 (f) lc:consignee (S/I) DIFF → S/I 줄 그대로 · K1 ~ K6 · 함수 비교 (v0.49.4 f252098 ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24h2').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.4.2 (R24H2): R24H2 바뀜 되돌린 꼴 */
const X=require('./fake'), R=require('./r24h'), ENG=require('./engine'), FX=require('./acl_fx/fixtures'), N=require('./acl_fx/fake_naccs'), PR=require('./acl_fx/pdfread');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','f252098:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.4\.1<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.4\.1'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.4.1 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.4 + R24H 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.4 f252098 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['renderInbox','saveCands','saveJudgeRow','saveProcess','siLcDiffs','todoExtra','todoExtraOf'],'바뀐 함수 = 保存の入口 판정 (saveCands · saveProcess · saveJudgeRow · renderInbox 의 고르기 표시) · 왼쪽 목록 (siLcDiffs · todoExtra · todoExtraOf) 만');
  eq(added,['aclCntrMiss','aclInvoiceNoAt','aclInvoiceNos','aclIvSplit','aclLcDiffs'],'새 함수 = aclInvoiceNoAt · aclInvoiceNos · aclIvSplit · aclCntrMiss · aclLcDiffs (판정 · 표시만)'); eq(gone,[],'없어진 함수 0');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','ptMergeTsAuto','saveLog','saveRemember','saveDupLog','autoUndo','askPut','urgentPut','improvePut','insHoldPut','insHoldSave','aclRerun','autoOk','guardSave','saveBump','saveJudge'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 (autoOk · saveDo) · saveLog · askPut …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  const d0=A.renderInbox.split('\n'), d1=B.renderInbox.split('\n'), nl=d1.filter(l=>d0.indexOf(l)<0);
  ok(nl.length===1&&/data-svsel/.test(nl[0])&&/r\.ivHand=!!s\.value;/.test(nl[0]),'renderInbox = Invoice 고르기 줄에 「人が選んだ」 표시 (ivHand) 1 곳만',nl);
  const sj0=A.saveJudgeRow.split('\n'), sj1=B.saveJudgeRow.split('\n'), sjn=sj1.filter(l=>sj0.indexOf(l)<0);
  ok(sjn.length===1&&/DOC\.aclCntrMiss/.test(sjn[0])&&/row\.res='再確認'/.test(sjn[0])&&sj0.every(l=>sj1.indexOf(l)>=0),'saveJudgeRow = コンテナ 안전장치 1 줄만 더함 (자동 저장 줄 그대로)',sjn);
  const sp0=A.saveProcess.split('\n'), sp1=B.saveProcess.split('\n'), spn=sp1.filter(l=>sp0.indexOf(l)<0), spg=sp0.filter(l=>sp1.indexOf(l)<0);
  ok(spn.length===2&&spg.length===1&&/pages:row\.pages/.test(spn[0])&&/C\.recheck&&!row\.kind\.doc/.test(spn[1]),'saveProcess = pdf 에 pages · 再確認 1 줄 (그 밖 그대로)',{spn,spg});
  ok(!HG.test(JSON.stringify(DOC.V4941,(k,v)=>v instanceof RegExp?String(v):v)),'V4941 글자 한글 0'); }
else ok(false,'git 기록 없음 (f252098)');

/* ── 실제 PDF 문자 배치 고정본 — 12/03 의 잘못된 仮ACL (NACCS · 2 쪽 「Invoice No.」) 의 좌표 · 문자 순서 그대로 · 번호는 가짜 ── */
const IVA='TST2612-01', IVB='TST2611-07', BKA='269914912', BKB='AMP2699001';
const realPages=(bk,inv,cn)=>[
  {page:1, w:595.3, items:[{s:'Booking No.',x:355.8,y:776.6,w:45.2},{s:bk,x:355.9,y:766.4,w:41.6},{s:'Container No.',x:48.1,y:96.4,w:50},{s:cn[0],x:53.6,y:86.6,w:46}]},
  {page:2, w:595.3, items:[{s:'Invoice No.',x:37.7,y:697.8,w:45.3},{s:"Shipper's Mail Address",x:37.7,y:751.8,w:80},{s:bk,x:459.5,y:794.2,w:41.6},{s:'【 仮登録】ＡＣＬ情報（コンテナ船本情報）（ＳＡＴ１３５）（つづき）',x:150,y:815,w:200},
    {s:'2 / 3',x:536.6,y:805.3,w:20},{s:"Shipper's Section Code",x:37.7,y:669.4,w:90.7},{s:inv,x:37.8,y:684.6,w:41.6},{s:'Booking No.',x:404.5,y:794.6,w:45.3},{s:'Nvocc Code And Booking No. For House Loading',x:37.7,y:309.2,w:181.4}]},
  {page:3, w:595.3, items:cn.slice(1).map((c,i)=>({s:c,x:53.6,y:742.4-57.7*i,w:46}))}];
const textOf=P=>P.map(p=>p.items.map(i=>i.s).join(' ')).join('\n');
const pdfOf=(bk,inv,cn)=>{ const P=realPages(bk,inv,cn), t=textOf(P); return {booking:bk, cntrs:cn.concat(t.toUpperCase().match(/\b[A-Z]{4}\d{7}\b/g)||[]), text:t, pages:P}; };
const CA=['TSTU2699001','TSTU2699002','TSTU2699003','TSTU2699004'], CB=['TSTU2699101','TSTU2699102','TSTU2699103','TSTU2699104'];
const ships=[{iv:IVA, bkg:BKA, bl:'', cntrs:CA},{iv:IVB, bkg:BKB, bl:'', cntrs:CB},{iv:'TST2611-01', bkg:'TESTBK777', bl:'', cntrs:[]}];
const SPLIT='PDF の Booking No. は '+IVA+' の番号 · Invoice No. / 件名は '+IVB+' — 乙仲の打ち間違いかも。乙仲に確認';

console.log('Invoice No. 칸 읽기 (aclInvoiceNoAt · aclInvoiceNos)');
{ const P=realPages(BKA,IVB,CB); eq(DOC.aclInvoiceNoAt(P),[IVB],'라벨 바로 아래 값 (y 697.8 → 684.6) · 아래 다른 라벨 (Shipper\'s Section Code) 은 안 봄');
  ok(textOf(P).indexOf('Invoice No. Shipper')>=0,'(고정본) 문자 순서 = 실제처럼 라벨 뒤에 값이 안 옴 (문자만 보면 못 읽음)');
  eq(DOC.aclInvoiceNos(textOf(P),ships.map(s=>s.iv),P),[IVB],'① 칸의 값'); eq(DOC.aclInvoiceNos(textOf(P),ships.map(s=>s.iv)),[IVB],'③ 좌표 없음 = 문자 안의 당사 Invoice');
  eq(DOC.aclInvoiceNos('INVOICE NO. TST2611-01 MARKS '+IVA,ships.map(s=>s.iv)),['TST2611-01'],'② 라벨 뒤 80 자 안의 번호');
  eq(DOC.aclInvoiceNos('INVOICE NO. ZZZ2611-01',ships.map(s=>s.iv)),[],'당사 Invoice 가 아닌 번호 = 0');
  eq(DOC.aclInvoiceNoAt([{items:[{s:'Invoice No.',x:37.7,y:697.8},{s:'-',x:37.8,y:684.6}]}]),[],'빈 칸 (-) = 0'); eq(DOC.aclInvoiceNoAt(null),[],'null 안전'); }

console.log('(a) Booking = A · Invoice No. = B · 件名 B → 再確認 (후보 = 둘 다)');
{ const C=DOC.saveCands(ships, pdfOf(BKA,IVB,CB), {name:'仮ACL.pdf', subject:'通関書類送付_'+IVB+' · BKG#'+BKB});
  eq(C.cands,[IVA,IVB],'후보 = Booking 의 A · Invoice No. 의 B (사람이 고름)'); eq(C.why,['PDF の Booking No.','PDF の Invoice No.'],'이유');
  eq(C.recheck,SPLIT,'why = 지시서 문구 그대로');
  const row={res:'再確認', iv:'', target:'', cands:C.cands, name:'仮ACL.pdf', subject:'通関書類送付_'+IVB, kind:{key:'ACL', ok:true}};
  ok(DOC.SAVE_RULES.OPEN_RE.test('再確認')&&!DOC.autoOk(row),'再確認 = 열어서 보임 · 자동 저장 0 (autoOk false)');
  ok(DOC.SAVE_RULES.REMEMBER.indexOf('再確認')<0,'再確認 = 기억 안 함 (다음에 또 보임)');
  if(DOC0) eq(DOC0.saveCands(ships, pdfOf(BKA,IVB,CB), {name:'仮ACL.pdf', subject:'通関書類送付_'+IVB}).cands,[IVA],'(v0.49.4 = Booking 만 → A 하나로 정해졌음 — 이번에 고친 것)');
  const C2=DOC.saveCands(ships, pdfOf(BKA,IVB,CB), {name:'仮ACL.pdf', subject:'ACL'}); ok(C2.recheck===SPLIT&&C2.cands.length===2,'件名에 번호 없음 + Invoice No. = B → 再確認');
  const C3=DOC.saveCands(ships, pdfOf(BKA,IVA,CA), {name:'仮ACL.pdf', subject:'通関書類送付_'+IVB}); ok(C3.recheck===SPLIT&&C3.why[1]==='件名の Invoice 番号','Invoice No. = A · 件名만 B → 再確認 (이유 = 件名)',C3);
  const C4=DOC.saveCands(ships, pdfOf(BKA,IVB,CB), {name:'仮ACL.pdf', subject:'通関書類送付_'+IVB, prefer:IVA}); ok(C4.recheck===SPLIT&&C4.cands[0]===IVA,'置いた 화면 Invoice 가 있어도 再確認 그대로');
  const D=DOC.saveCands(ships, pdfOf(BKA,IVB,CB), {name:IVB+'_IV.pdf', subject:IVB, doc:true}); ok(!D.recheck,'서류 (FD · IV · PL · hint.doc) = 지금과 같음 (이번 대상 아님)'); }

console.log('(b) 셋 다 같음 / 단서 없음 = 지금과 같음');
{ const cases=[[pdfOf(BKA,IVA,CA),{name:'仮ACL.pdf', subject:'通関書類送付_'+IVA+' · BKG#'+BKA}],[pdfOf(BKA,'-',CA),{name:'ACL.pdf', subject:'ACL'}],[pdfOf(BKA,IVA,CA),{name:'ACL.pdf', subject:''}],[{booking:'',cntrs:CB,text:''},{name:'x.pdf'}],[{booking:'',cntrs:[],text:''},{name:IVB+'_ACL.pdf'}],[pdfOf('TESTBK777','ZZZ2611-01',[]),{name:'a.pdf',subject:'ZZZ2611-01'}]];
  cases.forEach(([p,h],i)=>{ const C=DOC.saveCands(ships,p,h); ok(!C.recheck,'('+i+') 再確認 아님',C); if(DOC0) eq(C,DOC0.saveCands(ships,p,h),'('+i+') v0.49.4 와 같은 결과'); });
  const two=[{iv:IVA,bkg:BKA},{iv:'TST2611-02',bkg:BKA}]; const C=DOC.saveCands(two,pdfOf(BKA,IVA,CA),{subject:IVA}); ok(!C.recheck&&C.cands.length===2,'Booking 하나에 Invoice 2 개 (둘 다 Booking 후보) = 지금처럼 고르기 · 再確認 아님'); }

console.log('(c) (d) 다음 판 · コンテナ');
{ ok(DOC.aclCntrMiss(CA,CB)===true,'(c) コンテナ 0 본 겹침 → true'); ok(DOC.aclCntrMiss(CA,[CB[0],CA[2]])===false,'(d) 1 본 겹침 → false');
  ok(DOC.aclCntrMiss(['tstu-2699001'],['TSTU2699001'])===false,'대소문자 · 기호 무시'); ok(DOC.aclCntrMiss([],CB)===false&&DOC.aclCntrMiss(CA,[])===false&&DOC.aclCntrMiss(null,null)===false,'한쪽이라도 모름 = false (지금과 같음)');
  eq(DOC.V4941.CNTR,'コンテナが 1 本も合わない — 別の船積みの ACL？','why = 지시서 문구'); }

console.log('(e) (f) 왼쪽 목록 — ACL ↔ L/C 와 S/I ↔ L/C');
const it=(key,label,st,exp,act)=>({key,label,group:'L/C',status:st,expected:exp,actual:act});
const RACL={items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','DIFF','SAMPLE BANK TOKYO BRANCH','TO ORDER OF OTHER BANK'),it('lc:notify','Notify Party','MATCH','A','A')]};
const RSI={items:[it('lc:consignee','Consignee (S/I ↔ L/C)','DIFF','TO ORDER OF SAMPLE BANK','TO ORDER')]};
const RBOTH={items:RACL.items.concat(RSI.items)};
{ eq(DOC.siLcDiffs(RACL),[],'(e) lc:consignee_acl 만 → siLcDiffs 0 (S/I 줄 0)');
  eq(DOC.aclLcDiffs(RACL),[{key:'lc:consignee_acl',label:'Consignee 銀行',lc:'SAMPLE BANK TOKYO BRANCH',acl:'TO ORDER OF OTHER BANK'}],'(e) aclLcDiffs 1 · 라벨 「Consignee 銀行」');
  if(DOC0){ eq(DOC.siLcDiffs(RSI),DOC0.siLcDiffs(RSI),'(f) lc:consignee (S/I) → siLcDiffs 지금과 같음'); eq(DOC.siLcDiffs(RBOTH),DOC0.siLcDiffs(RSI),'(f) 둘 다 있을 때 S/I 쪽만'); ok(DOC0.siLcDiffs(RACL).length===1,'(v0.49.4 = _acl 도 S/I 줄로 냈음 — 고친 것)'); }
  eq(DOC.aclLcDiffs(RSI),[],'S/I ↔ L/C 는 ACL 줄에 안 들어감');
  eq(DOC.aclLcDiffs({items:[Object.assign(it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','DIFF','a','b'),{allowed:true})]}),[],'許容 (allowed) = 0');
  eq(DOC.aclLcDiffs({items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','READ_CHECK','a','')]}),[],'읽기 확인 (READ_CHECK) = 0 (相違만)');
  const rows=x=>DOC.todoExtra(Object.assign({iv:'TEST2699-01'},x), Date.parse('2026-12-08T03:00:00Z'));
  const ra=rows({aclLc:DOC.aclLcDiffs(RACL), siLc:DOC.siLcDiffs(RACL)});
  ok(!ra.some(r=>/S\/I が L\/C と違う/.test(r.what)),'(e) S/I 줄 0',ra.map(r=>r.what));
  const a=ra.filter(r=>/^ACL が L\/C と違う — 確認/.test(r.what)); ok(a.length===1,'(e) ACL 줄 1',ra.map(r=>r.what));
  if(a[0]){ eq(a[0].what,'ACL が L/C と違う — 確認（Consignee 銀行）','줄 문구'); eq(a[0].why,'Consignee 銀行: ACL 「TO ORDER OF OTHER BANK」 · L/C 「SAMPLE BANK TOKYO BRANCH」','이유 칸 = ACL 「…」 · L/C 「…」');
    ok(a[0].red===true&&JSON.stringify(a[0].action)===JSON.stringify(DOC.TODO_RULES?DOC.TODO_RULES.ACTION.acl:['ACL 照合','acl'])&&a[0].gkey==='acl','빨강 · 동작 = ACL 탭 (ACL 照合) · 그룹 ACL 確認',a[0]);
    ok(!HG.test(a[0].what+a[0].why),'K4 한글 0'); ok(!K3.test(a[0].what+a[0].why),'K3 내부 글자 0'); }
  const rs=rows({siLc:DOC.siLcDiffs(RSI)}); if(DOC0){ eq(rs,DOC0.todoExtra({iv:'TEST2699-01',siLc:DOC0.siLcDiffs(RSI)}, Date.parse('2026-12-08T03:00:00Z')),'(f) S/I 줄 = v0.49.4 와 같음 (문구 · 이유 · 동작)'); }
  ok(rs.some(r=>/^S\/I が L\/C と違う — 確認（Consignee）/.test(r.what))&&!rs.some(r=>/^ACL が/.test(r.what)),'(f) S/I 줄 그대로 · ACL 줄 0',rs.map(r=>r.what));
  const rb=rows({aclLc:DOC.aclLcDiffs(RBOTH), siLc:DOC.siLcDiffs(RBOTH)}); ok(rb.filter(r=>/^S\/I が/.test(r.what)).length===1&&rb.filter(r=>/^ACL が/.test(r.what)).length===1,'둘 다 = S/I 줄 1 + ACL 줄 1');
  ok(!rows({}).some(r=>/^ACL が/.test(r.what)),'없음 = 줄 0');
  const many={items:[it('lc:consignee_acl','Consignee 銀行 (ACL ↔ L/C)','DIFF','a','b'),it('lc:notify_acl','Notify (ACL ↔ L/C)','DIFF','c','d')]}; const rm=rows({aclLc:DOC.aclLcDiffs(many)}).find(r=>/^ACL が/.test(r.what)); ok(rm&&/（Consignee 銀行 · Notify）/.test(rm.what)&&/ · ほか 1$/.test(rm.why),'여럿 = 라벨 · 「ほか n」',rm); }

console.log('鎖 si@lc 에 _acl 0 (siLcDiffs 를 그대로 씀)');
{ const B=HTML.slice(HTML.indexOf("const d=DOC.siLcDiffs(res), ch=S.chain"), HTML.indexOf("const d=DOC.siLcDiffs(res), ch=S.chain")+600); ok(/chainUpdate\(r\.iv,'si@lc', d\.map\(/.test(B),'鎖 si@lc = siLcDiffs (= _acl 빠짐 · 鎖 쪽 코드 바뀜 0)');
  ok(DOC.siLcDiffs(RACL).length===0&&DOC.chainAclItems,'ACL ↔ L/C 는 ACL 열 (chainAclItems) 에만'); }

/* ── 화면 (가짜 세계 · jsdom) — 保存の入口 에 PDF 를 넣고 판정 (保存 0) ── */
console.log('화면 — 保存の入口 (가짜 NACCS PDF · 자동 저장 켬)');
const E=ENG.engine(HTML); DOC.useAclEngine(E);
const cpx=FX.compass(1), base=FX.perfectSpec(E,cpx);
const mk=async(bk,inv,cn)=>{ const s=JSON.parse(JSON.stringify(base)); s.fields.booking=[bk]; s.invoice=inv; s.rows=s.rows.slice(0,1); s.rows[0].container=cn; FX.retotal(s); return Buffer.from(await N.build(s)); };
const WIP='古紙/-. 古紙書類/▲ 書類作成中', BKW=X.world().bookings, WA=BKW[0].cr49f_invoice_no, WB=BKW[2].cr49f_invoice_no;   /* 가짜 세계의 번호 (fake.js · TESTBK1 · TESTBK3) */
{ const W=X.world(); W.itemBytes={}; W.attBytes={};
  const f0=W.sp[WIP+'/'+WA].find(x=>x.name===WA+'_ACL.pdf'); W.itemBytes[f0.id]=await mk('TESTBK1',WA,'TSTU0000001');
  W.sp[WIP+'/'+WB].filter(x=>/_ACL/.test(x.name)).forEach(async x=>{ W.itemBytes[x.id]=await mk('TESTBK3',WB,'TSTU0000301'); });
  const w=await X.page(W,{init:ww=>{ ww.pdfjsLib=PR.pdfjsForWindow(); }, html:HFILE, first:true, email:'boss@example.test', ls:{doc_tool_who:'all', doc_tool_save_auto:'1'}}); w.pdfjsLib=PR.pdfjsForWindow();
  await X.until(()=>w.eval('typeof saveProcess==="function"'),8000).catch(()=>{});
  await w.eval('loadAclEngine()').catch(()=>{}); await X.until(()=>!!w.eval('S.aclE'),15000).catch(()=>{});
  ok(!!w.eval('S.aclE'),'(준비) ACL 엔진');
  w.eval("TODO.cntr=TODO.cntr||{}; S.bk.forEach(b=>{ if(DOC.up(b.cr49f_invoice_no)==="+JSON.stringify(WA)+") TODO.cntr[b.cr49f_bookingid]=['TSTU0000001','TSTU0000002']; });");
  const w0=W.writes.length; let n=700;
  const run=async(name,subject,bytes)=>{ w.__O={src:'メール', name, attName:name, subject, mailId:'m'+n, at:new Date().toISOString(), id:++n}; w.__O.bytes=Uint8Array.from(bytes).buffer; w.eval('SAVE.rows.push(window.__O)'); await w.eval('saveProcess(window.__O)'); return w.__O; };
  const A=await run('仮ACL_'+WB+'.pdf','通関書類送付_'+WB+' · BKG#TESTBK3', await mk('TESTBK1',WB,'TSTU0000301'));
  ok(A.res==='再確認'&&A.msg==='PDF の Booking No. は '+WA+' の番号 · Invoice No. / 件名は '+WB+' — 乙仲の打ち間違いかも。乙仲に確認'&&JSON.stringify(A.cands)===JSON.stringify([WA,WB])&&!A.iv&&!A.target,'(a) 화면: 再確認 · why · 후보 둘 다 · 저장 이름 없음',{res:A.res,msg:A.msg,cands:A.cands,iv:A.iv});
  const Bq=await run('仮ACL_'+WA+'.pdf','通関書類送付_'+WA+' · BKG#TESTBK1', await mk('TESTBK1',WA,'TSTU0000002'));
  ok(Bq.res!=='再確認'&&Bq.iv===WA&&/版目|新規|保存済/.test(Bq.res),'(b)(d) 셋 다 같음 · コンテナ 1 본 겹침 = 지금처럼 (다음 판)',{res:Bq.res,msg:Bq.msg,iv:Bq.iv});
  await X.sleep(300);
  const w1=W.writes.length;
  const Cq=await run('仮ACL_'+WA+' 2.pdf','通関書類送付_'+WA+' · BKG#TESTBK1', await mk('TESTBK1',WA,'TSTU0000999'));
  ok(Cq.res==='再確認'&&Cq.msg.indexOf('コンテナが 1 本も合わない — 別の船積みの ACL？')===0&&!Cq.iv&&!Cq.target,'(c) 화면: 다음 판 · コンテナ 0 겹침 → 再確認',{res:Cq.res,msg:Cq.msg});
  ok(W.writes.slice(w1).filter(x=>/PUT|POST|PATCH|DELETE/.test(x.method)&&!/save_log|autosave/.test(decodeURIComponent(x.url))).length===0,'(c) 再確認 = Invoice 폴더 쓰기 0',W.writes.slice(w1).map(x=>x.method+' '+decodeURIComponent(x.url)).slice(0,3));
  ok(W.writes.slice(w0).filter(x=>decodeURIComponent(x.url).indexOf('/'+WB+'/')>=0||(/PUT/.test(x.method)&&decodeURIComponent(x.url).indexOf(WA+'_ACL_REV2')>=0)).length===0,'(a)(c) 자동 저장 0 (NBB 폴더 · REV2 쓰기 0)',W.writes.slice(w0).map(x=>x.method+' '+decodeURIComponent(x.url)));
  /* 사람이 고름 = 그대로 판정 (コンテナ 안전장치는 사람이 고른 Invoice 에는 안 걸림) */
  w.eval("renderInbox()"); w.eval("SAVE.showRest=true; renderInbox()"); const sel=w.document.querySelector('[data-svsel="'+Cq.id+'"]'); ok(!!sel&&[...sel.options].some(o=>o.textContent===WA),'再確認 줄 = Invoice 고르기 칸 (후보) 있음');
  w.eval("SAVE.rows.find(r=>r.id==="+A.id+").res"); const rowEl=[...w.document.querySelectorAll('#dtInbox .sv-row')].map(r=>r.textContent).find(t=>/乙仲の打ち間違いかも/.test(t)); ok(!!rowEl,'(a) 줄에 why 보임');
  if(rowEl){ ok(!HG.test(rowEl),'K4 한글 0'); ok(!K3.test(rowEl),'K3 내부 글자 0'); }
  const box=w.document.getElementById('dtInbox'); ok(!!box&&!/font-size:(?:[0-9]|1[01])(?:\.\d+)?px/.test(box.innerHTML),'K6 12 px 미만 0');
  if(sel){ sel.value=WA; sel.dispatchEvent(new w.Event('change')); await X.until(()=>{ const r=w.eval('SAVE.rows.find(r=>r.id==='+Cq.id+')'); return r&&r.res&&r.res!=='判断中…'&&r.res!==''; },8000).catch(()=>{}); await X.sleep(200);
    const r=w.eval('SAVE.rows.find(r=>r.id==='+Cq.id+')'); ok(r.ivHand===true&&/版目|保存済/.test(r.res)&&r.iv===WA,'사람이 고른 Invoice = 다음 판으로 판정 (안전장치 안 걸림)',{res:r.res,iv:r.iv,msg:r.msg}); }
  w.close(); }

console.log((fail?'❌':'✅')+' v4941 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
