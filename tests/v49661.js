/* v0.49.6.61 시험 (지시서 D-00 R96W · 형님 #114 · #111 · #20) — 가짜 값만 (TST2699-01 · example.test · 가짜 번호) · 네트워크 없음 · AI 0 (가짜 aiPost) · 메일 보내기 0
   (0) 판 0.49.6.61 · 푸터 ✦ · r96w 로 되돌리면 v0.49.6.60 (e05ef1e) 와 바이트 같음 · 바뀐 함수 = fdcAi51 · blChkAi · blChkAtt (問いだけ) · fdTbAi (呼ばない) · 새 함수 = ai*61 · 쓰기 함수 (fdInsAi · fdRun · spPut · blAiPut49 …) 글자 그대로
   (a) 問いの原文 = prompts/*.md 와 글자 같음 · sha256 頭 12 · 「Do one thing only」 · 見逃し例 (ICC 2009 · DTHC · FAX) · 한글 0 · 요약 · 추천 요구 0
   (b) aiCalls61 = 書類ごとに 1 回 · その書類の字だけ · その書類の要件だけ · 字のない書類 = 呼ばない
   (c) aiParse61 · aiMerge61 (聞いた書類 全部で found = found · 1 つでも不在 = found false + その書類の引用) · aiCost61 (キャッシュ)
   (d) 가짜 앱: fdcAi51 = 書類 2 つ → AI 2 回 · 判 · ハッシュ 記録 · blChkAi スキャン = 文言 2 回 + 頁 · 形 2 回 (別の問い) · 「_pages」 の形 그대로 → form · 文字の B/L = 2 回 (頁の問い 0) · fdTbAi = 保存本 없으면 AI 0 + 止めた理由 · 保存本 = そのまま
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96x1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.62 (R96X1): R96X1 바뀜 되돌림 (새 시험 = v49662.js) */
const R=require('./r96w');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('e05ef1e','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=fnMap(OLD), B=fnMap(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.61<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.61'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.61 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96w 로 되돌리면 v0.49.6.60 (e05ef1e) 와 바이트 같음');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:blChkAi','doc-app:blChkAtt','doc-app:fdTbAi','doc-app:fdcAi51'],'바뀐 함수 = fdcAi51 · blChkAi · blChkAtt · fdTbAi 만');
  eq(add,['doc-core:aiCalls61','doc-core:aiCost61','doc-core:aiMerge61','doc-core:aiParse61','doc-core:aiPrompt61'],'새 함수 = ai*61 만');
  eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','blAiPath49','blChkSave','askPut','insAsk','fdAsk','aiPost'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=25&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · fdInsAi · fdRun · blAiPut49 · aiPost …) 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  const dl=(a,b)=>b.split('\n').filter(l=>!a.split('\n').includes(l));
  const at=dl(A['doc-app:blChkAtt'],B['doc-app:blChkAtt']); ok(at.length===1&&/DOC\.V49661\.P\.bl_att\.text/.test(at[0])&&!/aiPost|spPut/.test(at[0]),'blChkAtt (WRITE_FN) = 問いの 1 줄만 (허용 범위: 問い · 넘기는 글)',at);
  const tb=dl(A['doc-app:fdTbAi'],B['doc-app:fdTbAi']); ok(tb.length===1&&/TB_AI_OFF\) throw new Error\(DOC\.V49661\.TB_OFF\)/.test(tb[0]),'fdTbAi = 止める 1 줄만 (保存本の読み · 関数 그대로)',tb);
  const ai=dl(A['doc-app:blChkAi'],B['doc-app:blChkAi']).join('\n'); ok(!/spPut|blAiPut49\(ck, \{schema:'blcheck_ai\/1'[^\n]*prompt/.test(ai),'blChkAi 저장 꼴 (blcheck_ai/1) · 경로 그대로');
  ok(A['doc-app:blChkAi'].split('\n').filter(l=>/blAiPut49\(/.test(l)).join()===B['doc-app:blChkAi'].split('\n').filter(l=>/blAiPut49\(/.test(l)).join(),'blChkAi 의 blAiPut49 줄 글자 그대로'); }

console.log('(a) 問いの原文 = prompts/*.md');
const V=D.V49661; ok(V&&V.TB_AI_OFF===true,'TB_AI_OFF = true (#111)');
eq(Object.keys(V.P).sort(),['bl_att','bl_items','bl_pages','fdc_doc'],'問い 4 つ');
Object.keys(V.P).forEach(k=>{ const f=path.join(__dirname,'../prompts/'+k+'.md'), t=fs.existsSync(f)?fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n').replace(/\n+$/,''):null, p=V.P[k];
  ok(t!==null&&t===p.text, k+': prompts/'+k+'.md = 埋め込み (글자 같음)');
  ok(crypto.createHash('sha256').update(p.text,'utf8').digest('hex').slice(0,12)===p.sha && /^w96_[a-z]+_v\d+$/.test(p.v), k+': 判 '+p.v+' · sha256 頭 12');
  ok(/Do one thing only/.test(p.text), k+': 1 回 1 仕事');
  ok(!HG.test(p.text)&&!/summar(y|ise) of|recommend/i.test(p.text.replace(/No summary/g,'')), k+': 한글 0 · 요약 · 추천 요구 0');
  ok(/Reply with (a JSON array|one JSON object) only/.test(p.text), k+': 答えの形 固定 (JSON)'); });
ok(/2009/.test(V.P.fdc_doc.text)&&/DTHC/.test(V.P.fdc_doc.text)&&/FAX/.test(V.P.fdc_doc.text),'fdc_doc: 見逃し例 M-001 (ICC 2009) · M-003 (DTHC) · M-004 (FAX)');
ok(/DTHC/.test(V.P.bl_items.text)&&/FAX/.test(V.P.bl_items.text)&&/DTHC/.test(V.P.bl_att.text),'bl_items · bl_att: 見逃し例 M-003 · M-004');
ok(!/quote/.test(V.P.bl_pages.text)&&/"bl"/.test(V.P.bl_pages.text),'bl_pages = 頁 · 形 だけ (文言の引用を求めない)');
eq(D.aiPrompt61('fdc_doc'),{v:V.P.fdc_doc.v, sha:V.P.fdc_doc.sha},'aiPrompt61 = 判 · sha');
ok(!HG.test(V.TB_OFF),'TB_OFF 한글 0');

console.log('(b) aiCalls61');
const U=[{id:'u1', docs:['IV'], text:'SHIPMENT FROM JAPAN PORT'},{id:'u2', docs:['IV','PL'], text:'ALL DOCUMENTS MUST SHOW PO NO. TEST-99'},{id:'u3', docs:['BENE'], text:'COPY SENT BY COURIER'}];
const X={T:{IV:'INVOICE TEXT IVONLY TST2699-01', PL:'PACKING TEXT PLONLY', BENE:''}};
const Q=D.aiCalls61(U, X);
eq(Q.map(q=>[q.doc,q.ids]),[['IV',['u1','u2']],['PL',['u2']]],'書類ごとに 1 回 · 字のない書類 (BENE) = 呼ばない');
ok(Q[0].text.indexOf(V.P.fdc_doc.text)===0&&/IVONLY/.test(Q[0].text)&&!/PLONLY/.test(Q[0].text)&&!/COURIER/.test(Q[0].text),'IV の問い = IV の字だけ · IV の要件だけ');
ok(/PLONLY/.test(Q[1].text)&&!/IVONLY/.test(Q[1].text)&&!/JAPAN PORT/.test(Q[1].text),'PL の問い = PL の字だけ');
{ const cu=[{id:'c1', docs:['PL'], text:'GROSS WEIGHT IN PACKING LIST MUST BE SAME AS THOSE IN BILL OF LADING'},{id:'c2', docs:['PL'], text:'PACKING: BALED'}], q=D.aiCalls61(cu, X);
  eq(q.map(x=>x.ids),[['c2']],'書類どうしの一致 (SAME AS) = AI に聞かない (1 つの書類の引用で ✓ にしない)'); eq(D.aiCalls61([cu[0]], X),[],'一致の要件だけ = 呼ばない'); }
{ const big={T:{IV:'A'.repeat(20000)}}, q=D.aiCalls61([U[0]], big)[0]; ok((q.text.match(/A+$/)||[''])[0].length===12000,'書類の字 = 12,000 字まで'); }

console.log('(c) aiParse61 · aiMerge61 · aiCost61');
const pIV=D.aiParse61('x [{"id":"u1","found":true,"quote":"JAPAN"},{"id":"u2","found":true,"quote":"PO NO. TEST-99"}] y'), pPL=D.aiParse61('[{"id":"u2","found":false,"quote":"","missing":"TEST-99"}]');
eq(pPL.u2,{found:false,quote:'',missing:'TEST-99'},'aiParse61 = found · quote · missing');
eq(D.aiParse61('not json'),{},'壊れた答え = 空');
const M=D.aiMerge61(U,[{doc:'IV',map:pIV},{doc:'PL',map:pPL}]);
eq([M.u1.found,M.u1.quote],[true,'JAPAN'],'1 書類 found = found');
eq([M.u2.found,M.u2.quote,M.u2.missing],[false,'','TEST-99'],'IV found · PL 不在 = found false (厳しい方) · PL の引用');
ok(!('u3' in M),'聞いていない単位 = 答えなし (前と同じ 「AI 未確認」)');
{ const M2=D.aiMerge61(U,[{doc:'IV',map:pIV},{doc:'PL',map:D.aiParse61('[{"id":"u2","found":true,"quote":"TEST-99"}]')}]); eq([M2.u2.found,M2.u2.quote],[true,'PO NO. TEST-99'],'両方 found = found · 最初の書類の引用'); }
ok(Math.abs(D.aiCost61({input_tokens:1e6,output_tokens:1e6},[4,20])-24)<1e-9&&Math.abs(D.aiCost61({input_tokens:0,cache_creation_input_tokens:1e6,cache_read_input_tokens:1e6,output_tokens:0},[4,20])-(5+0.4))<1e-9,'aiCost61 (キャッシュ 書き ×1.25 · 読み ×0.1)');

console.log('(d) 가짜 앱');
const app=(name, params)=>new Function(...params, B['doc-app:'+name]+';return '+name+';');
{ // fdcAi51
  const S={fdc:{}, cur:{iv:'TST2699-01'}, me:{admin:true}}, calls=[]; const X0={T:X.T};
  S.fdc['TST2699-01']={res:{items:[]}, l51:{L:{units:U}, X:X0}};
  const DD=Object.assign({}, D, {aiUnits51:()=>U, fdcLed51:()=>[], fdcSummary:()=>({})});
  const aiPost=async(k,b)=>{ calls.push(b); const t=b.messages[0].content; return {content:[{type:'text',text:t.indexOf("=== DOCUMENT TEXT: IV")>=0?JSON.stringify([{id:'u1',found:true,quote:'IVONLY'},{id:'u2',found:true,quote:'TST2699-01'}]):JSON.stringify([{id:'u2',found:false,quote:''}])}], usage:{input_tokens:1000,output_tokens:100}}; };
  const mapLimit=async(arr,n,fn)=>{ for(let i=0;i<arr.length;i++) await fn(arr[i],i); };
  const f=app('fdcAi51',['S','DOC','lsGet','LS','renderIv','aiPost','aiText','mapLimit','BLCHK_AI']);
  await f(S,DD,()=>'k-test',{apikey:'x'},()=>{},aiPost,j=>j.content.map(x=>x.text).join(''),mapLimit,{model:'claude-opus-5-5',price:[4,20]})('TST2699-01');
  const x=S.fdc['TST2699-01'];
  ok(calls.length===2&&calls.every(b=>typeof b.messages[0].content==='string'&&b.model==='claude-opus-5-5'),'fdcAi51 = 書類 2 つ → AI 2 回',calls.length);
  eq([x.l51.X.ai.u1.found,x.l51.X.ai.u2.found],[true,false],'答え = 書類ごと → 単位ごと (u2 = PL 不在 → found false)');
  eq(x.l51.X.aiPrompt,{v:V.P.fdc_doc.v, sha:V.P.fdc_doc.sha, calls:2},'問いの判 · sha · 回数を記録');
  ok(/US\$0\.0[0-9]+/.test(x.aiMsg)&&!x.aiBusy,'費用の表示 (管理者) · 終わり',x.aiMsg); }
const blRig=async(scan, form)=>{ const calls=[], saved=[];
  const its=[{id:'a1', cls:'C1', ok:false, want:'FREIGHT AND DTHC PREPAID'}];
  const o={id:'f1', name:'TST2699-01_BL.pdf', res:{scan, items:its}}, rec={iv:'TST2699-01', files:[o], ai:{calls:0, cost:0}};
  const S={blChkPdf:{f1:{bytes:new Uint8Array([1,2,3]), L:[]}}};
  const DD=Object.assign({}, D, {blkDoc:()=>({text:'FREIGHT PREPAID'}), aiIds:a=>a.map((x,i)=>'i'+i), blkAiCheck:(d,r,q)=>({ok:/DTHC/.test(q), why:'', quote:q}), blkAiMinor:()=>'', blkOtherQuote:()=>{}, blkForm:(r,b,f)=>{ r.formSet=f; }, blkV44:()=>{}, blkV46:()=>{}, blkV47:()=>{}});
  const aiPost=async(k,b)=>{ calls.push(b); const c=b.messages[0].content, t=c[c.length-1].text; const pg=t===V.P.bl_pages.text; return {content:[{type:'text',text:pg?JSON.stringify({bl:[1],att:[],form}):JSON.stringify([{id:'i0',found:false,quote:'FREIGHT PREPAID'}])}], usage:{input_tokens:100,output_tokens:10,cache_read_input_tokens:50}}; };
  const f=app('blChkAi',['S','DOC','aiPost','aiText','b64buf','blAiPath49','spText','blAiPut49','blChkAtt','BLCHK_AI']);
  await f(S,DD,aiPost,j=>j.content.map(x=>x.text).join(''),()=>'B64',async()=> 'doc_tool/blcheck_ai/x.json',async()=>'',async(p,j)=>{ saved.push(j); return true; },async()=>0,{model:'claude-opus-5-5',price:[4,20]})(rec,0,'k-test');
  return {calls, saved, rec, o}; };
{ const r=await blRig(true,'SWB'), txts=r.calls.map(b=>b.messages[0].content.slice(-1)[0].text);
  ok(r.calls.length===4&&txts.filter(t=>t===V.P.bl_pages.text).length===2&&txts.filter(t=>t.indexOf(V.P.bl_items.text)===0).length===2,'スキャン = 文言 2 回 + 頁 · 形 2 回 (別の問い)',txts.map(t=>t.slice(0,30)));
  ok(r.calls.every(b=>b.messages[0].content[0].type==='document'&&b.messages[0].content[0].cache_control&&b.messages[0].content[0].cache_control.type==='ephemeral'),'PDF = キャッシュ (同じ PDF の 4 回)');
  ok(txts.filter(t=>t!==V.P.bl_pages.text).every(t=>!/"_pages"|"form"/.test(t)),'文言の問い に 頁 · 形 の注文 0');
  eq([r.o.form, r.o.formBy],['SWB','AI'],'頁 · 形 2 回同じ → form (前と同じ)');
  ok(r.saved.length===1&&r.saved[0].schema==='blcheck_ai/1'&&r.saved[0].reps.length===2&&r.saved[0].reps.every(a=>a.some(y=>y.id==='_pages'&&y.form==='SWB'))&&Object.keys(r.saved[0]).join()==='schema,model,at,iv,file,reps','保存の形 blcheck_ai/1 そのまま (「_pages」 は後ろ)',r.saved[0]&&Object.keys(r.saved[0]));
  eq(r.rec.ai.prompt,{bl:D.aiPrompt61('bl_items'), pages:D.aiPrompt61('bl_pages')},'問いの判 · sha を結果 (rec.ai) に記録');
  ok(r.rec.ai.calls===4&&Math.abs(r.rec.ai.cost-4*D.aiCost61({input_tokens:100,output_tokens:10,cache_read_input_tokens:50},[4,20]))<1e-12,'回数 · 費用');
  eq(r.o.res.items[0].ok,false,'DTHC のない引用 = ✓ にしない (M-003)'); }
{ const r=await blRig(false,''); ok(r.calls.length===2&&r.calls.every(b=>b.messages[0].content.length===1&&/B\/L TEXT:\nFREIGHT PREPAID/.test(b.messages[0].content[0].text)),'文字の B/L = 文言 2 回だけ (頁の問い 0)'); eq(r.rec.ai.prompt,{bl:D.aiPrompt61('bl_items')},'文字の B/L = 判 記録'); }
{ // fdTbAi
  let ai=0; const mk=cache=>app('fdTbAi',['graphFetch','drv','sha256hex','spText','ensurePdfJs','window','lsGet','LS','DOC','FD_PNG','mapLimit','spPut','S','fdAsk'])(async()=>({ok:true, arrayBuffer:async()=>new ArrayBuffer(4)}),()=>'',async()=>'abc',async()=>cache?JSON.stringify(cache):'',async()=>{},{pdfjsLib:{getDocument:()=>({promise:Promise.resolve({numPages:2, destroy:async()=>{}})})}},()=>'k-test',{apikey:'x'},D,{fn:async()=>'P'},async()=>{},async()=>{ ai++; },{me:{}},async()=>{ ai++; return {res:{},cost:0}; });
  const F={AI:{cachePath:s=>'x/'+s, usable:(c,s)=>!!c&&c.sha256===s, pending:(c,n)=>c.pages.length>=n?[]:[1]}};
  let er=''; try{ await mk(null)(F,'TST2699-01',{id:'t',name:'TST2699-01_TO BANK.pdf'}); }catch(e){ er=e.message; }
  ok(er===V.TB_OFF&&ai===0,'fdTbAi 保存本なし = AI 0 · 止めた理由 (#111)',er);
  const C={sha256:'abc', pages:[{page:1},{page:2}]}, r=await mk(C)(F,'TST2699-01',{id:'t',name:'x'}); ok(r.from==='saved'&&JSON.stringify(r.ai)===JSON.stringify(C)&&ai===0,'保存本あり = そのまま (AI 0)'); }

console.log('\n'+pass+' PASS · '+fail+' FAIL'); process.exitCode=fail?1:0;
})();
