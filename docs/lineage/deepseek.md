# DeepSeek Family 연대기 (深度求索)

## 진화 타임라인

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
    │         └─ 14.8T 토큰 훈련, $5.5M 훈련 비용
    │         └─ FP8 혼합 정밀도 훈련
    │         └─ Auxiliary-loss-free MoE 밸런싱
    │
2025.01 ── ★★ DeepSeek-R1 (추론 특화)
    │         └─ R1-Zero: 순수 RL로 추론 능력 획득
    │         └─ R1: Cold-start 데이터 + RL
    │         └─ 증류 버전 (1.5B~70B)
    │         └─ 전세계적 반향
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

## 핵심 기술 혁신

| 버전 | 혁신 | 영향 |
|------|------|------|
| V2 | **MLA (Multi-head Latent Attention)** | KV cache 대폭 절감, MoE 효율화 |
| V3 | FP8 훈련, $5.5M 비용 | 초저비용 프론티어 모델 가능성 입증 |
| R1 | R1-Zero (순수 RL 추론) | SFT 없이도 추론 가능 증명 |
| V3.2-Speciale | Test-time reasoning 극대화 | IMO/IOI 금메달, GPT-5 능가 |

## V3 → V3.2-Speciale 성능 변화

| Benchmark | DeepSeek-V3 (Dec 2024) | V3.2-Speciale (Dec 2025) | 변화 |
|-----------|:---:|:---:|------|
| AIME 2025 | — | 96.0% | 프론티어급 |
| LiveCodeBench | ~75% | 88.7% | +13.7pt |
| SWE-bench | ~55% | 73.1% | +18.1pt |

::: tip 출처
[DeepSeek Wikipedia](https://en.wikipedia.org/wiki/DeepSeek) · [Timeline of DeepSeek](https://timelines.issarice.com/wiki/Timeline_of_DeepSeek) · [DeepSeek Guide - BentoML](https://www.bentoml.com/blog/the-complete-guide-to-deepseek-models-from-v3-to-r1-and-beyond) · [Technical DeepSeek - Sebastian Raschka](https://magazine.sebastianraschka.com/p/technical-deepseek) · [V3.2-Speciale Analysis](https://medium.com/@leucopsis/deepseek-v3-2-speciale-open-weights-reasoning-close-to-the-frontier-models-d43cd5da22d9)
:::
