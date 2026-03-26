# 기타 주요 LLM 패밀리 연대기

## MiMo Family (Xiaomi / 小米)

```
2025.04 ── MiMo-7B (7B, 추론 특화 소형 모델)
    │
2025.12 ── MiMo-V2-Flash (309B MoE, 15B active)
    │         └─ Hybrid Attention + Multi-Token Prediction
    │         └─ SWE-bench 73.4%, AIME 2025 94.1%
    │         └─ $0.10/M input (최저가)
    │
2026.03 ── MiMo-V2-Pro
              └─ GPT-5.2, Claude Opus 4.6에 근접
```

**핵심 혁신**: 15B active 파라미터로 73.4% SWE-bench — **active 파라미터 대비 최고 효율**.

> [MiMo-V2-Flash GitHub](https://github.com/XiaomiMiMo/MiMo-V2-Flash) · [VentureBeat MiMo-V2-Pro](https://venturebeat.com/technology/xiaomi-stuns-with-new-mimo-v2-pro-llm-nearing-gpt-5-2-opus-4-6-performance)

---

## MiniMax Family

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
              └─ SWE-bench 80.2% (오픈소스 1위!)
              └─ 37% faster than M2.1
              └─ $0.30/$1.20 per 1M tokens
              └─ Claude Opus 4.6과 속도 동급
```

**핵심 혁신**: Lightning Attention으로 4M 토큰 컨텍스트 달성. SWE-bench 80.2%로 오픈소스 최고.

> [MiniMax M2.5 Official](https://www.minimax.io/news/minimax-m25) · [MiniMax M2.5 HuggingFace](https://huggingface.co/MiniMaxAI/MiniMax-M2.5)

---

## Mistral Family (Mistral AI, France)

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
              └─ 8-language MMLU ~85.5%
```

**핵심 혁신**: 유럽 독립 AI 기업으로서 MoE 선구자. Apache 2.0으로 완전 개방.

> [Mistral 3 Official](https://mistral.ai/news/mistral-3) · [Mistral Large 3 HuggingFace](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512) · [Mistral Large 3 - IntuitionLabs](https://intuitionlabs.ai/articles/mistral-large-3-moe-llm-explained)

---

## Gemma Family (Google)

```
2024.02 ── Gemma 1 (2B/7B, Gemini 연구 파생)
2024.06 ── Gemma 2 (2B/9B/27B, 지식 증류)
2025.03 ── Gemma 3 (1B/4B/12B/27B, 멀티모달, 128K ctx)
```

## Phi Family (Microsoft)

```
2023.06 ── Phi-1 (1.3B, "교과서 품질" 데이터)
2023.09 ── Phi-1.5
2023.12 ── Phi-2 (2.7B)
2024.04 ── Phi-3 (3.8B/7B/14B Mini/Small/Medium)
2024.12 ── Phi-4 (14B, 합성 데이터 중심, 강한 추론)
```
