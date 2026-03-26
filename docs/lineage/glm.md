# GLM Family 연대기 (Zhipu AI / 智谱)

## 진화 타임라인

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

## GLM-4.7 vs GLM-5 비교

| Benchmark | GLM-4.7 (Dec 2025) | GLM-5 (Feb 2026) | 변화 |
|-----------|:---:|:---:|------|
| SWE-bench Verified | 73.8% | 77.8% | +4.0pt |
| GPQA Diamond | 85.7% | 86.0% | +0.3pt |
| MMLU | 90.1% | 90.1% | 동일 |
| Chatbot Arena | ~1440 | 1451 | +11 Elo |
| Parameters | 355B MoE | 744B MoE, 40B active | 2x 규모 |

::: tip 출처
[GLM-5 HuggingFace](https://huggingface.co/zai-org/GLM-5) · [GLM-5 NxCode Guide](https://www.nxcode.io/resources/news/glm-5-open-source-744b-model-complete-guide-2026) · [GLM-4.7 Analysis](https://medium.com/@leucopsis/a-technical-analysis-of-glm-4-7-db7fcc54210a) · [GLM-5 Review](https://medium.com/@mlabonne/glm-5-chinas-first-public-ai-company-ships-a-frontier-model-a068cecb74e3)
:::
