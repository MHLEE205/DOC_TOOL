/* v0.49.6.21 시험 (지시서 D-00 R71 · 결정 #59 · #52 · #20 · REQ-21) — 가짜 값만 (example.test · TEST · SAMPLE) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.21 · 푸터 ✦ · r71 로 되돌리면 v0.49.6.20 (c8fde4e) 와 바이트 같음 · 바뀐 함수 = siDeadlineApply (앞 함수 부르기) · siTabHtml (표시) · 쓰기 함수 = siEditField · siExecute 만 (지시서 허용)
   (a) 실제 꼴 (REQ-21): L/C 에도 前回 S/I 에도 없는 줄 = 추천에서 빠짐 · 202 → 146 자 · 멈춤 0 · siPlan = sino 2 POST (쓰기 진행) · 근거 칸 = 照合 결과
   (b) L/C 47A 「契約番号を書け」 = 계약번호 줄 남음 · 受益者証明 「CONTRACT NUMBER (契約)」 (N78) = L/C 에 受益者証明 있을 때만
   (c) T/T · 仮 S/I = 前回 그대로 줄 남음 · 前回 의 계약번호만 이번 것으로 바뀐 줄 남음
   (d) 照合하지 않음: 前回 S/I 없음 · L/C 글 없음 · 옛 추천 · 학습한 칸 (바뀜 0)
   (e) 上限 199 · 200 · 201 · 前回 S/I 꼴로 맞춘 안 (들어가면 씀 · 안 들어가면 그대로 = 不明 + 멈춤)
   (f) siEditField 上限 (확인 창 · 글자 수 · 넘으면 書き込む 안 눌림 · 쓰기 0) · (g) siExecute 400 = 일본어 + 원문 접힘
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r75').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.22 (R75): R75 바뀜을 되돌려 v0.49.6.21 로 봄 (새 줄 = v49622.js) */
const R71=require('./r71');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('c8fde4e','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.21<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.21'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.21 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R71.html(HTML)===OLD,'r71 로 되돌리면 v0.49.6.20 (c8fde4e) 와 바이트 같음');
ok(!/[가-힣]/.test((HTML.match(/v0\.49\.6\.21[^\n]*/g)||[]).join('')+(HTML.match(/const V71 = \{[\s\S]*?\};/)||[''])[0]),'v0.49.6.21 주석 · 문구 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:siDeadlineApply','doc-app:siEditField','doc-app:siExecute','doc-app:siTabHtml'],'바뀐 함수 = siDeadlineApply · siTabHtml · (쓰기 · 허용) siEditField · siExecute');
  eq(added,['doc-app:siDeadlineApply0','doc-app:siLineApply71','doc-core:dvErrJa71','doc-core:siLines71','doc-core:siMaxOf71','doc-core:siShape71'],'새 함수'); eq(gone,[],'없어진 함수 0');
  ok(B['doc-app:siDeadlineApply0'].replace('siDeadlineApply0','siDeadlineApply')===A['doc-app:siDeadlineApply'],'siDeadlineApply0 = 옛 siDeadlineApply 그대로 (이름만)');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*|siEditField|siRun|siRecommend|siTtRecommend|siLoadSaved|saveDo)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]).sort(),['doc-app:siEditField','doc-app:siExecute'],'쓰기 함수 ('+W.length+') 중 바뀐 것 = siEditField · siExecute 만 (siPlan · siWrite · siWrite0 · dvWrite · spPut · guard* · siRun 그대로)'); }
else ok(false,'c8fde4e 를 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'使い方 m15 · tool v0.49.6.21 (m16 · v0.49.6.22 허용)',[MJ.version,MJ.tool]);
  const s4=MJ.sections.find(s=>s.id==='4'); ok(!!s4&&/前回 S\/I にも無い行/.test(s4.md)&&/上限/.test(s4.md),'使い方 4 = 外した行 · 上限 1 줄'); ok(!/[가-힣]/.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('(a) 실제 꼴 (REQ-21 · 가짜 글)');
const LC=['DOCUMENTARY CREDIT NUMBER :20 TST0001',' DESCRIPTION OF GOODS AND/OR SERVICES:45A','        + EXAMPLE TEST PAPER - OLD CORRUGATED CONTAINERS SAMPLE (CLEAN & DRY)','        + QUANTITY: 500.00 MT (+/-10 PCT)','        + SPECIFICATION: MOISTURE 12 PCT MAX','        + ORIGIN: JAPAN','--- Page 3 ---','        + PACKING: STANDARD EXPORT PACKING','        + TRADE TERM: CIF EXAMPLE PORT',' DOCUMENTS REQUIRED            :46A','        1/ SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1/ ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.'].join('\n');
const PREV2='EXAMPLE TEST PAPER -OLD CORRUGATED CONTAINERS SAMPLE 95/5 (CLEAN AND DRY)\nSPECIFICATION:\n+ MOISTURE: 12 PCT MAX\n+ORIGIN:JAPAN\n+ PACKING: STANDARD EXPORT PACKING\nCOUNTRY OF ORIGIN: JAPAN';
const BAD='SPECIFICATION DETAILS AS PER THE CONTRACT NO. 2699/0001';
const GOOD='EXAMPLE TEST PAPER - OLD CORRUGATED CONTAINERS SAMPLE (CLEAN & DRY)\n+ SPECIFICATION: MOISTURE 12 PCT MAX\n+ ORIGIN: JAPAN\n+ PACKING: STANDARD EXPORT PACKING';
const mk=(o)=>{ const x=o||{}; return {no:'TST2699-02', engine:'a1_bench v0.14 @0000000 (R2 · マスター)', firstBank:false, prevSi:x.prev===null?null:{no:'TST2699-01', sinos:{1:{crcf9_all:'', crcf9_po_vo:'2699/0000', crcf9_bl_text1:'EXAMPLE TEST PAPER#00000000#XXKGS#XXBALES'}, 2:Object.assign({crcf9_all:PREV2, crcf9_po_vo:'2699/0000', crcf9_bencert_text:''}, x.prev2||{})}},
  rec:{sinos:{1:{crcf9_all:'', crcf9_po_vo:'2699/0001', crcf9_bl_text1:'EXAMPLE TEST PAPER#00000000#XXKGS#XXBALES'}, 2:Object.assign({crcf9_all:x.all||GOOD+'\n'+BAD, crcf9_po_vo:'2699/0001', crcf9_bencert_text:''}, x.s2||{})}, basis:{1:{},2:{crcf9_all:{basis:'LC(45A-1, 45A-4〜6) / 原文どおり', source:'LC(45A-1, 45A-4〜6)'}}}},
  kind:x.kind, learnCtx:{raw:x.raw!=null?x.raw:LC}}; };
{ const res=mk(), before=res.rec.sinos[2].crcf9_all, r=DOC.siLines71(res,{lcText:LC});
  eq(r.skip,'','照合함'); eq(r.drops.map(d=>[d.sn,d.col,d.lines]),[['2','crcf9_all',[BAD]]],'L/C · 前回 어디에도 없는 줄 1 개만 빠짐');
  eq(res.rec.sinos[2].crcf9_all,GOOD,'남은 글 = L/C 45A 줄 그대로 (前回 S/I 꼴 · 줄 순서 그대로)'); eq([before.length,GOOD.length],[before.length,before.length-BAD.length-1],'글자 수 = 빠진 줄 + 줄바꿈 만큼 줄어듦');
  ok(/^照合（書類ツール）: L\/C にも前回 S\/I にも無い行を外しました/.test(res.rec.basis[2].crcf9_all.basis)&&res.rec.basis[2].crcf9_all.basis.indexOf(BAD)>0&&/元の根拠: LC\(45A-1/.test(res.rec.basis[2].crcf9_all.basis),'근거 칸 = 照合 결과로 고쳐 씀 (빠진 줄 · 원래 근거)');
  eq(res.rec.basis[2].crcf9_all.source,'LC(45A-1, 45A-4〜6)','출처 칸 (source) 그대로 = 판정 바뀜 0'); eq(res.lineDrop71,[{sn:'2',col:'crcf9_all',lines:[BAD]}],'화면용 기록 (res.lineDrop71)');
  const again=DOC.siLines71(res,{lcText:LC}); eq([again.drops.length,res.lineDrop71.length],[0,1],'두 번 돌려도 같음 (저장한 추천을 다시 열 때)'); }
{ /* 실제 꼴 길이: 202 → 146 (sino 2 ALL) — 같은 꼴의 가짜 글로 */
  const G=GOOD.replace('EXAMPLE TEST PAPER - OLD CORRUGATED CONTAINERS SAMPLE','EXAMPLE PAPER - OLD CORRUGATED CONTAINERS SAMPLE TEST'), A2=G+'\n'+BAD+'\nSAMPLE TAIL 12345678901234567890';
  const LC2=LC.replace('EXAMPLE TEST PAPER - OLD CORRUGATED CONTAINERS SAMPLE','EXAMPLE PAPER - OLD CORRUGATED CONTAINERS SAMPLE TEST');
  const res=mk({all:A2.length>=202?A2:A2+'X'.repeat(202-A2.length), raw:LC2}); const v0=res.rec.sinos[2].crcf9_all; ok(v0.length>200,'가짜 ALL '+v0.length+' 자 > 200');
  const fin0={sinos:{1:Object.assign({},res.rec.sinos[1]),2:Object.assign({},res.rec.sinos[2])},details:[],edited:{}}; eq(DOC.siMust48(res,fin0).map(x=>x.col),['crcf9_all'],'고치기 전 = 上限 멈춤 (v0.49.6.17)');
  DOC.siLines71(res,{lcText:LC2}); const v1=res.rec.sinos[2].crcf9_all; ok(v1.length<=200,'빠진 뒤 '+v1.length+' 자 ≤ 200');
  const fin={sinos:{1:Object.assign({},res.rec.sinos[1]),2:Object.assign({},res.rec.sinos[2])},details:[{crcf9_productname:'EXAMPLE ITEM',crcf9_hs_code:'0000.00'}],edited:{}};
  eq(DOC.siMust48(res,fin),[],'멈춤 0 = 「COMPASS に書き込む」 진행');
  const sale=[{cr49f_sale_detailid:'sd-1', _cr49f_item_id_value:'it-1', item:'EXAMPLE ITEM'}], cur1={sis:[Object.assign({cr49f_s_iid:'si-1',crcf9_sino:1,_details:[{crcf9_s_i_detailid:'d-1',_crcf9_sale_detail_id_value:'sd-1',crcf9_productname:'EXAMPLE ITEM',crcf9_hs_code:'0000.00'}]},res.rec.sinos[1])],details:[]};
  const ops=DOC.siPlan(cur1,fin,sale); eq(ops.filter(o=>o.set==='cr49f_s_is').map(o=>[o.method,o.sino]),[['POST',2]],'COMPASS 에 sino 1 만 있는 지금 = sino 2 만 POST (sino 1 바뀜 0)');
  ok(ops.find(o=>o.sino===2&&o.set==='cr49f_s_is').body.crcf9_all===v1,'POST 의 ALL = 빠진 뒤 글'); }

console.log('(b) L/C 47A 계약번호 · N78 受益者証明');
{ const LC47=LC+'\n        4. ALL REQUIRED DOCUMENTS MUST SHOW SALES CONTRACT NO. AND\n        CONTRACT DATE (UNLESS OTHERWISE STATED)\n        DATE 26TH NOVEMBER, 2026';
  const line='CONTRACT NO.: 2699/0001 DATED 26TH NOVEMBER, 2026.', res=mk({all:GOOD+'\n'+line, raw:LC47}); const r=DOC.siLines71(res,{lcText:LC47});
  eq(r.drops,[],'L/C 47A 가 契約番号を書け = 계약번호 줄 남음'); eq(res.rec.sinos[2].crcf9_all,GOOD+'\n'+line,'값 그대로');
  const res2=mk({all:GOOD+'\n'+line}); DOC.siLines71(res2,{lcText:LC}); eq(res2.rec.sinos[2].crcf9_all,GOOD,'L/C 에 契約番号の指示 없음 = 그 줄 빠짐');
  const res3=mk({all:GOOD+'\nCONTRACT NO.: 2699/0001 FOR EXAMPLE UNKNOWNWORD', raw:LC47}); DOC.siLines71(res3,{lcText:LC47}); eq(res3.rec.sinos[2].crcf9_all,GOOD,'계약번호가 있어도 L/C · 前回 에 없는 낱말 = 빠짐'); }
{ const LCB=LC+'\n        5/ BENEFICIARY\'S CERTIFICATE CERTIFYING THAT ONE SET OF NON-NEGOTIABLE DOCUMENTS HAS BEEN SENT.';
  const res=mk({s2:{crcf9_bencert_text:'CONTRACT NUMBER (TST2699-02)'}, raw:LCB}); const r=DOC.siLines71(res,{lcText:LCB}); eq(res.rec.sinos[2].crcf9_bencert_text,'CONTRACT NUMBER (TST2699-02)','受益者証明 = CONTRACT NUMBER (今回の契約) 남음 (N78)');
  ok(r.cols.some(c=>c.col==='crcf9_bencert_text'&&c.n.rule===1),'출처 = 規則');
  const res2=mk({s2:{crcf9_bencert_text:'CONTRACT NUMBER (TST2699-02)'}}); DOC.siLines71(res2,{lcText:LC}); eq(res2.rec.sinos[2].crcf9_bencert_text,'','L/C 에 受益者証明 없음 = 빠짐');
  const res3=mk({s2:{crcf9_bencert_text:'CONTRACT NUMBER (TST2699-77)'}, raw:LCB}); DOC.siLines71(res3,{lcText:LCB}); eq(res3.rec.sinos[2].crcf9_bencert_text,'','다른 계약번호 = 빠짐'); }

console.log('(c) T/T · 前回 의 계약번호만 바뀐 줄');
{ const tt=mk({kind:'tt', raw:'', all:PREV2}); const r=DOC.siLines71(tt,{lcText:''}); eq([r.skip,r.drops],['',[]],'T/T 前回 그대로 = 남음'); eq(tt.rec.sinos[2].crcf9_all,PREV2,'값 그대로');
  const t2=mk({kind:'tt', raw:'', all:PREV2+'\nNEW LINE NOT IN PREVIOUS'}); DOC.siLines71(t2,{lcText:''}); eq(t2.rec.sinos[2].crcf9_all,PREV2,'T/T 前回 에 없는 줄 = 빠짐');
  const tn=mk({kind:'tent', raw:'', all:PREV2}); eq(DOC.siLines71(tn,{lcText:''}).drops,[],'仮 S/I 前回 그대로 = 남음');
  const p=mk({prev2:{crcf9_invoicetext:'Annex No: 2699/0000'}, s2:{crcf9_invoicetext:'Annex No: 2699/0001'}}); DOC.siLines71(p,{lcText:LC}); eq(p.rec.sinos[2].crcf9_invoicetext,'Annex No: 2699/0001','前回 의 줄 + 이번 계약번호 = 남음');
  const q=mk({prev2:{crcf9_invoicetext:'Annex No: 2699/0000'}, s2:{crcf9_invoicetext:'Annex No: 2699/9999'}}); DOC.siLines71(q,{lcText:LC}); eq(q.rec.sinos[2].crcf9_invoicetext,'','계약번호가 아닌 다른 번호 = 빠짐');
  const ph=mk({s2:{crcf9_bl_text1:'EXAMPLE TEST PAPER#00000000#XXKGS#XXBALES\n**#XX'}}); DOC.siLines71(ph,{lcText:LC}); eq(ph.rec.sinos[2].crcf9_bl_text1,'EXAMPLE TEST PAPER#00000000#XXKGS#XXBALES\n**#XX','「#」 부분 · XX (置き場) = 남음'); }

console.log('(d) 照合하지 않음 (바뀜 0)');
{ const a=mk({prev:null}); eq(DOC.siLines71(a,{lcText:LC}).skip,'noprev','前回 S/I 없음 (この銀行は初めて) = 照合 안 함'); eq(a.rec.sinos[2].crcf9_all,GOOD+'\n'+BAD,'값 그대로');
  const b=mk({raw:''}); eq(DOC.siLines71(b,{lcText:''}).skip,'nolc','L/C 글 없음 = 照合 안 함'); eq(b.rec.sinos[2].crcf9_all,GOOD+'\n'+BAD,'값 그대로');
  const c=mk(); c.engine='a1_bench v0.12 @0000000 (R2)'; delete c.firstBank; eq(DOC.siLines71(c,{lcText:LC}).skip,'old','옛 추천 (v0.38 전) = 照合 안 함');
  const d=mk(); d.rec.basis[2].crcf9_all={learn:true, source:'学習'}; DOC.siLines71(d,{lcText:LC}); eq(d.rec.sinos[2].crcf9_all,GOOD+'\n'+BAD,'학습한 칸 = 照合 안 함');
  const e=mk(); e.rec.sinos[2].crcf9_consignee='NOT IN LC CONSIGNEE'; DOC.siLines71(e,{lcText:LC}); eq(e.rec.sinos[2].crcf9_consignee,'NOT IN LC CONSIGNEE','문 칸 밖 (Consignee 등) = 그대로'); }

console.log('(e) 上限 199 · 200 · 201 · 前回 꼴');
{ eq([DOC.siOver64('crcf9_all','X'.repeat(199)),DOC.siOver64('crcf9_all','X'.repeat(200))],[null,null],'199 · 200 = 그대로'); eq(DOC.siOver64('crcf9_all','X'.repeat(201)),{m:200,n:201},'201 = 넘음');
  const st=DOC.siState38({col:'crcf9_all', value:'X'.repeat(201), prev:null, basis:{}, lc:true, tt:false}); eq(st.s,'unk','201 = 不明 (黄 · v0.49.6.17 그대로)');
  const T='+ EXAMPLE  LINE ONE '+'A'.repeat(80)+'  \n\n+ EXAMPLE LINE TWO '+'B'.repeat(83)+'\n'; ok(T.length>200,'모양만 긴 글 '+T.length);
  const P='+EXAMPLE LINE ONE\n+EXAMPLE LINE TWO'; const s=DOC.siShape71(T,P); ok(s.length<=200&&s.replace(/[^A-Z0-9]/g,'')===T.replace(/[^A-Z0-9]/g,''),'前回 꼴 (「+」 붙임 · 빈 줄 · 끝 空白) = 英数字 그대로 '+s.length);
  const res={no:'TST2699-02', engine:'a1_bench v0.14 @0000000 (R2 · マスター)', firstBank:false, prevSi:{no:'TST2699-01',sinos:{2:{crcf9_all:P}}}, rec:{sinos:{2:{crcf9_all:T}}, basis:{}}, learnCtx:{raw:'+ EXAMPLE LINE ONE '+'A'.repeat(80)+'\n+ EXAMPLE LINE TWO '+'B'.repeat(83)}};
  const r=DOC.siLines71(res,{lcText:res.learnCtx.raw}); eq([r.drops.length,r.fits.length],[0,1],'줄 빠짐 0 · 꼴 맞춤 1'); eq(res.rec.sinos[2].crcf9_all,s,'들어가는 안 = 씀'); ok(/^前回 S\/I の形/.test(res.rec.basis[2].crcf9_all.basis),'근거 = 前回 S/I の形');
  const W='WORD '.repeat(41).trim(); const res2={no:'TST2699-02', engine:'a1_bench v0.14', firstBank:false, prevSi:{no:'TST2699-01',sinos:{2:{crcf9_all:W}}}, rec:{sinos:{2:{crcf9_all:W+' X'}}, basis:{}}, learnCtx:{raw:W+' X'}};
  const r2=DOC.siLines71(res2,{lcText:res2.learnCtx.raw}); eq([r2.fits.length,res2.rec.sinos[2].crcf9_all.length],[0,206],'꼴로도 안 들어감 = 그대로 (낱말을 자르지 않음)');
  eq(DOC.siMust48(res2,{sinos:{2:{crcf9_all:res2.rec.sinos[2].crcf9_all}}}).map(x=>x.col),['crcf9_all'],'그대로 = 쓰기 전 멈춤 (v0.49.6.17)'); }

console.log('(f) siEditField 上限 (확인 창)');
const src=n=>B['doc-app:'+n]||'';
const runEdit=async(value)=>{ const el={}, calls={dv:0, sp:0, get:0}; let html=''; const $=id=>el[id]||(el[id]={id, disabled:/Go$/.test(id), checked:false, textContent:'', innerHTML:''});
  const env={S:{ct:{'ct-1':{cr49f_sale_contract_no:'TST2699-02'}}, cur:{type:'ct',id:'ct-1'}, siCur:{}, sis:{}, siCp:{}}, $, DOC, esc:s=>String(s), toast:()=>{}, closeModal:()=>{}, bindClose:()=>{}, renderCt:()=>{},
    modal:h=>{ html=h; ['dtSiFixOk','dtSiFixGo'].forEach(i=>{ el[i]={id:i, disabled:i==='dtSiFixGo', checked:false}; }); }, siIssues:()=>[], siLcCtx:async()=>null, siMaxLoad:async()=>{ calls.get++; return null; },
    dvGet:async()=>({cr49f_s_iid:'si-1', crcf9_sino:2, crcf9_all:'OLD', modifiedon:'t1', _cr49f_sale_contract_id_value:'ct-1'}), dvWrite:async()=>{ calls.dv++; return {ok:true,status:204}; }, spPut:async()=>{ calls.sp++; }, LEENAI:{user:{email:'x@example.test'}}};
  const f=new Function(...Object.keys(env), src('siEditField')+'\nreturn siEditField;')(...Object.values(env));
  await f('ct-1','si-1','crcf9_all',{value, title:'✏ 直す'}); return {html, el, calls}; };
{ const o=await runEdit('X'.repeat(201)); ok(o.calls.get===1,'siMaxLoad (읽기) 1 번'); ok(o.html.indexOf(DOC.V71.EDIT_OVER.replace('{m}',200).replace('{n}',201))>=0,'확인 창 = 上限 넘음 글 (200 · 201)');
  o.el.dtSiFixOk.checked=true; o.el.dtSiFixOk.onchange(); ok(o.el.dtSiFixGo.disabled===true,'확인해도 書き込む 안 눌림'); await o.el.dtSiFixGo.onclick(); eq([o.calls.dv,o.calls.sp],[0,0],'눌러도 쓰기 0 · 控え 0'); }
{ const o=await runEdit('X'.repeat(200)); ok(o.html.indexOf(DOC.V71.EDIT_LEN.replace('{n}',200).replace('{m}',200))>=0,'200 자 = 「文字数 200（COMPASS の上限 200）」');
  o.el.dtSiFixOk.checked=true; o.el.dtSiFixOk.onchange(); ok(o.el.dtSiFixGo.disabled===false,'200 자 = 書き込む 눌림'); await o.el.dtSiFixGo.onclick(); eq([o.calls.dv,o.calls.sp],[1,2],'200 자 = 쓰기 1 (PATCH) · 控え + 履歴 (옛 판과 같은 흐름)'); }
{ const o=await runEdit('X'.repeat(199)); o.el.dtSiFixOk.checked=true; o.el.dtSiFixOk.onchange(); ok(o.el.dtSiFixGo.disabled===false,'199 자 = 書き込む 눌림'); }

console.log('(g) 오류 글 일본어');
{ const m400="400 A validation error occurred. The length of the 'crcf9_all' attribute of the 'cr49f_s_i' entity exceeded the maximum allowed length of '200'.";
  eq(DOC.dvErrJa71(m400),{ja:'COMPASS の上限を超えている欄があります（ALL (書類共通)）', raw:m400},'400 上限 = 「COMPASS の上限を超えている欄があります（欄名）」 + 원문');
  eq(DOC.dvErrJa71('403 Forbidden').ja,DOC.V71.E_AUTH,'403 = 권한'); eq(DOC.dvErrJa71('412 Precondition Failed').ja,DOC.V71.E_412,'412'); eq(DOC.dvErrJa71('503 x').ja,DOC.V71.E_BUSY,'503');
  eq(DOC.dvErrJa71('400 Something else').ja,'COMPASS が受け付けませんでした（400）','그 밖 = 일본어 1 줄'); eq(DOC.dvErrJa71('Failed to fetch').ja,DOC.V71.E_NET,'연결 끊김');
  eq(DOC.dvErrJa71('確認画面のあとに COMPASS の S/I が変わりました'),{ja:'確認画面のあとに COMPASS の S/I が変わりました', raw:''},'이미 일본어 = 그대로 (접힘 없음)');
  ok(!/[가-힣]/.test(JSON.stringify(DOC.V71,(k,v)=>v instanceof RegExp?String(v):v)),'V71 한글 0');
  /* siExecute: sino 2 POST 400 → 화면 = 일본어 · 원문 접힘 · 기록 = 원문 + 일본어 */
  const el={dtSiSt:{innerHTML:'',textContent:''}}, logs=[]; const env={S:{siRec:{'ct-1':{no:'TST2699-02', fieldHead:[], sale:[], engine:'e', at:'t', cost:0, rec:{}}}, cur:{type:'ct',id:'ct-1'}, siBusy:{}, sis:{}, siEdit:{}, siCur:{}}, $:id=>el[id], DOC:Object.assign({},DOC,{siEdits:()=>[], siVerify:()=>({ok:false,rows:[]}), siLcTent:()=>false, OUT_ROOT:'r/', safeKey:x=>x, utcStamp:()=>'s', logPath:()=>'log.json'}),
    esc:s=>String(s), toast:()=>{}, renderCt:()=>{}, opLine:o=>'新規 S/I sino '+o.sino, siReadNow:async()=>({sis:[{cr49f_s_iid:'si-1',modifiedon:'t'}],details:[]}), spPut:async(p,b)=>{ logs.push([p,b]); },
    dvWrite:async()=>({ok:false,status:400,message:m400.slice(4)}), LEENAI:{user:{email:'x@example.test'}}, TODO:{siLc:{}}, CFG:{version:'0'}};
  const f=new Function(...Object.keys(env), src('siExecute')+'\nreturn siExecute;')(...Object.values(env));
  await f('ct-1',[{method:'POST',set:'cr49f_s_is',sino:2,body:{},ref:'new:2',changes:[]}],{sis:[{cr49f_s_iid:'si-1',modifiedon:'t'}],details:[]},{},{nav:{contract:'c'},sets:{contract:'s'}});
  const h=el.dtSiSt.innerHTML; ok(h.indexOf('途中で止めました (新規 S/I sino 2: COMPASS の上限を超えている欄があります（ALL (書類共通)）)')>=0,'화면 = 일본어 1 줄',h.slice(0,300)); ok(/<details[^>]*><summary>元の文<\/summary>400 A validation error/.test(h),'원문 = 접힌 곳');
  const lg=JSON.parse((logs.find(x=>x[0]==='log.json')||[])[1]||'{}'); eq([lg.failed&&lg.failed.message,lg.failed&&lg.failed.message_ja],[m400,'COMPASS の上限を超えている欄があります（ALL (書類共通)）'],'기록 = 원문 + 일본어'); }

console.log(`v49621: ${pass}/${pass+fail}`); if(fail) process.exit(1);
})().catch(e=>{ console.log('ERROR',e&&e.stack||e); process.exit(1); });
