# CLAUDE.md — DOC_TOOL (D-00 書類ツール)

> 어느 PC 의 토르 (회사 Windows · 집 Mac) 든 이 레포를 열면 이 파일을 먼저 읽는다.
> **이 파일 · 레포에는 키 · 토큰 · 비밀번호 · 실제 거래 값 (계약 · Invoice · LC · 바이어 실명 …) 을 넣지 않는다.** 공개 레포다.

✦ Powered by LEENAI Automation System

---

## 1. 이 TOOL

| 항목 | 내용 |
|---|---|
| 이름 | D-00 書類ツール (서류 담당 통합 TOOL · 시험 운용판) |
| 주소 | https://mhlee205.github.io/DOC_TOOL/ (GitHub Pages · `main` 직접) |
| 쓰는 사람 | 형님 (관리자 · `portal_admin`) · 서류 담당자 (마스터 「書類担当」) |
| 설계 · 지시서 | 리나이 (LEENAI CHAT) → Drive `LEENAI(CLAUDE)/1. THOR/` 의 지시서 → 끝나면 `D-00 D영역통합/` 에 보고서 |
| 공통 파일 | LEENAI_COMMON v1 (`leenai-common.js` · `.css`) — 로그인 · 마스터 · 헤더 · **테마 4모드** (v0.3: 한 번도 고르지 않은 브라우저는 LEENAI 모드로 시작 — 키 `leenai_theme` 는 쓰지 않음) |

## 2. 레포 구조

```
index.html        ← TOOL 전부 (script 3개: 공통 로더 · doc-core (순수 로직 · node 시험 대상) · doc-app (통신 · 화면))
tests/            ← node 시험 (네트워크 없음 · 가짜 데이터만)
CLAUDE.md         ← 이 파일
README.md
```

## 3. 시험

```bash
cd tests && npm install && node run_all.js     # 마지막 줄 ✅ ALL PASS 면 통과
```

- **Windows 는 `git clone -c core.autocrlf=false`** (줄 끝이 바뀌면 sha256 시험이 깨짐 — v0.16 토르_8). **CONTRACT_SEND 는 고정 커밋으로 시험** — 클론을 아래 §5 의 ACL 엔진 커밋 (`git checkout 4b2d99c`) 에 맞춘 뒤 `node run_all.js` (v0.20).

- 필요: node 18 이상. `acl.js` · `si.js` 는 엔진 원문을 `../../CONTRACT_SEND` 클론에서 `git show` 로 읽고, 없으면 raw 주소에서 받는다 (`ACL_REPO=경로` 로 바꿀 수 있음).
- `theme.js` 는 `../../LEENAI_COMMON` 클론이 있으면 `theme_fx.css` 가 지금 공통 파일과 같은지도 본다 (없으면 생략).

## 4. 지켜야 할 규칙

1. **버전** — `index.html` 의 `const CFG = { … version:'x.y' … }` **1곳** + `<title>` 을 같이 올린다. `tests/run_all.js` 의 check 버전도. (v0.3 = 2026-11-20 · v0.4 = 2026-11-21 · v0.5 ~ v0.9 = 2026-11-22 · v0.10 ~ v0.15 = 2026-11-23 · v0.16 · v0.16.1 · v0.17 · v0.18 · v0.19 · v0.20 = 2026-11-24 · v0.21 ~ v0.25 = 2026-11-25 · v0.26 · v0.27 · v0.28 · v0.29 · v0.30 · v0.31 · v0.32 = 2026-11-26 · v0.33 ~ v0.36.1 = 2026-11-27 · v0.37 · v0.38 · v0.39 = 2026-11-28 · v0.40 · v0.41 · v0.42 · v0.43 = 2026-11-29 ~ 30 · v0.44 · v0.45 · v0.46 = 2026-11-30 · v0.47 ~ v0.47.4 · v0.48 · v0.48.1 = 2026-12-01 · v0.48.2 · v0.48.3 = 2026-12-03 · v0.48.4 · v0.48.5 = 2026-12-07 · v0.48.6 · v0.48.7 · v0.48.8 = 2026-12-08)
2. **푸터** 「✦ Powered by LEENAI Automation System」 유지.
3. 고칠 때마다 **전체 문법 · 앞뒤 흐름을 다시 검토** (`node tests/check.js` + 해당 화면 흐름 시험).
4. **기존 TOOL 은 건드리지 않는다** — D-01 · D-02 · D-03 · D-04 · C-01 · `CONTRACT_SEND` (acl_bench · a1_bench · compass_write_test) 는 새 창으로 여는 것만.
5. **쓰기 문지기**
   - SharePoint 쓰기 = `spPut` 하나 → `DOC.guardOut` (`古紙/-. AI 活用/D-00/doc_tool/` 아래만 · `conflictBehavior=fail` · 덮어쓰지 않음).
   - **v0.15 상태 기억** = `doc_tool/state/{fd|fname|si_lc}/{키}_{UTC}[_rand].json` (`DOC.statePath` · 문지기 `V15.STATE_RE` · 새 파일만) — 今日やること 코드의 SharePoint 쓰기는 `stateWrite` 한 곳.
   - COMPASS 쓰기 = `dvWrite` 하나 → `DOC.guardDv` (S/I · S/I 명세 · 이 계약 · 정해진 칸 · PATCH(`If-Match:*`)/POST 만 · DELETE 없음). S/I 탭 「COMPASS に書き込む」 만 쓴다.
   - **v0.9 ACL 保存** = 같은 `spPut` 에 `save={iv, folder, test}` → `DOC.guardSave` — 시험 = `doc_tool/save_test/{IV}/` · 본번 = 그 Invoice 폴더 (書類作成中 · _OLD_DOC) · 이름은 `{IV}_ACL.pdf` / `{IV}_ACL REV.pdf` / `REV2` … 만 (v0.12: B/L Draft 는 `save.kind='BL'` → `{IV}_FRT MEMO.pdf` / `… REV.pdf` / `REV2` 만). 새 파일만 (`conflictBehavior=fail` · 409 → 다음 이름을 다시 확인).
   - MASTER (`master_*.json`) 는 쓰지 않는다 — **예외 1 곳 (v0.26 N21)**: 관리자 (`portal_admin`) 의 「署名の画像の確認」 → `LEENAI.master.upsert('staff', {code}, …)` 로 **그 줄의 `sign_ok` 만** (다른 칸은 읽은 그대로). confirm / alert 쓰지 않는다.
   - **v0.26 (N17) PORTAL 「通関依頼済」** = 같은 `spPut` + `{portal:true, ifMatch}` → `guardPortal` (PORTAL 파일 · 試験の写し 둘만) · `DOC.ptMergeTs` = `records[IV]` 의 `tsukan_irai` · `tsukan_irai_at` · `tsukan_irai_off_at` (+ 상태 未 ↔ ED未) 만.
6. **실제 값은 레포에 넣지 않는다** — 시험은 가짜 번호 (`TEST…` · `2699` · `example.test`). 실제 자료 확인 스크립트는 레포 밖 (PC 의 작업 폴더) 에서 돌리고, 결과는 숫자만 보고서에.
7. **보안 grep** — push 전에 `ghp_ · github_pat_ · sk-ant · client_secret · AKIA` 0 (check.js 가 index.html 을 본다 · 새 파일도 직접 grep).
8. 상태 규칙은 `doc-core` 의 표 (`NAME` · `NA` · `REQ_SI` · `FD_TENT` · `CT_REAL` · `CT_PERIODS` · `TT_PO`) 에 모은다 — 직접 판단은 보고서 「⚠️ 자체 판단」 에 적는다.
   - **ACL 이름 규칙은 이 레포에 두지 않는다** (v0.3) — acl_bench 엔진의 `aclScan` · `aclPick` 을 `DOC.useAclEngine(E)` 로 받아 쓴다 (규칙 1곳). 고칠 때는 CONTRACT_SEND 에서 고치고 아래 커밋 · sha256 을 바꾼다.
   - **ACL 済 = 本登録 메일** (v0.3 형님 D3) — 로그인한 사람의 메일함 (`me/messages` · `$search "本登録"` · **읽기만**) 에서 회사 도메인 사람이 보낸 「本登録お願いします」 (엔진 `mailKind`) + 메일 CSV (`mail_docstaff` · 本登録依頼). 메일 주소 · 이름은 코드에 넣지 않는다 (도메인 = 로그인한 사람에게서).
9. 색은 CSS 변수만 (`theme.js` 가 하드코딩 색 0 · 4모드 대비를 계산). 상태 5색은 `<style>` 맨 위 표 2개.

## 5. 엔진 출처 (복사하지 않고 커밋 고정 + sha256 으로 불러 씀)

| 엔진 | 파일 | 커밋 | sha256 |
|---|---|---|---|
| ACL 대조 (acl_bench **v0.23** · v0.44 — 시험 화면이 lc_read/2 도 읽음 · acl-core 는 v0.22 와 같음 · 그 전 v0.22 · v0.27 — N28 · N29) | `CONTRACT_SEND/acl_bench.html` `<script id="acl-core">` | `fa726b1801d6d030e11718b49c40e9ea367c01cd` | `d8269516f720814d70aef8484e4cc38aa86826b2201275d77fb0d9662e71e489` |
| B/L Draft 대조 (bl_bench **v0.10** · v0.44 — `lcView` · 시험 화면이 lc_read/2 도 lc_read/1 과 같은 판정 · 그 밖 v0.9 와 같음) | `CONTRACT_SEND/bl_bench.html` `<script id="bl-core">` (+ ACL 엔진을 `BL.useEngine`) | `fa726b1801d6d030e11718b49c40e9ea367c01cd` | `431c2a7233d892145e4edb9b53f1d787c4633637efbcd17b700dc9ccc184f2d9` |
| FD 확인 (fd_bench v0.3 · v0.24 = 같은 커밋 · 내용 변화 없음) | `CONTRACT_SEND/fd_bench.html` `<script id="fd-core">` | `cedc44849b025aef88f78de71552ae7c65cf391f` | `463bc7bbb44e9a8cbba4041ad1c79a7e11dfd966fb810950cedaa3357b7de846` |
| L/C 書類別の要件 (lc_req_lib **v1.2** · v0.44 — v1.1 + `blFormImage` (B/L の形 不明 → 画像 2 回)) | `CONTRACT_SEND/tools/lc_req_lib.mjs` (import 0 · `export` 만 떼고 실행) | `fa726b1801d6d030e11718b49c40e9ea367c01cd` (index.html `LC_REQ`) | `6af8b75d21d6621c2b86d7bdf48e52849a31ac5b44a3dc535c7460ffd76cfbf0` |
| S/I 추천 (a1_bench v0.14 · v0.38 — R6 Notify = 46A (N76) · R2 受益者証明 CONTRACT NUMBER (N78) · 45A 줄 자리 = 같은 바이어 S/I (37-Q1) · 번호 = 같은 바이어만 (37-Q3) · 過去の修正 (L4) · 画像 L/C 書き写し `transcribeImageLc` (37-Q6)) | `CONTRACT_SEND/a1_bench.html` (a1-core · a1-d01 · a1-master · a1-app) | `a1d01c3` (전체 해시 = index.html `A1_ENGINE`) | `4b8a0c6ff52e140cb1578f074f80fcd4f10c66a19ef9953800b648217161c5de` |

- 엔진을 못 읽으면 (raw 막힘 · sha256 다름) 직원 화면은 「今は使えません。社長に連絡してください」 만, 이유와 시험 페이지 버튼은 관리자에게만.
- v0.3: ACL 파일 고르기 (`aclPick` — DR · ACL-번호 · 本登録 · 仮 …) · 本登録 메일 판단 (`mailKind`) · 결과 화면 (`viewHtml` — acl_bench 결과 화면과 같은 것) 도 엔진에서. 엔진은 **현황판을 열 때** 읽는다 (못 읽으면 ACL 칸 = ?).
- 엔진을 바꾸면 `tests/engine.js` 가 새 커밋 원문을 읽는다 (CONTRACT_SEND 클론 or raw) — `acl.js` 의 「CONTRACT_SEND/acl_bench.html 그대로」 시험은 클론이 고정 커밋일 때 통과.
- v0.4: 엔진 v0.6 의 **最終確認** (`res.final` — S/I 내용 항목이 ACL 어딘가에 다 있는가 + 컨테이너 세트) 를 ACL 탭 맨 위에 · 현황판 ACL 상태는 doc-core 표 `ACL_RULE` · `aclJudge` (相違 = 本登録 메일 없음 + 足りない · 세트 違う · Description 외 칸별 相違 / final 없는 옛 결과는 v0.3 규칙).
- T/T 계약 S/I 추천은 AI 없이 이 TOOL 안에서 (`DOC.ttRecommend`).
- v0.6: 엔진 v0.8 — コンテナ別記載の指示 ✓ 면 S/I 컨테이너 줄 = 있음 (`final.byCntr`) · S/I `（仮）` = 미확정 (`res.siTentative` · 판정 그대로 · 「参考」 한 줄 — 書類ツール 은 `viewHtml(…,{noTent:true})` 로 받고 자기 줄을 냄 · 같은 모양 `DOC.SI_TENT` = 엔진 `TENT_RE`).
- **COMPASS 조회 칸 (lookup) 의 표시값 (FormattedValue) 을 이름으로 쓰지 않는다** (v0.6) — 판매계약의 国 · POD · Buyer, 명세의 品目, 부킹의 선사 · 乙仲 은 상대 표의 이름 칸이 `cr49f_id` (번호) 라 표시값이 `7` · `31` 같은 번호. 이름은 상대 표에서 읽는다 (国 = `cr49f_buyers.crcf9_country` · POD = `cr49f_regions.cr49f_pod` · ITEM = `cr49f_items.cr49f_item` — PORTAL 「販売契約」 과 같음). 선택지 칸 (`cr49f_pay_cls` 등) 의 표시값은 괜찮다.

- **v0.7 今日やること (첫 화면)** — 규칙 · 표 · 낱말은 doc-core `DOC.TODO_RULES` **한 곳** (영업시간 · 공휴일 · 고정 마감 · FD +2/+1 · 후불 7곳 · 75% 상수 (선사만) · 메일 용도 / 종류 낱말 · 묶음 · 버튼). 계산 = `todoSignals` (신호 시각) → `todoRow` (Invoice 마다 지금 단계 하나 · 규칙표 v0.4) → `todoGroup` · `todoSort`. 乙仲 · 바이어별 75% 값은 SharePoint `D-00/todo_replay/thresholds_75.json` 을 읽음 (이름을 코드에 넣지 않음).
  - 메일은 **로그인한 사람의 메일함 GET 만** (35일 · 10조각 병렬 · 보내기 · 초안 · 읽음 0). 공유 메일함 (사진 · Draft 받는 곳) 은 주소 · 권한이 없어 읽지 않고 폴더 Draft 파일로 대신.
  - `crcf9_bl_etd` (B/L date) 는 **미리 들어 있는 일이 많다** (실측 200 건 중 193 · 앞날 71) — 「B/L 받음」 = 선사 B/L 메일 · 또는 B/L date 18:00 지남 + 앞 단계 신호 (선불 = 송금 · 후불/FOB = B/L 의뢰 · Draft). 지불일도 앞날이면 안 씀 (지금보다 뒤 신호 0).
  - `?asof=YYYY-MM-DDTHH:MM` (관리자만) = 그 시각 전 신호만으로 계산 (시험 · 비교용).

- **v0.8** — 엔진 v0.9 (표기 P1 · 읽기 P2 · 담당자 메일 판단 · Shipper's Mail 빈칸 = 参考 · 本船変更 = 相違 + 「本船変更依頼」 · L/C JSON 대조 · ACL 이 S/I 보다 더 적은 것 = 参考 · Description `*` 넘침 단락 이어 붙이기).
  - **ACL 메일 下書き** = doc-core `DOC.ACL_MAIL` (문구 표 한 곳) · `DOC.aclMailDraft(res, ctx)` → 本登録 A / 訂正 A (칸마다 前 → 後) / 訂正 B (표시 칸 · 本船変更) · 제목 태그 자동. **보내기 0** — 화면 · 복사 · Outlook 에서 원래 ACL 메일 (webLink) 열기까지. S/I ↔ L/C 차이는 메일에 넣지 않음.
  - 담당 칩 = master `staff` 이름 전체 · 보조 = staff 의 `doc_role` = `書類補助` (기간 칸 없음) → 「{이름}・補助」 (= 서류 일 전체). 표시가 없으면 「補助（書類全体）」.
  - 今日やること: B/L 받은 건의 FD = 「本日」 묶음 (期限切れ 다음) · 다음 영업일이면 「昨日 B/L 受領」.
  - **고칠 때 주의**: 이미 있는 코드 줄 끝에 `//` 주석을 붙이지 말 것 (같은 줄 뒤의 코드가 주석이 되어 사라진 일이 3번) — 주석은 따로 줄로.

- **v0.9 保存の入口** — 규칙 · 종류 표 · 이름은 doc-core `DOC.SAVE_RULES` **한 곳** (`saveKind` · `saveCands` · `saveJudge` · `saveBump` · `guardSave` · `textKeyOf`). 입구 2 개 → 처리 1 개:
  - 입구 A 메일 = 로그인한 사람의 메일함 **GET 만** (최근 5 영업일 · 첫 읽기 후 1 번 + 「メールを確認」) · 회사 도메인 (담당자) 이 보낸 메일은 뺌 · 輸出許可 첨부는 안 냄 · `save_log` 에 있는 메일 id + 첨부는 다시 안 냄.
  - 입구 B 놓기 = 화면 어디든 PDF · ACL 탭에서 놓으면 그 Invoice 먼저 (Booking 다르면 경고).
  - 판단: 같은 해시 = 重複 · 같은 글자 = 同じ内容 · 아니면 다음 판 (옛 이름 파일도 1 판으로 셈). 기본 = 확인 (「保存する」) · 관리자 스위치 「確実なら確認なしで保存」 (기본 끔) · 「試験モード」 (관리자 · 저장 = `save_test/`).
  - 저장 기록 = `doc_tool/save_log/{yyyymmdd}/{stamp}_{IV}_{rand}.json` (1 건 = 새 파일 1 개 · 追記 없음).
  - 메일 확인을 두 번 눌러도 한 번만 (`SAVE.mailSt==='load'` 이면 무시) — 동시에 두 번 돌면 같은 첨부가 2 줄이 된다.

- **v0.11 체크포인트** — 마스터 `master_checkpoint` (基本 = 엔진 항목 `engine_key` · 追加 = 줄의 `left` · `op` · `right` 를 엔진 `CP_OPS` 로 실행) · `master_port_alias` 를 `cpLoad` 가 읽어 `compareOne(…, {checkpoints})` 에 넘긴다 (못 읽으면 넘기지 않음 = 엔진 v0.10 과 같은 결과).
  - 承認の安全装置 = 承認者 + **그 줄의 마지막 변경자** (SharePoint 판 기록 `cpVersions` — 공통 마스터 `history` 에는 「어느 줄」 이 안 남음) 가 `portal_admin`. 가장 새 판은 `versions/{id}/content` 가 400 → 현재 파일 `items/{id}/content` 로 읽는다.
  - 一覧 (`cpListModal` · 직원 = 基本 + 有効 追加 · 관리자 = 전부) · ACL 결과 `data-cp` → `cpDetailModal` · 見落とし報告 = `D-00/checkpoint_reports/{yyyymmdd-hhmmss}_{코드}.json` · 確認済み = `.ack.json` (새 파일만 · `DOC.guardOut`) · 관리자 배지 `#dtCpRep` · 今日やること 띠 (`DOC.cpNewFor` · 7 일 · 「確認した」 = localStorage `doc_tool_cp_seen`). 메일 · Teams 자동 발송 없음.
- **v0.12 B/L Draft 탭** — 기존 「B/L Draft」 탭 = 照合 (bl-core `judgeInvoice` · 기준 = COMPASS + L/C 보관소 · ACL 은 참고 · 운임 금액 비교 없음 · 체크포인트 stage `BL_DRAFT` = `cpLoad` 마스터). v0.13: 결과 = `doc_tool/bl/{IV}_{UTC}.json` (「照合する」 · 保存の入口 본번 뒤 · 새 파일만 · 試験モード 는 안 씀 · 今日やること 신호에는 아직 안 씀) · 「前回の照合」 = 가장 새 1 건 (읽기만).
  - 메일 下書き 3 = doc-core `DOC.BL_MAIL` (문구 표 한 곳) · `DOC.blMailDraft(res, type, ctx)` — `fix` 선사 정정 (`[訂正依頼BL#{B/L No}]`) · `ok` 「Draft OK」 (원 Draft 메일 Re:) · `buyer` (`[B/L Draft for {IV}]` · 베트남 = Deposit 한 줄). 받는 사람 = 메일함에서 (선사 = Draft 메일 보낸 사람 · 바이어 = 전에 바이어에게 보낸 메일의 받는 사람) · 없으면 빈칸. **보내기 0**.
  - バイヤー用 Draft = bl_bench bl-app `buildBuyerPdf` 의 사본 (출처 커밋 주석) — 확인 문구 → 운임 가린 이미지 PDF → **이 PC 에 내려받기만**. 当社書類 쪽 뺌 · B/L 쪽 없음 = 「別に取得」.
  - pdf.js `cmaps` = jsdelivr 3.11.174 (`CMAPS` · cdnjs 는 403).
- **v0.13 일본어화** — 직원 화면 · 메일 下書き · 저장 JSON 에 **한글 0** (`tests/hangul.js` 가 index.html 의 문자열 · HTML 을 봄 · 주석 · 정규식 제외). bl-core v0.3 의 판정 = 영문 코드 (class `SAME` · `DIFF` … / L/C `SAME` · `DIFF_ABBR` · `NA_…` …) · 칸 이름 = 코드 (`Consignee bank` · `Vessel/Voyage` · `Container …`) — 화면 글자는 엔진의 표 (`CLASS_JA` · `LC_RES` · `FIELD_JA` · `LC_JA`) · 메일 칸 이름은 `DOC.BL_MAIL` 의 표 (코드가 열쇠).
  - `#dtModal` 은 `#app` 밖 — 공통 파일 init 이 붙이는 `display:none` 을 startPage 에서 뗀다 (v0.12 · 지우면 창이 안 보임).
- **v0.14 사용성 (할 일 화면 · 판단 · 保存の入口 · 속도)** — 지시서 `MAC-THOR_1_지시서_D00_사용성개선_v1_0`.
  - 판단 (doc-core `todoSignals` · `todoRow` — 나머지는 v0.13 그대로): 1-1 COMPASS 지불일이 들어 있으면 (앞날 포함) 송금 처리 끝 = `S.payPlan` → 「B/L 発行依頼」 (「送金 予定 m/d」 · asof 시험은 전과 같음) · 1-2 베트남 Draft + Deposit 회답 대기 = 待ち · バイヤー · 1-3 대기는 늘 「待ち」 (기준 넘으면 `nudge.over` → 催促メール) · 1-4 乙仲 ACL 訂正依頼 (`TODO_RULES.ACLFIX_HEAD` — 담당이 보낸 메일 제목 머리말) 뒤 새 ACL 없음 = 待ち · 乙仲 「訂正 ACL 待ち」 (`S.aclFix` · `S.aclLast`).
  - 화면: `TODO_RULES.TGROUPS` (key · 구역 do/wait · 이름 · 한 줄 안내 · 매뉴얼 장) **한 곳** · `ZONES` · `MANUAL` (직원 매뉴얼 링크만 — 원본은 리나이) · `todoGroup` = 색 (late 빨강 · today 주황 · later 회색 · none / 待ち = chase · wait) · `todoDone` = 今日終わったもの. 줄 = `.tl-row` (기한 · Invoice · 船社 · 国 · 次にやること · 理由 · 버튼) · 진행 칩은 상세 (단계 탭) 에서만.
  - 保存の入口: `SAVE_RULES.OPEN_RE` (펼치는 판단) · `REMEMBER` (取消 · 重複 · 同じ内容 → save_log 에 기록 → 다음엔 그 첨부를 건너뜀) · 이름 + 크기가 폴더 파일과 같으면 안 내려받음 (=重複) · **保存済み 파일을 못 읽으면 「再確認」** (v0.13 까지는 새 판으로 잘못 봄 · 429 때 실제로 생김) · 할 일 0 = 한 줄.
  - 속도: COMPASS 뒤 바로 할 일 화면 (`PERF.mark('first')`) → 폴더 = `graphBatch` (Graph `$batch` · 안은 GET 고정 · 20 개씩 · 4 묶음 동시 · 실패 → 1 건씩) · 폴더 내용 기억 = localStorage `doc_tool_folders_v14` (폴더의 변경 시각 · 크기 · 개수가 같고 24 시간 안이면 안 읽음) · 메일은 첫 화면 직후 (今日やること 35 일 동시 3 · 保存の入口 첨부 2 — 메일함 동시 4 넘으면 429) · `PERF` (longtask) = 할 일 화면 맨 아래 한 줄.
  - `check.js`: `$batch` 줄 1 개 · 안 GET 고정이면 쓰기로 세지 않음. 가짜 세계 (`fake.js`) 도 `$batch` 를 GET 으로 풀어 처리.
- **v0.15 수정 묶음 (지시서 `MAC-THOR_5_지시서_D00_書類ツール_v0.15`)** — 규칙 · 낱말 · 표는 doc-core `DOC.V15` **한 곳**.
  - A1 `TODO_OPEN_DEF.zone_wait:false` (待ち 구역 처음 접힘 · 펼침 = localStorage `doc_tool_todo_open_v14`) · A2 `SAVE_RULES.REMEMBER` 에 `対象外`.
  - L/C 도착 = 보관소 (`_READ`) 또는 `古紙/LC/{年}/` (`loadLcOrig` · 연도 = 계약 번호 · 아니면 계약일 · `DOC.lcArrival` 'na' · 'yes' · 'no' · '?' — 못 읽으면 '?' 로 「未着」 이라 하지 않음). 未着 → 「推薦を作る」 끔 · 안내 `DOC.lcGuide` · 待ち 이유 「L/C 未着 · PO 着 m/d」 (`loadPo` = 바이어 폴더 · ★LC/{cr49f_buyer} 의 `PO…{계약}` 파일 · 뒤에서).
  - 仮 S/I = `DOC.ttRecommend({…, lcTent:true})` (T/T 부품 그대로 · L/C 칸 `XXX` · L/C 로만 정해지는 문장 `V15.LC_ONLY_RE` 는 그대로 + 「仮 — L/C 着で確認」) → 지금의 쓰기 경로. **S/I L/C 번호에 `XXX` 가 들어 있으면 (일부만이라도 · 공백 · 대소문자 무시 · `XX` 만은 아님) = 仮 S/I** (형님 추가 지시 · 실례 `…825XXX DATED ON …`) (`siLcTent` · `siTentAny` — （仮） 와 같은 취급).
  - 仮 S/I + L/C 도착 → S/I 칸 相違 「L/C 着 · S/I 未更新」 + 今日やること `si` 그룹 빨강 · 推薦 뒤 `siLcOrder` (L/C 칸 먼저 · 빨강) · XXX 가 없어지면 `state/si_lc/{계약}` → 그 계약 Invoice 의 ACL 이 그보다 옛 照合 이면 「ACL 再確認」.
  - B7 FD 메일 검색 = `fdSearchRun` (현황판 FD 칸 済 아님 · ETD 지남 · 통관 뒤 · 최대 40 · 동시 2 · 같은 Invoice 6 시간에 1 번 = localStorage `doc_tool_fdsearch_v15` · 모든 메일 읽기가 끝난 뒤) → `DOC.fdMailFound` → `state/fd/{IV}` → `x.fdState` (현황판 FD 済 · 今日やること 신호). `?asof` 시험에서는 안 씀.
  - B10 `DOC.fnameCheck` (선사 · 乙仲 이름 = `V15.FNAME_REF` 参考) · 판단 `state/fname` (`this` = 그 Invoice 이름으로 읽음 `fnameFix` · `other` · 메일 `ack`) · B11 `DOC.fdMailBad` (첨부 번호가 **제목의 어느 Invoice 번호와도** 다를 때 · `subjIvs` 가 `NA2610-03/04/06` 줄임 번호를 펼침 — 실자료 헛경보 15 → 0) · `DOC.fdDraftCheck` (FD 메일 초안 기능이 생기면 쓸 검사 · 지금은 초안 없음).
  - 今日やること 의 덧붙임 줄 = `DOC.todoExtra` (Invoice 의 단계 줄과 따로 · `fname` · `si` 그룹 · `red` = 빨강).
- **v0.16 Invoice 別 = PORTAL 「船積書類」 と同じ表 (지시서 `THOR_8_지시서_D00_書類ツール_v0.16_PORTAL동일표`)** — 규칙 · 열 · 선택지 · 경로는 doc-core `DOC.PT` **한 곳**.
  - 기본 = 「PORTAL と同じ」 (`LS.ivMode` = `doc_tool_iv_mode_v16` · 'portal' | 'etd'). 「ETD 範囲で見る」 = v0.15 표 그대로 (ETD 범위 · FD済み 숨김 · 열도 그대로). 담당 칩은 둘 다.
  - 줄 = PORTAL `loadShipping` 과 같음 (`DOC.ptRows`): 부킹 `cr49f_etd` 今日 -90 〜 +180 (`$orderby=cr49f_etd asc&$top=500` · `loadPortalBk` · 첫 화면 뒤) → IV 「L」 시작 뺌 · `shipping[IV].fd_date` 있으면 뺌 · ETD (B/L ETD 우선) 가 今日 -30 보다 앞이면 뺌 · 빈 ETD 남김 · 순서 = ETD (빈 것 먼저). **PORTAL 에는 「通関依頼済」 줄 조건이 없다** (제목 글자뿐 · 通関 열은 ✅ 표시만).
  - 열 = `PT.COLS` (ETD(E) · ETA(E) · CY_CUT · 通関 · POL · IV_NO (아래 작은 글씨 계약번호) · BKG本 · CNTR · SHIP · BKG_NO · 担当者) → 판정 칩 `PT.CHIPS` (ACL · B/L Draft · 保険 · RR) → 입력 `PT.INPUTS` (DEP · 振込 · FD送付日 · 備考). POL = `crcf9_region_japans.crcf9_pol` · 없으면 `crcf9_region_japan` (PORTAL `fetchPolMap` 그대로) · 「, JAPAN」 뺌. 通関 ✅ = `records[IV].tsukan_irai` 또는 CY_CUT ≤ 2026-08-17. BKG本 = `crcf9_container_informations` 수. 担当者 = 書類ツール 마스터 (`docStaff`) · PORTAL 방식 (`DOC.ptStaff`) 과 다르면 「PORTAL: …」 표시만.
  - DEP = 베트남만 선택 (`PT.DEP_OPTS` 未 · 依頼中 · 確認) · 값이 「未」 면 書類ツール 판정 (済 · 待ち · —) 을 밑에. 振込 `PT.FURI_OPTS` (未 · 確認済) · FD送付日 date · 備考 text (`fd_note`) — 칸을 바꾸면 (change) 바로 저장.
  - **저장 = `ptSave`** — 직전에 `?$select=id,eTag` + 내용 다시 읽기 → `DOC.ptMerge` (그 Invoice 그 칸 + `updated_by` + `last_updated` 만 · `JSON.stringify(…,null,2)` = PORTAL 과 같은 문자 모양) → `spPut(path, text, type, {portal:true, ifMatch})` (같은 PUT 한 줄 · `DOC.guardOut` → `guardPortal` = `PT.PATH` · `PT.TEST_PATH` 만 · eTag 없으면 거부). 412 → 다시 읽고 1 번 · 그래도 → 「他の人が更新しました — もう一度」. 같은 값이면 쓰지 않음.
  - 試験モード (관리자 · 保存の入口 과 같은 스위치) = 저장 경로 `doc_tool/save_test/clearance_status_test.json` (사본 — 없으면 저장 안 함 · 실파일로 넘어가지 않음).
  - 提案 = FD送付日 빈칸 + TOOL 이 FD 송부를 찾음 (`todoSignals` 의 `fd` · `fdSrc` — 메일 · 폴더 · 메일 검색) → 흐린 「提案 날짜」 + 「入力」 (누를 때만 저장 · 자동 저장 0).
  - **v0.16.1 한 화면** (추가지시서 `THOR_8_추가지시서_D00_書類ツール_v0.16.1_한화면`) — PORTAL 표일 때만 `#dtMain.pt-full` (max-width 없음 · 양옆 16px) · `#dtTable.pt-wide` (overflow visible → 열 머리 `position:sticky` 가 헤더 (`.ln-header`) 바로 아래 · `--pt-top` = 헤더 높이) · 표 `.dt-t.pt-t` (12px · 칸 여백 4/5px · 줄 높이 약 33px · **CSS 는 `.dt-t.pt-t` 로 써야 `.dt-t th/td` 를 이김**). 날짜 `DOC.ptDateS` (올해 MM/DD · 다른 해 YY/MM/DD). 1 줄: 계약번호 · ETA · CNTR · BKG_NO = IV_NO title · 担当 차이 = ＊ (title) · DEP 판정 · 提案 = 같은 줄. 備考 120px · 누르면 320px (표 폭 그대로).
    · 넘치면 `ptFit` 가 `PT.FOLD` 순서 (ETA → CNTR → BKG_NO · class `f-eta` …) 로 접음 (resize 때 다시). ETD 範囲 · 상세 화면은 원래 폭 (`ptWideUi`). 폭 시험 = `tests/width.js` (실제 Chrome · `npm i --no-save puppeteer-core@23.11.1` · 없으면 SKIP) — 1,920 · 1,905 접기 0 · 1,366 · 1,351 넘침 0.
  - ⚠ PORTAL (v4.8) 은 지금도 **파일 전체를 eTag 없이** 덮어쓴다 — PORTAL 을 열어 둔 채 오래 있다가 저장하면 그 사이 書類ツール 이 저장한 값이 지워질 수 있다 (PORTAL 코드는 이번에 고치지 않음).
- **v0.18 (지시서 `THOR_11_지시서_D00_엔진v0.16_書類ツールv0.18` · 형님 D1 ~ D7)** — 엔진 먼저 (CONTRACT_SEND `980b6f4` · acl_bench v0.16 · bl_bench v0.4) → 그 커밋을 고정. 규칙 · 낱말 = doc-core `DOC.V18`.
  - T-1 乙仲様式 ACL — `scanAiFor(E, raw, fmt)`: 스캔 = `{sha256}.json` (NACCS) → 아니면 `{sha256}.other.json` · 글자 있는 OTHER = `.other.json` 만 (모두 acl_bench 가 만든 저장본 · 書類ツール 은 AI 0) → 「AI 判読 (乙仲様式) · 様式 … · この様式にない欄 n（対象外）」.
  - T-2 FD 까지 끝난 계약 (`ctFdDone` = 읽은 그 계약 선적이 모두 FD 済) 의 仮 S/I = 参考 (`judgeCt({fdDone})` → S/I 칸 済 + 「参考 — FD まで済んだ契約の 仮 S/I」 · 「L/C 着 · S/I 未更新」 안 띄움).
  - T-3 保存の入口 — 담당 (회사 주소) 이 보낸 메일의 **FD · TO BANK 첨부만** (`V18.STAFF_KINDS`) · Invoice = 제목 (묶음 번호 포함) → 첨부 이름 (`DOC.staffDoc`) · 첨부 번호가 제목의 어느 것과도 다르면 저장 안 함: 5 영업일 안 = 빨강 「添付名が違う」 (FD 済 이어도 · 今日やること 의 「送付済み · 添付名が違う」 도 5 영업일 안이면 FD 済 이어도 빨강) · 그 전 = 「参考（添付名が違う）」.
  - T-4 bl_bench v0.4 의 `res.otherCt` (Draft 의 다른 계약번호) → B/L 탭 (엔진 화면) · 今日やること 빨강 (`blLatestLoad` = 저장된 최신 B/L 결과 · 이 화면의 照合).
  - T-5 ACL 탭 = 엔진 `pastMistakes` (`ACL_bench/otsunaka_mistakes.json` · 읽기만 · `loadPast`) → 「この乙仲の過去の誤記 n 件（参考）」 + 목록 (乙仲 이름 · 번호 · 양식 이름으로 찾음).
- **v0.19 (지시서 `THOR_12_지시서_D00_書類ツール_v0.19_메일下書き` · 형님 M1 大場 방식 · M2 lang 열 · M3 通関書類送付 제외)** — 엔진 = CONTRACT_SEND `4b2d99c` (acl_bench v0.17 · 40HCR → 45R · 乙仲 정식 이름 `otsunaka_full`). 업체 메일 下書き 4 종. 규칙 · 틀 = doc-core `DOC.MAIL19`.
  - 종류 — 本登録依頼 (`[本登録依頼] Re: {스레드}` · 원 스레드에 createReplyAll) · ACL訂正依頼 (`[ACL訂正依頼] Re:` · 相違 목록) · Deposit Request (`[Deposit Request for {IV}] #{PO}_{BUYER}` · 첨부 `{IV}_DRAFT DOC.pdf`) · Shipping docs (마스터 `master_sales_mail.lang` — en `[Shipping docs for {IV}]` · ko `[선적서류안내]#{계약}_{IV}_{MT}MT` · ja `船積書類送付_{IV}` · 첨부 `{IV}_FD.pdf` + `{IV}_RR.pdf`). 오타 바로잡음 (`DRAFT D0C` → `DRAFT DOC` · `for for`).
  - 받는 사람 — `master_sales_mail` (buyer / agent) → 없으면 지난 메일의 To/CC = 候補 + 「確認してください」 · CC `rcp@` 늘. 本登録 · 訂正 = 원 스레드 (없으면 COMPASS 乙仲).
  - 첨부 검사 (`DOC.mailAtt`) — 폴더에 그 Invoice 번호 파일이 없고 다른 번호 파일만 = 빨강 「添付名が違う」 · 下書き 안 만듦. 3 MB 넘으면 붙이지 않고 안내.
  - **문지기 `DOC.guardMail`** — 허용 = POST `me/messages` · POST `me/messages/{id}/createReply(All)` · POST `me/messages/{id}/attachments` · PATCH `me/messages/{id}` 만. send · sendMail · forward · reply · move · copy · DELETE = 예외. 화면의 Graph 메일 호출은 `graphMail` 하나 (첫 줄이 guardMail). **보내는 버튼 · 코드 없음.**
  - 권한 없음 (401 / 403) = 「Outlook に下書きを作る権限がありません — 「コピー」 を使ってください」. 만들면 `doc_tool/mail_draft/{IV}_{type}_{UTC}.json` 기록 → 「下書き作成済 HH:MM」.
  - 버튼 — 今日やること 줄 (`mailKindOf`: acl · depo · fd/fdlc/insrr) · ACL 탭 · DEPO 탭 · FD 탭. 시험 = `tests/v19.js` (가짜 Outlook = `fake.js` `W.drafts` · `W.mailDeny`).
- **v0.20 (지시서 `THOR_14_지시서_D00_書類ツール_v0.20_메일고치기` · 형님 R2 ~ R5)** — 규칙 = doc-core `DOC.MAIL20` · `DOC.mailSubjTpl`. 엔진은 그대로 (`4b2d99c`).
  - 받는 사람 (R4) — `master_sales_mail` 의 **`doc_to` · `doc_cc` (書類メール To / CC · 書類ツール 만 씀 · Shipping Schedule 은 `to` · `cc` 만 읽음 — `SHIPPING_SCHEDULE/index.html` `buildMailMapFromMaster`)** → 비면 `to` · `cc` → 없으면 「宛先が分かりません」. 前のメール 候補 는 없앰. **마스터에 새 칸을 더할 때 Shipping Schedule 이 그 칸을 읽지 않는지 먼저 확인.**
  - 제목 (R2) — `mailPastSubj`: 그 바이어 (계약의 buyer id) 의 선적에 담당이 같은 종류 (Deposit Request · Shipping docs 언어별 표시) 로 보낸 **가장 최근** 메일 (읽어 둔 `TODO.byBk`) → `mailSubjTpl` 이 Re: · FW: · [RE] · 뒤 스레드를 떼고 그 선적의 Invoice · 계약 · PO (`-`→`_` 도) · B/L · MT 를 `{IV}` … 로. 번호가 남거나 이번 값이 비면 기본 모양 + 「件名を確認してください」.
  - zip (R3) — Shipping docs 에서 `{IV}_FD.pdf` 가 없으면 이름에 그 Invoice 만 든 `.zip` (다른 번호가 든 zip = 빨강 · 안 만듦). 첨부 contentType = application/zip.
  - 일본어 본문 (R5) — 실제 보낸 원문 2 모양: 짧은 형 (`MAIL19.SHIP.ja`) · 목록 형 (`MAIL20.JA_LIST` — 지난 메일 본문에 `-Invoice# :` 가 있으면). 빈 칸 (仕入先 등) = 「本文の空欄を確認してください」. 본문 · 제목에 빈 `{ORDER}` 같은 글자가 남지 않음 (v0.19 버그).
  - 마스터 줄 찾기 (`mailSalesRow`) = Shipping Schedule `buildBuyerData` 와 같음 — 계약의 AGENT (下書き 만들 때 그 계약만 COMPASS 에서 읽음 · 숫자 = 없음) → `AGENT::BUYER` → `AGENT::` · 없으면 `::BUYER`. (v0.19 는 BUYER 이름으로만 찾아 FORESTRY · FOUR SEASONS 같은 에이전트 줄을 못 찾았음.)
  - 시험 = `tests/v20.js`.
- **v0.25 (지시서 `MAC-THOR_23_지시서_D00_書類ツールv0.25_LG` · 형님 L1 「선사별 패턴 · 엑셀 형태」)** — 엔진 그대로 (CONTRACT_SEND `cedc448`). 규칙 · 낱말 = doc-core `DOC.V25`.
  - **설정은 SharePoint** `古紙/-. AI 活用/D-00/lg/` (읽기만): `patterns.json` (선사별 status auto/hold/list · 양식 계열 · 메일 mode new/reply · to/cc 실적 · 제목 · 본문 · 첨부 이름) · `templates/{KEY}/{KEY}.xlsx` (실제 보낸 가장 최근 LG · xls 는 Mac Excel 로 xlsx 변환) · `cells.json` (값 칸 지도) · `原本_…` (원본 사본). **받는 사람 주소는 코드에 넣지 않는다.** 선사를 더할 때는 이 폴더만.
  - Excel 작성 = JSZip 3.10.1 (cdnjs) 으로 **시트 XML 의 그 셀만** 바꿈 (`DOC.xlsxCellSet` · `xlsxFill`) — 선 · 병합 · 열 폭 · 글꼴 · 인감/서명 이미지 그대로. 날짜 칸 `=TODAY()` 식은 남기고 값만 오늘. calcChain 삭제 + `fullCalcOnLoad`. 訂正前/後 = 인라인 서식 문자 (見出し 굵게 · 바뀐 말 빨강 = 실제 LG 방식 · 셀 글꼴 `xlsxFontOf` 그대로). 직원이 고친 칸 = 그 글 그대로.
  - 訂正の欄 `DOC.lgBlocks` — 상대 칸 (Consignee · Notify · Description · Marks) = 엔진 `miss` (S/I 에 있는데 Draft 에 없는 줄) 를 가장 가까운 Draft 줄 (`lgNear`) 과 짝 · Deposit (베트남) = Draft 의 `#DEPOSIT` · `DEPOSIT NUMBER:XX` 줄 → 번호 (`lgDepoApply`) · Draft 줄의 칸은 S/I 로 다시 정함 (`lgAssign`) · B/L 용지 설명 문구 제거 (`V25.BOILER`) · Shipper (당사) 는 쓰지 않음 · Consignee=Notify 같은 정정 → `<CONSIGNEE/NOTIFY>`. Draft 줄 = bl-core 공개 부품 (`mergeRows` · `labels` · `fieldOf`) 만 (엔진 수정 0).
  - Deposit 번호 = 이 선적 메일 (今日やること 의 buyer/other · DEPOSIT 글자) 의 `uniqueBody` GET → `DOC.lgDepoFind` (실자료 42 건 중 37 일치) · **늘 確認 (노랑)** · 메일 읽는 중 = `DEPO_WAIT`.
  - 화면: B/L Draft 탭 (照合 相違) · Deposit 탭 (② 番号の受け取り · LG) 의 「LG を作る」 → 모달 (`lg-wide` · 왼쪽 머리 칸 · 오른쪽 訂正前/後 · 모르는 칸 노랑 「確認」) → 「LG を保存」 (`{IV}_LG.xlsx` → `REV` … · `guardSave` kind `LG` · 試験モード = save_test · save_log) → 「LG 訂正依頼の下書き」 (`DOC.lgMailDraft` · reply 선사 = 원 Draft 메일에 createReplyAll · 제목에 번호 없으면 「 BL#번호」 · 첨부 이름 = 선사 모양 `LG({BL}).xlsx` … · `lgAttCheck` · 기록 `mail_draft/{IV}_lg_{UTC}.json`). 보류 (COSCO) · 양식 없음 · 別の件 · Draft なし = 만들지 않음 (이유 한 줄).
  - `NAME.LG` 가 `{IV}_LG.xlsx` · `{IV}_LG REV.xlsx` 도 (Deposit 칸 「LG 作成済」). 시험 `tests/v25.js` (jszip 3.10.1 devDependency).
- **v0.24 (지시서 `THOR_22_지시서_D00_書類ツールv0.24` · 수정 묶음 v0.8 N15 · N11 · N12)** — 엔진 = CONTRACT_SEND `cedc448` (acl v0.21 · bl v0.6 · fd v0.3) · PORTAL (CLEARANCE_COMPASS) v4.10 `98ff7fe`.
  - N15 — 「通関」 · Deposit 依頼 = **메일로 판단하지 않음**: `todoSignals` 의 `S.tsk` = PORTAL `clearance_status.json` records 의 `tsukan_irai` + **`tsukan_irai_at`** (PORTAL v4.10 이 체크할 때 저장 · 해제하면 지움) · 通関/ 폴더 서류 (`S.subDoc`) · 輸出許可 (ED). 영업 `新規通関依頼` 메일 (CUSTREQ) = 送付 아님 (삭제). Deposit 依頼 기한 = 그날 + 1 영업일 (`badd` · 공휴일 표 그대로) · 날짜 없는 지난 체크 · ED 만 = CY_CUT + 1 · 체크 전 베트남 = 「Deposit 依頼（通関待ち）」 (기한 없음 · 빨강 0 · CY_CUT 10 일 전부터 `DEPO_SHOW_DAYS`). 현황판 通関 칸도 PORTAL 체크 = 「通関依頼済 m/d · 輸出許可はまだ」 (ACL = 待ち). 書類ツール 에는 「通関依頼済」 체크 칸이 없음 (체크는 PORTAL 通関 탭).
  - N11 — `DOC.lc42` = 엔진 `payTerm` (42C 의 결제 조건 부분만 · 앞 「… WILL BE PAID AT」 · 뒤 「AGAINST THE PRESENTATION …」 「DRAFTS DRAWN ON …」 뗌 · 안은 L/C 글자 그대로). `siDeadlineApply` 가 엔진을 먼저 읽음.
  - N12 — L/C 에서 오는 칸 = L/C 보관소 원문: `DOC.lcExpect(col, value, ctx)` (값이 정해진 칸 `SI_LC_FIXED` = L/C 번호 · 결제 조건 / 글 칸 `SI_LC_TEXT` = 줄 (# · 줄바꿈) 마다 L/C 글과 공백 · 대소문자만 다르면 L/C 글자로 · L/C 줄바꿈 = 공백 1 개) · `DOC.siLcFix` (推薦 · 前回 · 仮 S/I · 저장한 추천 = `siDeadlineApply` 안) · COMPASS 쓰기 확인 (`siWrite`) · 「✏ 直す」 = 「L/C と違います」 + 「L/C の文言に戻す」 (쓰기는 막지 않음). `siLcCtx(id)` = L/C · L/C 글 · 42C.
- **v0.23 (지시서 `THOR_20_지시서_D00_書類ツールv0.23` · 수정 묶음 v0.4 N1 ~ N4 · N8 ~ N10)** — 엔진 그대로 (CONTRACT_SEND `b4c4b88`).
  - N8 — 메일 (35 일 · 약 8,000 통 · 약 40 초) 을 다 읽기 전 · 못 읽은 구간이 있을 때 = 메일로 정하는 단계는 「メール確認中…」 / 「メール未確認」 (`todoMailPend` · 「〜メールなし」 「期限切れ」 「催促」 로 보이지 않게) · 띠 (`dtTodoBar`) 는 모두에게 (v0.17 부터 관리자만 · 맨 아래였음) · 구간마다 3 번 다시 읽기 (`MAIL_RETRY`) · 「もう一度 メールを読む」. 판 회귀는 아니었음 (v0.14 ↔ v0.22.1 같은 메일 = 같은 판단).
  - N9 — 메일 ↔ 선적 연결 `linkMails` · `linkMax`: 접두어 (영자 1 ~ 10 자 · `ONE-` · `YMJA` …) · 하이픈으로 붙은 번호 · 송금 · B/L 依頼 메일은 8 건까지 (넘으면 제목 · 첨부만). B/L 受領 = 폴더 발행 B/L (`NAME.BL_FINAL` · `BL_FILE2`) · 후불 / FOB 의 선사 B/L 사본 메일 (`BL_COPY`) · 선사 발행 메일 (`BL_ISSUED`). 「期限なし」 → `dueText` (후불 Draft = 「ETD 後に B/L 依頼」) · 없으면 「—」.
  - N10 — 줄마다 「済にする」 (이유 3 · 메일 제목 · 메모) → `doc_tool/state/done/{IV}_{UTC}.json` (새 파일 · `stateWrite` · 가장 새 기록이 지금 상태 · 元に戻す = `undo:true`) · 단계 (gkey · stage) 가 같을 때만 숨김 · 「済にしたもの」 구역 · 관리자 「メールが見つからない」 · 「長く残っている」 (ETD + 14 일 · 자동 끝 아님) · 같은 PC 다른 창 = BroadcastChannel `doc_tool_v023` (+ storage).
  - N1 · N2 — S/I 표 (`siCurHtml(cur, id)`): 걸린 칸 = `si-bad` 빨간 테두리 · 틀린 글자 `mark.si-mk` · 이유 `si-why` · 위 띠 `siBandHtml` → 그 줄 · 칸마다 「✏ 直す」 → `siEditField` (입력 → 전/후 확인 → 控え → 그 칸만 PATCH → 다시 읽기 → 履歴 → 다시 검사) · 고칠 값 미리 채움 (`DOC.siFieldIssues` 別の契約番号 · CP-A04 = L/C 42C) · `siFixDeadline` = 그 한 경우. 推薦 화면 (저장된 추천) 에서는 표가 아니라 推薦 표가 나옴 (표시 = 지금의 S/I 표에서).
  - N3 — 保存の入口: 「メールを確認」 · 다시 읽기마다 save_log 다시 읽음 (`SAVE.logKeys=null` · 이 창 / 다른 창 기록 `SAVE.logLocal`) · 열린 줄의 Invoice 폴더 다시 읽고 끝난 줄 지움 (`savePrune`) · 다른 창 保存 · 取消 → `bcSend({type:'save'})` → 그 줄 바로 지움.
  - N4 — 今日やること 「S/I 確認（相違）」 (`sichk` · 맨 앞) = 別の契約番号. CP-A04 (試験) 은 S/I 탭에서만 (「有効」 이 되면 묶음에 넣을 것).
  - DOC_TOOL Pages = GitHub 기본 「pages build and deployment」 (브랜치 배포 · deploy.yml 없음) → N6 의 2 단계 워크플로 해당 없음.
- **v0.22.1 (지시서 `THOR_19_지시서_D00_書類ツールv0.22.1_작은수정` · 형님 P1)** — 엔진 = CONTRACT_SEND `b4c4b88` (acl v0.20 · bl v0.6 · fd v0.3).
  - 試験 줄이 같은 내용으로 여러 번 붙던 문제 (S/I 탭 · `siTrialAppend` 가 다시 그려질 때) — `trialAppend` 가 붙이기 전에 같은 단계 · 같은 대상 (`data-trialbox`) 의 앞 묶음을 지움 (S/I · ACL · B/L 공통).
  - **CP-A04 相違 → 「L/C の文言で直す」** (`siFixDeadline`): 확인 창 (今の値 → L/C 42C 원문) → 控え `doc_tool/si_backup/` → 그 S/I 의 `crcf9_payment_deadline` 만 PATCH (`dvWrite` · 문지기 `guardDv`) → 다시 읽기 → 履歴 `doc_tool/log/`. 확인 창 뒤에 COMPASS 가 바뀌었으면 쓰지 않음.
  - S/I 推薦 · 前回 · 仮 S/I · 저장한 추천 = `payment_deadline` 을 L/C 42C 원문으로 (`siDeadlineApply` → `DOC.siDeadlineFix` · `DOC.lc42`).
- **v0.22 (지시서 `THOR_17_지시서_D00_엔진_書類ツールv0.22` · 묶음 `D-00_書類ツール_v0.22_수정묶음_v0.3` · 형님 V1 ~ V8 · K3 · K4 · 리나이 자동 기록)** — 엔진 = CONTRACT_SEND `31c77e2` (acl v0.19 · bl v0.6 · fd v0.2).
  - **서류 보기 부품 `DV`** (index 안 한 묶음 · 나중에 LEENAI_COMMON 으로 옮길 수 있게 — 밖에서 쓰는 것은 `DV.mount` · `DV.target` 뿐): pdf.js 3.11.174 · 보이는 쪽만 canvas · 휠 확대 (1 ~ 6 배) · 끌어 이동 · ⟲ ⟳ 180° (화면만 · `localStorage` `dt_rotmem_v1` = 파일 이름 + 쪽) · ← → 쪽 · 결과 줄 누르면 그 칸 (`DOC.dvFind` = 글자 위치에 노란 테두리 · AI 판독 = 쪽 + AI 의 枠). **ACL · B/L Draft · FD 탭 = 왼쪽 서류 / 오른쪽 결과** (`.dv-split` · 1,100 px 아래 = 위/아래). 保存の入口 줄마다 「👁 見る」 (모달 · 읽기만).
  - 결과 순서 (V4): ACL = 엔진 `viewHtml(res,{v22:true})` 의 `<!--av-list-->` 로 나눔 (`DOC.aclSplit`) · B/L Draft = 「確認した項目」 표를 떼어 맨 아래 접기 (`DOC.blSplit`) → **결론 → 相違 → 読めない → 過去の誤記 · 表記差 → 버튼 → 체크리스트 (접기)**. 결과 5 색 (V5) = CSS 변수 `--rs-ok · --rs-note · --rs-ng · --rs-read · --rs-na` (색 표 2 개에).
  - V3 = 스캔 ACL 의 3 번째 판독 저장본 (`_scan_ai/{sha256}[.other].r3.json` · acl_bench 가 저장 · 이 TOOL 은 읽기만) → 「3 回目で確定」 · 미정 = 잘라낸 그림 (`_scan_ai/{…}.r3.{칸}.png` · `cropLoad`). V7 契約別 완료 접기 (`DOC.ctDone` · `dt_ct_done_open`). V8 국내 = `DOC.isDomestic` 한 곳 (Invoice L · 계약 LS- · 국가 JAPAN).
  - **FD 탭을 열면 결과 기록** (리나이 결정 · `doc_tool/fd/{IV}_{UTC}_d{n}_h{fdHash}.json` · 앞 기록과 같은 결과 = 안 씀 · 문지기 `V22.FD_NAME_RE`). 보험증권 AI (`fdInsAi` · 저장본 `_fd_ai/{sha256}.ins.json` · 문지기 `V22.FD_AI_RE` · 白紙 `_1POL` → TO BANK) · AI 부르는 곳 = `aiPost` 한 곳. 제출기한 = PORTAL `shipping[IV].fd_date`.
- **v0.21 (지시서 `THOR_15_지시서_D00_FD확인_fd_bench_v0.1_書類ツールv0.21` · 형님 F1 ~ F3)** — 엔진 = CONTRACT_SEND `521894e` (acl v0.18 · bl v0.5 · fd v0.1).
  - FD 탭 = `fdTabHtml` · `fdRun` — 부품 PDF (fd-core `fileTier`: `{IV}_FD_DATA.pdf` > `{IV}_.pdf` > DRAFT DOC > 단품 > 通関/) 글자 ↔ L/C 보관소 (+ L/C 본문 `source.lc_text` · 43P/43T/48). 탭을 열면 계산만 (쓰기 0) · 「確認して記録する」 를 누르거나 TO BANK AI 가 돈 때만 `doc_tool/fd/{IV}_{UTC}_d{試験相違数}.json`.
  - TO BANK AI (F3 · 자동) = `fdTbAi` — 저장본 `ACL_bench/_fd_ai/{sha256}.json` (fd_ai/1 · 쪽마다 r1 · r2) 이 있으면 그것 (AI 0) · 없으면 설정의 API 키로 브라우저에서 (회색 150 dpi · 2 회 · 3 쪽씩) → 저장본 + `doc_tool/ai_cost/{yyyymmdd}/`. 키 없음 = 관리자에게만 「AI 未実行（キーなし）」. 쪽 그림 = `FD_PNG.fn` (시험은 바꿔 끼움).
  - 새 체크포인트 61 줄 (CP-A03 ~ CP-A63 · 전부 試験) — FD · S/I (`siTrialAppend` · `ACL.siCheck`) · ACL · B/L 탭에 `trialRowsHtml` (회색 점선 테두리 · 相違/注意/読取確認 만 · FD 탭은 전부) + 「誤検知」 → `doc_tool/cp_trial_log/{yyyymmdd}/`. ACL · B/L 탭은 CP-A03 이후 (새 줄) 만 직원에게.
  - 今日やること 「FD 作成・送付」 줄 = `fdTodoBadge` (「FD 確認 — 相違 n（試験）」 · `doc_tool/fd/` 이름만 읽음). 관리자: チェックポイント一覧 → 「試験チェックポイント実績」 (`cpTrialStatsModal` · 2026-11-25 이후 최신 결과 · CP 별 出た数 · 誤検知 · 割合 · S/I 는 안 셈).
  - 문지기 = `DOC.V21` (fd/ · cp_trial_log/ · ai_cost/ · `_fd_ai/{sha256}.json` 만). AI 호출 1 줄 (`fdAsk`) = 데이터 쓰기 아님 (`tests/check.js` aiLines). 시험 = `tests/v21.js` (가짜 AI = `fake.js` `W.aiAnswer`).
- **v0.17 수정 묶음 (지시서 `THOR_9_지시서_D00_書類ツール_v0.17` · 묶음 v0.5 B9 · D · E1 · F · G + 11/24 형님 결정 H)** — 규칙 · 낱말은 doc-core `DOC.V17` **한 곳** (+ `SAVE_RULES.DOCS`).
  - H1 Invoice 別 (PORTAL と同じ) 줄 = **通関依頼済 만** (`DOC.ptRows(…, records)` · `ptTsukan` = `records[IV].tsukan_irai` 또는 CY_CUT ≤ 2026-08-17) — PORTAL 은 안 고침 → 줄 수가 PORTAL 과 다른 것은 의도. 제목 「船積書類（通関依頼済 / FD送付日未入力）」.
  - H2 저장 = 바로 저장 그대로 + 칸 옆 「✓ 保存」 1.5 초 (`ptMark` · `PTSAVE.marks` — 표를 다시 그려도 `ptMarksApply` 가 붙임) · 실패 = 빨강 「保存できません」. H4 부킹 = `dvAll` (`$top` 없음 · nextLink 끝까지 · PORTAL 은 그대로 500).
  - G3 FD 済 (FD送付日 · FD 메일 · 폴더 FD · 메일 검색 = `ivFdDone`) Invoice 의 「ファイル名の番号違い」 · 「添付名が違う」 = 参考 → 今日やること 에 안 띄움 (`todoExtra` 의 `x.fdDone`) · Invoice 요약에 「参考」 한 줄 (`ivRefLines`).
  - G4 仮 S/I = L/C 번호에 `X` 2 개 이상 연속 (`V17.LC_TENT_XX` · 공백 그대로의 모양) 또는 공백 뺀 `XXX` (v0.15) · 「LC No 未確定 (XX)」 는 仮 S/I 로 합침.
  - E1 S/I · ACL (읽은 칸) 에 이 계약과 다른 `LRS-\d{4}[A-Z]+\d+` → 빨강 「別の契約番号: …」 (`DOC.otherCts` · `judgeCt` 에 `ct` · S/I 탭 · 今日やること `si` 그룹 · ACL 탭 맨 위). B/L Draft 는 아직 (엔진 결과에 글자 없음).
  - G10 ACL 엔진 = acl_bench v0.14 `6d57a01` · **스캔 ACL** = `ACL_bench/_scan_ai/{sha256}.json` (acl_bench 가 AI 2 회로 만든 저장본) 을 읽어 `E.scanMerge` → NACCS 와 같은 대조 (`scanAiFor` · 「AI 判読 (スキャン)」 · 書類ツール 은 AI 를 부르지 않음 · 저장본 없으면 読取対象外 「AI 判読なし」). 토르_10 이 끝나면 그 커밋으로 다시.
  - B9 保存の入口 = ACL · B/L Draft + **FD · TO BANK · IV · PL** (`SAVE_RULES.KINDS` · `DOCS` · `docKind` · 이름 `{IV}_FD.pdf` · `{IV}_TO BANK.pdf` · `{IV}_IV.pdf` · `{IV}_PL.pdf` → `REV` · `REV2` · 덮어쓰기 0 · 문지기 `guardSave` 가 이름 확인). 종류는 이름으로 (FD PDF 에 B/L 쪽이 있어도 FD) · IV+PL 묶음 · 운임 청구서 (`DOC_NOT`) = 저장 안 함. Invoice = 이름 · 제목 → PDF 안 글자 (`saveCands(…, {doc:true})`) → 목록에서 고르기.
  - F1 Invoice 別 칩: 「待ち」 = 상대 차례만 (`turnFix` — ACL = 通関書類 보낸 뒤 · B/L Draft = 本登録 뒤 · DEPO 번호 · LG 뒤) · 나머지 = 「未」 (`ST.not` · 회색 `.st-not`). F2 保険 = 「未（B/L 受領後に申込）」 / B/L 받은 뒤 「確認」.
  - F4 화면 시각 = 일본 시간 `jstHM` (「11/23 21:56」) · 履歴 = `logLabel` · L/C MD 의 ISO 시각도. F6 계약 L/C 탭 = 요약 표 (`DOC.lcSummary` · Amend n (날짜) 反映済み) + Amend PDF (`古紙/LC/{年}/…_AMEND{n}.pdf`). F8 チェックポイント 「実例」 = 마스터 `example` (근거 Invoice · 한글 부분은 안 보임 · `DOC.cpExample`).
  - 1-2 문구 표 = 지시서 일본어 그대로 (D1 ~ D15 · F3 · F5 · F7 · F9 · F10 · B1). 개발 정보 (읽기 완료 내용 · 메일 통수 · 初回表示 · 「表示中」 · L/C 읽기 창 머리 · a1_bench · D-01 버튼 · S/I 추천 엔진 · 비용) = **관리자만** (`S.me.admin`). D15 띄어쓰기: 일본어 글자 사이 공백 없음 (영숫자 앞뒤 · 「·」 · 「＋」 는 그대로) · 엔진 결과 화면은 `uiFix`.
  - 今日やること 왼쪽 칸 = 항상 기한 (`whenLabel` 「期限 11/25」 · 「期限切れ 11/21」 · 「期限なし」) · 시각 · 사건 날짜 = 둘째 줄 (`whenSub`) · 待ち = 「70 時間待ち（いつもは 2 時間）」.
- **v0.10 L/C 보관소** — L/C 는 SharePoint `古紙/LC/_READ/{계약}.json` (schema `lc_read/1` · A1 R2 2 회 판독을 코드로 정리 · 계약마다 1 개 · Amend 오면 다시 판독 → 옛 판은 `_old/`) 에서만 읽는다. **D-01 폴더 (`D-01-LC_FD_CHECKER`) 는 읽지 않는다.** (v0.47.3 예외: 판독 JSON 의 **이름 목록만** — 알림용 · 내용 · 판정에는 0)
  - `DOC.SRC.lc` · `loadLcFiles` (`_` 로 시작하는 파일 · 폴더는 건너뜀) · `readLcJson` · 「LC 読み取り」 = `{계약}.md` 를 `DOC.mdHtml` 로 (글자는 전부 escape) · `aclFetchCompass` 의 부킹 `$select` 에 `cr49f_etd,crcf9_bl_etd` (엔진 v0.10 의 船積期限 照合).
  - 보관소 만들기 · 새 L/C 1 건 판독 = CONTRACT_SEND `tools/lc_read_build.mjs` · `tools/lc_read_one.mjs` (토르 · 리나이가 PC 에서 실행 · 이 TOOL 은 읽기만).

- **v0.26 (지시서 `THOR_24_지시서_D00_書類ツールv0.26` · 묶음 v0.12 N17 · N18 · N19 · N21 · N23 · N24 · N26)** — 규칙 · 낱말은 doc-core `DOC.V26` **한 곳**
  - N17 Invoice 別 「通関」 칸 = 체크 (`ptTsCell` · `ptSaveTs` · C-01 이 쓴 줄 (`updated_by: "C-01"`) = 「C-01」) · 「通関依頼の前の行も出す」 (`ptRowsPre` · CY_CUT 10 일) · 이 화면에서 바꾼 줄은 남김 (`PTSAVE.keep`). PORTAL v4.11 과 같은 칸.
  - N18 `aclLater` (judgeIv 끝 · `turnFix` 뒤) — ACL 相違 의 칸이 B/L Draft 최신판에서 S/I 와 같으면 (`aclBlFixed` · bl-core A 행 `class` SAME / NOTATION) 「参考（B/L で訂正済み）」 · B/L 発行 · FD 済 = 「参考（後の段階で確認済み）」 · 本登録 = 「—（後の段階で確認済み）」. B/L 확인 = 읽기 끝에 `aclBlFixRun` (ACL 보다 새 Draft 가 있는 相違 줄만 · `S.blFix` · B/L 탭 결과 `S.blRes` 에는 남기지 않음).
  - N19 `aclWordFix` · `blWordFix` — 「S/I 文面」 표 = 낱말 단위 (`wordDiff` LCS · `#` · 줄바꿈 · 공백 · 대소문자 무시 · 빠진 · 다른 낱말만 `av-hl`) · 엔진 HTML 의 표만 바꿈 (툴팁 · 결론 그대로 · 관리자 화면의 title 도).
  - N21 서명 = `master_staff` `sign_img` (`D-00/lg/signatures/{메일}.png` 만) · `sign_ok` · **확인됨 = sign_ok true + 그 줄을 마지막으로 바꾼 사람 (SharePoint 판 기록 `rowLastChangers`) = 관리자** (`signState` — 직원이 ⚙ 로 true 해도 효과 없음). 아니면 LG 를 만들지 않음. 양식의 서명 그림 자리 = `templates/{선사}/cells.json` 의 `sign` (社印 은 안 바꿈) · 그림은 양식 그림 비율의 판에 (`signFit`).
  - N23 ONE 依頼者名 = `name_en` 대문자 (`lgPerson`) · N24 CNC 양식 = SharePoint 양식 (코드 0) · N26 `lgMailDraft` 제목 = 실적 모양 + (BL#) + 本船 · 航海 + ` / {IV}` (답장 = `Re:` 앞) · 본문 = 정정 목록 없음 · `lgAttCheck` = 머리의 Invoice.

- **v0.27 (지시서 `THOR_25_지시서_D00_書類ツールv0.27` · 묶음 v0.17 N30 · N31 · N28 · N29 · N27)** — 규칙 · 낱말은 doc-core `DOC.MAIL30` **한 곳**
  - N30 下書き = C-01 (HANNYU_TOOL `js/customs.js` · `source.js` · `config.js`) 과 같은 모양 — 본문 `mailHtml` (escape → `<br>` · Meiryo 10.5pt div) · 답장 = `createReplyAll` HTML 의 `<body>` 바로 뒤 (`mailInsert` · 원문 인용 · 그림 그대로) · 새 메일도 같은 HTML · 서명 `MAIL30.SIG` (master_staff 일본어 이름 · 메일) · 꼬리말 · 인사 `{相手の会社名}\n{担当者} 様` (`mailGuess` = COMPASS 乙仲 정식 이름 (도메인 같음) → 같은 대화에서 직원이 그 상대에게 쓴 인사 (`mailGreeting` = C-01 greeting) → 상대 서명 · 표시 이름 · 못 찾으면 빈칸 = 만들지 않음) · 확인 창에 실제 To · CC (`replyAllTo` · 고칠 수 있음) · 만든 뒤 다시 읽어 `mailVerify` (줄바꿈 · 서명 · 꼬리말 · 인용 · 받는 사람) — 다르면 「下書きの形が崩れています」.
  - N31 확인 창 = `mail30Modal` 하나 (ACL · Deposit · 船積書類 · B/L Draft · LG) · ACL 탭 옛 복사 창 (`aclMail`) 없앰 · ACL 이 参考 (`c.ref`) 면 下書き 버튼 없음. 메일함 쓰기 = `graphMail` (문지기 `guardMail` — 下書き 만들기 · 고치기 · 첨부만).
  - N27 今日やること S/I 줄 = 계약 1 줄 (`ctRowOpt` · `ctInfoOf` — 계약번호 · Invoice 작게 · 기한 = 안 나간 선적 (ETD = B/L ETD 우선 ≥ 오늘) 의 가장 이른 CY_CUT · 없으면 회색 「—」 · 모두 나간 계약 = 参考 (안 나옴)).
  - N19 낱말 표 = D-03 고정 문언 (FREIGHT PREPAID AS ARRANGED) 빨강 0.

- **v0.28 (지시서 `THOR_26_지시서_D00_書類ツールv0.28_화면` · 묶음 v0.21 U1 ~ U9 · N32 · N33 · N34 · 형님 추가 「오늘 날짜」)** — **화면만** (판정 · 기한 · 저장 · 下書き 함수는 v0.27 그대로). 낱말 · 열 · 색 = doc-core `DOC.V28` **한 곳**
  - 새 화면 = `S.board` `'main'` (Invoice 표) · `'ctt'` (契約 표) · 기억 = `doc_tool_board_v28`. **옛 화면 (`'todo'` · `'iv'` · `'ct'`) 은 남김** — 시험 · 비교용 (버튼 없음 · 그 키에 옛 값을 넣으면 열림 · `tests/fake.js` 는 옛 시험에 옛 값을 넣음). `render()` = 새 화면이면 `renderMain()`.
  - U2 `v8Compute()` = 행 만들기 — すべて = `ptRowsShown()` (PORTAL 과 같은 줄 = 옛 Invoice 別) + 今日やること 에 있는 Invoice + 계약 줄 (N27) · 要対応 = `todoRows()` 의 `zone!=='wait'` 줄 (같은 수 · `DOC.reqSort` 期限順) · 순서 = `DOC.sort28` ('etd' = 옛 Invoice 別) · 「次にやること」 = 그 Invoice 의 todo 줄 (やること 먼저 · `+n`).
  - U3 印 = `DOC.mark(cell)` (ST → ✓ ● ◆ ◐ ○ ― ? …) · 색 = 맨 위 테마 표 2 개의 `--mk-*` (theme.js 규칙).
  - U5 오른쪽 패널 = `show()` 가 `v8-split` · 왼쪽 `#dtSide` (`renderSide` · 지금 표의 줄 `V8.last`) · 머리 `#dtIvHead` / `#dtCtHead` (← → ⤢ ✕) · URL `#iv=…&tab=…` (`DOC.hashOf` · `hashParse` · `v8HashOpen`). 표로 돌아가면 `S.openSeq++` (읽던 「열기」 취소).
  - U6 담당 색 = `DOC.staffColor` (목업 3 명 고정 · 그 밖 = B-06 과 같은 `pol_staff` 순서 → `B06_COLORS`) · 同期 한 줄 `renderSync` · 긴 「読み込み完了 — …」 = `#dtProg` 숨김 (「？」 `v8Help` 안) · ☰ 列 = `doc_tool_cols_v28` · 검색 = `DOC.hit28`.
  - U9 保存の入口 = 접는 띠 (`doc_tool_fold_v28` · 목록은 hidden 으로 DOM 에 있음).
  - 오늘 = 일본 시간 (`v8Today`) · 머리줄 노란 배지 `#dtToday` · 표 · 패널 · 契約 날짜가 오늘이면 `.v8-today` (`--v8-today-bg` #fde047 · 검은 굵은 글자). 1 분 타이머는 jsdom 에서 안 돌림 (시험이 끝나도록).
  - N33 `lgPerson` = `name_en_full` 먼저 · 없으면 `name_en` 대문자 + 확인 (`lgPersonNeed` → LG 依頼者名 칸 need) · N34 `lgHead28` = `[LG付き訂正依頼:BL#{B/L|BKG}] {本船 航海} / {IV}` (모든 선사 · 답장 = + ` Re: 원래 제목`) · `patterns.json` 의 `subj` 는 안 씀 (되돌리기용).
- **v0.29 (지시서 `THOR_27_지시서_D00_書類ツールv0.29` · 묶음 v0.24 U10 ~ U14 · N35 · N36 + 추가 지시 2 개)** — 낱말 · 숫자 = doc-core `DOC.V29` 한 곳. 판정 함수 (`todoRow` · `judgeIv` · `judgeCt`) 는 그대로 — 바뀐 곳은 셋뿐: ① `swbRow` (N35 · FD 뒤 단계 · `todoRow` 가 null 일 때만) ② `todoSignals` 의 送金 ③ (`portal.furi==='確認済'` · COMPASS 支払日 · 振込明細 메일 없고 Draft 있을 때만 · 「手入力」 · 기한 없음) ③ `isDomestic` 에 船社 / POD 「国内転売」.
  - U14 보이는 범위 = `DOC.v29Zone` (past · near · far · '') — FD送付日 있으면 빠짐 (N35 = `oblFlow` 는 SWB 끝까지) · ETD 오늘 ~ +14 = 펼침 · 그 뒤 = 표 맨 아래 접힘 (`V29.FOLD_KEY`) · **FD 済 · 접힌 줄은 폴더를 읽지 않음** (`v29NeedIv` — loadAll · loadPortalFolders · blLatestLoad) · 펼치면 `v29LoadFar`. 지난 ETD 는 90 일 (`PAST_DAYS`) 까지 새 화면에서만 `S.bk` 에 더함 (옛 화면 = 그대로).
  - N35 바이어 = 공통 마스터 `doc_staff` 의 `obl_then_swb` (RA · DD). 着金日 = COMPASS `crcf9_payment_date` (BK_SEL · 읽기만). 끝 = 폴더 `_SWB` · `_SURRENDER` · `Surrendered BL` · `Telex Release` (LG · DRAFT 제외) · 담당 → 바이어 「SWB / Surrendered B/L for …」 · 依頼 뒤 船社 SWB / Surrender 메일. 下書き kind `swb` = `[BL TYPE変更依頼]BL#…` (L/G 는 사람이 첨부).
  - **주의**: `todoInput` 처럼 한 줄에 여러 칸이 있는 줄에 `//` 주석을 넣지 말 것 (v0.29 작업 중 메일 · 本登録 칸이 주석 처리된 사고 — v29.js 가 `todoInput` 칸을 확인).
- **v0.30 (지시서 `THOR_28_지시서_D00_書類ツールv0.30` · 형님 D1 ~ D8)** — 낱말 · 정규식 = doc-core `DOC.V30` 한 곳.
  - D1 ETD = `DOC.etdPick(b)` = `cr49f_etd` 와 `crcf9_bl_etd` 중 **늦은 날** (한쪽만 = 그것) — `etdOf` · `ptEtd` 는 이 함수 (표 · 정렬 · 범위 · 기한 · 契約 · 패널). 두 값이 다르면 ETD 칸 옆 회색 「計画 MM/DD」 (`etdOther` · `.v30-plan`). 出港済 = `shippedOut` (고른 ETD ≤ 오늘). **ACL · FD 엔진 쪽 `meta.etd` · `blDate` (B/L date 먼저) 는 그대로.**
  - prepaid B/L 단계 기한 (`todoRow`): Draft 있음 · CY CUT 전 = 「B/L Draft 確認 → CUT 後に送金」 (`zone:'wait'` · `cutWait` · 要対応 아님 · 기한 없음) / CUT 뒤 (CY CUT 빈칸 포함) = 「なるべく早く（ETD MM/DD まで）」 / 送金 뒤 = 「ETD MM/DD まで」 — `due` = ETD 당일 0:00 (그날부터 빨강) · 그 전 = 노랑 (`soon` → group `today`). Draft 도착 시각 14:30 · 15:00 · 送金日 18:00 기한은 없앰 (`FIX` 값은 신호 시각에만). ③ 手入力 · 後払い · Deposit · FD · N35 = 그대로.
  - B/L 依頼 済 신호 더함: 담당 → 선사 「B/L発行申請」 (`KIND.B_SUBJ`) · 선사 Web 접수 메일 (`blRcvLink` — CNC 「B/L発行依頼受付通知」 · 「【輸出】B/L発行申請（…）」 · Hapag-Lloyd Webform (formzu · 申請内容 = B/L 発行 · Waybill · Surrender 만)). 앞부분 (bodyPreview) 에 번호가 없어 **그 메일만 본문을 더 읽음** (GET `me/messages/{id}?$select=body` · 40 통까지) → B/L · 부킹 번호로 연결 · 번호 없는 접수 통지는 같은 티켓 번호의 메일의 船積 으로. 접수 메일은 「B/L 受領」 으로 세지 않음.
  - 「FD送付日を入力」 (`fdInputRow`) = 단계 끝 · FD 済 (폴더 · 메일) · PORTAL FD送付日 빈칸 → 要対応 노랑 · 기한 없음 (`todoRow` → `swbRow` → `fdInputRow` 순서).
  - ACL 照合結果 줄여 읽기 (D8) 는 **안 함** — 실측: ACL 결과 읽기 약 2 초 (동시) · 「読み込み完了」 를 붙잡는 것은 本登録 메일 검색 `loadHon` 약 10 초.

- **v0.31 (지시서 `THOR_29_지시서_D00_書類ツールv0.31` · 묶음 v0.26 N44 ~ N47)** — 낱말 · 정규식 = doc-core `DOC.V31` 한 곳.
  - W1 ~ W3 「B/L 待ち」 (`todoRow` ⑤ 한 곳): ETD (= `etdOf` 늦은 쪽) 전 = ◐ 「B/L 待ち（出港後発行 · ETD MM/DD）」 (`nudge:null` · 要対応 · 催促 아님 · `blPre`) · ETD 당일부터 = 지금 催促 규칙을 **max(依頼 시각, ETD 0:00)** 부터 셈 · ETD 모름 = 그대로. 모든 선사 · OBL · SWB · Surrender 같음. 다른 待ち 는 그대로.
  - R2 선사 Web 접수 (`blRcvLink` · `V31.RCV_SUBJ`): KMTC 「B/L Issue Request Has Been Pending」 · 興亜 / SINOKOR 「B/L Issue Pending Notice」 · CNC 「B/L処理申請・入金連絡通知」 (선사 답장) · CNC formzu 「カウンター訪問のご依頼を承りました」 (ご来社目的 = B/L 発行 일 때만 · 본문을 읽고 정함). 「…Confirmed」 · 「Issue Approval」 = 발행 알림 (그대로) · Maersk 「Proof of payment」 · 「Payer details」 = 입금 (依頼 아님).
  - L1 ETD 옆 회색 = `DOC.etdOtherLabel(b)` — 다른 쪽이 B/L date = 「B/L MM/DD」 · 計画 ETD = 「計画 MM/DD」 (표 · 패널).
  - H1 ~ H4 `loadHon`: 판정 재료는 v0.30 과 같음 (`$search "本登録"` 결과 = 서버 상한 약 275 통 · 회사 사람 · since). 느린 원인 = 검색 결과 전부의 `uniqueBody` → ① 같은 검색을 본문 없이 ② 동시에 `"本登録 AND from:{도메인}"` 검색 1 페이지로 본문 ③ 빠진 것만 1 통씩 (동시 3 · 실패 = 앞부분 + `S.honErr`) ④ 같은 날 다시 = localStorage `doc_tool_hon_v31` (그날 · 도메인 · 그 메일 본문만 · 깨지면 처음부터). `HONP` = 시간 (管理者 「読み込み完了」 의 「本登録メール n 秒」). `$batch` 는 메일함 동시 4 한도로 429 → 쓰지 않음.

- **v0.32 (지시서 `THOR_30_지시서_D00_書類ツールv0.32` · 묶음 v0.28 N48 · N48-a · N48-b)** — 낱말 · 정규식 = doc-core `DOC.V32` 한 곳. **쓰기 경로 · L/C 계약 · 仮 S/I 변화 0.**
  - S1 `DOC.ttTodo` + 앱 `ttTodoRows` (`todoRows` 끝): 支払 ≠ LC · 계약 `createdon` + 24 시간 · S/I 0 → 「S/I 作成（T/T|D/P）— 確認して登録」 (`sitt` · 要対応 · 기한 = 안 나간 부킹의 가장 이른 CY CUT 전날 18:00 · 없으면 노랑) · 계약 = 契約別 과 같은 `S.ct` (180 일 · `CT_REAL` · 국내 제외 · 다 나간 계약 제외) · COMPASS 새로 읽기 0. S/I 탭을 열면 (T/T · S/I 없음 · 추천 없음) 「前回の S/I から作る」 자동 (`S.siAuto`) · 쓰기는 「COMPASS に書き込む」 뒤만. `CT_SEL` 에 `createdon` · `S.ctBk` 에 `cr49f_cy_cut` (읽기 칸).
  - S2 `ttRecommend` (T/T 만 · `lcTent` = 그대로): 계약 칸 밖 (`V32.KEEP_COLS` 아닌 머리 칸) = 같은 바이어 · 같은 sino 최근 3 S/I 모두 같음 = 一致 「最近 3 件 同じ」 · 다름 = 직전 값 + 「要確認 · 最近 3 件で違う (…)」 · 1 · 2 건 = 「要確認 · 前回 n 件のみ」. PO · VO = `ttPoKind` (one · blank · same · ctno · changes — 판정 1 곳).
  - S3 PO = changes 바이어 · S/I 있음 · sino 1 PO 빈칸 → ◐ 「PO 番号待ち（バイヤーから）」 (`w_buyer` · 기한 · 催促 없음) · PO 메일 감지 없음.
  - S4 베트남 (`x.country`) = `licLines` (`#` · 줄바꿈 단위 · TAX CODE / ID · MST · IMPORT LI…E NO/NUMBER (오타 LINECE 포함) · LICENSE NO · GPMT · PERMIT NO + 숫자 · DEPOSIT 제외) 가 있는 칸은 3 건 같아도 「要確認 · ライセンス番号（前回 …）」 · 3 건 안에서 바뀌면 「· 履歴: 옛 → 새」.

- **v0.33 (지시서 `THOR_31_지시서_D00_書類ツールv0.33` · 묶음 v0.30 N49 ~ N54)** — 낱말 · 정규식 = doc-core `DOC.V33` 한 곳. **쓰기 경로 · L/C 推薦 · 仮 S/I · 메일 문구 변화 0.**
  - D1 베트남 라이선스 = 공장별 (`licFactories` · `licFacName` · `licPick`): 공장 = 라이선스 행이 있는 칸의 **10 자리 번호 (MST)** · 공장이 2 개 이상이면 「직전 값」 대신 「그 공장의 최근 S/I 문」 — 이번 POD (부킹 · 없으면 계약 POD 1 · 2) 가 한 공장의 仕向地 1 · 揚地 에만 맞으면 그 공장 (「要確認 · ライセンス番号（{工場} · 前回 …）」) · 못 정하면 「要確認 · 工場を選んでください」 + 후보 버튼 (`siFacBtns` · `data-sifac` → `S.siEdit` 만 · 쓰기는 「COMPASS に書き込む」 뒤). 공장 1 개 = v0.32 그대로.
  - K2 `ttRecommend` Trade Term (`cr49f_payment_terms`) = 늘 要確認 (前回 글 · 이번 계약 조건 둘 다) · 仮 S/I = 그대로.
  - M1 Maersk 「Proof of payment accepted」 (선사) = `blRcvLink` 의 受付 (`maersk:true` · B/L 번호 = 본문 표 → v0.30 「본문 더 읽기」 자리) · M2 `todoRow`: MAERSK · 依頼 済 → ETD 전 = ◐ 「B/L 印刷（出港後に Maersk サイトから）」 (`cutWait` · 要対応 아님) · ETD 당일부터 = 「B/L 印刷（Maersk サイトからダウンロード）」 (要対応 · 노랑 · 기한 · 재촉 없음) · B/L PDF (폴더) = B/L 受領 (지금 규칙). 「Payer details」 = 그대로 (依頼 아님).
  - K1 `linkIndex`: COMPASS B/L 번호의 선사 접두어 (`BL_PREFIX` · 예 KMTC) 를 뗀 번호도 키로 (6 자 이상 · 숫자 포함).
  - 넣지 않은 것: P1 (송금 메일 본문 문구) = 이미 `<振込明細書送付>` 메일이 `B_SUBJ` → kind `b` = B/L 依頼 済 (실자료 확인) · Part ② TEST01 T/T 쓰기 시험 = TEST01 바이어에 前回 S/I 가 없어 안 함 · 本登録 `from:` 넓히기 = 비교만 (코드 0).

- **v0.34 (지시서 `THOR_32_지시서_D00_書類ツールv0.34` · 묶음 v0.37 N55 ~ N61)** — 낱말 · 정규식 = doc-core `DOC.V34` 한 곳. **메일 문구 · `siWrite` · `dvWrite` · 서류 대조 엔진 변화 0.**
  - N55 保存の入口 자동 저장: `DOC.autoOk` (Invoice 가 메일 제목 · 파일 이름에 있고 후보 1 · 종류가 이름으로 (`saveKind(name,'')` = 판정 종류) · 新規 / n 版目 · `dup` 아님) · 메일을 다 읽은 뒤 `saveAutoPass` 가 같은 Invoice · 같은 종류 묶음을 받은 순으로 다시 판단 (내용이 2 종 이상 = `grpDup` · 판 번호 = 받은 순 · 자동 0 · 「同じまとまりで同じ名前」) · 자동 = `saveDo(row,{auto:true})` → `doc_tool/autosave/{日}/` 기록 (`autoRecord`) · 「今日の自動保存 n 件」 · 「取り消す」 = `spMoveOld` (쓰기 문지기 2 번째 · `DOC.guardUndo` = 오늘 자동 저장한 파일만 · 같은 폴더 `OLD/` 로 · `check.js` 의 `moveLines` 규칙) · 409 (다른 사람이 먼저) = 건너뜀. **형님 확인까지 기본 切** (`doc_tool_autosave_v34` = 관리자 설정 · 꺼져 있으면 행에 「自動保存の対象」).
  - N56: 계약 줄 (`ctRow` · S/I 作成 · PO 番号待ち · S/I 相違) = 契約 화면에만 · 契約 要対応 = L/C · S/I 판정 + 계약 줄 · 契約 화면 ETD 없음 · 並び = `sortCt34` (契約日 · 最終船積日 · バイヤー) · `ivMismatch` (제목에 이 BKG# / B/L + 다른 Invoice 하나 · 그 Invoice 船積 없음) → 要対応 「⚠ Invoice 番号が違う」 (폴더 · 本登録 의 부킹 연결은 안 함 — 파일 이름 · 엔진 의존) · `aclMailIn` (乙仲 ACL 첨부 메일 · 폴더에 없음) → ACL 칸 ● 「ACL メール着 · フォルダ未保存」 · `cellPlus` (● 인데 할 일에 없는 단계) → 次にやること 뒤 「＋ACL · RR」 · `ptDateS` 다른 해 = 「2027/01/15」.
  - N57 `V28.BAND` = `{late:'late'}` (빨강만) · 「左の赤 = 期限切れ」.
  - N58 振込 · DEP = `autoPay` (COMPASS 支払日 · 담당 振込明細 / 依頼 메일 · 후불 · FOB = 「後払い」) · `autoDep` (Deposit 依頼 · 회신) 글자 + 「直す」 (`S.ptFix` → 옛 고르는 칸) · `ptAutoRun` = 앞 단계만 (`autoAhead`) · 한 번의 eTag PUT · `updated_by` = 自動（…）· 관리자 상한 `doc_tool_pt_auto_max` · **형님 확인까지 기본 切** (`doc_tool_pt_auto_v34`) · 사람 ↔ 자동 다른 줄 = 관리자 「？」 (`ptAutoHtml`).
  - N59 NAMSUNG · PAN OCEAN (`V34.DL_RE`) = Draft (또는 依頼) 뒤 ETD 전 ◐ 「出港後に … サイトから」 · ETD 당일부터 要対応 「B/L ダウンロード（… サイト）」.
  - N60 베트남 공장 = L/C 문 (`lcText` · MST 또는 이름) · POD 공장과 다르면 「L/C の工場と違う」 · L/C 전 = 「L/C 着で確定」.
  - N61 T/T 첫 건 = 지금도 `si_backup` (전) · `log/{契約}/…_si.json` (쓴 것 · 다시 읽기) 에 남음 (변경 0).

- **v0.34.1 (지시서 `THOR_33_지시서_D00_書類ツールv0.34.1` · 형님 「Q1 자동으로 켜줘」)** — 자동 저장 (`doc_tool_autosave_v34`) · PORTAL 자동 쓰기 (`doc_tool_pt_auto_v34`) 기본값만 「入」 (관리자 설정으로 切 · 조건 · 앞 단계만 · 取り消す · 기록 변경 0) · 시험 `fake.js` 는 두 자동 쓰기 모두 기본 切 (`opt.autosave` · `opt.ptauto` 로 入) · 시험 jsdom = 28 ~ 30 (27 이하 = Blob.text 없음 · 31 = v12 3a 순서 다름).

- **v0.35 (지시서 `THOR_34_지시서_D00_書類ツールv0.35` · 묶음 v0.39 N66 · 리나이 R1 · R2)** — 낱말 · 정규식 = doc-core `DOC.V35` · `nmKey` · `blMemoOf` · `undoneHit`. **판정 규칙 · 자동 저장 조건 · PORTAL 자동 · 메일 문구 · S/I · 쓰기 경로 변화 0 · 옛 파일 이름 바꾸기 0.**
  - 저장 = 새 이름만 (`SAVE_RULES.NAME` `_ACL_REV` · `NAME_BL` `_FRT_MEMO` · **`NAME_BLD` `_BL_DRAFT`** · `NAME_DOC` `_TO_BANK` · `_FD_REV` …) · 읽기 · 문지기 = 옛 (띄어쓰기) + 새 (`[ _]`) · 판 번호 = 두 이름 합쳐 셈 (`nmKey` = 띄어쓰기 · 「_」 같게 · `existing` 의 `other` = 다른 가족 · 중복만 봄).
  - B/L Draft ↔ FRT MEMO: `saveKind` 의 `bl` = M (MEMO · FREIGHT · 운임 · 둘 다 한 파일) / D (DRAFT 만) / ? (이름으로 모름 → 메일 제목 → 그래도 모름 = 자동 0 · 「B/L Draft か FRT MEMO か 分かりません」 · 이름 안 = FRT_MEMO) · `saveKd` = `BLD` / `BL` · 입구 버튼 「BL_DRAFT にする / FRT_MEMO にする」 (`data-svbl` · 고른 줄 = `blChosen` = 자동 0) · `pickBl` 의 `also` = `{IV}_BL[ _]DRAFT` 와 FRT MEMO 둘 다 표시.
  - 取り消した 것 = 자동 0: `autoRecord` 에 `mid` (메일 id) · `autoUndoneLoad` = `doc_tool/autosave/{日}/` 의 undo 기록 (최근 14 일) → `SAVE.undone` · `DOC.undoneHit` (해시 + 메일 id · 옛 기록 = 해시만) · 입구 「取り消し済み — 必要なら 保存する」 · 기록을 다 읽기 전 = 자동 0 (`SAVE.undoneOk`).
  - `NAME.CUSTOMS` · `NAME.LG` · TO BANK 찾기 · 메일 첨부 B/L 이름 = `[\s_]`. 엔진 고정: **bl_bench v0.8 `1744bec`** (draftName 「_」) · **fd_bench v0.4 `2cc68da`** (TO_BANK · FRT_MEMO · ED_REV 「_」 · `_BL_DRAFT` = `_BL DRAFT` 같은 판정) · acl v0.22 그대로 (`_ACL_REV` 원래 읽음).
  - 시험 `tests/v35.js` · 옛 시험의 기대값 = 새 이름 (입력의 옛 이름 파일은 그대로 = 옛 이름 읽기 시험) · v31 · v32 의 메일 문구 비교 = 괄호 단위 (전: 다음 「  };」 까지 잘라 SAVE_RULES 까지 들어갔음).

- **v0.36 (지시서 `THOR_35_지시서_D00_書類ツールv0.36` · 묶음 v0.42 N67 · N67-a · N68 · N69 · 34-Q3)** — 낱말 · 정규식 = doc-core `DOC.V36`. **T/T S/I · 자동 저장 조건 · 이름 규칙 · 판정 · 기한 · PORTAL 자동 · 메일 문구 (下書き 44B 1 줄 외) · `siWrite` · `dvWrite` 변화 0.**
  - ★ L/C 넣기: 保存の入口 (메일 첨부 이름 `V36.ATT_NAME` · 드롭) → `DOC.lcKind` (1 頁目 · 11/23 의 낱말 · 販売契約 · PO · L/C 案 제외) → `lcProcess` (0 복원 글자 = a1_bench `extractLcPdfExact` · `lcNoOf` :20 · `lcAmendNoOf` :26E) → `DOC.lcCands` (① 이름 LRS ② L/C 번호 = S/I `cr49f_lc_no` · `_READ/_index` · LC/2026 이름 ③ 中身 = Applicant ↔ 바이어 + 단가 · 수량 · 금액 · 계약번호 · 44C · L/C 없는 LC 계약만 · 하나 = 자동 · 0 / 여럿 = 「どの契約？」 (`data-svct` · 기록 `契約を選んだ`)) → `lcJudge` (같은 해시 = 重複 · 같은 이름 다른 中身 = 再確認 · 덮어쓰기 0) → 「保存する」 `lcSaveDo` (`古紙/LC/2026/{契約}_{L/C番号}[_AMEND{n}].pdf` · `conflictBehavior=fail` · 다시 받아 해시) → `lcAfterSave` → `lcReadNow` → `openCt(id,'si')` · `siRun(id,{pre})`. **자동 저장 아님 (사람이 「保存する」).**
  - 읽기 `lcReadNow` = **`lc_read_one.mjs` 와 같은 판독**: a1_bench `parseContractLc` → `runR2Extract` ×2 (순서대로 · claude-opus-5-5 · high · 32000) → `A1C.r2Check` → CONTRACT_SEND `tools/lc_read_lib.mjs` (`LC_LIB` 커밋 + sha256 고정 · import 2 줄만 떼고 그대로 실행) `buildRecord` (Amend + 이전 판 = `mergeRecords`) → `_READ/{契約}.json` · `.md` · `_text/{契約}.txt` · `_index.json` (덮어쓰기 = eTag If-Match · 이전 판 = `_old/{契約}_v{n}.json` 새 파일 · 같은 내용 = 안 씀) · 비용 = `doc_tool/ai_cost/`. 문지기 `DOC.guardLc` (`save.lc` = pdf / read · 그 계약만). 시험 `tests/v36.js` B = AI 요청 · 기록이 lc_read_one 공식 · ESM buildRecord 와 문자 단위 같음.
  - S/I (L5 · L6): `siRecommend(id,say,{pre})` = 읽은 직후의 2 회 판독을 다시 씀 (AI = 조립 1 회) · `res.lcRead` (`lcReadSlim`) · `res.prevSi` (`lcPrevSi`) → `lcBasisMix` → `siFieldState`: 2 회 판독이 다른 칸 = 要確認 (COMPASS 같아도) · L/C 계약에서 근거 없는 칸 = 要確認 · 前回 S/I 와 다른 칸 (`V36.WARN_COLS`) = 要確認 (COMPASS 와 같으면 一致) · 근거 칸에 L/C 위치 + 인용.
  - N69 44B: bl_bench **v0.9 `2324aea`** (44B ↔ Place of Delivery · 빈칸 = 相違 · 44B 는 `lc_text` 에서 · 書類ツール 은 이미 `cpCtx.lcText` 로 넘김) · 今日やること `x.bl44b` → 「B/L Draft 訂正依頼 — Place of Delivery（L/C 44B 最終仕向地）」 · 下書き `BL_MAIL.LC_LABEL` + `V36.FD44B_LINE` 1 줄.
  - N68 자동 갱신: `autoRefresh` (마지막 동기화 15 분 · 1 분마다 확인 · 창으로 돌아올 때 · `arBlocked` = 확인 창 · 입력 중 · S/I 생성 · 등록 중 (`S.siWriting`) · 저장 중 · 읽는 중 → 기다림) = `loadAll` (메일 · 자동 저장 · PORTAL 자동 포함) · 스크롤 유지 · 右上 「↻ 更新」.
  - LG 이름 `{IV}_LG_REV.xlsx` (읽기 = 둘 다 · `lgName` = `nmKey`).

- **v0.36.1 (지시서 `THOR_36_지시서_D00_書類ツールv0.36.1` · 묶음 v0.45 N70 · N71 · 토르_35 Q3)** — L/C 읽기 · S/I 추천 규칙 변화 0 (N71 = 측정만 · 실행 기록 `doc_tool/si_measure/`).
  - N70 Maersk 44B: `DOC.blMaersk44Only(res)` (선사 Maersk · 相違 가 44B 하나) → 결론 = `V36.FD44B_ONLY` 「相違 · 44B 最終仕向地がない（Place of Delivery 空欄）」 · 「船社への訂正依頼の下書きを作る」 버튼 없음 · `blMailDraft` 에서 Maersk 44B 블록 · 줄 0 · 今日やること 의 「B/L Draft 訂正依頼 — Place of Delivery」 줄 0 (`todoExtraOf` 의 선사 = `TODO.carriers`) · 다른 선사 = v0.36 그대로.
  - 스캔 L/C: `DOC.lcScanAsk` (이름 `V36.SCAN_NAME` + 글자 0) → 입구 「L/C ですか？」 · 「はい（L/C）」 = `lcScanAnswer` (`DOC.lcNoFromName` · 계약 ① 이름 ② L/C 번호 · 못 읽으면 `data-svlcno` 입력 · 판독 = a1_bench 이미지 L/C) · 「いいえ」 = 対象外 기록.

- **v0.37 (지시서 `THOR_37_지시서_D00_書類ツールv0.37` · 묶음 v0.47 N72 · N73 · R1 ~ R8)** — ★ L/C → S/I. 낱말 · 정규식 = doc-core `DOC.V37`. **L/C 판독 (lc_read) · 계약 찾기 · 저장 · T/T S/I · `siWrite` · `dvWrite` · 판정 · 메일 문구 변화 0.**
  - a1 엔진 **v0.13 `6e7e0f9`**: 조립 (R2 ③) 입력에 **L/C 원문의 칸** (`A1C.lcSections` · `lcSectionText` — 통지서 인쇄 「항목 :45A」 + 다음 줄 · 42C · 44B/44F · 45A · 46A · 47A · 50 · 59 … · 화상 L/C = 없음) · 시스템 문에 옮기는 법: 직전 S/I 의 형 (칸 위치 · 구분 · DEPOSIT · 날짜) 이 먼저 · L/C 가 요구하고 S/I 어디에도 없는 줄만 더함 · R1 45A 상품 줄 (HS · SPECIFICATION · 원산지 · 계약/PO) · R2 수익자 증명 = FREE TIME 문구 · `CONTRACT NUMBER (…)` (SHIPMENT ADVICE · 사진 = 안 넣음) · R3 후보 섞기 0 · R4 TRADE TERM 끝까지 · R5 Consignee 지점명까지 · R6 Notify 주소 = :50 · R7 항구 · R8 은행명 원문 · L/C 원문의 번호 = 씀 · L/C 에 없는 TAX / LICENSE 번호 = 직전 S/I + 要確認.
  - 書類ツール 후처리 `DOC.siLc37` (`siRecommend` 끝 · AI 뒤 · 코드): N72 支払期限 = `payDeadline37` (`{AT }{n} DAYS {AFTER|FROM} {기준일 문구}` · 원문 낱말 · DATE 빼지 않음 · 割合 · 通数 · WILL BE PAID · 呈示 · 앞 0 · DAYS DAYS 뺌 · 출처 42C → 42P → 47A → 46A) · N73 · R3 44B (없으면 44F) 후보 2 개 이상 (`lcPodCands37` · 뒤 공통 낱말 붙임 · SP-ITC 맨 뒤) = place_of_delivery_1 ~ 3 비움 + `basis.pick` · `cands` (「港を選んでください」 · 「BKG の POD」) · 44F 항구와 같은 값은 둠 · port_of_discharge = 44F 후보와 다르면 (섞기) 비움 · R7 후보 1 = 원문 그대로 · R6 Notify 주소 빈칸 = :50 주소. `siDeadlineApply` 도 N72 패턴 (`payDeadline37(lc42)` · 없으면 원문).
  - S/I 탭: 후보 칸 = 버튼 (`.si-pick` · `data-pick` → 그 입력에 그대로 · 쓰기는 「COMPASS に書き込む」 뒤).
  - 측정 판정 (M2): `DOC.dlSame` (支払期限 패턴 · AT 유무 같음) · `DOC.podInCands` (후보 안 = 일치 · 후보 + 뒤 낱말 「PORT, JAKARTA」 도). 측정 도구 = 레포 밖 (`THOR_37_run/`).

- **v0.38 (지시서 `THOR_38_지시서_D00_書類ツールv0.38` · N74 ~ N79 · 37-Q1/Q3/Q4/Q6)** — 낱말 · 표 = doc-core `DOC.V38`. **쓰기 경로 (`siWrite` · `siWrite0` · `dvWrite` · `siExecute`) · 계약 찾기 · L/C 저장 · 판정 · 기한 · 자동 저장 · 메일 문구 · 옛 화면 변화 0** (`tests/v38.js` 가 v0.37 `60b32ed` 와 함수 단위로 비교 · 바뀐 함수 = S/I 영역만).
  - C 안 (N74 · U1 ~ U6): S/I 추천 표 = 項目 | 前回 | 今回の推薦 | 状態 · 입력 = textarea (줄바꿈 · 높이 = 내용) · 행 누르면 근거 · 今の COMPASS (회색) · 前回 = T/T 같은 바이어 前回 S/I / L/C 같은 바이어 + 같은 은행 (`lcPrevSi` · 없으면 「この銀行は初めて」) · 不明 위 · 前回 와 같은 確定 접기 · 위 요약 「不明 n」 만.
  - 상태 (N75) = `DOC.siState38` — 確定 (짧은 출처 前回 · 契約 · L/C 46A · 規則 · マスター · 学習) / 不明 (이유 1 줄 · 黄). 不明 = 값 없음 (前回 있음) · 후보 고르기 · 2 회 판독 다름 · 출처 不一致 / 마스터 다름 (前回 와 같으면 確定) · L/C 근거 없이 前回 와 다름 · PO 毎回変わる · Trade Term 계약과 다름 · 부킹 POD 다름 (항구 별명 `V38.PORT_SYN` · `portSyn`) · 공장 · 라이선스 번호 · HS 마스터 공백. Trade Term = 같으면 確定 (v0.33 「늘 要確認」 없앰). **실명 (바이어 · 乙仲) 을 별명 표에 넣지 말 것** (v07 시험).
  - N76 Notify = 46A (`notify46` · `siNotify38` · `siRecommend` 끝) — explicit = 46A 주소 · NOTIFY APPLICANT = :50 · 지시 없음 = 前回 → 없으면 不明 · v0.37 R6 (빈칸 = :50) 없앰.
  - N77 HS = 販売明細 GRADE → `master_hscode` (6 자리) · 모양 = L/C 45A/46A → 같은 GRADE 前回 S/I → 아무 前回 (`siHs38` · `hsFmt`) · L/C 분류 다름 / 마스터 공백 / GRADE 모름 = 不明 · 본문의 다른 분류 숫자 = GRADE 1 개면 고침 · 여럿이면 不明. 마스터를 못 읽으면 아무것도 안 함. U5 = 前回 S/I 에 없는 품목 → 3 개월 S/I 명세 (같은 바이어 → 다른 바이어 · `u5Items`).
  - 37-Q4 「L/C の文言で直す」 = `payDeadline37` 모양. 37-Q6 画像 L/C = `lcReadNow` 에서 a1 `transcribeImageLc` 2 회 → `_text` (비교 = 본문 `lcBodyKey`) · S/I 추천은 `_text` 를 읽어 `lcMtText` (MT `:45A:` → 통지서 모양) 로.
  - 학습 (N79) = `doc_tool/si_learn/{yyyymm}/{契約}_{UTC}[_post].json` (1 건 = 새 파일 · `si_learn/1`) — L1 「COMPASS に書き込む」 뒤 (`siExecute` 를 밖에서 감쌈 → 다시 읽어 등록된 칸만) · 등록 뒤 COMPASS 에서 고친 칸 = 今の S/I 를 읽을 때 (`learnPostCheck`) · L2 표기 차이 · L/C 원문 값을 L/C 에 없는 값으로 = 안 배움 (다음 不明) · L3 같은 바이어 · (L/C) 같은 은행 · 같은 칸 · 같은 방향 2 계약 = 규칙 (確定 「学習」) · L4 a1 입력 `r2Extra.learn` (5 개) · L5 ⚙ 「学習した規則」 切 / 削除 = `si_learn/_off/` 새 파일 · L6 관리자 월별 비율.

- **v0.39 (지시서 `THOR_39_지시서_D00_書類ツールv0.39` · 묶음 v0.61 N85 ~ N88)** — 낱말 · 표 = doc-core `DOC.V39`. **지금 bl 엔진 판정 · 직원 화면 · 次にやること · 下書き · 訂正依頼 문 · 쓰기 경로 변화 0** (`tests/v39.js` 가 v0.38 `cd44605` 와 함수 단위로 비교).
  - ★ B/L 「필수 문구 체크리스트」 (試験 · **관리자만**) — 만들기 `DOC.blkList` (C1 L/C 46A B/L 조항 · 47A 「ALL DOCUMENTS / B/L 에 …」 (L/C 번호 · 일자 · IMPORT LICENCE · HS · TAX ID) · S/I B/L 칸 (bl_text1 · 2) 의 L/C 에 있는 줄 / C2 COMPASS 본선 (항차 뺌) · BKG · POL · POD · 컨테이너 · 씰 · 포장 수 (합계 또는 컨테이너마다) · 중량 · 컨테이너 수 / C3 FREIGHT COLLECT · ON DECK (약관 제외) · 하자 문구 · 45ft / C4 Consignee · Notify 칸 / C5 원본 On Board 날짜 ≤ 44C · 통수 · 최종 Draft 와 달라진 곳) → 찾기 `DOC.blkRun` (느슨한 = 낱말 순서 · 사이 30 낱말까지 · 「**」 이어짐 · 붙은 낱말 / 엄격 = 영숫자만 · FL ≠ FLOOR / 칸 = `blkBox` (칸 제목 아래 + 같은 수의 「*」 로 시작하는 이어짐) 안에 L/C 글의 부분이 다 있나 (순서 무관)).
  - 앱 `blCheckIv` (Invoice 폴더: Draft 판 · B/L 번호 이름의 PDF · `_SWB/_BL` · **TO BANK 안의 원본 B/L** (B/L 쪽만 · 글자 없으면 AI) · B/L 쪽 없는 PDF = 対象外) · `blChkAi` (✗ 필수 문구 · 스캔 → AI 2 회 · 인용을 기계로 확인 `blkAiCheck` · `blkQuoteOk`) · S/I 먼저 `blkRunSi` (N88 ② · ON BOARD · PREPAID 제외) · 화면 `blChkPanel` (B/L 탭 위 · `blChkAfter` = 열 때 자동) · 결과 `doc_tool/blcheck/{IV}_{UTC}.json` (`blChkSave` · 내용이 바뀔 때만).
  - Part ⑤ (N88 ①) `siConsignee39` — S/I Consignee = 46A 글 (`lcConsignee46` · CONSIGNEE AND NOTIFY / MADE OUT TO ORDER OF / CONSIGNED TO) · 이미 들어 있음 (「**」 로 나눈 것도) = 確定 · 몇 낱말만 다름 = 그 낱말만 L/C 로 (`tokFix` · 줄 · 「**」 그대로) · 모양이 아주 다름 = 不明 + 후보 · 「TO ORDER OF APPLICANT」 · 「APPLICANT AS FOLLOWING FORMAT」 = 그대로. N76 Notify 비교도 영숫자 그대로 (FL ≠ FLOOR).

- **v0.40 (지시서 `THOR_40_지시서_D00_書類ツールv0.40` · 이어진 체크리스트 · ACL 단계 · B/L 체크 직원 화면 · OBL)** — 낱말 · 표 = doc-core `DOC.V40` (鎖) · `DOC.V40A` (ACL) · `V40B` (B/L 欄). **S/I · 자동 저장 · 기한 · 메일 문구 (ACL 訂正 형식 외) · 쓰기 함수 (`siWrite` · `dvWrite` · `guardSave` · `guardPortal` · `guardMail` …) 변화 0** (`tests/v40.js` 가 v0.39 `2dcb345` 와 함수 단위로 비교).
  - ① 鎖 = `doc_tool/chain/{IV}.json` (行 = L/C 요구 · S/I 문 · COMPASS 값 · 항목 ID 고정 `chainKey` / 段階 열 si · acl · draft@{版} · obl — ins · fd 는 다음 판) · `chainApply` = 그 段階 열만 · 내용이 바뀔 때만 새 판 · 옛 판 = `chain/_old/` · eTag (`chainUpdate` · 412 → 다시 읽고 1 번) · 문지기 `guardChain` (`save.chain` · If-Match 만 덮어쓰기). 탭 「チェックの流れ」 (`flowTabHtml` · ✗ 빨강 / △ 노랑 / ✓ · 「直った」 「また違う」 = `chainFlow`).
  - ② ACL: 乙仲 「本登録済み」 메일 = ACL 끝 (`honOtsu` · `HON_DONE_RE`) · 「本登録依頼メールなし」 (`noReq` · 乙仲 답장 제목에 `本登録依頼` 가 있으면 안 띄움 · **로그인한 사람의 메일함만** 보므로 담당 메일함의 依頼 는 모름) · ⚙ 관리자 「担当別」 (`noReqModal`) · CUT (`cutStage`): 당일 = 맨 위 · 18:00 뒤 빨강 / CUT+1 = 그대로 / CUT+2 부터 = 下書き · 할 일 0 · 「CUT 経過 · ACL 未確認」 · 後の段階 (`aclLater`) 로 済 = CUT · 「後の書類が先」 표시 0. 자동 下書き (`aclAutoDraftRun` · 그 Invoice 의 담당만 · 같은 ACL 두 번 0 · 1 번에 5 · 인사 모르면 안 만듦 · 스위치 `doc_tool_acl_autodraft_v40`). 「このまま本登録依頼」 (이유) · 학습 `doc_tool/acl_allow/` (같은 乙仲 · 칸 · 모양 2 번 = 相違 아님 · 숫자는 안 배움). 訂正 형식 `aclFixLines` — 「（現在）」 / 빈 줄 / 「（訂正）」 · 바뀐 낱말만 빨강 (`markFix` = 전역 맞춤 `gAlign` · NO441 = NO 441 은 같음) · 다른 줄만 · **줄 나눔이 다르면 칸 전체 1 쌍**. To = 乙仲 · 船社 만 · 사내 = CC (`toOutsideOnly`) · 送信専用 (no-reply) 주소 = To 에서 뺌 + 안내 (`noReplyDrop`). 確認 창 = 본문 15 줄 이상 + 見本 (`#dtMdPrev` = `mailHtml` · **`.md-prev` 는 `flex:0 0 auto`** — 상자가 flex 열이라 안 그러면 1 줄로 줄어듦).
  - ③ B/L 체크 = 직원 화면 (B/L 탭 위 · Draft 저장 / 새로 고침 때 자동 `blChkAutoRun` · 1 번에 10 · 스위치 `doc_tool_blchk_auto_v40`) · ✗ 빨강 / △ 표현만 (`blkMinor` · FL ↔ FLOOR 는 S/I 도 FL 일 때만 · N89) · 칸의 이어짐 (印 ** · *2 · CN> · NP> · 印 없이 다른 곳 = `blkOutside` · N90) · ✗ → 선사 訂正依頼 下書き (`blChkMailBody` · 빠진 부분마다 가장 가까운 줄만 `blFixParts`) · Maersk = 표시만 · 옛 엔진 = 「参考（旧照合）」 접기.
  - ④ OBL チェック 버튼 (B/L 탭 · FD 탭 · `oblRun`) = TO BANK / FD 의 B/L 쪽 (AI) ↔ 최종 Draft · 수량 (포장 수 · 중량 · 컨테이너 수) 제외 · 鎖 obl 열.
  - 시험 `fake.js` = 자동 기능 두 스위치 기본 切 (`opt.blchk` · `opt.acldraft`).

- **v0.41 (지시서 `THOR_41_지시서_D00_書類ツールv0.41` · N94 · N96 ~ N100)** — 낱말 · 표 = doc-core `DOC.V41` (+ `V41_DOCS`). **S/I · ACL · B/L · OBL 판정 · 쓰기 함수 · 자동 저장 · 기한 변화 0** (`tests/v41.js` 가 v0.40 `52f8ed3` 와 함수 단위 비교 · 바뀐 함수 9 = 門番 1 줄 · 탭 연결 · lc_read/2 읽기 · L/C 읽은 뒤 요건).
  - ★ L/C 「書類別の要件」 (`doc_requirements` · `lc_req/1`) = CONTRACT_SEND `tools/lc_req_lib.mjs` (커밋 + sha256 고정 `LC_REQ` · `loadLcReq`) — 判読 의 머리 (lc_text 의 모든 태그) + 보관소 46A/47A (Amend 반영) → 조항 전부 → 요건 줄 (규칙 = 11/23 fd_full `req_build` 이식 · 45A · 태그 표 · 남은 것만 AI 2 회 · 2 회 서류가 다르면 不明) → 서류별 (47A 「全書類」 = 그 L/C 의 서류로 펼치고 예외 제외) → **配分率 100 % (未配分 0) 이어야 끝**.
  - 읽는 곳 `reqLoad` = `_READ/{契約}.json` 의 `doc_requirements` (lc_read/2) → 없으면 **試験 置き場 `doc_tool/lc_req/{契約}_{UTC}.json`** (가장 새 것 · 「試験（_READ にはまだ入れていません）」). `_READ` 의 schema 는 `V41.READ_OK` (lc_read/1 · /2 둘 다 읽음). **`_READ` 에 doc_requirements 를 쓰는 코드 0 (형님 확인 전)** — 새 L/C 를 읽으면 (`lcReadNow`) 요건도 만들어 試験 置き場 에 (`reqBuildFor` · 새 파일만).
  - R4 직원 확인 = S/I 탭 아래 「書類別の要件」 (`reqHtml` · `reqBind`) — 행마다 OK / 直す (이유 · 값) → `doc_tool/lc_req_notes/{契約}_{UTC}_{rand}.json` (`reqNoteSave` · 1 회 = 1 파일 · 판독 덮어쓰기 0) · `DOC.reqNoteCheck` = 직원의 값이 L/C 글자 (또는 그 행의 인용) 에 없으면 「L/C 原文と違う（反映しません）」 · 같은 L/C 의 모든 Invoice 에 1 번. 문지기 `guardReq` (정해진 이름만).
  - R7 「チェックの流れ」 = 첫 열 「L/C 要件」 (`flowReqAdd` · 화면의 鎖 에 더하기만 · `DOC.chainReqItems`).
  - 보험 탭 (`insTabHtml` · `insTabAfter` · `insRender` · `DOC.insPlan`) = D-04 保険入力支援 (SI_COMPASS) **v1.8 (`024a738` · 8/7)** 의 나라 자동 판별 (`insCountry`) · 나라 기본값 (`insDefaults` — 한국 ICC C · A 면 LAND · 베트남 / 인니 A · LAND · 태국 C · Thence = POD) · 대리점 VIETNAM · THAILAND · INDONESIA · ICC(C) 제외 조건 없음 · JPY (`insFmt`) · L/C/PO/VO 중복 방지 + **v2.2 · v2.3** (다품목 TOTAL · POD 후보 `insPodPick` · 품명 없음 目印 · L/C 없음 안내 · 다시 검색 = Invoice 마다 새로). L/C 보험 조항 → 신청 화면 칸 대응표 (`INS_FIELD` · Conditions = 固定文 + L/C 원문 차이 · 付保率 · Claim payable at · 申請時に依頼 (대리점 = Goods 에 주소 0) · 書類で対応 (통수 · BLANK ENDORSED)) · Goods = 품목 + 요건 표가 보험증에 요구하는 값 (L/C 글자 · AI 설명문 아님 · 「保険証は除く」 = 안 넣음) + 전용 칸 없는 L/C 문언 + **46A 보험 조항에서 어느 행에도 안 된 문언 = Goods 에 원문 그대로 + 確認** (L/C 문언을 떨어뜨리지 않음) · 1 字 씩 떨어진 판독 (`I N S U R …`) = 경고.
  - 상태 = 確定 / 不明 (이유) 둘 · 콧피 버튼 · 鎖 `ins` 열 (B/L 자동 스위치가 켜져 있을 때).

- **v0.42 (지시서 `THOR_42_지시서_D00_書類ツールv0.42` · N101 ~ N108)** — 낱말 · 표 = doc-core `DOC.V42` (+ `CERT_KINDS`). **쓰기 함수 (`siWrite` · `dvWrite` · `guard*` · `spPut` · `chainUpdate` · `oblRun` · `reqNoteSave` …) · S/I · 기한 · 자동 저장 · 메일 문구 변화 0** (`tests/v42.js` 가 v0.41 `06482b1` 와 함수 단위 비교 · v38 ~ v41 시험은 이제 **자기 판의 커밋** 과 비교 — 뒤 판의 변화는 뒤 판의 시험).
  - ★ `_READ` = **lc_read/2** (lc_read/1 + `doc_requirements` (lc_req/1 · `bl_form` 포함)) — 137 계약은 토르_42 가 반영 (옛 판 `_old/{契約}_v{n}.json` · eTag). **ACL · B/L 엔진 (고정판) 은 schema `lc_read/1` 만 읽는다** → `DOC.lcForEngine` (같은 내용 · schema 만 1 · `read_schema:'lc_read/2'`) 를 L/C 읽는 3 곳 (`aclFetchCompass` · `blCheckIv` · `readLcJson`) 에서. **acl_bench · bl_bench 시험 화면 (bench) 의 L/C 로더는 아직 lc_read/1 만** (다음 엔진 판에서).
  - W3 `reqLoad` = `_READ` 의 `doc_requirements` 먼저 · 置き場 (`doc_tool/lc_req/`) = 없을 때만 · 「試験」 표시 없음. W4 `lcReadNow` = 판독 → `reqMake` (규칙 + 남은 것만 AI 2 회 · 置き場 에 안 씀) → `fin.doc_requirements` · `schema='lc_read/2'` → `_READ` (eTag · `_old` · `.md` = 판독 md + `reqMd`) · 같은 내용 = `DOC.lcSameKey` (요건의 built_at · source 무시).
  - B/L 의 형태 (N101) = `doc_requirements.bl_form` (lc_req_lib v1.1 `blForm`): `blFormBadge` 「L/C: OBL (3/3)」 (U4 · 「チェックの流れ」 · B/L 탭 머리 = `blFormLine`) · `blCheckMode` 버튼 = OBL チェック / SWB チェック / Surrender 確認 (U2 · `oblHtml`) · `blFormCount` (U3 · B/L 체크 `norig` = OBL 원본 n · SWB / Surrendered = 원본 항목 없음) · `blFormWarn` + `blIssuedKind` (U1 · 발행된 B/L 이름 `_SWB` · `_OBL` · `_SURRENDER` ↔ L/C 다르면 ⚠ · B/L 依頼 · SWB · Draft 의 やること 줄 `blFormTodo`). 不明 = ⚠ 안 냄. **COMPASS 에는 B/L 종류 칸이 없다** (590 표 확인 · `obl_then_swb` = 마스터 · RA · DD 만).
  - Part ⑤: Q-HS `hsStrict` (L/C 자릿수 그대로 · 모자람 = ✗ · B/L 체크 `hsno` = strict 그대로) · Q-INS `insPlan` Goods = L/C 번호 (+ DATED) · PO 늘 (참고 줄 `ref:lcno`) · L/C 가 保険証 제외 (`insLcExcluded` · 47A) = 안 넣음 · 학습 규칙 자리 `insDrop` (`ctx.dropRules` · 지금 0 건 · 읽는 코드 다음 판) · `ICC_MAIN` 「CLAUSES: ALL RISKS」 = A · Q-HON `loadHon` 이 To · CC 를 읽어 `noRcp` (`honRcp`) → 본인 화면 ACL 「rcp@ CC なし」 · ⚙ 관리자 목록 2 개 (`noReqModal`) · 「本登録依頼メールなし」 판정 그대로 · Q-SP `spaceOnly` (영숫자 같고 공백만 다름 = △ 「表記: 空白」 — 欄 · 全文 · **붙은 낱말 `EMAILOLS` 도 (v0.39 의 「붙은 낱말 = 같음」 을 바꿈)** · 「最終 Draft と違う」 = 최종판 △ 뒤 ✗ 도) · Q-CERT `CERT_KINDS` 7 (QQ · CO · BENE 船積通知 · BENE 書類送付 · BENE 写真 · Free Time · その他 · RR 제외) · `certKind` (발행자 = 당사 · 7 종 밖 = NEW 「新しい種類 — 確認」 · 제3자 = THIRD 「第三者書類 — 手配が必要（発行者 …）」) · `certDraft` (공통 틀 + L/C 문구) · 「書類別の要件」 아래 표 (`certHtml`). 마스터 파일 = SharePoint `MASTER/master_certificate.json` (토르_42 새 파일 · 이 TOOL 은 아직 코드 표를 씀). D-03 생성 연결 = 다음 판.
- **v0.43 (지시서 `THOR_43_지시서_D00_書類ツールv0.43` · N93 · N95 · N98)** — 낱말 · 표 = doc-core `DOC.V43`. **쓰기 함수 · S/I · 기한 · 자동 저장 · 메일 문구 · `_READ` 변화 0** (`tests/v43.js` 가 v0.42 `88be71f` 와 함수 단위 비교 · 바뀐 함수 = `renderIv` · `fdTabHtml` · `flowTabHtml` · `blChkAi` · `blCheckIv` · `blChkFiles` 만).
  - FD チェック (Part ①) = FD 탭의 버튼 (`fdcRun` · **자동 0** · 쓰는 곳 = 鎖 `fd` 열 `chainUpdate` 하나). 대상 `{IV}_FD.pdf` → 없으면 TO BANK. 頁 종류 = 글자 (`fdcPageType`) → 스캔이면 TO BANK AI 판별 저장본. 스캔 FD 의 당사 서류 글자 = `{IV}_FD_DATA.pdf` → `{IV}_.pdf` → DRAFT DOC · 다 없으면 「スキャン (目で確認)」.
    ① B/L = OBL / SWB チェック 결과 그대로 (없으면 `oblRun`). ② 保険証 = `fdInsAi` + `insMerge` (2 회 판독) → `fdcIns` (D-01 CHECK-34 ~ 42C 를 코드 규칙으로 · INS34 ~ INS42C) + `INSPLAN` (보험 탭 추천 `insPlan` 과 차이). ③ `fdcCross` 당사 서류 (COMPASS) ↔ IV · PL · B/L · 保険証 (본선 · 積地 · 揚地 · 品名 ≤ 25 자 · 컨테이너 · 실 · L/C 번호 (保険証 은 47A 「全書類に L/C 番号」 일 때만) · 梱包数 · 総重量 KG/MT · HS = L/C 후보 중 하나 · 자릿수 그대로). ④ `fdcDocReq` 요건 표 문구 (has_text · value · 「相違」 만 · 수량 · 단가 · 금액 · 32B · 39A · tolerance · trade_term 제외 · AI 행은 L/C 글자에 있는 기대만 · 공백만 다름 = △). ⑤ `fdcCounts` 통수 = 표시만 (판정 0 · B/L ANY = 한 줄 「または」). 요약 `fdcSumText` 「必須 n 中 n ✓ · ✗ k · △ m」.
  - B/L 체크 정밀도 (Part ② M3 · M4): 스캔 AI 인용에도 글자 Draft 와 같은 「表現だけ」 「空白だけ」 = △ (`blkAiMinor`) · L/C 「HEX」 = `#` 구분 (SWIFT · `V43.HEX`) · 「ADD: SEE / AS PER FIELD 47A」 = 부분 아님 (`V43.SEE47A`) · B/L 아닌 PDF (`PO(` 픽업 오더 · FREE TIME CERT · 訂正依頼) 는 Draft 후보에서 뺌 (`V43.NOT_BL`) · 위치 없는 C1 (S/I 행) 이 다른 항목의 AI 인용에 있으면 ✓ (2 회) / △ (1 회 · `blkOtherQuote`) · AI 프롬프트에 「B/L 의 ATTACHED LIST / RIDER」 포함. **11TH FL ↔ FLOOR (N89) 는 그대로.**
  - 측정 하네스 = 작업 폴더 `h/m43.cjs` (mode all · 쓰기는 Anthropic 외 전부 막음) · 결과 = Drive `(2026-11-29)THOR_43_run/`.

- **v0.44 (지시서 `THOR_44_지시서_D00_書類ツールv0.44` · N109 ~ N115 · 리나이 T1 ~ T5)** — 낱말 · 표 = doc-core `DOC.V44`. `tests/v44.js` 가 v0.43 `211ce09` 와 함수 단위 비교 (쓰기 함수 = `spPut` 에 learn 의 eTag 덮어쓰기 한 곳 · `guardOut` 에 `guardLearn` 만).
  - J1 (N109) `lcNameSub` — 요구 문구의 「APPLICANT」 = :50 회사 이름 · 「BENEFICIARY」 = :59 (L/C 글자 없으면 `_READ` applicant.name) · B/L 에 낱말 「APPLICANT」 그대로 = ✗ (`blkV44` 가 이유). Consignee 앞의 「MADE OUT / CONSIGNED」 는 뗌. S/I 추천 (`siConsignee39`) · FD チェック 문구 (`fdcDocReq`) 도 같음.
  - J2 (N110) `fdc42A` — 보험 Sailing = B/L On Board ✓ · Invoice ≤ B/L ✓ · 보험 > B/L = ✗ (UCP 28(e)) · 보험 < B/L = △ (ON OR ABOUT).
  - J3 (N111) S/I 줄 — 번호 줄 (`siNumVals` · ORDER · CONTRACT · PO · REF · HS …) = 번호만 엄격 · FREE TIME 문장 = 없으면 △ 「船社が記載しないことあり」 · L/C 의 B/L 조항 (46A B/L · 47A B/L/全書類 · Consignee · Notify) 에 없는 줄 = △ · 있는 줄 = ✗ 그대로. 번호 줄은 번호가 L/C 에 있으면 대상.
  - J4 (N112) · J5 (N113) = 변화 없음 (✗ 그대로 · 시험만). J6 (N114) `blTextKind` · `blkForm` — 실제 B/L 형태 (파일 이름 · 글자) 가 `bl_form` (確定) 과 다르면 ✗ (예외 0). 옛 이름 `{IV}_DR` · `{IV}_DR REV[n]` 도 Draft 판 (`V44.DR_RE`).
  - T4 별지 AI (`blChkAtt`) — 스캔 B/L 에 ✗ 남은 C1 만 · 1 번째 답의 `_pages` (B/L 쪽 · 별지 쪽) 최대 4 쪽 그림 · 2 회 · 비용 `rec.ai.att`.
  - L1 · L2 (N115) — 보험 탭 「外す」 (`doc_tool/ins_drop.json` · eTag · 옛 판 `doc_tool/_old/`) · 요건 화면 「マスターに追加」 (`MASTER/master_certificate.json` · `LEENAI.master.upsert` · 옛 판 `_old/`) · 기록 `doc_tool/learn/{UTC}_{종류}_xxxx.json` (새 파일만) · **서류 담당 누구나** · 관리자 = 今日やること 「学習した規則 (n)」 · ⚙ 설정 · 되돌리기 (外す 끔 · 증명서 状態 取消).
- **v0.45 (지시서 `THOR_45_지시서_D00_書類ツールv0.45` · N116 ~ N120)** — 낱말 · 표 = doc-core `DOC.V45`. `tests/v45.js` 가 v0.44 `098f4b0` 와 함수 비교 (쓰기 함수 변화 0).
  - K1 (N117) `lcDirective` — L/C 지시 문장 (SPECIFYING / SHOWING / INDICATING / STATING (THE) APPLICANT AS NOTIFY PARTY / CONSIGNEE (WITH …) · NOTIFY (THE) APPLICANT (WITH FULL NAME AND ADDRESS · IN …)) → :50 (:59) 이름 · 주소 + 지시된 값 (숫자 있는 TEL · FAX · TAX ID …) 을 그 칸에서 찾음 · 지시 낱말은 안 찾음 · 값 없는 지시 (「TAX CODE … DEPOSIT NUMBER」) = 안 찾음 · 다른 이름이 남으면 지시 문장 아님 · 「INDICATING THE CREDIT NUMBER」 (46A B/L 조항) = L/C 번호 항목.
  - K2 (N118) `siConsignee39` — L/C 가 「TO THE ORDER」 면 S/I Consignee 도 THE 까지 (前回 「TO ORDER」 여도) · L/C 가 「TO ORDER」 면 그대로 · B/L 체크 THE 차이 = △ (그대로).
  - K3 (N119) `aclBlKind` · `aclFormItem` — ACL (D/R) 글자 (SURRENDER · TELEX RELEASE · SEA WAYBILL) · 원본 통수 → 형태 ↔ L/C `bl_form` (確定) · 다르면 ACL 相違 (`key:'blform'` · 鎖 = B/L 체크와 같은 줄 · 訂正依頼 下書き 「B/L TYPE」).
  - K4 보험 날짜 < B/L = ✓ (UCP 28(e)). K5 (N120) S/I 추천 — L/C 계약은 前回 로 確定 0 (`siState38` sameP) · 출처 표시 「前回（参考）」 · L/C 근거 + 前回 와 다름 = 「L/C どおり」 (`lcBasisMix` lcRef · 노랑 아님).
  - T6 측정 (최근 110 IV) 에서 고침: B/L 찾기 — L/C 의 「X(AT)Y」 = B/L 의 「X@Y」 (`bkAt` · 찾는 말 쪽만 · SWIFT 는 @ 없음) · 「###」 = 「**」 와 같은 선사 이어짐 표시 (`blkDoc`) · ACL 이 OTHER / SCAN 양식 (AI 판독) 이어도 글자층이 있으면 K3 B/L 형태는 글자로 (D/R 의 「SURRENDERED」).
- **v0.46 (지시서 `THOR_46_지시서_D00_書類ツールv0.46` · N121 · N122 + 리나이)** — 낱말 · 표 = doc-core `DOC.V46`. `tests/v46.js` 가 v0.45 `b4b3f89` 와 함수 비교 (쓰기 함수 변화 0 · `blChkAi` = `blkV46` 한 줄만).
  - P1 (N121) 순서 다름 = ✗ 「順番が L/C と違う」 — 欄 의 부분이 다 있어도 L/C 순서가 아니면 (`partsInOrder` · 예전 = ✓ + 注) · 한 부분 안의 같은 낱말 · 다른 순서 (`sameWordsOrder`) · AI 인용도 (`blkQuoteOk` · `blkAiCheck`) · 사이에 다른 말만 = ✓ (注 `V46.GAP`) · 쉼표 · 마침표 · 띄어쓰기 = 그대로.
  - P2 (N122) L/C 요구 문구의 라벨 (TAX ID: · TEL: · FAX: · NPWP · MST · EMAIL · ATTN) 빠짐 = ✗ 「ラベルがない（…）」 (`labelMiss`) · 47A `taxid` 항목 = 라벨까지 · N111 「번호만」 = L/C 가 B/L 에 요구 안 한 S/I 줄만 (`RQ`) · FD チェック 書類 이유도 (`missWhy`).
  - P3 「#SECURITY DEPOSIT NUMBER#」 자리 = 앞뒤 부분 사이에 숫자 3 자 이상 = ✓ · 없으면 원본 ✗ 「番号の所（…）に番号がない」 / **Draft = △ 「番号待ち」** (Deposit 번호는 첫 Draft 뒤에 옴 · `blkList` 가 Draft 칸 항목에 `draft:true`) (`phCheck`).
  - 「###」 = 칸 이어짐 (**) 의 끝 (`blkBox` · `blkOutside` 의 멈춤 표시) — v0.45 는 찾는 말에만 넣어 실제 글자층에서는 ✗ 가 남았음 (Consignee 「**」 뒤 Notify 「###」).
  - P4 C2 (COMPASS 값) ✗ = △ 「確認（COMPASS と違う）」 · 봉인 앞 선사 접두어 (ML …) = 같은 것 (남은 쪽도 글자로 시작할 때만 · JPE↔JPF 는 △) (`blkV46` · `blkRun` 끝과 AI 뒤 `blChkAi` 두 곳).
  - ACL 訂正依頼 下書き: `aclTidy` (aclCompareOne 끝) = 両方 空 → READ_CHECK · 船社の決まり文句 (SHIPPER'S LOAD & COUNT · SAID TO CONTAIN) 만 다름 → MATCH · 原本 「(3 ORIGINALS …)」 = 3 · `fixRowOk` = 前 = 後 · 両方 空 → 뺌 · 記号 만 남음 / AI 判読 様式 의 지우기 → 「不明 — 目で確認」 (下書き 0 · 경고) · 訂正 줄이 0 이면 type `check` (下書き 없음 · S/I ↔ L/C 차이만인 경우도 — v0.45 는 인사만 있는 빈 下書き).
- **v0.47.2 (릴레이 R2A · 형님 실화면 「S/I 推薦 前回 칸 전부 (なし)」)** — 낱말 = doc-core `DOC.V472`. `tests/v472.js` 가 v0.47.1 `899b796` 와 함수 비교 (바뀐 함수 = `siState38` · `siTabHtml` · `siTabAfter` · 더한 함수 = `siRecKind` · `siRecOld` · 쓰기 함수 · `siRun` · `siLoadSaved` 변화 0).
  - v0.38 전에 저장한 추천 (`si_rec/` · `prevSi` · `prevDet` · L/C 는 `firstBank` 없음) = `DOC.siRecOld` → T/T · 仮 S/I = 탭을 열면 `siRun` 으로 다시 만듦 (AI 0 · 새 파일 · 옛 파일 그대로 · 「古い推薦を作り直しました（v0.NN → v0.47.x）」) · L/C = 노란 띠 + 「推薦を作り直す」 (AI 비용 → 자동 0) · 옛 것인 동안 「COMPASS に書き込む」 꺼짐 (버튼 조건만).
  - `siState38`: flag 가 「要確認」 으로 시작 = 不明 (이유 = flag) — 단 v0.38 N75 가 確定 으로 둔 꼴 (`V472.FLAG_KEEP_RE` · PO = 契約番号 · T/T なので空欄 · 前回 n 件のみ · 最近 3 件で違う · L/C で確定) 은 그대로.
- **v0.47.3 (릴레이 R2B · 결정 #10 ~ #12)** — 낱말 = doc-core `DOC.V473`. `tests/v473.js` 가 v0.47.2 `093ad84` 와 함수 비교 (쓰기 함수 · guard* · `saveLog` · `lcSaveDo` 변화 0).
  - 保険 탭: 明細 = 모든 S/I (sino 순 · 앞 줄 品名 빔 → 뒤 줄 · D-04 v2.2 · `DOC.insItems`) · CIF 자동 = Σ round(N/W MT × 販売明細 단가 (없으면 S/I 明細 단가), 2) (`DOC.insCif` · 단가 없는 줄 1 개라도 = 0 = 不明 · `insPrices` GET 만) · 손으로 고침 가능 · T/T · D/P = 회색 안내 (`insPlan` 의 `info`) · Sailing 年月日 그대로.
  - 自動更新 때 Pages `index.html` 끝 16 KB 의 판 (`verCheck` · no-store · 실패 = 조용히) → 다르면 맨 위 띠 (`#dtNewVer` · 닫기 = `doc_tool_newver_v473`) · 새 화면 관리자 担当 = 「自分（管理者 = 全員）」 · S/I 作成 (T/T) CUT 없음 = 「期限なし（CUT 未定）」 (판정 · 색 띠 그대로 · 칩만 회색 `noCut`).
  - D-01 (`D-01-LC_FD_CHECKER` 맨 위 · `履歴/LC_JSON`) 이름 목록 (`loadD01` · 15 분) → `_READ` · `古紙/LC/{年}` 에 없는 L/C 계약 = L/C 칩 確認 (노랑) 「L/C 着（D-01 で読んだ …）」 + 契約 화면 次にやること (期限なし) · FD 끝 계약 제외 · L/C 도착 판정 · S/I 에는 안 씀.
  - 保存の入口: 스캔 L/C 이름이 案 (NHÁP · DRAFT · DRF · 草案 · 案) = 「L/C 案（ドラフト）です — 保存しない」 먼저 · 같은 날 · 이름 · 크기 첨부 = 1 줄 (`saveDupMerge` · 「保存しない」 · 「いいえ」 = 묶은 것도 기록) · 保存済み L/C 와 中身 다름 = 「この L/C（…）は保存済みです…」 + 「見比べる」 (`saveCompare` · 읽기만) · 화면 글자 「形さん」 → 「管理者」.
  - S/I 推薦 (N126): 「最近 3 件で違う」 = 不明 · 「前回 n 件のみ」 = 確定 · T/T Trade Term 前回 글이 계약 조건보다 길면 = 不明 「今回の契約: … — 前回の文言でよいか確認」.
- **v0.47.4 (릴레이 R2C · 결정 #13 · 형님 「한 화면에 읽히게 · 모든 화면」)** — 낱말 = doc-core `DOC.V474`. **표시만** — 판정 · 요구사항 표 · 鎖 (`chainReqItems` 저장 꼴) · 쓰기 함수 (`reqNoteSave` · `saveDo` · `lcSaveDo` · `spPut` · guard* …) 변화 0 (`tests/v474.js` 가 v0.47.3 `5eee2d4` 와 함수 비교).
  - 화면 기준 K1 ~ K6 (가로 넘침 0 · 할 일 첫 화면 · JSON / 내부 글자 0 · 일본어 · 되풀이 0 · 12 px 이상) — 릴레이 `relay/tools/screens/screens.js` (Chromium 1920×1080 · 가짜 세계) + `verify_round` 「screens」 가 화면 라운드마다 잼. **`.dt-t td` 는 nowrap** — 긴 원문 칸은 `white-space:normal` (요구사항 표 `.v41-t` = 가로 5,956 px 원인). 글자 12 px 미만 0 (CSS · 화면 HTML 의 `font-size:9 ~ 11.5px` → 12px).
  - S/I 탭 L/C: ① `lcPoints` 「この L/C の要点」 (번호 · 금액 ± 허용 · 기한 · 항구 · B/L の形 · 서류 · 통수 · Consignee / Notify · 47A) ② `reqNeed` 「確認が必要な行」 (不明 만 · OK / 直す) ③ 「この L/C の読み取りで OK」 (`dtReqLcOk` · 남은 줄 전부 OK 1 번 = 지금의 `reqNoteSave` · 不明 남으면 끔 · 끝 = 「読み取り OK（누가 · 언제）」 `reqLcOk`) · 전체 표 = 관리자 「詳細」 (접힘 · `reqView` = 全書類 1 번 · 期待 = `reqExpJa`). 직원 = 증명서 표는 NEW / THIRD 가 있을 때만.
  - S/I 추천 = `siMergeRows` (sino 같은 값 · 前回 · 今の COMPASS · 상태 같음 = 1 줄 「sino 1 · 2」 · 입력 `data-sns` = 두 sino 모두 · 工場 후보 줄 = 따로) · 왼쪽 목록 0 건 = 180 px (`v474-noside`) · 문서 보기 서류 없음 = 240 px (`dv-empty`) · チェックの流れ 期待 = `wantJa`.
  - 保存の入口: 置いた 줄 = 결과가 무엇이든 (取消 제외) 열린 목록 맨 위 + 토스트 1 번 · L/C 重複 + `_READ` 있음 = `lcDupMsg` 「この L/C は保存済みです（日時 · 読み取り vN · S/I 推薦 あり/なし）」 + 「契約を開く（S/I）」 (`siRecHas` = si_rec 이름 목록만) · 글자 있는 PDF 라도 종류 「その他」 + 이름 `SCAN_NAME` = 「L/C ですか？」 (`otherLcAsk` · 이유 `V474.OTHER_WHY`) · 이름 GOC · GỐC · ORIGINAL · 原本 = 「正本らしい」 (`lcOrigNote`). `LC_HEAD` 그대로.
- **v0.48 (릴레이 R2 · R3 · 결정 #9 · 형님 「이건 바로 만들어줘」)** — 「AI相談」 (오른쪽 위 · Invoice 행 · B/L 체크 ✗ 행) = `_actions/ask/{日}/{ask_id}.json` (`askPut` · 문지기 `DOC.guardAsk` · 새 파일만) → RPA PC 의 ask 엔진 (레포 밖 · 1 분 · C-01 엔진 앱 · 쓰기 = `D-00/_actions/` 만) 이 `_actions/ask_reply/{id}.json` 에 답 · TOOL 은 AI 키 0.
  - R3: 「急ぎで依頼」 (오늘 안 · CUT 당일 · 화면 막힘) · 「改善依頼」 (1 일 이상) = 이유 1 줄 필수 → `_actions/urgent/{yyyymmdd}_{nnn}.json` · `_actions/improve/…` (`urgentPut` · `improvePut` · 문지기 `DOC.guardUrg` · 새 파일만 · 409 = 다음 번호) · 릴레이 runner 가 relay 로 가져감 (급한 라운드 = 자동 시작 0). 안내 「回答は 1〜5 分」 · 5 분 넘게 답 없음 = 「AI相談 停止中 — Teams で @LEENEAR_RPA D-00 へ」 (`DOC.V48R3`).
  - 쓰기 함수 = `askPut` · `urgentPut` · `improvePut` 만 새로 (`tests/v48.js` 가 v0.47.4 `60ddbd8` · wip/R2 `1198b02` 와 함수 비교 · `check.js` 쓰기 줄 = spPut 1 + 위 3).
- **v0.48.1 (릴레이 R4 · 결정 #13 K1~K6)** — AI相談 창 표시만: 「一緒に送る内容」 의 안쪽 이름 (next · why · cells …) → 일본어 見出し (`ASK_CARD_JA` · 보내는 JSON 그대로) · 「急ぎで依頼」 · 「改善依頼」 이유 칸 높이 34 px · 이유 없음 경고 = 빨강 (`urgOpen` 의 단추만 · `urgSend` · `urgentPut` · `improvePut` 그대로) · 이 파일 · `tests/v48.js` 의 글자 섞임 고침. 판정 · 저장 · AI 호출 · 쓰기 함수 변경 0.
- **v0.48.2 (릴레이 R9 · 결정 #16 「B」)** — ACL 自動 下書き (`aclAutoDraftRun`) 의 「担当の人だけ」 = 담당 **코드끼리** (`S.docStaff[IV 코드] === S.me.code` · 「自分の担当」 `visible` 과 같은 방식 · v0.40 ~ v0.48.1 은 코드 ↔ 일본어 이름 비교라 한 번도 안 만들어졌음) · **기본 = 끔** · 스위치 키 = `doc_tool_acl_autodraft_v482` (`'1'` 일 때만 켬 · 옛 키 `_v40` 은 읽지 않음) · 켜는 날 = 형님이 정함. 체크박스 (⚙ 관리자) 문구 · 자리 그대로. 시험 `tests/v482.js` · 옛 판 시험의 「문자 그대로」 비교는 `tests/r9.js` 로 이 바뀜만 되돌려 비교. 다른 쓰기 함수 변경 0.
- **v0.48.3 (릴레이 R13 · 管理者 설정 창)** — 긴 체크 줄 (`dtSvAuto` · `dtPtAuto`) 의 label 에 `.dt-chk` (`flex-wrap:nowrap` · 체크박스 `flex:none`) — 글이 체크박스 오른쪽에서 접힘. 배치 (CSS) 만 · 문구 · id · 저장 키 · 동작 · `.dt-row` · `dtSvTest` · `dtAclAuto` 변경 0. 시험 `tests/v483.js` · 옛 판 시험의 「문자 그대로」 비교는 `tests/r13.js` 로 이 바뀜만 되돌려 비교.
- **v0.48.4 (릴레이 R18 · 결정 #17 · #18 「C」)** — ACL 自動 下書き 스위치 (`dtAclAuto`) 를 ⚙ 설정 창의 「ETD の既定の範囲」 다음 (管理者 블록 위) 으로 옮김 · 보이는 사람 = 관리자 또는 담당 (`Object.values(S.docStaff).includes(S.me.code)` · 빈 코드 = 아님) · 補助 · 그 밖 직원 = 안 보임 · 제목 「ACL の下書き（自動）」 + `.dt-chk` 체크 1 줄 · 관리자 블록의 옛 label 지움 (id 1 개) · 켜면 저장 (`doc_tool_acl_autodraft_v482` · 그대로) + `aclAutoDraftRun()` 1 번 · 끔 = 저장만. 기본 끔 · `aclAutoOn` · `aclAutoDraftRun` · 쓰기 함수 변경 0. 시험 `tests/v484.js` · 옛 판 비교 = `tests/r18.js` (r13 이 먼저 거침).
- **v0.48.5 (릴레이 R21 · 직원 요청 REQ-5)** — 詳細画面 만: 왼쪽 목록 머리 밑 「印の順」 1 줄 (`.v8-side-k` 12 px · `v485Key` = `DOC.V28.ST_HEAD` · `LEGEND` 에서 만듦 · 契約 = `V485.CT_HEAD` L/C · S/I · 행의 印 도 같은 표) · 머리줄 `.v8-ph` · 탭 `.dt-tabs` · 목록 머리 `.v8-side-h` = `position:sticky` (`.dt-main.v8-split` 안만 · 목록 화면 영향 0) · 왼쪽 목록 top = LEENAI 머리띠 아래 · PDF 보기 `.dv` top = 띠 아래 (`.dv-left` stretch) · 높이 = `v20Fit()` (CSS 변수 `--ln-h` · `--v20-ph` · `--v20-tabs` · 머리 2 곳 끝 · 창 크기 · ResizeObserver) · 인쇄 = static. 판정 · 탭 순서 · 문구 · 쓰기 함수 변경 0. 시험 `tests/v485.js` · 옛 판 비교 = `tests/r21.js` (r18 이 먼저 거침).
- **v0.48.6 (릴레이 R22 · 결정 #19 「B」 · 직원 요청 REQ-6)** — B/L 체크 Consignee · Notify 의 「TO THE ORDER (OF)」 ↔ 「TO ORDER (OF)」 = **✗** (두 방향 · 전 = THE 빠짐 △ · 반대 방향 ✓) · 이유 `DOC.V486` 「L/C は …、B/L は …（THE が抜けています / 入っています · L/C 原文どおりではありません）」 · 판정 = `theDiff` 한 곳 (THE 유무만 다르고 THE 를 맞추면 略語 · 空白 밖은 같을 때) → `blkRun` (欄 · 欄 없는 様式) · `blkAiCheck` (AI 인용) · `blkAiMinor` (△ 안 줌) · `blkRunSi` (S/I 체크 · 문구 S/I) · `blkV46` (이유 그대로) · `ABBR` 에서 THE 항목 · `blkAiMinor` 의 `TOTHEORDEROF` 뺌. 다른 略語 (FL · NO · ST · CO · LTD …) · 空白 · N89 · S/I 추천 N118 (`siConsignee39`) · 쓰기 함수 변경 0 · 옛 저장본 (blcheck) 은 다시 열 때만 새 판정. 시험 `tests/v486.js` · 옛 판 비교 = `tests/r22.js` (r21 이 먼저 거침) · 뜻이 바뀐 옛 기대값 = v40 · v43 · v45 (THE = △ → ✗).
- **v0.48.7 (릴레이 R23 · 결정 #22)** — 保存の入口: **메일에서 온 L/C (案) 는 L/C 로 묻지도 · 저장도 · 판독도 하지 않음** → 対象外 (접힌 「済み」 안 · 문구 `DOC.V487.MSG` 「L/C の案（メール）— 保存しません。正本は銀行サイトからダウンロードして「置く」」) · L/C 正本 = 직원이 은행 사이트에서 받아 「置く」 것만 (#11). `saveProcess` 판단 분기만: ① `lcKind` = L/C (또는 「L/C の案」) ② 스캔 + 이름 LC (`lcScanAsk`) ③ 이름 `SCAN_NAME` · 中身 ACL / B/L 아님 · 종류 その他 또는 이름에 B/L · FRT MEMO 없는 「DRAFT」 (`mailLcName`) → 메일 (`row.src!=='置いた'`) 이면 `mailLcSkip`. 置いた = 그대로 (판독 · 「L/C ですか？」) · 메일 ACL · B/L · FD · TO BANK · IV · PL = 그대로 · 対象外 기록 (save_log) = 기존 규칙 (`saveRemember`). 쓰기 함수 변경 0. 시험 `tests/v487.js` · 옛 판 비교 = `tests/r23.js` (r22 가 먼저 거침).
- **v0.48.8 (릴레이 R24 · 직원 요청 REQ-5 다시 · 결정 #23)** — 詳細画面 왼쪽 목록 맨 위 (`.v8-side-h` sticky 안) 에 **칸 이름 줄** `.v8-side-hd` (`v488Head` · 행 `.v8-sr` 과 같은 grid `5px 42px minmax(0,1fr) auto` · 같은 안쪽 여백 · 테두리 · 앞 3 칸 비움 · 이름 칸 18px · 간격 3px · 12px) = `DOC.V488.SHORT` (通 · AC · BL · DE · 保 · RR · FD · title = `ST_HEAD` 원래 이름) · 契約 보드 = `V485.CT_HEAD` (L/C · S/I). 행: 셀 없음 = `''` 대신 보이지 않는 빈 칸 `V488B` (`.mk.sm.mk-blank` · 칸 밀림 0 · 계약 없는 契約 행도 2 칸). 설명 줄 `v485Key` = 기호 · 뜻만 (「印の順: …」 뺌 · 「相違・期限切れ」). 판정 · 쓰기 함수 변경 0. 시험 `tests/v488.js` · 옛 판 비교 = `tests/r24.js` (r23 이 먼저 거침 · v485 는 되돌린 html 을 임시 파일로 열어 봄).
## 6. 시작 · 끝 순서 (어느 PC 든)

1. Drive `LEENAI(CLAUDE)/1. THOR/THOR_작업현황.md` 를 **먼저 읽는다**. 다른 PC 가 「작업 중」 이면 **시작하지 않고 형님께 보고**.
2. 작업 현황에 「작업 중: {PC} · {시각} · {무엇}」 한 줄.
3. `git pull origin main` (없으면 `git clone https://github.com/MHLEE205/DOC_TOOL.git`) · `CONTRACT_SEND` 도 pull.
4. 작업 → `node tests/run_all.js` ALL PASS → 보안 grep.
5. 커밋 (`git -c user.name="THOR" -c user.email="…" commit` · 메시지 `[D-00] 書類ツール vX → vY — …`) → `git push origin main`.
6. Pages 크기 = raw 크기 확인 → Drive `D-00 D영역통합/DOC_TOOL_vX_Y.html` 사본 (이전 판은 `OLD-TOOL/`).
7. 보고서 (`D-00 D영역통합/(날짜)THOR_보고서_D00_書類ツール_…md`) · 작업 현황 「끝」 + HEAD.

원칙: **PC 에는 아무것도 남기지 않는다** — 코드 = GitHub · 지시서 · 보고서 · 작업 현황 = Drive · 자료 = SharePoint.

---
✦ Powered by LEENAI Automation System
