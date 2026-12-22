/* v0.44 시험 (지시서 THOR_44 · N109 ~ N115 · 리나이 T1 ~ T5) — 가짜 L/C · 가짜 거래처 (example.test) · 네트워크 없음 · 쓰기 0. node v44.js [html]
   J1 APPLICANT = :50 회사 이름 · J2 보험 날짜 · J3 번호 줄 · FREE TIME △ · L/C 가 안 구한 줄 △ · J4 · J5 ✗ 그대로 · J6 B/L 형태 · T2 엔진 고정 · T4 별지 AI · L1 · L2 학습 (누구나 · 기록 · 알림 · 되돌리기) · v0.43 ↔ v0.44 바뀐 함수 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96w').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.61 (R96W · #114): blChkAi の 頁 · 形 = 別の問い (prompts/bl_pages.md) → この古い試験は R96W を戻した形で (新しい試験 = v49661.js) */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const fnSrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };
const raw=['DOCUMENTARY CREDIT NUMBER :20','TESTLC0044','APPLICANT :50','SAMPLE TRADING CO., LTD','1 TEST ROAD, TEST CITY','BENEFICIARY :59','/0000000001','SAMPLE SELLER CORPORATION','TOKYO','ISSUING BANK :52A','SAMPLE BANK, TEST CITY','DOCUMENTS REQUIRED :46A','+ FULL SET OF CLEAN ON BOARD BILLS OF LADING MADE OUT TO THE ORDER OF APPLICANT MARKED FREIGHT PREPAID NOTIFY SAMPLE AGENT CO., 9 PORT ROAD','ADDITIONAL CONDITIONS :47A','+ ALL DOCUMENTS MUST SHOW L/C NUMBER'].join('\n');
const L={lc_no:'TESTLC0044', applicant:{name:'SAMPLE TRADING CO., LTD'}, bl:{consignee_text:'MADE OUT TO THE ORDER OF APPLICANT', notify_text:'SAMPLE AGENT CO., 9 PORT ROAD', freight:'PREPAID'}, docs_46A:[{doc_type:'B/L', loc:'46A-1', quote:'FULL SET OF CLEAN ON BOARD BILLS OF LADING MADE OUT TO THE ORDER OF APPLICANT MARKED FREIGHT PREPAID NOTIFY SAMPLE AGENT CO., 9 PORT ROAD'}], conditions_47A:[{no:'47A-1', quote:'ALL DOCUMENTS MUST SHOW L/C NUMBER'}]};
const D=t=>DOC.blkDocText(t), find=(res,id)=>res.items.find(x=>x.id===id);

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[4-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[4-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.44 · 푸터');

console.log('J1 (N109) APPLICANT = :50 회사 이름');
ok(DOC.lcPartyName(raw,'50')==='SAMPLE TRADING CO., LTD'&&DOC.lcPartyName(raw,'59')==='SAMPLE SELLER CORPORATION','L/C :50 · :59 의 회사 이름 (계좌 줄 건너뜀)');
ok(DOC.lcNameSub('TO THE ORDER OF APPLICANT',raw).text==='TO THE ORDER OF SAMPLE TRADING CO., LTD'&&DOC.lcNameSub('TO ORDER OF THE BENEFICIARY',raw).text==='TO ORDER OF SAMPLE SELLER CORPORATION'&&DOC.lcNameSub("BENEFICIARY'S CERTIFICATE",raw).sub===''&&DOC.lcNameSub('APPLICANT AS FOLLOWING FORMAT',raw).sub==='','APPLICANT → :50 · BENEFICIARY → :59 (「BENEFICIARY\'S CERTIFICATE」 · 「AS FOLLOWING」 은 그대로)');
ok(DOC.lcNameSub('TO THE ORDER OF APPLICANT','',L).text==='TO THE ORDER OF SAMPLE TRADING CO., LTD','L/C 글자가 없으면 _READ 의 applicant.name');
{ const its=DOC.blkList({lc:L, lcText:raw, kind:'draft', si:{}, cp:{booking:{}, containers:[]}}), con=its.find(x=>x.id==='consignee');
  ok(con&&con.want==='TO THE ORDER OF SAMPLE TRADING CO., LTD'&&con.j1&&/N109/.test(con.src),'B/L 체크 Consignee 기대 = 회사 이름 (「MADE OUT」 뗌)',con);
  const good=DOC.blkRun(its, D('BILL OF LADING\nCONSIGNEE\nTO THE ORDER OF SAMPLE TRADING CO., LTD\nNOTIFY PARTY\nSAMPLE AGENT CO., 9 PORT ROAD\nFREIGHT PREPAID'));
  ok(find(good,'consignee').ok===true,'B/L 에 회사 이름 = ✓',find(good,'consignee'));
  const bad=DOC.blkRun(its, D('BILL OF LADING\nCONSIGNEE\nTO THE ORDER OF APPLICANT\nNOTIFY PARTY\nSAMPLE AGENT CO., 9 PORT ROAD\nFREIGHT PREPAID'));
  ok(find(bad,'consignee').ok===false&&!find(bad,'consignee').minor&&/「APPLICANT」 の字のまま/.test(find(bad,'consignee').why),'B/L 에 낱말 「APPLICANT」 그대로 = ✗ (이유 = :50 회사 이름을 써야)',find(bad,'consignee')); }
ok(/lcNameSub\(C\.text, raw/.test(fnSrc('siConsignee39'))&&!/\\bAPPLICANT\\b\/i\.test\(C\.text\)\) return fixes;   \/\/ 形の指定/.test(fnSrc('siConsignee39')),'S/I 추천 Consignee 도 회사 이름 (L/C 원문 「TO THE ORDER OF APPLICANT」 → :50)');
ok(/lcNameSub\(w, raw, L\)/.test(fnSrc('fdcDocReq'))&&(/DOC\.fdcDocReq\(req, T, lc\?await lcTextOf\(lc\)/.test(fnSrc('fdcRun'))||/const lcRaw=lc\?await lcTextOf\(lc\):''/.test(fnSrc('fdcRun'))&&/DOC\.fdcDocReq\(req, T, lcRaw, lc\)/.test(fnSrc('fdcRun'))),'FD チェック (당사 서류 문구) 도 회사 이름');

console.log('J2 (N110) 보험 날짜');
{ const a=DOC.fdc42A('NOV. 16, 2026','2026-11-16','2026-11-15'), b=DOC.fdc42A('17 NOV 2026','2026-11-16','2026-11-15'), c=DOC.fdc42A('NOV 16 2026','2026-11-16','2026-11-17'), d=DOC.fdc42A('NOV 14 2026','2026-11-16',''), e=DOC.fdc42A('','2026-11-16','');
  ok(a.ok===true,'보험 = B/L 선적일 · Invoice 하루 전 = ✓ (D-01 「셋 다 같음」 대신 · 실례 꼴)',a);
  ok(b.ok===false&&/UCP 28\(e\)/.test(b.why),'보험 날짜 > B/L 선적일 = ✗ (UCP 28(e))',b);
  ok(c.ok===false&&/Invoice/.test(c.why),'Invoice 날짜 > B/L = ✗',c);
  ok((d.ok===false&&d.minor===true)||(d.ok===true&&/K4/.test(d.why)),'보험 날짜 < B/L = △ (v0.45 K4 = ✓)',d); ok(e.ok===null,'날짜 없음 = 不明'); }
{ const its=DOC.fdcIns({sailing:{v:'NOV. 16, 2026'}}, {req:null, blOnBoard:'2026-11-16', ivDate:'2026-11-15'}), x=its.find(i=>i.id==='INS42A'); ok(x&&x.ok===true&&/N110/.test(x.label+x.src),'fdcIns 42A = 새 규칙',x); }

console.log('J3 (N111) 번호 줄 · FREE TIME · L/C 가 안 구한 줄');
ok(JSON.stringify(DOC.siNumVals('SALES ORDER NO. SO-12345'))==='["SO-12345"]'&&JSON.stringify(DOC.siNumVals('CONTRACT NUMBER: TEST-2699 DATED 10 MARCH, 2026'))==='["TEST-2699"]'&&JSON.stringify(DOC.siNumVals('P/O NO. 4500000001'))==='["4500000001"]'&&JSON.stringify(DOC.siNumVals('HS CODE: 4707.10'))==='["4707.10"]'&&DOC.siNumVals('TO ORDER OF SAMPLE BANK')===null&&DOC.siNumVals('ORDER NO.')===null,'번호 줄 → 번호만 (날짜 · 연도 · 번호 없는 줄 제외)');
{ const lt=raw+'\nORDER NO. SO-12345\nFREE TIME 14 DAYS AT DESTINATION\nGOODS ARE PACKED IN BALES\nPURCHASE ORDER NO. SO-99999';
  const si={crcf9_bl_text1:'SALES ORDER NO. SO-12345\nFREE TIME 14 DAYS AT DESTINATION\nGOODS ARE PACKED IN BALES\nPURCHASE ORDER NO. SO-99999'};
  const its=DOC.blkList({lc:L, lcText:lt, kind:'draft', si, cp:{booking:{}, containers:[]}}).filter(x=>/^si_/.test(x.id));
  ok(its.some(x=>x.want==='SO-12345'&&x.strict&&x.num_line)&&its.some(x=>x.soft==='ft')&&its.some(x=>x.soft==='free'),'S/I 줄 = 번호 · FREE TIME · 자유 줄 표시',its);
  const r=DOC.blkRun(its, D('BILL OF LADING\nORDER NO.: SO-12345\nDESCRIPTION WASTE PAPER'));
  const n=r.items.find(x=>x.want==='SO-12345'), n2=r.items.find(x=>x.want==='SO-99999'), ft=r.items.find(x=>x.soft==='ft'), fr=r.items.find(x=>x.soft==='free');
  ok(n.ok===true,'번호만 같으면 ✓ (SALES ORDER ↔ ORDER)',n); ok(n2.ok===false&&!n2.minor,'번호 다름 · 없음 = ✗',n2);
  ok(ft.ok===false&&ft.minor&&/船社が記載しないことあり/.test(ft.why),'FREE TIME 문장 없음 = △ 「船社が記載しないことあり」',ft);
  ok(fr.ok===false&&fr.minor&&/L\/C が B\/L に求めていない/.test(fr.why),'L/C 가 B/L 에 구하지 않은 S/I 줄 = △',fr); }
{ const L2=JSON.parse(JSON.stringify(L)); L2.docs_46A[0].quote+=' SHOWING GOODS ARE PACKED IN BALES';
  const its=DOC.blkList({lc:L2, lcText:raw+'\nGOODS ARE PACKED IN BALES', kind:'draft', si:{crcf9_bl_text1:'GOODS ARE PACKED IN BALES'}, cp:{booking:{}, containers:[]}}).filter(x=>/^si_/.test(x.id));
  const r=DOC.blkRun(its, D('BILL OF LADING\nWASTE PAPER')); ok(r.items[0].ok===false&&!r.items[0].minor,'L/C 가 B/L 에 구한 줄 = ✗ 그대로',r.items[0]); }
ok(/DOC\.blkV44\(o\.res\.items, D\)/.test(fnSrc('blChkAi'))&&/blkV44\(out, D\)/.test(fnSrc('blkRun')),'후처리 (J1 · J3) = 글자 B/L · AI (스캔) 둘 다');

console.log('J4 (N112) · J5 (N113) ✗ 그대로');
/* v0.49.0.1 (R24C1): 기준 문구 = L/C 원문 (consignee_text) — TOOL 이 「TO THE ORDER OF」 를 만들지 않음 · 원문 없음 = 판정 0 (v4901) */
{ const L3={bl:{consignee_bank:'SAMPLE BANK, SEOUL', consignee_text:'MADE OUT TO THE ORDER OF SAMPLE BANK, SEOUL', notify_text:'SAMPLE TRADING CO., LTD, 1 TEST ROAD, TEST CITY'}, docs_46A:[], conditions_47A:[]};
  const its=DOC.blkList({lc:L3, lcText:'', kind:'draft', si:{}, cp:{booking:{}, containers:[]}}), r=DOC.blkRun(its, D('BILL OF LADING\nCONSIGNEE\nTO THE ORDER OF SAMPLE BANK\nNOTIFY PARTY\nSAMPLE TRADING CO., LTD, 7 FACTORY ROAD, OTHER TOWN'));
  ok(find(r,'consignee').ok===false&&!find(r,'consignee').minor,'Consignee 은행 뒤 도시 (SEOUL) 빠짐 = ✗',find(r,'consignee'));
  ok(find(r,'notify').ok===false&&!find(r,'notify').minor,'Notify 주소가 L/C 와 다름 = ✗ (바이어 예외 없음)',find(r,'notify')); }

console.log('J6 (N114) B/L 형태 다름 = ✗');
{ const sp=' X'.repeat(120); ok(DOC.blTextKind('SEA WAYBILL NON-NEGOTIABLE'+sp).k==='SWB'&&DOC.blTextKind('BILL OF LADING NUMBER OF ORIGINAL B/L: THREE (3)'+sp).k==='OBL'&&DOC.blTextKind('BILL OF LADING SURRENDERED'+sp).k==='SURRENDERED'&&DOC.blTextKind('BILL OF LADING THE B/L MUST BE SURRENDERED NUMBER OF ORIGINAL B/L: 3'+sp).k==='OBL'&&DOC.blTextKind('IN THE CASE OF A SEA WAYBILL NUMBER OF ORIGINAL B/L: 3'+sp).k==='OBL','B/L 글자 → 형태 (선사 약관 「MUST BE SURRENDERED」 · 「IN THE CASE OF A SEA WAYBILL」 = 형태 아님)');
  const f={allow:['OBL'], status:'確定', loc:'46A-2'}, r1=DOC.blkForm({items:[{id:'a',ok:true}]}, f, 'SURRENDERED'), r2=DOC.blkForm({items:[{id:'a',ok:true}]}, f, 'OBL'), r3=DOC.blkForm({items:[{id:'a',ok:true}]}, Object.assign({},f,{status:'不明 (2回で違う)'}), 'SWB'), r4=DOC.blkForm({items:[{id:'a',ok:true}]}, f, '');
  ok(r1.ng===1&&/例外なし/.test(r1.items[1].why),'L/C OBL ↔ 실제 Surrendered = ✗ (실례 꼴 · 예외 칸 없음)',r1);
  ok(r2.ng===0&&r2.items[1].ok===true&&r3.items.length===1&&r4.items.length===1,'같음 = ✓ · L/C 형태 不明 · 실제 모름 = 항목 없음');
  ok(/rec\.blForm=rec\.blForm\|\|DOC\.blFormOf\(lc\); DOC\.blkForm\(o\.res, rec\.blForm, o\.form\)/.test(fnSrc('blCheckIv')+fnSrc('blCheckIv0')),'B/L 체크 (Draft · 원본) 에 형태 항목'); }

console.log('T2 · T1 엔진 · 부품 고정');
ok(/const ACL_ENGINE = \{commit:'(?:fa726b1801d6d030e11718b49c40e9ea367c01cd', sha256:'d8269516f720814d70aef8484e4cc38aa86826b2201275d77fb0d9662e71e489', ver:'0\.23|f403abf8a913e6bf0a036cefe4e795536d0503d4', sha256:'76d9523be6d41946feace5a6b09613312f6d0e446e5c4193a049780b9843ce62', ver:'0\.24|5d60da2d3ea5a4e982a4a29309f2992b8734d1d1', sha256:'769d0536fecfc0e0cf1dad23aed6ec4a935831177dba5c4c78a5a3b201197d97', ver:'0\.25|d91ed69d67901842f5fff43d1c25774791f6051c', sha256:'88dbb69541aca5202abf867306d7e23f33455bff8cb10124474bb706e7d207f7', ver:'0\.26|cf5dd313d1728706ca55b6168b0231c00b5cf4c6', sha256:'0a59deb06ec5122e79488fc461891fb35e19db794cef27c70bb33b3f84025191', ver:'0\.27|a09478da02ab522a8be4ddbea3ba66e20ee5765e', sha256:'a04165687ecf3dd7d8dcd7bdd62b542d165d1b93049430a3289aba794dbfea06', ver:'0\.28|d96a4edf6adad711af9c9505bf616f93774b6b05', sha256:'20f2de96ce104560de31a7876896ea62e0d452881085e3ac8a1857713fc49b3b', ver:'0\.29|b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'824cfbe9cdb172b0340a47e104178e79bf2717213851e5fd717d3dc2b861d544', ver:'0\.30|6b59dabb40a424da8d1166a8fb7ad5333d5e3ee9', sha256:'45119dfdc3c31b7cabe9d6aa55dcfaf6cd9496fa053cd4948a5b50db3aac44c6', ver:'0\.31)'\}/.test(HTML)&&/const BL_ENGINE = \{commit:'(?:fa726b1801d6d030e11718b49c40e9ea367c01cd', sha256:'431c2a7233d892145e4edb9b53f1d787c4633637efbcd17b700dc9ccc184f2d9', ver:'0\.10|7d1a2596fc1fe137712e870bcdcf9f56df3c85d4', sha256:'53d8d4fa9cfd10131a3c8b5f8bcc5feaa026573335c1bbf6522d558b23af03ae', ver:'0\.11|fba7442e1dbd95c5c9030f7d7ecb84710a4df4e7', sha256:'66c0ba1068e74b93644abcfa4e6d36a0f62d5dac05ddce140c88f0e65d330f15', ver:'0\.12|b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'dae1b830a9339ecce3015bab1cfe94a3969b5475ace58985b287fb9ad7ec2d3f', ver:'0\.13)'\}/.test(HTML)&&/const LC_REQ = \{commit:'fa726b1801d6d030e11718b49c40e9ea367c01cd', path:'tools\/lc_req_lib\.mjs', sha256:'6af8b75d21d6621c2b86d7bdf48e52849a31ac5b44a3dc535c7460ffd76cfbf0', ver:'1\.2'\}/.test(HTML),'엔진 acl v0.23 · bl v0.10 · lc_req_lib v1.2 = CONTRACT_SEND fa726b1 + sha256');
{ const C=path.join(__dirname,'../../CONTRACT_SEND'); if(fs.existsSync(C+'/acl_bench.html')){ const h=f=>require('crypto').createHash('sha256').update(fs.readFileSync(C+'/'+f)).digest('hex');
    let same=true; try{ same=['d8269516f720814d70aef8484e4cc38aa86826b2201275d77fb0d9662e71e489','76d9523be6d41946feace5a6b09613312f6d0e446e5c4193a049780b9843ce62','769d0536fecfc0e0cf1dad23aed6ec4a935831177dba5c4c78a5a3b201197d97','88dbb69541aca5202abf867306d7e23f33455bff8cb10124474bb706e7d207f7','0a59deb06ec5122e79488fc461891fb35e19db794cef27c70bb33b3f84025191','a04165687ecf3dd7d8dcd7bdd62b542d165d1b93049430a3289aba794dbfea06','20f2de96ce104560de31a7876896ea62e0d452881085e3ac8a1857713fc49b3b','824cfbe9cdb172b0340a47e104178e79bf2717213851e5fd717d3dc2b861d544','45119dfdc3c31b7cabe9d6aa55dcfaf6cd9496fa053cd4948a5b50db3aac44c6'].indexOf(h('acl_bench.html'))>=0&&   /* v0.49.3 (R24F): acl v0.24 · v0.49.6.10 (R52): acl v0.25 · v0.49.6.11 (R54): acl v0.26 */ ['431c2a7233d892145e4edb9b53f1d787c4633637efbcd17b700dc9ccc184f2d9','53d8d4fa9cfd10131a3c8b5f8bcc5feaa026573335c1bbf6522d558b23af03ae','66c0ba1068e74b93644abcfa4e6d36a0f62d5dac05ddce140c88f0e65d330f15','dae1b830a9339ecce3015bab1cfe94a3969b5475ace58985b287fb9ad7ec2d3f'].indexOf(h('bl_bench.html'))>=0   /* v0.49.6.30 (R85): bl v0.11 · v0.49.6.37 (R92): bl v0.12 */; }catch(e){} ok(same,'옆의 CONTRACT_SEND 파일 = 고정 sha256 (있을 때)'); } }

console.log('T4 별지 (ATTACHED LIST) 쪽만 AI 한 번 더');
{ const s=fnSrc('blChkAi'); ok(/"form":"OBL" if the B\/L is an ORIGINAL/.test(s)&&/fk\[0\]===fk\[1\]/.test(s)&&/DOC\.blkForm\(o\.res, rec\.blForm, o\.form\)/.test(s),'J6 스캔 B/L 형태 = AI 2 회 같을 때만 (같은 호출)');
  ok(/"_pages"/.test(s)&&/await blChkAtt\(rec, o, rest, key, P, \[\.\.\.new Set\(blp/.test(s),'1 번째 답에서 별지 쪽 번호 · ✗ 남은 C1 만 · 스캔만');
  const a=fnSrc('blChkAtt'); ok(/slice\(0,4\)/.test(a)&&/FD_PNG\.fn\(pdf, n\)/.test(a)&&/k<2/.test(a)&&/rec\.ai\.att/.test(a)&&!/spPut|dvWrite|graphMail/.test(a),'B/L 쪽 + 별지 쪽 (최대 4) 만 그림 · 2 회 · 비용 따로 기록 · 쓰기 0'); }

{ const its=[{id:'si_a',want:'TEL 1'},{id:'si_a',want:'FAX 2'},{id:'con',want:'X'}], ids=DOC.aiIds(its); ok(ids[0]!==ids[1]&&ids[2]==='con'&&/aiIds\(its\)/.test(fnSrc('blChkAi'))&&/aiIds\(rest\)/.test(fnSrc('blChkAtt'))&&/find\(y=>y\.id===aid\[k\]\)/.test(fnSrc('blChkAi')),'AI 에 묻는 id = 같은 id 의 항목 (S/I TEL · FAX) 도 따로 (실례 FAX 원인)',ids); }
console.log('L1 · L2 학습 (N115 · 누구나 · 기록 · 형님 알림 · 되돌리기)');
{ const d1=DOC.dropSet(null,{buyer:'SAMPLE TRADING', on:true, by:'T01', why:'Discrepancy (TEST)', at:'2026-11-30T00:00:00Z', iv:'NTS2699-01'}), d2=DOC.dropSet(d1,{buyer:'SAMPLE TRADING', on:false, by:'T02', why:'元に戻す', at:'2026-11-30T01:00:00Z'});
  ok(d1.schema==='ins_drop/1'&&d1.rules.length===1&&d1.rules[0].on&&d1.rules[0].by==='T01'&&d1.rules[0].log.length===1,'외하기 규칙 = 누가 · 언제 · 이유',d1);
  ok(d2.rules.length===1&&d2.rules[0].on===false&&d2.rules[0].log.length===2&&d1.rules[0].on===true,'되돌리기 = 같은 규칙 끔 · 기록 2 줄 (앞의 것 그대로)',d2);
  ok(DOC.insDrop(d1.rules,'SAMPLE TRADING CO','').lcno&&!DOC.insDrop(d2.rules,'SAMPLE TRADING CO','').lcno,'insDrop = 켜진 규칙만'); }
{ const R=DOC.learnRec('cert_add',{by:'T01', what:'NEW_X', at:'2026-11-30T00:00:00Z'}), n=DOC.learnName('ins_drop', new Date('2026-11-30T01:02:03Z'));
  ok(R.schema==='doc_tool_learn/1'&&R.by==='T01'&&DOC.V44.LEARN_RE.test(n)&&/^20261130-010203_ins_drop_/.test(n),'기록 파일 = learn/{UTC}_{종류}_xxxx.json',n); }
{ const G=DOC.guardLearn, R=DOC.OUT_ROOT; const t=(p,s)=>{ try{ return G(p,s); }catch(e){ return false; } };
  ok(t(R+'learn/20261130-010203_cert_add_ab12.json',{learn:true})&&t(R+'_old/ins_drop_20261130-010203.json',{learn:true})&&t(R+'ins_drop.json',{learn:true, ifMatch:'"x"'})&&t(R+'ins_drop.json',{learn:true, create:true}),'문지기: learn/ · _old/ 새 파일 · ins_drop.json = eTag');
  ok(!t(R+'ins_drop.json',{learn:true})&&!t(R+'learn/x.json',{learn:true})&&!t(R+'chain/NTS.json',{learn:true})&&!t('古紙/-. AI 活用/MASTER/master_certificate.json',{learn:true})&&!t(R+'learn/20261130-010203_cert_add_ab12.json',{learn:true, ifMatch:'"x"'}),'문지기: eTag 없는 덮어쓰기 · 다른 이름 · 다른 곳 · 마스터 직접 = 막음');
  ok(/save\.learn\) return guardLearn/.test(fnSrc('guardOut'))&&/\(save\.learn&&save\.ifMatch\)/.test(fnSrc('spPut')),'guardOut · spPut 이 learn 을 eTag 로만 덮어씀'); }
{ const c={source:'46A-7', quote:'BENEFICIARY CERTIFICATE CERTIFYING THAT ONE SET OF SAMPLE LABELS HAS BEEN SENT TO THE APPLICANT', kind:'NEW'}, r=DOC.certNewRow(c,{name:'サンプルラベル送付証明', contract:'LRS-2699TS1', by:'T01', at:'2026-11-30T00:00:00Z'});
  ok(/^NEW_/.test(r.kind)&&r.status==='有効'&&/WE HEREBY CERTIFY THAT/.test(r.fixed)&&r.buyers==='LRS-2699TS1'&&/T01/.test(r.note)&&['kind','name_ja','title','match','fixed','blanks','d03','lc_count','buyers','variants','status','note'].every(k=>k in r),'새 종류 → 마스터 줄 (마스터 칸과 같음 · 누가)',r); }
{ const a=fnSrc('certAdd'), u=fnSrc('certUndo'); ok(/lrnOld\('master_certificate'/.test(a)&&/LEENAI\.master\.upsert\('certificate'/.test(a)&&/lrnPut\('cert_add'/.test(a),'マスターに追加 = 옛 판 _old · upsert (eTag) · 기록');
  ok(/status:'取消'/.test(u)&&/lrnPut\('cert_undo'/.test(u),'追加を取り消す = 状態 取消 · 기록');
  ok(!/S\.me\.admin/.test(a+u+fnSrc('dropSave')+fnSrc('insDropBind')+fnSrc('certBind')),'서류 담당 누구나 (관리자 조건 없음)');
  ok(/id="dtLrn44"/.test(HTML)&&/lrnModal\(\)/.test(HTML)&&/id="dtLrnAdm"/.test(HTML)&&/S\.me\.admin\?'<span class="dt-row"[^\n]*dtLrn44/.test(HTML),'형님 (관리자) 화면 알림 = 今日やること 관리자 줄 · ⚙ 설정');
  ok(/data-certadd/.test(fnSrc('certHtml'))&&/data-certundo/.test(fnSrc('certHtml'))&&/insDropHtml\(X\)/.test(fnSrc('insRender'))&&/insDropBind\(iv, box\)/.test(fnSrc('insRender')),'버튼 = 요건 화면 (新しい種類) · 보험 탭');
  ok(/dropRules:\(LRN\.drop&&LRN\.drop\.rules\)/.test(fnSrc('insTabAfter')),'보험 탭 추천이 학습 규칙을 씀 (insPlan dropRules)'); }

console.log('v0.43 ↔ v0.44 — 바뀐 함수');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','211ce09:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','098f4b0:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })()),   /* v0.45: この版の commit と比べる */ changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-core:blkList','doc-core:blkRun','doc-core:siConsignee39','doc-core:fdcIns','doc-core:fdcDocReq','doc-core:guardOut','doc-app:spPut','doc-app:blCheckIv','doc-app:blChkAi','doc-app:fdcRun','doc-app:insTabAfter','doc-app:insRender','doc-app:certHtml','doc-app:reqBind','doc-app:reqAfter','doc-app:v8After','doc-app:renderTodo','doc-app:openSettings'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = J1 ~ J6 · 학습 · 증명서 버튼 · 관리자 알림 만 ('+changed.length+')',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone});
  ['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','judgeIv','todoRow','insPlan'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n));
  const sp=b['doc-app:spPut'], sp0=a['doc-app:spPut']; ok(sp.replace('||(save.learn&&save.ifMatch)','')===sp0,'spPut = learn 의 eTag 덮어쓰기 한 곳만 더함'); }
else console.log('  (git 기록 없음 — 비교 생략)');
console.log((fail?'FAIL':'PASS')+' v44 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
