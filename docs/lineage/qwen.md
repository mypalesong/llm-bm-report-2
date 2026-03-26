# Qwen Family 연대기 (Alibaba Cloud / 通义千问)

## 진화 타임라인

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
    │         └─ Hybrid Thinking Mode
    │         └─ 128K base, 262K thinking context
    │
2026.02 ── Qwen 3.5 (397B-A17B 플래그십)
              └─ 17B active (Qwen3의 22B보다 줄임 → 효율 향상)
              └─ LiveCodeBench 83.6, AIME2026 91.3
              └─ Terminal-Bench 133% 향상 (22.5→52.5)
              └─ 비용 60% 절감, 처리량 8x 향상
              └─ IFBench 76.5 (GPT-5.2의 75.4 능가)
```

## 버전별 핵심 혁신

| Version | 핵심 혁신 | 영향 |
|---------|----------|------|
| Qwen 1.0 | 중국 최초 대규모 다국어 오픈소스 LLM | 중국 오픈소스 생태계 시작 |
| Qwen 1.5 | 최초 MoE (A2.7B), 광범위 사이즈 라인업 | 소형~대형 전 구간 커버 |
| Qwen 2.0 | GQA, 128K context, 비전 모델 | 아키텍처 현대화 |
| Qwen 2.5 | 특화 모델 (Coder/Math) | 도메인별 최적화 |
| QwQ | 추론 특화 (chain-of-thought) | 추론 모델 경쟁 진입 |
| **Qwen3** | **119개 언어, Hybrid Thinking, MoE** | **다국어 최강자, Apache 2.0** |
| **Qwen3.5** | **397B/17B MoE, 효율 극대화** | **비용 60%↓, 처리량 8x↑** |

## Qwen3 → Qwen3.5 성능 변화

| Benchmark | Qwen3-235B-A22B | Qwen3.5-397B-A17B | 변화 |
|-----------|:---:|:---:|------|
| SWE-bench Verified | ~50% | 76.4% | **+26.4pt** |
| AIME 2026 | — | 91.3% | — |
| LiveCodeBench v6 | 70.7 (v5) | 83.6 | **+12.9pt** |
| GPQA Diamond | ~68% | 88.4% | **+20.4pt** |
| Terminal-Bench 2.0 | 22.5 | 52.5 | **+133%** |
| IFBench | — | 76.5 | GPT-5.2 능가 |
| MMMU (Vision) | 80.6 | 85.0 | **+4.4pt** |

::: tip 출처
[Qwen Wikipedia](https://en.wikipedia.org/wiki/Qwen) · [Qwen3 GitHub](https://github.com/QwenLM/Qwen3) · [Qwen3.5 GitHub](https://github.com/QwenLM/Qwen3.5) · [Qwen3.5 HuggingFace](https://huggingface.co/Qwen/Qwen3.5-397B-A17B) · [Qwen3 Blog](https://qwenlm.github.io/blog/qwen3/)
:::
