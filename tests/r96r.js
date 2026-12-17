/* v0.49.6.63 (R96R) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   미츠나리 M-51 (47A 「EXCEPT TELEX · SURRENDERED · SWB」 = B/L の形 · blExc63) · M-52 (SPLIT47 「NO.」 = 値の形だけ) · M-69 (docCount50 「PLUS 3 COPIES」) · #52 (ALL47 「ALL SHIPPING DOCUMENTS」) · 판
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.63</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.62</title>"
 ],
 [
  "version:'0.49.6.63', date:'2026-12-18'",
  "version:'0.49.6.62', date:'2026-12-18'"
 ],
 [
  "SPLIT47:/\\s(?=\\d{1,2}[.)]\\s?[A-Z(]|\\d{1,2}\\/\\s?[A-Z(]|\\+{1,2}\\s?[A-Z(])(?!(?<=\\bNO\\.?\\s)\\d{1,2}[.)\\/][A-Z0-9]*[\\-\\/.\\d])/,   /* v0.49.6.63 (R96R · M-52): 「NO.」 の後で切らない = 「04.PI-…」 のような値の形の時だけ (「LC NO. 5. ALL …」 = 切る) */",
  "SPLIT47:/(?<!\\bNO\\.?)\\s(?=\\d{1,2}[.)]\\s?[A-Z(]|\\d{1,2}\\/\\s?[A-Z(]|\\+{1,2}\\s?[A-Z(])/,"
 ],
 [
  "/\\b(?:PLUS|AND)\\s+(?:\\d{1,2}|ONE|TWO|THREE)\\s+NON[\\s-]?NEGOTIABLE(?:\\s+(?:COP(?:Y|IES)|BILLS?\\s+OF\\s+LADING))?/gi, /\\b(?:PLUS|AND)\\s+(?:\\d{1,2}|ONE|TWO|THREE)\\s+(?:PHOTO)?COP(?:Y|IES)\\b(?:\\s+(?:OF\\s+)?NON[\\s-]?NEGOTIABLE(?:\\s+(?:BILLS?\\s+OF\\s+LADING|B\\/L))?)?/gi],   /* v0.49.6.63 (R96R · M-69): 「PLUS 3 COPIES」 も原文の通数 */",
  "/\\b(?:PLUS|AND)\\s+(?:\\d{1,2}|ONE|TWO|THREE)\\s+NON[\\s-]?NEGOTIABLE(?:\\s+(?:COP(?:Y|IES)|BILLS?\\s+OF\\s+LADING))?/gi],"
 ],
 [
  "      const bx=m50?null:blExc63(p, docsAll, docs47_51(p, docsAll), c), ds=m50?m50[1]:bx.ds; if(!ds.length){ out.none47++; return; }   /* v0.49.6.63 (R96R · M-51): 「EXCEPT TELEX · SURRENDERED · SWB」 = B/L の形が OBL なら B/L にも要る */",
  "      const ds=m50?m50[1]:docs47_51(p, docsAll); if(!ds.length){ out.none47++; return; }"
 ],
 [
  "      out.units.push(Object.assign({id:'47A-'+(i+1), tag:'47A', no:String(i+1), doc:ds.length===1?ds[0]:'ALL', docs:ds, kind:kind51(p), text:p.replace(/^\\s*(?:\\d{1,2}[.)\\/]|\\+{1,2})\\s*/,''), item:p, keys:k}, bx&&bx.note?{blf:bx.note}:{})); if(orVals53(p, k)) k.orv=true; });",
  "      out.units.push({id:'47A-'+(i+1), tag:'47A', no:String(i+1), doc:ds.length===1?ds[0]:'ALL', docs:ds, kind:kind51(p), text:p.replace(/^\\s*(?:\\d{1,2}[.)\\/]|\\+{1,2})\\s*/,''), item:p, keys:k}); if(orVals53(p, k)) k.orv=true; });"
 ],
 [
  "    (L&&L.units||[]).forEach(u=>{ const id=u.id, src=V.SRC.replace('{t}',u.tag).replace('{id}',id)+(u.blf?' · '+u.blf:''), lab=",
  "    (L&&L.units||[]).forEach(u=>{ const id=u.id, src=V.SRC.replace('{t}',u.tag).replace('{id}',id), lab="
 ],
 [
  "  /* ══ v0.49.6.63 (R96R · ミツナリ M-51): 47A 「ALL DOCUMENTS … MUST INDICATE … EXCEPT (FOR) TELEX RELEASED OR SURRENDERED B/L OR NON-NEGOTIABLE SEA WAYBILL …」\n     = 外すのは TELEX · SURRENDERED · SWB の B/L だけ (L/C 原文のまま) · B/L の形 = 発行済み / B/L の字 (blAct) → なければ L/C の bl_form (決定 #42) · OBL = B/L にも要る · 形が分からない = 要る (厳しい方 · #20) */\n  const V49663 = { FORM_BL:/(?:(?:TELEX\\s+RELEASED?|SURRENDERED|NON[\\s-]?NEGOTIABLE|COPY\\s+OF)\\s+(?:(?:OR|AND|\\/)\\s+(?:TELEX\\s+RELEASED?|SURRENDERED|NON[\\s-]?NEGOTIABLE|COPY\\s+OF)\\s+)*(?:NON[\\s-]?NEGOTIABLE\\s+)?(?:BILLS?\\s+OF\\s+LADING|B\\/L|\\bBL\\b|SEA\\s?WAYBILLS?|\\bSWB\\b)|SEA\\s?WAYBILLS?|\\bSWB\\b)/g,\n    KEEP:{act:'B/L の形 = OBL（発行済み · B/L の字）— 47A の 「EXCEPT」 は TELEX · SURRENDERED · SWB だけ = B/L にも要る', lc:'L/C の B/L の形に OBL がある — 47A の 「EXCEPT」 は TELEX · SURRENDERED · SWB だけ = B/L にも要る', none:'B/L の形が分からない — 47A の 「EXCEPT」 は TELEX · SURRENDERED · SWB だけ = B/L にも要る（厳しい方）'} };\n  /* p = 47A の文 · all = 46A の書類 · ds = docs47_51 の答え · c = {blAct:'OBL'|'SWB'|'SURRENDERED'|'', blForm:{allow:[]}} → {ds, note} */\n  function blExc63(p, all, ds, c){ const U=String(p||'').toUpperCase(), o={ds:ds, note:''}, x=c||{}; if(!ds||!ds.length||ds.indexOf('BL')>=0||(all||[]).indexOf('BL')<0||!V49651.ALL47.test(U)) return o;\n    const ex=U.match(/\\bEXCEPT(?:ING)?\\b([^.]{0,120})/); if(!ex) return o; const et=ex[1].replace(/\\bMUST\\b[\\s\\S]*$/,''); if(docAll51(et).indexOf('BL')<0) return o;\n    if(!new RegExp(V49663.FORM_BL.source,'g').test(et)||docAll51(et.replace(new RegExp(V49663.FORM_BL.source,'g'),' ')).indexOf('BL')>=0) return o;   /* 形を言わない B/L (ただの BILL OF LADING) も外す文 = 前のまま */\n    const act=String(x.blAct||''), al=(x.blForm&&x.blForm.allow)||[], keep=act?act==='OBL':al.length?al.indexOf('OBL')>=0:true; if(!keep) return o;\n    return {ds:(all||[]).filter(d=>d==='BL'||ds.indexOf(d)>=0).concat(ds.filter(d=>(all||[]).indexOf(d)<0)), note:V49663.KEEP[act?'act':al.length?'lc':'none']}; }\n  /* 原帳 — raw (L/C 原文) → {units:[{id, tag, no, doc, docs:[], kind, text, item, keys}], none47:n} */\n",
  "  /* 原帳 — raw (L/C 原文) → {units:[{id, tag, no, doc, docs:[], kind, text, item, keys}], none47:n} */\n"
 ],
 [
  "const lcRaw=lc?await lcTextOf(lc):'', L51=lcRaw?DOC.fdLed51(lcRaw, {lcNo:lc&&lc.lc_no||'', lc, blForm:req&&req.bl_form||null, blAct:blIssuedFor(iv)||(blText?DOC.blTextKind(blText).k||'':'')}):null, insSrc=[];   /* v0.49.6.63 (R96R · M-51): 47A EXCEPT の B/L = 形で */",
  "const lcRaw=lc?await lcTextOf(lc):'', L51=lcRaw?DOC.fdLed51(lcRaw, {lcNo:lc&&lc.lc_no||'', lc}):null, insSrc=[];"
 ],
 [
  "return {/* v0.49.6.63 */ V49663, blExc63, /* v0.49.6.62 */ V49662,",
  "return {/* v0.49.6.62 */ V49662,"
 ],
 [
  "    ALL47:/ALL\\s+(?:REQUIRED\\s+|THE\\s+)?DOC|ALL\\s+DOCUMENTS|DOCUMENTS\\s+MUST|ALL\\s+DRAFT|ANY\\s+DOCUMENT|ALL\\s+(?:THE\\s+)?SHIPPING\\s+DOC/,   /* v0.49.6.63 (R96R · #52): 「… ON ALL SHIPPING DOCUMENTS EXCEPT BL」 = 全書類 − B/L (前は B/L だけ) */",
  "    ALL47:/ALL\\s+(?:REQUIRED\\s+|THE\\s+)?DOC|ALL\\s+DOCUMENTS|DOCUMENTS\\s+MUST|ALL\\s+DRAFT|ANY\\s+DOCUMENT/,"
 ]
];
const html = h => { let s=require('./r96x2').html(String(h));   /* v0.49.6.64 (R96X2): R96X2 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m51 (tool v0.49.6.63 · 8 · 8-1 に 1 行ずつ) → m50 (v0.49.6.62 dc1a9e3 の manual.json そのまま) */
const r96rM = m0 => { const m=require('./r96x2').manual(m0); if(!m||m.version!=='m51') return m; const cp=require('child_process'), path=require('path'); return JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','dc1a9e3:manual/manual.json'],{maxBuffer:1<<26}).toString()); };
module.exports = {PAIRS, html, manual:r96rM};
