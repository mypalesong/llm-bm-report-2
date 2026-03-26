# Hardware & Serving Infrastructure

온프레미스 LLM 배포를 위한 하드웨어 요구사항과 서빙 프레임워크 성능을 분석한다. 2026년 3월 기준, Qwen3-235B-A22B를 중심으로 대형 오픈소스 모델의 실제 운영 환경을 다룬다.

## Qwen3-235B-A22B 하드웨어 요구사항

Qwen3-235B-A22B는 총 235B 파라미터를 보유하지만, MoE(Mixture of Experts) 아키텍처 덕분에 추론 시 활성화되는 파라미터는 **22B에 불과**하다. 이는 동급 Dense 모델 대비 연산량을 대폭 절감하면서도, 전체 파라미터 풀의 지식 용량을 유지할 수 있다는 점에서 배포 관점에서 매우 유리하다.

| Config | VRAM 요구량 | GPU 구성 | 비고 |
|--------|------------|----------|------|
| BF16 (Full Precision) | ~470 GB | 8x A100 80GB / 8x H100 80GB | Reference 구성. 품질 손실 없음 |
| FP8 (Quantized) | ~220–250 GB | 4x H100 80GB | **권장 구성**. 품질 저하 무시 가능 |
| INT4 (Aggressive Quant) | ~120–140 GB | 2x H100 80GB | 일부 태스크에서 품질 저하 관찰 |

::: tip MoE 아키텍처의 배포 이점
MoE 모델은 전체 파라미터를 VRAM에 적재해야 하므로 메모리 요구량은 Dense 모델과 유사하다. 그러나 추론 시 22B 파라미터만 활성화되므로, **연산 처리량(throughput)은 Dense 22B 모델에 가깝다.** 이는 동일 하드웨어에서 더 높은 토큰 생성 속도를 달성할 수 있음을 의미한다.
:::

## vLLM 서빙 구성 예시

FP8 양자화된 Qwen3-235B-A22B를 4x H100 환경에서 vLLM으로 서빙하는 기본 구성은 다음과 같다.

```bash
# vLLM v0.8+ 기준 launch config
python -m vllm.entrypoints.openai.api_server \
  --model Qwen/Qwen3-235B-A22B-FP8 \
  --tensor-parallel-size 4 \
  --max-model-len 32768 \
  --gpu-memory-utilization 0.92 \
  --enable-chunked-prefill \
  --max-num-batched-tokens 65536 \
  --trust-remote-code \
  --port 8000
```

`--enable-chunked-prefill`는 긴 프롬프트의 prefill 단계를 청크 단위로 분할하여 메모리 피크를 억제한다. `--max-num-batched-tokens`은 동시 배치 처리량을 제어하며, H100 환경에서 65536이 안정적인 상한선으로 보고된다.

## 서빙 프레임워크 성능 비교

2026년 초 기준 주요 LLM 서빙 프레임워크의 throughput 비교이다. 측정 조건은 단일 노드, FP16/BF16 기준이며, 모델 크기별 대표값을 정리하였다.

| Framework | 7B 급 (tok/s) | 70B+ 급 (tok/s) | 비고 |
|-----------|:------------:|:---------------:|------|
| **SGLang** | 1,532 | 893 | 최고 throughput. RadixAttention 기반 KV cache 재활용 |
| **vLLM** | 661 | 412 | 가장 널리 배포됨. PagedAttention, 안정적 생태계 |
| **MAX (Modular)** | ~1,620 | ~950 | Mojo 기반 커스텀 커널. 아직 초기 생태계 |
| **LMDeploy** | 1,400 | ~700 | TurboMind 엔진. 중국 커뮤니티 중심 |
| **TGI (HuggingFace)** | ~800 | ~500 | HuggingFace 통합 용이. Flash Attention 지원 |

::: warning 벤치마크 수치 해석 시 주의
위 수치는 단일 요청의 output throughput이 아니라, 다수 동시 요청을 배치 처리한 **총 throughput**이다. 실제 운영 환경에서는 요청 패턴, 시퀀스 길이 분포, KV cache hit rate 등에 따라 성능이 크게 달라진다. 프로덕션 도입 전 자체 워크로드 기반 벤치마크를 반드시 수행해야 한다.
:::

### SGLang의 부상

SGLang은 2025년 하반기부터 vLLM 대비 **2배 이상의 throughput 우위**를 보이며 빠르게 채택이 확산되고 있다. 핵심 기술인 RadixAttention은 반복되는 system prompt나 few-shot 예시의 KV cache를 트리 구조로 관리하여 재연산을 회피한다. 특히 RAG 파이프라인처럼 system prompt가 고정되고 context가 반복적으로 재활용되는 워크로드에서 압도적인 이점을 보인다.

### MAX (Modular)의 가능성

Modular의 MAX 엔진은 Mojo 언어 기반의 커스텀 GPU 커널을 통해 기존 Python/CUDA 스택의 오버헤드를 최소화한다. 벤치마크 수치상 SGLang과 유사하거나 소폭 앞서지만, 아직 모델 지원 범위와 생태계 성숙도 면에서 SGLang이나 vLLM에 미치지 못한다. 장기적으로 주목할 프레임워크이다.

## 대규모 프로덕션 배포 사례

### DeepSeek R1 on vLLM

DeepSeek R1(671B MoE)은 vLLM 기반으로 프로덕션 서빙되는 가장 큰 규모의 오픈소스 모델 중 하나이다. 8x H100 노드에서 FP8 양자화를 적용하여 운영하며, tensor parallelism + pipeline parallelism 조합으로 멀티노드 배포를 수행한다. DeepSeek의 자체 보고에 따르면, 단일 노드 기준 약 **2,000 tok/s**의 aggregate throughput을 달성한 것으로 알려져 있다.

### SGLang on NVIDIA Blackwell (B200)

2025년 말 출시된 NVIDIA B200 GPU(192GB HBM3e)에서 SGLang은 기존 H100 대비 약 **2.5–3배의 throughput 향상**을 보고하였다. FP4 양자화와 결합할 경우 Qwen3-235B급 모델을 **단일 B200 2장**으로 서빙할 수 있는 가능성이 열리며, 이는 배포 비용을 획기적으로 낮출 수 있는 전환점이 될 것으로 전망된다.

## 하드웨어 선택 가이드라인

배포 환경 선택 시 고려해야 할 핵심 요소를 정리하면 다음과 같다.

1. **VRAM이 최우선이다.** MoE 모델은 연산량은 적지만 파라미터 전체를 메모리에 올려야 한다. FP8 양자화를 기본 전략으로 삼되, INT4는 품질 검증 후 적용한다.
2. **H100 FP8이 현시점 최적 가성비이다.** A100은 FP8 네이티브 지원이 없어 BF16으로 운영해야 하므로 VRAM 효율이 절반이다.
3. **서빙 프레임워크는 워크로드에 맞춰 선택한다.** 범용 안정성이 필요하면 vLLM, throughput 극대화가 필요하면 SGLang, HuggingFace 생태계 통합이 중요하면 TGI를 고려한다.
4. **Blackwell 세대 전환을 준비한다.** B200의 192GB HBM3e와 FP4 지원은 대형 모델 배포의 경제성을 근본적으로 변화시킬 것이다.
