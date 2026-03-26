# Open-Source vs Commercial LLMs: Benchmark & Performance Comparison (March 2026)

> Last updated: March 26, 2026. Data sourced from official model cards, LM Council, Onyx AI leaderboard, Chatbot Arena, SWE-bench, Artificial Analysis, and independent benchmarks. **모든 데이터는 출처 URL과 함께 제공됩니다.**

---

## Table of Contents

1. [Qwen3 대비 최신 모델 성능 개선 분석](#1-qwen3-대비-최신-모델-성능-개선-분석)
2. [Coding Benchmarks](#2-coding-benchmarks)
3. [Reasoning and Math](#3-reasoning-and-math)
4. [Multilingual Capabilities](#4-multilingual-capabilities)
5. [Long Context Handling](#5-long-context-handling)
6. [On-Premises Deployment](#6-on-premises-deployment)
7. [Real-World Use Cases & Test Scenarios](#7-real-world-use-cases--test-scenarios)
8. [모델 패밀리 연대기 (Model Lineage)](#8-모델-패밀리-연대기-model-lineage)
9. [Summary and Recommendations](#9-summary-and-recommendations)

---

## 1. Qwen3 대비 최신 모델 성능 개선 분석

> **핵심 포인트**: Qwen3-235B-A22B (2025년 4월 출시)는 출시 당시 최고 수준이었으나, 이후 10개월간 후속 모델들이 **코딩 +30%, 수학 +15%, 추론 +17%** 수준의 대폭 개선을 이루었다.

### 1.1 Qwen3 → 최신 오픈소스 모델 성능 변화 (절대값)

| Benchmark | Qwen3-235B-A22B (Apr 2025) | GLM-5 (Feb 2026) | Kimi K2.5 (Jan 2026) | MiniMax M2.5 (Feb 2026) | Qwen3.5-397B (Feb 2026) | DeepSeek V3.2-Speciale (Dec 2025) |
|-----------|--------------------------|-------------------|---------------------|------------------------|------------------------|----------------------------------|
| **SWE-bench Verified** | ~50% (with scaffold) | **77.8%** | 76.8% | **80.2%** | 76.4% | 73.1% |
| **AIME 2025** | 81.5% | 92.7%★ | **96.1%** | 86.3% | 91.3%★★ | **96.0%** |
| **LiveCodeBench** | 70.7 (v5) | 89.0% (v6)† | 85.0% | — | 83.6 (v6) | 88.7% |
| **GPQA Diamond** | ~65-71% | 86.0% | 87.6% | 85.2% | **88.4%** | ~82% |
| **HumanEval** | 79.2% | ~90% | **99.0%** | 89.6% | ~92% | ~88% |
| **MMLU(-Pro)** | ~86-88% | 90.1% | **92.0%** | ~88% | 88.5% | 88.5% |

> ★ AIME 2026 기준 / ★★ AIME 2026 기준 / † LiveCodeBench v6은 v5보다 난이도 상승
>
> **Sources**: [Onyx Open LLM Leaderboard](https://onyx.app/open-llm-leaderboard), [GLM-5 HuggingFace](https://huggingface.co/zai-org/GLM-5), [Kimi K2.5 GitHub](https://github.com/MoonshotAI/Kimi-K2.5), [MiniMax M2.5 Official](https://www.minimax.io/news/minimax-m25), [Qwen3.5 HuggingFace](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)

### 1.2 Qwen3 대비 성능 개선율 (%)

| Benchmark | Qwen3 Baseline | 최고 후속모델 | 개선폭 | 개선율 |
|-----------|---------------|-------------|--------|--------|
| SWE-bench Verified | ~50% | MiniMax M2.5: 80.2% | **+30.2 pts** | **+60%** |
| AIME 2025 | 81.5% | Kimi K2.5: 96.1% | **+14.6 pts** | **+18%** |
| LiveCodeBench | 70.7 | GLM-5: 89.0% | **+18.3 pts** | **+26%** |
| GPQA Diamond | ~68% | Qwen 3.5: 88.4% | **+20.4 pts** | **+30%** |
| HumanEval | 79.2% | Kimi K2.5: 99.0% | **+19.8 pts** | **+25%** |
| MMLU | ~87% | Kimi K2.5: 92.0% | **+5.0 pts** | **+6%** |

### 1.3 2025년 초(Early 2025) vs 2026년 초(Early 2026) 오픈소스 SOTA 비교

| Benchmark | 2025년 초 오픈소스 SOTA | 2026년 초 오픈소스 SOTA | 개선폭 | 상용모델 격차 변화 |
|-----------|----------------------|----------------------|--------|------------------|
| SWE-bench Verified | DeepSeek R1: 49.2% | MiniMax M2.5: **80.2%** | **+31 pts** | 격차 31pt → **0.6pt** (거의 소멸) |
| AIME 2025 | DeepSeek R1: 87.5% | Kimi K2.5: **96.1%** | **+8.6 pts** | 격차 12pt → **4pt** |
| GPQA Diamond | DeepSeek R1: 71.5% | Qwen 3.5: **88.4%** | **+16.9 pts** | 격차 20pt → **6pt** |
| MMLU | DeepSeek R1: 90.8% | Kimi K2.5: **92.0%** | **+1.2 pts** | **격차 소멸** (동률) |
| LiveCodeBench | Qwen3: 70.7 | GLM-5: **89.0%** | **+18.3 pts** | 대폭 축소 |
| Chatbot Arena Elo | ~1380 | GLM-5: **1451** | **+71 pts** | 상위 상용모델과 동급 |

> **핵심 발견**: 2025년 초에는 오픈소스와 상용 모델 간 격차가 15-20pt였으나, 2026년 초 현재 **대부분 영역에서 5pt 이내로 수렴**했다. SWE-bench에서는 **0.6pt 차이**로 사실상 동률이다.
>
> **Source**: [Open Source vs Proprietary LLMs 2025 - WhatLLM](https://whatllm.org/blog/open-source-vs-proprietary-llms-2025), [The State Of LLMs 2025 - Sebastian Raschka](https://magazine.sebastianraschka.com/p/state-of-llms-2025), [Onyx Open LLM Leaderboard](https://onyx.app/open-llm-leaderboard)

### 1.4 검증 가능한 테스트 시나리오

Qwen3 대비 최신 모델의 성능 개선을 검증할 수 있는 구체적 시나리오:

| 테스트 시나리오 | 벤치마크 | 검증 방법 | 기대 차이 |
|--------------|---------|----------|----------|
| **실제 GitHub 이슈 해결** | SWE-bench Verified | 500개 실제 Python 리포지토리 이슈로 코드 수정 생성 | Qwen3 대비 +30pt |
| **수학 올림피아드 문제** | AIME 2025/2026 | AMC/AIME 기출문제 30문항 Pass@1 측정 | Qwen3 대비 +15pt |
| **대학원 수준 과학 문제** | GPQA Diamond | 물리/화학/생물 448문항 MCQ | Qwen3 대비 +20pt |
| **코딩 대회 문제** | LiveCodeBench v6 | Codeforces/ICPC 수준 알고리즘 문제 | Qwen3 대비 +18pt |
| **에이전트 코딩** | Terminal-Bench 2.0 | CLI 기반 멀티스텝 코딩 작업 | Qwen3 22.5 → Qwen3.5 52.5 (+133%) |
| **멀티모달 추론** | MMMU / MathVision | 이미지 포함 문제 해결 | Qwen3-VL 80.6 → 3.5: 85.0 |
| **지시 따르기** | IFBench | 복잡한 지시문 정확도 | Qwen3.5: 76.5 (GPT-5.2: 75.4 능가) |

> **Source**: [SWE-bench Leaderboards](https://www.swebench.com/), [SWE-rebench](https://swe-rebench.com), [Qwen 3.5 Complete Guide](https://techie007.substack.com/p/qwen-35-the-complete-guide-benchmarks), [BenchLM.ai Coding](https://benchlm.ai/coding)

---

## 2. Coding Benchmarks

### SWE-bench Verified (Real-World Software Engineering)

> ⚠️ **참고**: OpenAI는 모든 프론티어 모델에서 SWE-bench Verified 학습 데이터 오염을 확인하고, SWE-Bench Pro 사용을 권고하고 있음. ([Source](https://www.morphllm.com/swe-bench-pro))

| Rank | Model | Type | SWE-bench Verified | Release | Notes |
|------|-------|------|-------------------|---------|-------|
| 1 | Claude Opus 4.6 | Commercial | **80.8%** | Mar 2026 | Current overall leader |
| 2 | Gemini 3.1 Pro | Commercial | 80.6% | Feb 2026 | Near-tied for 1st |
| 3 | **MiniMax-M2.5** | **Open-source** | **80.2%** | Feb 2026 | **최고 오픈소스, 37% faster** |
| 4 | GPT-5.4 | Commercial | ~80.0% | Mar 2026 | Estimated |
| 5 | GLM-5 | Open-source | 77.8% | Feb 2026 | 744B MoE, 40B active |
| 6 | **Kimi K2.5** | **Open-source** | **76.8%** | Jan 2026 | Moonshot AI, MIT license |
| 7 | Qwen 3.5-397B | Open-source | 76.4% | Feb 2026 | Alibaba, Apache 2.0 |
| 8 | GLM-4.7 | Open-source | 73.8% | Dec 2025 | 355B MoE, SWE-rebench top |
| 9 | **MiMo-V2-Flash** | **Open-source** | **73.4%** | Feb 2026 | Xiaomi, 309B/15B active, $0.10/M input |
| 10 | DeepSeek V3.2-Speciale | Open-source | 73.1% | Dec 2025 | Contest-grade reasoning |
| 11 | DeepSeek V3.2 | Open-source | 67.8% | Sep 2025 | |
| 12 | Kimi K2 | Open-source | 65.8% | Mid 2025 | |
| — | Qwen3-235B-A22B | Open-source | ~50% | Apr 2025 | **1년 전 모델 (baseline)** |
| — | DeepSeek R1 | Open-source | 49.2% | Jan 2025 | Reasoning-focused |

> **Sources**: [SWE-bench Leaderboard](https://www.swebench.com/), [BenchLM.ai](https://benchlm.ai/coding), [MiniMax M2.5 Official](https://www.minimax.io/news/minimax-m25), [Onyx Best LLMs for Coding 2026](https://onyx.app/insights/best-llms-for-coding-2026)

### LiveCodeBench (Algorithmic Coding)

| Model | LiveCodeBench v6 | Type | Notes |
|-------|-----------------|------|-------|
| DeepSeek V3.2-Speciale | **90.0%** | Open-source | Contest-grade, high latency |
| GLM-4.7 (Thinking) | **89.0%** | Open-source | Best practical balance |
| DeepSeek V3.2 | 88.7% | Open-source | |
| MiMo-V2-Flash | **87.0%** | Open-source | Xiaomi, cost-efficient |
| Kimi K2.5 | 85.0% | Open-source | |
| Qwen 3.5-397B | 83.6 | Open-source | |
| Qwen3-235B-A22B | 70.7 (v5) | Open-source | **Baseline (2025)** |

> **Source**: [WhatLLM Best Open Source Models Feb 2026](https://whatllm.org/blog/best-open-source-models-february-2026), [Onyx Open LLM Leaderboard](https://onyx.app/open-llm-leaderboard)

### HumanEval (Function-Level Code Gen)

| Model | HumanEval (pass@1) | Notes |
|-------|--------------------|----|
| Kimi K2.5 | **99.0%** | Benchmark 사실상 포화 |
| Qwen 3.5 | ~92% | |
| Claude Opus 4.6 | ~92% | |
| GLM-5 | ~90% | |
| MiniMax M2.5 | 89.6% | |
| DeepSeek V3.2 | ~88% | |
| Qwen3-235B-A22B | 79.2% | **Baseline** |

**Key Takeaway**: SWE-bench에서 오픈소스(MiniMax M2.5: 80.2%)와 상용(Claude Opus 4.6: 80.8%) 간 격차가 **0.6pt**로 사실상 소멸. HumanEval은 Kimi K2.5가 99%로 오픈소스가 역전. Qwen3 대비 SWE-bench **+30pt**, HumanEval **+20pt** 개선.

---

## 3. Reasoning and Math

### Mathematics Benchmarks

| Model | Type | AIME 2025 | AIME 2026 | MATH-500 | GSM8K |
|-------|------|-----------|-----------|----------|-------|
| GPT-5.2 | Commercial | **100%** | **96.7%** | ~99% | ~99% |
| DeepSeek V3.2-Speciale | Open-source | **96.0%** | — | ~98% | ~98% |
| Kimi K2.5 | Open-source | **96.1%** | — | **98.0%** | ~98% |
| GLM-4.7 | Open-source | 95.7% | — | ~97% | ~97% |
| MiMo-V2-Flash | Open-source | **94.1%** | — | ~96% | ~97% |
| Claude Opus 4.6 | Commercial | ~95% | **93.3%** | ~98% | ~98% |
| Gemini 3.1 Pro | Commercial | ~96% | ~95% | ~98% | ~99% |
| Qwen 3.5-397B | Open-source | — | **91.3%** | ~97% | ~97% |
| GLM-5 | Open-source | — | 92.7% | ~97% | ~97% |
| DeepSeek V3.2 | Open-source | 89.3% | — | ~95% | ~96% |
| Qwen3-235B-A22B | Open-source | **81.5%** | — | ~96% | ~96% |
| DeepSeek R1 | Open-source | 87.5% | — | 97.3% | ~97% |

> **주목**: DeepSeek V3.2-Speciale는 IMO 2025와 IOI 2025에서 금메달 획득, GPT-5를 능가. ([Source](https://medium.com/@leucopsis/deepseek-v3-2-speciale-open-weights-reasoning-close-to-the-frontier-models-d43cd5da22d9))

### Science and Reasoning Benchmarks

| Model | Type | GPQA Diamond | ARC-AGI-2 | MMLU(-Pro) |
|-------|------|-------------|-----------|------|
| Gemini 3.1 Pro | Commercial | **94.3%** | **77.1%** | ~92% |
| Qwen 3.5-397B | Open-source | **88.4%** | ~60% | 88.5% |
| Kimi K2.5 | Open-source | 87.6% | ~58% | **92.0%** |
| Claude Opus 4.6 | Commercial | ~88% | 68.8% | ~91% |
| GPT-5.1 | Commercial | 88.1% | 52.9% | ~92% |
| GLM-5 | Open-source | 86.0% | ~57% | 90.1% |
| GLM-4.7 | Open-source | 85.7% | ~55% | 90.1% |
| MiniMax M2.5 | Open-source | 85.2% | — | ~88% |
| DeepSeek V3.2 | Open-source | 79.9% | ~48% | 88.5% |
| Qwen3-235B-A22B | Open-source | ~68% | — | ~87% |
| DeepSeek R1 | Open-source | 71.5% | ~45% | 90.8% |

> **Sources**: [LM Council Benchmarks Mar 2026](https://lmcouncil.ai/benchmarks), [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models), [GLM-5 NxCode Guide](https://www.nxcode.io/resources/news/glm-5-open-source-744b-model-complete-guide-2026)

**Key Takeaway**: 수학에서 DeepSeek V3.2-Speciale와 Kimi K2.5가 96%+ AIME 2025를 달성해 GPT-5.2에 근접. MMLU에서는 Kimi K2.5(92.0%)가 상용 모델과 완전 동률. Qwen3 대비 AIME +15pt, GPQA +20pt 개선. 격차는 2024년 15-20pt에서 2026년 **5pt 이내**로 축소.

---

## 4. Multilingual Capabilities

### Language Support

| Model | Languages Supported | Multilingual Training Data |
|-------|--------------------|-|
| Qwen3.5-397B / Qwen3-235B | **119 languages/dialects** | ~36+ trillion tokens |
| Mistral Large 3 | 8+ languages (MMLU) | Undisclosed |
| DeepSeek V3.2 | Primarily English + Chinese | ~15 trillion tokens |
| Kimi K2.5 | English + Chinese focus | ~15.5 trillion tokens |
| Llama 4 | ~12 languages | ~30 trillion tokens |
| GPT-5 | 50+ languages | Undisclosed |
| Claude Opus 4.6 | 30+ languages | Undisclosed |

> **Source**: [Qwen vs DeepSeek Multilingual - MachineTranslation.com](https://www.machinetranslation.com/blog/qwen-vs-deepseek), [Mistral 3 - DataCamp](https://www.datacamp.com/blog/mistral-3)

### Multilingual Benchmark Performance

| Model | MGSM (Multilingual Math) | MMMLU (Multilingual) | MTEB Multilingual |
|-------|--------------------------|---------------------|-------------------|
| Qwen3.5/Qwen3-235B | **Best-in-class** | **Best-in-class** | Embedding: 70.58 (No.1) |
| Mistral Large 3 | Strong (8 langs) | 85.5% (8-lang MMLU) | N/A |
| DeepSeek V3.2 | Strong (EN/ZH) | Strong (EN/ZH) | N/A |
| GPT-5 | Strong across languages | Strong | N/A |
| Claude Opus 4.6 | Strong across languages | Strong | N/A |

### CJK (Chinese/Japanese/Korean) Performance

- **Chinese**: Qwen3/3.5와 DeepSeek 모두 우수. Qwen이 고전 중국어에서 미세 우위.
- **Japanese**: Qwen3이 광범위한 다국어 훈련으로 명확히 우위. DeepSeek은 적절하나 특화 부족.
- **Korean**: Qwen3에 전용 한국어 훈련 데이터 포함. DeepSeek과 Llama는 한국어 능력 제한적.
- **Commercial**: GPT-5는 CJK 전반적으로 강함. Claude는 일본어/중국어 강하나 한국어 약간 열세.

**Key Takeaway**: Qwen3/3.5는 여전히 다국어 분야 최강. 119개 언어 지원과 MTEB 1위. Mistral Large 3가 유럽 언어에서 강세 추가.

---

## 5. Long Context Handling

### Context Window Support

| Model | Max Context | Architecture | Effective Context |
|-------|-------------|-------------|-------------------|
| Llama 4 Scout | **10M tokens** | MoE (109B/17B active) | NIAH@10M OK, 복잡 태스크 ~1M |
| Gemini 3.x Pro | **1M-2M tokens** | Dense | Excellent at 1M+ |
| Qwen3.5-397B | 128K-262K | MoE (397B/17B active) | Good up to 128K |
| Mistral Large 3 | **256K tokens** | MoE (675B/41B active) | Good up to 256K |
| GLM-4.7 | **200K tokens** | MoE (355B) | Strong long-context |
| DeepSeek V3.2 | 128K | MoE (671B/37B active) | Good up to 128K |
| Kimi K2.5 | 128K | MoE (~1T/32B active) | Strong long-context |
| Claude Opus 4.6 | 200K (1M available) | Dense | Excellent up to 1M |
| GPT-5 | 128K-1M | Dense | Good up to 128K+ |

> **Source**: [Mistral 3 - Mistral AI](https://mistral.ai/news/mistral-3), [Best Models for LM Studio](https://www.mayhemcode.com/2026/03/best-models-for-lm-studio-llama-4-qwen3.html)

### DeepSeek Sparse Attention (DSA)

DeepSeek introduced Sparse Attention, cutting attention complexity from quadratic to near-linear. This makes 128K context prompts feasible on current hardware where they previously caused memory issues.

**Key Takeaway**: 초장문(1M+)은 상용(Gemini) 우위. 128K-256K에서는 오픈소스(Mistral Large 3, GLM-4.7, Qwen3.5) 충분히 경쟁적.

---

## 6. On-Premises Deployment

### 6.1 주요 오픈소스 모델 하드웨어 요구사양

| Model | Total Params | Active Params | FP8 VRAM | Recommended GPU Setup |
|-------|-------------|---------------|----------|----------------------|
| Qwen3-235B-A22B | 235B | 22B | ~220-250 GB | 4x H100-80GB |
| Qwen3.5-397B-A17B | 397B | 17B | ~400 GB | 8x H100-80GB |
| GLM-5 | 744B | 40B | ~750 GB | 16x H100-80GB |
| GLM-4.7 | 355B | ~32B | ~350 GB | 4-8x H100-80GB |
| Kimi K2.5 | ~1T | 32B | ~1TB+ | 16x H100-80GB |
| DeepSeek V3.2 | 671B | 37B | ~650 GB | 8x H100-80GB |
| MiMo-V2-Flash | 309B | **15B** | ~300 GB | 4x H100-80GB |
| MiniMax M2.5 | — | — | — | API 전용 |
| Mistral Large 3 | 675B | 41B | ~650 GB | 8x H100-80GB |

> **효율성 포인트**: MiMo-V2-Flash는 15B active로 73.4% SWE-bench 달성 — active 파라미터 대비 최고 효율.
>
> **Source**: [MiMo-V2-Flash GitHub](https://github.com/XiaomiMiMo/MiMo-V2-Flash), [Qwen3.5 Unsloth Guide](https://unsloth.ai/docs/models/qwen3.5)

### 6.2 모델별 실전 추론 성능 비교 (Production Serving)

#### 핵심 서빙 성능 비교

| | Qwen3-235B | Qwen3.5-397B | DeepSeek V3.2 | Kimi K2.5 | MiMo-V2-Flash | GLM-5 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **최소 GPU** | 4x H100 | 8x H100 | 8x H100 | 8x H200 | 4x H100 | 16x H100 |
| **Single-user tok/s** | ~75 | ~40-50 | ~33 | ~30-40 | **~130** | ~25-30 |
| **Batch throughput** | ~4,600 | ~2,500 | ~3,000 | ~2,000 | ~5,000+ | ~1,500 |
| **TTFT** | **~250ms** | ~400ms | ~500ms | ~600ms | 2.3s | ~700ms |
| **Active Params** | 22B | 17B | 37B | 32B | **15B** | 40B |
| **SWE-bench** | ~50% | 76.4% | 67.8% | 76.8% | 73.4% | 77.8% |

> **Sources**: [Baseten Qwen3 Benchmarks](https://www.baseten.co/blog/day-zero-benchmarks-for-qwen-3-with-sglang-on-baseten/), [DeepSeek V3 8xH100 Benchmarks](https://github.com/dzhsurf/deepseek-v3-r1-deploy-and-benchmarks), [MiMo-V2-Flash Artificial Analysis](https://artificialanalysis.ai/models/mimo-v2-0206), [Kimi K2.5 Deploy Guide](https://github.com/MoonshotAI/Kimi-K2.5/blob/master/docs/deploy_guidance.md)

#### Qwen3-235B 상세 (SGLang, FP8, 4x H100)

| 동시접속 | Per-user tok/s | 총 throughput | TTFT |
|:---:|:---:|:---:|:---:|
| 1 | **~75** | ~75 | ~100ms |
| 32 | ~45 | **~1,400** | ~250ms |
| 384 | ~12 | **~4,600** | ~800ms |

#### DeepSeek V3.2 상세 (8x H100, AWQ)

| 동시접속 | Per-user tok/s | 총 throughput | 비고 |
|:---:|:---:|:---:|------|
| 1 | ~33 | ~33 | |
| 15 | ~20 | ~300 | ITL 50ms 임계치 도달 |
| 100+ | ~6 | **~620** | 개별 응답 지연 급증 |
| H200 Wide-EP | — | **2,200/GPU** | InfiniBand 필수 |

#### MiMo-V2-Flash 특징
- **Output speed 130 tok/s** — Artificial Analysis 65개 모델 중 **1위**
- MTP(Multi-Token Prediction) 레이어를 Speculative Decoding으로 재활용 → **2.6x 디코딩 가속**
- 동일 4x H100에서 Qwen3 대비 **73% 빠른 생성 속도**

#### 4x H100 인프라에서의 선택

| 모델 | tok/s | SWE-bench | 최적 용도 |
|------|:---:|:---:|----------|
| **Qwen3-235B (FP8)** | ~75 | ~50% | 다국어 119개 언어 |
| **MiMo-V2-Flash (FP8)** | **~130** | **73.4%** | **가성비 최강, 코딩** |

### 6.3 Serving Framework Benchmarks (Tokens/sec)

| Framework | tok/s (8B model, H100) | 특장점 | 비고 |
|-----------|:---:|--------|------|
| **SGLang** | **~16,200** | Multi-turn 10-20% 빠름, RadixAttention | MoE 대형 모델 최적 |
| **LMDeploy** | **~16,100** | INT4에서 2.4x 빠름, TTFT 최저 | 양자화 모델 최적 |
| vLLM | ~12,500 | 가장 성숙한 생태계 | Wide-EP(DeepSeek) 최적 |
| TGI | ~8,000 | HuggingFace 통합 | 간편 배포 |

> **Source**: [vLLM vs SGLang vs LMDeploy 2026](https://blog.premai.io/vllm-vs-sglang-vs-lmdeploy-fastest-llm-inference-engine-in-2026/), [SGLang vs vLLM Benchmark](https://medium.com/@saidines12/sglang-vs-vllm-part-1-benchmark-performance-3231a41033ca)

### 6.3 Cost Comparison: On-Prem vs API

#### API Pricing (March 2026)

| Provider | Model | Input (per 1M tokens) | Output (per 1M tokens) |
|----------|-------|-----------------------|------------------------|
| **MiMo-V2-Flash** | Xiaomi | **$0.10** | **$0.30** |
| DeepSeek | V3.2 | $0.27 | $1.10 |
| MiniMax | M2.5 | $0.30 | $1.20 |
| DeepSeek | R1 | $0.55 | $2.19 |
| Google | Gemini 2.5 Pro | $1.25-$10.00 | $2.50-$10.00 |
| OpenAI | GPT-4o | $2.50 | $10.00 |
| Anthropic | Sonnet 4.6 | $3.00 | $15.00 |
| OpenAI | GPT-5 | $10.00 | $30.00 |
| Anthropic | Opus 4.6 | $15.00 | $75.00 |

> **주목**: MiMo-V2-Flash는 $0.10/M input으로 GPT-4o 대비 **25배 저렴**, Claude Opus 대비 **150배 저렴**.
>
> **Source**: [Artificial Analysis MiMo-V2-Flash](https://artificialanalysis.ai/models/mimo-v2-0206), [LLM API Pricing - CostGoat](https://costgoat.com/compare/llm-api)

#### Breakeven Analysis

| Daily Token Volume | Cheaper Option | Savings |
|-------------------|----------------|---------|
| < 5M tokens/day | **API (MiMo/DeepSeek)** | No idle cost, $0.10-0.27/M |
| 5M - 100M tokens/day | **Depends** | Factor in engineering + ops |
| > 100M tokens/day | **Self-hosted** | Up to 86% cost savings |
| Privacy-mandated | **Self-hosted** | Regardless of volume |

---

## 7. Real-World Use Cases & Test Scenarios

### 7.1 RAG Pipeline Performance

| Capability | Best Open-Source | Best Commercial | Notes |
|-----------|-----------------|----------------|-------|
| Multi-hop reasoning | **DeepSeek R1** | Claude Opus 4.6 | R1's reasoning chain excels |
| Large doc retrieval (262K) | **Qwen3.5-397B** | Gemini 3.x (1M+) | Qwen3.5 MoE efficiency |
| Conflicting source resolution | DeepSeek V3.2-Speciale | GPT-5 | Speciale reasoning depth |
| Multilingual RAG | **Qwen3/3.5** | GPT-5 | 119-language support |

### 7.2 Code Assistant Performance

| Task | Best Open-Source | Best Commercial | Gap |
|------|-----------------|----------------|-----|
| Bug fixing (SWE-bench) | **MiniMax M2.5 (80.2%)** | Claude Opus 4.6 (80.8%) | **0.6 pts** |
| Code generation (HumanEval) | **Kimi K2.5 (99%)** | Claude Opus 4.6 (~92%) | **오픈소스 역전** |
| Code competition (LiveCodeBench) | **DeepSeek V3.2-Speciale (90%)** | — | **오픈소스 우위** |
| Agentic coding (200+ tool calls) | Kimi K2 Thinking | Claude Opus 4.6 | Near-parity |
| Terminal operations | **Qwen 3.5 (52.5)** | — | Terminal-Bench 2.0 |

### 7.3 새로운 모델 등장: Emerging Players

| Model | Organization | Release | Active Params | Key Strength |
|-------|-------------|---------|---------------|-------------|
| **MiMo-V2-Flash** | Xiaomi | Feb 2026 | 15B | SWE-bench 73.4% at $0.10/M — **최고 가성비** |
| **MiMo-V2-Pro** | Xiaomi | Mar 2026 | — | GPT-5.2/Opus 4.6에 근접한 성능 |
| **Mistral Large 3** | Mistral AI | Dec 2025 | 41B | Apache 2.0, 256K ctx, 유럽 생태계 |
| **GLM-5** | Zhipu AI | Feb 2026 | 40B | SWE-bench 77.8%, Terminal-Bench 최강 |

> **Sources**: [VentureBeat MiMo-V2-Pro](https://venturebeat.com/technology/xiaomi-stuns-with-new-mimo-v2-pro-llm-nearing-gpt-5-2-opus-4-6-performance), [Mistral 3 Official](https://mistral.ai/news/mistral-3), [GLM-5 Medium Review](https://medium.com/@mlabonne/glm-5-chinas-first-public-ai-company-ships-a-frontier-model-a068cecb74e3)

---

## 8. 모델 패밀리 연대기 (Model Lineage)

### 8.1 Qwen Family (Alibaba Cloud / 通义千问)

```
2023.04 ── Tongyi Qianwen (통의천문) beta 출시
2023.08 ── Qwen-7B 오픈소스 공개
2023.09 ── 일반 공개 (규제 승인 후)
2023.12 ── Qwen-72B, Qwen-1.8B 공개
    │
2024.02 ── Qwen 1.5 (0.5B~110B 라인업)
    │         └─ 최초 MoE: Qwen1.5-MoE-A2.7B
    │         └─ 32K context, 다국어 강화
    │
2024.06 ── Qwen 2.0 (0.5B~72B + 57B-A14B MoE)
    │         └─ GQA 도입, 128K context
    │         └─ Qwen2-VL (비전) 출시
    │
2024.09 ── Qwen 2.5 (0.5B~72B)
    │         └─ Qwen2.5-Coder, Qwen2.5-Math 특화 모델
    │         └─ 벤치마크 대폭 상승
    │
2024.11 ── QwQ-32B-Preview (추론 특화, o1 대응)
    │
2025.04 ── ★ Qwen3 (235B-A22B 플래그십)  ◄── 현재 사용 모델
    │         └─ Apache 2.0 라이선스
    │         └─ 119개 언어, 36T 토큰 훈련
    │         └─ Hybrid Thinking Mode (Thinking/Non-Thinking)
    │         └─ 128K base, 262K thinking context
    │
2026.02 ── Qwen 3.5 (397B-A17B 플래그십)
              └─ 17B active (Qwen3의 22B보다 오히려 줄임 → 효율↑)
              └─ LiveCodeBench 83.6, AIME2026 91.3
              └─ Terminal-Bench 133% 향상 (22.5→52.5)
              └─ 비용 60%↓, 처리량 8x↑ (vs 이전 세대)
              └─ IFBench 76.5 (GPT-5.2의 75.4 능가)
```

> **Sources**: [Qwen Wikipedia](https://en.wikipedia.org/wiki/Qwen), [Qwen3 GitHub](https://github.com/QwenLM/Qwen3), [Qwen3.5 GitHub](https://github.com/QwenLM/Qwen3.5), [Qwen3.5 HuggingFace](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)

### 8.2 DeepSeek Family (深度求索)

```
2023.11 ── DeepSeek LLM V1 (7B/67B dense)
    │         └─ DeepSeek-Coder V1 (1.3B~33B)
    │
2024.05 ── DeepSeek-V2 (236B/21B active MoE)
    │         └─ ★ MLA (Multi-head Latent Attention) 혁신
    │         └─ KV cache 대폭 절감
    │         └─ DeepSeek-Coder-V2 출시
    │
2024.09 ── DeepSeek-V2.5 (chat + coder 통합)
    │
2024.11 ── DeepSeek-R1-Lite Preview (추론 모델 미리보기)
    │
2024.12 ── ★ DeepSeek-V3 (671B/37B active MoE)
    │         └─ 14.8T 토큰 훈련, $5.5M 훈련 비용 (파격적)
    │         └─ FP8 혼합 정밀도 훈련
    │         └─ Auxiliary-loss-free MoE 밸런싱
    │
2025.01 ── ★ DeepSeek-R1 (추론 특화)
    │         └─ R1-Zero: 순수 RL로 추론 능력 획득 (SFT 없이)
    │         └─ R1: Cold-start 데이터 + RL
    │         └─ 증류 버전 (1.5B~70B, Qwen/Llama 기반)
    │         └─ 전세계적 반향, 오픈소스 추론 모델 시대 개막
    │
2025.03 ── DeepSeek-V3-0324 (프론트엔드 개선)
2025.05 ── DeepSeek-R1-0528 (MIT 라이선스)
2025.08 ── DeepSeek-V3.1 (MIT 라이선스)
2025.09 ── DeepSeek-V3.1-Terminus / V3.2-Exp
    │
2025.12 ── ★ DeepSeek-V3.2-Speciale (API 전용)
              └─ Contest-grade 추론 엔진
              └─ AIME 2025: 96%, IMO/IOI 금메달
              └─ LiveCodeBench 88.7%
              └─ GPT-5 능가 (일부 추론 벤치마크)
```

> **Sources**: [DeepSeek Wikipedia](https://en.wikipedia.org/wiki/DeepSeek), [Timeline of DeepSeek](https://timelines.issarice.com/wiki/Timeline_of_DeepSeek), [DeepSeek Guide - BentoML](https://www.bentoml.com/blog/the-complete-guide-to-deepseek-models-from-v3-to-r1-and-beyond), [Sebastian Raschka - Technical DeepSeek](https://magazine.sebastianraschka.com/p/technical-deepseek)

### 8.3 Llama Family (Meta)

```
2023.02 ── LLaMA 1 (7B/13B/33B/65B dense)
    │         └─ 연구 전용 라이선스, 가중치 유출
    │         └─ 공개 데이터만으로 훈련
    │
2023.07 ── Llama 2 (7B/13B/70B)
    │         └─ 최초 상용 라이선스
    │         └─ RLHF Chat 모델
    │         └─ GQA 도입 (70B)
    │
2023.08 ── Code Llama (7B/13B/34B, 코드 특화)
    │
2024.04 ── Llama 3 (8B/70B)
    │         └─ 새 토크나이저 (128K vocab)
    │         └─ 15T+ 토큰 훈련
    │
2024.07 ── Llama 3.1 (8B/70B/405B)
    │         └─ 405B: 최대 오픈 dense 모델
    │         └─ 128K context
    │
2024.09 ── Llama 3.2 (1B/3B edge + 11B/90B multimodal)
    │         └─ 최초 Llama 비전 모델
    │
2024.12 ── Llama 3.3 (70B, 405B 성능에 근접)
    │
2025.04 ── ★ Llama 4
              └─ Scout: 17B active / 109B total (16 experts), 10M context
              └─ Maverick: 17B active / 400B total (128 experts)
              └─ 최초 Llama MoE 아키텍처
              └─ 네이티브 멀티모달 (이미지, 단편 영상)
              └─ 실사용 평가는 혼합적 반응
```

> **Sources**: [Llama Wikipedia](https://en.wikipedia.org/wiki/Llama_(language_model)), [Evolution of Meta's Llama LLMs](https://www.modelanalysis.ai/p/the-evolution-of-metas-llama-llms)

### 8.4 GLM Family (Zhipu AI / 智谱)

```
2022.08 ── GLM-130B (양방향 dense, 130B)
    │
2023.03 ── ChatGLM-6B (대화형)
2023.06 ── ChatGLM2-6B (32K context, FlashAttention)
2023.10 ── ChatGLM3-6B (도구 사용, 에이전트)
    │
2024.01 ── GLM-4 (128K context, GLM-4V 멀티모달)
2024.06 ── GLM-4-9B 오픈소스
2024.08 ── GLM-4-Plus (API)
    │
2025.01 ── GLM-Z1 (추론 특화)
    │
2025.12 ── ★ GLM-4.7 (355B MoE)
    │         └─ SWE-bench 73.8%, AIME 2025 95.7%
    │         └─ 200K context, IFEval 88.0
    │         └─ "가장 균형 잡힌 오픈소스 모델"
    │
2026.02 ── ★ GLM-5 (744B MoE, 40B active)
              └─ SWE-bench 77.8%, Terminal-Bench 최강
              └─ Chatbot Arena Elo 1451 (오픈소스 1위)
              └─ 중국 최초 공개 상장 AI 기업의 프론티어 모델
```

> **Sources**: [GLM-5 HuggingFace](https://huggingface.co/zai-org/GLM-5), [GLM-4.7 Technical Analysis](https://medium.com/@leucopsis/a-technical-analysis-of-glm-4-7-db7fcc54210a), [GLM-5 Maxime Labonne](https://medium.com/@mlabonne/glm-5-chinas-first-public-ai-company-ships-a-frontier-model-a068cecb74e3)

### 8.5 Kimi / Moonshot AI Family (月之暗面)

```
2023.10 ── Kimi Chat (200K context, 업계 최초 초장문)
    │         └─ Proprietary API
    │
2025.01 ── Kimi K1.5 (추론 모델, RL 기반 장문 사고)
    │         └─ 논문 공개, RL scaling 연구
    │
2025.06 ── Kimi K2 (1T MoE, 32B active)
    │         └─ 오픈 웨이트 (MIT 라이선스)
    │         └─ Thinking 모델: 200-300 연속 tool call 안정
    │         └─ SWE-bench 65.8%
    │
2026.01 ── ★ Kimi K2.5
              └─ SWE-bench 76.8%, HumanEval 99%
              └─ AIME 2025: 96.1%
              └─ MMLU-Pro 92.0% (상용모델 동률)
              └─ HLE-Full 50.2% (GPT-5.2의 45.5% 능가)
              └─ 네이티브 비전 (어댑터 없이)
```

> **Sources**: [Kimi K2.5 HuggingFace](https://huggingface.co/moonshotai/Kimi-K2.5), [Kimi K2.5 Blog](https://www.kimi.com/blog/kimi-k2-5), [Kimi K2.5 Codecademy Guide](https://www.codecademy.com/article/kimi-k-2-5-complete-guide-to-moonshots-ai-model)

### 8.6 MiMo Family (Xiaomi / 小米)

```
2025.04 ── MiMo-7B (7B, 추론 특화 소형 모델)
    │
2025.12 ── MiMo-V2-Flash (309B MoE, 15B active)
    │         └─ Hybrid Attention + Multi-Token Prediction
    │         └─ SWE-bench 73.4%
    │         └─ AIME 2025: 94.1%
    │         └─ $0.10/M input (최저가)
    │
2026.03 ── MiMo-V2-Pro
              └─ GPT-5.2, Claude Opus 4.6에 근접
              └─ 상세 벤치마크 공개 대기 중
```

> **Sources**: [MiMo-V2-Flash GitHub](https://github.com/XiaomiMiMo/MiMo-V2-Flash), [VentureBeat MiMo-V2-Pro](https://venturebeat.com/technology/xiaomi-stuns-with-new-mimo-v2-pro-llm-nearing-gpt-5-2-opus-4-6-performance)

### 8.7 Mistral Family (Mistral AI, France)

```
2023.09 ── Mistral 7B (7B dense, sliding window attention)
2023.12 ── Mixtral 8x7B (46.7B/~13B active MoE)
    │
2024.02 ── Mistral Large (프로프라이어터리)
2024.04 ── Mixtral 8x22B (176B/~44B active MoE)
2024.07 ── Mistral NeMo 12B, Mistral Large 2 (123B)
2024.09 ── Pixtral (멀티모달), Mistral Small (22B)
    │
2025.01 ── Mistral Small 3 (24B, Apache 2.0)
2025.03 ── Mistral Small 3.1 (24B + vision)
    │
2025.12 ── ★ Mistral Large 3 (675B MoE, 41B active)
              └─ Apache 2.0 전면 오픈소스
              └─ 256K context, 멀티모달
              └─ GPT-5.2 성능의 92% at 15% 비용
              └─ LMArena 오픈소스 2위 (non-reasoning)
```

> **Sources**: [Mistral 3 Official](https://mistral.ai/news/mistral-3), [Mistral Large 3 - IntuitionLabs](https://intuitionlabs.ai/articles/mistral-large-3-moe-llm-explained), [Mistral Large 3 HuggingFace](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512)

### 8.8 MiniMax Family

```
2023    ── MiniMax abab5 (프로프라이어터리 API)
    │
2025.01 ── MiniMax-01 (456B MoE, 45.9B active)
    │         └─ Lightning Attention (선형 어텐션)
    │         └─ 4M token context (하이브리드 아키텍처)
    │
2025.03 ── MiniMax-M1 (추론 모델)
    │
2026.02 ── ★ MiniMax-M2.5
              └─ SWE-bench 80.2% (오픈소스 1위)
              └─ 37% faster than M2.1
              └─ $0.30/$1.20 (input/output per 1M tokens)
              └─ Claude Opus 4.6과 속도 동급
```

> **Sources**: [MiniMax M2.5 Official](https://www.minimax.io/news/minimax-m25), [MiniMax M2.5 HuggingFace](https://huggingface.co/MiniMaxAI/MiniMax-M2.5), [MiniMax M2.5 Unsloth](https://unsloth.ai/docs/models/minimax-m25)

---

## 9. Summary and Recommendations

### 9.1 The State of Open vs Commercial (March 2026)

| Dimension | Gap Status | Leader | 2025 대비 변화 |
|-----------|-----------|--------|--------------|
| Knowledge (MMLU) | **격차 소멸** | Tied (Kimi K2.5 92.0% ≈ commercial ~92%) | 격차 2pt → 0pt |
| Math (AIME 2025) | **격차 거의 소멸** | Kimi K2.5 96.1% ← GPT-5.2 100% | 격차 12pt → 4pt |
| Science (GPQA) | **격차 축소 중** | Commercial (94.3% vs open 88.4%) | 격차 20pt → 6pt |
| Production coding | **격차 사실상 소멸** | MiniMax M2.5 80.2% ← Opus 4.6 80.8% | 격차 31pt → **0.6pt** |
| Code generation | **오픈소스 역전** | **Kimi K2.5 99% HumanEval** | 격차 -7pt (open wins) |
| Algorithmic coding | **오픈소스 역전** | **V3.2-Speciale 90% LiveCodeBench** | 격차 -10pt+ (open wins) |
| Abstract reasoning (ARC-AGI-2) | **격차 존재** | Gemini 77.1% vs open ~60% | 17pt gap 유지 |
| Multilingual | **오픈소스 우위** | Qwen3/3.5 (119 languages) | 변함없음 |
| Long context (1M+) | **상용 우위** | Gemini (1-2M native) | 변함없음 |
| Cost efficiency | **오픈소스 압도** | MiMo $0.10/M (Claude의 1/150) | 더 벌어짐 |
| Inference speed | **오픈소스 우위** | 3,000+ tok/s vs ~600 API | 변함없음 |

### 9.2 핵심 발견: 2025→2026 1년간 변화

1. **SWE-bench 격차 31pt → 0.6pt**: 실제 소프트웨어 엔지니어링에서 오픈소스가 상용에 사실상 도달
2. **수학 올림피아드**: DeepSeek V3.2-Speciale가 IMO/IOI 금메달, GPT-5 능가
3. **HumanEval 역전**: Kimi K2.5 (99%)가 모든 상용 모델을 능가
4. **가격 혁명**: MiMo-V2-Flash $0.10/M으로 최저가 갱신 (1년 전 DeepSeek $0.27 대비 63% 추가 절감)
5. **중국 모델 다양화**: Alibaba(Qwen), DeepSeek, Moonshot(Kimi), Zhipu(GLM), Xiaomi(MiMo), MiniMax — 6개 조직이 프론티어급 경쟁
6. **추론 시간 스케일링**: 2026년 진보의 상당 부분이 훈련이 아닌 **추론 시간 최적화**에서 발생

### 9.3 Top Open-Source Models by Use Case (March 2026)

| Use Case | Recommended Model | Why |
|----------|------------------|-----|
| **General-purpose (Best overall)** | Kimi K2.5 | MMLU 92%, AIME 96.1%, HumanEval 99% |
| **Production bug fixing** | MiniMax M2.5 | SWE-bench **80.2%** (오픈소스 1위) |
| **Algorithmic/competition coding** | DeepSeek V3.2-Speciale | LiveCodeBench 90%, IMO/IOI 금메달 |
| **Agentic coding (multi-step)** | Kimi K2 Thinking | 200-300 연속 tool call 안정 |
| **Terminal/CLI operations** | GLM-5 or Qwen 3.5 | Terminal-Bench 최강 |
| **Math/reasoning** | DeepSeek V3.2-Speciale | AIME 96%, IMO 금메달 |
| **Multilingual** | Qwen3.5-397B | 119 languages, MTEB No.1 |
| **On-prem efficiency (best $/perf)** | MiMo-V2-Flash | 15B active, SWE-bench 73.4%, $0.10/M |
| **On-prem (기존 Qwen3 인프라)** | Qwen3-235B-A22B (FP8) | 4x H100, 검증된 안정성 |
| **Long context (256K)** | Mistral Large 3 | Apache 2.0, 256K, 675B MoE |
| **Budget deployment** | Qwen3-30B (MoE, 3B active) | Single GPU, 262K context |
| **Multimodal + Vision** | Kimi K2.5 | Native vision, MathVista 90.1% |

### 9.4 Qwen3-235B-A22B 사용자를 위한 권장사항

현재 Qwen3-235B-A22B를 사용 중이라면:

1. **즉시 교체 불필요**: Qwen3는 여전히 강력하며, 4x H100 FP8 인프라에서 안정적으로 운영 가능
2. **업그레이드 검토 시점**:
   - SWE-bench 성능이 핵심이라면 → **Qwen3.5-397B** (동일 생태계, 8x H100 필요)
   - 수학/추론이 핵심이라면 → **DeepSeek V3.2** 또는 **Kimi K2.5**
   - 비용 최적화가 핵심이라면 → **MiMo-V2-Flash** (15B active, 4x H100)
3. **Qwen3.5는 같은 Qwen 생태계**이므로 마이그레이션 비용이 가장 낮음

---

## Sources (전체)

### Model Cards & Official Releases
- [Qwen3.5-397B-A17B HuggingFace](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)
- [Qwen3.5 GitHub](https://github.com/QwenLM/Qwen3.5)
- [Qwen3 Official Blog](https://qwenlm.github.io/blog/qwen3/)
- [Qwen3 Technical Report (arXiv)](https://arxiv.org/html/2505.09388v1)
- [Qwen Wikipedia](https://en.wikipedia.org/wiki/Qwen)
- [GLM-5 HuggingFace](https://huggingface.co/zai-org/GLM-5)
- [GLM-5 Complete Guide - NxCode](https://www.nxcode.io/resources/news/glm-5-open-source-744b-model-complete-guide-2026)
- [GLM-4.7 Technical Analysis](https://medium.com/@leucopsis/a-technical-analysis-of-glm-4-7-db7fcc54210a)
- [Kimi K2.5 GitHub](https://github.com/MoonshotAI/Kimi-K2.5)
- [Kimi K2.5 HuggingFace](https://huggingface.co/moonshotai/Kimi-K2.5)
- [Kimi K2.5 Blog](https://www.kimi.com/blog/kimi-k2-5)
- [MiniMax M2.5 Official](https://www.minimax.io/news/minimax-m25)
- [MiniMax M2.5 HuggingFace](https://huggingface.co/MiniMaxAI/MiniMax-M2.5)
- [MiMo-V2-Flash GitHub](https://github.com/XiaomiMiMo/MiMo-V2-Flash)
- [MiMo-V2-Flash Technical Report (arXiv)](https://arxiv.org/html/2601.02780v1)
- [DeepSeek Wikipedia](https://en.wikipedia.org/wiki/DeepSeek)
- [DeepSeek Guide - BentoML](https://www.bentoml.com/blog/the-complete-guide-to-deepseek-models-from-v3-to-r1-and-beyond)
- [DeepSeek V3.2-Speciale Analysis](https://medium.com/@leucopsis/deepseek-v3-2-speciale-open-weights-reasoning-close-to-the-frontier-models-d43cd5da22d9)
- [DeepSeek Timeline](https://timelines.issarice.com/wiki/Timeline_of_DeepSeek)
- [Llama Wikipedia](https://en.wikipedia.org/wiki/Llama_(language_model))
- [Llama 4 Explained - TechTarget](https://www.techtarget.com/whatis/feature/Meta-Llama-4-explained-Everything-you-need-to-know)
- [Mistral 3 Official](https://mistral.ai/news/mistral-3)
- [Mistral Large 3 HuggingFace](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512)

### Benchmarks & Leaderboards
- [Onyx Open LLM Leaderboard](https://onyx.app/open-llm-leaderboard)
- [Onyx Best Open Source LLMs 2026](https://onyx.app/insights/best-open-source-llms-2026)
- [Onyx Best LLMs for Coding 2026](https://onyx.app/insights/best-llms-for-coding-2026)
- [LM Council Benchmarks Mar 2026](https://lmcouncil.ai/benchmarks)
- [Artificial Analysis Models](https://artificialanalysis.ai/leaderboards/models)
- [Artificial Analysis MiMo-V2-Flash](https://artificialanalysis.ai/models/mimo-v2-0206)
- [SWE-bench Leaderboards](https://www.swebench.com/)
- [SWE-rebench Leaderboard](https://swe-rebench.com)
- [BenchLM.ai Coding](https://benchlm.ai/coding)
- [SWE-Bench Pro](https://www.morphllm.com/swe-bench-pro)
- [WhatLLM Best Open Source Models Feb 2026](https://whatllm.org/blog/best-open-source-models-february-2026)

### Analysis & Comparison
- [Chinese AI Models Compared 2026 - AI Crucible](https://ai-crucible.com/articles/chinese-models-comparison/)
- [DeepSeek V3 vs Qwen3 Max - Spectrum AI Lab](https://spectrumailab.com/blog/deepseek-v4-vs-qwen3-max-thinking-chinese-ai-models-beating-gpt5)
- [Open Source vs Proprietary LLMs 2025 - WhatLLM](https://whatllm.org/blog/open-source-vs-proprietary-llms-2025)
- [The State Of LLMs 2025 - Sebastian Raschka](https://magazine.sebastianraschka.com/p/state-of-llms-2025)
- [Technical DeepSeek Tour - Sebastian Raschka](https://magazine.sebastianraschka.com/p/technical-deepseek)
- [Open-Source LLM Revolution 2026 - AlphaMatch](https://www.alphamatch.ai/blog/open-source-llm-comparison-blog-2026)
- [VentureBeat MiMo-V2-Pro](https://venturebeat.com/technology/xiaomi-stuns-with-new-mimo-v2-pro-llm-nearing-gpt-5-2-opus-4-6-performance)
- [GLM-5 Review - Maxime Labonne](https://medium.com/@mlabonne/glm-5-chinas-first-public-ai-company-ships-a-frontier-model-a068cecb74e3)
- [Kimi K2.5 Complete Guide - Codecademy](https://www.codecademy.com/article/kimi-k-2-5-complete-guide-to-moonshots-ai-model)
- [Qwen 3.5 Complete Guide](https://techie007.substack.com/p/qwen-35-the-complete-guide-benchmarks)
- [Evolution of Meta's Llama LLMs](https://www.modelanalysis.ai/p/the-evolution-of-metas-llama-llms)
- [Mistral Large 3 - IntuitionLabs](https://intuitionlabs.ai/articles/mistral-large-3-moe-llm-explained)

### Infrastructure & Cost
- [DeepSeek V3.2 Matches GPT-5 at 10x Lower Cost - Introl](https://introl.com/blog/deepseek-v3-2-open-source-ai-cost-advantage)
- [vLLM vs TensorRT-LLM vs SGLang H100 Benchmarks - Spheron](https://www.spheron.network/blog/vllm-vs-tensorrt-llm-vs-sglang-benchmarks/)
- [vLLM vs SGLang vs LMDeploy 2026 - PremAI](https://blog.premai.io/vllm-vs-sglang-vs-lmdeploy-fastest-llm-inference-engine-in-2026/)
- [SGLang vs vLLM Benchmark](https://medium.com/@saidines12/sglang-vs-vllm-part-1-benchmark-performance-3231a41033ca)
- [Baseten Qwen3 Day Zero Benchmarks](https://www.baseten.co/blog/day-zero-benchmarks-for-qwen-3-with-sglang-on-baseten/)
- [DeepSeek V3 8xH100 Benchmarks](https://github.com/dzhsurf/deepseek-v3-r1-deploy-and-benchmarks)
- [vLLM Large Scale Serving (Wide-EP)](https://blog.vllm.ai/2025/12/17/large-scale-serving.html)
- [MiMo-V2-Flash Artificial Analysis](https://artificialanalysis.ai/models/mimo-v2-0206)
- [SGLang MiMo-V2-Flash Day-0 Support](https://lmsys.org/blog/2025-12-16-mimo-v2-flash/)
- [Kimi K2.5 vLLM Guide](https://docs.vllm.ai/projects/recipes/en/latest/moonshotai/Kimi-K2.5.html)
- [Kimi K2.5 Deploy Guide](https://github.com/MoonshotAI/Kimi-K2.5/blob/master/docs/deploy_guidance.md)
- [Qwen3.5 GPU Requirements](https://apxml.com/posts/qwen-3-5-system-requirement-vram-guide)
- [LLM Hosting Cost 2026 - AI Superior](https://aisuperior.com/llm-hosting-cost/)
- [LLM API Pricing - CostGoat](https://costgoat.com/compare/llm-api)
- [Qwen3.5 Unsloth Guide](https://unsloth.ai/docs/models/qwen3.5)
- [MiniMax M2.5 Unsloth Guide](https://unsloth.ai/docs/models/minimax-m25)

### Benchmark Methodology
- [SWE-bench Verified - OpenAI](https://openai.com/index/introducing-swe-bench-verified/)
- [What skills does SWE-bench evaluate? - Epoch AI](https://epoch.ai/blog/what-skills-does-swe-bench-verified-evaluate)
- [GPQA Diamond - Epoch AI](https://epoch.ai/benchmarks/gpqa-diamond)
- [Artificial Analysis Intelligence Benchmarking Methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
- [SWE-bench FAQ](https://www.swebench.com/SWE-bench/faq/)
