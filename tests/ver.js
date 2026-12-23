/* v0.49.6.106 (R99ZE · ミツナリ M-241 · #52) — 판 「이상」 비교 (숫자) · 정규식으로 자리 수를 고정하지 않는다 (4.2[3-9] 가 4.30 을 못 받던 것 · 0.49.6.(…|105) 를 판마다 늘리던 것)
   ge('4.30','4.23') = true · ge('4.100','4.23') = true · ge('4.22','4.23') = false · 숫자 아닌 글 · null = false
   ✦ Powered by LEENAI Automation System */
const num = v => String(v).split('.').map(Number);
const cmp = (a, b) => { const A = num(a), B = num(b); for (let i = 0; i < Math.max(A.length, B.length); i++) { const x = A[i] || 0, y = B[i] || 0; if (x !== y) return x < y ? -1 : 1; } return 0; };
const ge = (v, min) => v != null && /^\d+(?:\.\d+)*$/.test(String(v)) && cmp(v, min) >= 0;
const runAll = t => (String(t).match(/\['check\.js',[^\n]*?\[html,'([\d.]+)'\]\]/) || [])[1] || null;   /* run_all.js 의 check.js 판 */
const title = h => (String(h).match(/<title>LEENAI D-00 書類ツール v([\d.]+)<\/title>/) || [])[1] || null;
const cfg = h => (String(h).match(/version:'([\d.]+)'/) || [])[1] || null;   /* 첫 version:'' (CFG) */
module.exports = { cmp, ge, runAll, title, cfg };
