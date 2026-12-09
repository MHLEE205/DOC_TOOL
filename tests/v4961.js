/* v0.49.6.1 시험 (지시서 D-00 R37 · 결정 #47) — 画像 L/C の 初めの判読で 原文を全部 書き写す (SWIFT のタグの順 · :48: も) + 主な欄の確認
   가짜 L/C (TEST · example.test) · 네트워크 없음 · AI 0 (가짜 callClaude) · 메일 · 下書き 0. node v4961.js [html]
   (0) 판 0.49.6.1 · 푸터 ✦ · r37 로 되돌리면 v0.49.6 (1b764f9) 와 바이트 같음 · 바뀐 함수 = presInfo · genCheck · loadA1Engine0 · lcReadNow · reqHtml 뿐 · 쓰기 함수 바뀜 0
   (a) imgTags (:TAG: 꼴 · 여러 줄 · 같은 태그 = 처음 것)  (b) imgKeyCheck (같음 · 31D 다름 · 읽기 실패 · 46A 줄 끊김 · 59 계좌 줄 · 32B 쓰는 법)
   (c) 呈示期限 = 글자 PDF 와 같은 길 (:48: · 47A · 21 日) · 확인 실패 = 노랑 + 44C 빠른 쪽 · 지난 6 건 꼴 (image_text 없음) = 그대로 UNREAD_RAW
   (d) 要点 imgPoint · 生成直後チェック △ 1 줄 (확인 실패만)  (e) lcImgRead (가짜 AI · 2 + 1 번 · PDF 그대로 · 프롬프트 · 결과)
   (f) lcReadNow 연결 · 옛 엔진 (callClaude 없음) = v0.38 그대로 · 엔진 원문 (a1d01c3) 에 내보내는 이름이 있음 · 화면 글자 한글 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r35s').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.2 (R35S): R35S 바뀜 되돌린 꼴 */
const R37=require('./r37'), acorn=require('acorn');
const REPO=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1b764f9:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.1<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.1'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.1 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R37.html(HTML)===OLD,'r37 로 되돌리면 v0.49.6 (1b764f9) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:lcReadNow','doc-app:loadA1Engine0','doc-app:reqHtml','doc-core:genCheck','doc-core:presInfo'],'바뀐 함수 = presInfo · genCheck (黄 / △ 1 줄) · loadA1Engine0 (내보내는 이름) · lcReadNow · reqHtml (要点 1 줄) 뿐');
  eq(gone,[],'없어진 함수 0');
  eq(added,['doc-app:imgPts','doc-app:lcImgRead','doc-core:imgCheckBad','doc-core:imgCheckWarn','doc-core:imgKeyCheck','doc-core:imgKeyJson','doc-core:imgKeySame','doc-core:imgPoint','doc-core:imgSame','doc-core:imgSameAN','doc-core:imgTags'],'새 함수 = 画像 L/C 부품만');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld)$/;
  eq(changed.concat(added).filter(k=>W.test(k)),[],'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · 下書き · 자동 저장 …) 바뀜 0'); }
/* 바뀐 함수의 바뀐 줄 = 이번 것뿐 (r37 로 되돌리면 같음 = 위) · 文字 대조: 쓰기 함수 원문이 옛 판과 같은 글자 */
{ const pick=(h,name)=>{ const i=h.indexOf('async function '+name+'(')>=0?h.indexOf('async function '+name+'('):h.indexOf('function '+name+'('); return i<0?'':h.slice(i, h.indexOf('\n', i+1)); };
  ['spPut','siWrite','dvWrite','chainUpdate','autoRecord','saveDo','lcSaveDo'].forEach(n=>ok(!!OLD&&pick(HTML,n)!==''&&pick(HTML,n)===pick(OLD,n),'쓰기 함수 첫 줄 문자 같음: '+n)); }

console.log('(a) imgTags');
const TX=[':27:1/1',':40A:IRREVOCABLE',':20:TESTLC2699001',':31C:261201',':31D:270131 IN JAPAN',':50:TEST APPLICANT CO., LTD',' 1-2 TEST ROAD, EXAMPLE CITY',':59:/0001234567','TEST BENEFICIARY CORPORATION','EXAMPLE.TEST BUILDING 5F',
  ':32B:USD12345,60',':39A:10/10',':42C:AT 120 DAYS AFTER B/L DATE',':44E:ANY PORT IN JAPAN',':44F:TEST PORT, EXAMPLE',':44C:261231',':45A:+WASTE PAPER 50MT',' +PRICE TERMS: CIF TEST PORT',
  ':46A:+SIGNED COMMERCIAL INVOICE IN TRIPLICATE INDICATING THIS CREDIT',' NUMBER AND CONTRACT NUMBER',' +PACKING LIST IN TRIPLICATE',':47A:+ALL DOCUMENTS MUST SHOW THE CREDIT NUMBER',':71D:ALL BANKING CHARGES OUTSIDE ISSUING BANK ARE FOR BENEFICIARY',
  ':48:21/AFTER SHIPMENT DATE BUT WITHIN THE VALIDITY',':49:WITHOUT',':78:TEST INSTRUCTIONS TO BANK',':20:SHOULD-NOT-WIN'].join('\n');
const T=DOC.imgTags(TX);
eq(T['20'],'TESTLC2699001','20 = 처음 것 (뒤의 같은 태그 무시)'); eq(T['50'],'TEST APPLICANT CO., LTD\n 1-2 TEST ROAD, EXAMPLE CITY','50 = 여러 줄 (줄 그대로)');
ok(T['50'].split('\n').length===2&&T['59'].split('\n').length===3,'50 · 59 줄 수 그대로',[T['50'],T['59']]);
eq(T['48'],'21/AFTER SHIPMENT DATE BUT WITHIN THE VALIDITY','48 도 읽음'); eq(T['78'],'TEST INSTRUCTIONS TO BANK','78 (마지막 칸)');
eq(Object.keys(DOC.imgTags('')),[],'빈 글 = {}'); eq(DOC.imgTags('PAGE 1\nhello\n:20:X\nY'),{'20':'X\nY'},'태그 앞 글자 (쪽 머리) = 버림');

console.log('(b) imgKeyCheck');
const K0={'20':'TESTLC2699001','31D':'270131 IN JAPAN','32B':'USD12345,60','44C':'261231','46A':'+SIGNED COMMERCIAL INVOICE IN TRIPLICATE INDICATING THIS CREDIT NUMBER AND CONTRACT NUMBER','50':'TEST APPLICANT CO., LTD','59':'TEST BENEFICIARY CORPORATION'};
let C=DOC.imgKeyCheck(TX, K0); ok(C.ok&&C.diff.length===0&&C.rows.length===7,'다 같음 = ok (46A 줄 끊김 · 59 계좌 줄 · 50 1 줄)',C);
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'31D':'270113 IN JAPAN'})); ok(!C.ok&&JSON.stringify(C.diff)==='["31D"]','31D 한 글자 다름 = ok false · diff 31D',C.diff);
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'20':'TESTLC2699007','44C':'261213'})); eq(C.diff,['20','44C'],'20 · 44C 다름 = 둘 다');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'32B':'USD 12,345.60'})); ok(C.ok,'32B 쓰는 법만 다름 (공백 · 쉼표 · 점) = 같음');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'32B':'USD12354,60'})); eq(C.diff,['32B'],'32B 숫자 뒤바뀜 = 다름');
ok(DOC.imgKeySame('32B','Currency : USD (US DOLLAR)\nAmount : #12,345.60#','USD (US DOLLAR) #12,345.60#'),'32B 통지서 소제목 (Currency : · Amount :) = 같음 (R37 실측 2602 꼴)');
ok(DOC.imgKeySame('32B','USD 25,250.00','USD25250,')&&!DOC.imgKeySame('32B','USD2525,','USD25250,')&&!DOC.imgKeySame('32B','EUR25250,','USD25250,')&&!DOC.imgKeySame('32B','USD25250,5','USD25250,'),'32B = 통화 + 금액 (끝 「,」 「.00」 만 무시 · 자릿수 · 통화 · 소수 다름 = 다름)');
ok(DOC.imgSame(':20: A\n B',':20:A\nB')&&!DOC.imgSame(':20:A',':20:B')&&!DOC.imgSame(':48:21',':48:12'),'imgSame = 공백 · 줄바꿈만 무시 (R37 실측: 2 회 차이가 「:TAG: 」 공백뿐)');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'59':'/0001234567'})); eq(C.diff,['59'],'59 = 계좌 줄만 읽음 → 이름 다름 = 다름');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'46A':'1. PACKING LIST IN TRIPLICATE'})); eq(C.diff,['46A'],'46A 첫 항목 다름 = 다름');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'46A':'SIGNED COMMERCIAL INVOICE'})); ok(C.ok,'46A 짧게 (15 자 이상 · 앞이 같음) = 같음');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'46A':'SIGNED'})); eq(C.diff,['46A'],'46A 너무 짧음 (15 자 미만) = 다름 (엄격)');
C=DOC.imgKeyCheck(TX.replace(':32B:USD12345,60\n',''), K0); eq(C.diff,['32B'],'書き写しに 32B 없음 · 그림에 있음 = 다름');
C=DOC.imgKeyCheck(TX, Object.assign({},K0,{'50':null})); eq(C.diff,['50'],'그림 쪽 null · 書き写し 있음 = 다름');
C=DOC.imgKeyCheck(TX, null); ok(C.ok===false&&C.err==='no_keys','주요 칸을 못 읽음 = ok false (엄격)');
eq(DOC.imgKeyJson('```json\n{"20":"A","31D":null}\n```'),{'20':'A','31D':null},'imgKeyJson ``` 감싸도 읽음'); eq(DOC.imgKeyJson('no json'),null,'JSON 없음 = null'); eq(DOC.imgKeyJson('[1,2]'),null,'배열 = null');

console.log('(c) 呈示期限 = 글자 PDF 와 같은 길');
const LCT='\uFEFF'+'LC header\n\n'+'='.repeat(60)+'\n'+TX;   /* lcReadNow 와 같은 _text 꼴 */
const recOk={lc_no:'TESTLC2699001', expiry_date:'2027-01-31', latest_shipment:'2026-12-31', source:{image:true, image_text:{reads:2, same:true, chars:TX.length, swift:true, check:{ok:true, diff:[], rows:[]}}}};
let I=DOC.presInfo(recOk, LCT); ok(I.n===21&&I.src==='48'&&I.ok&&I.raw!==false&&I.warn.length===0,'書き写し :48:21/AFTER SHIPMENT … = 船積後 21 日 (L/C 48) · 노랑 0',I);
const recBad=JSON.parse(JSON.stringify(recOk)); recBad.source.image_text.check={ok:false, diff:['44C'], rows:[]};
I=DOC.presInfo(recBad, LCT.replace(':44C:261231',':44C:261215')); ok(I.warn.some(w=>/原文の読み取りを確認（44C/.test(w))&&I.ship==='2026-12-15','확인 실패 = 노랑 「原文の読み取りを確認（44C …）」 · 44C = 빠른 쪽 (12/15)',I);
I=DOC.presInfo(recBad, LCT); ok(I.ship==='2026-12-31'&&I.warn.length===1,'확인 실패 · 44C 같음 = 노랑 1 줄만',I.warn);
const T48=LCT.replace(/:48:[^\n]*\n/,''); I=DOC.presInfo(recOk, T48); ok(I.n===21&&I.src==='none'&&I.ok,'48 없음 + 원문 있음 = 21 日 (UCP · 글자 PDF 와 같음)',I);
I=DOC.presInfo(recOk, T48.replace(':47A:+ALL DOCUMENTS MUST SHOW THE CREDIT NUMBER',':47A:+ALL DOCUMENTS MUST SHOW THE CREDIT NUMBER\n+DOCUMENTS MUST BE PRESENTED WITHIN 10 DAYS AFTER SHIPMENT DATE')); ok(I.n===10&&I.src==='47A','47A 「DOCUMENTS MUST BE PRESENTED WITHIN 10 DAYS AFTER …」 = 10 日',I);
const rec6={lc_no:'TESTLC2699006', expiry_date:'2027-01-21', latest_shipment:'2026-12-31', source:{image:true}};   /* 지난 6 건 꼴: 書き写し なし */
I=DOC.presInfo(rec6, '\uFEFF=== TEST.pdf ===\n'); ok(I.raw===false&&I.warn.indexOf(DOC.V495.UNREAD_RAW)>=0&&!I.warn.some(w=>/原文の読み取りを確認/.test(w)),'지난 6 건 꼴 = 「L/C 原文を読めない」 그대로 (새 노랑 0)',I);
eq(DOC.imgPoint(rec6),null,'지난 6 건 꼴 = 要点 「画像の L/C」 줄 0');
ok(DOC.imgCheckBad(recBad)&&!DOC.imgCheckBad(recOk)&&!DOC.imgCheckBad(rec6)&&!DOC.imgCheckBad(null),'imgCheckBad = 확인 실패만');

console.log('(d) 要点 · 生成直後チェック');
eq(DOC.imgPoint(recOk),{k:'L/C の文字', v:'画像の L/C — 文字は AI 読み取り', warn:''},'要点 = 「画像の L/C — 文字は AI 読み取り」 (노랑 0)');
ok(/原文の読み取りを確認（44C/.test(DOC.imgPoint(recBad).warn),'要点 확인 실패 = 노랑');
const rTwo=JSON.parse(JSON.stringify(recOk)); rTwo.source.image_text.same=false; ok(DOC.imgPoint(rTwo).warn===DOC.V4961.W_TWO,'2 회 書き写し 다름 = 노랑 「2 回の書き写しが同じではありません」');
const rErr=JSON.parse(JSON.stringify(recOk)); rErr.source.image_text.check={ok:false, diff:[], rows:[], err:'no_keys'}; ok(DOC.imgCheckWarn(rErr)===DOC.V4961.W_ERR,'주요 칸 못 읽음 = 「主な欄を 画像から別に読めませんでした」');
const gc=r=>DOC.genCheck([], {rec:r, iv:'TEST2699-01', what:'fd'}), gi=r=>(gc(r).items||gc(r)).filter?(gc(r).items||gc(r)).filter(x=>x.label===DOC.V4961.G_LABEL):[];
let G=null; try{ G=gc(recBad); }catch(e){ G={err:String(e)}; }
const Gi=G&&(G.items||[]); ok(Array.isArray(Gi)&&Gi.filter(x=>x.label===DOC.V4961.G_LABEL&&x.sev==='warn'&&x.group==='L/C').length===1,'生成直後チェック: 확인 실패 = △ 1 줄 (L/C)',G&&G.err);
let G2=null; try{ G2=gc(recOk); }catch(e){} ok(!!G2&&(G2.items||[]).filter(x=>x.label===DOC.V4961.G_LABEL).length===0,'확인 ok = 그 줄 0');
let G6=null; try{ G6=gc(rec6); }catch(e){} ok(!!G6&&(G6.items||[]).filter(x=>x.label===DOC.V4961.G_LABEL).length===0,'지난 6 건 꼴 = 그 줄 0');

console.log('(e) lcImgRead (가짜 AI)');
const src=HTML.match(/async function lcImgRead\(A, t, lcp, opts, say\)\{[\s\S]*?\n  const text=t1\|\|t2; return \{[^\n]*\}; \}\n/); ok(!!src,'lcImgRead 원문');
const lcImgRead=new Function('DOC','return '+src[0])(DOC);
const mkA=(answers)=>{ const calls=[]; return {calls, MODEL:'claude-opus-5-5', SYS:'SYS-TEST', b64:async f=>'B64:'+f, cleanLcRawText:s=>String(s).trim(),
  callClaude:async(body,label)=>{ calls.push({body,label}); const a=answers.shift(); if(a instanceof Error) throw a; return {text:a, usage:{input_tokens:1000,output_tokens:500}, ms:5, stop:'end_turn'}; }}; };
const lcp={_base:[{image:true, file:'P1'}], _amends:[{image:true, file:'A1'},{image:false, file:'X'}]};
let A=mkA(['前置き\nLC_TEXT_START\n'+TX+'\nLC_TEXT_END\n後', 'LC_TEXT_START\n'+TX+'\nLC_TEXT_END', JSON.stringify(K0)]); const says=[];
let R=await lcImgRead(A,{no:'LRS-2699TS1'},lcp,{r2Model:'claude-opus-5-5'},m=>says.push(m));
ok(A.calls.length===3,'AI = 書き写し 2 + 主な欄 1');
ok(A.calls.every(c=>c.body.model==='claude-opus-5-5'&&c.body.system==='SYS-TEST'&&c.body.messages[0].content.filter(x=>x.type==='document').map(x=>x.source.data).join()==='B64:P1,B64:A1'),'PDF 그대로 (그림 PDF 만 · 본 L/C → Amend 순) · 모델 · system = a1 과 같음');
ok(A.calls[0].body.max_tokens===16000&&A.calls[0].body.messages[0].content.slice(-1)[0].text===DOC.V4961.PROMPT&&A.calls[2].body.messages[0].content.slice(-1)[0].text===DOC.V4961.KEY_PROMPT,'프롬프트 = V4961.PROMPT ×2 · KEY_PROMPT ×1 · 16000');
ok(/:48:/.test(DOC.V4961.PROMPT)&&/:78:/.test(DOC.V4961.PROMPT)&&/行の頭に/.test(DOC.V4961.PROMPT)&&/改行は 原文の行のとおり/.test(DOC.V4961.PROMPT)&&/LC_TEXT_START/.test(DOC.V4961.PROMPT),'프롬프트: 태그 순서 · :48: · :78: · 행 머리 :TAG: · 줄 그대로 · 표시');
ok(R.text===TX&&R.same===true&&R.check.ok===true&&R.calls.length===3&&R.calls.map(c=>c.step).join()==='transcribe,transcribe,keys','결과: 書き写し · 2 회 같음 · 확인 ok · 비용 줄 3',R.check);
ok(says.join('|').indexOf(DOC.V4961.ST+' 1 / 2')>=0&&says.join('|').indexOf(DOC.V4961.ST_KEY)>=0,'진행 글자');
A=mkA(['LC_TEXT_START\n'+TX+'\nLC_TEXT_END','LC_TEXT_START\n'+TX.replace('270131','270113')+'\nLC_TEXT_END', JSON.stringify(Object.assign({},K0,{'31D':'270113 IN JAPAN'}))]);
R=await lcImgRead(A,{no:'LRS-2699TS1'},lcp,{},()=>{}); ok(R.same===false&&R.check.ok===false&&JSON.stringify(R.check.diff)==='["31D"]'&&A.calls[0].body.model==='claude-opus-5-5','2 회 다름 + 그림의 31D 다름 = 노랑 (1 회째 글 · 모델 = 엔진 기본)',R.check);
A=mkA(['LC_TEXT_START\n'+TX+'\nLC_TEXT_END','LC_TEXT_START\n'+TX+'\nLC_TEXT_END', new Error('529 overloaded')]);
R=await lcImgRead(A,{no:'LRS-2699TS1'},lcp,{},()=>{}); ok(R.check.ok===false&&R.check.err==='no_keys'&&R.text===TX,'주요 칸 호출 실패 = 書き写し 은 남기고 확인 = 엄격 (ok false)');
A=mkA([]); R=await lcImgRead(A,{no:'X'},{_base:[{image:false,file:'T'}],_amends:[]},{},()=>{}); ok(A.calls.length===0&&R.text===''&&R.check.ok===false,'그림 PDF 없음 = AI 0');

console.log('(f) lcReadNow 연결 · 엔진');
const rn=HTML.match(/async function lcReadNow\(no, say\)\{[\s\S]*?\n  return \{rec:fin, same, cost, pre:\{no:c, x1, x2\}, req:reqCov\}; \}/)[0];
ok(/if\(A\.callClaude&&A\.b64\) imgText=await lcImgRead\(A,t,lcp,opts,say\); else \{[^\n]*A\.transcribeImageLc\(t,lcp,opts,1\)/.test(rn),'callClaude 있음 = lcImgRead · 없음 (옛 엔진) = v0.38 transcribeImageLc');
ok(/lcp\.image&&!String\(lcp\.rawRestored\|\|''\)\.trim\(\)/.test(rn),'그림 L/C 조건 = v0.38 그대로 (글자 PDF = 書き写し 0)');
ok(/const lcText='\\uFEFF'\+lcp\.view\+'\\n\\n'\+'='\.repeat\(60\)\+'\\n'\+\(imgText\?imgText\.text:lcp\.rawRestored\)/.test(rn),'_text = 그 書き写し (글자 PDF 와 같은 꼴 → 판독 · 요건 reqMake · 呈示期限)');
ok(/image_text=Object\.assign\(\{reads:2, same:imgText\.same, chars:imgText\.text\.length\}, imgText\.check\?\{swift:true, check:imgText\.check/.test(rn)&&/fin\.source\.image_text=rec\.source\.image_text/.test(rn),'_READ source.image_text = 확인 결과 (Amend 합침 뒤에도)');
ok(/x2\.calls=\(x2\.calls\|\|\[\]\)\.concat\(imgText\.calls\)/.test(rn),'비용 = ai_cost 에 함께 (지금과 같은 기록)');
const R37O=R37.html(HTML); ok((R37O.match(/put\(R\+'\/_text\/'\+c\+'\.txt', lcText/g)||[]).length===1&&(HTML.match(/put\(R\+'\/_text\/'\+c\+'\.txt', lcText/g)||[]).length===1,'_READ 쓰는 곳 = 그대로 (평소 저장 문 1 곳)');
ok(/' callClaude:\(typeof callClaude==="function"\?callClaude:null\), b64:\(typeof b64==="function"\?b64:null\), SYS:\(typeof SYS==="string"\?SYS:""\), cleanLcRawText:/.test(HTML),'엔진 닫힘에서 callClaude · b64 · SYS · cleanLcRawText 내보냄');
const AE=HTML.match(/const A1_ENGINE = \{commit:'([0-9a-f]{40})', sha256:'([0-9a-f]{64})'/); ok(!!AE&&AE[1].indexOf('a1d01c3')===0&&AE[2].indexOf('4b8a0c6f')===0,'A1_ENGINE 고정 그대로 (a1d01c3 · 엔진 바꿈 0)');
try{ const b=cp.execFileSync('git',['-C',REPO,'show',AE[1]+':a1_bench.html'],{maxBuffer:1<<26}); ok(crypto.createHash('sha256').update(b).digest('hex')===AE[2],'엔진 원문 sha256 = 고정 값');
  const t=b.toString('utf8'), blk=id=>t.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)<\\/script>'))[1], code=['a1-core','a1-d01','a1-master','a1-app'].map(blk).join('\n;\n');
  ok(/async function callClaude\(body, label\)/.test(code)&&/async function b64\(f\)/.test(code)&&/\nconst SYS=`/.test(code)&&/function cleanLcRawText\(t\)/.test(code),'엔진 원문에 callClaude · b64 · SYS · cleanLcRawText 있음');
  const ret=HTML.match(/'\\n;return \{S:S,[\s\S]*?_testSetReadLc:function\(f\)\{ readLcFile=f; \}\};'/)[0]; const retStr=new Function('return '+ret)();
  let comp=true; try{ new Function('LEENAI', code+retStr); }catch(e){ comp=String(e); } ok(comp===true,'엔진 + 내보내는 줄 = 문법 ok (new Function)',comp); }
catch(e){ ok(false,'CONTRACT_SEND 클론에 '+(AE&&AE[1].slice(0,7))+' 없음',String(e)); }
const HG=/[\uAC00-\uD7A3\u3131-\u318E]/; ok(!HG.test(JSON.stringify(DOC.V4961)),'V4961 (화면 · 프롬프트 글자) 한글 0');
ok(/imgPts\(amendPts\(presPts\(DOC\.lcPoints\(q, R\.rec\), R\), R\), R\)/.test(HTML),'要点 = 맨 끝에 画像 L/C 줄');

console.log(fail?`❌ ${fail} FAIL / ${pass+fail}`:`✅ ALL PASS ${pass}/${pass}`); process.exit(fail?1:0);
})().catch(e=>{ console.log('❌ 오류',e&&e.stack||e); process.exit(1); });
