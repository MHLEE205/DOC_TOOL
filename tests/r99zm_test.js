/* v0.49.6.114 시험 (지시서 D-00 R99ZM · 미츠나리 M-271 · REQ-72 · 결정 #120 · M-86 · #20 · #52 · #47) — 가짜 값만 (TESTBK · TSTU · EXAMPLE · SAMPLE) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.114 · 푸터 ✦ · r99zm 으로 되돌리면 v0.49.6.113 (e84f3da) 와 바이트 같음 · 바뀐 함수 = aclCompareOne · aclCompareFromPages · blCompareOne · 더한 함수 = drRead99ZM · aclFmt99ZM · 쓰기 함수 글자 그대로 · 使い方 m89
   (가) HEUNG-A 「B/L INSTRUCTIONS (Container Vessel Only)」 꼴 D/R (REV2 의 글자 위치 그대로 · 값 = 가짜 · r99zm_fx.json) = 相違 0 · 読取対象外 · 「AI で読み取る」 (scanNeed fmt OTHER) · COMPASS 조회 0 (옛 판 = DR 로 읽어 照合 재현)
   (나) NAHA D/R (acl_bench v24 와 같은 가짜 꼴) = 옛 판과 같은 답 (DR · 照合으로 감)
   (다) NACCS · SCAN · 乙仲様式 (OTHER) = 옛 판과 같은 답 · AI 판독이 있으면 그 값으로 照合
   (라) drRead99ZM — 강한 표시 (他の欄の見出しの字 · 同じ字 2 つ · コンテナ表 0) 1 개 또는 약한 표시 (見出しなし · 空 · 合計 空) 2 개 = 읽지 못함 · 약한 표시 1 개 = 앞과 같음 (R24F (e)) · 読める D/R = ok · 실제 기록 14 건 (토르 대조) 과 같은 규칙
   (마) aclCompareFromPages · blCompareOne (ACL 참고) 도 같은 길
   OLDCODE=1 node r99zm_test.js = 옛 판 (e84f3da) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('e84f3da','index.html');
const OLDCODE=!!process.env.OLDCODE, CUR=require('./r99zn').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:CUR;   /* v0.49.6.115 (R99ZN): R99ZN 바뀜 먼저 되돌림 */
const R=require('./r99zm');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD), DN=core(CUR);
const A=fnMap(OLD), B=fnMap(HTML);
const E=require('./engine').engine(CUR);   /* 엔진 고정 = 그대로 (v0.31 @6b59dab) */
ok(require('./engine').pin(CUR).commit===require('./engine').pin(OLD).commit,'엔진 고정 (ACL_ENGINE) 바뀜 0');
const WHY0='D/R (B/L Instructions 様式) — 欄を文字の位置で読めません';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.114<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.114'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.114 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zm 으로 되돌리면 v0.49.6.113 (e84f3da) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:aclCompareFromPages','doc-app:aclCompareOne','doc-app:blCompareOne'],'바뀐 함수 = aclCompareOne · aclCompareFromPages · blCompareOne 만');
  eq(add,['doc-app:aclFmt99ZM','doc-core:drRead99ZM'],'더한 함수 = aclFmt99ZM · drRead99ZM'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['scanAiFor','as68Html','as68Send','as68Wait','aclRerun','aclRerunQuiet','aclBlKind','aclTidy','aclLed49','aclCopyScan68','readPdf','loadAclEngine','aclScanMake','aclScanState','drIs68'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(k&&A[k]===B[k],n+' 글자 그대로'); });
  const a1=B['doc-app:aclCompareOne']||'', a0=A['doc-app:aclCompareOne']||'';
  ok(a1.replace("fm=aclFmt99ZM(E, pages); r.format=fm.format; if(fm.dr99) r.dr99=fm.dr99;   /* v0.49.6.114 (R99ZM · M-271): 読めない D/R = OTHER → 「AI で読み取る」 */","fm=E.classifyFormat(pages); r.format=fm.format;")===a0,'aclCompareOne = 様式 1 곳 (aclFmt99ZM) + dr99 만');
  const p1=B['doc-app:aclCompareFromPages']||'', p0=A['doc-app:aclCompareFromPages']||'';
  ok(p1.replace("fm=aclFmt99ZM(E, pages); if(!aclTextFmt(E, fm.format)) return {verdict:'読取対象外'};   /* v0.49.6.114 (R99ZM) */","fm=E.classifyFormat(pages); if(!aclTextFmt(E, fm.format)) return {verdict:'読取対象外'};")===p0,'aclCompareFromPages = 様式 1 곳만');
  const b1=B['doc-app:blCompareOne']||'', b0=A['doc-app:blCompareOne']||'';
  ok(b1.replace("f0=aclFmt99ZM(E, pages).format;","f0=E.classifyFormat(pages).format;").replace("   /* v0.49.6.114 (R99ZM): 読めない D/R = 参考にしない */","")===b0,'blCompareOne (ACL 참고) = 様式 1 곳만');
  const f=B['doc-app:aclFmt99ZM']||'', g=B['doc-core:drRead99ZM']||'';
  ok(!!f&&!!g&&!/spPut|graphFetch|graphMail|fetch\(|localStorage|askPut|aiPost|dvWrite/.test(f+g),'aclFmt99ZM · drRead99ZM = 쓰기 · 네트워크 · AI 0 (AI 는 버튼을 누를 때만 · 앞과 같음)'); }
{ const MJ=require('./r99zn').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m89'&&MJ.tool==='v0.49.6.114','使い方 m89 (tool v0.49.6.114)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('欄を字の位置で読めない時')>=0&&J.indexOf(WHY0)>=0&&J.indexOf('欄の見出しの語（NOTIFY PARTY など）だけ違う')>=0,'使い方 5 장 (D/R → AI で読み取る) · 8-3 (欄の見出し = 要目視) 줄');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('e84f3da','manual/manual.json'))),'manual m89 → m88 되돌림 = e84f3da'); }
ok(DN.V99ZM&&!HG.test(JSON.stringify(DN.V99ZM,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글 (V99ZM) 한글 0');

/* ── 가짜 PDF 글 ── */
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'r99zm_fx.json'),'utf8')), HEUNG=()=>{ const p=JSON.parse(JSON.stringify(FX.pages)); p.raw=new ArrayBuffer(8); return p; };
function drPages(o){ o=o||{}; const it=[], A=(x,y,s,w)=>it.push({s, x, y, w:w||Math.round(s.length*4.4*10)/10});
  A(300.2,763.5,'B/L INSTRUCTIONS (Container Vessel Only)',221);
  A(72.4,756.2,'SHIPPER'); A(325.8,756.2,'BOOKING NO.'); A(438.7,756.2,'B/L NO.');
  A(72.8,745.1,'SAMPLE EXPORT CO., LTD.'); A(72.5,732.7,'1-2-3 SAMPLE-CHO, TOKYO, JAPAN'); A(72.8,692.2,'TEL : 03-0000-0000'); A(181,692.2,'FAX : 03-0000-0001');
  A(326.3,745.1,o.booking||'BK1000001'); A(439.2,745.1,'TESTBL0001');
  A(325.8,736.4,'FORWA',17.2); A(343,736.4,'Ｒ',3.5); A(346.4,736.4,'DING',11.4); A(362.2,736.4,'NAME',13); A(438.7,736.4,'TEL',8.4); A(450,736.4,'（市外局番を必ず御記入ください）',64.1);
  A(325.8,716.6,'NO. OF B/L INSTRUCTIONS'); A(438.7,716.6,'NO. OF ATTACH SHEET'); A(367.7,705.7,'1 OF');
  A(325.9,683.8,'WAYBILL'); A(424.1,683.8,'RECEIVED B/L'); A(325.9,677.3,'FREIGHT AS ARRANGED'); A(325.9,670.7,'NEED AGENT NAME'); if(o.mark) A(318,683.8,'X',5);
  A(72.4,677,'CONSIGNEE'); A(72.8,665.9,'TO ORDER OF SAMPLE BANK'); A(72.8,654.5,'HO CHI MINH BRANCH');
  A(326,654.9,'FAX NO.or E-MAIL ADDRESS (B/L',105.5); A(431.5,654.9,'ドラフト（フレートメモ）送付先）',83); A(336.7,636.5,'03-0000-0001'); A(336.7,623.3,'mail@example.test');
  A(72.4,608.1,'NOTIFY PARTY'); A(72.8,597,'SAMPLE PAPER CO., LTD.'); A(72.5,584.5,'NO.1 SAMPLE ROAD, SAMPLE WARD,'); A(72.8,570.6,'HO CHI MINH CITY, VIETNAM'); A(72.8,544.2,'TEL: 84-28-0000-0000 FAX: 84-28-0000-0001',150);
  A(325.8,568.5,'ALSO NOTIFY PARTY');
  A(72.4,535.5,'PRE-CARRIAGE BY'); A(199.1,535.5,'PLACE OF RECEIPT',43.4); A(245.4,535.5,'（',2.3); A(247.7,535.5,'SERVICE TYPE',32.9); A(280.6,535.5,'）',2.3); A(199.6,524.4,'TOKYO, JAPAN');
  A(72.4,515.7,'OCEAN VESSEL',35); A(139,515.7,'VOY.NO.',19); A(199.1,515.7,'PORT OF LOADING',42.1);
  A(82.7,504.6,o.vessel||'SAMPLE STAR',o.vesselW||45); A(157.1,504.6,'101W',19.2); A(199.6,504.6,'TOKYO, JAPAN');
  A(72.4,495.9,'PORT OF DISCHARGE',49.8); A(199.1,495.9,'PLACE OF DELIVERY (SERVICE TYPE)',83.4); A(325.8,495.9,"FINAL DESTINATION (for the Merchant's reference only)",116.5);
  A(72.8,484.8,'CAT LAI PORT IN VIETNAM',106); A(199.6,484.8,'CAT LAI PORT IN VIETNAM',106);
  A(245.9,476,'PARTICULARS FURNISHED BY SHIPPER',103.2); A(164.4,469.6,'NO. OF CONTAINERS',46.8); A(171.5,463,'OF PACKAGES',32.6);
  A(97.1,466.3,'MARKS & NUMBERS',44.1); A(212.3,466.3,'KIND OF PACKAGES',44.7); A(276.7,466.3,'DESCRIPTION OF GOODS',58.4); A(433.6,466.3,'GROSS WEIGHT',36.3); A(484.3,466.3,'MEASUREMENT',34.9);
  A(424.4,451.8,'(KGS)',23); A(481.4,451.8,'(M3)',16.9); A(72.8,451.8,'NO MARK',40); A(167.6,452.2,o.pkgs||'66 BALES',34.6);
  const desc=o.desc||['WP#'+'4707'+'2000'+'#60600KGS #66BALES','WASTE PAPER OCC','4707.10','L/C NO.: TLC0001 DATED ON OCT 01','SAMPLE DEPOSIT NO.: XX','FREIGHT PREPAID AS ARRANGED'];
  desc.forEach((l,i)=>A(210,440-i*12,l,Math.min(200,l.length*4.2)));
  A(424.4,438.6,o.weight||'60,600',29.7); A(481.4,438.6,'240.000',29.7);
  A(72.4,224.8,'TOTAL NUMBER OF CONTAINERS',74.1); A(72.4,218.6,'OR PACKAGES (IN WORDS)',60.9); A(267.6,220.7,o.words||'SAY TOTAL SIX (6) CONTAINERS ONLY',155.1);
  A(72.4,212.1,'PREPAID AT',26.9); A(188.5,211.8,'PAYABLE AT',27.6); A(315.2,211.8,'PLACE OF B(S)/L ISSUE',53); A(438.7,212.1,'NUMBER OF ORIGINAL B(S)/L',64.6);
  A(72.8,200.8,'TOKYO,JAPAN',58); A(315.7,203.7,'TOKYO,JAPAN',58); A(460.5,200.8,'THREE (3)',40.6);
  A(90.5,189,'CONTAINER NO.',36.1); A(161.4,189,'SEAL NO.',20.9); A(198.6,192,'SIZE',10.1); A(224.2,189,'TYPE',11.8); A(260.3,192.3,'NO. OF PACKAGE(S)',45.1); A(257.3,185.7,'NUMBER',19.5); A(297.8,185.2,'PKG TYPE',22.7);
  A(327.1,189,'CARGO WT(KGS)',38); A(371.8,189,'TARE WT(KGS)',33.3); A(416.3,195,'GROSS WT',25.1); A(415.7,189,'(PER CTNR)',26.2); A(460.9,192,'M3',6.3); A(451,186,'(PER CTNR)',26.2); A(480.4,189,'TEMP/DANGEROUS',43);
  (o.rows||[]).forEach((r,i)=>{ const y=172.9-i*13.2; A(72.8,y,r.no,56); A(146.8,y,r.seal,42.2); A(202.9,y,'40',9.2); if(i%2) A(220.7,y,'HCD '+r.bales,30.3); else { A(220.7,y,'HCD',17.9); A(241.8,y,String(r.bales),9.2); }
    A(294.6,y,'BALES',26.7); A(326,y+0.5,r.cargo.toLocaleString('en-US'),20.5); A(368.3,y+0.5,r.tare.toLocaleString('en-US'),16.8); A(413.2,y+0.5,(r.cargo+r.tare).toLocaleString('en-US')+'.00',29.9); A(449.8,y,'40.00',20.6); });
  A(241.4,69.4,'TYPE',15.8); A(257.2,69.4,'は下記から選択願います。',68.9); A(243.1,54.1,'HCD',13); A(257.8,54.1,'( HIGH CUBE DRY)',40.4);
  /* 순서를 섞음 (실제 D/R 처럼) — 정해진 섞기 */
  const out=[]; for(let i=0;i<it.length;i++){ out.push(it[(i*37)%it.length]); } const seen=new Set(); const sh=out.filter(x=>!seen.has(x)&&seen.add(x)); it.forEach(x=>{ if(!seen.has(x)) sh.push(x); });
  return [{page:1, w:595.3, items:sh}]; }
const NROWS=[0,1,2,3,4,5].map(i=>({no:'TSTU00002'+(10+i), seal:'SL0002'+(10+i), bales:10+i, cargo:10000+i*100, tare:3700}));
const NAHA=o=>{ const p=drPages(Object.assign({rows:NROWS, pkgs:'75 BALES', weight:'60,000'}, o||{})); p.raw=new ArrayBuffer(8); return p; };
const pg=(lines)=>{ const p=[{page:1, w:595, items:lines.map((s,i)=>({s, x:20, y:800-i*12, w:s.length*4.4}))}]; p.raw=new ArrayBuffer(8); return p; };
const NACCS=()=>pg(['Number of Original B(S)/L','Place of B(S)/L Issue','Shipper','EXAMPLE EXPORT CO., LTD.','Consignee','TO ORDER OF SAMPLE BANK']);
const OTHERF=()=>pg(['SHIPPING ORDER (SAMPLE FORWARDER FORM)','SHIPPER EXAMPLE EXPORT CO., LTD.','CONSIGNEE TO ORDER OF SAMPLE BANK']);
const SCANP=()=>{ const p=[{page:1, w:595, items:[]}]; p.raw=new ArrayBuffer(8); return p; };

/* ── aclCompareOne を そのまま (acorn で取り出し) · 通信 = 偽物 ── */
const PK={f:{id:'F1', name:'TEST_ACL.pdf', size:1, lastModified:'2026-12-28T00:00:00Z'}, version:'初版', shape:'{IV}_ACL'};
function cmpRun(h, pages, sc){ const F=fnMap(h), st={scan:[], cp:0}, DD=Object.assign({}, core(h), {aclPick:()=>({pick:PK, scan:{formal:[], temp:[]}, label:'初版'})});
  const code=(F['doc-app:aclFmt99ZM']||'')+'\n'+F['doc-app:aclCompareOne']+'\nreturn aclCompareOne;';
  const fn=new Function('loadAclEngine','refreshFolder75','S','DOC','LEENAI','aclCopyScan68','readPdf','scanAiFor','aclTextFmt','aclRead','aclFetchCompass','aclRules','cpLoad','lcTextOf','lcNg75','bkNos', code)(
    async()=>E, async()=>({ok:true}), {folders:{TESTIV1:{path:'P/TESTIV1', files:[{}]}}, bk:[], extraBk:[]}, DD, {SP:{DRIVE_ID:'DRV'}}, async a=>({keep:a, copies:[]}), async()=>pages,
    async(E2, raw, fmt)=>{ st.scan.push(fmt); return sc||{why:DD.V49668.NEED, need:{sha:'ab'.repeat(32)}}; }, (E2,f)=>(E2&&E2.TEXT_FORMATS||['NACCS']).indexOf(f)>=0, (E2,p,f)=>E2.readAcl?E2.readAcl(p,f):E2.readNaccs(p),
    async()=>{ st.cp++; return {ok:false, reason:'TEST 照会なし'}; }, async()=>({rules:[]}), async()=>null, async()=>'', ()=>null, ()=>[]);
  return fn('TESTIV1').then(r=>({r, st})); }
function fromPagesRun(h, pages){ const F=fnMap(h), st={cp:0}; const code=(F['doc-app:aclFmt99ZM']||'')+'\n'+F['doc-app:aclCompareFromPages']+'\nreturn aclCompareFromPages;';
  const fn=new Function('loadAclEngine','DOC','aclTextFmt','aclRead','aclFetchCompass', code)(async()=>E, core(h), (E2,f)=>(E2.TEXT_FORMATS).indexOf(f)>=0, (E2,p,f)=>E2.readAcl(p,f), async()=>{ st.cp++; return {ok:false}; });
  return fn('TESTIV1', pages, 'TEST_ACL.pdf').then(r=>({r, st})); }

(async()=>{
console.log('(가) HEUNG-A 꼴 D/R = 相違 0 · AI で読み取る');
{ const p=HEUNG(); ok(E.classifyFormat(p).format==='DR','가짜 HEUNG-A 꼴 = 엔진은 DR (B/L INSTRUCTIONS · Container Vessel Only)');
  const a=E.readAcl(p,'DR'); ok(/CUSTOMS BROKER/.test(a.fields.booking.text)&&a.fields.vessel.conf==='NA'&&a.fields.pod.text==='SAMPLEPORT PORT, SOUTH KOREASAMPLEPORT PORT, SOUTH KOREA'&&!a.fields.totalContainers.text,'엔진 readDr 의 잘못 읽음 재현 (Booking 에 CUSTOMS BROKER · 本船 見出しなし (EXPORT CARRIER) · 揚港 2 번 · 합계 빈칸)',a.fields.booking);
  ok(/101 PACKAGES/.test(a.fields.totalPkgs.text)&&/108|100 PACKAGES/.test(a.fields.totalPkgs.text),'흰 글자 (101 / 100 PACKAGES · ==========) 가 글자층에 있음 = 엔진이 個数 칸에 붙임 (눈에는 안 보임)');
  const k=D.drRead99ZM?D.drRead99ZM(a):null; eq(k&&k.why,['本船 の見出しが無い','Booking No. に他の欄の見出しの字','Port of Discharge に同じ字が 2 つ続く','合計の欄が空'],'drRead99ZM = 읽지 못함 4 이유 (실제 REV2 와 같은 4)');
  const {r, st}=await cmpRun(HTML, p);
  ok(r.verdict==='読取対象外'&&r.format==='OTHER','照合 = 読取対象外 · 様式 OTHER (相違あり 아님)',{v:r.verdict, f:r.format});
  ok(r.items.length===0&&!Object.keys(r.kinds).some(k=>/相違|DIFF/.test(k)),'相違 0 · 一致 0 (판정 줄 0)',r.kinds);
  ok(r.scanNeed&&r.scanNeed.fmt==='OTHER'&&r.scanNeed.name==='TEST_ACL.pdf'&&/^[0-9a-f]{64}$/.test(r.scanNeed.sha),'「AI で読み取る」 (scanNeed · fmt OTHER = 乙仲様式 의뢰 · ask acl_scan 이 받는 꼴)',r.scanNeed);
  eq(st.scan,['OTHER'],'AI 판독 = 저장본만 읽음 (scanAiFor OTHER · 자동 의뢰 0)'); ok(st.cp===0,'COMPASS 조회 0 (읽지 못한 값으로 照合 안 함)',st);
  ok(String(r.why).indexOf(WHY0)===0&&r.why.indexOf(D.V49668?D.V49668.NEED:'?')>0,'이유 = 「D/R … 読めません（…）— この様式は AI で読み取ります …」',r.why);
  ok(Array.isArray(r.dr99)&&r.dr99.length===4,'결과에 dr99 (어느 칸을 못 읽었나 · 4)',r.dr99);
  const w=await cmpRun(HTML, HEUNG(), {m:{fields:{shipper:{text:'EXAMPLE EXPORT CO., LTD.', conf:'SURE'}}, rows:[], totals:{}, ai:{model:'test'}}});
  ok(w.st.cp===1&&w.r.verdict==='COMPASS照会不可'&&w.r.format==='OTHER','AI 판독 (저장본) 이 있으면 그 값으로 照合 (乙仲様式과 같은 길)',{st:w.st, v:w.r.verdict});
  const fp=await fromPagesRun(HTML, HEUNG()); ok(fp.r.verdict==='読取対象外'&&fp.st.cp===0,'aclCompareFromPages (시험 화면) = 読取対象外',fp);
  ok(/f0=aclFmt99ZM\(E, pages\)\.format; if\(aclTextFmt\(E, f0\)\) acl=aclRead/.test(B['doc-app:blCompareOne']||''),'blCompareOne (B/L 의 ACL 참고) = 읽지 못한 D/R 은 참고 안 함 (S/I 기준)'); }

console.log('(나) NAHA D/R = 옛 판과 같은 답');
for(const [nm,mk] of [['NAHA 기본',()=>NAHA()],['NAHA 긴 본선 이름',()=>NAHA({vessel:'SAMPLE STAR VERY LONG NAME', vesselW:120})],['NAHA 印 X',()=>NAHA({mark:true})]]){
  const p=mk(); ok(E.classifyFormat(p).format==='DR','('+nm+') 엔진 DR'); const k=D.drRead99ZM?D.drRead99ZM(E.readAcl(p,'DR')):{ok:false, why:['함수 없음']}; ok(k.ok,'('+nm+') drRead99ZM = 읽음',k.why);
  const n=await cmpRun(HTML, mk()), o=await cmpRun(OLD, mk()); eq(n.r,o.r,'('+nm+') 照合 결과 = 옛 판과 같음'); ok(n.r.format==='DR'&&n.st.cp===1&&!n.r.scanNeed,'('+nm+') DR · 照合으로 감 · 버튼 0',n.st); }

console.log('(다) NACCS · SCAN · 乙仲様式 = 옛 판과 같은 답');
for(const [nm,mk,f] of [['NACCS',NACCS,'NACCS'],['SCAN',SCANP,'SCAN'],['乙仲様式',OTHERF,'OTHER']]){
  ok(E.classifyFormat(mk()).format===f,'('+nm+') 엔진 '+f); const n=await cmpRun(HTML, mk()), o=await cmpRun(OLD, mk()); eq(n.r,o.r,'('+nm+') 照合 결과 = 옛 판과 같음'); eq(n.st,o.st,'('+nm+') 부른 곳 같음'); }

console.log('(라) drRead99ZM');
{ const dr=D.drRead99ZM||(()=>({ok:true, why:[]})), F=(t,c)=>({text:t, conf:c||'SURE'}), base=()=>({fields:{shipper:F('EXAMPLE EXPORT CO., LTD.'), consignee:F('TO ORDER OF SAMPLE BANK'), notify:F('SAMPLE PAPER CO., LTD.'), booking:F('TESTBK0001'), vessel:F('SAMPLE STAR'), voy:F('101W'), pol:F('TOKYO, JAPAN'), pod:F('BUSAN, KOREA'), delivery:F(''), totalContainers:F('SAY TOTAL ONE (1) CONTAINER ONLY')}, rows:[{container:'TSTU0000011'}]});
  const w=f=>{ const a=base(); f(a); return dr(a); };
  ok(w(()=>{}).ok,'모두 있음 = ok (Place of Delivery 빈칸 = 그대로 ok)');
  { const s1=w(a=>{ a.fields.vessel=F('','NA'); }), s2=w(a=>{ a.fields.pol=F(''); }), s3=w(a=>{ delete a.fields.notify; }), s4=w(a=>{ a.fields.totalContainers=F(''); });
    ok(s1.ok&&s2.ok&&s3.ok&&s4.ok,'약한 표시 1 개만 (本船 見出しなし · 港 빈칸 · Notify 칸 없음 · 합계 빈칸) = 읽음 그대로 (엔진의 読取確認 1 줄 · R24F (e))',[s1,s2,s3,s4]);
    eq(s1.why,['本船 の見出しが無い'],'이유 글 (本船 見出しなし)'); eq(s2.why,['Port of Loading が空'],'이유 글 (港 빈칸)'); eq(s3.why,['Notify Party の見出しが無い'],'이유 글 (Notify 칸 없음)'); }
  { const t2=w(a=>{ a.fields.vessel=F('','NA'); a.fields.pol=F(''); }); ok(!t2.ok,'약한 표시 2 개 (本船 見出しなし + 港 빈칸) = 읽지 못함',t2); }
  ok(w(a=>{ a.fields.booking=F(''); }).ok,'Booking 빈칸 = 이 확인 밖 (엔진이 따로 판정)');
  { const h1=w(a=>{ a.fields.booking=F('TESTBK0001\nCUSTOMS BROKER (COMPANY NAME) NAME'); }), h2=w(a=>{ a.fields.delivery=F('PORT OF DISCHARGE BUSAN'); }), h3=w(a=>{ a.fields.pod=F('BUSAN, KOREABUSAN, KOREA'); });
    ok(!h1.ok&&!h2.ok&&!h3.ok,'강한 표시 1 개 (다른 칸 見出し · 같은 값 2 번) = 읽지 못함 (거짓 相違 꼴)');
    eq(h1.why,['Booking No. に他の欄の見出しの字'],'Booking 에 CUSTOMS BROKER'); eq(h2.why,['Place of Delivery に他の欄の見出しの字'],'다른 칸 見出し'); eq(h3.why,['Port of Discharge に同じ字が 2 つ続く'],'같은 값 2 번 (옆 칸 글자)'); }
  ok(w(a=>{ a.fields.pod=F('ABAB'); }).ok&&w(a=>{ a.fields.notify=F('SAMPLE PAPER CO., LTD.\nNOTIFY PARTY : SAMPLE'); }).ok,'짧은 반복 · NOTIFY PARTY 낱말 (L/C 가 칸에 쓰게 한 글) = 읽음 그대로');
  { const r0=w(a=>{ a.rows=[]; }); ok(!r0.ok,'컨테이너 표 0 = 읽지 못함'); eq(r0.why,['コンテナ表を読めない'],'이유 글 (컨테이너 표 0)'); }
  eq(w(a=>{ a.fields.totalContainers=F(''); }).why,['合計の欄が空'],'이유 글 (합계 빈칸)'); ok(w(a=>{ a.fields.totalContainers=F('','NA'); }).ok&&!w(a=>{ a.fields.totalContainers=F('','NA'); }).why.length,'합계 칸 없음 (NA) = 그대로 (이유 0)');
  ok(!dr(null).ok&&!dr({}).ok,'읽은 것 없음 = 읽지 못함'); }

console.log((OLDCODE?'[OLDCODE e84f3da] ':'')+'r99zm: '+(fail?'❌ FAIL ':'✅ PASS ')+pass+'/'+(pass+fail));
if(!OLDCODE&&fail) process.exitCode=1;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack); process.exitCode=1; });
