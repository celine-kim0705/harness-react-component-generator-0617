# PR 메시지 템플릿

## 제목 형식

```
<type>(<scope>): <what changed>
```

- 영어, 70자 이내
- scope는 변경된 주요 모듈/컴포넌트 이름 (생략 가능)

| 타입 | 사용 상황 |
|------|-----------|
| `feat` | 새로운 기능 추가 |
| `fix` | 버그 수정 |
| `refactor` | 동작 변경 없는 코드 개선 |
| `chore` | 빌드, 설정, 패키지 등 기타 작업 |
| `docs` | 문서 수정 |
| `style` | 포맷팅, 스타일 변경 |
| `test` | 테스트 추가 또는 수정 |
| `perf` | 성능 개선 |

**제목 예시:**
```
feat(LivePreview): add mobile/tablet/desktop viewport toggle buttons
fix(server): handle Gemini MAX_TOKENS truncation error
chore: set up Vitest with Testing Library
```

---

## 본문 형식

```markdown
## 변경 요약
- (무엇을 왜 바꿨는지 — "무엇"보다 "왜/어떤 문제를 해결했는지" 중심으로)
- (bullet point로 주요 변경 나열)

## 테스트 계획
- [ ] (리뷰어가 실제로 확인할 수 있는 구체적인 항목)
- [ ] (항목)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

**본문 예시:**
```markdown
## 변경 요약
- LivePreview 컴포넌트에 모바일(375px)/태블릿(768px)/데스크탑 viewport 전환 버튼 추가
- 버튼 클릭 시 preview-render 영역의 max-width가 부드럽게 전환됨 (transition: 0.25s)
- 기본값은 데스크탑(제한 없음)

## 테스트 계획
- [ ] 컴포넌트 생성 후 미리보기 탭에서 버튼 3개(모바일/태블릿/데스크탑) 노출 확인
- [ ] 각 버튼 클릭 시 preview 폭이 375px / 768px / 전체로 전환되는지 확인
- [ ] 활성 버튼에 primary 색상 하이라이트 적용 확인

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```
