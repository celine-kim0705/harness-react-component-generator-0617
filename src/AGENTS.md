# src/AGENTS.md

## Module Context

React 19 + Vite 8 프론트엔드. `useComponentGenerator` 훅이 전체 상태를 관리하고, `react-live`가 AI 생성 코드를 격리된 샌드박스에서 렌더링한다.

## Constraints

- 모든 API 호출은 `/api/*` 경로 사용 — Vite가 `localhost:3002`로 프록시 (vite.config.ts 설정)
- react-live는 `noInline` 모드 전용: 생성된 코드는 default export가 아닌 `render()` 호출 패턴
- `Provider` 타입은 `src/types/index.ts`가 단일 소스 — 로컬에서 재정의 금지

## Implementation Patterns

**핵심 컴포넌트 역할:**
- `useComponentGenerator` — 컴포넌트 목록 전체 상태 소유. add/remove/clear 모두 이 훅을 통해서만
- `ComponentCard` — `previewKey` 상태를 증가시켜 `LivePreview`를 강제 리마운트하는 방식으로 새로고침 구현
- `LivePreview` — 반드시 `<LiveProvider noInline>` + `<LivePreview>` + `<LiveError>` 트리오로 구성

**provider 확장:**
1. `src/types/index.ts`의 `Provider` 유니온에 새 값 추가
2. `App.tsx`의 `PROVIDER_CONFIG`에 `{ label, placeholder }` 항목 추가 — UI 셀렉트와 플레이스홀더가 자동 반영

## Local Golden Rules

- `useComponentGenerator` 외부(`App.tsx`)로 컴포넌트 목록 상태를 끌어올리지 마라 — 훅이 단일 소스
- `previewKey` 리마운트 패턴은 의도된 설계 — LiveProvider 부모의 `key` prop으로 대체하지 마라
- `ComponentCard`의 미리보기/코드 탭 토글은 로컬 상태로 유지 — 끌어올리지 마라
- `GeneratedComponent.id` 생성은 `useComponentGenerator` 내부에서만 (서버 응답에서 받지 않음)
