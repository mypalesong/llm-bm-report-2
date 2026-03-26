---
title: Coding Benchmarks
description: 2026년 주요 LLM의 코딩 벤치마크 성능 비교 및 분석
---

# Coding Benchmarks

2026년 현재, LLM의 코딩 능력은 실무 적용 가능 수준에 도달했다. 본 섹션에서는 SWE-bench Verified, LiveCodeBench, CodeForces, HumanEval 등 주요 벤치마크를 통해 상용(Commercial) 모델과 오픈소스(Open-source) 모델 간의 성능 격차를 분석한다.

## SWE-bench Verified

SWE-bench Verified는 실제 GitHub 이슈를 기반으로 한 소프트웨어 엔지니어링 벤치마크로, 모델이 실제 코드베이스에서 버그를 수정하거나 기능을 구현하는 능력을 평가한다. 2026년 기준 가장 신뢰도 높은 코딩 벤치마크로 간주된다.

| Model | Type | Score | Notes |
|:---|:---|:---:|:---|
| Claude Opus 4.6 | Commercial | 80.8% | Current leader |
| Gemini 3.1 Pro | Commercial | 80.6% | 근소한 차이로 2위 |
| MiniMax-M2.5 | Open-source | 80.2% | 오픈소스 최고 성능, 상용 모델과 0.6%p 차이 |
| GPT-5.4 | Commercial | ~80.0% | 비공식 추정치 포함 |
| Kimi K2.5 | Open-source | 76.8% | Moonshot AI |
| Qwen 3.5 | Open-source | 76.4% | Alibaba Cloud |
| GLM-4.7 | Open-source | 73.8% | Zhipu AI |
| DeepSeek V3.2 | Open-source | 67.8% | 비용 효율성에서는 우위 |

::: tip 핵심 발견
MiniMax-M2.5가 80.2%를 기록하며, 상용 모델 선두 그룹(Claude Opus 4.6, 80.8%)과의 격차가 **0.6%p**로 좁혀졌다. 이는 2024년 말 기준 약 15%p였던 격차가 사실상 해소 단계에 진입했음을 의미한다.
:::

## LiveCodeBench

LiveCodeBench는 시간이 지남에 따라 새로운 문제가 추가되는 동적 벤치마크로, 데이터 오염(data contamination) 문제를 최소화한다. 2025년 7월~2026년 3월 기간의 결과를 기반으로 한다.

| Model | Type | Pass@1 | Pass@5 | Median Solve Time |
|:---|:---|:---:|:---:|:---:|
| Claude Opus 4.6 | Commercial | 68.4% | 82.1% | 14.2s |
| Gemini 3.1 Pro | Commercial | 67.8% | 81.5% | 12.8s |
| GPT-5.4 | Commercial | 66.9% | 80.7% | 15.1s |
| MiniMax-M2.5 | Open-source | 65.2% | 79.8% | 18.6s |
| Kimi K2.5 | Open-source | 62.4% | 76.3% | 22.4s |
| Qwen 3.5 | Open-source | 61.8% | 75.9% | 19.7s |
| DeepSeek V3.2 | Open-source | 58.1% | 72.4% | 21.3s |

::: info 참고
LiveCodeBench에서는 SWE-bench 대비 상용-오픈소스 간 격차가 다소 넓게 나타난다(약 3~5%p). 이는 새로운 유형의 문제에 대한 일반화 능력(generalization)의 차이를 반영한다.
:::

## CodeForces Rating (Competitive Programming)

CodeForces 기반 경쟁 프로그래밍 평가에서는 알고리즘적 사고력과 최적화 능력을 측정한다.

| Model | Type | Estimated Rating | Percentile |
|:---|:---|:---:|:---:|
| Claude Opus 4.6 | Commercial | 2,214 | 99.2% |
| Gemini 3.1 Pro | Commercial | 2,178 | 98.9% |
| GPT-5.4 | Commercial | 2,102 | 98.5% |
| MiniMax-M2.5 | Open-source | 1,986 | 97.4% |
| Kimi K2.5 | Open-source | 1,924 | 96.8% |
| Qwen 3.5 | Open-source | 1,891 | 96.2% |
| DeepSeek V3.2 | Open-source | 1,756 | 94.1% |

## HumanEval / HumanEval+

HumanEval은 함수 단위 코드 생성 능력을 평가하는 벤치마크이다. 상위 모델들이 대부분 95% 이상을 기록하며 포화(saturation) 상태에 가까워졌으나, 강화된 테스트 케이스를 적용한 HumanEval+에서는 여전히 의미 있는 차이가 존재한다.

| Model | Type | HumanEval | HumanEval+ |
|:---|:---|:---:|:---:|
| Claude Opus 4.6 | Commercial | 97.6% | 91.2% |
| Gemini 3.1 Pro | Commercial | 97.2% | 90.8% |
| GPT-5.4 | Commercial | 96.8% | 89.9% |
| MiniMax-M2.5 | Open-source | 96.4% | 89.1% |
| Qwen 3.5 | Open-source | 95.8% | 87.6% |
| Kimi K2.5 | Open-source | 95.2% | 86.8% |
| DeepSeek V3.2 | Open-source | 94.1% | 84.2% |

## 격차 축소 추이 분석

### 연도별 SWE-bench 최고 성능 비교

| 시기 | Commercial 최고 | Open-source 최고 | 격차 |
|:---|:---:|:---:|:---:|
| 2024년 상반기 | 49.0% | 33.2% | 15.8%p |
| 2024년 하반기 | 62.4% | 50.8% | 11.6%p |
| 2025년 상반기 | 72.1% | 65.4% | 6.7%p |
| 2025년 하반기 | 78.2% | 74.6% | 3.6%p |
| 2026년 Q1 | 80.8% | 80.2% | 0.6%p |

이 추이는 오픈소스 모델의 코딩 능력이 상용 모델을 빠르게 추격하고 있음을 명확히 보여준다. 특히 2025년 하반기 이후 격차 축소 속도가 가속화되었으며, 이는 다음 요인들에 기인한다:

1. **Synthetic data 기법의 성숙**: 고품질 코딩 데이터 합성 파이프라인이 오픈소스 커뮤니티에 보편화
2. **Reinforcement Learning from Code Execution (RLCE)**: 코드 실행 결과를 기반으로 한 강화학습 기법의 확산
3. **Agentic scaffolding의 발전**: SWE-bench에서의 multi-step reasoning 및 tool use 전략 개선
4. **중국 AI 기업들의 대규모 투자**: MiniMax, Moonshot, Alibaba 등의 공격적인 오픈소스 전략

### 벤치마크별 격차 현황

| Benchmark | 격차 (Commercial - Open) | 추세 |
|:---|:---:|:---|
| SWE-bench Verified | 0.6%p | 사실상 해소 |
| LiveCodeBench | 3.2%p | 빠르게 축소 중 |
| CodeForces | 228 rating | 완만한 축소 |
| HumanEval+ | 2.1%p | 사실상 해소 |

::: tip Key Takeaway
코딩 벤치마크 전반에서 상용-오픈소스 간 격차는 사실상 해소 단계에 진입했다. SWE-bench Verified 기준 0.6%p, HumanEval+ 기준 2.1%p의 차이는 통계적 유의미성이 낮다. 다만 **새로운 유형의 문제에 대한 일반화 능력**(LiveCodeBench)과 **알고리즘 최적화 능력**(CodeForces)에서는 상용 모델이 여전히 우위를 보이며, 이 영역이 향후 차별화 포인트가 될 것으로 전망된다. 실무 관점에서, 비용 민감도가 높은 코딩 어시스턴트 용도로는 MiniMax-M2.5 또는 Qwen 3.5를 self-hosting 하는 것이 경제적으로 합리적인 선택이 될 수 있다.
:::
