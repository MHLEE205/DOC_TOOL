/* v0.40 시험 (지시서 THOR_40 · N80 ~ N84 · N87 ~ N92 · N95) — 가짜 L/C · 가짜 거래처 (example.test) · 네트워크 없음 · 쓰기 0. node v40.js [html]
   H1 ~ H4 이어진 체크리스트 (chain) · A1 ~ A8 ACL 단계 · B1 ~ B5 B/L Draft = 직원 화면 · O1 ~ O3 OBL · v0.39 ↔ v0.40 쓰기 함수 같음 */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const fnSrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[0-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[0-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.40 · 푸터');

/* 가짜 L/C · COMPASS */
const ADDR='SAMPLE BUYER CO., 9TH FLOOR, TEST TOWER, JL. SAMPLE KAV. 1, TEST CITY 12345, TEL: 11-22-333-4444 FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004';
const LC={lc_no:'TESTLC0001', issue_date:'2026-11-06', latest_shipment:'2027-01-31', pol:{text:'JAPAN PORT(S)'}, pod:{text:'TEST PORT', list:['TEST PORT']}, bl:{consignee_text:ADDR, notify_text:ADDR, freight:'PREPAID'},
  docs_46A:[{doc_type:'B/L', loc:'46A-3', set_fraction:'2/3', quote:"3. 2/3 SETS OF ORIGINAL(S) CLEAN ''SHIPPED ON BOARD'' OCEAN BILL OF LADING SHOWING CONSIGNEE AND NOTIFY "+ADDR+" AND MARKED ''FREIGHT PREPAID''"}],
  conditions_47A:[{no:'47A-3', quote:"3. ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO.01.TEST-02.03 DATED ON DECEMBER 18, 2025."},{no:'47A-9', quote:'9. SHIPPING DOCUMENTS (COMMERCIAL INVOICE, PACKING LIST, BILL OF LADING) MUST INDICATE OUR LETTER OF CREDIT NUMBER AND L/C ISSUANCE DATE.'}]};
const CP={booking:{cr49f_main_ship_name:'TEST STAR 0JT1S', cr49f_booking_no:'TESTBKG01'}, pol:'TOKYO, JAPAN', pod:'TEST PORT', containers:[{crcf9_container_no:'TSTU1234567', crcf9_seal_no:'S0001', crcf9_quantity:20, crcf9_g_w:24000}]};
const L=(rows)=>rows.map(([t,y,x,p])=>({p:p||1, y, x:x||10, t}));
const DR=[['CONSIGNEE',40],['SAMPLE BUYER CO.',50],['9TH FLOOR, TEST TOWER, JL. SAMPLE KAV. 1, TEST CITY 12345,',60],['TEL: 11-22-333-4444 FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004',70],
  ['NOTIFY PARTY',100],['SAMPLE BUYER CO., 9TH FLOOR, TEST TOWER, JL. SAMPLE KAV. 1, TEST CITY 12345,',110],['TEL: 11-22-333-4444 FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004',120],
  ['PRE CARRIAGE BY',170],['TEST STAR 0JT1S',190],['TOKYO, JAPAN',210],['TEST PORT',220],['MARKS',240],['L/C NO. TESTLC0001 DATED NOV 06, 2026',260],["IMPORT LICENCE NO.01.TEST-02.03 DATED ON DECEMBER 18, 2025.",270],
  ['TSTU1234567 / S0001 20 BALES 24,000.000 KGS',300],['1 X 40HC',305],['BKG NO. TESTBKG01',330],['FREIGHT PREPAID',340]];
const items=DOC.blkList({lc:LC, goods:'OMG', kind:'draft', cp:CP});

console.log('H1 ~ H4 이어진 체크리스트');
ok(DOC.chainPath('NA2699-01')===DOC.OUT_ROOT+'chain/NA2699-01.json','H1 파일 = doc_tool/chain/{IV}.json (Invoice 하나 = 파일 하나)');
const c=DOC.chainNew('NA2699-01',{contract:'LRS-2699A1', at:'2026-11-29T00:00:00Z'});
const siR=DOC.blkRunSi(DOC.blkList({lc:LC, kind:'si'}), {crcf9_consignee:'SAMPLE BUYER CO.\n9TH FL TEST TOWER, JL. SAMPLE KAV. 1, TEST CITY 12345, TEL: 11-22-333-4444 FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004', crcf9_notify_party:ADDR, cr49f_lc_no:'TESTLC0001 DATED NOV 06, 2026', crcf9_all:"IMPORT LICENCE NO.01.TEST-02.03 DATED ON DECEMBER 18, 2025."});
ok(DOC.chainApply(c,'si',siR.items,{at:'2026-11-29T01:00:00Z', file:'S/I'})===true&&c.stages.join()==='si','H2 S/I 칸');
const bad=DR.map(r=>r.slice()); bad[2][0]='9TH FL TEST TOWER, JL. SAMPLE KAV. 1, TEST CITY 12345,';
DOC.chainApply(c,'draft@1',DOC.blkRun(items, DOC.blkDoc(L(bad))).items,{at:'2026-11-29T02:00:00Z', file:'D1.pdf', label:'Draft 1版'});
DOC.chainApply(c,'draft@2',DOC.blkRun(items, DOC.blkDoc(L(DR))).items,{at:'2026-11-29T03:00:00Z', file:'D2.pdf', label:'Draft 2版'});
ok(c.stages.join()==='si,draft@1,draft@2','H2 단계 = si · draft@{판} 순서',c.stages);
const row=c.rows.consignee; ok(row&&row.cells.si.st==='ng'&&row.cells['draft@1'].st==='ng'&&row.cells['draft@2'].st==='ok','H2 칸마다 ✓ / ✗ · 이유 · 시각 · 파일',row&&row.cells);
eq(DOC.chainFlow(row,c.stages),{'draft@2':'fixed'},'H4 앞 ✗ → 다음 ✓ = 「直った」');
{ const r2=JSON.parse(JSON.stringify(row)); r2.cells['draft@3']={st:'ng'}; eq(DOC.chainFlow(r2,['si','draft@1','draft@2','draft@3']),{'draft@2':'fixed','draft@3':'broke'},'H4 ✓ → ✗ = 「また違う」'); }
{ const before=JSON.stringify(c.rows.consignee.cells.si); const ch=DOC.chainApply(c,'draft@2',DOC.blkRun(items, DOC.blkDoc(L(DR))).items,{at:'2026-11-29T04:00:00Z', file:'D2.pdf'}); ok(ch===false&&JSON.stringify(c.rows.consignee.cells.si)===before,'H3 같은 결과 = 안 바뀜 (새 판 0) · 다른 칸 그대로'); }
ok(DOC.chainKey({id:'cn0', want:'TSTU 123456-7'})==='cn:TSTU1234567'&&DOC.chainKey({id:'seal0', want:'S-0001'})==='seal:S0001','H1 항목 ID 고정 (컨테이너 · 씰 = 번호)');
ok(DOC.guardChain(DOC.chainPath('NA2699-01'),{ifMatch:'"e1"'})===true&&DOC.guardChain(DOC.chainPath('NA2699-01'),{create:true})===true,'H3 쓰기 = eTag 또는 새 파일');
{ let e1=null,e2=null; try{ DOC.guardChain(DOC.chainPath('NA2699-01'),{}); }catch(e){ e1=e; } try{ DOC.guardChain(DOC.OUT_ROOT+'chain/../x.json',{ifMatch:'1'}); }catch(e){ e2=e; } ok(!!e1&&!!e2,'H3 eTag 없는 덮어쓰기 · 다른 곳 = 막음'); }
ok(DOC.guardOut(DOC.OUT_ROOT+'chain/_old/NA2699-01_20261129T010203Z.json',{chain:true, create:true})===true,'H3 이력 = chain/_old/ 새 파일');
ok(/const pt=!!\(save&&\(save\.portal\|\|\(save\.lc==='read'&&save\.ifMatch\)\|\|\(save\.chain&&save\.ifMatch\)(?:\|\|\(save\.learn&&save\.ifMatch\))?(?:\|\|\(save\.ship99&&save\.ifMatch\))?\)\);/.test(HTML),'H3 spPut = 鎖 는 If-Match 로만 덮어씀');
ok(/412\|409\|nameAlreadyExists/.test(fnSrc('chainUpdate'))&&/chain\/_old|V40\.OLD/.test(fnSrc('chainUpdate')),'H3 412 = 다시 읽고 1 번 · 이력');
ok(/\['flow',DOC\.V40\.TAB\]/.test(HTML)&&DOC.V40.TAB==='チェックの流れ'&&/flowTabHtml/.test(HTML),'H4 탭 「チェックの流れ」');
{ const acl=DOC.chainAclItems({items:[{key:'consignee', label:'Consignee', status:'DIFF', actual:'A', expected:'B', group:'S/I'},{key:'set:TSTU1234567', label:'セット', status:'SAME'},{key:'remarks', label:'Remarks', status:'NOTATION'}]});
  ok(acl[0].key==='consignee'&&acl[0].ok===false&&acl[1].key==='cn:TSTU1234567'&&acl[1].ok===true&&acl[2].key==='acl:remarks','A8 ACL 항목 ↔ 같은 ID (Consignee · 컨테이너) · 연결 안 되는 칸 = ACL 행',acl); }
{ const rec={at:'x', si:{sino:1, items:siR.items}, files:[{kind:'draft', ed:1, name:'D1', res:{items:items.map(i=>Object.assign({},i,{ok:true}))}},{kind:'orig', name:'TB', res:{items:items.map(i=>Object.assign({},i,{ok:true}))}}]};
  const g=DOC.chainStagesFromRec(rec,{obl:true}); ok(g.map(x=>x.stage).join()==='si,draft@1,obl'&&!g[2].items.some(i=>/^(pkgs|gw|ncnt)$/.test(i.id)),'H5 · O3 기록 → 단계 (OBL = 수량 뺌)',g.map(x=>x.stage)); }

console.log('A1 ~ A7 ACL 단계');
ok(DOC.cutStage(Date.parse('2026-12-02T10:00:00Z'),'2026-12-03')==='before'&&DOC.cutStage(Date.parse('2026-12-03T17:00:00Z'),'2026-12-03')==='today'&&DOC.cutStage(Date.parse('2026-12-04T09:00:00Z'),'2026-12-03')==='plus1'&&DOC.cutStage(Date.parse('2026-12-05T00:00:00Z'),'2026-12-03')==='late','A6 CUT 전 · 당일 · +1 · +2 부터');
{ const S={hon:null, acl:Date.parse('2026-12-02T10:00:00Z'), aclLast:null, aclFix:null, drafts:[], vchg:false, sub:Date.parse('2026-12-01T10:00:00Z')};
  const x={iv:'NA2699-01', pay:'LC', term:'CIF', country:'INDONESIA', carrier:'TEST LINE', cut:'2026-12-03'};
  const rT=DOC.todoRow(x,S,Date.parse('2026-12-03T09:00:00Z')), rP=DOC.todoRow(x,S,Date.parse('2026-12-04T09:00:00Z')), rL=DOC.todoRow(x,S,Date.parse('2026-12-05T09:00:00Z'));
  ok(rT&&rT.what.indexOf(DOC.V40A.CUT_TODAY)===0&&rT.top&&rT.due===Date.parse('2026-12-03T18:00:00Z'),'A6 CUT 당일 = 맨 위 「CUT 当日 — 許可書 · ACL を確認」 · 18:00',rT);
  ok(rP&&/ACL 確認/.test(rP.what)&&rP.zone==='do','A6 CUT+1 = 할 일 유지',rP);
  ok(rL&&rL.what===DOC.V40A.CUT_LATE&&rL.zone==='wait'&&rL.cutLate,'A6 CUT+2 부터 = 할 일 0 (기록 「CUT 経過 · ACL 未確認」)',rL); }
ok(/cutStage\(DOC\.jst\(new Date\(\)\.toISOString\(\)\), cut\)==='late'\) continue;/.test(fnSrc('aclAutoDraftRun')),'A1 · A6 CUT+2 부터 下書き 0');
ok(/MAILD\.done\[iv\+'\|acl'\]/.test(fnSrc('aclAutoDraftRun'))&&/done>fm/.test(fnSrc('aclAutoDraftRun'))&&/n>=5/.test(fnSrc('aclAutoDraftRun'))&&/S\.docStaff\[DOC\.ivCode\(iv\)\]!==S\.me\.code\) continue;/.test(fnSrc('aclAutoDraftRun'))&&!/indexOf\(me\.name\)/.test(fnSrc('aclAutoDraftRun')),'A1 같은 ACL 에 두 번 0 · 그 Invoice 담당만 · 5 건까지');
ok(!/graphMail\('POST','me\/messages\/[^']*\/send|sendMail/.test(fnSrc('mail30Auto'))&&/greetOk/.test(fnSrc('mail30Auto')),'A1 보내기 0 · 인사가 정해지지 않으면 안 만듦');
ok(/DRAFT_READY/.test(fnSrc('todoRow40')),'A1 今日やること 「下書きあり — 確認して送信」');
{ const it=(a,e,key)=>({key, status:'DIFF', actual:a, expected:e}); const rec=fwd=>(iv,i)=>({fwd, iv, items:[{key:i.key, shape:DOC.aclShape(i)}]});
  const i1=it('WASTEPAPER (OMG)','WASTEPAPER (OMG)\nHS CODE 4707 30 00','description'), R1=rec('FWD1');
  eq(DOC.aclAllowRules([R1('NA2699-01',i1)]).size,0,'A2 許容 1 번 = 아직');
  const rules=DOC.aclAllowRules([R1('NA2699-01',i1),R1('NA2699-02',i1)]); ok(rules.size===1,'A2 같은 乙仲 · 칸 · 모양 2 번 = 규칙');
  const res=DOC.aclAllowApply({items:[i1, it('A','B','consignee')]}, rules, 'FWD1'); ok(res.items[0].status==='ALLOWED'&&res.items[1].status==='DIFF'&&res.allowedN===1,'A2 다음부터 相違 아님 (그 칸만)');
  ok(DOC.aclAllowApply({items:[i1]}, rules, 'FWD2').items[0].status==='DIFF','A2 다른 乙仲 = 그대로');
  ok(DOC.aclShape(it('4707 20','4707 30','hs'))===null,'A2 숫자 · 번호가 다른 것 = 학습 0'); }
ok(/aclAllowModal/.test(HTML)&&/V\.ALLOW_DIR/.test(fnSrc('aclAllowModal'))&&/S\.aclForceHon\[r\.iv\]=true/.test(fnSrc('aclAllowModal')),'A2 「このまま本登録依頼」 → 이유 → 기록 (acl_allow/) → 本登録依頼 下書き');
ok(DOC.guardOut(DOC.OUT_ROOT+'acl_allow/20261129-010203_NA2699-01.json')===true,'A2 기록 = doc_tool/acl_allow/ 새 파일');
ok(/dtMdPrev/.test(HTML)&&/Math\.max\(15,/.test(fnSrc('mail30Modal'))&&/DOC\.mailHtml\(textNow\(\)\)/.test(fnSrc('mail30Modal')),'A3 본문 15 줄 이상 · 실제 모양 미리보기');
{ const h=DOC.mailHtml('（現在）A FL\n\n（訂正）A ⟦FLOOR⟧'); ok(/<span style="color:red">FLOOR<\/span>/.test(h)&&!/⟦/.test(h),'A4 바뀐 글자 = 빨강 (HTML)'); }
{ const f=DOC.aclFixLines('LINE ONE\nWISMA 11TH FL JL. M.T\nLINE THREE','LINE ONE\nWISMA 11TH FLOOR, JL. M.T\nLINE THREE'); ok(f.length===1&&f[0].cur==='WISMA 11TH FL JL. M.T'&&f[0].fix==='WISMA 11TH ⟦FLOOR⟧ JL. M.T','A4 다른 줄만 · 訂正 = ACL 줄 모양 + S/I 낱말',f); }
{ const f=DOC.aclFixLines('NO1, BLDG TEST\nPAPER SDN BHD, 1 TOWN,\nCITY, STATE, LAND.','NO 1 BLDG TEST PAPER SDN BHD, 1 TOWN CITY STATE LAND\nTEL: +1 2 3'); ok(f.length===1&&f[0].cur.split('\n').length===3&&/⟦TEL: \+1 2 3⟧/.test(f[0].fix)&&!/⟦NO/.test(f[0].fix)&&!/\(空欄\)/.test(JSON.stringify(f)),'A4 줄 나눔이 다르면 칸 전체 1 쌍 (빈 (空欄) 쌍 0)',f); }
{ const r=DOC.aclMailDraft({items:[{key:'consignee', label:'Consignee', status:'DIFF', actual:'SAMPLE BUYER\nTEST RD', expected:'SAMPLE BUYER CO\nTEST RD', group:'S/I'}]},{subject:'X'}); ok(/（現在）SAMPLE BUYER\n\n（訂正）SAMPLE BUYER ⟦CO⟧/.test(r.body)&&!/TEST RD/.test(r.body),'A4 「（現在）」 · 「（訂正）」 + 빈 줄',r.body); }
eq(DOC.toOutsideOnly(['otsu@fwd.example.test','staff@our.example.test'],['cc@fwd.example.test'],'our.example.test'),{to:['otsu@fwd.example.test'], cc:['cc@fwd.example.test','staff@our.example.test']},'A4 To = 乙仲 담당만 · 사내 = CC');
ok(/toOutsideOnly\(d\.to, d\.cc, our\)/.test(fnSrc('mail30Modal')),'A4 확인 창에도 같은 규칙');
ok(DOC.mailVerify({html:DOC.mailHtml('A ⟦B⟧\n\n----------\nX\n\n'+DOC.MAIL30.FOOT), to:[], cc:[], subject:'s'},{text:'A ⟦B⟧\n\n----------\nX\n\n'+DOC.MAIL30.FOOT, to:[], cc:[], subject:'s'}).length===0,'A3 · A4 下書き = 미리보기 (빨강 표시 빼고 같은지 확인)');
ok(DOC.V40A.HON_DONE_RE.test('Re: NA2699-01 本登録済みです')&&DOC.V40A.HON_DONE_RE.test('本登録が完了しました')&&!DOC.V40A.HON_DONE_RE.test('本登録をお願いします'),'A5 乙仲 「本登録済み · 完了 · しました」');
ok(/else if\(x\.honOtsu\) out\.acl=cell\('done',V40A\.OTSU_DONE/.test(HTML)&&/if\(!hon&&x\.honOtsu&&!V40A\.REQ_SUBJ\.test/.test(HTML)&&/out\.acl\.why\+=' · '\+V40A\.NO_REQ/.test(HTML),'A5 · A7 乙仲 本登録済み = ACL 끝 ✓ (本登録依頼 메일 없어도) · 「本登録依頼メールなし」 표시');
ok(/S\.honOtsu=honO\?honO\.t:null/.test(HTML)&&/S\.hon=\[honM&&honM\.t, honT, S\.honOtsu\]/.test(HTML),'A5 今日やること 도 乙仲 本登録済み = 本登録 (다음 단계로)');
ok(/x\.honOtsu=\{at:/.test(fnSrc('ivRow40'))&&/m\.skind==='otsu'/.test(fnSrc('ivRow40')),'A5 乙仲 메일 (乙仲 → 담당) 에서 찾음');
ok(DOC.V40A.REQ_SUBJ.test('Re: [本登録依頼] Re: 【通関書類送付_TEST01-01】')&&!DOC.V40A.REQ_SUBJ.test('Re: 【通関書類送付_TEST01-01】'),'A7 乙仲 답장 제목에 [本登録依頼] = 依頼 있음 (헛 「なし」 0)');
{ const out={acl:{s:'todo', pick:{}, why:DOC.V40A.CUT_LATE+' · x', cutLate:true, lateOrder:DOC.V40A.LATE_ORDER}, bl:{s:'done', why:'B/L'}, fd:{s:'none'}}; DOC.aclLater(out,{}); ok(out.acl.s==='done'&&!out.acl.cutLate&&!out.acl.lateOrder&&out.acl.why.indexOf(DOC.V40A.CUT_LATE)<0,'A6 後の段階で済 = CUT 経過 · 後の書類が先 표시 0',out.acl); }
{ const r=DOC.noReplyDrop(['website-noreply@carrier.example.test','person@carrier.example.test','do-not-reply@x.example.test']); ok(r.list.length===1&&r.dropped.length===2&&/NOREPLY_RE\.test\(String\(info\.src\.from/.test(fnSrc('mail30Modal')),'B 送信専用アドレス = 宛先 · あいさつ 0',r); }
ok(/r\.box=bc\.box/.test(HTML)&&/r\.box&&r\.miss/.test(fnSrc("blChkMailBody")),'B 訂正依頼 （現在） = 欄の全文 (切れた near でない)');
{ const f=DOC.blFixParts('PT TEST CO\nTEST TOWER 11TH FL JL. M.T\nCITY 12780,\nTAX ID NUMBER 0010 6013 8309\nTEL: 1-2-3 ***',['TEST TOWER 11TH FLOOR','TAX ID NUMBER 0010 6013 8309 2000']); ok(f.length===2&&f[0].fix==='TEST TOWER 11TH ⟦FLOOR⟧ JL. M.T'&&f[1].fix==='TAX ID NUMBER 0010 6013 8309 ⟦2000⟧','B 船社 訂正 = 足りない部分ごとに 一番近い行だけ (行の残りはそのまま)',f); }
{ const V=DOC.V40B; ok(V.NTF_APPL.test('NOTIFY THE APPLICANT WITH FULL NAME AND ADDRESS')&&V.NTF_APPL.test('NOTIFYING APPLICANT IN FULL NAME AND ADDRESS')&&!V.NTF_APPL.test('APPLICANT AS FOLLOWING FORMAT')&&!V.NTF_APPL.test('PT TEST CO, JL. TEST'),'B 헛 ✗ — Notify 지시문 (APPLICANT WITH FULL NAME) = :50 의 이름 · 주소로');
  ok('ADD.: LOT 1'.replace(V.ADD_HEAD,'')==='LOT 1'&&'ADDRESS: X'.replace(V.ADD_HEAD,'')==='X','B 「ADD.:」 머리말은 떼고 찾음');
  ok(V.PLACEHOLDER.test('SECURITY DEPOSIT NUMBER')&&V.PLACEHOLDER.test('DEPOSIT NO.')&&!V.PLACEHOLDER.test('DEPOSIT 123'),'B 헛 ✗ — L/C 자리표 (SECURITY DEPOSIT NUMBER) 는 찾지 않음');
  ok(DOC.abbr('TO THE ORDER OF TEST BANK')!==DOC.abbr('TO ORDER OF TEST BANK'),'B TO THE ORDER OF ≠ TO ORDER OF (v0.48.6 결정 #19 · 略語 아님 · ✗ = v486.js)');
  ok(V.FC_LABEL.test('TOTAL ')&&V.FC_LABEL.test('FREIGHT PREPAID ')&&!V.FC_LABEL.test('MARKED '),'B 용지 칸 이름 「Total Freight Collect」 = 금지 문구 아님'); }
ok(/noReqModal/.test(HTML)&&/NOREQ_TITLE/.test(fnSrc('noReqModal'))&&/S\.docStaff/.test(fnSrc('noReqModal')),'A7 관리자 「担当別 · 本登録依頼なしで本登録」');
ok(/lateOrder=V40A\.LATE_ORDER/.test(HTML),'A5 일관성 — 뒤 서류가 먼저 = 「後の書類が先に来ています」');

console.log('B1 ~ B5 B/L Draft = 직원 화면');
ok(!/S\.me\.admin\) return/.test(fnSrc('blChkPanel'))&&DOC.V39.TITLE==='B/L チェック','B1 직원 화면 「B/L チェック」');
ok(/blChkAutoRun/.test(fnSrc('loadAll'))&&/blChkAutoOn\(\)/.test(fnSrc('blChkAutoRun')),'B1 화면 갱신 때 자동 (새 Draft · 10 건씩)');
ok(/chainUpdate\(iv, g\.stage/.test(fnSrc('blChkRun')),'B1 결과 = chain draft@{판}');
{ const d=bad.map(r=>r.slice()); const rr=DOC.blkRun(items, DOC.blkDoc(L(d)), {siFL:false}).items.find(x=>x.id==='consignee'), rm=DOC.blkRun(items, DOC.blkDoc(L(d)), {siFL:true}).items.find(x=>x.id==='consignee');
  ok(rr.ok===false&&!rr.minor,'B2 FL ↔ FLOOR · S/I 가 FLOOR = 빨강 (N89)',rr); ok(rm.ok===false&&rm.minor===true,'B2 S/I 도 FL = 경미 (노랑)',rm); }
{ const d=DR.map(r=>r.slice()); d[13][0]='IMPORT LICENCE NO.01.TEST-02.03 DATE ON DECEMBER 18, 2025.'; const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='licence'); ok(r.ok===false&&r.minor===true,'B2 「DATE ON」 = 경미',r); }
{ const d=DR.map(r=>r.slice()); d[6][0]='TEL: 11-22-333-4444 FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003'; const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='notify'); ok(r.ok===false&&!r.minor,'B2 숫자 잘림 (TAX ID 끝) = 빨강',r); }
{ const d=DR.map(r=>r.slice()); d[6][0]='TEL: 11-22-333-4444'; d.push(['FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004',250]); const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='notify'); ok(r.ok===true&&/続き/.test(r.note||''),'B3 표시 없이 칸 끝에서 끊김 → Description 란에서 찾아 이어 붙임 = ✓ 「続き」',r); }
{ const d=DR.map(r=>r.slice()); d[6][0]='TEL: 11-22-333-4444'; const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='notify'); ok(r.ok===false&&/途中で切れて続きがない/.test(r.why),'B3 이어지는 것 없음 = ✗ 「途中で切れて続きがない」',r); }
{ const d=DR.map(r=>r.slice()); d[6][0]='TEL: 11-22-333-4444 **'; d.push(['**FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004',250]); const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='notify'); ok(r.ok===true,'B3 표시 있음 (**) = 이어짐',r); }
{ const d=DR.map(r=>r.slice()); d[3][0]='TEL: 11-22-333-4444 **'; d.push(['**FAX: 11-22-333-5555, TAX ID NUMBER 0001 0002 0003 0004',250]); d[6][0]='TEL: 11-22-333-4444'; const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='notify'); ok(r.ok===false,'B3 다른 칸 (Consignee) 의 이어짐으로 Notify 를 채우지 않음',r); }
{ const d=DR.map(r=>r.slice()); d.push(['** TO BE CONTINUED ON ATTACHED LIST **',280]); d[13][0]='IMPORT LICENCE'; const r=DOC.blkRun(items, DOC.blkDoc(L(d))).items.find(x=>x.id==='licence'); ok(r.ok===null&&/別紙/.test(r.why),'B3 별지 파일 없음 = 「確認不可」',r); }
ok(/blChkMailBody/.test(HTML)&&/L\.CUR/.test(fnSrc('blChkMailBody'))&&/markFix/.test(fnSrc('blChkMailBody')),'B4 ✗ = 선사 訂正依頼 下書き (A4 형식 · ✗ 항목만)');
ok(/V\.MAERSK/.test(fnSrc('blChkPanel'))&&/MAERSK\|SEALAND/.test(fnSrc('blChkPanel')),'B4 Maersk = 「相違」 표시만 (下書き 0)');
ok(/V\.SI_TOO|DOC\.V39\.SI_TOO/.test(fnSrc('blChkTbl')),'B4 같은 ✗ 가 S/I 에도 = 「S/I も直す」');
ok(/<details class="v40-old"><summary>'\+esc\(DOC\.V39\.OLD\)/.test(fnSrc('blTabHtml'))&&DOC.V39.OLD==='参考（旧照合）','B5 지금 엔진 = 접힌 「参考（旧照合）」');
{ const j=DOC.judgeIv({iv:'NA2699-01', folder:{files:[{name:'NA2699-01_DRAFT.pdf', lastModified:'2026-11-29T00:00:00Z'}]}, acl:null, hon:[], mailRules:[], blChk:{ng:2, minor:1, file:'NA2699-01_DRAFT.pdf'}}); ok(j.bl.s==='diff'&&/B\/L チェック ✗ 2/.test(j.bl.why),'B5 판정 = 체크리스트 기준 (✗ = B/L Draft 相違)',j.bl); }
ok(/draftName\(x\.name, iv\)/.test(fnSrc('blChkFiles'))&&/bk&&bk\.obl/.test(fnSrc('blChkFiles')),'B5 _DOC DRAFT · _SWB 를 Draft 로 안 봄 · 원본 = OBL 때만');

console.log('O1 ~ O3 OBL');
ok(/data-obl/.test(fnSrc('oblHtml'))&&/oblHtml\(iv\)/.test(fnSrc('blChkPanel'))&&/oblHtml\(r\.iv\)/.test(HTML),'O1 「OBL チェック」 버튼 = B/L 탭 · FD 탭');
ok(/TO\[ _\]\?BANK/.test(fnSrc('blChkFiles'))&&/_FD/.test(fnSrc('blChkFiles'))&&/blChkAi\(rec,i,key\)/.test(fnSrc('oblRun')),'O1 대상 = TO BANK · FD 안 B/L (스캔 = AI)');
ok(/pkgs\|gw\|ncnt/.test(fnSrc('oblRun'))&&/最終 Draft と違う/.test(fnSrc('oblRun')),'O2 최종 Draft 와 비교 · 수량 빼기');
ok(/stage==='obl'/.test(fnSrc('oblRun'))&&/OBL_CHG/.test(fnSrc('oblHtml')),'O3 chain obl 칸 · 「Draft から変わった所 n」');
ok((HTML.match(/oblRun\(/g)||[]).length-((HTML.match(/await oblRun\(iv\)/g)||[]).length)===3&&   /* v0.43: FD チェック (ボタン) からも 1 つ */ (HTML.match(/oblRun\(b\.dataset\.obl\)/g)||[]).length===2,'O1 자동 0 (버튼만 · 부르는 곳 = B/L 탭 · FD 탭 버튼)');

console.log('v0.39 ↔ v0.40 — 쓰기 함수 같음');
let old=''; try{ old=cp.execFileSync('git',['show','2dcb345:index.html'],{cwd:path.join(__dirname,'..'),encoding:'utf8',maxBuffer:64e6}); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','52f8ed3:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })())   /* v0.42: この版の commit と比べる (後の版の変化は 後の版の試験) */;
  ['siWrite','siWrite0','dvWrite','siExecute','siEditField','siRecommend','siTtRecommend','saveDo','ptSave','lgOpen','blCompareOne','blSave','graphMail','mail30Create','aclFetchCompass'].forEach(n=>ok(b['doc-app:'+n]&&b['doc-app:'+n].split('DOC.V41.READ_OK.test(j.schema)').join("j.schema==='lc_read/1'").split('!DOC.V41.READ_OK.test(j.schema)').join("j.schema!=='lc_read/1'")===a['doc-app:'+n],'같음 = '+n+' (v0.41 lc_read/2 를 읽는 1 곳 빼고)'));
  ['guardDv','guardMail','guardSave','guardPortal','siPlan','ttRecommend','saveKind','autoOk'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n));
  ok(Object.keys(a).every(k=>b[k]!==undefined),'없어진 함수 0 (bl 엔진 코드 삭제 0)'); }
else ok(false,'2dcb345 없음');
ok(!/@(?!example\.test)[a-z0-9-]+\.(?:com|jp|co\.kr|vn|id)\b/i.test(fs.readFileSync(__filename,'utf8').replace(/@example\.test/g,'')),'가짜 값 (example.test)');
console.log((fail?'FAIL':'PASS')+' v40 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
