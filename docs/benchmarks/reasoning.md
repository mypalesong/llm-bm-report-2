---
title: Reasoning & Math Benchmarks
description: 2026년 주요 LLM의 추론 및 수학 벤치마크 성능 비교 분석
---

# Reasoning & Math Benchmarks

추론(Reasoning)과 수학(Math) 능력은 LLM의 핵심 역량 지표이다. 본 섹션에서는 수학 벤치마크(MATH-500, AIME, GSM8K)와 범용 추론 벤치마크(GPQA Diamond, ARC-AGI-2, MMLU)를 통해 상용 모델과 오픈소스 모델 간의 성능 격차를 분석한다.

## 수학 벤치마크 (Mathematical Reasoning)

### MATH-500

MATH-500은 고등학교~대학 초급 수준의 수학 문제 500개로 구성된 벤치마크이다. 2026년 현재 상위 모델들이 97% 이상을 기록하며 포화 상태에 근접해 있다.

| Model | Type | Score | 전년 대비 |
|:---|:---|:---:|:---:|
| Claude Opus 4.6 | Commercial | 98.2% | +1.4%p |
| Gemini 3.1 Pro | Commercial | 97.9% | +1.8%p |
| Qwen 3.5 | Open-source | 97.8% | +2.1%p |
| GPT-5.4 | Commercial | 97.6% | +1.2%p |
| MiniMax-M2.5 | Open-source | 97.4% | +3.8%p |
| Kimi K2.5 | Open-source | 97.1% | +2.9%p |
| DeepSeek V3.2 | Open-source | 96.8% | +3.2%p |
| GLM-4.7 | Open-source | 95.4% | +4.1%p |

::: tip 핵심 발견
MATH-500에서 상위 8개 모델 간 최대 격차가 2.8%p에 불과하다. Qwen 3.5(97.8%)가 GPT-5.4(97.6%)를 상회하며, 수학 영역에서 오픈소스 모델이 상용 모델과 **동등한 수준**에 도달했음을 입증했다.
:::

### AIME 2025 / AIME 2024

AIME(American Invitational Mathematics Examination)는 고난도 수학 경시대회 문제로, 수학적 창의성과 다단계 추론을 요구한다.

| Model | Type | AIME 2025 | AIME 2024 |
|:---|:---|:---:|:---:|
| Claude Opus 4.6 | Commercial | 86.7% | 92.4% |
| Gemini 3.1 Pro | Commercial | 84.2% | 90.8% |
| GPT-5.4 | Commercial | 83.8% | 89.6% |
| Qwen 3.5 | Open-source | 82.4% | 88.2% |
| Kimi K2.5 | Open-source | 80.1% | 86.4% |
| MiniMax-M2.5 | Open-source | 79.6% | 85.8% |
| DeepSeek V3.2 | Open-source | 76.2% | 82.1% |
| GLM-4.7 | Open-source | 72.8% | 78.4% |

::: info 참고
AIME 2025 문제는 2024 대비 난이도가 상향되어 전반적으로 점수가 낮다. 모델 간 상대적 순위를 비교할 때는 동일 연도 기준으로 평가해야 한다.
:::

### GSM8K

GSM8K(Grade School Math 8K)는 초등학교 수준의 수학 문제 벤치마크이다. 2026년 현재 대부분의 모델이 95% 이상을 달성하여 사실상 포화(saturated) 상태이다.

| Model | Type | Score |
|:---|:---|:---:|
| Claude Opus 4.6 | Commercial | 99.1% |
| GPT-5.4 | Commercial | 98.8% |
| Gemini 3.1 Pro | Commercial | 98.7% |
| Qwen 3.5 | Open-source | 98.6% |
| MiniMax-M2.5 | Open-source | 98.4% |
| Kimi K2.5 | Open-source | 98.2% |
| DeepSeek V3.2 | Open-source | 97.8% |
| GLM-4.7 | Open-source | 97.1% |

GSM8K는 더 이상 모델 간 변별력을 제공하지 못하며, 신규 벤치마크로의 전환이 필요한 시점이다.

## 범용 추론 벤치마크 (General Reasoning)

### GPQA Diamond

GPQA Diamond는 대학원 수준의 과학 문제(물리학, 화학, 생물학)로 구성된 전문가 난이도 벤치마크이다. 해당 분야의 PhD 연구자도 평균 65% 수준의 정확도를 보이는 고난도 평가이다.

| Model | Type | Score | 분야별 최고 |
|:---|:---|:---:|:---|
| Claude Opus 4.6 | Commercial | 78.4% | 물리학 82.1% |
| Gemini 3.1 Pro | Commercial | 77.8% | 화학 80.4% |
| GPT-5.4 | Commercial | 76.2% | 생물학 79.8% |
| Qwen 3.5 | Open-source | 74.8% | 화학 78.2% |
| MiniMax-M2.5 | Open-source | 73.6% | 물리학 76.4% |
| Kimi K2.5 | Open-source | 71.2% | - |
| DeepSeek V3.2 | Open-source | 69.4% | - |

::: info 격차 분석
GPQA Diamond에서 상용-오픈소스 간 격차는 약 3.6%p(Claude Opus 4.6 78.4% vs. Qwen 3.5 74.8%)로, 코딩이나 수학 대비 다소 넓다. 이는 전문 과학 지식 영역에서 상용 모델의 학습 데이터 우위가 여전히 존재함을 시사한다. 다만, 이 격차는 2024년 기준 약 12%p에서 크게 축소된 것이다.
:::

### ARC-AGI-2

ARC-AGI-2(Abstraction and Reasoning Corpus)는 추상적 패턴 인식과 귀납적 추론 능력을 평가하는 벤치마크이다. Few-shot 예시로부터 규칙을 추론하고 새로운 입력에 적용하는 능력을 측정하며, 현존하는 벤치마크 중 LLM에게 가장 도전적인 과제로 평가된다.

| Model | Type | Score | 인간 평균 대비 |
|:---|:---|:---:|:---|
| Claude Opus 4.6 | Commercial | 42.8% | 인간 평균의 약 54% |
| GPT-5.4 | Commercial | 40.2% | 인간 평균의 약 50% |
| Gemini 3.1 Pro | Commercial | 39.6% | 인간 평균의 약 50% |
| Qwen 3.5 | Open-source | 31.4% | 인간 평균의 약 39% |
| MiniMax-M2.5 | Open-source | 29.8% | 인간 평균의 약 37% |
| Kimi K2.5 | Open-source | 26.2% | - |
| DeepSeek V3.2 | Open-source | 22.6% | - |

::: tip 핵심 발견
ARC-AGI-2는 **상용-오픈소스 간 격차가 가장 크게 남아 있는 영역**이다. Claude Opus 4.6(42.8%)과 Qwen 3.5(31.4%) 사이에 11.4%p의 격차가 존재하며, 이는 추상적 추론 능력에서 상용 모델의 우위가 여전히 뚜렷함을 보여준다.
:::

### MMLU (Massive Multitask Language Understanding)

MMLU는 57개 학문 분야에 걸친 지식 및 추론을 평가하는 대규모 벤치마크이다.

| Model | Type | MMLU | MMLU-Pro |
|:---|:---|:---:|:---:|
| Claude Opus 4.6 | Commercial | 92.8% | 84.6% |
| GPT-5.4 | Commercial | 92.4% | 84.2% |
| Gemini 3.1 Pro | Commercial | 92.1% | 83.8% |
| Qwen 3.5 | Open-source | 91.8% | 83.4% |
| MiniMax-M2.5 | Open-source | 91.2% | 82.8% |
| Kimi K2.5 | Open-source | 90.6% | 81.4% |
| DeepSeek V3.2 | Open-source | 89.8% | 80.2% |
| GLM-4.7 | Open-source | 88.4% | 78.6% |

MMLU에서 상용-오픈소스 간 격차는 1.0%p(MMLU 기준)로, 지식 영역에서의 격차는 **사실상 해소**되었다고 평가할 수 있다.

## 종합 격차 분석

### 벤치마크 유형별 격차 현황 (2026 Q1)

| 벤치마크 | 평가 영역 | 격차 (Commercial - Open) | 격차 추세 |
|:---|:---|:---:|:---|
| MATH-500 | 수학 추론 | 0.4%p | 해소됨 |
| GSM8K | 기초 수학 | 0.5%p | 해소됨 (포화) |
| AIME 2025 | 고난도 수학 | 4.3%p | 빠르게 축소 중 |
| MMLU | 지식/추론 | 1.0%p | 해소됨 |
| GPQA Diamond | 전문 과학 | 3.6%p | 축소 중 |
| ARC-AGI-2 | 추상 추론 | 11.4%p | 격차 잔존 |

### 분석: 격차의 이분화

2026년 추론 및 수학 벤치마크에서 나타나는 가장 뚜렷한 패턴은 **격차의 이분화(bifurcation)**이다.

**격차가 해소된 영역:**
- 지식 기반 추론 (MMLU): 대규모 공개 데이터셋의 가용성으로 학습 데이터 격차 소멸
- 수학적 추론 (MATH-500, GSM8K): Chain-of-thought 및 RLCE 기법의 보편화
- 이 영역들은 패턴이 비교적 정형화되어 있어 충분한 학습으로 수렴 가능

**격차가 잔존하는 영역:**
- 추상적 추론 (ARC-AGI-2): 학습 데이터 양만으로 해결되지 않는 근본적 아키텍처 또는 학습 기법의 차이 존재
- 전문 과학 (GPQA Diamond): 고품질 전문 데이터에 대한 접근성 차이
- 이 영역들은 일반화(generalization) 능력의 질적 차이를 반영

::: tip Key Takeaway
수학과 지식 영역에서 오픈소스 모델은 상용 모델과 **동등한 수준**에 도달했다. 그러나 추상적 추론(ARC-AGI-2)에서는 11.4%p의 의미 있는 격차가 잔존하며, 이는 단순한 스케일링이 아닌 **아키텍처 혁신 또는 새로운 학습 패러다임**이 필요함을 시사한다. 실무적으로, 수학/과학 문제 풀이 용도로는 Qwen 3.5가 비용 대비 최적의 선택이며, 복잡한 추상적 추론이 요구되는 연구 목적으로는 여전히 상용 모델(Claude Opus 4.6 또는 Gemini 3.1 Pro)이 권장된다.
:::
