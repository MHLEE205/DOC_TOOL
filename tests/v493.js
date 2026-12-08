/* v0.49.3 시험 (지시서 D-00 R24F · REQ-12 · REQ-13) — 가짜 세계 (example.test · TEST) · 네트워크 없음 (엔진 = CONTRACT_SEND 클론) · 메일 · 下書き 0. node v493.js [html]
   엔진 고정 acl_bench v0.24 (commit · sha256) · D/R 도 ACL 로 읽기 (aclTextFmt · aclRead — 照合 · 保存の入口 · B/L の S/I 基準 · 置いた PDF の照合)
   HS Code(Main) 相違 → 訂正依頼 下書き 줄 (（現在）/（訂正）) · 함수 비교 (v0.49.2 8bfa4a7 ↔ 지금) · 쓰기 함수 바뀜 0 · r24f 로 되돌리면 v0.49.2 와 바이트 같음
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24g').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.4 (R24G): R24G 바뀜 되돌린 꼴 */
const R=require('./r24f'), ENG=require('./engine');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','8bfa4a7:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.3<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.3'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.3 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.2 + R24F 허용 바뀜뿐 (되돌리면 바이트 같음)');

console.log('엔진 고정 (acl_bench v0.24)');
const P=ENG.pin(HTML); eq([P.commit,P.sha256,P.ver],['f403abf8a913e6bf0a036cefe4e795536d0503d4','76d9523be6d41946feace5a6b09613312f6d0e446e5c4193a049780b9843ce62','0.24'],'ACL_ENGINE = f403abf · sha256 76d9523… · v0.24');
const E=ENG.engine(HTML); ok(typeof E.readDr==='function'&&typeof E.hsMainItem==='function'&&JSON.stringify(E.TEXT_FORMATS)==='["NACCS","DR"]','고정 엔진 원문 (sha256 확인) = readDr · hsMainItem · TEXT_FORMATS 있음');
ok(/version:'0\.24'/.test(ENG.bytes(HTML).toString('utf8')),'엔진 원문 version 0.24');

console.log('D/R 도 ACL 로 읽기 (aclTextFmt · aclRead)');
const src=n=>{ const m=HTML.match(new RegExp('const '+n+' = [^\\n]*;')); return m?m[0]:''; };
const H=new Function(src('aclTextFmt')+'\n'+src('aclRead')+'\nreturn {aclTextFmt, aclRead};')();
ok(H.aclTextFmt(E,'NACCS')&&H.aclTextFmt(E,'DR')&&!H.aclTextFmt(E,'SCAN')&&!H.aclTextFmt(E,'OTHER'),'aclTextFmt: NACCS · DR = 文字で読む · SCAN · OTHER = AI 判読 (今まで通り)');
const OLDE={readNaccs:p=>({naccs:true, p}), classifyFormat:()=>({format:'NACCS'})};
ok(H.aclTextFmt(OLDE,'NACCS')&&!H.aclTextFmt(OLDE,'DR')&&H.aclRead(OLDE,[1],'NACCS').naccs===true,'옛 엔진 (TEXT_FORMATS · readAcl 없음) = NACCS 만 · readNaccs');
const drPg=[{page:1,w:595,items:[{s:'B/L INSTRUCTIONS (Container Vessel Only)',x:300,y:763,w:220},{s:'SHIPPER',x:72,y:756,w:30},{s:'BOOKING NO.',x:325,y:756,w:50},{s:'SAMPLE EXPORT CO., LTD.',x:72,y:745,w:100},{s:'BKTEST0001',x:326,y:745,w:50},
  {s:'CONSIGNEE',x:72,y:677,w:40},{s:'NUMBER OF ORIGINAL B(S)/L',x:438,y:212,w:64},{s:'THREE (3)',x:460,y:200,w:40},{s:'PLACE OF B(S)/L ISSUE',x:315,y:211,w:53}]}];
ok(E.classifyFormat(drPg).format==='DR'&&H.aclRead(E,drPg,'DR').format==='DR'&&H.aclRead(E,drPg,'DR').fields.booking.text==='BKTEST0001'&&H.aclRead(E,drPg,'DR').fields.shipper.text==='SAMPLE EXPORT CO., LTD.','가짜 D/R → classifyFormat DR · aclRead = readDr (Booking · Shipper)');
const naPg=[{page:1,w:595,items:[{s:'Booking No.',x:355,y:700,w:40},{s:'BKTEST0002',x:355.9,y:690,w:50},{s:'Number of Original B(S)/L',x:20,y:300,w:80},{s:'Place of B(S)/L Issue',x:120,y:300,w:80}]}];
ok(E.classifyFormat(naPg).format==='NACCS'&&JSON.stringify(H.aclRead(E,naPg,'NACCS'))===JSON.stringify(E.readNaccs(naPg)),'NACCS → readNaccs 그대로');
{ const B=HTML.slice(HTML.indexOf('async function aclCompareOne('), HTML.indexOf('/* この TOOL の照合結果')); ok(/if\(!aclTextFmt\(E, fm\.format\)&&!sc\)/.test(B)&&/acl=sc\|\|aclRead\(E, pages, fm\.format\)/.test(B)&&B.indexOf('E.readNaccs(')<0,'aclCompareOne: D/R = 照合 (読取対象外 にしない) · aclRead'); }
{ const B=HTML.slice(HTML.indexOf('async function aclCompareFromPages('), HTML.indexOf('async function saveLog(')); ok(/aclTextFmt\(E, fm\.format\)/.test(B)&&/aclRead\(E, pages, fm\.format\)/.test(B),'置いた PDF の照合 (aclCompareFromPages) も D/R'); }
{ const B=HTML.slice(HTML.indexOf('async function saveProcess('), HTML.indexOf('async function saveProcess(')+6000); ok(/let fm=fm0==='DR'\?'NACCS':fm0;/.test(B)&&/aclRead\(E, row\.pages, fm0\)/.test(B),'保存の入口: D/R = ACL として (v0.49.2 まで NACCS と判定 — 名前の付け方 同じ) · 値は readDr'); }
ok(/if\(aclTextFmt\(E, f0\)\) acl=aclRead\(E, pages, f0\);/.test(HTML),'B/L の S/I 基準 (ACL の値も参考) — D/R も');
ok(/if\(fm\.format==='SCAN'\|\|fm\.format==='OTHER'\)\{ const x=await scanAiFor/.test(HTML),'スキャン · 乙仲様式 (AI 判読 保存本) = 今まで通り');

console.log('REQ-12 HS Code(Main) 相違 → 결과 · 訂正依頼 下書き 줄');
{ const parts=[['hs','HS CODE 4707 30 00']], it=E.hsMainItem({text:'4707-10',conf:'SURE'},parts);
  const res={invoice:'TEST2699-01', format:'NACCS', verdict:E.verdictOf([it]), items:[it]};
  eq([it.status,it.label,it.actual,it.expected,res.verdict],['DIFF','HS Code(Main)','4707-10','4707-30','相違あり'],'엔진: 4707-10 ↔ S/I 4707 30 00 = 相違 · 相違あり (表記差のみ 아님) · 訂正 값 = ACL 쓰는 법 4707-30');
  const d=DOC.aclMailDraft(res,{subject:'TEST2699-01 ACL', company:'サンプル', person:'担当', iv:'TEST2699-01'});
  ok(d.type==='fix'&&d.body.indexOf('ACL HS Code(Main)欄')>=0&&d.body.indexOf('（現在）4707-10')>=0&&d.body.indexOf('（訂正）4707-⟦30⟧')>=0,'訂正依頼 下書き 글: 「ACL HS Code(Main)欄 · （現在）4707-10 · （訂正）4707-30 (30 빨강)」 (보내기 0 · 글만)',d.body);
  const dr=DOC.aclMailDraft(Object.assign({},res,{format:'DR'}),{subject:'TEST2699-01 ACL', iv:'TEST2699-01'}); ok(dr.type==='fix'&&dr.body.indexOf('（現在）4707-10')>=0,'D/R 결과도 訂正依頼 下書き 대상');
  const g=DOC.aclGroups?DOC.aclGroups(res):null; ok(!g||g.diff.length===1,'aclGroups: 相違 1 (화면 「直すところ」)',g&&g.diff.length); }

console.log('함수 비교 (v0.49.2 8bfa4a7 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['aclCompareFromPages','aclCompareOne','blCompareOne','saveProcess'],'바뀐 함수 = ACL 읽기 길 4 (aclCompareOne · aclCompareFromPages · saveProcess · blCompareOne = B/L の S/I 基準) 만');
  eq(added,[],'새 function 0 (부품 aclTextFmt · aclRead = const 화살표)'); eq(gone,[],'없어진 함수 0');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','saveLog','askPut','urgentPut','improvePut','insHoldPut','aclRerun'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · ptSave · 下書き (aclMailDraft · graphMail · aclAutoDraftRun) · 자동 저장 · aclRerun …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  const dc=s=>{ const m=s.match(/<script id="doc-core">([\s\S]*?)<\/script>/); return m?m[1]:''; }; ok(dc(OLD)===dc(HTML),'doc-core 바뀜 0 (판정 · 下書き 글 · 화면 표 그대로)'); }
else ok(false,'git 기록 없음 (8bfa4a7)');
ok(!HG.test(HTML.slice(HTML.indexOf('/* v0.49.3 (R24F · REQ-13)'), HTML.indexOf('async function readPdf(file){'))),'새 부품 글자 한글 0');
console.log(`v493 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
