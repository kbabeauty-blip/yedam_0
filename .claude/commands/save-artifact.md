# Save Artifact as Markdown

아티팩트 내용을 markdown 파일로 저장하고 git에 커밋·푸시합니다.

## 사용법

```
/save-artifact <artifact_slug_or_url> [파일명]
```

**예시:**
- `/save-artifact 0e105c75-83ea-40ee-a966-c4df26eea387`
- `/save-artifact https://claude.ai/artifact/2jjAUx2eoNDsbdXxUaPUaa service_site`
- `/save-artifact cedfa69e-0e91-4fe1-b917-4e6648dcb3b9 portfolio`

## 동작 순서

1. 아티팩트 slug 또는 URL에서 아티팩트를 읽는다 (`read_artifact`)
2. HTML 내용에서 핵심 텍스트 콘텐츠를 추출해 markdown으로 변환한다
3. 파일명이 주어지면 `{파일명}.md`, 없으면 아티팩트 제목을 기반으로 자동 생성한다
4. `/home/user/yedam_0/{파일명}.md` 에 저장한다
5. `git add`, `git commit`, `git push` 로 원격 브랜치에 올린다

## markdown 파일 포함 내용

- 아티팩트 URL + 버전 정보
- 제목 / 주요 텍스트 콘텐츠 (헤드라인, 서비스, 가격, FAQ 등)
- 변경 필요 사항 체크리스트 (미완료 항목)

## 주의사항

- slug만 넣어도 되고, 전체 URL을 넣어도 된다
- 파일명에 확장자(.md) 는 붙이지 않아도 된다
- 이미 같은 이름의 파일이 있으면 덮어쓴다
