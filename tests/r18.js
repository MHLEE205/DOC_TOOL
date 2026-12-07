/* v0.48.4 (R18 · 결정 #17 · #18) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   ① openSettings: 「ACL の下書き（自動）」 줄 1 줄 (管理者 · 担当) 더함 ② 管理者 블록 안 옛 dtAclAuto label 지움 ③ dtAclAuto onchange = 켰을 때 aclAutoDraftRun 1 번 ④ 판 0.48.4 · 날짜 — 확인은 v484.js
   ✦ Powered by LEENAI Automation System */
const ADD_LINE="    ((S.me.admin||(S.me.code&&Object.values(S.docStaff||{}).includes(S.me.code)))?'<div><div style=\"font-weight:500;font-size:14px\">ACL の下書き（自動）</div><label class=\"dt-row dt-chk\" style=\"margin-top:6px\"><input type=\"checkbox\" id=\"dtAclAuto\"'+(aclAutoOn()?' checked':'')+'> 新しい ACL が届いたら、Outlook の下書きに自動で作る（自分の担当の Invoice だけ · 送るのは自分で確認してから）</label></div>':'')+   // v0.48.4 (R18 · #17 · #18): 管理者 · 担当 に見せる (補助 · 他の職員 = なし)\n";
const ADM_NEW="    (S.me.admin?'<div><button class=\"dt-a\" id=\"dtSignAdm\">署名の画像の確認（管理者）</button></div><div><button class=\"dt-a\" id=\"dtLrnAdm\">'+esc(DOC.V44.LEARN_TITLE)+'（管理者）</button></div><div><button class=\"dt-a\" id=\"dtNoReq\">'+esc(DOC.V40A.NOREQ_TITLE)+'（管理者）</button></div>':'')+   // v0.26 (N21)";
const ADM_OLD="    (S.me.admin?'<div><button class=\"dt-a\" id=\"dtSignAdm\">署名の画像の確認（管理者）</button></div><div><button class=\"dt-a\" id=\"dtLrnAdm\">'+esc(DOC.V44.LEARN_TITLE)+'（管理者）</button></div><div><button class=\"dt-a\" id=\"dtNoReq\">'+esc(DOC.V40A.NOREQ_TITLE)+'（管理者）</button></div><label class=\"dt-row\"><input type=\"checkbox\" id=\"dtAclAuto\"'+(aclAutoOn()?' checked':'')+'> ACL の下書きを自動で作る（担当の Invoice · 照合済み · CUT+1 まで · 送るのは人）</label>':'')+   // v0.26 (N21)";
const OC_NEW="  if($('dtNoReq')) $('dtNoReq').onclick=()=>{ closeModal(); noReqModal(); }; if($('dtAclAuto')) $('dtAclAuto').onchange=()=>{ lsSet(DOC.V40A.AUTO_KEY,$('dtAclAuto').checked?'1':'0'); if($('dtAclAuto').checked) aclAutoDraftRun().catch(()=>{}); };   // v0.40 (N84 · N80 ①) · v0.48.4 (R18): 入にしたらすぐ 1 回";
const OC_OLD="  if($('dtNoReq')) $('dtNoReq').onclick=()=>{ closeModal(); noReqModal(); }; if($('dtAclAuto')) $('dtAclAuto').onchange=()=>lsSet(DOC.V40A.AUTO_KEY,$('dtAclAuto').checked?'1':'0');   // v0.40 (N84 · N80 ①)";
/* 줄 단위 (함수 원문 · 파일 전체 같은 꼴) — 앞의 들여쓰기까지 문자 그대로 */
const fn = src => { if(typeof src!=='string') return src; return src.split(ADD_LINE).join('').split(ADM_NEW).join(ADM_OLD).split(OC_NEW).join(OC_OLD); };
const fns = o => { const r=Object.assign({}, o); Object.keys(r).forEach(k=>{ if(/:openSettings$/.test(k)) r[k]=fn(r[k]); }); return r; };
/* index.html 전체 → v0.48.3 꼴 */
const html = h => fn(String(require('./r21').html(h)))   /* v0.48.5 (R21): R21 바뀜 먼저 되돌림 */
  .replace('<title>LEENAI D-00 書類ツール v0.48.4</title>','<title>LEENAI D-00 書類ツール v0.48.3</title>').replace("version:'0.48.4', date:'2026-12-07'","version:'0.48.3', date:'2026-12-03'");
module.exports = {ADD_LINE, ADM_NEW, ADM_OLD, OC_NEW, OC_OLD, fn, fns, html};
