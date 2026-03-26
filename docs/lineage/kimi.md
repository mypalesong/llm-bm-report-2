# Kimi / Moonshot AI Family 연대기 (月之暗面)

## 진화 타임라인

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
              └─ BrowseComp 78.4% (swarm)
```

## K2 → K2.5 성능 변화

| Benchmark | Kimi K2 (Jun 2025) | Kimi K2.5 (Jan 2026) | 변화 |
|-----------|:---:|:---:|------|
| SWE-bench Verified | 65.8% | 76.8% | **+11.0pt** |
| HumanEval | ~88% | 99.0% | **+11pt** |
| AIME 2025 | — | 96.1% | 프론티어급 |
| MMLU-Pro | ~85% | 92.0% | **+7pt** |
| GPQA Diamond | ~82% | 87.6% | **+5.6pt** |

## K2.5가 상용 모델을 능가하는 영역

| Benchmark | Kimi K2.5 | GPT-5.2 | Claude Opus 4.6 |
|-----------|:---:|:---:|:---:|
| HLE-Full (with tools) | **50.2%** | 45.5% | — |
| BrowseComp (swarm) | **78.4%** | — | — |
| HumanEval | **99.0%** | ~93% | ~92% |
| MMLU-Pro | **92.0%** | ~92% | ~91% |

::: tip 출처
[Kimi K2.5 HuggingFace](https://huggingface.co/moonshotai/Kimi-K2.5) · [Kimi K2.5 GitHub](https://github.com/MoonshotAI/Kimi-K2.5) · [Kimi K2.5 Blog](https://www.kimi.com/blog/kimi-k2-5) · [Kimi K2.5 Codecademy Guide](https://www.codecademy.com/article/kimi-k-2-5-complete-guide-to-moonshots-ai-model)
:::
