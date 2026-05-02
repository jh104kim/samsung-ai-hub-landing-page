# Samsung compressor AI Hub

`Samsung compressor AI Hub`는 C&M Biz. Team에서 활용할 AI 앱 랜딩 페이지입니다. `design.md`의 Apple-style 디자인 시스템을 기준으로 Next.js App Router 기반으로 제작했습니다.

## 진행 내용

- `design.md` 생성: 모든 디자인 요청의 기준이 되는 디자인 시스템 문서
- `agent.md` 생성 및 업데이트: 이후 작업 시 `design.md`와 현재 Next.js 구조를 따르도록 지침화
- Next.js 프로젝트 구성: `app/layout.js`, `app/page.js`, `app/globals.css`
- 랜딩 페이지 구현:
  - Hero: C&M Biz. Team용 Compressor and Motor AI Hub 소개
  - AI apps: 카드뉴스형 AI 앱 카드와 앱 작성 모달
  - Products: 공개 삼성 컴프레서 랜딩 구조를 고객, 시장, 메시지 관점으로 재정리한 제품 지식 맵
  - Resources: 참고한 공개 삼성 컴프레서 리소스 링크
- `#families` 섹션 헤딩 업데이트:
  - `공식 랜딩의 흐름을 고객, 시장, 메시지 관점에서 재정리한 제품 지식 맵.`
- 로컬 생성 bitmap 자산 제작:
  - Samsung compressor/motor 실사형 hero 이미지
  - AI Hub 대시보드 hero 이미지
  - AI 앱 카드뉴스 이미지
  - Compressor, motor, workflow 보조 이미지
- 공개 삼성 컴프레서 페이지 참고 이미지 정리:
  - Global compressor home
  - Rotary & Scroll for Unitary
  - Reciprocating for Special Applications

## 현재 페이지 구조

`app/page.js`는 단일 랜딩 페이지의 상태와 섹션 조립을 담당하며, 상단 고정 내비게이션과 네 개의 주요 섹션으로 구성되어 있습니다.

- `#hero`: C&M Biz. Team과 Compressor/Motor AX 허브 메시지, `/assets/generated/hero-samsung-photo.png` 히어로 이미지, `#apps` CTA
- `#apps`: `workflowCards` 기반 AI 앱 카드 그리드, 카드별 작성 버튼, 새 앱 등록 모달
- `#families`: `familyOverviewCards`와 `applicationHighlights` 기반 제품 지식 맵
- `#resources`: `sourceLinks` 기반 공개 참고 리소스 링크

현재 앱 작성 모달에서 추가한 카드는 React client state에만 저장되며 새로고침 후 유지되지 않습니다. 별도 backend, database, local storage persistence는 아직 없습니다.

리팩토링 후 정적 콘텐츠는 `app/content.js`, 반복 UI는 `app/components/*.js`로 분리했습니다. AI 앱 카드의 외부 링크와 앱 작성 버튼도 분리해 중첩 interactive element가 생기지 않도록 정리했습니다.

## 기술 스택

- Next.js `^16.2.4`
- React `^19.2.5`
- React DOM `^19.2.5`
- App Router
- CSS Modules가 아닌 전역 CSS 기반 디자인 토큰 운용
- 로컬 생성 PNG 이미지 자산

## 실행 방법

```powershell
npm install
npm run dev
```

기본 실행 URL:

```text
http://localhost:3001
```

## Codex 5.5 사용

이 환경에서는 Codex CLI를 `0.128.0`으로 업데이트했고, 글로벌 기본 모델을 `gpt-5.5`로 맞췄습니다.

이 프로젝트에서 바로 여는 명령:

```powershell
npm run codex
```

명시적으로 `gpt-5.5`를 지정하는 명령:

```powershell
npm run codex:55
```

웹 검색이 필요한 세션:

```powershell
npm run codex:55:web
```

직접 CLI를 쓸 때도 아래처럼 동일하게 실행할 수 있습니다.

```powershell
codex -C . -m gpt-5.5
```

## 실사 히어로 이미지 생성

현재 기본 히어로 이미지는 로컬 자산으로 연결되어 있습니다. OpenAI 이미지 생성으로 실사형 히어로 이미지를 다시 만들려면 `OPENAI_API_KEY`가 필요합니다.

```powershell
$env:OPENAI_API_KEY="sk-..."
npm run hero:image:openai
```

생성 파일:

```text
public/assets/generated/hero-samsung-stage.png
```

스크립트:

```text
scripts/generate_openai_hero_image.mjs
```

현재 개발 서버가 이미 실행 중인 경우 Next.js가 아래와 같은 메시지를 표시할 수 있습니다.

```text
Another next dev server is already running.
```

기존 서버를 종료하려면 표시된 PID를 사용합니다.

```powershell
taskkill /PID <PID> /F
npm run dev
```

## 빌드 검증

아래 명령으로 프로덕션 빌드를 확인했습니다.

```powershell
npm run build
```

검증 결과:

- Next.js production build 성공
- `/` route static prerender 성공
- 로컬 개발 서버 응답 `200` 확인

## 주요 파일

```text
.
├─ app/
│  ├─ components/
│  │  ├─ AppCard.js
│  │  ├─ ComposeModal.js
│  │  ├─ ProductKnowledgeSection.js
│  │  └─ ResourcesSection.js
│  ├─ content.js
│  ├─ globals.css
│  ├─ layout.js
│  └─ page.js
├─ public/
│  └─ assets/
│     ├─ generated/
│     │  ├─ hero-ai-hub.png
│     │  ├─ hero-samsung-photo.png
│     │  ├─ workflow-ai-board.png
│     │  ├─ recipro-compressor-render.png
│     │  ├─ rotary-compressor-render.png
│     │  ├─ scroll-compressor-render.png
│     │  ├─ vacuum-motor-render.png
│     │  ├─ washer-motor-render.png
│     │  └─ app-*.png
│     ├─ references/
│     │  ├─ samsung-compressor-home.jpg
│     │  ├─ samsung-compressor-special-recipro.jpg
│     │  └─ samsung-compressor-unitary.jpg
│     └─ *.svg
├─ agent.md
├─ design.md
├─ next.config.mjs
├─ package.json
└─ README.md
```

## 디자인 기준

모든 UI는 `design.md`를 기준으로 구성합니다.

- Fog canvas: `#f5f5f7`
- Snow card surface: `#ffffff`
- Ink text: `#1d1d1f`
- Graphite secondary text: `#707070`
- Azure CTA only: `#0071e3`
- Cobalt inline links: `#0066cc`
- 28px feature-card radius
- 999px primary CTA buttons
- No card shadows; elevation through surface contrast only
- Large SF Pro-style display typography with tight negative tracking

## 참고 리소스

공개 삼성 컴프레서 페이지의 제품군 구조와 용어를 참고했습니다. 랜딩 페이지 내 이미지는 외부 이미지를 복제하지 않고 프로젝트용 로컬 생성 PNG 자산으로 제작했습니다.

- Samsung Business Global Compressor: https://www.samsung.com/global/business/compressor/
- Rotary & Scroll Compressor for Unitary: https://www.samsung.com/global/business/compressor/applications/unitary/
- Reciprocating Compressor for Special Applications: https://www.samsung.com/global/business/compressor/applications/special-recipro/
- Digital Inverter Compressor Newsroom: https://news.samsung.com/global/how-the-digital-inverter-compressor-has-transformed-the-modern-refrigerator

## 보안 감사 메모

`npm audit --omit=dev` 실행 시 Next 최신 라인의 `postcss` 관련 moderate 경고가 남아 있습니다. `npm audit fix --force`는 Next를 오래된 버전으로 낮추는 breaking change를 제안하므로 적용하지 않았습니다.
