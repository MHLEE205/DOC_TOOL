/* v0.49.6.54 (R96D) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   결정 #78 D-57 ③ (가) · #79 D-58 (가) · #80 D-63 (나) · #84 D-67 (나) · #52 · #20: 엔진 고정 3 (a1_bench v0.15 · bl_bench v0.13 · acl_bench v0.30 = CONTRACT_SEND b4ae718) · 電文の保管 _MT{nnn}_n = 本 L/C でない (LC_MSG_FILE 1 つ · lcOrigOf · S/I 推薦の一覧) · FD 本体だけ (FD_PART · fdBody · 現況 FD · B/L 「FD 作成済」 · 今日やること · 台湾のまとめ) · ACL 照合の船会社の名前 (aclFetchCompass meta.carrierName) · 판 0.49.6.53 → 0.49.6.54 · 使い方 m43
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.54</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.53</title>"
 ],
 [
  "      return /^[\\s_\\-]*\\(?FD(?![A-Z])/.test(rest)&&!FD_TENT.test(rest); }); }\n  /* v0.49.6.54 (R96D · 決定 #80 D-63 (나)): FD 本体だけ — {IV}_FD_DATA(_n).pdf (FD チェック 用の部品 · D-03) は FD でない · 現況の FD 欄 · B/L 欄 「FD 作成済」 · 今日やること FD · 台湾のまとめフォルダ を読むか に使う · FD タブの書類一覧 (fdFiles) は そのまま (R87C) */\n  const FD_PART = /^[\\s_\\-]*\\(?FD[\\s_\\-]*DATA(?![A-Z])/;\n  function fdBody(files, iv){ const IV=up(iv); return fdFiles(files, iv).filter(f=>!FD_PART.test(up(String(f.name).replace(/\\.pdf$/i,'')).slice(IV.length))); }",
  "      return /^[\\s_\\-]*\\(?FD(?![A-Z])/.test(rest)&&!FD_TENT.test(rest); }); }"
 ],
 [
  "      const fin=top.filter(f=>NAME.BL_FINAL.test(f.name)), fd=fdBody(F, x.iv);   /* v0.49.6.54 (R96D · #80): FD 本体だけ */",
  "      const fin=top.filter(f=>NAME.BL_FINAL.test(f.name)), fd=fdFiles(F, x.iv);"
 ],
 [
  "    if(!F) out.fd=noF(); else { const fd=fdBody(F, x.iv), bd=fd.length?null:fdBundle(F, x.iv, {booking:x.bookingNo, blNo:x.blNo});",
  "    if(!F) out.fd=noF(); else { const fd=fdFiles(F, x.iv), bd=fd.length?null:fdBundle(F, x.iv, {booking:x.bookingNo, blNo:x.blNo});"
 ],
 [
  "    const fdF=fdBody(F,x.iv).map(fT).filter(ok), fdB=fdBundle(F,x.iv,{booking:x.bookingNo, blNo:x.blNo}), fdBTs=fdB.ok?F.filter(f=>f.sub&&up(f.sub)===up(x.iv)).map(fT).filter(v=>v!=null):[], fdBT=fdBTs.length?Math.max(...fdBTs):null;",
  "    const fdF=fdFiles(F,x.iv).map(fT).filter(ok), fdB=fdBundle(F,x.iv,{booking:x.bookingNo, blNo:x.blNo}), fdBTs=fdB.ok?F.filter(f=>f.sub&&up(f.sub)===up(x.iv)).map(fT).filter(v=>v!=null):[], fdBT=fdBTs.length?Math.max(...fdBTs):null;"
 ],
 [
  "  const LC_MSG_FILE = /_MT\\d{3}_\\d+\\.pdf$/i;   /* v0.49.6.54 (R96D · 決定 #78 D-57 ③ (가) · ④): 電文の保管 (_MT799_n · これからの _MT{nnn}_n) = 本 L/C でない · a1_bench v0.15 LC_MSG_FILE と同じ 1 つ */\n  function lcOrigOf(names, ct){ const C=up(ct); return (names||[]).filter(n=>{ const m=String(n).match(/^([^_]+)_(.+)\\.pdf$/i); return m&&up(m[1].trim())===C&&!/_AMEND\\s*\\d/i.test(n)&&!LC_MSG_FILE.test(n); }); }   /* v0.49.6.29 (R84B): 訂正電文 (MT799) は 本 L/C でない */",
  "  function lcOrigOf(names, ct){ const C=up(ct); return (names||[]).filter(n=>{ const m=String(n).match(/^([^_]+)_(.+)\\.pdf$/i); return m&&up(m[1].trim())===C&&!/_AMEND\\s*\\d/i.test(n)&&!/_MT799_\\d+\\.pdf$/i.test(n); }); }   /* v0.49.6.29 (R84B): 訂正電文 (MT799) は 本 L/C でない */"
 ],
 [
  "    /* v0.15 */ V15, siLcTent, siTentAny, LC_MSG_FILE, lcOrigOf, lcArrival, lcYear, lcGuide, poFile, lcOnlyText, siLcOrder, fnameCheck, fnameFix, subjIvs, fdMailBad, fdMailFound, fdDraftCheck, statePath, stateKey, todoExtra,",
  "    /* v0.15 */ V15, siLcTent, siTentAny, lcOrigOf, lcArrival, lcYear, lcGuide, poFile, lcOnlyText, siLcOrder, fnameCheck, fnameFix, subjIvs, fdMailBad, fdMailFound, fdDraftCheck, statePath, stateKey, todoExtra,"
 ],
 [
  "    /* v0.3 */ useAclEngine, aclReady, aclPick, FD_TENT, fdFiles, FD_PART, fdBody, fdBundle, honIndex, jstDay, CT_REAL, CT_PERIODS, monthsAgo, sortCtDate,",
  "    /* v0.3 */ useAclEngine, aclReady, aclPick, FD_TENT, fdFiles, fdBundle, honIndex, jstDay, CT_REAL, CT_PERIODS, monthsAgo, sortCtDate,"
 ],
 [
  "  const fdTop=DOC.fdBody(files, iv).length;   // v0.49.6.54 (R96D · #80): FD 本体だけ · v0.3: 台湾向け — Invoice 番号のフォルダ (IV · PL · B/L まとめ) は FD がないときだけ見る",
  "  const fdTop=DOC.fdFiles(files, iv).length;   // v0.3: 台湾向け — Invoice 番号のフォルダ (IV · PL · B/L まとめ) は FD がないときだけ見る"
 ],
 [
  "const ACL_ENGINE = {commit:'b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'824cfbe9cdb172b0340a47e104178e79bf2717213851e5fd717d3dc2b861d544', ver:'0.30'};   /* v0.49.6.54 (R96D · 決定 #84 D-67 (나)): エンジン v0.30 (Master B/L No. = COMPASS が その船会社の SCAC 4 字 + ACL の値 の時だけ 表記差 · 船会社 = meta.carrierName) */   /* v0.49.6.20 (R69 · 決定 #58 D-39 ① · 規則 6): エンジン v0.29 (コメントの中の実際の Invoice 番号を形の文字に · 判定 · 読み 変更 0) */   /* v0.49.6.14 (R57 · 規則 6): エンジン v0.28 (コメントの中の実際のシール番号を形の文字に · 判定 · 読み 変更 0) */   /* v0.49.6.12 (R55 · 決定 #55 D-32): エンジン v0.27 (合計に 「NET 重量 (KG)」 = 品名の欄の NET ↔ COMPASS N/W 合計 · 「NET と GROSS」 = ACL の中で NET > GROSS = 相違 · NET の語がない ACL = 行なし) */   /* v0.49.6.11 (R54 · 決定 D-35 ①): エンジン v0.26 (コンテナ表の行の始まり = コンテナの列の番号だけ · シールの列のハイフンなしシールを行にしない · COMPASS のシール番号と同じ値は コンテナとして数えない) */   /* v0.49.6.10 (R52 · 決定 D-34 ②): エンジン v0.25 (D/R の 「*」 の続きの段落 = その ACL の行の間隔で · 13.6pt の行を空き行と見ない · NACCS は同じ) */   /* v0.49.3 (R24F · REQ-12 · REQ-13): エンジン v0.24 (HS Code(Main) ↔ S/I の HS · NAHA の ACL = D/R 様式を文字の位置で読む) */   /* v0.44 (T2): エンジン v0.23 (試験画面が lc_read/2 も読む · acl-core は v0.22 と同じ) */   // v0.27: エンジン v0.22 (N28 S/I 「**」 の続き = その欄の中 · 主要な欄 = 読取確認 · N29 D-03 の既定値 = 一致)   // v0.22: エンジン v0.19 (電話 · 郵便番号 = 表記差 · 読めず欄の 3 回目 · 結果の並び v22)   // v0.21: エンジン v0.18 (新しい試験の行のコード判定 CP_CODE · S/I 段階 siCheck)   // v0.19: エンジン v0.17 (40HCR = 45R)   // v0.18 (T-1): エンジン v0.16 (形態 HC 表記 · 複合輸送の空欄 = 参考 · RECIEVED BY CARRIER = 対象外 · 乙仲の過去の誤記 · NACCS の判定は v0.15 と同じ)   // v0.17 (G10): エンジン v0.14 (スキャン ACL の AI 判読 2 回 · NACCS の判定は v0.13 と同じ) — 토르_10 が終わったら その版へ   // v0.13: エンジン v0.13 (画面の韓国語なし · 判定は v0.12 と同じ)   // v0.12: エンジン v0.12 (CP-A01 の 末尾の , ; : · B/L Draft と共通の部品)   // v0.11: エンジン v0.11 (チェックポイント · 港の別名)   // v0.10: エンジン v0.10 (L/C 保管所 lc_read/1 · Consignee 銀行 · 船積期限 ↔ ETD) · v0.8: エンジン v0.9 (表記 · 読み · 担当者メール判断 · Shipper's Mail 空欄 参考 · L/C JSON 照合 · ACL が多く書いた = 参考 · * の続き)   // v0.6: エンジン v0.8 (コンテナ別記載の指示 ✓ → コンテナの行 ある · （仮） = siTentative) · v0.5: エンジン v0.7 (ハイフン = 表記差 · 乙仲への指示 · コンテナ別記載の指示) · v0.4: v0.6 (最終確認)",
  "const ACL_ENGINE = {commit:'d96a4edf6adad711af9c9505bf616f93774b6b05', sha256:'20f2de96ce104560de31a7876896ea62e0d452881085e3ac8a1857713fc49b3b', ver:'0.29'};   /* v0.49.6.20 (R69 · 決定 #58 D-39 ① · 規則 6): エンジン v0.29 (コメントの中の実際の Invoice 番号を形の文字に · 判定 · 読み 変更 0) */   /* v0.49.6.14 (R57 · 規則 6): エンジン v0.28 (コメントの中の実際のシール番号を形の文字に · 判定 · 読み 変更 0) */   /* v0.49.6.12 (R55 · 決定 #55 D-32): エンジン v0.27 (合計に 「NET 重量 (KG)」 = 品名の欄の NET ↔ COMPASS N/W 合計 · 「NET と GROSS」 = ACL の中で NET > GROSS = 相違 · NET の語がない ACL = 行なし) */   /* v0.49.6.11 (R54 · 決定 D-35 ①): エンジン v0.26 (コンテナ表の行の始まり = コンテナの列の番号だけ · シールの列のハイフンなしシールを行にしない · COMPASS のシール番号と同じ値は コンテナとして数えない) */   /* v0.49.6.10 (R52 · 決定 D-34 ②): エンジン v0.25 (D/R の 「*」 の続きの段落 = その ACL の行の間隔で · 13.6pt の行を空き行と見ない · NACCS は同じ) */   /* v0.49.3 (R24F · REQ-12 · REQ-13): エンジン v0.24 (HS Code(Main) ↔ S/I の HS · NAHA の ACL = D/R 様式を文字の位置で読む) */   /* v0.44 (T2): エンジン v0.23 (試験画面が lc_read/2 も読む · acl-core は v0.22 と同じ) */   // v0.27: エンジン v0.22 (N28 S/I 「**」 の続き = その欄の中 · 主要な欄 = 読取確認 · N29 D-03 の既定値 = 一致)   // v0.22: エンジン v0.19 (電話 · 郵便番号 = 表記差 · 読めず欄の 3 回目 · 結果の並び v22)   // v0.21: エンジン v0.18 (新しい試験の行のコード判定 CP_CODE · S/I 段階 siCheck)   // v0.19: エンジン v0.17 (40HCR = 45R)   // v0.18 (T-1): エンジン v0.16 (形態 HC 表記 · 複合輸送の空欄 = 参考 · RECIEVED BY CARRIER = 対象外 · 乙仲の過去の誤記 · NACCS の判定は v0.15 と同じ)   // v0.17 (G10): エンジン v0.14 (スキャン ACL の AI 判読 2 回 · NACCS の判定は v0.13 と同じ) — 토르_10 が終わったら その版へ   // v0.13: エンジン v0.13 (画面の韓国語なし · 判定は v0.12 と同じ)   // v0.12: エンジン v0.12 (CP-A01 の 末尾の , ; : · B/L Draft と共通の部品)   // v0.11: エンジン v0.11 (チェックポイント · 港の別名)   // v0.10: エンジン v0.10 (L/C 保管所 lc_read/1 · Consignee 銀行 · 船積期限 ↔ ETD) · v0.8: エンジン v0.9 (表記 · 読み · 担当者メール判断 · Shipper's Mail 空欄 参考 · L/C JSON 照合 · ACL が多く書いた = 参考 · * の続き)   // v0.6: エンジン v0.8 (コンテナ別記載の指示 ✓ → コンテナの行 ある · （仮） = siTentative) · v0.5: エンジン v0.7 (ハイフン = 表記差 · 乙仲への指示 · コンテナ別記載の指示) · v0.4: v0.6 (最終確認)"
 ],
 [
  "  const meta={carrier:FV(b,'_cr49f_carrier_id_value'), forwarder:FV(b,'_cr49f_fowarder_id_value'), contract:'', buyer:'', buyerCode:'', country:'', pay:''};\n  if(b._cr49f_carrier_id_value) meta.carrierName=await blCarrierName(b._cr49f_carrier_id_value);   /* v0.49.6.54 (R96D · 決定 #84): ACL エンジン v0.30 の Master B/L SCAC 用 (船社表の名前 · 読めない = 空 → 相違 のまま) */",
  "  const meta={carrier:FV(b,'_cr49f_carrier_id_value'), forwarder:FV(b,'_cr49f_fowarder_id_value'), contract:'', buyer:'', buyerCode:'', country:'', pay:''};"
 ],
 [
  "   バイヤー用 Draft (運賃を隠した画像 PDF) は この PC に保存だけ — 下の buildBuyerPdf は bl_bench v0.4 bl-app の写し (source: CONTRACT_SEND/bl_bench.html @b4ae718 · v0.49.6.54: buildBuyerPdf は fba7442 と同じ (bl-app の変更 = 版だけ) · v0.49.6.37: buildBuyerPdf は 7d1a259 と同じ (bl-app の変更 = 版だけ) · v0.49.6.30: buildBuyerPdf は fa726b1 と同じ (bl-app の変更 = 版だけ) · v0.44: buildBuyerPdf は 2324aea と同じ (bl-app の変更 = 保管所の読み込み lc_read/2 だけ) · v0.36: buildBuyerPdf は d733fb5 と同じ (bl-app の変更 = lcTextFor · 版だけ) · v0.2 から変わっていない) */\nconst BL_ENGINE = {commit:'b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'dae1b830a9339ecce3015bab1cfe94a3969b5475ace58985b287fb9ad7ec2d3f', ver:'0.13'};   /* v0.49.6.54 (R96D · 決定 #79 D-58 (가)): bl_bench v0.13 (Consignee 銀行の前の R1 なし · 欄の外の続き = ovfCont 1 つ · 「*」 2 つから) */   /* v0.49.6.37 (R92 · 決定 #52): bl_bench v0.12 (原本の通数 origRead = 欄の下の 「1/THREE」 「THREE/3」 = 総通数 3 · 形が合わない = v0.11 と同じ) */   /* v0.49.6.30 (R85 · 決定 #64 D-47 · 案 1): bl_bench v0.11 (欄の外に続く文 「***」 = 同じ印の続きの行が 1 つ · 足りない語が L/C の順で直後 → 一致 「はみ出しの続き」 · Notify · 揚地 44F · 積地 44E · Consignee 銀行 · 合わない = v0.10 と同じ) */   /* v0.44 (T2): bl_bench v0.10 (lcView が lc_read/2 も · 判定変化 0) */   // v0.36 (N69): bl_bench v0.9 (L/C 44B 最終仕向地 ↔ Draft の Place of Delivery · 空欄 = 相違 · 44B が無い L/C は v0.8 と同じ) · 旧 = v0.35: bl_bench v0.8   // v0.35: bl_bench v0.8 (Draft の名前 「_」 も · 判定は v0.7 と同じ) · 旧 = v0.27: bl_bench v0.7   // v0.27: bl_bench v0.7 (ACL エンジン固定だけ — 判定は v0.6 と同じ)   // v0.22: bl_bench v0.6   // v0.21: bl_bench v0.5 (Draft の全部の文字を試験の行に)   // v0.18 (T-1 · T-4): bl_bench v0.4 (Draft の 別の契約番号 · ほかは v0.3 と同じ)",
  "   バイヤー用 Draft (運賃を隠した画像 PDF) は この PC に保存だけ — 下の buildBuyerPdf は bl_bench v0.4 bl-app の写し (source: CONTRACT_SEND/bl_bench.html @fba7442 · v0.49.6.37: buildBuyerPdf は 7d1a259 と同じ (bl-app の変更 = 版だけ) · v0.49.6.30: buildBuyerPdf は fa726b1 と同じ (bl-app の変更 = 版だけ) · v0.44: buildBuyerPdf は 2324aea と同じ (bl-app の変更 = 保管所の読み込み lc_read/2 だけ) · v0.36: buildBuyerPdf は d733fb5 と同じ (bl-app の変更 = lcTextFor · 版だけ) · v0.2 から変わっていない) */\nconst BL_ENGINE = {commit:'fba7442e1dbd95c5c9030f7d7ecb84710a4df4e7', sha256:'66c0ba1068e74b93644abcfa4e6d36a0f62d5dac05ddce140c88f0e65d330f15', ver:'0.12'};   /* v0.49.6.37 (R92 · 決定 #52): bl_bench v0.12 (原本の通数 origRead = 欄の下の 「1/THREE」 「THREE/3」 = 総通数 3 · 形が合わない = v0.11 と同じ) */   /* v0.49.6.30 (R85 · 決定 #64 D-47 · 案 1): bl_bench v0.11 (欄の外に続く文 「***」 = 同じ印の続きの行が 1 つ · 足りない語が L/C の順で直後 → 一致 「はみ出しの続き」 · Notify · 揚地 44F · 積地 44E · Consignee 銀行 · 合わない = v0.10 と同じ) */   /* v0.44 (T2): bl_bench v0.10 (lcView が lc_read/2 も · 判定変化 0) */   // v0.36 (N69): bl_bench v0.9 (L/C 44B 最終仕向地 ↔ Draft の Place of Delivery · 空欄 = 相違 · 44B が無い L/C は v0.8 と同じ) · 旧 = v0.35: bl_bench v0.8   // v0.35: bl_bench v0.8 (Draft の名前 「_」 も · 判定は v0.7 と同じ) · 旧 = v0.27: bl_bench v0.7   // v0.27: bl_bench v0.7 (ACL エンジン固定だけ — 判定は v0.6 と同じ)   // v0.22: bl_bench v0.6   // v0.21: bl_bench v0.5 (Draft の全部の文字を試験の行に)   // v0.18 (T-1 · T-4): bl_bench v0.4 (Draft の 別の契約番号 · ほかは v0.3 と同じ)"
 ],
 [
  "const A1_ENGINE = {commit:'b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'eb5f41f709ce40b0db5e13091fcc48aa3879dbeab0d5891f322982896701fa14', ver:'0.15'};   // v0.49.6.54 (R96D · 決定 #78 D-57 ③ (가)): a1 v0.15 (電文の保管 _MT799_n = 本 L/C · Amend に数えない · lcOrigOf と同じ規則)   // v0.38: a1 v0.14 (Notify = 46A N76 · 受益者証明 N78 · 45A の置き場所 37-Q1 · 番号 37-Q3 · 過去の修正 L4 · 画像 L/C の書き写し 37-Q6)",
  "const A1_ENGINE = {commit:'a1d01c352cbadd384c030020558fbefcd8a4bbd5', sha256:'4b8a0c6ff52e140cb1578f074f80fcd4f10c66a19ef9953800b648217161c5de', ver:'0.14'};   // v0.38: a1 v0.14 (Notify = 46A N76 · 受益者証明 N78 · 45A の置き場所 37-Q1 · 番号 37-Q3 · 過去の修正 L4 · 画像 L/C の書き写し 37-Q6)"
 ],
 [
  "  (await A.spList(A.LC_DIR)).filter(f=>f.file).forEach(f=>{ const p=A.A1C.parseLcFileName(f.name); if(!p||DOC.LC_MSG_FILE.test(f.name)) return;   /* v0.49.6.28 (R84A): 訂正電文は 本 L/C でない */ const g=X.lcFiles[p.contract]=X.lcFiles[p.contract]||{base:[],amends:[]}; (p.amend?g.amends:g.base).push({name:f.name, amend:p.amend, size:f.size}); });",
  "  (await A.spList(A.LC_DIR)).filter(f=>f.file).forEach(f=>{ const p=A.A1C.parseLcFileName(f.name); if(!p||DOC.V4928.FILE_RE.test(f.name)) return;   /* v0.49.6.28 (R84A): 訂正電文は 本 L/C でない */ const g=X.lcFiles[p.contract]=X.lcFiles[p.contract]||{base:[],amends:[]}; (p.amend?g.amends:g.base).push({name:f.name, amend:p.amend, size:f.size}); });"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.54', date:'2026-12-17',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.53', date:'2026-12-17',"
 ]
];
const html = h => { let s=require('./r96e').html(String(h));   /* v0.49.6.55 (R96E): R96E 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m43 → m42 (2-1 · 5-1 · 6 장에 더한 줄 · keys) */
const ADDS = [
 {
  "title": "段階の印",
  "lines": [
   "- FD の印 = FD 本体（{IV}_FD.pdf など）がある時だけ ✓ です。FD チェック用の部品（{IV}_FD_DATA.pdf）だけでは ✓ になりません（FD タブの書類の一覧には 部品も出ます）。"
  ],
  "keys": [
   "FD_DATA",
   "部品",
   "本体"
  ]
 },
 {
  "title": "照合で見る所（HS Code(Main) · NAHA の様式 · NET 重量）",
  "lines": [
   "- 「Master B/L No.」= COMPASS の番号が「船会社の SCAC（4 字 · 例: ONE = ONEY）+ ACL の番号」の時だけ △ 表記差「ACL に船会社の SCAC（…）が無い書き方 — 番号は同じ」です。番号が 1 字でも違う · 別の船会社の SCAC · 船会社が分からない時は ✗ のままです。"
  ],
  "keys": [
   "Master",
   "SCAC",
   "番号同じ"
  ]
 },
 {
  "title": "B/L Draft / OBL",
  "lines": [
   "- B/L 照合の「Consignee bank」: 欄の中に無い語が、欄の最後の続きの印（「**」「***」）と 同じ印で始まる行に L/C の順で全部ある時だけ ✓「はみ出しの続き」です。欄の最後に印が無い · 語が頁の別の所にあるだけ = ✗ です。"
  ],
  "keys": [
   "Consignee",
   "はみ出しの続き",
   "印"
  ]
 }
];
const r96dM=m=>{ const j=JSON.parse(JSON.stringify(require('./r96e').manual(m)));   /* v0.49.6.55 (R96E): m44 → m43 먼저 */ if(j.version!=='m43') return j; j.version='m42'; j.tool='v0.49.6.53';
  ADDS.forEach(a=>{ const x=j.sections.find(s=>s.title===a.title); if(!x) return; x.md=x.md.split('\n').filter(l=>a.lines.indexOf(l)<0).join('\n');
    const t=x.keys.slice(-a.keys.length); if(a.keys.length&&JSON.stringify(t)===JSON.stringify(a.keys)) x.keys=x.keys.slice(0,-a.keys.length); });
  return j; };
module.exports = {PAIRS, ADDS, html, manual:r96dM};
