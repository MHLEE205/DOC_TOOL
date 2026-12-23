/* v0.49.6.81 시험 (지시서 D-00 R96L1 · 미츠나리 M-151 · M-109 · 결정 #20 · #52 · R93 · R87) — 가짜 값만 (LRS-2699TST1 · TST2699-01 · TESTPAPER) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.81 · 푸터 ✦ · r96l1 로 되돌리면 v0.49.6.80 (55ae0ee) 와 바이트 같음 · 바뀐 함수 · 새 함수 목록 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m64 (tool v0.49.6.81) · 바뀐 줄 (주석 뺌) 한글 0
   (a) lcUr96 · lcUrLine96 — 판독 없음 / 있음 / PDF 없음 / 一覧を読めない (undefined = 数えない) · 같은 계약 1 개 · ETD 순 · 5 개 넘으면 「ほか n」
   (b) 표의 위 1 줄 (lcUr96Html) — n · 단추 (그 계약 L/C 탭) · 送付済み 행 0 · T/T 0 · 保管所를 못 읽음 = 빨간 1 줄 · 未読取 0 = 아무것도 안 냄
   (c) 保険 — insPlan: 판독 없음 = Goods ✗ (46A 문이 안 들어감) · T/T = 그대로 · 판독 있음 = 옛 판과 같음 / insRender: Goods 칸 빨간 1 줄 + 「L/C を読み取る」 · コピー 회색 (누르면 같은 이유) · 鎖 쓰기 0
   (d) ミツナリ確認 · ミツナリ S/I 確認 — no_lc = 「未確認 — L/C 未読取」 (OK 아님) · 다른 결과 = 옛 판과 같음 · FD 確認 · FD チェック 결론 글 = 未読取 일 때만 앞에 「未確認 — L/C 未読取 · 」
   (e) 要件表 · チェックの流れ 빨간 1 줄 · 次にやること 맨 앞 「L/C を読み取る · 」 (保険・RR · FD 만 · 판독 있음 = 그대로)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j5').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.82 (R96J5): R96J5 바뀜 되돌림 (새 판은 v49682) */
const R=require('./r96l1');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','55ae0ee:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const ODOC=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const MA=OLD?fnMap(OLD):{}, MB=fnMap(HTML);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const appFns=(names, env)=>{ const K=Object.keys(env), miss=names.filter(n=>!MB['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>MB['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.81<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.81'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.81 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96l1 로 되돌리면 v0.49.6.80 (55ae0ee) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
if(OLD){ const H=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; }, A=H(MA), B=H(MB);
  const changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:fdTabHtml0','doc-app:fdcHtml','doc-app:flowTabHtml','doc-app:insRender','doc-app:insTabAfter','doc-app:renderCtTable','doc-app:renderIvTable','doc-app:reqHtml','doc-app:v8Next','doc-core:insPlan','doc-core:psState','doc-core:scState'],'바뀐 함수 (선언) = 화면 · 판정 표시 12 개');
  eq(gone,[],'없어진 함수 0');
  eq(added,['doc-app:lcNext96','doc-app:lcUnread96','doc-app:lcUr96Html','doc-app:lcUr96Render','doc-core:lcUr96','doc-core:lcUrLine96','doc-core:nextLc96'],'새 함수 = 7 개');
  const wf=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
  ok(wf.length>=25&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')',wf.filter(k=>A[k]!==B[k]));
  ['doc-app:lcReadClick48','doc-app:lcReadHtml48','doc-app:lcReadNeed48','doc-app:aclFetchCompass','doc-app:reqLoad','doc-app:psGate','doc-core:lcState87','doc-core:lcArrival','doc-app:loadLcFiles','doc-app:lcFilesRead80','doc-app:loadLcOrig','doc-app:insRow43','doc-app:mailDraftModal'].forEach(k=>ok(!!MA[k]&&MA[k]===MB[k],k+' 글자 그대로'));
  const stripC=s=>s.replace(/\s*\/\*[^]*?\*\//g,'');
  const s1=s=>stripC(s).split('\n').filter(l=>l.indexOf("if(ctx.lcNone96&&!ctx.tt)")<0).join('\n');
  ok(s1(MB['doc-core:insPlan'])===stripC(MA['doc-core:insPlan']),'insPlan = 판독 없음 1 줄만 더함');
  const s2=s=>stripC(s).split('\n').filter(l=>l.indexOf("res.error==='no_lc'")<0).join('\n');
  ok(s2(MB['doc-core:psState'])===stripC(MA['doc-core:psState'])&&s2(MB['doc-core:scState'])===stripC(MA['doc-core:scState']),'psState · scState = no_lc 1 줄만 더함'); }
else ok(false,'55ae0ee 를 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), t=JSON.stringify(MJ);
  ok(MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91','使い方 m64 · tool v0.49.6.81 (v0.49.6.84 = m65)',{v:MJ.version,t:MJ.tool});
  ok(t.indexOf('L/C 未読取 n 契約')>=0&&t.indexOf('未確認 — L/C 未読取')>=0&&!HG.test(t),'使い方 4-1 = 새 문장 · 한글 0');
  const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','55ae0ee:manual/manual.json'],{maxBuffer:1<<26}).toString());
  eq(R.manual(MJ),M0,'r96l1.manual (m64 → m63) = 55ae0ee 의 manual.json'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49681\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[1-9]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49681 · check.js 판 0.49.6.81'); }

console.log('(a) lcUr96 · lcUrLine96');
const V=DOC.V49681;
eq(DOC.lcUr96([]),[],'행 0 = 0');
eq(DOC.lcUr96([{no:'LRS-2699TST1', id:'c1', etd:'2099-12-20', read:[{name:'LRS-2699TST1.json'}], orig:['LRS-2699TST1_TESTLC00001.pdf']}]),[],'판독 있음 = 셈 0');
eq(DOC.lcUr96([{no:'LRS-2699TST1', id:'c1', etd:'2099-12-20', read:undefined, orig:[]}]),[],'保管所 一覧을 못 읽음 (undefined) = 셈 0 (未読取 라고 하지 않음)');
const L1=DOC.lcUr96([
  {no:'lrs-2699tst2', id:'c2', etd:'2099-12-25T00:00:00Z', read:[], orig:[]},
  {no:'LRS-2699TST1', id:'c1', etd:'2099-12-20', read:[], orig:['LRS-2699TST1_TESTLC00001.pdf']},
  {no:'LRS-2699TST2', id:'c2', etd:'2099-12-18', read:[], orig:[]},
  {no:'LRS-2699TST3', id:'', etd:'', read:[], orig:undefined},
  {no:'LRS-2699TST4', id:'c4', etd:'2099-12-01', read:[{name:'x.json'}], orig:[]}]);
eq(L1.map(o=>[o.no,o.id,o.etd,o.pdf]),[['LRS-2699TST2','c2','2099-12-18','n'],['LRS-2699TST1','c1','2099-12-20','y'],['LRS-2699TST3','','','?']],'같은 계약 1 개 (ETD = 가장 이른) · ETD 순 · ETD 없음 = 뒤 · PDF y/n/?');
const ln=DOC.lcUrLine96(L1);
eq(ln.head,'L/C 未読取 3 契約 — ','머리 = n 契約');
eq(ln.items.map(i=>i.label),['LRS-2699TST2（PDF なし）','LRS-2699TST1（PDF あり）','LRS-2699TST3（PDF 確認中）'],'계약 · PDF 있음 / 없음');
eq(ln.more,'','5 개 이하 = ほか 없음'); ok(ln.guide===V.GUIDE&&/L\/C タブで「L\/C を読み取る」/.test(ln.guide)&&/保存の入口へ/.test(ln.guide),'안내 = PDF あり：L/C タブ / PDF なし：保存の入口');
const L7=DOC.lcUr96([1,2,3,4,5,6,7].map(i=>({no:'LRS-2699T'+i, id:'c'+i, etd:'2099-12-0'+i, read:[], orig:[]}))), ln7=DOC.lcUrLine96(L7);
ok(ln7.items.length===5&&ln7.more==='ほか 2'&&ln7.head==='L/C 未読取 7 契約 — ','7 개 = 5 개 + 「ほか 2」');
eq(DOC.lcUrLine96([]),null,'未読取 0 = 줄 없음');

console.log('(b) 표의 위 1 줄 (lcUr96Html)');
const mkS=o=>Object.assign({lcFiles:{'LRS-2699TST1':[{name:'LRS-2699TST1.json'}]}, lcErr:'', ct:{c1:{cr49f_sale_contract_no:'LRS-2699TST1', pay:'LC'}, c2:{cr49f_sale_contract_no:'LRS-2699TST2', pay:'LC'}, c3:{cr49f_sale_contract_no:'LRS-2699TST3', pay:'LC'}, c9:{cr49f_sale_contract_no:'LRS-2699TT9', pay:'TT'}}, bk:[]}, o||{});
const origs={'LRS-2699TST2':['LRS-2699TST2_TESTLC00002.pdf'], 'LRS-2699TST3':[]};
const top=S=>appFns(['lcUr96Html'], {S, esc, DOC, isLcPay:c=>c.pay==='LC', lcReadOf81:no=>S.lcFiles&&!S.lcErr?(S.lcFiles[DOC.up(no)]||[]):undefined, lcOrigFor:no=>origs[DOC.up(no)]}).lcUr96Html;
const row=(iv,ct,etd,o)=>Object.assign({kind:'iv', id:iv, x:{b:{cr49f_invoice_no:iv, _cr49f_sale_contract_id_value:ct}, etd}}, o||{});
const ROWS=[row('TST2699-01','c1','2099-12-10'), row('TST2699-02','c2','2099-12-22'), row('TST2699-03','c3','2099-12-12'), row('TST2699-04','c3','2099-12-30'), row('TST2699-09','c9','2099-12-01'), row('TST2699-05','c2','2099-12-02',{sent:'2099-12-03'}), {kind:'ct', id:'c2'}];
{ const S=mkS(), h=top(S)(ROWS);
  ok(/id="dtLcUr96"/.test(h)&&/v495-w/.test(h),'노란 1 줄 (dtLcUr96)');
  ok(h.indexOf('L/C 未読取 2 契約 — ')>=0,'n = 2 (TST1 = 판독 있음 · TT9 = T/T · 送付済み 행 · 契約の行 = 세지 않음)',h);
  ok(h.indexOf('LRS-2699TST3（PDF なし）')<h.indexOf('LRS-2699TST2（PDF あり）')&&h.indexOf('LRS-2699TST3')>0,'ETD 순 (TST3 12/12 → TST2 12/22 · 送付済み 행의 ETD 는 안 씀)');
  ok(/data-lcur96="c3"/.test(h)&&/data-lcur96="c2"/.test(h)&&!/LRS-2699TST1/.test(h)&&!/TT9/.test(h),'단추 = 그 계약 (L/C 탭) · 판독 있는 계약 · T/T 0'); }
{ const S=mkS({lcFiles:{'LRS-2699TST1':[1],'LRS-2699TST2':[1],'LRS-2699TST3':[1]}}); eq(top(S)(ROWS),'','未読取 0 = 아무것도 안 냄 (옛 판과 같은 화면)'); }
{ const S=mkS({lcFiles:{}, lcErr:'SP 503'}), h=top(S)(ROWS); ok(/av-ng/.test(h)&&/L\/C の保管所を読めませんでした（SP 503）/.test(h)&&h.indexOf(V.LIST_NG)>0&&h.indexOf('未読取 ')<0,'保管所를 못 읽음 = 빨간 1 줄 (未読取 라고 세지 않음)',h); }
{ const S=mkS({lcFiles:null}); eq(top(S)(ROWS),'','읽는 중 (lcFiles 없음) = 아무것도 안 냄'); }
ok(/<div id="dtLcUr"><\/div>\n  <div id="dtInbox"><\/div>/.test(HTML),'자리 = 保存の入口 (dtInbox) 바로 위');
ok(/v8Top\(\); lcUr96Render\(R\.all\.concat\(R\.far\)\);/.test(MB['doc-app:renderIvTable'])&&/lcUr96Render\(R8\.all\.concat\(R8\.far\)\)/.test(MB['doc-app:renderCtTable']),'Invoice · 契約 화면 둘 다 그림');

console.log('(c) 保険 Goods');
const CFG='{"schema":"ins_policy/1","open_policy":"TEST-0000"}';
const base={req:null, lcNo:'', items:[{productname:'TESTPAPER', bales:10, nwKg:10000, hsCode:'4707.10'}], insCfg:CFG, pod:'TESTCITY', country:'VIETNAM', iv:'TST2699-01', vessel:'TESTVESSEL', etd:'2099年12月20日', pol:'TESTPOL', cif:1000};
const p0=DOC.insPlan(Object.assign({}, base, {lcNone96:true}));
ok(p0.goodsNg===V.INS&&p0.goods.st===DOC.V49616.ST_NG&&p0.goods.why===V.INS,'판독 없음 = Goods ✗ · 「L/C がまだ読み取られていません — 46A の文が入りません」');
ok(p0.goods.value.indexOf('TESTPAPER')===0,'값은 만들지 않음 (품목 머리 그대로 · 46A 문 0)');
if(ODOC){ const o0=ODOC.insPlan(Object.assign({}, base, {lcNone96:true}));
  ok(!o0.goodsNg&&o0.goods.st===DOC.V41.INS.ST_OK,'옛 판 재현 = 품목만으로 ✓ (조용히 46A 빈칸)');
  const strip=p=>JSON.stringify(Object.assign({}, p, {goods:Object.assign({}, p.goods, {st:'', why:''}), goodsNg:'', warn:p.warn.filter(w=>w!==V.INS), st:null}));
  ok(strip(p0)===strip(o0),'판독 없음 = Goods 의 판정 · 빨간 글만 다름 (값 · 다른 칸 같음)');
  const okC=Object.assign({}, base, {lcNone96:false}); eq(DOC.insPlan(okC), ODOC.insPlan(okC),'판독 있음 (lcNone96 false) = 옛 판과 같음');
  const tt=Object.assign({}, base, {lcNone96:true, tt:true}); eq(DOC.insPlan(tt), ODOC.insPlan(tt),'T/T = 옛 판과 같음 (막지 않음)'); }
const {JSDOM}=require('jsdom');
const render=(X)=>{ const dom=new JSDOM('<div id="dtInsBox"></div>'), d=dom.window.document, calls={chain:0, toast:[], open:[]};
  const S={ins:{'TST2699-01':X}};
  const f=appFns(['insRow43','insRender'], {S, $:id=>d.getElementById(id), esc, DOC, insHoldHtml:()=>'', insDropHtml:()=>'', bindCommon:()=>{}, insDropBind:()=>{}, insHoldBind:()=>{}, insTabAfter:()=>{}, lcNg75Html:()=>'', blChkAutoOn:()=>true,
    chainUpdate:()=>{ calls.chain++; return Promise.resolve(); }, toast:(m,k)=>calls.toast.push(m), lcCtId:no=>Promise.resolve('c-'+no), openCt:(id,tab)=>{ calls.open.push(id+'|'+tab); return Promise.resolve(); }}).insRender;
  f('TST2699-01'); return {box:d.getElementById('dtInsBox'), calls}; };
{ const {box, calls}=render({cif:'1000', cifAuto:0, ctx:Object.assign({}, base, {lcNone96:true, contract:'LRS-2699TST1'})});
  const g=box.querySelector('#dtInsLc96'); ok(!!g&&g.textContent.indexOf(V.INS)===0&&!!g.querySelector('[data-inslc96]'),'Goods 칸에 빨간 1 줄 + 「L/C を読み取る」');
  ok(g&&g.closest('tr')&&g.closest('tr').querySelector('th').textContent.indexOf(DOC.V41.INS.FIELD.goods)===0,'빨간 줄 = ③ Goods 의 행 안');
  const gr=box.querySelector('[data-insnolc96]'); ok(!!gr&&gr.getAttribute('aria-disabled')==='true'&&!gr.dataset.copy,'Goods コピー = 회색 (값 복사 0)');
  ok(![...box.querySelectorAll('[data-copy]')].some(b=>b.closest('tr')===g.closest('tr')),'Goods 행에 진짜 コピー 단추 0');
  gr.onclick(); eq(calls.toast,[V.INS],'회색 단추 = 같은 이유 (toast)');
  box.querySelector('[data-inslc96]').onclick(); await new Promise(r=>setTimeout(r,5)); eq(calls.open,['c-LRS-2699TST1|lc'],'「L/C を読み取る」 = 그 계약 L/C 탭');
  eq(calls.chain,0,'판독 없음 = 鎖 쓰기 0');
  eq([...box.children].filter(e=>e.classList.contains('av-ng')).map(e=>e.textContent).filter(t=>t===V.INS),[],'같은 글 위에 또 안 냄 (Goods 칸 1 곳)'); }
{ const {box, calls}=render({cif:'1000', cifAuto:0, ctx:Object.assign({}, base, {lcNone96:false})});
  ok(!box.querySelector('#dtInsLc96')&&!box.querySelector('[data-insnolc96]'),'판독 있음 = 빨간 줄 · 회색 단추 0'); eq(calls.chain,1,'판독 있음 = 鎖 그대로 (1 번)'); }
ok(/ctx:\{insCfg, lcNone96:!!cp\.meta\.lcNone87, contract:cp\.meta\.contract\|\|'', lcText:lcT,/.test(MB['doc-app:insTabAfter'])&&/&&!\(S\.ins\[iv\]\.ctx&&S\.ins\[iv\]\.ctx\.lcNone96\)\)\{ insRender\(iv\); return; \}/.test(MB['doc-app:insTabAfter']),'insTabAfter = 판독 없음 표 (aclFetchCompass lcNone87) · 판독 없음 결과는 다시 씀 안 함 (읽은 뒤 다시 열면 새로)');

console.log('(d) ミツナリ確認 · FD');
const fd={name:'TST2699-01_FD.pdf', size:10};
const nolc={fd:{name:fd.name, size:10}, at:'2099-12-20T10:00:00+09:00', error:'no_lc', items:[], counts:{ok:0, ng:0, review:0, na:0, cannot:1}, verdict:'review', cannot:[{what:'L/C 原文', why:'L/C 保管所（_READ）に原文がありません'}]};
const ps=DOC.psState(nolc, fd, null, Date.now());
ok(ps.st==='err'&&ps.line.indexOf('ミツナリ確認: 未確認 — L/C 未読取')===0,'ミツナリ確認 no_lc = 「未確認 — L/C 未読取」 (OK 아님)',ps);
if(DOC.psGateNeed) ok(DOC.psGateNeed(ps)===true,'下書きの前 = 理由を聞く (OK 아님 그대로)');
const sc=DOC.scState(Object.assign({}, nolc, {si_sig:'S1'}), 'S1', null, Date.now());
ok(sc.st==='err'&&sc.line.indexOf('ミツナリ S/I 確認: 未確認 — L/C 未読取')===0,'ミツナリ S/I 確認 no_lc = 「未確認 — L/C 未読取」',sc);
if(ODOC){ const op=ODOC.psState(nolc, fd, null, Date.now()); ok(op.st==='err'&&/できませんでした/.test(op.line),'옛 판 재현 = 「できませんでした … もう一度依頼」');
  const cases=[{fd:{name:fd.name,size:10}, at:'2099-12-20T10:00:00+09:00', verdict:'ok', items:[{status:'ok'}], counts:{ok:1}, prompt_version:'p1'}, {fd:{name:fd.name,size:10}, at:'2099-12-20T10:00:00+09:00', error:'no_fd', items:[], counts:{cannot:1}, cannot:[{why:'X'}]}, {fd:{name:fd.name,size:10}, at:'2099-12-20T10:00:00+09:00', verdict:'ng', items:[{status:'ng'}], counts:{ng:1}}, null];
  cases.forEach((c,i)=>{ eq(DOC.psState(c, fd, null, 1), ODOC.psState(c, fd, null, 1), 'psState 다른 결과 '+i+' = 옛 판과 같음'); eq(DOC.scState(c&&Object.assign({si_sig:'S'},c), 'S', null, 1), ODOC.scState(c&&Object.assign({si_sig:'S'},c), 'S', null, 1), 'scState 다른 결과 '+i+' = 옛 판과 같음'); }); }
ok(MB['doc-app:fdTabHtml0'].indexOf("'\">FD 確認 — '+(l87&&l87.none?esc(DOC.V49681.UNREAD)+' · ':'')+'相違 '+td87+'（試験）</div>'")>0,'FD 確認 결론 = 판독 없음 (l87.none) 일 때만 앞에 「未確認 — L/C 未読取 · 」 (색 na · OK 아님 = 옛 판 그대로)');
ok(MB['doc-app:fdcHtml'].indexOf("'\">FD チェック — '+(l87&&l87.none?esc(DOC.V49681.UNREAD)+' · ':'')+esc(DOC.fdcSumText(sum87))")>0,'FD チェック 결론 = 같은 꼴');
eq(DOC.lcState87({lcNone87:true}),{none:true},'l87.none = aclFetchCompass 의 lcNone87 (R87 그대로)');

console.log('(e) 要件表 · チェックの流れ · 次にやること');
{ const S={req:{'LRS-2699TST1':null,'LRS-2699TST2':null}, reqErr:{}, lcFiles:{'LRS-2699TST2':[1]}, lcErr:''};
  const F=appFns(['reqHtml','lcUnread96'], {S, esc, DOC, lcReadOf81:no=>S.lcFiles&&!S.lcErr?(S.lcFiles[DOC.up(no)]||[]):undefined});
  ok(/id="dtReq96"/.test(F.reqHtml('LRS-2699TST1'))&&F.reqHtml('LRS-2699TST1').indexOf(esc(DOC.V87.NONE))>0,'要件表 판독 없음 = 빨간 1 줄 (V87.NONE)');
  eq(F.reqHtml('LRS-2699TST2'),'<div class="dt-note">'+esc(DOC.V41.REQ_NONE)+'</div>','판독 있음 (요건 없음) = 옛 판 그대로 (灰)');
  S.lcErr='SP 503'; eq(F.reqHtml('LRS-2699TST1'),'<div class="dt-note">'+esc(DOC.V41.REQ_NONE)+'</div>','一覧을 못 읽음 = 未読取 라고 하지 않음'); }
ok(/else if\(cn&&isLcPay\(ct\)&&lcUnread96\(cn\)\) h\+='<div class="av-concl av-ng" id="dtFlow96">'\+esc\(DOC\.V87\.NONE\)/.test(MB['doc-app:flowTabHtml']),'チェックの流れ = 빨간 1 줄 (L/C 계약 · 판독 없음 · 요건 읽기 실패 줄이 있으면 그것만)');
eq(['insrr','fdlc','fd','acl','depo','swb','sitt',''].map(k=>DOC.nextLc96(k,true)),['L/C を読み取る · ','L/C を読み取る · ','L/C を読み取る · ','','','','',''],'次にやること = 保険・RR · FD 만 앞에');
eq(['insrr','fdlc','fd'].map(k=>DOC.nextLc96(k,false)),['','',''],'판독 있음 = 그대로');
{ const S={lcFiles:{'LRS-2699TST1':[]}, lcErr:''}; const F=appFns(['lcNext96','lcUnread96'], {S, DOC, ivContractNo:iv=>iv==='TST2699-01'?'LRS-2699TST1':iv==='TST2699-02'?'LRS-2699TST2':'', lcReadOf81:no=>S.lcFiles&&!S.lcErr?(S.lcFiles[DOC.up(no)]||[]):undefined});
  eq([F.lcNext96({iv:'TST2699-01', gkey:'insrr'}), F.lcNext96({iv:'TST2699-01', gkey:'acl'}), F.lcNext96({iv:'TST2699-03', gkey:'fd'}), F.lcNext96({gkey:'fd'})],['L/C を読み取る · ','','',''],'lcNext96 = L/C 계약 · 판독 없음 · 保険/FD 단계만 (T/T · Invoice 없음 = 0)');
  S.lcFiles['LRS-2699TST1']=[1]; eq(F.lcNext96({iv:'TST2699-01', gkey:'insrr'}),'','판독 있음 = 0'); }
ok(MB['doc-app:v8Next'].indexOf("esc(lcNext96(p)+(p.group==='chase'?DOC.V29.CHASE:'')+(p.what||''))")>0,'v8Next = 글 앞에만 (행의 what · gkey · 済にする 기록은 그대로)');
ok(MA['doc-app:todoOf']===MB['doc-app:todoOf']&&MA['doc-app:manDoneHit']===MB['doc-app:manDoneHit'],'todoOf · manDoneHit 글자 그대로 (판정 · 済 기록 바뀜 0)');

console.log((fail?'❌ ':'✅ ')+'v49681 '+pass+' / '+(pass+fail));
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e&&e.stack||e); process.exit(1); });
/* ✦ Powered by LEENAI Automation System */
