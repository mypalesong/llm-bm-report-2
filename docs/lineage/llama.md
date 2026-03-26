# Llama Family 연대기 (Meta)

## 진화 타임라인

```
2023.02 ── LLaMA 1 (7B/13B/33B/65B dense)
    │         └─ 연구 전용 라이선스, 가중치 유출
    │         └─ 공개 데이터만으로 훈련
    │         └─ 오픈 웨이트 LLM 시대 개막
    │
2023.07 ── Llama 2 (7B/13B/70B)
    │         └─ 최초 상용 라이선스
    │         └─ RLHF Chat 모델
    │         └─ GQA 도입 (70B)
    │
2023.08 ── Code Llama (7B/13B/34B, 코드 특화)
    │         └─ 100K context infilling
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
    │         └─ 모바일/엣지 타겟
    │
2024.12 ── Llama 3.3 (70B)
    │         └─ 405B 성능에 근접, 70B 사이즈
    │
2025.04 ── ★ Llama 4
              └─ Scout: 17B active / 109B total (16 experts), 10M context
              └─ Maverick: 17B active / 400B total (128 experts)
              └─ 최초 Llama MoE 아키텍처
              └─ 네이티브 멀티모달 (이미지, 단편 영상)
              └─ 실사용 평가는 혼합적 반응
```

## 아키텍처 진화

| Version | Architecture | Params | Context | Key Change |
|---------|-------------|--------|---------|------------|
| LLaMA 1 | Dense | 65B max | 2K | Foundation |
| Llama 2 | Dense + GQA | 70B max | 4K | 상용화 |
| Llama 3 | Dense + GQA | 70B max | 8K | 128K vocab |
| Llama 3.1 | Dense | **405B** | 128K | 규모 확장 |
| Llama 3.2 | Dense + Vision | 90B max | 128K | 멀티모달 |
| Llama 4 | **MoE** | 400B/17B active | **10M** | MoE 전환 |

::: tip 출처
[Llama Wikipedia](https://en.wikipedia.org/wiki/Llama_(language_model)) · [Evolution of Meta's Llama LLMs](https://www.modelanalysis.ai/p/the-evolution-of-metas-llama-llms) · [Llama 4 - TechTarget](https://www.techtarget.com/whatis/feature/Meta-Llama-4-explained-Everything-you-need-to-know)
:::
