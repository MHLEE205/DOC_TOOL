/* v0.45 시험 (지시서 THOR_45 · N116 ~ N120) — 가짜 L/C · 가짜 거래처 (example.test) · 네트워크 없음 · 쓰기 0. node v45.js [html]
   K1 L/C 지시 문장 = 값 · K2 S/I Consignee = L/C 글 그대로 (THE) · B/L △ · K3 ACL (D/R) B/L 형태 · K4 보험 날짜 · K5 前回 = 참고 (L/C どおり) · v0.44 ↔ v0.45 바뀐 함수 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const fnSrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };
const raw=['DOCUMENTARY CREDIT NUMBER :20','TESTLC0045','APPLICANT :50','SAMPLE PAPER MILL CO.,LTD','64/3 TEST ROAD, TEST DISTRICT','TEST CITY 16000 THAILAND','BENEFICIARY :59','/0000000001','SAMPLE SELLER CORPORATION','TOKYO','DOCUMENTS REQUIRED :46A','+ FULL SET OF CLEAN ON BOARD BILLS OF LADING MADE OUT TO THE ORDER OF SAMPLE BANK, TEST CITY MARKED FREIGHT PREPAID SPECIFYING THE APPLICANT AS NOTIFY PARTY WITH TEL.02-000-0000 EXT.304 AND INDICATING THE CREDIT NUMBER'].join('\n');
const L={lc_no:'TESTLC0045', applicant:{name:'SAMPLE PAPER MILL CO.,LTD'}, bl:{consignee_text:'TO THE ORDER OF SAMPLE BANK, TEST CITY', notify_text:'SPECIFYING THE APPLICANT AS NOTIFY PARTY WITH TEL.02-000-0000 EXT.304', freight:'PREPAID'}, docs_46A:[{doc_type:'B/L', loc:'46A-1', quote:'FULL SET OF CLEAN ON BOARD BILLS OF LADING MADE OUT TO THE ORDER OF SAMPLE BANK, TEST CITY MARKED FREIGHT PREPAID SPECIFYING THE APPLICANT AS NOTIFY PARTY WITH TEL.02-000-0000 EXT.304 AND INDICATING THE CREDIT NUMBER'}], conditions_47A:[]};
const D=t=>DOC.blkDocText(t), find=(res,id)=>res.items.find(x=>x.id===id);

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[5-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[5-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.45 · 푸터');

console.log('K1 (N117) 지시 문장 = 값으로 찾기');
{ const t=(s)=>{ const d=DOC.lcDirective(s,raw); return d&&[d.box,d.want]; };
  ok(JSON.stringify(t('SPECIFYING THE APPLICANT AS NOTIFY PARTY WITH TEL.02-000-0000 EXT.304'))==='["ntf","SAMPLE PAPER MILL CO.,LTD, 64/3 TEST ROAD, TEST DISTRICT, TEST CITY 16000 THAILAND, TEL.02-000-0000 EXT.304"]','SPECIFYING THE APPLICANT AS NOTIFY PARTY WITH TEL … = :50 이름 · 주소 + TEL (실례 꼴)');
  ok(t('NOTIFY APPLICANT WITH FULL NAME AND ADDRESS')[0]==='ntf'&&t('NOTIFY THE APPLICANT')[0]==='ntf'&&t('SHOWING APPLICANT AS CONSIGNEE')[0]==='con'&&t('STATING THE APPLICANT AS NOTIFY PARTY')[0]==='ntf'&&/FAX: 00-0001$/.test(t('INDICATING APPLICANT AS NOTIFY PARTY WITH FULL ADDRESS, TEL: 00-0000 FAX: 00-0001')[1]),'NOTIFY (THE) APPLICANT · SHOWING … AS CONSIGNEE · STATING · INDICATING … WITH TEL/FAX');
  ok(t('APPLICANT AND SAMPLE BANK')===null&&t('SAMPLE AGENT CO., 9 PORT ROAD')===null&&t('APPLICANT AS FOLLOWING FORMAT: X')===null,'지시 문장이 아님 (다른 회사 이름 · AS FOLLOWING) = 그대로');
  ok(DOC.lcDirective('NOTIFY THE APPLICANT','',{applicant:{name:'SAMPLE PAPER MILL CO.,LTD', address:'64/3 TEST ROAD'}}).want==='SAMPLE PAPER MILL CO.,LTD, 64/3 TEST ROAD','L/C 글자 없음 = _READ applicant'); }
{ const its=DOC.blkList({lc:L, lcText:raw, kind:'draft', si:{}, cp:{booking:{}, containers:[]}}), n=its.find(x=>x.id==='notify'), l=its.find(x=>x.id==='lcno')||its.find(x=>x.id==='led:46A:LCNO');   /* v0.49.6.49 (R96N): L/C 원문이 있으면 L/C 번호 줄 = 原帳 줄 (같은 번호 · 낱말 경계) */
  ok(n&&n.k1&&/TEL\.02-000-0000 EXT\.304$/.test(n.want)&&!/SPECIFYING|AS NOTIFY PARTY/.test(n.want),'B/L 체크 Notify 기대 = 값 (지시 낱말 안 찾음)',n);
  ok(l&&l.want==='TESTLC0045'&&(l.strict||l.led),'「INDICATING THE CREDIT NUMBER」 = L/C 번호 그대로',l);
  const r=DOC.blkRun(its, D('BILL OF LADING\nCONSIGNEE\nTO THE ORDER OF SAMPLE BANK, TEST CITY\nNOTIFY PARTY\nSAMPLE PAPER MILL CO.,LTD\n64/3 TEST ROAD, TEST DISTRICT\nTEST CITY 16000 THAILAND TEL.02-000-0000 EXT.304\nFREIGHT PREPAID\nL/C NO. TESTLC0045'));
  ok(find(r,'notify').ok===true&&(find(r,'lcno')||find(r,'led:46A:LCNO')).ok===true,'B/L Notify = 신청인 이름 · 주소 + TEL → ✓ (실례 NCA 꼴 · 지난번 ✗ 거짓)',r.items.filter(x=>x.ok!==true));
  const r2=DOC.blkRun(its, D('BILL OF LADING\nCONSIGNEE\nTO THE ORDER OF SAMPLE BANK, TEST CITY\nNOTIFY PARTY\nSAMPLE PAPER MILL CO.,LTD\n64/3 TEST ROAD, TEST DISTRICT\nTEST CITY 16000 THAILAND\nFREIGHT PREPAID'));
  ok(find(r2,'notify').ok===false,'지시된 값 (TEL) 이 없으면 ✗',find(r2,'notify')); }

console.log('K2 (N118) S/I Consignee = L/C 글 그대로 · B/L THE 차이 = △');
{ const res={rec:{sinos:{1:{crcf9_consignee:'TO ORDER OF SAMPLE BANK, TEST CITY'}}, basis:{}}}, fx=DOC.siConsignee39(res,{raw});
  ok(fx.length===1&&fx[0].to==='TO THE ORDER OF SAMPLE BANK, TEST CITY'&&res.rec.sinos[1].crcf9_consignee==='TO THE ORDER OF SAMPLE BANK, TEST CITY','前回 「TO ORDER OF」 → L/C 「TO THE ORDER OF」 (THE 까지 · L/C 가 이김)',fx);
  const res2={rec:{sinos:{1:{crcf9_consignee:'TO THE ORDER OF SAMPLE BANK, TEST CITY'}}, basis:{}}}; DOC.siConsignee39(res2,{raw}); ok(res2.rec.sinos[1].crcf9_consignee==='TO THE ORDER OF SAMPLE BANK, TEST CITY','이미 L/C 글 = 그대로'); }
{ const raw2=raw.replace('TO THE ORDER OF SAMPLE BANK','TO ORDER OF SAMPLE BANK'), res={rec:{sinos:{1:{crcf9_consignee:'TO THE ORDER OF SAMPLE BANK, TEST CITY'}}, basis:{}}}; DOC.siConsignee39(res,{raw:raw2}); ok(res.rec.sinos[1].crcf9_consignee==='TO ORDER OF SAMPLE BANK, TEST CITY','L/C 가 「TO ORDER OF」 면 그대로 (THE 넣지 않음)',res.rec.sinos[1]); }
{ const its=DOC.blkList({lc:L, lcText:raw, kind:'draft', si:{}, cp:{booking:{}, containers:[]}}).filter(x=>x.id==='consignee'), r=DOC.blkRun(its, D('BILL OF LADING\nCONSIGNEE\nTO ORDER OF SAMPLE BANK, TEST CITY\nNOTIFY PARTY\nX'));
  ok(r.items[0].ok===false&&!r.items[0].minor&&r.items[0].the===true,'B/L 「TO ORDER OF」 ↔ L/C 「TO THE ORDER OF」 = ✗ (v0.48.6 결정 #19 · 전 △)',r.items[0]); }

console.log('K3 (N119) ACL (D/R) 의 B/L 형태');
{ ok(DOC.aclBlKind('DOCK RECEIPT B/L SURRENDERED',{})==='SURRENDERED'&&DOC.aclBlKind('ACL ... TELEX RELEASE',{})==='SURRENDERED'&&DOC.aclBlKind('SEA WAYBILL',{})==='SWB'&&DOC.aclBlKind('ACL',{originals:{text:'3'}})==='OBL'&&DOC.aclBlKind('ACL',{originals:{text:'0'}})==='SWB'&&DOC.aclBlKind('ACL',{})===''&&DOC.aclBlKind('B/L MUST BE SURRENDERED',{originals:{text:'3'}})==='OBL','D/R 글자 · 원본 통수 → 형태 (약관 「MUST BE SURRENDERED」 = 형태 아님)');
  const f={allow:['OBL'], status:'確定', loc:'46A-2'}, r=DOC.aclFormItem({verdict:'完全一致', items:[{key:'vessel',status:'MATCH'}], kinds:{}}, f, 'SURRENDERED');
  ok(r.verdict==='相違あり'&&r.items.find(i=>i.key==='blform').status==='DIFF'&&r.kinds['相違:L/C:B/L の形']===1,'L/C OBL ↔ D/R Surrendered = ACL 相違 (실례 NNT 꼴)',r);
  const r2=DOC.aclFormItem({verdict:'完全一致', items:[], kinds:{}}, f, 'OBL'), r3=DOC.aclFormItem({verdict:'完全一致', items:[], kinds:{}}, Object.assign({},f,{status:'不明 (2回で違う)'}), 'SWB');
  ok(r2.verdict==='完全一致'&&r2.items[0].status==='MATCH'&&r3.items.length===0,'같음 = 一致 · L/C 형태 不明 = 줄 없음');
  ok(/DOC\.aclFormItem\(c, DOC\.blFormOf\(cp\.lc\), r\.blForm\)/.test(fnSrc('aclCompareOne')),'ACL 대조 (aclCompareOne) 에 형태 줄');
  const ch=DOC.chainAclItems({items:[{key:'blform', label:'B/L の形', status:'DIFF', expected:'OBL', actual:'Surrendered'}]}); ok(ch[0].key==='blform'&&ch[0].ok===false,'鎖 acl 열 = B/L 체크와 같은 줄 (blform)',ch);
  const m=DOC.aclMailDraft({invoice:'NTS2699-01', items:[{group:'L/C', key:'blform', label:'B/L の形（L/C ↔ ACL · N119）', status:'DIFF', expected:'OBL', actual:'Surrendered'}]},{iv:'NTS2699-01'}); ok(/B\/L TYPE/.test(m.body)&&/OBL/.test(m.body),'訂正依頼 下書き 에 그 줄',m.body.slice(0,300)); }

console.log('K4 보험 날짜 < B/L = ✓ · FREE TIME = △ 그대로');
{ const a=DOC.fdc42A('NOV 14 2026','2026-11-16',''); ok(a.ok===true&&!a.minor&&/UCP 28\(e\)/.test(a.why),'보험 < B/L 선적일 = ✓',a); ok(DOC.fdc42A('NOV 17 2026','2026-11-16','').ok===false,'보험 > B/L = ✗ 그대로'); }

console.log('K5 (N120) 前回 = 참고 · L/C どおり');
{ const st=DOC.siState38; ok(st({col:'crcf9_consignee', value:'A', prev:'A', basis:{source_check:'出典不一致'}, lc:true}).s==='unk','L/C 계약 = 前回와 같아도 근거 불일치면 不明 (前回로 確定 0)');
  ok(st({col:'crcf9_consignee', value:'A', prev:'A', basis:{source_check:'出典不一致'}, lc:false, tt:true}).s==='ok','T/T = 前回 그대로 (변화 없음)');
  ok(st({col:'crcf9_remark', value:'A', prev:'A', basis:{}, lc:true}).label===DOC.V45.PREV_REF,'L/C 계약의 前回 출처 표시 = 「前回（参考）」');
  ok(st({col:'crcf9_consignee', value:'B', prev:'A', basis:{quote:[{loc:'46A-1'}], lcRef:'L/C どおり（…）'}, lc:true}).s==='ok','L/C 근거 + 前回와 다름 = 確定 (L/C どおり)');
  ok(/DOC\.V45\.LC_REF/.test(fnSrc('lcBasisMix'))&&/b\.lcRef&&!o\.hasCur/.test(HTML),'S/I 추천 화면 = 「前回と違う」 대신 「L/C どおり」 (L/C 근거가 있을 때)'); }

console.log('T6 측정에서 고침 — (AT) = @ · ### = 続きの印 · OTHER 様式 D/R の字');
{ const D=DOC.blkDocText('TEST CO LTD\nEMAIL INFO@EXAMPLE.TEST');
  ok(DOC.blkFindAll(D,'EMAIL INFO(AT)EXAMPLE.TEST').all.length===1&&DOC.blkFindStrict(D,'INFO(AT)EXAMPLE.TEST').all.length===1,'L/C 의 (AT) = B/L 의 @ (SWIFT 는 @ 를 못 씀)');
  ok(DOC.blkFindAll(DOC.blkDocText('PROFIT (AT) COST'),'PROFIT (AT) COST').all.length===1,'B/L 에도 (AT) 그대로면 그대로 찾음');
  const D2=DOC.blkDocText('#TEST CO #LOT 1, ROAD 3, TAY ### Place of Receipt\nX\n### NINH PROVINCE, VIET NAM');
  ok(DOC.blkFindAll(D2,'TAY, NINH PROVINCE, VIET NAM').all.length===1,'「###」 = 「**」 와 같은 이어짐 표시');
  ok(DOC.blkFindAll(DOC.blkDocText('A #B #C'),'A B C').all.length===1,'「#」 하나 (구분 기호) 는 이어짐 표시가 아님');
  ok(/const tx=pages\.map\(/.test(HTML)&&!/const tx=sc\?'':pages/.test(HTML),'ACL 이 OTHER · SCAN 양식 (AI 판독) 이어도 글자층이 있으면 B/L 형태를 글자로 읽음 (D/R 「SURRENDERED」)');
  ok(DOC.aclBlKind('No. of Original B/L (3 ORIGINALS with NON-NEGOTIABLE COPY)\nBOOKING NO. TEST\nSURRENDERED',{originals:'3'})==='SURRENDERED','D/R 에 「SURRENDERED」 단독 = 원본 통수보다 먼저'); }

console.log('v0.44 ↔ v0.45 — 바뀐 함수');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','098f4b0:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','b4b3f89:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })()), changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-core:blkList','doc-core:siConsignee39','doc-core:aclMailDraft','doc-core:fdc42A','doc-core:siState38','doc-core:siFieldState','doc-app:aclCompareOne','doc-app:lcBasisMix','doc-core:blkDoc','doc-core:blkFindStrict'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = K1 · K3 · K4 · K5 만 ('+changed.length+')',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone});
  ['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAi','blChkAtt','certAdd','dropSave'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','guardLearn','judgeIv','todoRow','insPlan'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n)); }
else console.log('  (git 기록 없음 — 비교 생략)');
console.log((fail?'FAIL':'PASS')+' v45 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
