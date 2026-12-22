/* v0.49.6.55 시험 (지시서 D-00 R96E · 결정 #67 D-46 ① · #81 D-64 ① (가) ② (가) · #20 · #52 · R88 wip/R88 마무리) — 가짜 값만 (LRS-2699TST1 · TST · example.test) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.55 · 푸터 ✦ · r96e 로 되돌리면 v0.49.6.54 (858f7a7) 와 바이트 같음 · 바뀐 함수 = siLines71 · siRecommend · siLineApply71 · siTabHtml · 새 함수 = lcBody55 · xxRe55 · lcPrevSiAlt · siAlt88 · siAltLoad88 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0 · 使い方 m44
   (a) 前回 (같은 은행) 있음 = 직전 S/I (他行) 안 씀 (XX 자리 없는 꼴 = 옛 판과 같음)
   (b) 前回 없음 + 직전 S/I (他行) 에 있는 줄 = 남음 · 어디에도 없는 줄 = 빠짐 · 근거 「同じバイヤーの直前 S/I（他行 · …）」 · 上限の形 맞춤 0 · 두 번 = 같음
   (c) 前回 없음 + 직전 S/I 없음 · T/T · 옛 추천 = 옛 판과 같음 (照合 0)
   (d) 앱: lcPrevSiAlt (priorSame 있으면 null) · siAlt88 · siAltLoad88 (GET 2 · 이미 있음 · 前回 있음 · T/T = 읽지 않음 · 못 읽음 = 그대로) · siLineApply71 이 L/C 만 부름
   (e) 「XX」 = 숫자 (또는 XX) 자리 (#81 D-64 ①): TJ1 꼴 (무게 · 개수 줄) 남음 · 前回 길도 같은 규칙 (옛 판 = 빠짐 → 새 = 남음 · 남는 쪽만) · 낱말 · 순서 · 뒤 낱말 (KGS) 다르면 빠짐 · 숫자만 줄 = 자리 규칙 안 씀
   (g) 직전 S/I 길 = L/C 본문 있을 때만 (画像 L/C 판독 불가 = 照合 안 함 · 옛 판과 같음 · NT1 꼴) · 前回 길 = 그대로
   (f) 근거 없는 줄 (#81 D-64 ②): KC1 꼴 「AS PER SALES CONTRACT NO. {이번 PO}」 · DT2 꼴 「SPECIFICATION DETAILS AS PER THE CONTRACT NO. …」 = 계속 빠짐
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96t').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.56 (R96T): R96T 바뀜 되돌림 (새 시험 = v49656.js) */
const R=require('./r96e');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('858f7a7','index.html'), OLDM=git('858f7a7','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.55<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.55'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.55 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96e 로 되돌리면 v0.49.6.54 (858f7a7) 와 바이트 같음');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 · 화면 글 = 일본어)');
{ const M=require('./r96t').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))); ok(M.version==='m44'&&M.tool==='v0.49.6.55','manual.json m44 · tool v0.49.6.55');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m44 → m43 = 858f7a7 manual.json 과 같음'); const s4=M.sections.find(x=>String(x.md).indexOf(R.SENT)>=0);
  ok(!!s4&&!HG.test(R.SENT)&&R.KEYS.every(k=>s4.keys.indexOf(k)>=0),'使い方 S/I 장 1 문장 (直前 S/I · XX) · keys · 한글 0'); }
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:siLineApply71','doc-app:siRecommend','doc-app:siTabHtml','doc-core:siLines71'],'바뀐 함수 = siLines71 · siRecommend · siLineApply71 · siTabHtml');
  eq(added,['doc-app:lcPrevSiAlt','doc-app:siAlt88','doc-app:siAltLoad88','doc-core:lcBody55','doc-core:xxRe55'],'새 함수 = lcBody55 · xxRe55 · lcPrevSiAlt · siAlt88 · siAltLoad88'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|insSave\w*|insHold\w*|siRun)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') · siPlan · siRun 바뀜 0');
  const WF=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog'];   /* verify_round.py WRITE_FNS */
  const K=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WF.indexOf(n)>=0||/^guard/.test(n); }); ok(K.length>=20&&K.every(k=>A[k]===B[k]),'WRITE_FNS · guard* 글자 그대로',K.length); }
else ok(false,'858f7a7 을 읽지 못함');

const N=core(HTML), O=OLD?core(OLD):null;
ok(!!N.V88&&!HG.test(JSON.stringify(N.V88)),'V88 (일본어 · 한글 0)');
const CT='LRS-2699TST1', ALT='LRS-2698TST1', PREV='LRS-2697TST1';
const LC=['APPLICANT: TEST BUYER CO., LTD.','45A: WASTE PAPER JAPAN OCC','HS CODE 4707 10','46A: FULL SET OF CLEAN ON BOARD BILLS OF LADING','TOTAL GROSS WEIGHT AND NET WEIGHT MUST BE SHOWN'].join('\n');
const mk=(o)=>Object.assign({no:CT, at:'2026-12-15T00:00:00Z', engine:'a1_bench v0.14', firstBank:true, prevSi:null, lcRead:null,
  rec:{sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC\nHS CODE 4707 10\nIMPORT LICENSE NO.: TST-0001\nTAX CODE: 0000000001', crcf9_bl_text1:'WASTE PAPER#4707 10#XXKGS#XXBALES\nCONTACT: TEST@EXAMPLE.TEST', crcf9_invoicetext:'', crcf9_po_vo:'PO-TST-9'},
                   '2':{crcf9_all:'WASTE PAPER JAPAN OCC\nSPECIFICATION DETAILS AS PER INVENTED LINE 77', crcf9_po_vo:'PO-TST-9'}}, basis:{'2':{crcf9_all:{basis:'LC 45A 原文どおり', source:'LC'}}}}}, o||{});
const ALTSI={no:ALT, alt:true, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC\nIMPORT LICENSE NO.: TST-0001\nTAX CODE: 0000000001', crcf9_bl_text1:'CONTACT: TEST@EXAMPLE.TEST', crcf9_po_vo:'PO-TST-1'}}};
const cl=x=>JSON.parse(JSON.stringify(x));

console.log('(a) 前回 (같은 은행) 있음 = 바뀜 0');
{ const PS={no:PREV, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC\nIMPORT LICENSE NO.: TST-0001', crcf9_bl_text1:'WASTE PAPER#4707 10#XXKGS#XXBALES'}}};
  const a=mk({prevSi:PS, firstBank:false}), b=cl(a); b.prevSiAlt=cl(ALTSI); const c=cl(a);
  const ra=N.siLines71(a,{lcText:LC}), rb=N.siLines71(b,{lcText:LC}), rc=O?O.siLines71(c,{lcText:LC}):null;
  eq(rb.drops,ra.drops,'직전 S/I (他行) 가 있어도 前回 있음 = 같은 결과'); ok(!rb.alt&&!b.alt88,'alt 표시 0');
  eq(b.rec,a.rec,'추천 값 · 근거 같음'); if(rc){ eq(ra.drops,rc.drops,'옛 판과 drops 같음'); eq(a.rec,c.rec,'옛 판과 추천 같음'); eq(a.lineDrop71,c.lineDrop71,'옛 판과 lineDrop71 같음 (alt 칸 없음)'); }
  ok(ra.drops.length>=1&&ra.drops.every(d=>!('alt' in d)),'前回 길의 빠짐 = alt 칸 없음'); }

console.log('(b) 前回 없음 + 직전 S/I (他行)');
{ const a=mk({prevSiAlt:cl(ALTSI)}), r=N.siLines71(a,{lcText:LC});
  eq(r.skip,'','照合 함'); eq(r.alt,ALT,'r.alt'); eq(a.alt88,ALT,'res.alt88');
  eq(a.rec.sinos['1'].crcf9_all,'WASTE PAPER JAPAN OCC\nHS CODE 4707 10\nIMPORT LICENSE NO.: TST-0001\nTAX CODE: 0000000001','sino 1 ALL: L/C 줄 + 직전 S/I 줄 (라이선스 · TAX) 남음');
  eq(a.rec.sinos['1'].crcf9_bl_text1,'WASTE PAPER#4707 10#XXKGS#XXBALES\nCONTACT: TEST@EXAMPLE.TEST','sino 1 B/L 文: 「#」 · XX · 연락처 줄 남음');
  eq(a.rec.sinos['2'].crcf9_all,'WASTE PAPER JAPAN OCC','sino 2 ALL: 어디에도 없는 줄 빠짐');
  eq(r.drops.map(d=>[d.sn,d.col,d.lines]),[['2','crcf9_all',['SPECIFICATION DETAILS AS PER INVENTED LINE 77']]],'빠진 줄 = 1');
  const b2=a.rec.basis['2'].crcf9_all; ok(b2.basis.indexOf('同じバイヤーの直前 S/I（他行 · '+ALT+'）')>=0&&b2.basis.indexOf('元の根拠: LC 45A 原文どおり')>=0,'근거 = 「同じバイヤーの直前 S/I（他行 · …）」 + 원래 근거',b2.basis);
  eq(b2.source,'LC','source 그대로'); eq(b2.drop71.alt,ALT,'drop71.alt');
  eq(a.lineDrop71,[{sn:'2',col:'crcf9_all',lines:['SPECIFICATION DETAILS AS PER INVENTED LINE 77'],alt:ALT}],'lineDrop71 에 alt');
  const before=cl(a.rec), r2=N.siLines71(a,{lcText:LC}); eq(r2.drops,[],'두 번째 = 빠짐 0'); eq(a.rec,before,'두 번째 = 값 같음');
  /* 계약번호 = 이번 ↔ 직전 (他行) 의 PO 를 같은 표시로 */
  const c=mk({prevSiAlt:{no:ALT, alt:true, sinos:{'1':{crcf9_all:'PURCHASE ORDER NO. PO-TST-1', crcf9_po_vo:'PO-TST-1'}}}}); c.rec.sinos={'1':{crcf9_all:'WASTE PAPER JAPAN OCC\nPURCHASE ORDER NO. PO-TST-9\nPURCHASE ORDER NO. PO-TST-5', crcf9_po_vo:'PO-TST-9'}}; c.rec.basis={};
  const rc=N.siLines71(c,{lcText:LC}); eq(c.rec.sinos['1'].crcf9_all,'WASTE PAPER JAPAN OCC\nPURCHASE ORDER NO. PO-TST-9','직전 줄 + 이번 PO = 남음 · 다른 번호 = 빠짐');
  /* 上限の形 = 직전 S/I (他行) 로는 맞추지 않음 (넘으면 그대로 → 不明 + 쓰기 전 멈춤 v0.49.6.17) */
  const long='WASTE PAPER JAPAN OCC   \n'.repeat(9)+'WASTE PAPER JAPAN OCC'; const d=mk({prevSiAlt:{no:ALT, alt:true, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC'}}}}); d.rec.sinos={'1':{crcf9_all:('WASTE PAPER JAPAN OCC'+' '.repeat(10)+'\n').repeat(8).replace(/\n$/,'')}}; d.rec.basis={};
  const rd=N.siLines71(d,{lcText:LC}); eq(rd.fits,[],'上限 맞춤 0 (alt)'); eq(d.rec.sinos['1'].crcf9_all,('WASTE PAPER JAPAN OCC'+' '.repeat(10)+'\n').repeat(8).replace(/\n$/,''),'값 그대로'); ok(!!N.siOver64('crcf9_all',d.rec.sinos['1'].crcf9_all),'그 값은 上限 넘음 (멈춤 쪽)');
  const long2=('WASTE PAPER JAPAN OCC'+' '.repeat(10)+'\n').repeat(8).replace(/\n$/,''); const e=mk({prevSi:{no:PREV, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC'}}}}); e.rec.sinos={'1':{crcf9_all:long2}}; e.rec.basis={}; ok(N.siLines71(e,{lcText:LC}).fits.length===1,'(대조) 前回 (같은 은행) = 上限 꼴 맞춤 그대로'); }

console.log('(c) 照合 안 함 = 옛 판과 같음');
{ const a=mk(), r=N.siLines71(a,{lcText:LC}); eq(r.skip,'noprev','前回 · 직전 둘 다 없음 = noprev');
  const z=mk({prevSiAlt:null}); eq(N.siLines71(z,{lcText:LC}).skip,'noprev','prevSiAlt null = noprev');
  const e=mk({prevSiAlt:{no:ALT, alt:true, sinos:{}}}); eq(N.siLines71(e,{lcText:LC}).skip,'noprev','직전 S/I 의 sinos 빔 = noprev');
  const t=mk({kind:'tt', prevSi:{no:PREV, sinos:{}}, prevSiAlt:cl(ALTSI)}); eq(N.siLines71(t,{lcText:LC}).skip,'noprev','T/T = 직전 (他行) 안 씀');
  const f=mk({prevSiAlt:cl(ALTSI)}); delete f.firstBank; f.engine='a1_bench v0.12'; eq(N.siLines71(f,{lcText:LC}).skip,'old','옛 추천 = old 그대로');
  const g=mk({prevSiAlt:cl(ALTSI)}); eq(N.siLines71(g,{lcText:''}).skip,'nolc','L/C 글 없음 = nolc 그대로');
  if(O){ const x=mk(), y=mk(); eq(N.siLines71(x,{lcText:LC}),O.siLines71(y,{lcText:LC}),'前回 없음 · 직전 없음 = 옛 판과 같은 답'); eq(x,y,'추천 같음'); } }

console.log('(d) 앱 함수');
const APP=B, mkApp=(names, env)=>new Function('DOC','dvAll', names.map(n=>APP['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(N, env.dvAll||(async()=>{ throw new Error('no'); }));
{ const F=mkApp(['lcPrevSiAlt','siAlt88'],{}); const sis=[{crcf9_sino:1, crcf9_all:'A', cr49f_lc_no:'TSTLC1'},{crcf9_sino:2, crcf9_all:null}];
  const X={byNo:{[ALT]:{no:ALT, date:'2026-11-01'}}, siByContract:{[ALT]:sis}};
  eq(F.lcPrevSiAlt(X,{priorSame:[{no:PREV}], priors:{same:[PREV], other:[ALT]}}),null,'priorSame 있음 = null');
  const o=F.lcPrevSiAlt(X,{priorSame:[], priors:{same:[], other:[ALT]}}); eq([o.no,o.alt,o.date,o.sinos['1'].crcf9_all,o.sinos['2'].crcf9_all,Object.keys(o.sinos)],[ALT,true,'2026-11-01','A','',['1','2']],'priorSame 없음 = other[0] 의 S/I (모든 sino · null = 빈 글)');
  eq(F.lcPrevSiAlt(X,{priorSame:[], priors:{same:[], other:[]}}),null,'other 없음 = null'); eq(F.lcPrevSiAlt({byNo:{}, siByContract:{}},{priorSame:[], priors:{other:[ALT]}}),null,'S/I 0 = null');
  ok(!('crcf9_shipper' in o.sinos['1']),'Shipper 칸 = 읽은 때만 (lcPrevSi 와 같음)');
  ok(/prevSiAlt:lcPrevSiAlt\(X, input\)/.test(APP['doc-app:siRecommend']),'siRecommend 가 prevSiAlt 저장'); }
{ const calls=[]; const dvAll=async q=>{ calls.push(q); if(/^cr49f_sale_contracts\?/.test(q)) return [{cr49f_sale_contractid:'00000000-0000-0000-0000-000000000001', cr49f_sale_contract_date:'2026-11-01'}]; if(/^cr49f_s_is\?/.test(q)) return [{crcf9_sino:1, crcf9_all:'WASTE PAPER JAPAN OCC'}]; return []; };
  const F=mkApp(['siAlt88','siAltLoad88'],{dvAll}); (async()=>{
    const a=mk({priors:{same:[], other:[ALT]}}); await F.siAltLoad88(a);
    eq(calls.length,2,'GET 2 (계약 · S/I)'); ok(calls[0].indexOf("cr49f_sale_contract_no eq '"+ALT+"'")>=0&&/^cr49f_s_is\?\$filter=_cr49f_sale_contract_id_value eq 0{8}-/.test(calls[1]),'읽는 곳 = 계약 번호 · 그 계약 S/I',calls);
    eq([a.prevSiAlt.no,a.prevSiAlt.alt,a.prevSiAlt.sinos['1'].crcf9_all],[ALT,true,'WASTE PAPER JAPAN OCC'],'prevSiAlt (메모리만)');
    calls.length=0; await F.siAltLoad88(a); eq(calls.length,0,'이미 있음 = 다시 읽지 않음');
    const b=mk({priors:{same:[], other:[ALT]}, prevSiAlt:null}); await F.siAltLoad88(b); eq(calls.length,0,'새 추천 (null 저장) = 읽지 않음');
    const c=mk({priors:{same:[PREV], other:[]}, prevSi:{no:PREV, sinos:{'1':{crcf9_all:'X'}}}}); await F.siAltLoad88(c); eq(calls.length,0,'前回 있음 = 읽지 않음');
    const d=mk({kind:'tt', priors:{same:[], other:[ALT]}}); await F.siAltLoad88(d); eq(calls.length,0,'T/T = 읽지 않음');
    const e=mk({priors:{same:[]}}); await F.siAltLoad88(e); eq(calls.length,0,'other 없음 = 읽지 않음');
    const G=mkApp(['siAlt88','siAltLoad88'],{dvAll:async()=>{ throw new Error('429'); }}); const g=mk({priors:{same:[], other:[ALT]}}); let threw=false; await G.siAltLoad88(g).catch(()=>{ threw=true; }); ok(threw&&g.prevSiAlt===undefined,'못 읽음 = 그대로 (다음에 다시) · 부르는 곳이 catch');
    ok(/if\(!tt\) await siAltLoad88\(res\)\.catch\(\(\)=>\{\}\);/.test(APP['doc-app:siLineApply71']),'siLineApply71 = L/C 만 · 실패 무시');
    ok(/DOC\.V88\.DROP/.test(APP['doc-app:siTabHtml'])&&/DOC\.V88\.NOTE/.test(APP['doc-app:siTabHtml']),'siTabHtml = 他行 문구 · 照合 안내 1 줄');
    ok(!/\b(?:POST|PATCH|PUT|DELETE)\b/.test(APP['doc-app:siAltLoad88']+APP['doc-app:lcPrevSiAlt']+APP['doc-app:siAlt88']),'새 함수 = 읽기만');
    tail(); })().catch(e=>{ ok(false,'async '+e.message); tail(); }); }

function tail(){
console.log('(e) XX = 숫자 (또는 XX) 자리 (#81 D-64 ①)');
{ const T=(rec, prevTxt, o)=>{ const a=mk(Object.assign({prevSiAlt:{no:ALT, alt:true, sinos:{'1':{crcf9_bl_text1:prevTxt, crcf9_po_vo:'PO-TST-1'}}}}, o||{})); a.rec.sinos={'1':{crcf9_bl_text1:rec, crcf9_po_vo:'PO-TST-9'}}; a.rec.basis={}; return {a, r:N.siLines71(a,{lcText:LC})}; };
  const REC='PURCHASE ORDER NO. PO-TST-9\nTOTAL GROSS WEIGHT/TOTAL NET WEIGHT: XX KGS\nTOTAL NUMBER OF BALES: XX BALES';
  const num=T(REC,'PURCHASE ORDER NO. PO-TST-1\nTOTAL GROSS WEIGHT/TOTAL NET WEIGHT: 90,240.5 KGS\nTOTAL NUMBER OF BALES: 100 BALES');
  eq(num.r.drops,[],'TJ1 꼴: XX 줄 ↔ 직전 S/I 숫자 = 남음 (정상 줄 빠짐 0)'); eq(num.a.rec.sinos['1'].crcf9_bl_text1,REC,'값 그대로');
  eq(T(REC,'PURCHASE ORDER NO. PO-TST-1\nTOTAL GROSS WEIGHT/TOTAL NET WEIGHT: XX KGS\nTOTAL NUMBER OF BALES: XX BALES').r.drops,[],'직전 S/I 도 XX = 남음');
  eq(T('TOTAL GROSS WEIGHT: XXKGS','TOTAL GROSS WEIGHT: 90240KGS').r.drops,[],'붙은 꼴 XXKGS ↔ 90240KGS = 남음');
  eq(T('NET WEIGHT: XX.XX MT','NET WEIGHT: 90.24 MT').r.drops,[],'XX.XX ↔ 90.24 = 남음');
  eq(T('TOTAL GROSS WEIGHT: XX KGS','TOTAL GROSS WEIGHT: 90240 LBS').r.drops.map(d=>d.lines),[['TOTAL GROSS WEIGHT: XX KGS']],'뒤 낱말 다름 (KGS ↔ LBS) = 빠짐');
  { const x=T('TOTAL GROSS WEIGHT: XXKGS','TOTAL GROSS WEIGHT: 90240LBS'); eq(x.r.drops,[],'(옛 규칙 그대로) 붙은 「XXKGS」 = R71 의 PH 가 통째 지움 → 앞 낱말만 비교 (이번 바뀜 아님)');
    if(O){ const a=mk({prevSiAlt:null, prevSi:{no:PREV, sinos:{'1':{crcf9_bl_text1:'TOTAL GROSS WEIGHT: 90240LBS'}}}, firstBank:false}); a.rec.sinos={'1':{crcf9_bl_text1:'TOTAL GROSS WEIGHT: XXKGS'}}; a.rec.basis={}; eq(O.siLines71(a,{lcText:LC}).drops,[],'옛 판 (前回 길) 도 같음'); } }
  eq(T('TOTAL NUMBER OF BALES: XX BALES','TOTAL NUMBER OF PACKAGES: 100 BALES').r.drops.map(d=>d.lines),[['TOTAL NUMBER OF BALES: XX BALES']],'낱말 다름 = 빠짐');
  eq(T('TOTAL NUMBER OF BALES: XX BALES','BALES TOTAL NUMBER OF: 100 BALES').r.drops.map(d=>d.lines),[['TOTAL NUMBER OF BALES: XX BALES']],'순서 다름 = 빠짐');
  eq(T('TOTAL NUMBER OF BALES: XX BALES','TOTAL NUMBER OF BALES: ABOUT BALES').r.drops.map(d=>d.lines),[['TOTAL NUMBER OF BALES: XX BALES']],'자리에 숫자 아닌 낱말 = 빠짐');
  eq(T('TOTAL NUMBER OF BALES: XX BALES','NUMBER OF BALES: BALES').r.drops.map(d=>d.lines),[['TOTAL NUMBER OF BALES: XX BALES']],'자리 비었음 + 낱말 모자람 = 빠짐');
  ok(!N.xxRe55('BALES: XX BALES').test('BALESBALES'),'xxRe55: 자리 = 숫자 1 자 이상 또는 XX (빈 자리 아님)');
  eq(T('PO-TST-9 TOTAL WEIGHT: XX KGS','PO-TST-1 TOTAL WEIGHT: 500 KGS').r.drops,[],'이번 / 직전 PO 같은 표시 + XX = 남음');
  eq(T('PO-TST-5 TOTAL WEIGHT: XX KGS','PO-TST-1 TOTAL WEIGHT: 500 KGS').r.drops.length,1,'다른 번호 + XX = 빠짐');
  eq([N.xxRe55('12 XX'),N.xxRe55('XX'),N.xxRe55('NO PLACEHOLDER')],[null,null,null],'xxRe55: 숫자만 · XX 만 · XX 없음 = 자리 규칙 안 씀');
  ok(String(N.xxRe55('TOTAL: XXKGS'))==='/TOTAL(?:[0-9]+|X{2,})KGS/','xxRe55 꼴',String(N.xxRe55('TOTAL: XXKGS')));
  /* 前回 (같은 은행) 길도 같은 규칙 — 옛 판 = 빠짐 → 새 = 남음 (남는 쪽만) */
  const mkP=()=>{ const a=mk({prevSi:{no:PREV, sinos:{'1':{crcf9_bl_text1:'TOTAL GROSS WEIGHT/TOTAL NET WEIGHT: 12345 KGS', crcf9_po_vo:'PO-TST-1'}}}, firstBank:false}); a.rec.sinos={'1':{crcf9_bl_text1:'TOTAL GROSS WEIGHT/TOTAL NET WEIGHT: XX KGS\nINVENTED LINE 88', crcf9_po_vo:'PO-TST-9'}}; a.rec.basis={}; return a; };
  const pn=mkP(), rn=N.siLines71(pn,{lcText:LC}); eq(rn.drops.map(d=>d.lines),[['INVENTED LINE 88']],'前回 길: XX 줄 남음 · 근거 없는 줄 빠짐');
  if(O){ const po=mkP(), ro=O.siLines71(po,{lcText:LC}); eq(ro.drops.map(d=>d.lines),[['TOTAL GROSS WEIGHT/TOTAL NET WEIGHT: XX KGS','INVENTED LINE 88']],'옛 판 (v0.49.6.54) = XX 줄도 빠짐 (이번에 고친 꼴)'); } }

console.log('(f) 근거 없는 줄 = 계속 빠짐 (#81 D-64 ②)');
{ const LCC=LC;   /* 실제 KC1 L/C = CONTRACT 낱말 0 */
  const a=mk({prevSiAlt:{no:ALT, alt:true, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC', crcf9_po_vo:'PO-TST-1'}}}}); a.rec.sinos={'2':{crcf9_all:'WASTE PAPER JAPAN OCC\nAS PER SALES CONTRACT NO. TSTBUYER09.2026', crcf9_po_vo:'TSTBUYER09.2026'}}; a.rec.basis={};
  const r=N.siLines71(a,{lcText:LCC}); eq(r.drops.map(d=>d.lines),[['AS PER SALES CONTRACT NO. TSTBUYER09.2026']],'KC1 꼴 (L/C 에 SALES CONTRACT 없음 · 직전 S/I 에 없음 · 이번 PO 칸 번호) = 빠짐');
  const a2=mk({prevSiAlt:{no:ALT, alt:true, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC', crcf9_po_vo:'PO-TST-1'}}}}); a2.rec.sinos={'2':{crcf9_all:'WASTE PAPER JAPAN OCC\nAS PER SALES CONTRACT NO. TSTBUYER09.2026', crcf9_po_vo:'TSTBUYER09.2026'}}; a2.rec.basis={};
  eq(N.siLines71(a2,{lcText:LC+'\nDOCUMENTS MUST SHOW CONTRACT NO.'}).drops,[],'(R71 규칙 그대로) L/C 에 CONTRACT NO 지시 + 이번 PO 칸 번호 + 라벨 낱말만 = 남음');
  const b=mk({prevSi:{no:PREV, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC\nXX BALES'}}}, firstBank:false}); b.rec.sinos={'1':{crcf9_all:'WASTE PAPER JAPAN OCC\nSPECIFICATION DETAILS AS PER THE CONTRACT NO. 0000/0000'}}; b.rec.basis={};
  eq(N.siLines71(b,{lcText:LC}).drops.map(d=>d.lines),[['SPECIFICATION DETAILS AS PER THE CONTRACT NO. 0000/0000']],'DT2 꼴 = 빠짐'); }

console.log('(g) 직전 S/I 길 = L/C 본문 있을 때만 (画像 L/C 판독 불가 꼴 · NT1)');
{ const IMG='\uFEFF【LC TEST HEAD】\nLC NO: (TEST)\n'+'='.repeat(60)+'\n=== LRS-2699TST1_TESTLC0001.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---\n';
  eq(N.an71(N.lcBody55(IMG)),'','lcBody55: 머리 · 書類の名前 · 頁の印 만 = 본문 0');
  ok(N.an71(N.lcBody55('--- Page 1 ---\n45A: WASTE PAPER JAPAN OCC')).indexOf('WASTEPAPER')>=0,'lcBody55: 보통 L/C 글 = 본문 있음');
  const a=mk({prevSiAlt:cl(ALTSI)}), before=cl(a.rec), r=N.siLines71(a,{lcText:IMG}); eq([r.skip,r.drops,!!a.alt88],['nolc',[],false],'본문 0 + 직전 S/I = 照合 안 함 (옛 판과 같음)'); eq(a.rec,before,'추천 값 그대로');
  if(O){ const b=mk({prevSiAlt:cl(ALTSI)}); eq(O.siLines71(b,{lcText:IMG}).skip,'noprev','옛 판 = noprev (대조 0)'); }
  const p=mk({prevSi:{no:PREV, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC'}}}, firstBank:false}), q=mk({prevSi:{no:PREV, sinos:{'1':{crcf9_all:'WASTE PAPER JAPAN OCC'}}}, firstBank:false});
  if(O) eq(N.siLines71(p,{lcText:IMG}).drops,O.siLines71(q,{lcText:IMG}).drops,'前回 길 = 옛 판과 같음 (이번에 안 바꿈 · 보고서 결정 필요)'); }
console.log('v49655 pass '+pass+' fail '+fail); if(!fail) console.log('✅ PASS '+pass); process.exitCode=fail?1:0; }
