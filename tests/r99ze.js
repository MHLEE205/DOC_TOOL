/* v0.49.6.106 (R99ZE · ミツナリ M-241 · #52) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (되돌리면 v0.49.6.105 7245d8d 과 바이트 같음)
   판만 (title · CFG) · 함수 바뀜 0 · 使い方 바뀜 0 (m81 그대로 · 화면 문구 바뀜 0) · 시험: 판 「이상」 = 숫자 비교 (tests/ver.js)
   node r99ze.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99ze_test.js = 옛 판 (7245d8d) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.106</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.105</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.106', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.105', date:'2026-12-23',"
 ]
];
const html = h => { let s=require('./r99zf').html(String(h));   /* v0.49.6.107 (R99ZF): R99ZF 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
const manual = m => require('./r99zf').manual(m);   /* 使い方 바뀜 0 (m81 그대로) · v0.49.6.107 (R99ZF): m82 → m81 먼저 */
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99ze_test');
