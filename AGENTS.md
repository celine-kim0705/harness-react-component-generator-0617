# AGENTS.md

## Operational Commands

```bash
bun install          # 의존성 설치
bun run dev          # API 서버(3002) + Vite 개발 서버(5173) 동시 실행
bun run server       # API 서버만 실행 (핫리로드 포함)
bun run build        # 프로덕션 빌드 (tsc + vite build)
bun run lint         # ESLint 검사
```

패키지 매니저: bun 고정 — npm, yarn, pnpm 사용 금지.

## Project Context

자연어 프롬프트로 React 컴포넌트를 생성하는 AI 워크벤치. Claude(Anthropic) 또는 Gemini(Google)가 즉시 미리보기 가능한 JSX 코드를 생성한다.

Tech stack: React 19, TypeScript, Vite 8, Bun, react-live 4, Anthropic API, Google Gemini API.

## Golden Rules

**Immutable:**
- API 키를 코드에 하드코딩하지 마라 — `.env`(gitignore됨) 또는 클라이언트 UI 입력만 허용
- AI가 생성하는 컴포넌트 코드에 import 문을 포함하지 마라 — react-live 실행 스코프에서 React는 전역 변수
- 생성된 컴포넌트 코드는 순수 JavaScript여야 한다 — TypeScript 문법(타입, 인터페이스, `as` 캐스트) 금지
- 생성된 컴포넌트 코드의 마지막 줄은 반드시 `render(<ComponentName />)` 형태여야 한다

**Do's:**
- 모든 패키지·스크립트 작업에 `bun` 사용
- 새 AI provider는 `App.tsx`의 `PROVIDER_CONFIG`와 `server/index.ts`의 핸들러에 동시 추가
- SYSTEM_PROMPT 예시 코드에서 `React.useState`, `React.useEffect` 형태 사용 (분해 import 금지)

**Don'ts:**
- 생성된 컴포넌트에 CSS 파일·CSS Modules 사용 금지 — 인라인 스타일만 허용
- 에러 메시지·로그·클라이언트 응답에 원본 API 키 노출 금지
- react-live `noInline` 호환성 검증 없이 `SYSTEM_PROMPT` 수정 금지

## Standards & References

- 커밋 컨벤션: Conventional Commits 한국어 (예: `feat: 기능 추가`, `fix: 버그 수정`)
- TypeScript strict 모드 활성화 — `any` 사용 시 사유 주석 필수
- 커밋 전 `bun run lint` 통과 확인

**Maintenance Policy:** 이 파일의 규칙과 실제 코드 사이에 괴리가 발생하면 업데이트를 제안하라.

## Context Map

- **[Bun API 서버 / AI 연동](./server/AGENTS.md)** — `server/index.ts` 수정, AI provider 추가, 응답 후처리 로직 변경 시.
- **[React 프론트엔드 / react-live](./src/AGENTS.md)** — `src/` 내 컴포넌트, 훅, 타입 수정 시.
