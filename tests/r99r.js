/* v0.49.6.99 (R99R · 形さん MSM-35 · D-100) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.98 2d6a5c7 와 바이트 같음)
   船積書類送付 RR 日付を読めない赤 (d.red99) = 「目で確認しました」 を押すまで 下書きを作らない (V99R · eye99R · eye99RHtml · eye99RBind · mail30Modal 4 곳) · 판 · 使い方 m76 → m75 (2d6a5c7 의 manual.json 그대로)
   node r99r.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99r_test.js = 옛 판 (2d6a5c7) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.99</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.98</title>"
 ],
 [
  "    r.near=lineOf(hay, (u.vals||[])[0]||u.label||u.want); r.note=''; return r; }\n  /* ══ v0.49.6.99 (R99R · 形さん MSM-35 (選択肢 1) · D-100 · M-184 · #20): 船積書類送付 — RR の船積日 ↔ B/L の On Board 日を読めない (d.red99 = RR 読めない · B/L 読めない · 受け取れない · 20 秒) とき\n     「下書きを作る」 は 「目で確認しました」 を押してから (この画面 · この Invoice のまとめだけ · 押したことは保存しない) · 違う (d.block) = 今までどおり作らない (ボタンなし) · 赤なし · RR なし · 船積書類送付でない = 今までと同じ ══ */\n  const V99R = { BTN:'目で確認しました（RR と B/L の日付を見比べました）', HINT:'日付を読めません — RR と B/L を開いて日付を見比べてから押してください', DONE:'目で確認しました — 下書きを作れます（この画面だけ）', NEED:'RR と B/L の日付を目で見比べて 「目で確認しました」 を押してください' };\n  function eye99R(d){ return !!(d&&d.kind==='ship'&&!d.block&&Array.isArray(d.red99)&&d.red99.length>0); }\n",
  "    r.near=lineOf(hay, (u.vals||[])[0]||u.label||u.want); r.note=''; return r; }\n"
 ],
 [
  "  return {/* v0.49.6.99 */ V99R, eye99R, /* v0.49.6.98 */ V99Q,",
  "  return {/* v0.49.6.98 */ V99Q,"
 ],
 [
  "/* v0.49.6.99 (R99R · MSM-35 · D-100): 読めない赤 (d.red99) の下に 「目で確認しました」 · 押すまで 「下書きを作る」 は押せない · 押した = この画面の中だけ (保存しない) · 違う (d.block) = ボタンなし (今までどおり) */\nfunction eye99RHtml(d){ return DOC.eye99R(d)?'<div class=\"dt-actions dt-rr99eye\" id=\"dtMdEye99RBox\"><span class=\"dt-note\">'+esc(DOC.V99R.HINT)+'</span><button class=\"dt-btn\" id=\"dtMdEye99R\">'+esc(DOC.V99R.BTN)+'</button></div>':''; }\nfunction eye99RBind(d, mk, st){ if(!DOC.eye99R(d)) return null; const e={ok:false}, b=$('dtMdEye99R'); if(mk) mk.disabled=true;\n  if(b) b.onclick=()=>{ e.ok=true; b.disabled=true; if(mk) mk.disabled=false; if(st) st.innerHTML='<span class=\"dt-c-done\" id=\"dtMdEyeOk\">'+esc(DOC.V99R.DONE)+'</span>'; }; return e; }\nasync function mail30Modal(d){\n",
  "async function mail30Modal(d){\n"
 ],
 [
  "dt-rr99\">'+esc(w)+'</div>').join('')+eye99RHtml(d)+d.warn",
  "dt-rr99\">'+esc(w)+'</div>').join('')+d.warn"
 ],
 [
  "'<button class=\"dt-btn\" id=\"dtMdMake\"'+(DOC.eye99R(d)?' disabled':'')+'>下書きを作る（Outlook）</button>'",
  "'<button class=\"dt-btn\" id=\"dtMdMake\">下書きを作る（Outlook）</button>'"
 ],
 [
  "  const st=$('dtMdSt'), mk=$('dtMdMake'), val=id=>{ const e=$(id); return e?e.value:''; };\n  const eye=eye99RBind(d, mk, st);   /* v0.49.6.99 (R99R · MSM-35): 読めない赤 = 「目で確認しました」 を押すまで 作らない */\n",
  "  const st=$('dtMdSt'), mk=$('dtMdMake'), val=id=>{ const e=$(id); return e?e.value:''; };\n"
 ],
 [
  "  if(mk) mk.onclick=async()=>{ if(eye&&!eye.ok){ st.innerHTML='<span class=\"dt-c-diff\">'+esc(DOC.V99R.NEED)+'</span>'; return; } const to=splitAddr(",
  "  if(mk) mk.onclick=async()=>{ const to=splitAddr("
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.99', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.98', date:'2026-12-23',"
 ]
];
const html = h => { let s=require('./r99s').html(String(h));   /* v0.49.6.100 (R99S): R99S 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m76 (tool v0.49.6.99) → m75 (v0.49.6.98 2d6a5c7 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99s').manual(m0);   /* v0.49.6.100 (R99S): m77 → m76 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','2d6a5c7:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m76'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m76') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99r_test');
