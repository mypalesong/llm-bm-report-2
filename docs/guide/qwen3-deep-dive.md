---
title: "Qwen3-235B-A22B Deep Dive"
description: Alibaba의 Qwen3-235B-A22B MoE 모델에 대한 심층 분석 — 아키텍처, 벤치마크, 온프레미스 배포, 실전 활용 팁.
---

# Qwen3-235B-A22B Deep Dive

Qwen3-235B-A22B는 Alibaba Cloud의 통의치엔원(Tongyi Qianwen) 팀이 2025년 4월에 공개한 대규모 MoE 언어 모델이다. 공개된 지 약 1년이 지난 현재까지도 온프레미스 배포의 핵심 선택지로 꾸준히 활용되고 있으며, 이 섹션에서는 그 이유를 아키텍처, 벤치마크, 배포 실무의 세 축에서 분석한다.

## MoE 아키텍처 상세

Qwen3-235B-A22B의 아키텍처는 Mixture-of-Experts(MoE) 기반 Transformer이다. 핵심 수치를 정리하면 다음과 같다.

| 항목 | 수치 |
|---|---|
| 총 파라미터 | 235B (2,350억) |
| 활성 파라미터 | 22B (220억) |
| Expert 수 | 128개 |
| 활성 Expert 수 | 토큰당 8개 |
| Attention Heads | GQA (Grouped-Query Attention) |
| 컨텍스트 윈도우 | 128K 토큰 |
| 지원 언어 | 119개 |
| Vocabulary Size | 151,936 |

MoE의 핵심 원리는 간단하다. 각 Transformer 레이어의 FFN(Feed-Forward Network) 블록을 128개의 독립적인 expert로 분리하고, 각 토큰이 들어올 때 router 네트워크가 가장 적합한 8개의 expert를 선택하여 활성화한다. 나머지 120개 expert는 해당 토큰 처리에 관여하지 않으므로, 실제 연산량은 22B Dense 모델과 유사한 수준으로 유지된다.

이 설계의 장점은 명확하다:

- **지식 용량(Capacity)**: 235B 파라미터에 걸쳐 학습된 방대한 지식을 보유
- **연산 효율성**: 추론 시 22B 수준의 연산만 필요
- **메모리 효율성**: FP8 양자화 시 전체 가중치가 ~235GB로, 4x H100(80GB each, 320GB total)에 적재 가능

::: info Expert 활성화의 직관적 이해
128명의 전문가가 있는 컨설팅 회사를 생각해보자. 클라이언트의 질문이 들어오면, 가장 적합한 8명의 전문가가 협력하여 답변한다. 모든 전문가를 동원하는 것보다 훨씬 효율적이면서도, 회사 전체가 보유한 지식의 폭은 유지된다. MoE가 바로 이 원리다.
:::

## 119개 언어 지원의 의미

Qwen3-235B-A22B는 119개 언어를 지원하며, 이는 오픈소스 LLM 중 가장 넓은 언어 커버리지다. 이 숫자가 실무적으로 의미하는 바는 다음과 같다.

1. **다국어 서비스**: 글로벌 서비스를 운영하는 기업이 단일 모델로 다양한 언어권 사용자를 지원할 수 있다
2. **Cross-lingual Transfer**: 한 언어로 된 문서를 다른 언어로 요약하거나, 다국어 RAG 파이프라인을 구축할 때 유리하다
3. **저자원 언어**: 학습 데이터가 부족한 언어에서도 cross-lingual transfer를 통해 합리적인 성능을 제공한다

다만, 119개 언어 모두에서 동일한 품질을 기대하기는 어렵다. 영어, 중국어, 한국어, 일본어 등 주요 언어에서의 성능이 가장 우수하며, 저자원 언어로 갈수록 품질이 떨어지는 것은 자연스러운 현상이다.

## 벤치마크 성능 요약

Qwen3-235B-A22B는 2025년 4월 공개 당시 대부분의 주요 벤치마크에서 최상위권 성능을 기록했다. 아래는 주요 벤치마크 결과다.

| 벤치마크 | 점수 | 비고 |
|---|---|---|
| MATH-500 | ~96.0% | 수학 문제 풀이 — 상용 모델과 1~2p 격차 |
| AIME 2024 | 85.7% | 미국 수학 올림피아드 예선 수준 |
| LiveCodeBench | 70.7 | 실시간 코딩 문제 — 상위권 |
| CodeForces | 2056 Elo | 경쟁 프로그래밍 — 전문가 수준 |
| GPQA Diamond | ~65.0% | 대학원 수준 과학 추론 |
| MMLU | ~86.5% | 범용 지식 |
| Arena Hard | ~92.0 | 실사용자 선호도 기반 |

::: tip 1년 전 모델이지만 여전히 강력한 이유
2025년 4월 공개 이후 DeepSeek V3.2, Kimi K2.5, Qwen 3.5 등 후속 모델들이 등장했지만, Qwen3-235B-A22B가 여전히 널리 쓰이는 이유는 다음과 같다:

1. **검증된 안정성** — 1년간의 커뮤니티 사용으로 edge case와 failure mode가 충분히 파악됨
2. **풍부한 배포 레퍼런스** — vLLM, SGLang 등에서의 최적화가 성숙함
3. **적정 하드웨어 요구** — 4x H100이면 충분, 더 큰 최신 모델은 8x 이상 필요한 경우가 많음
4. **범용 성능의 균형** — 특정 영역에서 최고는 아니지만, 전 영역에서 안정적인 상위권 성능
:::

## 온프레미스 배포: 4x H100 FP8 구성

Qwen3-235B-A22B의 가장 큰 실무적 매력은 합리적인 하드웨어로 자체 서버에 배포할 수 있다는 점이다.

### 하드웨어 요구 사항

| 구성 요소 | 최소 사양 | 권장 사양 |
|---|---|---|
| GPU | 4x NVIDIA H100 80GB | 4x NVIDIA H100 80GB SXM |
| GPU 메모리 | 320GB (FP8 기준) | 320GB |
| 시스템 메모리 | 256GB DDR5 | 512GB DDR5 |
| 스토리지 | 500GB NVMe SSD | 1TB NVMe SSD |
| 네트워크 (GPU간) | NVLink / NVSwitch | NVSwitch 권장 |

FP8(8-bit Floating Point) 양자화를 적용하면 모델 가중치가 약 235GB로 압축되어, 4x H100의 총 VRAM 320GB에 적재할 수 있다. KV-cache와 활성화 메모리를 고려하면 여유가 넉넉하지는 않지만, batch size를 적절히 조절하면 안정적으로 서빙 가능하다.

### vLLM 서빙 설정 예시

```bash
# vLLM으로 Qwen3-235B-A22B 서빙 (4x H100 FP8)
python -m vllm.entrypoints.openai.api_server \
  --model Qwen/Qwen3-235B-A22B-FP8 \
  --tensor-parallel-size 4 \
  --max-model-len 32768 \
  --gpu-memory-utilization 0.92 \
  --enable-prefix-caching \
  --trust-remote-code \
  --port 8000
```

```python
# Python 클라이언트 예시
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="dummy")

response = client.chat.completions.create(
    model="Qwen/Qwen3-235B-A22B-FP8",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "MoE 아키텍처의 장단점을 설명해주세요."}
    ],
    max_tokens=2048,
    temperature=0.7
)

print(response.choices[0].message.content)
```

### SGLang 서빙 설정 예시

```bash
# SGLang으로 Qwen3-235B-A22B 서빙 (4x H100 FP8)
python -m sglang.launch_server \
  --model-path Qwen/Qwen3-235B-A22B-FP8 \
  --tp 4 \
  --context-length 32768 \
  --mem-fraction-static 0.88 \
  --enable-torch-compile \
  --port 30000
```

::: warning 서빙 시 주의 사항
- `max-model-len`을 128K 전체로 설정하면 KV-cache 메모리 부족으로 동시 처리 가능한 요청 수가 크게 줄어든다. 실제 사용 패턴에 맞춰 32K~64K로 제한하는 것을 권장한다.
- FP8 양자화는 BF16 대비 약 1~2%의 성능 저하가 있을 수 있다. 정밀도가 중요한 수학/코딩 태스크에서는 이를 고려해야 한다.
- `gpu-memory-utilization`을 0.95 이상으로 설정하면 OOM(Out of Memory) 위험이 있다. 0.90~0.92를 권장한다.
:::

## Thinking/Non-thinking 모드

Qwen3 시리즈의 독특한 기능 중 하나는 **Thinking 모드와 Non-thinking 모드 전환**이다. Thinking 모드에서는 모델이 Chain-of-Thought 추론을 수행하여 복잡한 문제에 대해 더 정확한 답변을 생성하며, Non-thinking 모드에서는 빠른 응답이 가능하다.

```python
# Thinking 모드 활성화 (vLLM 서빙 시)
response = client.chat.completions.create(
    model="Qwen/Qwen3-235B-A22B-FP8",
    messages=[
        {"role": "user", "content": "다음 적분을 풀어주세요: ∫(x²+1)/(x⁴+1)dx"}
    ],
    extra_body={"chat_template_kwargs": {"enable_thinking": True}}
)
```

Thinking 모드 사용 시 응답 시간이 2~5배 길어질 수 있지만, 수학/과학/코딩 등 추론이 중요한 태스크에서는 정확도가 크게 향상된다. 단순 질의응답이나 번역 등에서는 Non-thinking 모드가 효율적이다.

## 실전 활용 팁과 주의점

### 권장 활용 시나리오

1. **다국어 RAG 파이프라인** — 119개 언어 지원으로, 다양한 언어의 문서를 인덱싱하고 질의응답하는 시스템에 이상적이다.
2. **코드 리뷰 / 생성 보조** — CodeForces 2056 Elo 수준의 코딩 능력으로, 중급 이상의 코드 생성과 리뷰가 가능하다.
3. **기술 문서 요약** — 128K 컨텍스트로 긴 기술 문서를 한 번에 처리할 수 있다.
4. **내부 챗봇 / 어시스턴트** — 데이터가 외부로 유출되지 않는 온프레미스 환경에서 범용 어시스턴트로 활용 가능하다.

### 주의가 필요한 영역

::: warning 알려진 한계
- **최신 정보 부족**: 2025년 초까지의 학습 데이터만 포함하므로, 최신 이벤트나 정보에 대한 답변 품질이 떨어진다. RAG로 보완 필요.
- **환각(Hallucination)**: 여전히 사실과 다른 정보를 자신 있게 생성할 수 있다. Fact-checking 파이프라인 구축 권장.
- **긴 출력의 일관성**: 10K 토큰 이상의 긴 출력에서 반복이나 논리적 불일치가 발생할 수 있다.
- **MoE 특성상 배치 처리**: MoE 모델은 expert 라우팅 오버헤드로 인해 작은 batch에서의 throughput이 Dense 모델 대비 불리할 수 있다.
:::

### 프롬프트 엔지니어링 팁

```markdown
# 효과적인 시스템 프롬프트 예시
You are an expert software engineer. Follow these rules:
1. Always explain your reasoning step by step
2. If you're unsure, say so explicitly
3. Provide code examples with proper error handling
4. Use Korean for explanations, English for code and technical terms
```

- **구조화된 프롬프트**를 사용하면 출력 품질이 향상된다. 마크다운, 번호 리스트 등으로 기대하는 출력 형식을 명확히 지정하자.
- **Few-shot 예시**를 포함하면 특히 분류, 추출 태스크에서 성능이 크게 개선된다.
- **Thinking 모드**는 수학/코딩 등 추론 집약적 태스크에서만 선택적으로 활성화하여 비용을 관리하자.

## 향후 전망

Qwen 3.5가 이미 공개된 상황에서, Qwen3-235B-A22B는 점차 후속 모델에 자리를 넘겨줄 것이다. 그러나 1년간 축적된 커뮤니티 경험, 안정적인 서빙 인프라 지원, 합리적인 하드웨어 요구 사항은 당분간 이 모델의 가치를 유지시킬 것이다. 특히 리스크를 최소화하면서 LLM 온프레미스 배포를 처음 시도하는 조직에게는, 여전히 가장 무난한 첫 선택지라 할 수 있다.
