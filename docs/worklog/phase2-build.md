---
title: "Phase 2: VitePress 사이트 구축"
description: VitePress 기반 기술 리포트 사이트의 구축 과정 — 기술 스택 선정, 프로젝트 초기화, Editorial 테마 커스터마이징을 기록합니다.
---

# Phase 2: VitePress 사이트 구축

리서치 데이터가 준비된 후, 이를 효과적으로 전달할 수 있는 사이트를 구축하는 단계다. 기술 문서이면서도 읽는 즐거움이 있는, "Editorial Paper Style"의 사이트를 목표로 했다.

## [LOG LEVEL: INFO] 기술 스택 선정

### VitePress를 선택한 이유

여러 정적 사이트 생성기(SSG) 중 VitePress를 선택한 이유는 다음과 같다.

| 기준 | VitePress | 대안 (Docusaurus, Nextra 등) |
|---|---|---|
| **마크다운 기반** | 순수 마크다운으로 콘텐츠 작성 가능 | Docusaurus도 가능하나 MDX 의존 |
| **빌드 속도** | Vite 기반으로 매우 빠름 | Webpack 기반 대비 현저히 빠름 |
| **커스터마이징** | Vue 3 컴포넌트로 자유로운 확장 | React 기반(Docusaurus)은 이 프로젝트와 무관 |
| **번들 크기** | 경량 | 상대적으로 무거움 |
| **한글 지원** | 검색, outline 등에서 한글 처리 양호 | 동등 수준 |

가장 결정적인 이유는 **마크다운만으로 상당히 완성도 높은 문서를 만들 수 있다**는 점이었다. AI 에이전트가 생성하는 산출물이 마크다운 형태이기 때문에, 에이전트 출력 → 사이트 콘텐츠로의 변환 비용이 최소화된다.

### Editorial Paper Style 테마 컨셉

단순한 기술 문서가 아니라, 학술 저널이나 고급 에세이를 연상시키는 디자인을 지향했다. 주요 디자인 원칙:

- **Warm & Papery** — 차가운 흰색이 아닌 따뜻한 아이보리 톤의 배경
- **Serif Typography** — 본문에 세리프 폰트를 사용하여 인쇄물의 질감 구현
- **Academic Table Styling** — 표에 학술 논문 스타일의 깔끔한 디자인 적용
- **Editorial Details** — Drop cap, Section divider(§) 등 인쇄 매체적 디테일

## [LOG LEVEL: DEBUG] 프로젝트 초기화

### 기본 셋업

```bash
# 프로젝트 초기화
npm init -y

# 핵심 의존성 설치
npm install vitepress vue

# 디렉토리 구조 생성
mkdir -p docs/{guide,benchmarks,deployment,usecases,worklog}
mkdir -p docs/.vitepress
mkdir -p docs/public
```

### 디렉토리 구조 설계

최종 디렉토리 구조는 다음과 같다.

```
docs/
├── .vitepress/
│   ├── config.mts          # 사이트 설정 (nav, sidebar, search 등)
│   └── theme/
│       ├── index.ts         # 테마 엔트리
│       └── custom.css       # Editorial 커스텀 스타일
├── public/
│   └── logo.svg             # 사이트 로고
├── index.md                 # 홈페이지 (hero layout)
├── guide/                   # 가이드 섹션 (3 pages)
│   ├── overview.md
│   ├── models.md
│   └── qwen3-deep-dive.md
├── benchmarks/              # 벤치마크 섹션 (5 pages)
│   ├── coding.md
│   ├── reasoning.md
│   ├── multilingual.md
│   ├── long-context.md
│   └── summary.md
├── deployment/              # 배포 섹션 (2 pages)
│   ├── hardware.md
│   └── cost.md
├── usecases/                # 활용사례 섹션 (4 pages)
│   ├── overview.md
│   ├── rag.md
│   ├── code-assistant.md
│   └── document-data.md
└── worklog/                 # 작업 로그 섹션 (5 pages)
    ├── index.md
    ├── phase1-research.md
    ├── phase2-build.md
    ├── phase3-content.md
    └── lessons.md
```

이 구조에서 핵심은 **섹션별 독립성**이다. 각 섹션은 독립적으로 작성, 수정, 빌드 테스트가 가능하며, 이는 Phase 3에서 병렬 에이전트 작업을 가능하게 하는 전제 조건이기도 했다.

## [LOG LEVEL: DEBUG] 테마 커스터마이징 상세

### 폰트 시스템

Editorial 느낌의 핵심은 타이포그래피다. 4종의 Google Fonts를 조합하여 각 요소의 성격에 맞는 폰트를 배정했다.

| 용도 | 폰트 | 선택 이유 |
|---|---|---|
| **헤딩 (h1~h3)** | Playfair Display | 클래식한 디스플레이 세리프, editorial 느낌의 핵심 |
| **본문** | Source Serif 4 | 가독성 뛰어난 본문용 세리프, 긴 글 읽기에 최적화 |
| **한글** | Noto Serif KR | 한글 세리프 폰트 중 가장 안정적인 선택지, 본문과 조화 |
| **코드** | JetBrains Mono | 기술 문서 특성상 코드 블록이 많아 전용 모노스페이스 폰트 필요 |

```css
/* Google Fonts 로딩 (config.mts head에서 처리) */
font-family: 'Source Serif 4', 'Noto Serif KR', Georgia, serif;

h1, h2, h3 {
  font-family: 'Playfair Display', 'Noto Serif KR', serif;
}

code, pre {
  font-family: 'JetBrains Mono', monospace;
}
```

### CSS Custom Properties — Warm Papery 색상 팔레트

VitePress의 CSS Custom Properties를 오버라이드하여 warm tone 색상 팔레트를 구현했다.

```css
:root {
  /* 배경: 순백색 → 아이보리 */
  --vp-c-bg: #faf8f5;
  --vp-c-bg-soft: #f5f0eb;
  --vp-c-bg-mute: #ede6dd;

  /* 텍스트: 순흑색 → 따뜻한 다크 브라운 */
  --vp-c-text-1: #2c2416;
  --vp-c-text-2: #5a4a3a;

  /* 브랜드 컬러: 깊은 와인 레드 */
  --vp-c-brand: #8b4049;
  --vp-c-brand-light: #a65560;
}
```

### Editorial 디테일 요소

#### Drop Cap (첫 글자 장식)

학술지나 매거진에서 볼 수 있는 drop cap 효과를 적용했다.

```css
.vp-doc p:first-of-type::first-letter {
  font-family: 'Playfair Display', serif;
  font-size: 3.2em;
  float: left;
  line-height: 0.85;
  margin-right: 0.08em;
  color: var(--vp-c-brand);
}
```

#### Academic Table Styling

표는 이 리포트의 핵심 콘텐츠 형식이므로 특별히 신경 썼다.

```css
.vp-doc table {
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;  /* 숫자 정렬 */
}

.vp-doc th {
  background: var(--vp-c-bg-soft);
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.85em;
}
```

#### Section Dividers

섹션 구분에 전통적인 인쇄 기호를 활용했다.

```css
.vp-doc hr {
  border: none;
  text-align: center;
}

.vp-doc hr::after {
  content: '§';
  font-family: 'Playfair Display', serif;
  color: var(--vp-c-text-3);
  font-size: 1.2em;
}
```

### 다크 모드 대응

다크 모드에서도 editorial 느낌을 유지하기 위해, 단순 반전이 아닌 "muted parchment dark palette"를 구현했다.

```css
.dark {
  --vp-c-bg: #1a1612;
  --vp-c-bg-soft: #252018;
  --vp-c-bg-mute: #2f2820;
  --vp-c-text-1: #e8e0d4;
  --vp-c-text-2: #b8a890;
  --vp-c-brand: #c2737d;
}
```

핵심은 순수한 검정(#000) 대신 **따뜻한 다크 브라운** 계열을 사용하여, 라이트 모드와 동일한 "papery" 질감을 유지한 것이다.

## [LOG LEVEL: INFO] 설정 파일 (config.mts) 구조

### Navigation 설계

상단 네비게이션은 5개 주요 섹션에 대한 빠른 접근을 제공한다. Benchmarks와 Deployment는 하위 항목이 있어 드롭다운 형태로 구성했다.

```
Home | Overview | Benchmarks ▼ | Deployment ▼ | Use Cases | Work Log
                  ├ Coding       ├ Hardware
                  ├ Reasoning    └ Cost
                  ├ Multilingual
                  └ Long Context
```

### Sidebar 설계

각 섹션별로 독립적인 사이드바를 구성했다. 이렇게 하면 독자가 현재 섹션 내에서의 위치를 쉽게 파악할 수 있고, 관련 페이지 간 이동이 편리하다.

### 검색 및 Outline

- **검색**: VitePress 내장 로컬 검색을 활성화. 한글 검색도 양호하게 동작한다.
- **Outline**: 레벨 2~3 헤딩을 우측에 목차로 표시. 라벨은 "목차"로 한글화했다.

### 한글 최적화 포인트

- `lang: 'ko-KR'` 설정으로 HTML lang 속성 지정
- Noto Serif KR 폰트 로딩으로 한글 세리프 렌더링 보장
- Outline 라벨 한글화 (`'목차'`)
- 한국어-영어 혼용 콘텐츠에서의 줄바꿈 처리 (`word-break: keep-all`)

---

::: tip 핵심 교훈
VitePress는 **마크다운 + 커스텀 CSS**만으로 상당히 완성도 높은 editorial 스타일 문서를 만들 수 있다. 별도의 Vue 컴포넌트 개발 없이도, CSS Custom Properties 오버라이드와 타이포그래피 설계만으로 차별화된 디자인이 가능하다.
:::
