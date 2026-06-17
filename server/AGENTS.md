# server/AGENTS.md

## Module Context

`server/index.ts` 단일 파일로 구성된 Bun HTTP 서버. Claude와 Gemini API를 프록시하고, 생성된 코드를 후처리하여 프론트엔드에 반환한다.

## Constraints

- 런타임: Bun 전용 — `Bun.serve` 사용, `http.createServer`·Express 금지
- 외부 서버 프레임워크 없음 — 순수 `Bun.serve` fetch 핸들러만 사용
- CORS 헤더는 에러 응답을 포함한 모든 응답에 적용해야 한다

## Implementation Patterns

**새 provider 추가 순서:**
1. `Provider` 타입 유니온에 추가: `type Provider = 'anthropic' | 'google' | 'newprovider'`
2. `ENV_KEYS` 레코드에 환경변수 키 추가
3. `callNewProvider(prompt, apiKey): Promise<string>` 함수 구현 (기존 패턴 참고)
4. `POST /api/generate` 핸들러의 provider 분기에 조건 추가
5. `src/App.tsx`의 `PROVIDER_CONFIG`에 항목 추가

**후처리 파이프라인 (순서 고정):**
1. `stripCodeFences(text)` — AI 응답에서 마크다운 코드 펜스 제거
2. `ensureRenderCall(code)` — `render(<ComponentName />)` 누락 시 자동 추가

**현재 AI 모델:**
- Anthropic: `claude-haiku-4-5-20251001`
- Google: `gemini-2.5-flash`

## Local Golden Rules

- `SYSTEM_PROMPT` 변경 시 반드시 react-live `noInline` 모드에서 직접 테스트 — import 문이 포함되면 런타임에서 조용히 실패함
- `resolveApiKey`는 클라이언트 제공 키를 env 키보다 항상 우선해야 한다 (현재 순서: `clientKey || ENV_KEYS[provider]`)
- HTTP 상태 코드는 에러 유형과 일치해야 한다: 잘못된 입력 → 400, 업스트림 레이트 리밋 → 429/503
- 원본 API 키를 에러 메시지나 로그에 포함하지 마라
