# 書類ツール — 읽기 목록 · 「한 곳에서 모으기」 설계 (R98A · 결정 #123 · #124) v1_0

> 2026-12-18 · D-00 개발 토르 (R98A) · 기준 판 = v0.49.6.71 (main ed15f37) · **코드 바뀜 0 · 판 바뀜 0** (이 문서만)
> 방식 = 형님 #124: **④ 저장할 때 종류별 목록 파일 (index) 도 같이 고침 + ⑤ 바뀐 것만 다시 읽기 (각 PC 캐시)** · 항상 켜 둘 PC · 탭 0 · 새 권한 0 · 새 앱 0.
> 판정 결과는 지금과 한 글자도 달라지면 안 됨 (#20 · #115). 원본 = 진실 · 목록 = 빠른 길.

---

## 0. 한 줄 요약

- 지금 요청의 **90 % 이상 = SharePoint 의 툴 자기 폴더 (`doc_tool/state · save_log · acl · bl · chain`) 의 「새 파일만 쌓이는」 작은 JSON 을 PC 마다 한 장씩 다시 읽는 것**. COMPASS · 메일은 PC 마다 수십 번.
- SharePoint (Graph) 한도는 **사람마다가 아니라 「앱 1 개 × 회사 전체」 로 함께 쓰는 1 분 바구니** (같은 토큰 앱을 다른 툴도 씀) → 직원 여러 명이 아침에 동시에 열면 그 바구니가 넘쳐 429. 형님 말씀 「각 컴퓨터가 같은 정보를 하나하나 모두 SharePoint 에 요구」 가 그대로 맞음.
- 고치는 길: ⑤ 각 PC 가 한 번 읽은 「안 바뀌는 파일」 을 브라우저 안 (IndexedDB) 에 남겨 다음 날도 다시 안 읽음 (쓰기 함수 바뀜 0) → ④ 쓰는 쪽이 종류별 목록 파일을 같이 고쳐, 처음 여는 PC 도 목록 1 장 + 빠진 파일만 읽음 (쓰기 함수 바뀜 있음 · 허용 줄 필요).

---

## 1. 읽기 목록 (Part 1) — 원본 4 갈래 전부

조사 방법: `index.html` 의 `<script>` 4 개를 acorn 으로 읽어 **읽기 부름 336 곳** (spChildren 44 · spText 62 · graphFetch 52 · graphJson 19 · dvAll 37 · dvGet 19 · dvIn 10 · fetch 14 · LEENAI.master.get 16 · graphBatch 2 …) 을 함수별로 모으고 (`_tmp_r98a/inv.js`), 부르는 길 (첫 로드 · 更新 · 탭) 은 호출 그래프 + 본문 확인.
측정: 가짜 세계 (`tests/fake.js` · 네트워크 0 · 쓰기 0 · AI 0) 로 실제 화면을 열고 `fetch` 를 전부 셈 (§1-6).

### 1-1. 언제 무엇을 읽나 — 흐름

| 때 | 부르는 곳 | 비고 |
|---|---|---|
| 첫 로드 | `loadAll` (`index.html:6079`) | 아래 1-2 ~ 1-5 의 「첫 로드」 줄 전부 · 순서 = COMPASS → 첫 화면 → 폴더 · 메일 · 뒤쪽 일 |
| 「↻ 更新」 버튼 | `autoRefresh(true)` → `loadAll` + `verCheck` (`:10427`) | **메일 = 35 일 처음부터 (force)** · SharePoint 「새 파일만」 폴더 = 목록만 (v0.49.6.71 기억) |
| 자동 갱신 | `setInterval` 60 초 (`:6895`) → `autoRefresh(false)` = **15 분마다** (`V36.REFRESH_MS`) · `save69Retry71` (保存の記録 을 못 읽은 동안 1 분마다) | 메일 = 앞 회 마지막 − 10 분부터 (1 구간 · R24B #24 A) |
| Invoice 행 열기 | `openIv` → COMPASS 1 ~ 3 번 · 폴더 1 번 (`loadIvDetail` · `ensureCt`) | |
| 계약 행 열기 | `openCt` → `ensureCt` (COMPASS 4 ~ 5 번) · L/C 保管所 목록 · PO | |
| 탭 ACL | `aclTabAfter` — 열기만 = 읽기 0 · 누르면 (再照合 · 下書き · B/L 대조) 읽음 | |
| 탭 B/L | `blTabAfter` → `blPrevLoad` (bl/ 목록 + 1 장) · 누르면 `blRun` (PDF) | |
| 탭 FD | `fdTabAfter` → `psLoad` (ミツナリ確認) · **`fdRun` 자동** (FD PDF 들 · COMPASS · L/C 글 · AI = 캐시 있으면 0) | R96S/R96T |
| 탭 保険 | `insTabAfter` → `aclFetchCompass` (COMPASS 5 ~ 7 번) · `insPrices` · `reqLoad` · `insCfgLoad` · `dropLoadView39` | |
| 탭 L/C (계약) | `lcSumLoad` (`_READ/{契約}.json`) · `lc799Retry48` · `presLoad` | |
| 탭 S/I (계약) | `siTabAfter` → `siLoadSaved` (si_rec 목록 + 1 장) · `siReadNow` (COMPASS) · `reqAfter` (要件 · 메모 · 証明書 마스터) · 누르면 `siRecommend` (COMPASS 여러 번) | |
| 탭 流れ · DEPO · 記録 | `chainLoad` · `depoNumsMail60` (메일 본문) · `renderLog` (log/ 목록) | |

### 1-2. ① SharePoint (Graph drives) — 회사 공통 데이터

「첫」 = 첫 로드 요청 수 · 「更」 = ↻ 更新 1 번 (v0.49.6.71) · n = 화면의 Invoice 수 · F = 폴더 안 파일 수.

| 곳 (함수 · 줄) | 무엇 (경로 · 꼴) | 첫 | 更 | 그 결과를 쓰는 판정 · 화면 칸 |
|---|---|---|---|---|
| `loadAll` → `spText(PORTAL_PATH)` :6091 | `PORTAL/` 의 船積書類 JSON (덮어쓰기 · If-Match) | 1 | 1 | 보이는 행 (FD送付日) · 振込 · DEP · 通関依頼 · 今日やること |
| `loadTodoBase` :9753 | `D-00/todo_replay/` 의 催促 기준 1 장 | 1 | 1 | 次にやること 「催促」 |
| `loadState` :9782 | `doc_tool/state/{fd,fname,done,si_lc}/` 목록 4 + **파일 전부** | 4 + ΣF | 4 (+ 새 파일) | FD 済 (메일 검색 결과) · 파일 이름 판단 · 人が「済にする」 · 仮 S/I 更新 |
| `saveLogKeys` :10526 | `doc_tool/save_log/` 날짜 목록 + 최근 5 영업일 날짜마다 목록 + **파일 전부** | 1 + 일수 + ΣF | 같은 목록 (+ 새 파일) | 保存の入口: 이미 저장 · 취소 · 중복 = 건너뜀 · 자동 저장 |
| `loadAclLocal` :7606 | `doc_tool/acl/` 목록 + IV 마다 **가장 새 1 장** | 1 + n | 1 (+ 새 파일) | ACL ✓/◆ (이 툴의 照合 결과가 전체 照合 보다 새로우면) |
| `blLatestLoad` :8043 | `doc_tool/bl/` 목록 + IV 마다 가장 새 1 장 | 1 + n | 1 | B/L 照合 前回 · 今日やること |
| `chainActiveLoad` :8039 | `doc_tool/chain/` 목록 + IV 마다 `{IV}.json` (**덮어쓰기** · 기억 대상 아님) | 1 + n | 1 | 鎖 (bldate · 流れ 탭) |
| `insHoldLoad` :8377 · `aclAllowLoad` :8214 | `ins_hold/` · `acl_allow/` 목록 + 전부 | 1 + F | 1 | 保険 보류 · ACL 허용 규칙 |
| `mailDoneLoad` :7924 · `cpReportsLoad` :10802 · `fd/` | 목록만 (이름에 정보) | 1 씩 | 0 ~ 1 | 下書き作成済 · 見落とし報告 수 · FD 결과 목록 |
| `autoTodayLoad` :10460 · `autoUndoneLoad` :10478 | `autosave/{day}/` 목록 + 전부 | 2 + F | 0 ~ | 今日の自動保存 |
| `loadAclRun` :6280 · `loadPast` :7212 | `D-00/ACL_bench/` 목록 + 최신 `results.json` · `otsunaka_mistakes.json` | 3 | 2 | ACL 전체 照合 결과 |
| `loadMails` :6288 | `root/search(q='mail_docstaff')` + CSV 1 장 | 2 | 2 | 件名規則 (本船変更 등) · 本登録 보충 |
| `loadRoots` :6192 | `▲ 書類作成中` · `_OLD_DOC/{올해 · 작년}` 목록 | 3 | 3 | Invoice 폴더 있음 · 없음 |
| `loadFoldersBatch` :6242 · `loadFolder` :6219 | Invoice 폴더 목록 (`$batch` 20 개씩) + 필요한 아래 폴더 (通関 · RR · IV) | n/20 batch (안의 요청 = n) | **0** (폴더 sig 같으면 · localStorage `folderCache`) | ED · ACL · DRAFT · B/L · FD · RR 의 파일 판정 전부 |
| `loadPortalFolders` :6406 | PORTAL 행 중 아직 안 읽은 Invoice 폴더 | 0 ~ | 0 ~ | 같음 |
| `lcFilesRead80` :6154 · `loadLcOrig` :6171 · `loadD01` :6166 | `古紙/LC/_READ` 목록 · `古紙/LC/{yyyy}` 목록 · D-01 두 폴더 목록 (15 분에 1 번) | 1 + 년수 + 2 | 1 | L/C 着 · 未着 · ? |
| `loadPo` :6184 | 바이어 폴더 2 곳 (L/C 未着 계약만) | 2 × 바이어 | 0 ~ | PO 着 |
| `presLoadAll` :8760 | `_READ/{契約}.json` + `_text` (L/C · ETD −60 ~ +21 · 40 계약까지) | ≤ 80 | 0 (기억) | L/C 呈示期間 |
| `lcCtx` :10177 | `古紙/LC/{yyyy}` 목록 + `_READ/_index.json` (5 분 기억) | 2 | 0 ~ 2 | 保存の入口 L/C 판정 |
| `cpLoad` · `LEENAI.master.get(...)` | `MASTER/master_*.json` (staff · doc_staff · forwarder · dray · sales_mail · checkpoint · port_alias …) — **LEENAI_COMMON 쪽 (이 툴의 대기열 밖)** | 7 ~ 9 | 3 | 담당 · 乙仲 · 바이어 도메인 · 체크포인트 |
| `blChkAutoRun` :8175 (기본 켬) | 새 B/L Draft PDF (`items/{id}/content`) · AI 캐시 `spText(ck)` | ≤ 10 IV | 0 ~ | B/L チェック (자동) |
| `ptAutoRun` | PORTAL eTag + 본문 → PUT (쓰기 · 1 번) | 2 | 2 | 振込 · DEP 자동 값 |

**사람마다 다른가**: SharePoint 읽기는 모두 **회사 공통** (같은 파일 · 같은 결과). 다만 `folderCache` · `S.*` 기억이 PC 마다 따로라 같은 것을 PC 수만큼 읽음 = 이번 일의 핵심.

### 1-3. ② 메일 (Graph `me/…`) — **전부 「로그인한 사람 자기 메일함」** (공유 메일함 읽기 0 · `users/{공유}` 부름 0)

| 곳 (함수 · 줄) | 무엇 (쿼리) | 언제 · 몇 번 | 그 결과를 쓰는 판정 · 화면 칸 |
|---|---|---|---|
| `loadTodoMail` :9827 | `me/messages?$filter=receivedDateTime ge A and lt B` · `$select` 11 칸 · `$expand=attachments(name,isInline)` · `$top=1000` | 첫 = **35 일을 10 구간** (동시 3 · 페이지마다 +1) · 自動 갱신 = 1 구간 (앞 회 − 10 분) · **↻ = 다시 10 구간** | 今日やること 의 메일 신호 전부 (ACL 返信 · DEPO · Draft · B/L · 送金 · 受付 · 下書き 宛先) · ACL ✓ 근거 (폴더 · 下書き · rcp CC) |
| 같은 함수 :9857 | 船社 受付 메일 본문 `me/messages/{id}?$select=body` | ≤ 40 통 · 동시 3 | B/L · 부킹 번호로 잇기 |
| `loadHon` :6303 | `$search="本登録"` (100 통 × 최대 10 쪽) + `$search="本登録 AND from:{회사 도메인}"` + uniqueBody 1 통씩 (그날 localStorage 캐시) | 첫 · 更 모두 | ACL 의 「本登録」 (마무리) |
| `fdSearchRun` :9796 | `$search="{Invoice}"` · `$top=25` · 첨부 이름 | ETD 지남 + FD 아님 IV · 최대 40 · 동시 2 · 같은 IV 6 시간에 1 번 (localStorage) · **찾으면 `state/fd` 에 씀 → 다른 사람도 공유** | FD 済 (메일) |
| `saveMailScan` :10550 | `$filter=receivedDateTime ge {5 영업일} and hasAttachments eq true` · 첨부 목록 → 후보 PDF `attachments/{id}/$value` | 첫 로드 뒤 1 번 · 「メールを確認」 · 자동 | 保存の入口 후보 · 자동 저장 (그 사람 메일함의 첨부만) |
| `depoNumsMail60` :7733 · `lgDepoMail` :8636 · `mailPastBody84` :7847 · `mailSrcInfo` :7861 (conversationId) · `fold57Need` :8207 (mailFolders 이름) | 1 통씩 본문 · 대화 · 폴더 이름 | 탭 · 버튼 때만 | DEPO 번호 · L/G · 下書き 본문 꼴 · 返信 宛先 · ACL 근거 폴더 이름 |
| (쓰기) `graphMail` · `mail30Create` | 下書き 만들기 (POST · PATCH) | 누를 때 | — (이번 범위 밖 · 바뀜 0) |

**사람마다 화면이 다를 수 있는 곳 (자기 메일함 결과를 쓰는 판정)** — ④ · ⑤ 로도 없어지지 않음 (원본이 사람마다 다름):

| 판정 · 화면 칸 | 원인 | 지금 서로 맞추는 장치 |
|---|---|---|
| 今日やること 의 메일 신호 (ACL 返信 · DEPO · Draft · B/L 受付 · 送金) · 次にやること | 그 사람이 받은 / CC 된 메일만 보임 | 없음 (담당 = 자기 행이라 대체로 맞음) |
| ACL 「本登録」 | 자기 메일함 검색 · rcp CC 확인 | 메일 목록 CSV (mail_docstaff) 보충 |
| FD 済 (메일 검색) | 자기 메일함 | **찾으면 `state/fd` 에 기록 → 모두 같은 값** (좋은 꼴) |
| 保存の入口 후보 · 자동 저장 | 자기 메일함 첨부 | 저장 결과 = `save_log` (모두 같음) |
| 下書き作成済 | `mail_draft/` 기록 (공통) | 공통 |

### 1-4. ③ COMPASS (Dataverse Web API `…/api/data/v9.2`) — 회사 공통 데이터 · 읽기 GET 만 (`dvGet` · `dvAll` · `dvIn` 40 개씩 `or`)

| 곳 | 표 · 쿼리 | 첫 | 更 | 쓰는 판정 |
|---|---|---|---|---|
| `loadAll` | `cr49f_bookings` (ETD 범위 or B/L ETD · `$select` 20 칸) · `cr49f_regions` · `crcf9_region_japans` (처음 1 번) · `cr49f_sale_contracts` (최근 180 일 + 船積 의 계약 `dvIn`) · `cr49f_buyers` · `cr49f_bookings` (계약별) · `cr49f_s_is` | 8 ~ | 5 ~ | 행 · 期限 · 국가 · POL/POD · S/I |
| `loadSaleDet` · `loadItems` | `cr49f_sale_details` · `cr49f_items` | 2 | 1 | 契約別 明細 · 品目 |
| `loadTodoBase` | `crcf9_carriers` · `crcf9_customses` (乙仲 메일 도메인) · `crcf9_container_informations` (`dvIn`) | 3 ~ | 3 ~ | 船社 · 乙仲 판단 · 컨테이너 번호 (메일 잇기) |
| `loadPortalBk` | `cr49f_bookings` (PORTAL 꼴) · 계약 · 컨테이너 | 3 ~ | 3 ~ | PORTAL 과 같은 행 |
| 행 · 탭 | `openIv` · `ensureCt` · `loadIvDetail` · `aclFetchCompass` (5 ~ 7) · `insPrices` · `siReadNow` · `siRecommend` · `siTtRecommend` · `prevDetailsOf` · `u5Items` · `siMeta` (EntityDefinitions) · `runSearch` | 열 때 · 누를 때 | | 각 탭 |
| (쓰기) `dvWrite` | S/I PATCH (문지기) | 누를 때 | | — (바뀜 0) |

측정 (가짜 60 IV): 첫 로드 **27** · ↻ **14**. `$select` 는 이미 모든 쿼리에 있음. `$batch` 0. 변경 추적 (change tracking) 은 아직 확인 못 함 (§2-3).

### 1-5. ④ 그 밖

| 곳 | 무엇 | 언제 | 비고 |
|---|---|---|---|
| `loadAclEngine0` · `loadBlEngine` · `loadFdEngine` · `loadA1Engine0` · `loadLcReq` · `loadLcLib` | `raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/{고정 커밋}/…` (sha256 확인) | 필요할 때 1 번 (창마다) | 고정 커밋 = 안 바뀜 → 브라우저 캐시 · ⑤ 로 더 줄일 여지 작음 |
| `verCheck` :10431 | Pages `index.html` 뒤 16 KB (Range · no-store) | 갱신마다 1 (206 아니면 전체 1 번 더) | 새 판 알림 |
| `manLoad` :10969 | `manual/manual.json?v={판}` | 「？」 열 때 | |
| CDN (pdf.js · jsPDF · JSZip · cmaps) | cdnjs · jsdelivr | 처음 쓸 때 | 브라우저 캐시 |
| LEENAI_COMMON (`leenai-common.js` · css) | Pages | 열 때 | 마스터 읽기 (`LEENAI.master.get`) 도 여기 = **이 툴 대기열 밖** (R96N1 결정 필요 6) |
| `aiPost` (Anthropic) | `blChkAi` (**B/L 자동 체크 · 기본 켬 · 열 때 ≤ 10 IV**) · `fdTbAi` · `fdInsAi` (**FD 탭 열면 자동**) · `insAsk` · S/I 학습 · L/C 読み取り (`lcReadNow`) · ミツナリ確認 (`ask/` 파일 · AI 는 리나이 쪽) | 자동 2 곳 + 누를 때 | 결과는 SharePoint 캐시 (sha 키) → 두 번째 PC = 캐시 읽기 1. **두 PC 가 거의 동시에 같은 파일 = 둘 다 AI** (캐시가 아직 없음) → §3 위험 |

### 1-6. 측정 — 가짜 세계 (첫 로드 · ↻ 更新 1 번) · v0.49.6.70 (9989c2f) ↔ v0.49.6.71 (ed15f37)

조건: 앱 기본값 그대로 (自動保存 · B/L 자동 체크 · PORTAL 자동 = 켬 · ACL 자동 下書き = 끔) · 새 PC (localStorage 비어 있음) · 가짜 서버 = 바로 대답 (429 0).
「큰 세계」 = Invoice 60 · `state/` 4 종 × 60 장 · `save_log` 5 일 × 30 장 · `acl` · `bl` · `chain` IV 마다 1 장 (실제 12 월 규모 어림 · 실제 SharePoint 는 이번에 안 읽음 = 토큰 0).

| 세계 | 판 | 첫 로드 합 | 그중 SharePoint GET | `$batch` | 메일 | COMPASS | raw · Pages | ↻ 更新 합 | 그중 SharePoint | 메일 | COMPASS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 기본 (IV 4) | v70 | 85 | | 1 | 13 | 27 | 2 | 45 | | 12 | 14 |
| 기본 (IV 4) | v71 | 84 | | 1 | 13 | 27 | 2 | 45 | | 12 | 14 |
| IV 34 | v70 | 126 | | 2 | 23 | 27 | 2 | 45 | | 12 | 14 |
| IV 34 | v71 | 125 | | 2 | 23 | 27 | 2 | 45 | | 12 | 14 |
| **큰 (IV 60)** | **v70** | **685** | **639** | 3 | 13 | 27 | 2 | **470** | **443** | 12 | 14 |
| **큰 (IV 60)** | **v71** | **684** | **638** | 3 | 13 | 27 | 2 | **51** | **24** | 12 | 14 |

큰 세계 v71 첫 로드 SharePoint 638 의 속 (가장 큰 것부터): `save_log` 파일 120 · `state/*` 파일 240 (60 × 4) · `chain/{IV}` 60 · `acl` 59 · `bl` 59 · Invoice 폴더 목록 59 (`$batch` 3 번 안) · 나머지 목록 ~40.
↻ (v71) 24 = 목록만 (state 4 · save_log 5 · acl · bl · chain · ins_hold · 置き場 3 · ACL_bench · PORTAL · todo_replay …) — 파일 본문 0.
메일 ↻ 12 = **35 일 10 구간 다시** + 本登録 검색 (버튼 = force). 15 분 自動 갱신은 1 구간.

**실제와의 차이 (어림)**: 가짜는 대답이 즉시 · 파일 수는 어림. 실제 1 요청 ≈ 0.1 ~ 0.3 초 · 동시 4 → 첫 로드 638 GET ≈ 20 ~ 50 초 동안 **분당 약 800 ~ 1,900 요청 / PC 1 대**.

### 1-7. 한도 (문서 기준) · 지금 위험

| 원본 | 한도 (Microsoft 문서) | 누구 단위 | 지금 (PC 1 대) | 위험 |
|---|---|---|---|---|
| SharePoint (Graph drives) | 사용자당 5 분 3,000 요청 · **앱 × 회사 (tenant) 1 분 1,250 RU (라이선스 0 ~ 1,000 단계) · 하루 1,200,000 RU** · 회사 전체 5 분 18,750 RU · 읽기 1 장 = 1 RU · 목록 (여러 항목) = 2 RU · 같은 회사의 여러 앱이 바구니를 함께 쓸 수 있음 · 429 + Retry-After | **앱 1 개를 직원 모두 + 같은 토큰 앱의 다른 툴이 함께** | 첫 로드 ≈ 640 GET (≈ 700 RU) 를 30 초 안팎 | **직원 2 ~ 3 명이 동시에 열면 1 분 바구니 넘음** → 429 (R96N1 「폭주」 의 바탕). 사용자당 3,000/5 분도 큰 세계 첫 로드 + 更新 겹치면 가까움 |
| 메일 (Graph Outlook) | **메일함 × 앱 10 분 10,000 요청 · 동시 4** · `$batch` 안도 4 개씩 | 사람 (메일함) 마다 따로 | 첫 13 ~ 25 · 更 12 | 낮음 · 동시 4 는 이미 지킴 (`gqLane 'me'`) |
| COMPASS (Dataverse) | **사용자당 5 분 6,000 요청 · 실행 시간 합 20 분 · 동시 52** (웹 서버당 · 기본값) · 429 + Retry-After | 사람마다 따로 | 첫 27 · 更 14 | 매우 낮음 |
| Anthropic | 비용 (호출마다) | 키 1 개 | 자동 2 곳 (B/L 체크 · FD 탭) | 캐시 앞 동시 실행 = 두 번 냄 (§3) |

출처: Microsoft Learn — 「Service protection API limits (Microsoft Dataverse)」 · 「Avoid getting throttled or blocked in SharePoint Online」 · 「Microsoft Graph service-specific throttling limits」 (2026-12-18 확인 · 값은 기본값 · 바뀔 수 있음).

---

## 2. 설계 (Part 2) — ④ 종류별 목록 파일 + ⑤ 각 PC 캐시

### 2-0. 원칙

1. **원본 = 진실 · 목록 = 빠른 길**. 목록을 못 읽거나 어긋나면 지금 방식 (원본 목록 + 파일) 으로 읽음 = 비상 길. 직원 일 멈춤 0.
2. 판정 함수는 하나 (doc-core 그대로). 바뀌는 것은 「어디서 바이트를 가져오나」 뿐 — 판정 입력 (파일 이름 · 내용 · 순서) 은 지금과 바이트 같아야 함 → R98D 에서 옛 ↔ 새 전부 대조.
3. 쓰기는 지금처럼 각자 (保存 · 下書き · L/C 読み取り · 改善依頼 …). 쓰기 함수 바뀜 = ④ 단계에서만 · 지시서 허용 줄 필요 (§1-0 · WRITE_FNS).
4. 새 권한 0 · 새 앱 0 · 항상 켜 둘 PC 0 · 지우기 0 · COMPASS 쓰기 0 · `_READ` 쓰기 0 (목록은 `doc_tool/` 안).

### 2-1. ⑤ 각 PC 캐시 (먼저 · 쓰기 바뀜 0)

| 항목 | 내용 |
|---|---|
| 저장소 | 브라우저 IndexedDB `doc_tool_cache` (PC · 브라우저 프로필 · 로그인 사람마다) · 키 = `{user}|{drive path}` |
| 넣는 것 | **새 파일만 쌓이는 곳 (`GC_FIX` = state/ · acl/ · save_log/ · autosave/ · bl/ · blcheck/ · fd/ · gencheck/ · err_log/ · lc_lock/)** 의 본문 + 목록에서 받은 `lastModifiedDateTime` · `size` · `eTag` (`$select` 에 eTag 더함) |
| 쓰는 법 | 지금 v0.49.6.71 의 `GC71.mem` (창 안 기억) 을 IndexedDB 로 넓힘: 목록 (`spChildren`) 은 늘 읽음 (1 요청) → 이름 + lastModified + size 가 캐시와 같으면 본문 읽기 0 · 다르면 읽고 캐시 고침 |
| 덮어쓰는 곳 | `chain/{IV}.json` · PORTAL · `_READ/*` · `ins_hold` (If-Match 있음) = **eTag 가 같을 때만** 캐시 사용 (목록의 eTag · 또는 `?$select=eTag` 1 요청) · 다르면 읽음. `_READ` 는 L/C 判読 원본 = 처음엔 넣지 않음 (보수) |
| Invoice 폴더 | 이미 localStorage `folderCache` (폴더 sig = lastModified · size · childCount) — 그대로 (IndexedDB 로 옮기기만 검토 · 5 MB 한도 피함) |
| 메일 | 처음엔 넣지 않음 (§2-4 · 판정 바뀜 위험) |
| 비우기 | 툴 판이 바뀌면 (CFG.version) 전부 비움 · 로그인 사람이 바뀌면 비움 · 30 일 넘은 것 비움 · 「キャッシュを使わない」 스위치 (localStorage `doc_tool_cache_off_v98` = 1 → 지금 방식) |
| 실패 | IndexedDB 못 씀 (사생활 창 · 용량) = 조용히 지금 방식 |
| 줄어듦 (큰 세계 어림) | 다음 날 첫 로드: 638 → **목록 ~40 + 그사이 새 파일 (하루 수십) + chain 바뀐 것** ≈ 60 ~ 120 |

### 2-2. ④ 종류별 목록 파일 (index) — 처음 여는 PC · 새 파일 많은 날

자리: `古紙/-. AI 活用/D-00/doc_tool/_index/` (툴 자기 폴더 안 · `guardOut` 에 이 폴더만 더함 = 문지기 바뀜 → 지시서 허용 줄 + 미츠나리/형님 확인 · §4).

| 목록 파일 | 원본 | 꼴 (`doc_tool_index/1`) | 고치는 곳 (쓰기 함수) | 판정에서 쓰는 값 |
|---|---|---|---|---|
| `_index/state_fd.json` · `state_fname.json` · `state_done.json` · `state_si_lc.json` | `state/{kind}/*.json` | `{schema, kind, upd, items:{"{파일 이름}":{lm, size, rec:{원본 JSON 그대로}}}}` | `stateWrite` (+ `siExecute` 의 si_lc) | 지금과 같은 함수에 「파일 이름 → JSON」 을 그대로 넘김 (가장 이른 · 가장 새 고르기 = 지금 코드) |
| `_index/save_log_{yyyymmdd}.json` (날짜 나눔) | `save_log/{yyyymmdd}/*.json` | 같음 (`rec` = `{mailId, att, result …}`) | `saveLog` | 保存の入口 건너뜀 열쇠 |
| `_index/acl.json` · `bl.json` | `acl/*.json` · `bl/*.json` | `{items:{"{이름}":{lm, size}}, latest:{IV:{name, lm}}}` (본문은 넣지 않음 — 크기 큼 · 本文 = ⑤ 캐시) | `aclRerun` · `blRun`/`blChkRun` 저장 | 가장 새 이름 고르기 (본문은 ⑤ 로) |
| `_index/autosave_{yyyymmdd}.json` | `autosave/{day}` | state 와 같음 | `saveDo` 자동 | 今日の自動保存 |
| (안 만듦) `chain/` | 덮어쓰기 + If-Match | — | — | ⑤ eTag 캐시로 충분 |
| (안 만듦) Invoice 폴더 · `_READ` · PORTAL · LC 폴더 | 남의 폴더 (쓰기 0) | — | — | ⑤ · 기존 `_READ/_index.json` · folderCache |

고치는 법 (쓰기 함수 안 · 원본을 먼저 씀 → 그 뒤 목록):
1. 원본 파일 PUT (지금과 같음 · `conflictBehavior=fail`). **원본 성공 = 저장 성공** (목록 실패는 저장 실패가 아님).
2. 목록 GET (`?$select=eTag` + 본문) → 한 줄 더함 → PUT `If-Match: {eTag}` → 412 = 다시 읽고 다시 (최대 3 번 · 0.3 ~ 1 초 사이) → 그래도 실패 = 그냥 둠 (읽는 쪽이 메움).
3. 목록이 없음 (404) = `If-None-Match: *` 로 새로 만듦 (원본 목록을 읽어 처음 채움 = 「처음 만들기」 · 한 사람만 성공 · 나머지 412 → 2 로).

읽는 법 (어긋남 맞추기 · 늘 원본 우선):
1. 원본 폴더 목록 `spChildren` (1 요청 · 이름 + lastModified + size) — **이것은 계속 읽음** (목록 파일만 믿지 않음).
2. 목록 파일 1 장 (⑤ 캐시 · eTag 같으면 0 요청).
3. 원본 목록에 있고 목록 파일에 없음 · lm/size 다름 → 그 파일만 읽음 (⑤ 캐시 먼저). 목록 파일에만 있음 (원본이 `_old` 로 옮겨짐 등) → **버림** (원본 = 진실).
4. 목록 파일을 못 읽음 · schema 다름 · 깨짐 → 지금 방식 (전부 읽기 · v0.49.6.71 대기열) + 위 회색 1 줄 (화면 글 = 일본어 · R98C 에서 문구 정함).

줄어듦 (큰 세계 어림 · 새 PC 첫 로드): state 240 + save_log 120 → **목록 파일 ~9 장 + 빠진 것**. ⑤ 와 합쳐 첫 로드 638 → **약 60 ~ 100**, ↻ 24 → **약 20 ~ 25** (목록 요청은 남음).

#### 2-2-R98B. 실제 구현 (v0.49.6.72 · R98B) — 위 설계와 다른 점 (설계 문서를 먼저 고침)

| 항목 | 위 설계 (R98A) | R98B 실제 | 이유 |
|---|---|---|---|
| 폴더 | `doc_tool/_index/` | **`doc_tool/index/`** · 날짜 나눔 = `index/save_log/{yyyymmdd}.json` · `index/autosave/{yyyymmdd}.json` | R98B 지시서 (형님 #124 꼴) |
| 종류 | state 4 · save_log · autosave · acl · bl | + **blcheck · gencheck · fd** (본문 없음 · `latest`) — err_log · lc_lock = 안 만듦 (err_log = 툴이 안 읽음 · lc_lock = 원본을 늘 바로 읽어야 함) | 지시서 「R98A 가 찾은 것 전부」 |
| 목록 고치는 곳 | 쓰기 함수 6 곳 (`stateWrite` · `saveLog` · `aclRerun` · `blRun` · `saveDo` · `siExecute`) + `guardOut` | **`graphFetch` 마지막 1 줄 `idx98Note`** — 원본 PUT 이 성공한 순간 (어느 쓰기 함수에서 왔든) · 기다리지 않음 · 던지지 않음. **쓰기 함수 (WRITE_FNS · guard*) 글자 바뀜 0** · 새 쓰기 = `idxPut98` 1 곳 + 새 문지기 `DOC.guardIndex98` (`insHoldPut` · `guardInsHold` 와 같은 꼴) | 지시서에 verify 꼴의 「쓰기 함수 변경 허용:」 줄이 없음 (CLAUDE.md §1-0) · `siExecute` · `saveDo` · `fdRun` 도 한 곳에서 덮음 |
| 처음 만들기 | `If-None-Match: *` | **`?@microsoft.graph.conflictBehavior=fail`** (409 = 누가 먼저 → 다시 읽어 합침) | 이 툴의 모든 새 파일 쓰기가 이미 쓰는 검증된 방법 |
| 행 | `{lm, size, rec}` | `{lm, size, eTag, rec?}` — eTag = 쓴 때의 driveItem (맞추기로 채운 행 = 빈 eTag) · 원본 경로 = 목록 머리 `src` + 행 이름 | |
| 맞추기 | 읽는 쪽 (R98C) | R98B = **1 분 시계 `idx98Tick`** (화면이 이미 읽은 원본 목록 `spChildren` 를 기억 · 1 번 2 개 · 같은 목록 30 분 · 이 PC 가 맞춘 「수 | 최신 시각」 과 같으면 요청 0) · 다른 행만 본문 (GC71 기억 먼저) · 원본에 없는 행 버림 (목록을 읽은 뒤 쓴 행은 남김) | 지시서 Part 1 「맞추기」 |
| 끄기 | — | localStorage `doc_tool_idx98_off` = 1 | 비상 |
| 읽는 쪽 | R98C | 바뀜 0 (R98C) | |

#### 2-R98C. 실제 구현 (v0.49.6.73 · R98C) — 읽는 쪽 · 메일 · COMPASS (설계와 다른 점 먼저 적음)

| 항목 | 위 설계 (R98A) | R98C 실제 | 이유 |
|---|---|---|---|
| 목록 파일 읽기 | 목록 1 장 → 빠진 것만 원본 | **원본 폴더 목록 (`spChildren` · 1 요청) 은 계속 읽음** → 그 뒤 `idx98Pre` 가 목록 파일의 행 중 **원본 목록과 lm · 크기가 같고 rec 가 있는 행만** (`DOC.idx98Use`) 그 원본 경로의 화면 기억 (`GC71.mem`) 에 넣음 → 판정 함수 (`loadState` · `saveLogKeys` · `autoTodayLoad` · `autoUndoneLoad`) 는 지금처럼 `spText` 로 읽음 = 요청 0 | 판정 입력 = 원본 JSON 과 같은 객체 (판정 함수 글자 0) · 다른 행 · 없는 행 · rec 없음 = 원본 (원본 = 진실) |
| 목록 파일 자신 | 「eTag 같으면 다시 받지 않음」 | 목록의 목록 (`index/` · `index/save_log/` · `index/autosave/` · `$select` 에 eTag · 15 초 안 1 번) → 이 PC 기억의 eTag · lm · 크기가 같으면 받지 않음 · 이미 화면 기억에 다 있으면 (↻ · 자동 갱신) 목록 파일도 안 읽음 | ↻ · 자동 갱신 덧요청 0 |
| ⑤ 이 PC 기억 | IndexedDB `doc_tool_cache` | 그대로 · 넣는 곳 = `gcPut` (GC_FIX 본문 · 원본 목록 lm 있을 때만) · 쓰는 곳 = `gcGet` (화면 기억에 없을 때 · 원본 목록 lm 같을 때만) · 판 · 로그인 사람 다름 · 30 일 = 버림 · 열기 1.5 초 안 · 못 엶 = 지금 방식 | |
| 본문 없는 종류 (acl · bl · blcheck · gencheck · fd) | `latest` 로 이름 고르기 + 본문 = ⑤ | 이름 고르기 = 지금 (`DOC.latestAcl` · 원본 목록) 그대로 · 본문 = ⑤ (다음 날부터 0) — **처음 여는 PC 는 IV 마다 본문 1 장 그대로** | 표의 ACL ✓ 판정에 본문이 필요 · 목록에 본문을 넣으면 커짐 (R98B 결정 4) |
| 끄기 | `doc_tool_cache_off_v98` | ⚙ 설정 관리자 「キャッシュを使わない」 (기본 끔 = 캐시 씀) = 목록 파일 · IndexedDB · COMPASS 기억 · ↻ 메일 증분 모두 안 씀 → **요청 수까지 v0.49.6.72 와 같음** (시험) | |
| 메일 동시 | — | 대기열 열 `me` = 동시 3 (`V49673.ME_MAX` · SharePoint 열 4 그대로 · 429 = 열 전체 쉼 그대로) | 메일함 하나 동시 4 의 앞 |
| ↻ 메일 | 결정 #24 A (35 일 처음부터) 유지 추천 | 지시서 R98C 「更新 = 마지막 받은 시각 이후만」 → ↻ = 앞 회 마지막 − 10 분부터 (날짜 바뀜 · 사람 바뀜 · 못 읽은 구간 = 처음부터 그대로) · `V49673.MAIL_FULL` = true 면 옛 꼴 | 지시서 (형님 #124) · 보고서 결정 필요 칸 |
| 같은 메일 쿼리 | 「한 로드 안 1 번」 | 가짜 세계 측정 = 한 로드 안 같은 메일 · COMPASS 쿼리 되풀이 0 (이미) → 코드 바뀜 0 | |
| COMPASS | `$batch` 안 함 · modifiedon 안 함 | `dvGet` = 같은 쿼리 3 분 (`DV_MS`) 기억 (동시 = 1 번 · 실패 = 기억 0) · **S/I · S/I 明細 (이 툴이 쓰는 표) = 늘 읽음** · ↻ = 지움 · `$batch` = 안 함 (Dataverse 한도는 안의 요청을 따로 셈 · 이득 0) · `$select` = 이미 모든 쿼리 | 판정 바뀜 위험 0 쪽만 |

측정 (가짜 큰 세계 IV 59 · 실제 SharePoint 읽기 0) — v0.49.6.72 → v0.49.6.73 (목록 파일 있음 · IndexedDB 있음): 첫 로드 SharePoint 642 → 282 (+ 목록 11) · ↻ 24 → 24 · 메일 ↻ 12 → 3 · 1 시간 (15 분 자동 4 번) SharePoint 96 → 96 · **다음 날 첫 로드 580 → 102 (+ 목록 4)** · COMPASS 27 / 14 / 56 같음 · 판정 서명 (state · save_log · ACL · 표 글) 6 경우 같음 · 「キャッシュを使わない」 = 옛과 요청 수 같음.

### 2-3. COMPASS

| 항목 | 지금 | 설계 |
|---|---|---|
| `$select` | 모든 쿼리에 있음 | 그대로 (더 줄일 칸 = R98B 에서 칸마다 쓰임 grep · 판정 쓰는 칸은 남김) |
| `$batch` | 0 | `dvIn` 의 40 개 `or` 묶음이 이미 요청 수를 줄임. Dataverse `$batch` 는 **요청 수 한도에서 안의 요청을 따로 셈** → 한도 이득 0 · 왕복만 줄어듦 → 하지 않음 (보수) |
| 변경 추적 | 확인 못 함 (토큰 = 이번 라운드 0) | R98B 에서 툴 안 읽기 1 번: `EntityDefinitions(LogicalName='cr49f_booking')?$select=ChangeTrackingEnabled` (bookings · sale_contracts · s_is · container_informations) — **결과만 보고 · 켜기 0** (켜기 = COMPASS 설정 = ④ 형님) |
| 같은 쿼리 되풀이 | regions · pols = 창 안 1 번 · 나머지 15 분마다 다시 | 15 분 갱신 때 `modifiedon gt {앞 회 시각}` 로 바뀐 행만 → **판정 바뀜 위험 (지워진 행 · 범위 밖으로 나간 행)** → 하지 않음 (COMPASS 는 한도 0.5 % · 줄일 이득 작음) |

### 2-4. 메일

| 항목 | 지금 | 설계 (보수) |
|---|---|---|
| 같은 검색 되풀이 | `loadTodoMail` = 自動 갱신은 증분 (좋음) · **↻ 버튼 = 35 일 10 구간 다시 (#24 A 의 force)** | ↻ 를 증분으로 바꾸면 요청 10 → 1 이지만 결정 #24 A 와 부딪침 → 결정 필요 칸 (지금 그대로 추천) |
| 묶기 | 今日やること (35 일 · 모든 메일) 와 保存の入口 (5 영업일 · 첨부 있음) 가 같은 메일을 두 번 읽음 | 保存の入口 = 今日やること 목록에서 `hasAttachments` 로 거르고, 첨부 `id · contentType · size` 만 더 받기 → `$select`/`$expand` 칸이 다름 (今日やること = name · isInline 만) → 칸을 합치면 35 일 읽기가 무거워짐 · 판정 같음 확인 필요 → R98D 대조 뒤 결정 |
| 받은 시각 이후만 | 이미 (`receivedDateTime ge` · 증분 − 10 분) | ⑤ 에 메일 목록을 넣으면 다음 날 첫 로드도 증분 가능 — **지워진 · 옮긴 메일이 캐시에 남음** (`me/messages` 에는 delta 없음 · delta 는 폴더마다) → 판정 바뀜 가능 → 하지 않음 (같은 날 같은 창 = 지금처럼 메모리만) |
| 本登録 | `$search` 100 × ≤10 + 회사 사람 검색 + 1 통씩 (그날 localStorage) | 그대로 · 결과 (本登録 받은 IV · 시각) 를 `state/hon` 에 남겨 다른 사람과 공유하는 꼴 (`state/fd` 와 같은 꼴) = 새 쓰기 = 결정 필요 |
| 공유 메일함 (rcp@) 기준 | 0 (자기 메일함만) | `users/{공유}/messages` = **Mail.Read.Shared 새 권한 + 메일함 위임** → 지시서 「새 권한 0」 밖 · 사람마다 화면 차이를 없애는 유일한 길 → 결정 필요 (형님) |

### 2-5. 직원이 누른 뒤

- 저장 · 下書き · 読み取り 뒤 = 그 행만 바로 다시 읽기 (지금도 대부분 그렇게 함 · `refreshFolder75` 등) + ⑤ 캐시 그 경로 지움 (`gqForget` 과 같은 자리).
- 옛 안의 `snapshot/poke/` 표시 파일 = **④ + ⑤ 에서는 필요 없음** (수집 탭 없음) → 만들지 않음.

---

## 3. 위험 표 · 라운드 나누기 (Part 3)

### 3-1. 위험

| # | 위험 | 생기는 곳 | 막는 법 |
|---|---|---|---|
| 1 | 캐시가 원본과 다름 → 판정 다름 | ⑤ · ④ | 원본 목록 (이름 · lm · size · eTag) 을 늘 읽고 같을 때만 캐시 · 덮어쓰는 곳 = eTag · R98D 에서 옛 ↔ 새 판정 전부 대조 (가짜 + 실제 읽기) |
| 2 | 목록 파일 쓰기 충돌 (여러 사람 동시 저장) | ④ | If-Match · 412 다시 3 번 · 실패해도 원본은 저장됨 · 읽는 쪽이 메움 |
| 3 | 목록 파일이 커짐 (save_log · state 가 날마다 늘어남) | ④ | 날짜 나눔 (save_log · autosave) · state 는 종류마다 1 장 — 크기 어림: 1 줄 ≈ 300 B × 수백 = 수백 KB (12 월 끝 어림) · 1 MB 넘으면 월별로 나눔 |
| 4 | 쓰기 함수 · 문지기 (`guardOut`) 바뀜 | ④ | 지시서 「쓰기 함수 변경 허용」 줄 · 문자 대조 시험 · `_index/` 만 더함 |
| 5 | IndexedDB 용량 · 사생활 창 | ⑤ | 실패 = 지금 방식 · 30 일 비움 |
| 6 | 판이 바뀌었는데 옛 캐시 | ⑤ | 판 바뀌면 전부 비움 |
| 7 | 두 PC 가 같은 B/L Draft · FD 를 동시에 AI | 지금도 있음 (자동 2 곳) | 이번 범위 밖 · R96N1 의 L/C 錠 꼴 (`lc_lock`) 을 B/L 자동 체크 · FD 자동에도 = 결정 필요 |
| 8 | 같은 토큰 앱을 쓰는 다른 툴이 SharePoint 바구니를 먹음 | 회사 전체 | 이 툴만으로 못 막음 · 줄인 만큼 여유 (R96N1 결정 필요 5 와 같음) |
| 9 | LEENAI_COMMON 마스터 읽기가 대기열 · 캐시 밖 | 공통 레포 | 다른 릴레이 일 · 첫 로드 7 ~ 9 요청이라 작음 |
| 10 | 주말 시험 중 main 반쯤 | R98B ~ D | 라운드마다 판 올림 · 시험 PASS · 안 되면 wip 브랜치 |

### 3-2. 라운드 나누기 — 지시서 (R98B 수집 탭 → R98C 스냅샷 읽기 → R98D 대조) 를 ④ + ⑤ 에 맞춰 고침 (추천)

| 라운드 | 할 일 | 쓰기 함수 | 판정 바뀜 | 효과 (큰 세계 어림) |
|---|---|---|---|---|
| **R98B** | ⑤ 각 PC 캐시 (IndexedDB · GC_FIX 폴더 본문 · eTag 캐시 · 끄는 스위치 · 판 바뀌면 비움) + 변경 추적 켜짐 여부 읽기 (보고만) + 요청 수 화면 (관리자 「？」) | **0** (spText · spChildren · graphJson = 읽기 함수만 · WRITE_FNS 겹침 0 확인) | 0 (시험: 캐시 켬 ↔ 끔 판정 바이트 같음) | 다음 날 첫 로드 638 → ~100 |
| **R98C** | ④ 목록 파일 `_index/` (stateWrite · saveLog · aclRerun · bl 저장 · autosave 안에서 고침 · 읽는 쪽 맞추기 · 처음 만들기 · 비상 길 회색 1 줄) | **있음** (`stateWrite` · `saveLog` · `aclRerun` · `blRun` 저장 · `saveDo` · `siExecute` · `spPut` 문지기 `guardOut`) → 지시서 허용 줄 필요 | 0 | 새 PC 첫 로드 → ~60 ~ 100 · 직원 여러 명 동시 열기 429 여유 |
| **R98D** | 옛 ↔ 새 판정 전부 대조 (가짜 세계 전 시험 + 실제 읽기만 1 번 · 직원 화면 1 대) · 요청 수 측정 (첫 · ↻ · 15 분) · err_log 429 수 1 주 | 0 | 대조 결과 = 0 이어야 함 | — |
| (뒤 · 결정 뒤) | ↻ 메일 증분 · 本登録 공유 · B/L · FD 자동 AI 錠 · 공유 메일함 | 결정 필요 | | |

빠진 것 · 더 쪼갤 것: R98C 는 「목록 파일 쓰기」 와 「읽는 쪽」 을 한 라운드에 (같이 안 하면 시험 불가) · 다만 `save_log` 만 먼저 (가장 큼 · 날짜 나눔 이미) 하고 `state` 는 그다음으로 쪼갤 수 있음. 옛 「수집 탭 · 스냅샷 · poke」 는 만들지 않음 (#124).

---

## 4. 혼자 정하지 않은 것 (보고서 「결정 필요 (미츠나리가 거름)」 와 같음)

1. 라운드 순서를 ⑤ (R98B) → ④ (R98C) → 대조 (R98D) 로 바꿈 (지시서 원래 이름 = 수집 탭 · 스냅샷).
2. ④ 의 `guardOut` 에 `doc_tool/_index/` 더함 + 쓰기 함수 6 곳 고침 (허용 줄).
3. ↻ 버튼의 메일 35 일 다시 읽기 (#24 A) 유지 여부.
4. 本登録 결과 공유 (`state/hon`) · 공유 메일함 기준 (새 권한).
5. 자동 AI (B/L 체크 · FD 탭) 의 동시 실행 錠.

✦ Powered by LEENAI Automation System
