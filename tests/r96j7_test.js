/* v0.49.6.84 시험 (지시서 D-00 R96J7 · 미츠나리 M-160 · REQ-49 · REQ-50 · 결정 #20 · #52) — 가짜 값만 (P17-TEST · example.test) · 네트워크 없음 · 메일 보내기 0 · 下書き 만들기 0 · 쓰기 0
   (0) 판 0.49.6.84 · 푸터 ✦ · r96j7 로 되돌리면 v0.49.6.83 (9171250) 과 바이트 같음 · 함수 선언 바뀜 0 (쓰기 함수 WRITE_FNS · guard* 포함) · 使い方 m65 (한 줄 더함)
   (가) REQ-50 꼴 본문 (LS# 4 줄 · 줄 머리 반각 공백 29 개) → mailHtml 을 HTML 규칙 (공백 접기) 으로 펼친 글자 = 원문 (줄 머리 공백 수 같음) · jsdom 화면 글자도 같음
   (나) 공백 1 개만 있는 보통 본문 = 옛 함수 (9171250) 와 바이트 같음
   (다) mailVerify 에 &nbsp; (또는 U+00A0) 이 들어간 back = bad 0 · 글이 빠지면 그대로 알림
   (라) 탭 · 전각 공백 · ⟦…⟧ 섞임
   node r96j7.js 로 돌림 (r96j7.js = 되돌림 + 이 시험)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99a1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.85 (R99A1): R99A1 바뀜 되돌림 (새 판은 r99a1) */
const R=require('./r96j7');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9171250:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.84<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.84'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.84 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j7 로 되돌리면 v0.49.6.83 (9171250) 과 바이트 같음');
eq(R.PAIRS.length,4,'바뀐 곳 4 (title · mailHtml (+mailSp) · 내보내기 이름 · CFG)');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ka=Object.keys(A).sort(), kb=Object.keys(B).sort();
  ok(JSON.stringify(ka)===JSON.stringify(kb)&&ka.every(k=>A[k]===B[k]),'함수 선언 바뀜 0 (전부 글자 그대로 · '+ka.length+' · mail30Create · mail30Modal 포함)');
  const keys=ka.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const M=require('./r99a1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), s=JSON.stringify(M);
  ok(M.version==='m65'&&M.tool==='v0.49.6.84','使い方 m65 · tool v0.49.6.84',{v:M.version,t:M.tool});
  ok(s.indexOf('本文 の空白は書いたとおりに下書きへ入ります')>=0,'使い方 9 章에 한 줄 (本文 の空白は書いたとおりに下書きへ入ります)');
  ok(!HG.test(s),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9171250:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r96j7.manual = m64 (9171250) 그대로'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r96j7\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[456789]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r96j7 · check.js 판 0.49.6.84'); }

const DOC=core(HTML), D0=OLD?core(OLD):null;
/* HTML 렌더 규칙 (white-space: normal) 흉내 — <br> = 줄 · 태그 뺌 · 줄마다 반각 공백 · 탭 줄은 1 개로 접고 줄 머리 · 끝은 지움 · &nbsp; = 공백 (안 접힘) */
const render=h=>String(h).replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').split('\n').map(l=>l.replace(/[ \t]+/g,' ').replace(/^ | $/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/ /g,' ')).join('\n');
const want=t=>String(t).replace(/[⟦⟧]/g,'').split('\n').map(l=>l.replace(/\t/g,'    ').replace(/ +$/,'')).join('\n');
const lead=l=>(l.match(/^ */)||[''])[0].length;

console.log('(가) REQ-50 꼴 — LS# 4 줄 · 줄 머리 반각 공백 29 개');
const SP29=' '.repeat(29);
const BODY50=['Dear Sir/Madam,','','Please find attached the shipping documents for P/O TEST-0001.','','L/C No. / LS# : P17-TEST-0001-AAAA,',SP29+'P18-TEST-0002-BBBB,',SP29+'P19-TEST-0003-CCCC,',SP29+'P20-TEST-0004-DDDD','','Best regards,','Test Taro'].join('\n');
const text50=DOC.mailCompose({greet:true, company:'TEST BUYER CO., LTD.', person:'Test Buyer', body:BODY50, name:'Test Taro', email:'taro@example.test'});
const h50=DOC.mailHtml(text50), r50=render(h50);
eq(r50,want(text50),'펼친 글자 = 원문 (모든 줄)');
eq(r50.split('\n').filter(l=>/^ +P(18|19|20)-TEST/.test(l)).map(lead),[29,29,29],'P18 · P19 · P20 줄 머리 공백 29 개 그대로');
ok(/(&nbsp;){29}P18-TEST/.test(h50),'HTML = 줄 머리 &nbsp; 29 개');
if(D0){ const o=render(D0.mailHtml(text50)); eq(o.split('\n').filter(l=>/P(18|19|20)-TEST/.test(l)).map(lead),[0,0,0],'되돌림 쌍: 옛 함수 = 줄 머리 0 (REQ-50 증상 재현)'); }
{ const {JSDOM}=require('jsdom'), w=new JSDOM('<div id="dtMdPrev"></div>').window, e=w.document.getElementById('dtMdPrev'); e.innerHTML=h50;
  const lines=e.innerHTML.split(/<br>/).map(x=>x.replace(/<[^>]+>/g,'')), p18=lines.find(l=>/P18-TEST/.test(l))||'';
  ok(/^(&nbsp;){29}P18-TEST/.test(p18),'화면 (미리보기 div · jsdom) = 줄 머리 &nbsp; 29 개 그대로',p18);
  ok(/^ {29}P18-TEST/.test(e.textContent.split('\n').join('').split('P17-TEST-0001-AAAA,')[1]||''),'화면 글자 (textContent) = U+00A0 29 개 뒤 P18'); }

console.log('(나) 공백 1 개만 = 옛 함수와 바이트 같음');
const PLAIN=['Dear Sir/Madam,','','Please find attached the shipping documents.','Invoice No. TEST-0001 · B/L No. TESTBL0001','（現在）A FL','（訂正）A ⟦FLOOR⟧','A < B & "C"','','Best regards,'].join('\n');
const tp=DOC.mailCompose({greet:true, company:'TEST CO.', person:'Test', body:PLAIN, name:'Test Taro', email:'taro@example.test'});
if(D0){ ok(DOC.mailHtml(tp)===D0.mailHtml(tp),'보통 본문 (공백 1 개 · ⟦…⟧ · < & ") = 옛 함수와 바이트 같음');
  ['','a','a b','a b c','（現在）A FL','x\ny'].forEach(s=>ok(DOC.mailHtml(s)===D0.mailHtml(s),'바이트 같음: '+JSON.stringify(s)));
  ok(DOC.mailHtml('a　　b')===D0.mailHtml('a　　b'),'전각 공백 = 옛 함수와 바이트 같음'); }
ok(!/&nbsp;/.test(DOC.mailHtml(tp)),'보통 본문 = &nbsp; 0');

console.log('(다) mailVerify — &nbsp; 들어간 back');
const E=t=>({text:t, to:['a@example.test'], cc:['rcp@example.test'], subject:'Shipping docs TEST-0001'});
const back=(h,nb)=>({html:'<html><body><div>'+(nb?h.replace(/&nbsp;/g,' '):h)+'</div></body></html>', to:['a@example.test'], cc:['rcp@example.test'], subject:'Shipping docs TEST-0001'});
eq(DOC.mailVerify(back(h50),E(text50)),[],'back = &nbsp; 그대로 → bad 0');
eq(DOC.mailVerify(back(h50,true),E(text50)),[],'back = U+00A0 (Outlook 이 글자로 바꾼 꼴) → bad 0');
ok(DOC.mailVerify(back(h50.replace(/P19-TEST-0003-CCCC,/,'')),E(text50)).some(x=>/改行/.test(x)),'P19 줄이 빠지면 = 알림 그대로 (검증 느슨해짐 0)');
if(D0) eq(DOC.mailVerify(back(D0.mailHtml(text50)),E(text50)),[],'옛 HTML 도 bad 0 (판정 바뀜 0 — 공백은 nz 로 접어 비교)');

console.log('(라) 탭 · 전각 공백 · ⟦…⟧ 섞임');
const MIX=['\tTAB-HEAD','  ⟦RED⟧  x','a\tb','　全角　空白　','x   ⟦y  z⟧   w','end  '].join('\n'), hm=DOC.mailHtml(MIX), rm=render(hm);
eq(rm.split('\n').map(l=>l.replace(/ +$/,'')).join('\n'),want(MIX),'펼친 글자 = 원문 (탭 = 공백 4 · 줄 끝 공백은 화면에 안 보임 = 뺌)');
ok(/>&nbsp;&nbsp;&nbsp;&nbsp;TAB-HEAD/.test(hm),'줄 머리 탭 = &nbsp; 4');
ok(/a&nbsp;&nbsp;&nbsp;&nbsp;b/.test(hm),'줄 안 탭 = &nbsp; 4');
ok(/&nbsp;&nbsp;<span style="color:red">RED<\/span>&nbsp; x/.test(hm),'⟦…⟧ 빨강 그대로 · 앞뒤 공백 보존',hm);
ok(/<span style="color:red">y&nbsp; z<\/span>/.test(hm),'⟦…⟧ 안 이어진 공백도 보존 · span 의 속성 공백 그대로');
ok(hm.indexOf('　全角　空白　')>=0,'전각 공백 = 그대로');
eq(DOC.mailSp('a  b'),'a&nbsp; b','줄 안 이어진 공백 2 = &nbsp; 1 + 반각 1 (줄바꿈 가능)');
eq(DOC.mailSp('a     b'),'a&nbsp;&nbsp;&nbsp;&nbsp; b','줄 안 이어진 공백 5 = &nbsp; 4 + 반각 1');
eq(DOC.mailSp('   a\n b'),'&nbsp;&nbsp;&nbsp;a\n&nbsp;b','줄 머리 = 전부 &nbsp; (줄마다)');
ok(!HG.test(MIX)&&!HG.test(hm),'한글 0');

console.log('(마) 같은 원인 전부 — 메일 HTML 을 만드는 곳 = mailHtml 1 곳');
{ const m=HTML.match(/await mail30Create\([^\n]*/g)||[];
  ok(m.length===2&&m.every(x=>x.indexOf(', DOC.mailHtml(text));')>0),'下書き 만들기 2 곳 (mail30Modal · aclAutoDraftRun) = DOC.mailHtml(text)',m.map(x=>x.slice(0,120)));
  ok((HTML.match(/DOC\.mailHtml\(/g)||[]).length===3,'DOC.mailHtml 부르는 곳 3 (미리보기 · 下書き 2)'); }

console.log(`\nr96j7 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
