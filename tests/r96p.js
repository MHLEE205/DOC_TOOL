/* v0.49.6.53 (R96P) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   #52 · #20 · 계획 #105 6 단계: 47A 나누기 (「1/ 2/」 번호 · 「NO.04.PI-…」 의 04. 는 번호 아님 · led49 · fdLed51 같은 1 개 V49653.SPLIT47) · 절차 문에 서류 요구 있으면 남김 (KEEP47) · 괄호 없는 서류 나열 (SUBJ47) · OR 값 = 하나 (orVals53 · hayChk51) · 판 0.49.6.52 → 0.49.6.53 · 使い方 m42
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "    if(a47) a47.split(V49653.SPLIT47).forEach((p,i)=>{ if(!(/BILLS?\\s+OF\\s+LADING",
  "    if(a47) a47.split(/\\s(?=\\d{1,2}[.)]\\s?[A-Z(]|\\+{1,2}\\s?[A-Z(])/).forEach((p,i)=>{ if(!(/BILLS?\\s+OF\\s+LADING"
 ],
 [
  "    if(a47) a47.split(V49653.SPLIT47).forEach((p,i)=>{ const ds=docs47_51(p, docsAll); if(!ds.length){ out.none47++; return; }   /* v0.49.6.53 (R96P · #52): 「1/ 2/ 3/」 の番号も切る · 「NO.04.PI-…」 の 04. は番号でない (V49653.SPLIT47) */",
  "    if(a47) a47.split(/\\s(?=\\d{1,2}[.)]\\s?[A-Z(]|\\+{1,2}\\s?[A-Z(])/).forEach((p,i)=>{ const ds=docs47_51(p, docsAll); if(!ds.length){ out.none47++; return; }"
 ],
 [
  "text:p.replace(/^\\s*(?:\\d{1,2}[.)\\/]|\\+{1,2})\\s*/,''), item:p, keys:k}); if(orVals53(p, k)) k.orv=true; });",
  "text:p.replace(/^\\s*(?:\\d{1,2}[.)]|\\+{1,2})\\s*/,''), item:p, keys:k}); });"
 ],
 [
  "    const sm=U.match(V49653.SUBJ47); if(sm&&/,|\\bAND\\b/.test(sm[1])){ const ds=docAll51(sm[1]); if(ds.length>=2) return ds; }   /* v0.49.6.53 (R96P · #52): 括弧のない書類の並び = 並んだ書類 全部 (前は 1 つ目だけ) */\n    const d=doc51(U); return d?[d]:[]; }",
  "    const d=doc51(U); return d?[d]:[]; }"
 ],
 [
  "    k.quote.forEach(one); if(k.orv&&k.vals.length>=2){ any=true; const xs=k.vals.map(v=>inAt96(hay, v));   /* v0.49.6.53 (R96P): L/C が 「… NO.A … OR … NO B」 = どれか 1 つあれば ✓ (原文のまま読む) */\n      if(xs.indexOf('ok')<0){ if(xs.indexOf('sym')>=0) worse('tri', V.sym+'（'+k.vals.join(' / ')+'）'); else if(o&&o.ocr&&k.vals.some(v=>ocr51(hay, v))) worse('tri', V.ocr.replace('{p}', k.vals.join(' / '))); else worse('ng', V49653.OR_MISS.replace('{p}', k.vals.join('」 か 「'))); } } else k.vals.forEach(one); if(k.lcno) one(k.lcno);",
  "    k.quote.forEach(one); k.vals.forEach(one); if(k.lcno) one(k.lcno);"
 ],
 [
  "  /* v0.49.6.53 (R96P · #52 · #20): 47A の切り方 (B/L 原帳 led49 · FD 原帳 fdLed51 同じ 1 つ) · 括弧のない書類の並び · OR の値 */\n  const V49653={ SPLIT47:/(?<!\\bNO\\.?)\\s(?=\\d{1,2}[.)]\\s?[A-Z(]|\\d{1,2}\\/\\s?[A-Z(]|\\+{1,2}\\s?[A-Z(])/,\n    SUBJ47:/^\\s*(?:\\d{1,2}[.)\\/]|\\+{1,2})?\\s*(.{6,200}?)\\s+(?:MUST|SHOULD|SHALL|TO\\s+BE)\\b/,\n    OR_MISS:'「{p}」 のどれもない（L/C 原文の字 · どれか 1 つ）' };\n  /* 値が 2 つ以上 · 「OR」 で分かれた所に 1 つずつ = どれか 1 つ (k.orv) */\n  function orVals53(p, k){ if(!k||!k.vals||k.vals.length<2) return false; const ps=String(p||'').toUpperCase().replace(/\\s+/g,' ').split(/\\s+OR\\s+/); if(ps.length<2) return false;\n    const at=k.vals.map(v=>ps.findIndex(x=>an71(x).indexOf(an71(v))>=0)); return at.every(i=>i>=0)&&new Set(at).size===k.vals.length; }\n  /* 原帳 — raw (L/C 原文) → {units:[{id, tag, no, doc, docs:[], kind, text, item, keys}], none47:n} */",
  "  /* 原帳 — raw (L/C 原文) → {units:[{id, tag, no, doc, docs:[], kind, text, item, keys}], none47:n} */"
 ],
 [
  "return {/* v0.49.6.53 */ V49653, orVals53, /* v0.49.6.52 */ tolJa,",
  "return {/* v0.49.6.52 */ tolJa,"
 ],
 [
  "version:'0.49.6.53', date:'2026-12-17',",
  "version:'0.49.6.52', date:'2026-12-17',"
 ],
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.53</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.52</title>"
 ],
 [
  "  function docs47_51(p, all){ const V=V49651, U=String(p||'').toUpperCase(); if(!V.REQ47.test(U)||V.NONE47.test(U)&&!V49653.KEEP47.test(U)) return [];   /* v0.49.6.53 (R96P): 手続きの語があっても 書類に求める語があれば 残す (KEEP47) */",
  "  function docs47_51(p, all){ const V=V49651, U=String(p||'').toUpperCase(); if(!V.REQ47.test(U)||V.NONE47.test(U)) return [];"
 ],
 [
  "    KEEP47:/\\b(?:MUST|SHALL|SHOULD)\\s+(?:BE\\s+)?(?:CLEARLY\\s+)?(?:INDICAT|MENTION|SHOW|BEAR|STAT|QUOT|MADE\\s+OUT\\s+IN|ISSUED\\s+IN|SIGNED)|\\bIN\\s+ENGLISH\\b/,\n    OR_MISS:'「{p}」 のどれもない（L/C 原文の字 · どれか 1 つ）' };",
  "    OR_MISS:'「{p}」 のどれもない（L/C 原文の字 · どれか 1 つ）' };"
 ]
];
const html = h => { let s=require('./r96d').html(String(h));   /* v0.49.6.54 (R96D): R96D 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m42 → m41 (4 · 7 · 8 · 8-2 장에 더한 줄 · keys) */
const ADDS = [
 {
  "title": "S/I",
  "lines": [
   "- L/C の取引の流れ = S/I → ACL → B/L → 保険 → 当社書類 → FD。どの段階も 同じ「L/C 要件原帳」（L/C 46A · 47A の原文を 1 つずつに分けた物）で見ます。最初の S/I を L/C の字にしておけば、後の ACL · B/L も L/C どおりになります。"
  ],
  "keys": [
   "流れ",
   "最初",
   "要件原帳"
  ]
 },
 {
  "title": "保険",
  "lines": [
   "- Goods の保険の文 = FD チェックの保険証の行と 同じ L/C の要件です。保険会社の証券に その文が無い · 書き方が違うと FD で ✗ / △ になります。申込の時に Goods をそのまま写し、届いた証券を Goods と見比べてください。"
  ],
  "keys": [
   "要件原帳",
   "再発行"
  ]
 },
 {
  "title": "FD チェック",
  "lines": [
   "- 47A の番号が「1/ 2/ 3/」の L/C も 1 文ずつ要件原帳の行になります。L/C が「NO. A … OR … NO. B」と 値を「OR」で 2 つ挙げる時 = どちらか 1 つあれば ✓（どちらも無い = ✗）。「INVOICE, PACKING LIST AND B/L MUST …」= 並んだ書類 全部を見ます。手数料 · 送り方の文（DISCREPANCY FEE · THROUGH A BANK など）は 行にしません（同じ文に「MUST INDICATE」「IN ENGLISH」などがあれば 行にします）。",
   "- 47A の 船会社の指定 · 禁止（「… PROHIBITED」「… NOT ALLOWED」）と 梱包の形（「PACKING: BALED …」）は まだ TOOL の行がありません — L/C 原文を目で確認してください。"
  ],
  "keys": [
   "47A",
   "番号",
   "OR",
   "どちらか",
   "並んだ書類",
   "船会社",
   "禁止",
   "PROHIBITED"
  ]
 },
 {
  "title": "D-03 をここで開く · 生成直後チェック",
  "lines": [
   "- 受益者証明は L/C 原文の文を一番上に入れます（D-03）。L/C 原文を読めない時は 赤の 1 行が出ます（今の文言のまま · L/C 原文を確認）。"
  ],
  "keys": [
   "受益者証明",
   "原文",
   "一番上"
  ]
 }
];
const r96pM=m=>{ const j=JSON.parse(JSON.stringify(require('./r96d').manual(m)));   /* v0.49.6.54 (R96D): m43 → m42 먼저 */ if(j.version!=='m42') return j; j.version='m41'; j.tool='v0.49.6.52';
  ADDS.forEach(a=>{ const x=j.sections.find(s=>s.title===a.title); if(!x) return; x.md=x.md.split('\n').filter(l=>a.lines.indexOf(l)<0).join('\n');
    const t=x.keys.slice(-a.keys.length); if(a.keys.length&&JSON.stringify(t)===JSON.stringify(a.keys)) x.keys=x.keys.slice(0,-a.keys.length); });
  return j; };
module.exports = {PAIRS, ADDS, html, manual:r96pM};
