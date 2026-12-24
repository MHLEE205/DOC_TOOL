/* v0.49.6.104 (R99ZA · ミツナリ M-230 · M-231 · REQ-60) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.103 cf95183 과 바이트 같음)
   L/C 欄 읽기 = SWIFT Viewer の形 (V99ZA.VIEW_RE · lcView99ZA · lcSections 1 줄) · L/C の HS 見出し (V99ZA.LC_HS · lcHsList) · 판 · 使い方 m81 → m80 (cf95183 의 manual.json 그대로)
   node r99za.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99za_test.js = 옛 판 (cf95183) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.104</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.103</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.104', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.103', date:'2026-12-23',"
 ],
 [
  "  const LC_SEC_RE = /^\\s*([A-Z][A-Z0-9 \\/&.,'()\\-]*?)\\s*:(\\d{2}[A-Z]?)(?=\\s|$)\\s*(.*)$/;\n  /* ══ v0.49.6.104 (R99ZA · ミツナリ M-231 · #52 · #20) — SWIFT Viewer の印刷 「Port of Discharge/Airport of      :44F:  値」 (項目名が小文字まじり · 欄の番号の後にも 「:」) も 同じ欄として読む\n     前の形 (LC_SEC_RE) が先 · 合わない行だけ VIEW_RE · その欄の中だけ: 頁の頭 「Formatted outgoing message …」 · 「page 1 of 3」 · 「Trailer -」 を飛ばす · 欄の名前の続き (LABC の決まった語だけ · 値の行より前) を飛ばす (後ろに値があれば値だけ)\n     知らない小文字の行 = 値のまま (字を落とさない) ══ */\n  const V99ZA = { VIEW_RE:/^\\s*(\"?[A-Z][A-Za-z0-9 \\/&.,'()\"\\-]*?)\\s+:(\\d{2}[A-Z]?):(?:\\s+(.*))?$/, NOISE:[/^\\s*Formatted outgoing message\\b/, /^\\s*page\\s+\\d+\\s+of\\s+\\d+\\s*$/i, /^\\s*Trailer\\s*-?\\s*$/],\n    LABC:/^\\s*(Tolerance|Departure|Destination|Delivery|Services|Transportation To\\/Place of|Accepting\\/Negotiating Bank)(?:\\s{2,}(\\S.*?))?\\s*$/,\n    LC_HS:/H\\.?\\s?S\\.?\\s*(?:CODE\\s*NO|CODE\\s*NUMBER|CODE|NO|NUMBER)?\\.?\\s*[:.\\-]?\\s*([0-9][0-9 .\\-]{5,14}[0-9])/gi };   /* L/C の HS — 見出しは HS_PRE · V99Z.HS_RE と同じ範囲 (H.S · CODE NO. · NUMBER) · 番号の形は前のまま (N103) */\n  /* line = L/C の 1 行 · cur = 今の欄 → {head:[_, 名前, 番号, 値]} (Viewer の欄の頭) · {skip:true} · {text} (名前の続きの後ろの値) · null (前と同じ扱い) */\n  function lcView99ZA(line, cur){ const h=String(line||'').match(V99ZA.VIEW_RE); if(h&&/[a-z]/.test(h[1])&&h[1].replace(/\"/g,'').trim().length>=3) return {head:[h[0], h[1], h[2], (h[3]||'').replace(/\\s+$/,'')]};\n    if(!cur||!cur.v99za) return null; if(V99ZA.NOISE.some(r=>r.test(line))) return {skip:true};\n    if(!cur.vc){ const l=String(line).match(V99ZA.LABC); if(l){ if(!l[2]) return {skip:true}; cur.vc=1; return {text:l[2].trim()}; } } if(String(line).trim()) cur.vc=(cur.vc||0)+1; return null; }\n",
  "  const LC_SEC_RE = /^\\s*([A-Z][A-Z0-9 \\/&.,'()\\-]*?)\\s*:(\\d{2}[A-Z]?)(?=\\s|$)\\s*(.*)$/;\n"
 ],
 [
  "      if(m&&m[1].length>=3){ cur={tag:m[2], label:m[1].trim(), lines:m[3].trim()?[m[3].replace(/\\s+$/,'')]:[]}; out.push(cur); return; } const w=lcView99ZA(line, cur);   /* v0.49.6.104 (R99ZA · M-231): SWIFT Viewer の形 */\n      if(w){ if(w.head){ cur={tag:w.head[2], label:w.head[1].trim(), lines:w.head[3].trim()?[w.head[3]]:[], v99za:1}; out.push(cur); } else if(w.text!=null&&cur) cur.lines.push(w.text); return; } if(cur) cur.lines.push(line.trim()); });\n    out.forEach(s=>{ while(s.lines.length&&!s.lines[s.lines.length-1]) s.lines.pop(); s.text=s.lines.join('\\n'); delete s.lines; delete s.v99za; delete s.vc; }); return out; }",
  "      if(m&&m[1].length>=3){ cur={tag:m[2], label:m[1].trim(), lines:m[3].trim()?[m[3].replace(/\\s+$/,'')]:[]}; out.push(cur); return; } if(cur) cur.lines.push(line.trim()); });\n    out.forEach(s=>{ while(s.lines.length&&!s.lines[s.lines.length-1]) s.lines.pop(); s.text=s.lines.join('\\n'); delete s.lines; }); return out; }"
 ],
 [
  "(t.match(V99ZA.LC_HS)||[])",
  "(t.match(/HS\\s*(?:CODE|NO)?\\.?\\s*[:.]?\\s*([0-9][0-9 .\\-]{5,14}[0-9])/gi)||[])"
 ],
 [
  "  return {/* v0.49.6.104 */ V99ZA, lcView99ZA, /* v0.49.6.103 */ V99Z,",
  "  return {/* v0.49.6.103 */ V99Z,"
 ]
];
const html = h => { let s=require('./r99zb').html(String(h));   /* v0.49.6.105 (R99ZB): R99ZB 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m81 (tool v0.49.6.104) → m80 (v0.49.6.103 cf95183 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99zb').manual(m0);   /* v0.49.6.107 (R99ZF): m82 → m81 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','cf95183:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m81'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m81') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99za_test');
