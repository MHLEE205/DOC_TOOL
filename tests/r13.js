/* v0.48.3 (R13 · 管理者 체크 줄 줄바꿈) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   ① openSettings 의 dtSvAuto · dtPtAuto label 에 dt-chk 클래스 (2 곳) ② CSS .dt-chk 한 줄 ③ 판 0.48.3 — 확인은 v483.js
   ✦ Powered by LEENAI Automation System */
const CSS_LINE=".dt-chk{flex-wrap:nowrap;align-items:flex-start}.dt-chk>input{flex:none;margin-top:3px}   /* v0.48.3 (R13 · 管理者 체크 줄) */\n";
const IDS=['dtSvAuto','dtPtAuto'];
const fn = src => { if(typeof src!=='string') return src; let s=require('./r18').fn(src);   // v0.48.4 (R18): dtAclAuto 줄 옮김도 먼저 되돌림
  IDS.forEach(id=>{ s=s.split('<label class="dt-row dt-chk"><input type="checkbox" id="'+id+'"').join('<label class="dt-row"><input type="checkbox" id="'+id+'"'); }); return s; };
/* 함수 목록 ({'doc-app:openSettings': 원문 …}) → openSettings 만 되돌림 */
const fns = o => { const r=Object.assign({}, o); Object.keys(r).forEach(k=>{ if(/:openSettings$/.test(k)) r[k]=fn(r[k]); }); return r; };
/* index.html 전체 → v0.48.2 꼴 (CSS 줄 · 클래스 · 판) */
const html = h => fn(require('./r18').html(h).replace(CSS_LINE,'')).replace('<title>LEENAI D-00 書類ツール v0.48.3</title>','<title>LEENAI D-00 書類ツール v0.48.2</title>').replace("version:'0.48.3'","version:'0.48.2'");
module.exports = {CSS_LINE, IDS, fn, fns, html};
