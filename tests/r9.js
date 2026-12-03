/* v0.48.2 (R9 · 결정 #16) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   ① aclAutoDraftRun 담당 비교 1 줄 (이름 → 코드끼리) ② doc-core V40A.AUTO_KEY 새 키 (_v482) — 확인은 v482.js
   ✦ Powered by LEENAI Automation System */
const OLD_LINE="if(!me||!me.name||String(S.docStaff[DOC.ivCode(iv)]||'').indexOf(me.name)<0) continue;   // 担当の人だけ";
const NEW_LINE="if(!S.me||!S.me.code||S.docStaff[DOC.ivCode(iv)]!==S.me.code) continue;   // 担当の人だけ (v0.48.2 #16: 担当コード同士 = 「自分の担当」 と同じ)";
const fn = src => typeof src==='string'&&src.indexOf(NEW_LINE)>=0 ? src.replace(NEW_LINE, OLD_LINE) : src;
/* 함수 목록 ({'doc-app:aclAutoDraftRun': 원문 …}) → aclAutoDraftRun 만 되돌림 */
const fns = o => { const r=require('./r13').fns(o); Object.keys(r).forEach(k=>{ if(/:aclAutoDraftRun$/.test(k)) r[k]=fn(r[k]); }); return r; };   // v0.48.3 (R13): openSettings 의 dt-chk 2 곳도 되돌림
const core = s => String(s).replace("AUTO_KEY:'doc_tool_acl_autodraft_v482'", "AUTO_KEY:'doc_tool_acl_autodraft_v40'");
module.exports = {OLD_LINE, NEW_LINE, fn, fns, core};
