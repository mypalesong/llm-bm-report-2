---
title: "Model Landscape: 주요 모델 소개"
description: 2026년 초 주요 오픈소스 및 상용 LLM 모델들의 아키텍처, 파라미터, 핵심 강점을 정리합니다.
---

# Model Landscape: 주요 모델 소개

이 페이지에서는 본 리포트에서 다루는 주요 LLM 모델들을 오픈소스와 상용으로 나누어 소개한다. 각 모델의 아키텍처, 파라미터 규모, 핵심 강점, 대략적인 공개 시점을 카드 형태로 정리했다.

---

## Open-Source Models

### Kimi K2 / K2.5 <Badge type="tip" text="MoE" />

| 항목 | 내용 |
|---|---|
| **개발사** | Moonshot AI |
| **아키텍처** | Mixture-of-Experts (MoE) |
| **파라미터** | ~1T total / 32B active |
| **공개 시점** | K2: 2025년 6월 / K2.5: 2025년 11월 |
| **라이선스** | Apache 2.0 호환 |

**핵심 강점**
- SWE-bench Verified 65.8%로 오픈소스 코딩 벤치마크 최상위권
- Muon optimizer 적용으로 학습 효율성 극대화
- 에이전트 태스크에 특화된 설계 (tool-use, multi-step reasoning)
- K2.5에서 수학/코딩 성능 추가 개선

::: tip Kimi K2.5의 포지션
K2.5는 K2 대비 reasoning과 코딩에서 눈에 띄는 개선을 보이며, 특히 에이전트 기반 워크플로우에서 상용 모델과 직접 경쟁 가능한 수준에 도달했다.
:::

---

### GLM-4.7 <Badge type="tip" text="Dense" />

| 항목 | 내용 |
|---|---|
| **개발사** | Zhipu AI (智谱AI) |
| **아키텍처** | Dense Transformer |
| **파라미터** | ~200B (추정) |
| **공개 시점** | 2026년 1월 |
| **라이선스** | 자체 오픈소스 라이선스 |

**핵심 강점**
- 중국어 태스크에서 최고 수준 성능 — 상용 모델 능가
- 다국어 처리와 긴 컨텍스트(128K+) 이해에서 우수
- 이전 세대 대비 reasoning 능력 대폭 향상
- GLM 시리즈의 성숙한 에코시스템 (ChatGLM 등)

---

### DeepSeek V3.2 / R1 <Badge type="tip" text="MoE" />

| 항목 | 내용 |
|---|---|
| **개발사** | DeepSeek (深度求索) |
| **아키텍처** | MoE (V3.2) / Dense + CoT (R1) |
| **파라미터** | V3.2: ~671B total / ~37B active, R1: ~685B total |
| **공개 시점** | V3.2: 2025년 12월 / R1: 2025년 1월 |
| **라이선스** | MIT |

**핵심 강점**
- V3.2: Multi-head Latent Attention(MLA) + DeepSeekMoE로 극한의 효율성
- R1: Reasoning 특화 — AIME 2024에서 96.3% 기록
- 학습 비용 효율성이 업계 최고 수준 (V3 기준 $5.5M 추정)
- MIT 라이선스로 상업적 활용에 제약 없음

::: info DeepSeek R1의 특이점
R1은 강화학습(RL) 기반 reasoning 모델로, 추론 시 Chain-of-Thought를 자동 생성하며 깊은 사고 과정을 거친다. 응답 속도는 느리지만 수학/과학/코딩 등 복잡한 추론이 필요한 태스크에서 압도적 성능을 발휘한다.
:::

---

### Qwen3-235B-A22B / Qwen 3.5 <Badge type="tip" text="MoE" />

| 항목 | 내용 |
|---|---|
| **개발사** | Alibaba Cloud (통의치엔원 팀) |
| **아키텍처** | Mixture-of-Experts (MoE) |
| **파라미터** | 235B total / 22B active (128 experts 중 8개 활성) |
| **공개 시점** | Qwen3: 2025년 4월 / Qwen 3.5: 2026년 2월 |
| **라이선스** | Apache 2.0 |

**핵심 강점**
- 119개 언어 지원 — 오픈소스 모델 중 최다
- MATH-500 ~96%, AIME 2024 85.7%의 수학 성능
- FP8 양자화 시 4x H100에서 서빙 가능 — 온프레미스 배포의 최적 선택지
- Thinking/Non-thinking 모드 전환 지원

::: warning Qwen 3.5 관련 참고
Qwen 3.5는 2026년 2월에 공개된 최신 모델로, Qwen3 대비 전반적인 성능 향상을 보인다. 다만 본 리포트의 Deep Dive 분석은 온프레미스 배포 레퍼런스가 충분한 Qwen3-235B-A22B를 기준으로 한다.
:::

---

### MiniMax-M2.5 <Badge type="tip" text="MoE" />

| 항목 | 내용 |
|---|---|
| **개발사** | MiniMax |
| **아키텍처** | Mixture-of-Experts (MoE) |
| **파라미터** | ~456B total / ~46B active |
| **공개 시점** | 2025년 9월 |
| **라이선스** | 자체 오픈소스 라이선스 |

**핵심 강점**
- Lightning Attention 기반 하이브리드 아키텍처로 긴 시퀀스 처리 효율적
- 범용 벤치마크에서 안정적인 상위권 성능
- 비용 대비 성능 비율이 우수
- 음성/비전 multimodal 확장 버전 존재

---

### Llama 4 Scout <Badge type="tip" text="MoE" />

| 항목 | 내용 |
|---|---|
| **개발사** | Meta |
| **아키텍처** | Mixture-of-Experts (MoE) |
| **파라미터** | 109B total / 17B active (16 experts 중 1개 활성) |
| **공개 시점** | 2025년 4월 |
| **라이선스** | Llama Community License |

**핵심 강점**
- 10M 토큰의 초장문 컨텍스트 윈도우
- 단일 H100에서도 FP8 서빙 가능한 효율적 설계
- 16개 expert 중 1개만 활성화하는 극단적 효율성
- Meta의 방대한 학습 데이터와 인프라 활용

---

## Commercial Models

### Claude Opus 4.6 <Badge type="warning" text="Commercial" />

| 항목 | 내용 |
|---|---|
| **개발사** | Anthropic |
| **아키텍처** | Dense Transformer (추정) |
| **파라미터** | 비공개 |
| **공개 시점** | 2026년 3월 |
| **접근 방식** | API / Claude.ai / AWS Bedrock |

**핵심 강점**
- SWE-bench Verified 72.4%로 코딩 벤치마크 최상위권
- 복잡한 multi-step reasoning에서 일관된 고품질 출력
- 업계 최고 수준의 안전성(safety)과 instruction following
- 1M 토큰 컨텍스트 윈도우 지원
- Extended thinking 모드로 심층 추론 가능

---

### GPT-5.x Series <Badge type="warning" text="Commercial" />

| 항목 | 내용 |
|---|---|
| **개발사** | OpenAI |
| **아키텍처** | 비공개 (MoE 추정) |
| **파라미터** | 비공개 |
| **공개 시점** | 2025년 하반기 ~ 2026년 초 (단계적) |
| **접근 방식** | API / ChatGPT / Azure OpenAI |

**핵심 강점**
- MMLU ~91.2%, GPQA Diamond 최상위권 등 범용 지식 벤치마크 선두
- Multimodal 능력 크게 강화 (이미지, 오디오, 비디오)
- API 응답 속도와 안정성에서 업계 표준
- 가장 넓은 에코시스템 (플러그인, GPTs, Assistants API)

---

### Gemini 3.1 Pro <Badge type="warning" text="Commercial" />

| 항목 | 내용 |
|---|---|
| **개발사** | Google DeepMind |
| **아키텍처** | 비공개 (MoE 추정) |
| **파라미터** | 비공개 |
| **공개 시점** | 2026년 2월 |
| **접근 방식** | API / Gemini App / Google Cloud Vertex AI |

**핵심 강점**
- 1M+ 토큰의 초장문 컨텍스트 — 대규모 코드베이스, 논문 전체 분석 가능
- Multimodal 네이티브 지원 (텍스트, 이미지, 비디오, 오디오)
- Google 검색 통합(Grounding)으로 실시간 정보 활용
- 코드, 수학, 과학 추론에서 균형 잡힌 고성능

---

## 모델 비교 요약 테이블

| 모델 | 유형 | 아키텍처 | Total Params | Active Params | 컨텍스트 |
|---|---|---|---|---|---|
| Kimi K2.5 | Open | MoE | ~1T | ~32B | 128K |
| GLM-4.7 | Open | Dense | ~200B | ~200B | 128K |
| DeepSeek V3.2 | Open | MoE | ~671B | ~37B | 128K |
| DeepSeek R1 | Open | Dense+CoT | ~685B | ~685B | 128K |
| Qwen3-235B | Open | MoE | 235B | 22B | 128K |
| MiniMax-M2.5 | Open | MoE | ~456B | ~46B | 1M |
| Llama 4 Scout | Open | MoE | 109B | 17B | 10M |
| Claude Opus 4.6 | Commercial | Dense | N/A | N/A | 1M |
| GPT-5.x | Commercial | N/A | N/A | N/A | 128K+ |
| Gemini 3.1 Pro | Commercial | N/A | N/A | N/A | 1M+ |

::: tip 어떤 모델을 선택할 것인가?
모델 선택은 단순히 벤치마크 점수만으로 결정할 문제가 아니다. 데이터 보안 요구 사항, 배포 환경, 사용 언어, 태스크 유형, 비용 구조 등을 종합적으로 고려해야 한다. 이후 섹션에서 각 축에 대한 상세 비교를 제공한다.
:::
