/* v0.49.6.109 (R99ZH · REQ-68 · ミツナリ M-250 · #52) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.108 46a23c5 과 바이트 같음)
   生成直後チェック の IV 品名 — L/C 45A 머리 「COMMODITY:」 를 벗김 · 못 뽑으면 △ 1 줄 · 판 · 使い方 m84 → m83 (46a23c5 의 manual.json 그대로)
   node r99zh.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99zh_test.js = 옛 판 (46a23c5) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.109</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.108</title>"
 ],
 [
  "  /* v0.49.6.109 (R99ZH · REQ-68 · ミツナリ M-250 · #52 · #20): IV の品名 — L/C 45A の頭の見出し 「COMMODITY:」 (NAME OF COMMODITY: · COMMODITY DESCRIPTION: · 頭の DESCRIPTION OF GOODS: も) を外して 次の見出し (SPECIFICATION · QUANTITY · HS CODE · PACKING …) の前まで = 品名 (a1_bench L45A_LABELS と同じ見出し)\n     45A があるのに 品名を読めない (語 2 未満) = 黙って飛ばさず △ 1 行 (目で確認) · 比べ方 (gcPhrase) · 判定は前のまま */\n  const V99ZH = { LAB:/^(?:[.\\-]\\s*)?(?:(?:NAME\\s+OF\\s+)?COMMODITY(?:\\s+DESCRIPTION)?|DESCRIPTION\\s+OF\\s+GOODS)\\s*:\\s*/, NEXT:/\\s+(?:SPECIFICATIONS?|QUANTITY|QTY|H\\.?\\s?S\\.?\\s*CODE|PACKING|PACKED|UNIT\\s+PRICE|U\\/P|PRICE|AMOUNT|TOTAL|COUNTRY\\s+OF\\s+ORIGIN|ORIGIN|TRADE\\s+TERMS?)\\b|\\s+\\d[\\d,.]*\\s*(?:MT|M\\/T|MTS|KGS?)\\b|[:;]/,\n    UNK:'L/C 45A の品名を読めません — Invoice と目で確認' };\n  /* 本体 — docs = [{key:'IV'|'PL'|'SI'|'CERT', tab, lines}] · ctx = {iv, rec (_READ), cmp:{bl, vessel, cntrs:[{no, seal}]}, src:'dom'|'pdf', what:'fd'|'tsukan'} */",
  "  /* 本体 — docs = [{key:'IV'|'PL'|'SI'|'CERT', tab, lines}] · ctx = {iv, rec (_READ), cmp:{bl, vessel, cntrs:[{no, seal}]}, src:'dom'|'pdf', what:'fd'|'tsukan'} */"
 ],
 [
  "        let g45=((req&&req.clauses)||[]).filter(x=>x.sec==='45A'&&!/^\\s*(?:\\+{1,3}|\\d+[.)\\/])?\\s*(?:TERMS?\\s+OF|PRICE|TRADE\\s+TERM|INCOTERM|COUNTRY|ORIGIN|PACKING|PACKED|H\\.?S\\.?\\s*CODE|SHIPPING\\s+MARK|QUANTITY|QTY)\\b/.test(gcU(x.quote)))[0], q45=g45?gcU(g45.quote).replace(/^\\s*(?:\\+{1,3}|\\d+[.)\\/])?\\s*/,''):'', lab45=q45.match(V99ZH.LAB), head=!g45?'':lab45?q45.slice(lab45[0].length).split(V99ZH.NEXT)[0].replace(/[\\s.,]+$/,'').trim():q45.split(/\\s+\\d[\\d,.]*\\s*(?:MT|M\\/T|MTS|KGS?)\\b|\\s+(?:QUANTITY|QTY|UNIT PRICE|U\\/P|PRICE|AMOUNT)\\b|[:;]/)[0].trim();   /* v0.49.6.109 (R99ZH · M-250): 「COMMODITY:」 の見出しを外す */",
  "        let g45=((req&&req.clauses)||[]).filter(x=>x.sec==='45A'&&!/^\\s*(?:\\+{1,3}|\\d+[.)\\/])?\\s*(?:TERMS?\\s+OF|PRICE|TRADE\\s+TERM|INCOTERM|COUNTRY|ORIGIN|PACKING|PACKED|H\\.?S\\.?\\s*CODE|SHIPPING\\s+MARK|QUANTITY|QTY)\\b/.test(gcU(x.quote)))[0], head=g45?gcU(g45.quote).replace(/^\\s*(?:\\+{1,3}|\\d+[.)\\/])?\\s*/,'').split(/\\s+\\d[\\d,.]*\\s*(?:MT|M\\/T|MTS|KGS?)\\b|\\s+(?:QUANTITY|QTY|UNIT PRICE|U\\/P|PRICE|AMOUNT)\\b|[:;]/)[0].trim():'';"
 ],
 [
  "        else { const c45=((req&&req.clauses)||[]).filter(x=>x.sec==='45A'); if(c45.length) add({group:'IV', sev:'warn', label:V99ZH.UNK, lcSrc:g45?g45.key:'45A', lcText:g45?g45.quote:c45.map(x=>x.quote).join(' / '), doc:'Invoice', docText:IV.rows.map(r=>r.desc).join(' / '), want:'', rv99ZH:true}); }   /* v0.49.6.109 (R99ZH · M-250): 読めない = 黙って飛ばさない (目で確認) */\n        if(rec.price_term){ const ok=gcA(IV.term).indexOf(gcA(rec.price_term))>=0; add({group:'IV', sev:ok?'ok':'ng', label:ok?L.term:L.term_ng.replace('{a}',IV.term).replace('{b}',rec.price_term), lcSrc:'45A', lcText:(g45&&g45.quote)||rec.price_term, doc:'Invoice', docText:IV.term, want:rec.price_term}); }",
  "        if(rec.price_term){ const ok=gcA(IV.term).indexOf(gcA(rec.price_term))>=0; add({group:'IV', sev:ok?'ok':'ng', label:ok?L.term:L.term_ng.replace('{a}',IV.term).replace('{b}',rec.price_term), lcSrc:'45A', lcText:(g45&&g45.quote)||rec.price_term, doc:'Invoice', docText:IV.term, want:rec.price_term}); }"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.109', date:'2026-12-24',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.108', date:'2026-12-24',"
 ]
];
const html = h => { let s=require('./r99zi').html(String(h));   /* v0.49.6.110 (R99ZI): R99ZI 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m84 (tool v0.49.6.109) → m83 (v0.49.6.108 46a23c5 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99zi').manual(m0);   /* v0.49.6.110 (R99ZI): m85 → m84 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','46a23c5:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m84'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m84') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99zh_test');
