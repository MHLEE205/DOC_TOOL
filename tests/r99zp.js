/* v0.49.6.117 (R99ZP · ミツナリ M-281 · #52) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (되돌리면 v0.49.6.116 7668c64f 와 바이트 같음)
   시험만 고친 라운드 (v30 E3 의 ETD 칸 기대 = 화면과 같은 DOC.ptDateS) · index.html 바뀜 = <title> · CFG.version 판 올림뿐 (CLAUDE.md §0-1 ①) · 使い方 그대로 (m91)
   node r99zp.js = 이번 라운드 시험 (require 할 때는 되돌림만)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.117</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.116</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.117', date:'2026-12-29',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.116', date:'2026-12-28',"
 ]
];
const html = h => { let s=String(h); PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 = 바뀜 없음 (m91 그대로) */
const manual = m => m;
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99zp_test');
