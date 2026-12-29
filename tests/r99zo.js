/* v0.49.6.116 (R99ZO · ミツナリ M-278 · M-279 · REQ-72 · #20 · #52 · #47) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.115 bd0ec4a9 와 바이트 같음)
   체크 칸이 있는 D/R 은 원본 수로 형을 정하지 않음 = 要目視 (aclBlKind · M-278) · NOTE 글 · B/L 글자 형 blTextKind 도 체크 칸 구절을 지운 뒤 판단 (M-279) · 판 · 使い方 m91 → m90 (bd0ec4a9 의 manual.json 그대로)
   node r99zo.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99zo_test.js = 옛 판 (bd0ec4a9) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.116</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.115</title>"
 ],
 [
  "    const bz=box99ZN(t), t1=bz.t.replace(/(?:WHERE ISSUED AS|IN THE CASE OF|IF THIS IS) A (?:SEA )?WAYBILL|OR (?:A )?SEA WAYBILL|WAYBILL OR BILL OF LADING|BILL OF LADING OR (?:SEA )?WAYBILL/g,' '), t2=t1.replace(/(?:BE|BEEN|IS|ARE|BEING|WAS)\\s+SURRENDERED|SURRENDERED\\s+(?:DULY|IN EXCHANGE|TO THE CARRIER|UP)|SURRENDER(?:ED)?\\s+OF\\s+(?:ONE|THE|AN?)\\b|UPON SURRENDER|AGAINST SURRENDER|ON SURRENDER|THE SURRENDER/g,' ');",
  "    const t1=t.replace(/(?:WHERE ISSUED AS|IN THE CASE OF|IF THIS IS) A (?:SEA )?WAYBILL|OR (?:A )?SEA WAYBILL|WAYBILL OR BILL OF LADING|BILL OF LADING OR (?:SEA )?WAYBILL/g,' '), t2=t1.replace(/(?:BE|BEEN|IS|ARE|BEING|WAS)\\s+SURRENDERED|SURRENDERED\\s+(?:DULY|IN EXCHANGE|TO THE CARRIER|UP)|SURRENDER(?:ED)?\\s+OF\\s+(?:ONE|THE|AN?)\\b|UPON SURRENDER|AGAINST SURRENDER|ON SURRENDER|THE SURRENDER/g,' ');"
 ],
 [
  "    const n=bx&&bx.n!=null?bx.n:bx&&bx.swb?0:m?(W[m[1]]!=null?W[m[1]]:+m[1].replace(/\\D/g,'')):null;\n    if(bz.n&&!surr&&!swb&&!V99ZN.MARK_RE.test(bz.t)) return {k:null, n, why:V99ZN.BL_WHY};   /* v0.49.6.116 (R99ZO · M-279 · #52): チェック欄 (欄の名前 + 空の □) の字は 形の字として読まない (box99ZN で消す · ACL aclBlKind と同じ) · 印の字 · 文の字で決まらない = 決めない (原本の数でも決めない · ✓ 0 · ✗ 0) */",
  "    const n=bx&&bx.n!=null?bx.n:bx&&bx.swb?0:m?(W[m[1]]!=null?W[m[1]]:+m[1].replace(/\\D/g,'')):null;"
 ],
 [
  "    WHY:'B/L の形 — 印は図形（文字で読めない）— ACL を開いて確認', ACT:'（チェック欄の印 = 図形）', KIND:'読取確認要:B/L の形', BL_WHY:'B/L の形 — 印は図形（文字で読めない）— B/L を開いて確認', MARK_RE:/(?:RECEIVED\\s+(?:FOR\\s+SHIPMENT\\s+)?|SHIPPED\\s+(?:ON\\s+BOARD\\s+)?|ORIGINAL\\s+|NEGOTIABLE\\s+)B\\/?L\\s*(?:[☒☑■✓✔]|X(?=\\s|$))/, NOTE:'チェック欄の印は図形（文字で読めない）— 形は 印の字 · 文の字で決めました · ACL を開いて確認'};   /* v0.49.6.116 (R99ZO · M-278): 原本の数で決める道は無くした */",
  "    WHY:'B/L の形 — 印は図形（文字で読めない）— ACL を開いて確認', ACT:'（チェック欄の印 = 図形）', KIND:'読取確認要:B/L の形', NOTE:'チェック欄の印は図形（文字で読めない）— 形は原本の数などで決めました · ACL を開いて確認'};"
 ],
 [
  "  /* 照合の B/L の形の行 (aclFormItem の後) — チェック欄の句があり 形を 印の字 · 文の字で決めた時だけ (v0.49.6.116 R99ZO: 原本の数では決めない) detail に 1 行 (表示だけ · 判定は aclFormItem のまま) */",
  "  /* 照合の B/L の形の行 (aclFormItem の後) — チェック欄の句があり 形を原本の数などで決めた時だけ detail に 1 行 (表示だけ · 判定は aclFormItem のまま) */"
 ],
 [
  "    if(/SEA\\s*-?\\s*WAY\\s*BILL|NON[- ]NEGOTIABLE\\s+WAY\\s*BILL|\\bSWB\\b/.test(t)) return 'SWB';\n    if(bx.n&&!V99ZN.MARK_RE.test(t)) return V99ZN.BOX;   /* v0.49.6.116 (R99ZO · M-278 · #20): チェック欄の句があり 印の字 (OBL の欄 ☒ など · MARK_RE) · 文の字で形が決まらない = 原本の数で決めない (Surrendered も原本を発行してから回収 = 原本の数で形は決まらない) → 要目視 */",
  "    if(/SEA\\s*-?\\s*WAY\\s*BILL|NON[- ]NEGOTIABLE\\s+WAY\\s*BILL|\\bSWB\\b/.test(t)) return 'SWB';"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.116', date:'2026-12-28',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.115', date:'2026-12-28',"
 ]
];
const html = h => { let s=require('./r99zp').html(String(h));   /* v0.49.6.117 (R99ZP): R99ZP 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m91 (tool v0.49.6.116) → m90 (v0.49.6.115 bd0ec4a9 의 manual.json 그대로) */
const manual = m => { const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','bd0ec4a9:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m91'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m91') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99zo_test');
