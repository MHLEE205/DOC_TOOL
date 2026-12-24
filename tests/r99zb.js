/* v0.49.6.105 (R99ZB · ミツナリ M-235 · #52) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.104 8d3e6f6 과 바이트 같음)
   A1_ENGINE = a1_bench v0.19 (CONTRACT_SEND 0e3826b · L/C の HS 見出し = HS_PRE と同じ) · 판 · 함수 바뀜 0 · 使い方 바뀜 0 (m81 그대로 · 화면 문구 바뀜 0)
   node r99zb.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99zb_test.js = 옛 판 (8d3e6f6) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.105</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.104</title>"
 ],
 [
  "const A1_ENGINE = {commit:'0e3826b02219b1faf50e6f0c16fabee3c5ae61a8', sha256:'b28a5ebe3ca81f0286e8200d8b28a845a4ab6b056829a1b62b302e1528b80f2a', ver:'0.19'};   // v0.49.6.105 (R99ZB · ミツナリ M-235 · #52): a1 v0.19 (L/C の HS の見出し = HS_PRE · lcHsList と同じ範囲 (H.S CODE NO. · HS CODE NUMBER · H.S. CODE:) · 前の規則で読めた L/C = v0.18 と同じ答え)   // v0.49.6.83",
  "const A1_ENGINE = {commit:'38f0209bcc9e212d3f3a3bdc0a957e7b33898ca6', sha256:'909923a0261c96a97aa6de2760521cd2eb15d5392143395980e545ca0186d875', ver:'0.18'};   // v0.49.6.83"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.105', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.104', date:'2026-12-23',"
 ]
];
const html = h => { let s=require('./r99ze').html(String(h));   /* v0.49.6.106 (R99ZE): R99ZE 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
const manual = m => require('./r99ze').manual(m);   /* 使い方 바뀜 0 (m81 그대로) · v0.49.6.107 (R99ZF): m82 → m81 먼저 */
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99zb_test');
