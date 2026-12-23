/* v0.49.6.101 (R99U · REQ-58 · ミツナリ M-216) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.100 9ce74d1 과 바이트 같음)
   ACL (NACCS) の 「Way Bill」 欄 = 1 · 原本 1 → SWB (aclBlKind 1 行) · aclWb99U · aclWbNote99U · V99U · aclCompareOne 1 か所 · 판 · 使い方 m78 → m77 (9ce74d1 의 manual.json 그대로)
   node r99u.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99u_test.js = 옛 판 (9ce74d1) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.101</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.100</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.101', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.100', date:'2026-12-23',"
 ],
 [
  "    const o=fields&&(fields.originals||fields.bl_originals), s=o==null?'':String(typeof o==='object'?(o.value!=null?o.value:o.text||''):o), n=(s.match(/\\d+/)||[])[0];\n    if(n!=null&&+n===1&&s.trim()==='1'&&aclWb99U(fields)) return 'SWB';   /* v0.49.6.101 (R99U · REQ-58 · M-216): NACCS の 「Way Bill」 欄 (チェック欄) に 1 · 原本 1 = SWB (acl_bench WB_TYPES 「1|1」) · 欄の名前 「Way Bill」 の字だけでは読まない (OBL の ACL にもある) */\n    if(n!=null) return +n>0?'OBL':'SWB';",
  "    const o=fields&&(fields.originals||fields.bl_originals), s=o==null?'':String(typeof o==='object'?(o.value!=null?o.value:o.text||''):o), n=(s.match(/\\d+/)||[])[0];\n    if(n!=null) return +n>0?'OBL':'SWB';"
 ],
 [
  "  /* ══ v0.49.6.101 (R99U · REQ-58 · ミツナリ M-216 · #52 · #20 · #47): ACL (NACCS) の 「Way Bill」 欄 = チェック欄 (印 「1」 · 空) — 欄の名前は どの ACL にも印字 (OBL も) なので 字ではなく 欄の値で読む\n     Way Bill 欄 = 1 (読めた · SURE) かつ 原本 = 1 → SWB (acl_bench の組合せ 「SWB 型 1·1」) · Way Bill 空 · 原本 3 = OBL (今までどおり) · Way Bill 1 · 原本 3 など 組合せが合わない = 今までどおり (原本の数) ══ */\n  const V99U = {WB:'ACL 原文 Way Bill 欄 = 1 · 原本 1 → SWB'};\n  function aclWb99U(fields){ const w=fields&&fields.wayBill; return !!(w&&typeof w==='object'&&w.conf==='SURE'&&String(w.text==null?'':w.text).trim()==='1'); }\n  /* 照合の B/L の形の行 (aclFormItem の後) — Way Bill 欄で SWB と読んだ時だけ detail に 1 行 (表示だけ · 判定は aclFormItem のまま) */\n  function aclWbNote99U(r, fields, act){ if(!r||!r.items||act!=='SWB'||!aclWb99U(fields)) return r; const it=r.items.find(i=>i.key==='blform'); if(it&&String(it.detail||'').indexOf(V99U.WB)<0) it.detail=(it.detail?it.detail+' · ':'')+V99U.WB; return r; }\n  function aclFormItem(r, f, act){",
  "  function aclFormItem(r, f, act){"
 ],
 [
  "  return {/* v0.49.6.101 */ V99U, aclWb99U, aclWbNote99U, /* v0.49.6.100 */ amdWhy99S,",
  "  return {/* v0.49.6.100 */ amdWhy99S,"
 ],
 [
  "r.blForm=DOC.aclBlKind(tx, (acl&&acl.fields)||{}); DOC.aclFormItem(c, DOC.blFormOf(cp.lc), r.blForm); DOC.aclWbNote99U(c, (acl&&acl.fields)||{}, r.blForm); }   /* v0.49.6.101 (R99U · REQ-58): Way Bill 欄で SWB と読んだ時 = 行に 「ACL 原文 Way Bill 欄 = 1」 */",
  "r.blForm=DOC.aclBlKind(tx, (acl&&acl.fields)||{}); DOC.aclFormItem(c, DOC.blFormOf(cp.lc), r.blForm); }"
 ]
];
const html = h => { let s=require('./r99x').html(String(h));   /* v0.49.6.102 (R99X): R99X 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m78 (tool v0.49.6.101) → m77 (v0.49.6.100 9ce74d1 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99x').manual(m0);   /* v0.49.6.102 (R99X): m79 → m78 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9ce74d1:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m78'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m78') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99u_test');
