/* v0.49.6.8 시험 (지시서 D-00 R48 · 결정 #53 · D-26 ① ② · D-28 2 · 3 · 4 · D-29 6 · 7 · REQ-16) — S/I 推薦 (L/C)
   가짜 거래처 example.test · 가짜 번호 TST… · 가짜 항구 SAMPLE … · 네트워크 없음 · 쓰기 0. node v4968.js [html]
   (0) 판 0.49.6.8 · 푸터 ✦ · r48 로 되돌리면 v0.49.6.7 (3e01505) 와 바이트 같음 · 바뀐 함수 · 새 함수 · 쓰기 함수 (siWrite0 만) · lc_read 1.4 고정 · manual m7
   (a) LC NO = 「번호 DATED ON MMM DD, YYYY」 (31C) · 같은 번호 · 같은 날 (FEB 6 ↔ FEB 06) = 그대로 · 날이 다름 = 고침 · 31C 없음 = 번호만 + 不明
   (b) 揚地: 「PLS SEE FIELD 47A」 = 47A 의 港 문장 · 2 개 이상 = 港を選んでください · 47A 에 없음 = 空 + 不明 · 「AND/OR」 쪼갬 (국가만 붙임) · 「/」 그대로 · 「OR」 = 옛 판과 같음
   (c) 支払期限 割合 = 前回 S/I 꼴 (있음 = L/C 의 말로 붙임 · 없음 = 뺌 · 前回 없음 = 뺌) · 根拠 「前回 S/I（…）に合わせました」
   (d) :50 「SEE FIELD 47A」 = Notify 住所 空 + 不明 + must (쓰기 전 막음 siMust48) · 두 줄 이름 = 住所 앞 줄까지 · B/L チェック Notify 기대값 = 옛 판 그대로
   (e) Shipper 4 칸: 今の S/I → 会社マスター (ACL 엔진 D03) · L/C Shipper 조건 = 不明 (값 안 바꿈) · fieldHead 에 4 칸 · T/T · 仮 = 안 넣음 · 門番 guardDv = 4 칸 허용 · HS 고치기 안 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r49').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.9 (R49): R49 바뀜을 되돌려 v0.49.6.8 로 봄 (새 줄 = v4969.js) */
const R48=require('./r48'), acorn=require('acorn');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3e01505:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const LAB={'20':'DOCUMENTARY CREDIT NUMBER','31C':'DATE OF ISSUE','42C':'DRAFTS AT','42P':'NEGOTIATION/DEFERRED PAYMENT DETAILS','44B':'PLACE OF FINAL DESTINATION','44F':'PORT OF DISCHARGE','45A':'DESCRIPTION OF GOODS','46A':'DOCUMENTS REQUIRED','47A':'ADDITIONAL CONDITIONS','50':'APPLICANT','59':'BENEFICIARY'};
const raw=o=>Object.entries(o).map(([t,v])=>LAB[t]+' :'+t+'\n'+v).join('\n');

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.8<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.8'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.8 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R48.html(HTML)===OLD,'r48 로 되돌리면 v0.49.6.7 (3e01505) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:lcPrevSi','doc-app:siDeadlineApply','doc-app:siRecommend','doc-app:siWrite0','doc-core:blkList','doc-core:lcExpect','doc-core:lcPodCands37','doc-core:notify46','doc-core:siHs38','doc-core:siLc37','doc-core:siNotify38','doc-core:ttRecommend'],'바뀐 함수 = S/I 推薦 (L/C) 후처리 · siWrite0 (쓰기 전 막음) · blkList (B/L 기대값 옛 꼴 유지)');
  eq(gone,[],'없어진 함수 0'); eq(added,['doc-core:lc50','doc-core:lcNoDated','doc-core:lcNoSame48','doc-core:lcShipperReq','doc-core:pod47A','doc-core:siLcNo48','doc-core:siMust48','doc-core:siPay48','doc-core:siShipper48'],'새 함수 9');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|\w*[Dd]raft\w*Run|\w*[Aa]uto\w*Save\w*|siPlan|siVerify|siEditField|siFixDeadline)$/, ks=Object.keys(A).filter(k=>W.test(k));
  const ch=ks.filter(k=>A[k]!==B[k]); eq(ch,['doc-app:siWrite0'],'쓰기 함수 바뀜 = siWrite0 만 (허용 · 쓰기 전 막음 1 줄) · siExecute · siWrite · dvWrite · guardDv · siPlan · lcReadNow 문자 그대로 ('+ks.length+')');
  ['genCheck','gcPhrase','fdcDocReq','blkRun','blkFindAll','lcNameSub','lcPartyName','siConsignee39','lcConsignee46','payDeadline37','payDeadlineOf','siLcFix','siDeadlineFix','siState38'].forEach(f=>ok(A['doc-core:'+f]&&A['doc-core:'+f]===B['doc-core:'+f],'그대로 '+f));
} else ok(false,'3e01505 를 읽지 못함');
ok(/const LC_LIB = \{commit:'24c66b627ccd7a776dc75c7990ebb9ed989437fc', path:'tools\/lc_read_lib\.mjs', sha256:'9ab2322df37e88dfdade17fbfbffef453241578200b3f7c30609f03ae4108c26', ver:'1\.4'\}/.test(HTML),'lc_read 1.4 고정 (24c66b6 · sha256)');
{ const MJ=JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')); ok(+String(MJ.version).slice(1)>=7&&/^v0\.49\.6\.(8|9|12|13|15|16|17|20|21|22|23|24|25|26|27|28|31|33|35|36|37|38|39|40|41|42|43|44|45|46|48|49|50|51|52|53|54|55|56|57|58|59|60|62|63|64|65|66|67|68|69|70|71|75|76|77|78)$/.test(MJ.tool),'manual.json m7 이상 · tool v0.49.6.8 이상 (R49 = m8)',[MJ.version,MJ.tool]);
  const s4=MJ.sections.find(s=>/^S\/I$/.test(s.title)); ok(s4&&/DATED ON/.test(s4.md)&&/SEE FIELD 47A/.test(s4.md)&&/AND\/OR/.test(s4.md)&&/前回の S\/I に合わせ/.test(s4.md)&&/Shipper/.test(s4.md)&&/止まります/.test(s4.md),'manual 4 = LC No · 47A · AND/OR · 割合 · Shipper · 쓰기 막음',s4&&s4.title); }
ok(!/[가-힣]/.test(JSON.stringify(DOC.V4968)),'V4968 화면 글자 한글 0'); ok(!/D-(?!0[1-4]\b)\d\d|#\d\d|\bN\d{2,3}\b/.test(JSON.stringify(DOC.V4968)),'V4968 결정 · N 번호 0 (TOOL 이름 D-01 ~ D-04 제외)');
if(OLD) eq(DOC.podInCands('SAMPLE A PORT',['SAMPLE A PORT, TESTLAND']),DOC0.podInCands('SAMPLE A PORT',['SAMPLE A PORT, TESTLAND']),'측정 podInCands 그대로');

console.log('(a) LC NO');
{ const lc={lc_no:'TST0001', issue_date:'2026-12-08'};
  eq(DOC.lcNoDated(lc),{no:'TST0001', date:'DEC 08, 2026', ok:true, text:'TST0001 DATED ON DEC 08, 2026'},'(a)-1 番号 DATED ON DEC 08, 2026 (日 2 桁 · REQ-16 꼴)');
  eq(DOC.lcExpect('cr49f_lc_no','TST0001',{lc}),'TST0001 DATED ON DEC 08, 2026','(a)-2 番号だけ → DATED ON 붙임 (옛 판 = 번호만)');
  if(DOC0) eq(DOC0.lcExpect('cr49f_lc_no','TST0001',{lc}),'TST0001','(a)-2\' 옛 판 = 번호만');
  eq(DOC.lcExpect('cr49f_lc_no','TST0001 DATED ON DEC 8, 2026',{lc}),'TST0001 DATED ON DEC 8, 2026','(a)-3 같은 날 · 쓰는 꼴만 다름 (DEC 8) = 그대로');
  eq([DOC.lcExpect('cr49f_lc_no','tst0001 dated on dec 08, 2026',{lc}),DOC.lcExpect('cr49f_lc_no','TST 0001 DATED ON DEC 08, 2026',{lc}),DOC.lcExpect('cr49f_lc_no','TST0001 DATED ON DEC 08,2026',{lc}),DOC.lcExpect('cr49f_lc_no','tst0001',{lc:{lc_no:'TST0001'}})],['TST0001 DATED ON DEC 08, 2026','TST0001 DATED ON DEC 08, 2026','TST0001 DATED ON DEC 08, 2026','TST0001'],'(a)-3\' 엄격 (#20): 소문자 · 번호 안 공백 · 쉼표 뒤 공백 없음 = L/C 꼴로 고침 (느슨해짐 0)');
  eq(DOC.lcExpect('cr49f_lc_no','TST0001 DATED ON DEC 09, 2026',{lc}),'TST0001 DATED ON DEC 08, 2026','(a)-4 다른 날 = L/C 31C 로');
  eq(DOC.lcExpect('cr49f_lc_no','TST0002 DATED ON DEC 08, 2026',{lc}),'TST0001 DATED ON DEC 08, 2026','(a)-5 다른 번호 = L/C 로');
  eq(DOC.lcExpect('cr49f_lc_no','TST0001',{lc:{lc_no:'TST0001', issue_date:null}}),'TST0001','(a)-6 31C 없음 = 번호만');
  const r={rec:{sinos:{1:{cr49f_lc_no:'TST0001'},2:{cr49f_lc_no:'TST0001'}},basis:{}}, fieldHead:DOC.SI_HEAD_COLS.slice()};
  DOC.siLcFix(r,{lc}); DOC.siLcNo48(r,lc); eq([r.rec.sinos[1].cr49f_lc_no,r.rec.sinos[2].cr49f_lc_no],['TST0001 DATED ON DEC 08, 2026','TST0001 DATED ON DEC 08, 2026'],'(a)-7 siLcFix (推薦 · 保存した推薦) = DATED ON');
  eq(DOC.siState38({col:'cr49f_lc_no', value:r.rec.sinos[1].cr49f_lc_no, prev:null, basis:r.rec.basis[1].cr49f_lc_no, lc:true}).s,'ok','(a)-8 31C 있음 = 확정');
  const r2={rec:{sinos:{1:{cr49f_lc_no:'TST0001'}},basis:{}}}; DOC.siLcNo48(r2,{lc_no:'TST0001'}); const st=DOC.siState38({col:'cr49f_lc_no', value:'TST0001', prev:null, basis:r2.rec.basis[1].cr49f_lc_no, lc:true});
  eq([st.s,/31C/.test(st.why)],['unk',true],'(a)-9 31C 없음 = 不明 (黄) 「31C を読めません」'); }

console.log('(b) 揚地');
{ const R1=raw({'44F':'PLS SEE FIELD 47A','47A':'1. ALL DOCUMENTS IN ENGLISH\n11/ PORT OF DISCHARGE/AIRPORT OF DESTINATION: SAMPLE A PORT IN TESTLAND CITY, TESTLAND AND/OR SAMPLE B PORT IN TESTLAND CITY, TESTLAND\n12. OTHER'});
  const p=DOC.lcPodCands37(R1); eq([p.tag,p.cands,p.see],['44F',['SAMPLE A PORT IN TESTLAND CITY, TESTLAND','SAMPLE B PORT IN TESTLAND CITY, TESTLAND'],'PLS SEE FIELD 47A'],'(b)-1 REQ 꼴: 44F 「PLS SEE FIELD 47A」 → 47A 港 2 개');
  if(DOC0) eq(DOC0.lcPodCands37(R1).cands,['PLS SEE FIELD 47A'],'(b)-1\' 옛 판 = 가리킴 글 그대로');
  const res={rec:{sinos:{1:{crcf9_place_of_delivery_1:'PLS SEE FIELD 47A',crcf9_place_of_delivery_2:'',crcf9_port_of_discharge:'PLS SEE FIELD 47A'}},basis:{}}};
  DOC.siLc37(res,{raw:R1}); const o=res.rec.sinos[1], b=res.rec.basis[1];
  eq([o.crcf9_place_of_delivery_1,o.crcf9_port_of_discharge,!!b.crcf9_place_of_delivery_1.pick,b.crcf9_place_of_delivery_1.cands.length],['','',true,2],'(b)-2 2 개 = 空 + 港を選んでください (자동 확정 0) · 揚地 (自由) 도');
  const R2=raw({'44B':'PLS SEE FIELD 47A','47A':'7/ FIELD 44B/ PLACE OF FINAL DESTINATION/ FOR TRANSPORTATION TO/ PLACE OF DELIVERY: SAMPLE A/SAMPLE B/SAMPLE C PORT IN TESTLAND'});
  const res2={rec:{sinos:{1:{crcf9_place_of_delivery_1:'PLS SEE FIELD 47A'}},basis:{}}}; DOC.siLc37(res2,{raw:R2});
  eq(res2.rec.sinos[1].crcf9_place_of_delivery_1,'SAMPLE A/SAMPLE B/SAMPLE C PORT IN TESTLAND','(b)-3 47A 1 개 (「/」 = 쪼개지 않음) = 그 문장');
  ok(/47A/.test(res2.rec.basis[1].crcf9_place_of_delivery_1.basis)&&/PLS SEE FIELD 47A/.test(res2.rec.basis[1].crcf9_place_of_delivery_1.basis),'(b)-4 根拠 = 「47A の原文 (44B は 「PLS SEE FIELD 47A」)」');
  const R3=raw({'44F':'SEE FIELD 47A','47A':'1. ALL DOCUMENTS IN ENGLISH'}); const res3={rec:{sinos:{1:{crcf9_place_of_delivery_1:'SEE FIELD 47A',crcf9_port_of_discharge:'SEE FIELD 47A'}},basis:{}}}; DOC.siLc37(res3,{raw:R3});
  eq([res3.rec.sinos[1].crcf9_place_of_delivery_1,res3.rec.sinos[1].crcf9_port_of_discharge,DOC.siState38({col:'crcf9_place_of_delivery_1',value:'',basis:res3.rec.basis[1].crcf9_place_of_delivery_1,lc:true}).s],['','','unk'],'(b)-5 47A 에 港 문장 없음 = 空 + 不明 (가리킴 글을 넣지 않음)');
  eq(DOC.lcPodCands37(raw({'44B':'SAMPLE LAT AND/OR SAMPLE NH TERMINAL, TESTLAND'})).cands,['SAMPLE LAT, TESTLAND','SAMPLE NH TERMINAL, TESTLAND'],'(b)-6 AND/OR = 2 개 · 앞 항구에 「, 국」 만 (TERMINAL 안 만듦)');
  eq(DOC.lcPodCands37(raw({'44B':'SAMPLE A PORT AND/OR SAMPLE B PORT, TESTLAND'})).cands,['SAMPLE A PORT, TESTLAND','SAMPLE B PORT, TESTLAND'],'(b)-7 「A PORT AND/OR B PORT, 국」');
  eq(DOC.lcPodCands37(raw({'44B':'SAMPLE PORT/SAMPLE CITY'})).cands,['SAMPLE PORT/SAMPLE CITY'],'(b)-8 「/」 = 그대로 1 개 (N73)');
  const OR=raw({'44B':'SAMPLE A OR SAMPLE B OR SAMPLE C PORT IN TESTLAND'}); eq(DOC.lcPodCands37(OR).cands,['SAMPLE A PORT IN TESTLAND','SAMPLE B PORT IN TESTLAND','SAMPLE C PORT IN TESTLAND'],'(b)-9 OR = 옛 판과 같음');
  if(DOC0) eq(DOC.lcPodCands37(OR),DOC0.lcPodCands37(OR),'(b)-9\' OR 결과 옛 판과 바이트 같음');
  const R4=raw({'44B':'REFER FIELD 47A','47A':'13. CONTINUE FIELD 44B: PLACE OF FINAL DESTINATION/PLACE OF DELIVERY: SAMPLE A OR SAMPLE B PORT IN TESTLAND'}); eq(DOC.lcPodCands37(R4).cands,['SAMPLE A PORT IN TESTLAND','SAMPLE B PORT IN TESTLAND'],'(b)-10 「REFER FIELD 47A」 · 「CONTINUE FIELD 44B:」 꼴'); }

console.log('(c) 支払期限 割合');
{ const T='90 DAYS FROM B/L DATE FOR 100PCT VALUE OF INVOICE';
  eq([DOC.ratioOf48(T),DOC.ratioOf48('AT 90 DAYS AFTER B/L DATE FOR 100 PERCENT INVOICE VALUE IN DUPLICATE'),DOC.ratioOf48('FOR 100PCT OF INVOICE VALUE'),DOC.ratioOf48('90 DAYS AFTER B/L DATE')],['FOR 100PCT VALUE OF INVOICE','FOR 100 PERCENT INVOICE VALUE','FOR 100PCT OF INVOICE VALUE',''],'(c)-1 割合 말 (L/C 그대로 · 通数 IN DUPLICATE 는 안 붙임)');
  const mk=pd=>({rec:{sinos:{1:{crcf9_payment_deadline:'90 DAYS FROM B/L DATE'},2:{crcf9_payment_deadline:'90 DAYS FROM B/L DATE'}},basis:{}}, prevSi:pd===undefined?null:{no:'LRS-TST01',sinos:{1:{crcf9_payment_deadline:pd}}}});
  const a=mk('90 DAYS AFTER B/L DATE FOR 100PCT OF INVOICE VALUE'); DOC.siPay48(a,{tenor:T, tag:'42P', prevLabel:'LRS-TST01 · 2026-11-01'});
  eq([a.rec.sinos[1].crcf9_payment_deadline,a.rec.sinos[2].crcf9_payment_deadline],[T,T],'(c)-2 前回에 割合 있음 = L/C 의 말로 붙임 (sino 1 · 2)');
  ok(/前回 S\/I（LRS-TST01 · 2026-11-01）に合わせました/.test(a.rec.basis[1].crcf9_payment_deadline.basis),'(c)-3 根拠 「前回 S/I（契約 · 日付）に合わせました」',a.rec.basis[1].crcf9_payment_deadline);
  const b=mk('90 DAYS FROM B/L DATE'); DOC.siPay48(b,{tenor:T, tag:'42P', prevLabel:'LRS-TST01'}); eq(b.rec.sinos[1].crcf9_payment_deadline,'90 DAYS FROM B/L DATE','(c)-4 前回에 割合 없음 = 뺌');
  const c=mk(undefined); DOC.siPay48(c,{tenor:T}); eq(c.rec.sinos[1].crcf9_payment_deadline,'90 DAYS FROM B/L DATE','(c)-5 前回 없음 = 뺌 (N72)'); ok(/前回 S\/I なし/.test(c.rec.basis[1].crcf9_payment_deadline.basis),'(c)-6 根拠 = 前回なし');
  const d=mk('90 DAYS FROM B/L DATE FOR 100PCT OF INVOICE VALUE'); DOC.siPay48(d,{tenor:'90 DAYS FROM B/L DATE'}); eq(d.rec.sinos[1].crcf9_payment_deadline,'90 DAYS FROM B/L DATE','(c)-7 L/C 에 割合 없음 = 前回에 있어도 안 만듦');
  const e=mk('90 DAYS AFTER B/L DATE FOR 100PCT OF INVOICE VALUE'); DOC.siPay48(e,{tenor:T}); DOC.siPay48(e,{tenor:T}); eq(e.rec.sinos[1].crcf9_payment_deadline,T,'(c)-8 두 번 돌려도 같음 (保存した推薦 다시 읽기)');
  eq(DOC.dlSame(T,'90 DAYS FROM B/L DATE'),true,'(c)-9 측정 dlSame (割合 빼고 비교) 그대로'); }

console.log('(d) :50 SEE FIELD 47A · Notify');
{ const A46='1. FULL SET OF CLEAN ON BOARD BILLS OF LADING MADE OUT TO ORDER OF SAMPLE BANK NOTIFY APPLICANT WITH FULL NAME AND ADDRESS';
  const R=raw({'46A':A46,'50':'SAMPLE-TEST PAPER JOINT STOCK\nCOMPANY. ADD: SEE FIELD 47A'}), N=DOC.notify46(R);
  eq([N.kind,N.name,N.address,N.see],['applicant','SAMPLE-TEST PAPER JOINT STOCK COMPANY','',true],'(d)-1 「COMPANY. ADD: SEE FIELD 47A」 = 이름 2 줄 · 住所 空 · see');
  if(DOC0) eq(DOC0.notify46(R).address,'COMPANY. ADD: SEE FIELD 47A','(d)-1\' 옛 판 = 가리킴 글이 住所');
  eq(DOC.lc50(raw({'50':'SAMPLE DONG JOINT STOCK COMPANY OF BEN\nTRE\nADDRESS: SEE FIELD 47A'})).name,'SAMPLE DONG JOINT STOCK COMPANY OF BEN TRE','(d)-2 「… OF BEN / TRE / ADDRESS: SEE …」 = 住所 앞 줄까지');
  eq(DOC.lc50(raw({'50':'PT. SAMPLE KERTAS, TBK.\nSEE FIELD 47A POINT 24'})).name,'PT. SAMPLE KERTAS, TBK.','(d)-3 「TBK.」 점 그대로');
  eq(DOC.lc50(raw({'50':'SAMPLE CO LTD\n12 SAMPLE ROAD\nTESTCITY'})),{name:'SAMPLE CO LTD', first:'SAMPLE CO LTD', line0:'SAMPLE CO LTD', addr0:'12 SAMPLE ROAD\nTESTCITY', address:'12 SAMPLE ROAD\nTESTCITY', see:false},'(d)-4 住所 표시 없음 = 옛 판과 같은 나누기');
  const res={rec:{sinos:{1:{crcf9_notify_party:'SAMPLE-TEST PAPER JOINT STOCK', crcf9_address:'ADD: SEE FIELD 47A'},2:{crcf9_notify_party:'X', crcf9_address:''}},basis:{}}};
  DOC.siNotify38(res,{raw:R, prev:{}}); const o=res.rec.sinos[1], b=res.rec.basis[1];
  eq([o.crcf9_address,b.crcf9_address.unk,b.crcf9_address.must,o.crcf9_notify_party],['',true,true,'SAMPLE-TEST PAPER JOINT STOCK COMPANY'],'(d)-5 住所 = 空 + 不明 + 쓰기 전 막음 · 이름 = 2 줄 (AI 가 첫 줄만일 때)');
  eq(res.rec.sinos[2].crcf9_notify_party,'X','(d)-6 AI 이름이 첫 줄과 다르면 안 바꿈');
  const must=DOC.siMust48(res,{sinos:{1:{crcf9_address:''},2:{crcf9_address:''}}}); eq(must.map(x=>x.sn+'|'+x.col),['1|crcf9_address','2|crcf9_address'],'(d)-7 siMust48 = 空 이면 막음 (sino 1 · 2)');
  eq(DOC.siMust48(res,{sinos:{1:{crcf9_address:'5 SAMPLE STREET, TESTCITY'},2:{crcf9_address:'5 SAMPLE STREET'}}}),[],'(d)-8 担当が入れた = 막지 않음');
  const res2={rec:{sinos:{1:{crcf9_notify_party:'N', crcf9_address:'5 SAMPLE STREET (FROM 47A)'}},basis:{}}}; DOC.siNotify38(res2,{raw:R, prev:{}});
  eq([res2.rec.sinos[1].crcf9_address,res2.rec.basis[1].crcf9_address.unk,!!res2.rec.basis[1].crcf9_address.must],['5 SAMPLE STREET (FROM 47A)',true,false],'(d)-9 AI 가 주소를 넣었으면 = 그대로 + 不明 (막지 않음)');
  /* B/L チェック Notify 기대값 = 옛 판과 같은 글 (blkList) */
  if(DOC0){ const L={bl:{notify_text:'NOTIFY APPLICANT'}}; const w=(D)=>{ try{ return JSON.stringify((D.blkList(L,{lcText:R})||[]).filter(x=>x.id==='notify').map(x=>x.want)); }catch(e){ return 'ERR '+e.message; } }; eq(w(DOC),w(DOC0),'(d)-10 B/L チェック Notify 기대값 = 옛 판 그대로 (판정 바뀜 0)'); } }

console.log('(e) Shipper 4 欄');
{ eq(DOC.SI_SHIP_COLS,['crcf9_shipper','crcf9_shipper_address','crcf9_shipper_tel','crcf9_shipper_fax'],'(e)-1 4 칸'); ok(DOC.SI_SHIP_COLS.every(c=>DOC.SI_HEAD_COLS.indexOf(c)>=0&&DOC.SI_LABEL[c]),'(e)-2 SI_HEAD_COLS · SI_LABEL 에 있음');
  const M={shipperName:'SAMPLE EXPORT CO., LTD.', shipperAddr:'1-2-3 SAMPLE-CHO, TOKYO, JAPAN', shipperTel:'TEL : 03-0000-0000', shipperFax:'FAX : 03-0000-0001'};
  const res={rec:{sinos:{1:{crcf9_consignee:'X'},2:{}},basis:{}}, fieldHead:['crcf9_consignee']};
  DOC.siShipper48(res,{cur:{1:{crcf9_shipper:'NOW SHIPPER CO', crcf9_shipper_address:'', crcf9_shipper_tel:null}}, master:M, raw:raw({'47A':'1. ALL DOCS\n6. SHIPPERS TAX ID NUMBER SHOULD BE MENTIONED ON INVOICE AND ON COLUMN SHIPPER ON B/L\n7. OTHER'})});
  eq(res.rec.sinos[1],{crcf9_consignee:'X', crcf9_shipper:'NOW SHIPPER CO', crcf9_shipper_address:'1-2-3 SAMPLE-CHO, TOKYO, JAPAN', crcf9_shipper_tel:'TEL : 03-0000-0000', crcf9_shipper_fax:'FAX : 03-0000-0001'},'(e)-3 今の S/I → 空 = 会社マスター');
  eq(res.rec.sinos[2].crcf9_shipper,'SAMPLE EXPORT CO., LTD.','(e)-4 S/I 없음 (새 sino) = 会社マスター');
  ok(res.rec.basis[1].crcf9_shipper.unk&&/SHIPPERS TAX ID NUMBER SHOULD BE MENTIONED ON INVOICE AND ON COLUMN SHIPPER ON B\/L」/.test(res.rec.basis[1].crcf9_shipper.flag),'(e)-5 L/C Shipper 조건 = 不明 + 원문 (다음 항 「7.」 안 섞임) · 값은 그대로',res.rec.basis[1].crcf9_shipper);
  eq(res.fieldHead,['crcf9_consignee'].concat(DOC.SI_SHIP_COLS),'(e)-6 fieldHead 에 4 칸 (쓰기 · 다시 읽기)');
  const r0={rec:{sinos:{1:{}},basis:{}}, fieldHead:[]}; DOC.siShipper48(r0,{cur:{}, master:null}); eq([r0.rec.sinos[1].crcf9_shipper, DOC.siState38({col:'crcf9_shipper', value:'', basis:r0.rec.basis[1].crcf9_shipper, lc:true}).s],['','unk'],'(e)-7 마스터 못 읽음 = 空 + 不明');
  eq(DOC.siState38({col:'crcf9_shipper_tel', value:'TEL : 03-0000-0000', prev:null, basis:res.rec.basis[1].crcf9_shipper_tel, lc:true}).s,'ok','(e)-8 会社マスター = 확정');
  /* 門番: 4 칸 PATCH 허용 · 다른 칸 그대로 막음 */
  const G='00000000-0000-4000-8000-000000000001', S1='00000000-0000-4000-8000-000000000002', ctx={contractId:G, siIds:new Set([S1]), detailIds:new Set(), saleDetailIds:new Set(), itemIds:new Set(), nav:{}, sets:{}};
  let e1=''; try{ DOC.guardDv('PATCH','cr49f_s_is',S1,{crcf9_shipper:'A', crcf9_shipper_address:'B', crcf9_shipper_tel:'C', crcf9_shipper_fax:'D'},ctx); }catch(e){ e1=e.message; } eq(e1,'','(e)-9 門番 = Shipper 4 칸 PATCH 허용');
  let e2=''; try{ DOC.guardDv('PATCH','cr49f_s_is',S1,{crcf9_local_agent_note:'X'},ctx); }catch(e){ e2=e.message; } ok(/書き込み禁止/.test(e2),'(e)-10 門番 = 다른 칸 (local_agent_note) 그대로 막음',e2);
  /* T/T · 仮 S/I = Shipper 안 넣음 */
  const h={crcf9_sino:1, crcf9_consignee:'C', crcf9_shipper:'PREV SHIPPER', crcf9_shipper_address:'PREV ADDR'}, prev=[{no:'LRS-TST01', date:'2026-11-01', sis:[h], details:[]}];
  let tt=null; try{ tt=DOC.ttRecommend({no:'LRS-TST02', prev, sale:[], term:'CIF SAMPLE PORT', pod:'', pods:[], lcTent:false, country:'TESTLAND', lcText:'', more:{}}); }catch(e){ ok(false,'(e)-11 ttRecommend',e.message); }
  if(tt) ok(DOC.SI_SHIP_COLS.every(c=>!(c in tt.rec.sinos[1])&&!(c in tt.rec.basis[1])),'(e)-11 T/T 推薦 = Shipper 칸 없음 (옛 판과 같음)');
  /* HS 고치기 = Shipper 칸 안 봄 */
  const hs={rec:{sinos:{1:{crcf9_shipper_address:'4709-10 SAMPLE BUILDING', crcf9_bl_text1:'HS CODE 4709.10'}},basis:{}, details:[{crcf9_hs_code:''}]}};
  DOC.siHs38(hs,{master:[{item_code:'G1', hs_code:'470710'}], sale:[{item:'G1'}], raw:''}); eq([hs.rec.sinos[1].crcf9_shipper_address,hs.rec.sinos[1].crcf9_bl_text1],['4709-10 SAMPLE BUILDING','HS CODE 4707.10'],'(e)-12 HS 고치기: Shipper 住所 안 봄 · B/L 文言 은 그대로 고침'); }

console.log('v4968 pass '+pass+' fail '+fail); process.exit(fail?1:0);
