# 오픈소스 LLM 패밀리 연대기 (Model Lineage)

> 마지막 업데이트: 2026년 3월 26일. 2023~2026년 주요 오픈소스 LLM 패밀리의 진화 과정.

## 연대기 타임라인 (전체 요약)

```
2023 ─────────────────────────────────────────────────────────────────
Feb   LLaMA 1 ★ (Meta, 오픈 웨이트 시대 개막)
Mar   ChatGLM (Zhipu AI, 6B)
Apr   Tongyi Qianwen beta (Alibaba)
Jul   Llama 2 (최초 상용 라이선스)
Aug   Qwen-7B 오픈소스 · Falcon 40B
Sep   Mistral 7B ★
Oct   Kimi Chat (200K ctx) · ChatGLM3
Nov   DeepSeek V1 (7B/67B) · Yi-34B
Dec   Mixtral 8x7B ★ · Qwen-72B

2024 ─────────────────────────────────────────────────────────────────
Feb   Gemma 1 (Google) · Mistral Large · Qwen 1.5
Apr   Llama 3 · Mixtral 8x22B · Phi-3
May   DeepSeek-V2 ★ (MLA 혁신, 236B MoE)
Jun   Qwen 2.0 (GQA, 128K) · Gemma 2
Jul   Llama 3.1 (405B, 최대 오픈 dense)
Sep   Qwen 2.5 ★ · DeepSeek-V2.5 · Llama 3.2 (multimodal)
Nov   QwQ-32B (추론 모델) · DeepSeek-R1-Lite Preview
Dec   DeepSeek-V3 ★★ ($5.5M 훈련) · Llama 3.3 · Phi-4 · Falcon 3

2025 ─────────────────────────────────────────────────────────────────
Jan   DeepSeek-R1 ★★ (오픈소스 추론 시대 개막) · MiniMax-01 (4M ctx)
      Mistral Small 3 · Kimi K1.5
Mar   DeepSeek-V3-0324 · Gemma 3 · Mistral Small 3.1
Apr   Qwen3 ★★ (235B MoE, 119 languages) · Llama 4 (10M ctx)
May   DeepSeek-R1-0528
Jun   Kimi K2 (1T MoE, MIT)
Aug   DeepSeek-V3.1
Sep   DeepSeek-V3.2-Exp
Dec   DeepSeek-V3.2-Speciale ★ (IMO 금메달)
      GLM-4.7 ★ (355B MoE) · Mistral Large 3 (675B MoE, Apache 2.0)

2026 ─────────────────────────────────────────────────────────────────
Jan   Kimi K2.5 ★ (SWE 76.8%, HumanEval 99%)
Feb   GLM-5 ★ (744B MoE, Chatbot Arena 1위)
      Qwen 3.5 ★ (397B MoE, 17B active)
      MiniMax-M2.5 ★ (SWE-bench 80.2%, 오픈소스 1위)
      MiMo-V2-Flash (309B, $0.10/M)
Mar   MiMo-V2-Pro (GPT-5.2 근접)
```

## 주요 아키텍처 트렌드

| 시기 | 트렌드 | 대표 모델 |
|------|-------|----------|
| 2023 | Dense Transformer 전성기 | Llama 1/2, Qwen 1, Falcon |
| Early 2024 | MoE 본격 도입 | Mixtral, DeepSeek-V2, Qwen-MoE |
| Mid 2024 | 특화 모델 분화 (Coder/Math/Vision) | Qwen2.5-Coder, Code Llama |
| Late 2024 | 추론 모델 등장 | QwQ, DeepSeek-R1, Kimi K1.5 |
| 2025 | 비용 효율 + 초장문 + 에이전트 | DeepSeek-V3 ($5.5M), Llama 4 (10M ctx) |
| 2026 | 프론티어급 오픈소스 경쟁 | GLM-5, MiniMax M2.5, Kimi K2.5 |

## 패밀리별 상세 연대기

각 모델 패밀리의 상세 진화 과정은 아래 페이지에서 확인하세요:

- [Qwen Family (Alibaba)](/lineage/qwen) — Qwen 1.0 → 3.5
- [DeepSeek Family](/lineage/deepseek) — V1 → V3.2-Speciale
- [Llama Family (Meta)](/lineage/llama) — LLaMA 1 → Llama 4
- [GLM Family (Zhipu AI)](/lineage/glm) — GLM-130B → GLM-5
- [Kimi Family (Moonshot AI)](/lineage/kimi) — Kimi Chat → K2.5
- [Others (MiMo, Mistral, MiniMax)](/lineage/others) — 기타 주요 패밀리

::: tip 출처
[Qwen Wikipedia](https://en.wikipedia.org/wiki/Qwen) · [DeepSeek Wikipedia](https://en.wikipedia.org/wiki/DeepSeek) · [Llama Wikipedia](https://en.wikipedia.org/wiki/Llama_(language_model)) · [Sebastian Raschka - State of LLMs 2025](https://magazine.sebastianraschka.com/p/state-of-llms-2025) · [2025 Open Models Year in Review](https://www.interconnects.ai/p/2025-open-models-year-in-review)
:::
