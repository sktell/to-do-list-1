# CLAUDE.md

이 문서는 AI 에이전트(Claude, GPT 등)와 사람이 이 저장소에서 작업할 때 따르는 기준이다.
작업을 시작하기 전에 이 문서와 `PROGRESS.md`를 먼저 읽는다.

## 프로젝트 개요

- 앱 이름: **To Do List (임시)** — 정식 이름 확정 전
- 목표: 2026-12-08 시작, **12주(3개월) 내 App Store / Google Play 정식 출시**
- 핵심 기능
  1. 오늘의 할 일 CRUD + 지정 시각 로컬 푸시 알림
  2. 목표를 지킨 날(달력 잔디 / 스트릭), 주간·월간 목표 성공률(%) 시각화
  3. 서버·로그인 없는 **오프라인 우선** 구조 (모든 데이터는 기기 안 로컬 DB)

### 설계 원칙

- 네트워크 요청을 하지 않는다. 외부 서버, 분석 SDK, 로그인 기능을 추가하지 않는다.
- 사용자 데이터는 기기 안 SQLite에만 저장한다.
- 날짜는 항상 **기기 로컬 타임존** 기준 `YYYY-MM-DD` 키(`date_key`)로 다룬다.

## 기술 스택

| 영역 | 선택 | 비고 |
| --- | --- | --- |
| 프레임워크 | Expo SDK 58 (React Native, New Architecture) | iOS / Android 동시 지원 |
| 언어 | TypeScript (strict) | `npm run typecheck` 통과 필수 |
| 라우팅 | expo-router (파일 기반) | 하단 3탭: 오늘 / 통계 / 설정 |
| 로컬 DB | expo-sqlite | `SQLiteProvider` + `PRAGMA user_version` 마이그레이션 |
| 로컬 알림 | expo-notifications | 서버 푸시 없음, 로컬 예약 알림만 |
| 아이콘 | @expo/vector-icons (Ionicons) | |
| 빌드·배포 | EAS Build / EAS Submit | 10주차 설정 예정 |

> 의존성은 `npm install`이 아니라 `npx expo install <패키지>`로 추가해 SDK 버전과 맞춘다.

## 명령어

```bash
npm install          # 의존성 설치
npm start            # Expo 개발 서버 (Expo Go / 개발 빌드)
npm run android      # Android에서 실행
npm run ios          # iOS에서 실행 (macOS 필요)
npm run typecheck    # TypeScript 타입 검사
```

### 휴대폰에서 실행하기 (GitHub Codespaces, 로컬 터미널 없이)

1. 저장소의 Code → Codespaces에서 작업 브랜치로 codespace 생성 (2코어면 충분)
2. Expo 로그인: expo.dev → Account settings → Access tokens에서 토큰 생성 후,
   GitHub Settings → Codespaces → Secrets에 `EXPO_TOKEN`으로 저장하고 codespace 재시작
   (Codespaces에서는 브라우저 로그인이 localhost 콜백 때문에 실패한다)
3. 터미널에서 `npm install` → `npx expo whoami`로 로그인 확인 → `npx expo start --tunnel`
4. 휴대폰 Expo Go(최신 버전)로 QR 스캔

- 같은 Wi-Fi가 아니므로 `--tunnel`이 필요하다. 로그인 없이 `--tunnel ngrok`도 가능하지만 연결이 불안정했다.
- 브라우저(웹)로는 열리지 않는다 (`react-native-web` 미설치). 휴대폰으로만 확인한다.
- 터널이 계속 실패하면 `npx eas-cli@latest build -p android --profile preview`로 APK를 만들어 설치한다.

## 폴더 구조

```
.
├── app/                         # expo-router 라우트 (화면 진입점만, 로직은 두지 않음)
│   ├── _layout.tsx              # 루트: SQLiteProvider(DB 마이그레이션), 알림 핸들러 등록
│   └── (tabs)/
│       ├── _layout.tsx          # 하단 탭 3개 정의
│       ├── index.tsx            # 메인 탭: 오늘의 할 일
│       ├── stats.tsx            # 통계 탭: 잔디 / 스트릭 / 성공률
│       └── settings.tsx         # 설정 탭
├── src/
│   ├── components/              # 여러 기능에서 공유하는 UI 컴포넌트 (Screen 등)
│   ├── constants/               # 디자인 토큰(theme.ts) 등 상수
│   ├── db/                      # DB 이름, 마이그레이션
│   ├── features/                # 기능 단위 모듈
│   │   ├── todos/               # 할 일: types, repository, hooks, components
│   │   ├── notifications/       # 로컬 알림 권한·예약·취소
│   │   └── stats/               # 집계·스트릭·성공률 계산, 차트 컴포넌트
│   └── lib/                     # 기능과 무관한 순수 유틸 (date.ts 등)
├── app.json                     # Expo 설정 (번들 ID, 플러그인)
├── CLAUDE.md                    # 이 문서
└── PROGRESS.md                  # 주차별 개발 체크리스트
```

### 계층 규칙

- `app/` 화면 파일은 얇게 유지한다: 훅을 호출하고 컴포넌트를 배치하는 일만 한다.
- SQL은 `src/features/<기능>/repository.ts`에만 쓴다. 화면·컴포넌트에서 DB를 직접 호출하지 않는다.
- DB 연결은 `useSQLiteContext()`로 얻는다. 직접 `openDatabase*`를 호출하지 않는다.
- 알림 API(`expo-notifications`)는 `src/features/notifications/`에서만 import한다.
- 통계 계산(스트릭, 성공률)은 React와 무관한 **순수 함수**로 작성하고 단위 테스트를 붙인다.
- 스키마 변경은 `src/db/migrations.ts`의 `MIGRATIONS` 배열 끝에 새 항목을 **추가**한다. 기존 항목은 수정하지 않는다.
- 색상·간격은 `src/constants/theme.ts`의 토큰을 사용하고 값을 하드코딩하지 않는다.
- import는 `@/` 별칭(`src/`를 가리킴)을 사용한다. 예: `import { Screen } from '@/components/Screen';`

## 네이밍 규칙

| 대상 | 규칙 | 예시 |
| --- | --- | --- |
| 라우트 파일 (`app/`) | 소문자 kebab-case (expo-router URL이 됨) | `stats.tsx`, `todo-detail.tsx` |
| 컴포넌트 파일·이름 | PascalCase | `TodoItem.tsx`, `function TodoItem()` |
| 훅 | `use` + camelCase | `useTodos.ts`, `useStreak()` |
| 그 외 TS 파일 | camelCase | `repository.ts`, `successRate.ts` |
| 변수·함수 | camelCase, 함수는 동사로 시작 | `scheduleTodoReminder`, `isDone` |
| 불리언 | `is` / `has` / `should` 접두사 | `isGoalMet`, `hasReminder` |
| 타입·인터페이스 | PascalCase, `I` 접두사 금지 | `Todo`, `DailyResult` |
| 상수 | UPPER_SNAKE_CASE | `DATABASE_NAME`, `MIGRATIONS` |
| DB 테이블·컬럼 | snake_case, 테이블은 복수형 | `todos.date_key`, `remind_time` |
| DB 행 타입 | `<모델>Row` (snake_case 필드) | `TodoRow` → 변환 후 `Todo` |
| 날짜 문자열 | 날짜 `YYYY-MM-DD`, 시각 `HH:mm`, 시점 ISO 8601 | `2026-12-08`, `09:30` |

- 화면에 보이는 문구는 한국어로 작성한다. 코드 주석은 한국어로 써도 된다.
- default export는 `app/` 라우트 파일에서만 쓰고, 나머지는 named export를 쓴다.

## 커밋 규칙

커밋 메시지 첫 줄은 **작성 주체 태그 + 한국어 요약**으로 쓴다.

```
[태그] 변경 내용 요약
```

| 태그 | 사용 주체 |
| --- | --- |
| `[Claude]` | Claude가 작성한 변경 |
| `[GPT]` | GPT(ChatGPT/Codex 등)가 작성한 변경 |

예시

```
[Claude] 초기 프로젝트 구조 및 CLAUDE.md, PROGRESS.md 생성
[GPT] 할 일 추가/삭제 repository 구현
[Claude] 스트릭 계산 함수 및 단위 테스트 추가
```

- 태그는 대괄호 포함, 대소문자를 위와 똑같이 쓴다.
- 요약은 50자 안팎, 마침표 없이 쓴다. 필요하면 한 줄 띄우고 본문에 이유를 적는다.
- 한 커밋에는 하나의 논리적 변경만 담는다.
- 커밋 전 `npm run typecheck`가 통과해야 한다.
- `PROGRESS.md` 항목을 완료했다면 같은 커밋에서 체크(`[x]`)한다.

## AI 작업 절차

1. `PROGRESS.md`에서 현재 주차와 미완료 항목을 확인한다.
2. 이 문서의 폴더 구조·계층·네이밍 규칙을 따른다. 규칙을 바꿔야 하면 이 문서도 함께 수정한다.
3. 작업 후 `npm run typecheck`로 검증한다.
4. 완료한 항목을 `PROGRESS.md`에 체크하고, 위 커밋 규칙에 맞춰 커밋한다.
