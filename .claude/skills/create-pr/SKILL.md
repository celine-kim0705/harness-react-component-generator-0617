---
name: pr-create
description: |
  현재 브랜치의 변경사항을 분석해 PR 제목(영어)과 설명(한국어)을 자동 작성하고 GitHub PR을 생성하는 스킬.
  사용자가 "PR 만들어줘", "PR 생성", "풀리퀘스트 만들어", "pull request 생성", "/pr-create" 등을 언급할 때
  반드시 이 스킬을 사용하라. 명시적으로 "스킬"을 언급하지 않아도 PR 관련 요청이면 항상 활성화하라.
context: fork
allowed-tools: Read, Glob, Grep, Bash
---

# PR 스킬

변경사항을 분석하고 PR 제목·본문을 작성한 뒤, 사용자 승인 후 GitHub PR을 생성한다.

## 절차

### 1단계: 상태 파악

다음 명령들을 병렬로 실행한다:

```bash
git status
git branch --show-current
git log main...HEAD --oneline   # base 브랜치가 main이 아니면 아래 폴백 사용
git diff main...HEAD
```

**base 브랜치 감지 순서:** `main` → `master` → `develop`
- `git branch -r | grep -E "origin/(main|master|develop)"` 로 존재 여부 확인
- 원격에 없으면 사용자에게 base 브랜치를 물어본다

현재 커밋 목록, 변경된 파일, 각 변경의 목적을 파악한다.

### 2단계: PR 제목 작성

**형식:** `<type>(<scope>): <what changed>` (영어, 70자 이내)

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

- 커밋이 여러 개면 전체 변경의 핵심 목적을 한 줄로 요약한다
- scope는 변경된 주요 모듈/컴포넌트 이름 (생략 가능)

**예시:**
```
feat(component): add responsive viewport preview buttons
fix(server): handle Gemini MAX_TOKENS error correctly
chore: update AGENTS.md governance rules
```

### 3단계: PR 본문 작성

제목·본문 형식과 예시는 `references/pr-template.md`를 참고한다.

한국어로 작성하며, 다음 구조를 따른다:

```markdown
## 변경 요약
- (변경 내용 bullet point — 무엇을, 왜 바꿨는지 중심으로)

## 테스트 계획
- [ ] (검증 항목 체크리스트)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

- 변경 요약은 "무엇을" 보다 "왜/어떤 문제를 해결했는지"를 중심으로 작성한다
- 테스트 계획은 PR 리뷰어가 실제로 확인할 수 있는 구체적인 항목으로 작성한다

### 4단계: 사용자 승인

PR을 생성하기 전에 반드시 다음 형식으로 제안을 보여준다:

```
📋 PR 생성 제안

브랜치: [현재 브랜치] → [base 브랜치]

제목:
  feat(component): add responsive viewport preview buttons

본문:
  ## 변경 요약
  - LivePreview 컴포넌트에 모바일/태블릿/데스크탑 viewport 전환 버튼 추가
  - ...

  ## 테스트 계획
  - [ ] 컴포넌트 생성 후 미리보기 탭에서 버튼 3개 노출 확인
  - [ ] ...

  🤖 Generated with Claude Code

이대로 PR을 생성할까요? (y/n)
```

사용자가 내용을 수정하고 싶다고 하면 반영한 뒤 다시 보여준다.

### 5단계: 실행

사용자가 승인하면:

1. **원격 브랜치 확인:**
   ```bash
   git ls-remote --heads origin [현재 브랜치명]
   ```
   결과가 없으면 자동으로 push:
   ```bash
   git push -u origin HEAD
   ```

2. **PR 생성:**
   ```bash
   gh pr create --title "[제목]" --body "$(cat <<'EOF'
   [본문 내용]
   EOF
   )"
   ```

3. 생성된 PR URL을 출력하여 사용자에게 알린다.

## 주의사항

- `gh` CLI가 설치되지 않았거나 미인증 상태(`gh auth status`)면 설치/로그인 방법을 안내하고 중단한다
- 사용자가 명시적으로 승인하지 않으면 절대 push 또는 PR을 생성하지 않는다
- 현재 브랜치가 base 브랜치(main 등)와 동일하면 경고하고 중단한다
- 이미 해당 브랜치에 열린 PR이 있으면 (`gh pr list --head [브랜치]`) 사용자에게 알리고 중단한다
