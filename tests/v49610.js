/* v0.49.6.10 시험 (지시서 D-00 R52 · 결정 D-34 ②) — B/L チェック 理由の 「B/L 『…』」 · ACL エンジン v0.25 固定
   가짜 거래처 example.test · 가짜 번호 · 네트워크 없음 (엔진 = CONTRACT_SEND 클론) · 쓰기 0. node v49610.js [html]
   (0) 판 0.49.6.10 · 푸터 ✦ · r52 로 되돌리면 v0.49.6.9 (1099a74) 와 바이트 같음 · 바뀐 함수 = blkFindAll 만 · 쓰기 함수 바뀜 0
   (a) 실제 꼴 (가짜 번호): 위에 다른 당사자의 FAX · 그 아래 TEL 줄 · FAX 줄 끝 한 자리 빠짐 → ✗ 1 그대로 · 이유 = FAX 줄의 글자 (TEL 줄 숫자 0) · 옛 판 = TEL 줄 숫자 (재현)
   (b) blkRun 판정 (✓ ✗ △ 수) = 옛 판과 같음 · 다 맞는 문 = ✓ 그대로 · (c) ACL 엔진 고정 = v0.25 (5d60da2 · sha256) · ovPitch
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r54').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.11 (R54): R54 바뀜을 되돌려 v0.49.6.10 으로 봄 (새 줄 = v49611.js) */
const R52=require('./r52'), ENG=require('./engine'), acorn=require('acorn');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1099a74:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.10<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.10'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.10 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R52.html(HTML)===OLD,'r52 로 되돌리면 v0.49.6.9 (1099a74) 와 바이트 같음');
const fns=h=>{ const o={},src={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id){ const k=(m[1]||'x')+':'+n.id.name; src[k]=m[2].slice(n.start,n.end); o[k]=crypto.createHash('sha256').update(src[k]).digest('hex'); }
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return {o,src}; };
if(OLD){ const {o:A,src:SA}=fns(OLD), {o:B,src:SB}=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A));
  eq(changed,['doc-core:blkFindAll'],'바뀐 함수 = blkFindAll 만'); eq(gone,[],'없어진 함수 0'); eq(added,[],'새 함수 0');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|\w*[Dd]raft\w*Run|\w*[Aa]uto\w*Save\w*|siPlan|siVerify|siEditField|siFixDeadline)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>10&&ks.every(k=>A[k]===B[k]),'쓰기 함수 바뀜 0 ('+ks.length+' 개 대조)');
  const sb=SB['doc-core:blkFindAll'], sa=SA['doc-core:blkFindAll'];
  ok(sb.replace("if(j>best.n||(j===best.n&&k-i<best.at-best.i)) best={n:j, s:T[i].s, e:T[k].e, at:k, want:P[j], i};","if(j>best.n) best={n:j, s:T[i].s, e:T[k].e, at:k, want:P[j]};").replace(/   \/\* v0\.49\.6\.10 \(R52\)[^\n]*\*\//,'')===sa,'blkFindAll = best 를 고르는 1 곳만 (all · 찾기 그대로)');
} else ok(false,'1099a74 를 읽지 못함');

/* 가짜 B/L Draft 글 — 위에 Shipper 의 FAX · Notify 의 TEL 줄 · FAX 줄 (끝 한 자리 빠짐) */
const TXT=['SHIPPER','SAMPLE EXPORT CO., LTD.','1-2-3 SAMPLE-CHO, TOKYO, JAPAN','TEL:(+81)-3-0000-0000 FAX:(+81)-3-0000-0001','NOTIFY PARTY','SAMPLE BUYER CO., LTD.','NO.1 SAMPLE ROAD, SAMPLE CITY, VIETNAM','#TEL: 84-999-1112223 #FAX: 84-999-444555 #EMAIL: INFO@EXAMPLE.TEST','WASTE PAPER','FREIGHT PREPAID AS ARRANGED'].join('\n');
const item=w=>({id:'si_crcf9_bl_text1', cls:'C1', label:'S/I bl_text1', src:'S/I bl_text1 (L/C にある)', quote:w});
const WANT=['WASTE PAPER','TEL: 84-999-1112223','FAX: 84-999-4445556','EMAIL: INFO@EXAMPLE.TEST'];
console.log('(a) 이유 문구 = 틀린 줄의 글자');
{ const D=DOC.blkDocText(TXT), f=DOC.blkFindAll(D, 'FAX: 84-999-4445556');
  ok(f.all.length===0&&f.best.n===3&&f.best.want==='4445556'&&D.toks[f.best.at+1].t==='444555','blkFindAll best = FAX 줄 (다음 글자 444555)',[f.best,D.toks[f.best.at+1]]);
  const r=DOC.blkRun(WANT.map(w=>Object.assign(item(w),{want:w})), D, {}).items, x=r[2];
  ok(x.ok===false&&!x.minor&&/4445556/.test(x.why)&&/「444555」/.test(x.why)&&!/1112223/.test(x.why),'✗ 그대로 · 이유 「B/L 『444555』」 (TEL 줄 숫자 0)',x.why);
  ok(/FAX: 84-999-444555/.test(x.near)&&!/0000-0001/.test(x.near),'가까운 글 = FAX 줄부터',x.near);
  if(DOC0){ const D0=DOC0.blkDocText(TXT), r0=DOC0.blkRun(WANT.map(w=>Object.assign(item(w),{want:w})), D0, {}).items;
    ok(r0[2].ok===false&&/「1112223」/.test(r0[2].why),'옛 판 v0.49.6.9 = 「B/L 『1112223』」 (TEL 줄 숫자 · 재현)',r0[2].why);
    console.log('(b) 판정 같음');
    eq(r.map(y=>[y.ok,!!y.minor]),r0.map(y=>[y.ok,!!y.minor]),'blkRun ✓ ✗ △ = 옛 판과 같음 (✓ 3 · ✗ 1)');
    eq(r.map(y=>y.ok),[true,true,false,true],'✓ 3 · ✗ 1');
    const TXT2=TXT.replace('84-999-444555','84-999-4445556'), r2=DOC.blkRun(WANT.map(w=>Object.assign(item(w),{want:w})), DOC.blkDocText(TXT2), {}).items;
    eq(r2.map(y=>y.ok),[true,true,true,true],'FAX 가 맞으면 ✓ 4 (그대로)');
    /* 같은 수까지 맞는 시작이 하나뿐 = 옛 판과 같은 best */
    const one='#FAX: 84-999-444555 #EMAIL: INFO@EXAMPLE.TEST', a=DOC.blkFindAll(DOC.blkDocText(one),'FAX: 84-999-4445556').best, b=DOC0.blkFindAll(DOC0.blkDocText(one),'FAX: 84-999-4445556').best;
    eq([a.n,a.s,a.e,a.at,a.want],[b.n,b.s,b.e,b.at,b.want],'시작이 하나 = 옛 판과 같은 best'); }
  else ok(false,'옛 판 없음'); }

console.log('(c) ACL 엔진 v0.25 고정');
{ const P=ENG.pin(HTML); eq([P.commit,P.sha256,P.ver],['5d60da2d3ea5a4e982a4a29309f2992b8734d1d1','769d0536fecfc0e0cf1dad23aed6ec4a935831177dba5c4c78a5a3b201197d97','0.25'],'ACL_ENGINE = 5d60da2 · sha256 769d053… · v0.25');
  const E=ENG.engine(HTML); ok(typeof E.ovPitch==='function'&&E.ovPitch([13.7,12.7,16.0,10.9,12.8,13.2,13.6,26.4])===10.9,'엔진 v0.25 ovPitch (D/R 줄 간격)');
  const p=E.ovParas('A\n**B C\nD\nE', [100,86,72.4,46], null, 'DR').find(x=>x.m==='**'), p0=E.ovParas('A\n**B C\nD\nE', [100,86,72.4,46]).find(x=>x.m==='**');
  ok(p.text==='B C\nD'&&p0.text==='B C','D/R = 13.6pt 이어짐 · 26.4pt 끊김 · 様式 없음 (NACCS) = v0.24 그대로',[p.text,p0.text]); }
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.10[^*]*\*\//g)||[]).join('')),'v0.49.6.10 주석 한글 0 (화면 글자 0 · 주석도 일본어)');

console.log(`v49610 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
