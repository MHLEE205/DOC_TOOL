/* v0.49.6.45 시험 (지시서 D-00 R96I1 · 결정 #104 · 미츠나리 M-10 · M-13 · #20 · #52) — 가짜 값만 (TESTLC… · TESTCITY · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.45 · 푸터 ✦ · r96i1 로 되돌리면 v0.49.6.44 (298b094) 와 바이트 같음 · 함수 바뀜 0 (쓰기 함수 포함) · 바뀐 줄 = title · CFG · FD_ENGINE 3 곳
   (a) FD_ENGINE = fd_bench v0.10 (b18b66a · sha256 33536ba…)
   (b) 이 TOOL 이 쓰는 insPick (1 개 · fdInsAi) = v0.9 와 같은 답 (_IP.pdf 가 있어도 TO BANK 頁 그대로 = 느슨해짐 0) · 항목 목록 · check() (insAis 없음) = v0.9 와 같음
   (c) ICC 같은 해 다른 쓰는 법 (「(ICC 2009)」 ↔ 「1/1/09」) = 엔진 相違 → FD チェック ✗ (옛 판도 ✗ · 이유 글 「ICC の版の書き方が L/C と違う」) · 그 밖 행 = v0.9 와 같음
   (d) 使い方 m35 (tool v0.49.6.45)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96m').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.46 (R96M): R96M 바뀜 되돌림 (새 줄 = v49646.js) */
const R=require('./r96i1'), ENG=require('./engine');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('298b094','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.45<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.45'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.45 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96i1 로 되돌리면 v0.49.6.44 (298b094) 와 바이트 같음');
eq(R.PAIRS.length,3,'바뀐 줄 = title · FD_ENGINE · CFG 3 곳 (함수 바뀜 0 · 쓰기 함수 바뀜 0)');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0');
ok(R.PAIRS.every(([n])=>!/function |=>/.test(n.replace(/FD_ENGINE[^\n]*/,''))),'바뀐 줄에 함수 몸 0');

console.log('(a) FD 엔진 v0.10 고정');
const P=ENG.fdPin(HTML); eq([P.commit,P.sha256,P.ver],['b18b66a256246a0ccb64af28c1663ff254b39f47','33536bafb675d47e9587e2f9f5972a5571cdcf8aca757920e9bc84485f513649','0.10'],'FD_ENGINE = b18b66a · sha256 33536ba… · v0.10');
const F=ENG.fdEngine(HTML), F0=ENG.fdEngine(OLD||R.html(HTML));
eq([F.VERSION,F0.VERSION],['0.10','0.9'],'fd-core 0.10 (옛 0.9)');
eq(F.CHECKS.map(k=>k.key),F0.CHECKS.map(k=>k.key),'항목 목록 = v0.9 와 같음');
ok(typeof F.insPicks==='function','엔진 insPicks (시험 화면 · 둘 다)');

console.log('(b) 이 TOOL 의 insPick (1 개) = v0.9 와 같음 · _IP.pdf 가 있어도 TO BANK 頁');
const tbAi={pages:[{page:14, r1:{doc_type:'INS'}, r2:{doc_type:'INS'}}]};
const FL=[[{name:'TEST2699-01_IP.pdf'},{name:'TEST2699-01_TO_BANK.pdf'}],[{name:'TEST2699-01_1POL.pdf'}],[{name:'TEST2699-01_IP.pdf'},{name:'TEST2699-01_1POL.pdf'}],[{name:'TEST2699-01_INSURANCE.pdf'}],[]];
ok(FL.every(f=>[false,true].every(np=>[tbAi,null].every(a=>JSON.stringify(F.insPick(f,a,'TEST2699-01_TO_BANK.pdf',{noPol:np}))===JSON.stringify(F0.insPick(f,a,'TEST2699-01_TO_BANK.pdf',{noPol:np}))))),'insPick = v0.9 와 같은 답 (5 꼴 × noPol × TO BANK AI 유무)');
eq(F.insPick(FL[0],tbAi,'TEST2699-01_TO_BANK.pdf'),{by:'TB_AI',file:'TEST2699-01_TO_BANK.pdf',pages:[14]},'_IP.pdf + TO BANK = TO BANK 의 保険 頁 (옛 판 그대로)');
const app=HTML.match(/async function fdInsAi\(F, iv, files, tbAi, tb, say\)\{[\s\S]*?\n  return \{ins:null, from:'none'\}; \}/);
ok(!!app&&/F\.insPick\(names, tbAi, tb\?tb\.name:null, \{noPol\}\)/.test(app[0])&&!/insPicks|ip:true/.test(app[0]),'fdInsAi = insPick (opt.ip 없음) 그대로');

console.log('(c) ICC 같은 해 다른 쓰는 법 = ✗ (엔진 相違)');
const DOC=core(HTML), D0=core(OLD||R.html(HTML));
const SEP='='.repeat(40), LT=['HEAD (fake)',SEP,'Documents Required :46A','1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS','2. FULL SET OF INSURANCE POLICY COVERING INSTITUTE CARGO CLAUSES (A) (ICC 2009), SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY A NAMED AGENT.','3. PACKING LIST'].join('\n');
const rd={is_insurance:true, currency:'USD', amount:'1,000.00', conditions:'INSTITUTE CARGO CLAUSES (A) 1/1/09', exclusions:'', vessel:'TESTVESSEL', sailing:'DEC. 08, 2099', voyage_from:'TOKYO', voyage_to:'TESTCITY', claims_payable_at:'TESTCITY', claims_currency:'', agent:'TEST AGENT', assured:'TEST EXPORT', originals:'', remarks:'CLAIM PAYABLE IN THE CURRENCY OF CREDIT'};
const ins={schema:'fd_ins_ai/1', sha256:'0'.repeat(64), by:'TB_AI', pages:[14], reads:[rd,rd]};
const w=F.insWording({lcText:LT, insAi:ins}), w0=F0.insWording({lcText:LT, insAi:ins});
eq([w.rows[0].st,w0.rows[0].st,w.rows[1].st===w0.rows[1].st],['DIFF','NOTATION',true],'엔진 v0.10 相違 (v0.9 注意) · CLAIM 행 같음');
const r=DOC.fdcWord44(w), r0=D0.fdcWord44(w0);
eq([r[0].ok, r0[0].ok],[false,false],'FD チェック = ✗ (옛 판도 ✗ · 판정 바뀜 0)');
ok(/^ICC の版の書き方が L\/C と違う — 保険会社に L\/C どおりの再発行を依頼$/.test(r[0].why),'이유 = 「ICC の版の書き方が L/C と違う — 保険会社に…再発行を依頼」',r[0]);
const ok2=Object.assign({},rd,{conditions:'INSTITUTE CARGO CLAUSES (A) (ICC 2009)'});
eq(JSON.stringify(F.insWording({lcText:LT, insAi:Object.assign({},ins,{reads:[ok2,ok2]})})),JSON.stringify(F0.insWording({lcText:LT, insAi:Object.assign({},ins,{reads:[ok2,ok2]})})),'그 밖 (一致) = v0.9 와 바이트 같음');

console.log('(d) 매뉴얼');
const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));
ok((M.version==='m35'&&M.tool==='v0.49.6.45'||M.version==='m36'&&M.tool==='v0.49.6.46'||(M.version==='m37'&&M.tool==='v0.49.6.48'||M.version==='m38'&&M.tool==='v0.49.6.49'||(M.version==='m39'&&M.tool==='v0.49.6.50'||M.version==='m40'&&M.tool==='v0.49.6.51'||M.version==='m41'&&M.tool==='v0.49.6.52'||M.version==='m42'&&M.tool==='v0.49.6.53'||M.version==='m43'&&M.tool==='v0.49.6.54'||M.version==='m44'&&M.tool==='v0.49.6.55'||M.version==='m45'&&M.tool==='v0.49.6.56'||M.version==='m46'&&M.tool==='v0.49.6.57'||M.version==='m47'&&M.tool==='v0.49.6.58'||M.version==='m48'&&M.tool==='v0.49.6.59'||M.version==='m49'&&M.tool==='v0.49.6.60')||(M.version==='m50'&&M.tool==='v0.49.6.62')||(M.version==='m51'&&M.tool==='v0.49.6.63'||M.version==='m52'&&M.tool==='v0.49.6.64'||M.version==='m53'&&M.tool==='v0.49.6.65'||M.version==='m54'&&M.tool==='v0.49.6.66'||M.version==='m55'&&M.tool==='v0.49.6.67'||M.version==='m56'&&M.tool==='v0.49.6.68'||M.version==='m57'&&M.tool==='v0.49.6.69'||M.version==='m58'&&M.tool==='v0.49.6.70'||M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91')))&&/版の書き方が違う = ✗/.test(JSON.stringify(M)),'使い方 m35 (tool v0.49.6.45 · 8 章 「版の書き方が違う = ✗」 그대로)',[M.version,M.tool]);
ok(!/@(?!example\.test)[a-z0-9.-]+\.(com|jp|vn|kr)/i.test(fs.readFileSync(__filename,'utf8')),'실제 메일 주소 0');
console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS '+pass); process.exit(fail?1:0);
