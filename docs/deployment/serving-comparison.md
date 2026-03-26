# 실전 서빙 관점: 모델별 추론 성능 비교

> 마지막 업데이트: 2026년 3월 26일. 실제 프로덕션 서빙 환경 기준.

## 핵심 요약

| | Qwen3-235B | Qwen3.5-397B | DeepSeek V3/V3.2 | Kimi K2.5 | MiMo-V2-Flash | GLM-5 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **최소 GPU** | 4x H100 | 8x H100 | 8x H100 | 8x H200 | 4x H100 | 16x H100 |
| **Single-user tok/s** | ~75 | ~40-50 | ~33 | ~40 | ~130 | ~25-30 |
| **Batch tok/s (총합)** | ~4,600 | ~2,500 | ~3,000 | ~2,000 | ~5,000+ | ~1,500 |
| **TTFT** | ~250ms | ~400ms | ~500ms | ~600ms | **2.3s** | ~700ms |
| **Active Params** | 22B | 17B | 37B | 32B | **15B** | 40B |

---

## 1. Qwen3-235B-A22B (현재 사용 모델)

### 하드웨어 구성

| 구성 | VRAM | GPU 세팅 | 비고 |
|------|------|---------|------|
| BF16 (풀 정밀도) | ~470 GB | 8x H100-80GB | 참조 배포 |
| **FP8 (권장)** | **~220-250 GB** | **4x H100-80GB** | **운영 권장** |
| INT4 (4-bit) | ~120-140 GB | 2x H100-80GB | 품질 저하 있음 |

### 추론 성능 (SGLang, FP8, 4x H100)

| 시나리오 | 동시접속 | Per-user tok/s | 총 throughput | TTFT |
|---------|:---:|:---:|:---:|:---:|
| **단일 사용자** | 1 | **~75 tok/s** | ~75 tok/s | ~100ms |
| **일반 운영** | 32 | ~45 tok/s | **~1,400 tok/s** | ~250ms |
| **최대 배치** | 384 | ~12 tok/s | **~4,600 tok/s** | ~800ms |

### MoE 아키텍처 이점
- 235B 총 파라미터 중 **22B만 활성** (128개 expert 중 8개 선택)
- 추론 연산량은 22B dense 모델 수준 → 4x H100으로 충분
- Expert Parallelism (EP)으로 GPU 간 expert 분배: TP4에서 GPU당 32 expert

### 권장 vLLM 배포 설정

```bash
# FP8, 4x H100 구성
python -m vllm.entrypoints.openai.api_server \
  --model Qwen/Qwen3-235B-A22B-FP8 \
  --tensor-parallel-size 4 \
  --max-model-len 131072 \
  --enable-chunked-prefill \
  --max-num-batched-tokens 131072 \
  --gpu-memory-utilization 0.85
```

### 권장 SGLang 배포 설정

```bash
# SGLang은 vLLM 대비 ~2.3x 빠른 throughput
python -m sglang.launch_server \
  --model Qwen/Qwen3-235B-A22B-FP8 \
  --tp 4 \
  --context-length 131072 \
  --chunked-prefill-size 8192
```

::: tip 출처
[Baseten Qwen3 Day Zero Benchmarks](https://www.baseten.co/blog/day-zero-benchmarks-for-qwen-3-with-sglang-on-baseten/) · [Qwen Speed Benchmark](https://qwen.readthedocs.io/en/latest/getting_started/speed_benchmark.html) · [Qwen3 HuggingFace](https://huggingface.co/Qwen/Qwen3-235B-A22B)
:::

---

## 2. Qwen3.5-397B-A17B (차세대 업그레이드 후보)

### 하드웨어 구성

| 구성 | VRAM | GPU 세팅 | 비고 |
|------|------|---------|------|
| BF16 | ~800 GB | 16x H100 | 참조용 |
| **FP8 (권장)** | **~400 GB** | **8x H100-80GB** | TP8 운영 |
| FP8 (B200) | ~400 GB | 4-8x B200 | 차세대 GPU |

### 추론 성능 특성

- Active 파라미터 **17B** (Qwen3의 22B보다 적음) → 토큰당 연산량 감소
- **Hybrid Attention**: 4번째 레이어마다 standard MHA, 나머지는 Gated Delta Networks (선형 복잡도)
- 공식 발표: 이전 세대 대비 **비용 60% 절감, 처리량 8x 향상**

### Qwen3 대비 서빙 영향

| 항목 | Qwen3-235B | Qwen3.5-397B | 변화 |
|------|:---:|:---:|------|
| 최소 GPU | 4x H100 | **8x H100** | 2배 증가 |
| Active params | 22B | **17B** | 23% 감소 (효율↑) |
| 토큰당 연산 | 22B 기준 | 17B 기준 | **더 빠름** |
| 같은 GPU에서 속도 | baseline | **~1.5-2x faster** | Active 감소 효과 |
| VRAM (FP8) | 220-250 GB | ~400 GB | 60% 증가 |
| Context | 128K-262K | 128K-262K | 동일 |

::: warning 주의
Qwen3.5는 Active 파라미터가 더 적어 토큰당 연산은 빠르지만, 총 파라미터가 크므로 **GPU 수는 2배** 필요. 기존 4x H100 인프라에서는 사용 불가.
:::

::: tip 출처
[Qwen3.5 NVIDIA NIM](https://build.nvidia.com/qwen/qwen3.5-397b-a17b/modelcard) · [Qwen3.5 vLLM Guide](https://docs.vllm.ai/projects/recipes/en/latest/Qwen/Qwen3.5.html) · [Qwen3.5 GPU Requirements](https://apxml.com/posts/qwen-3-5-system-requirement-vram-guide)
:::

---

## 3. DeepSeek V3/V3.2 (671B/37B active)

### 하드웨어 구성

| 구성 | VRAM | GPU 세팅 | 비고 |
|------|------|---------|------|
| BF16 | ~1.4 TB | 16x H100+ | 비현실적 |
| **FP8** | **~700 GB** | **8x H100-80GB (tight)** | AWQ 권장 |
| AWQ (4-bit) | ~350 GB | 8x H100-80GB | 실용적 |

### 추론 성능 (8x H100, AWQ)

| 시나리오 | 동시접속 | Per-user tok/s | 총 throughput |
|---------|:---:|:---:|:---:|
| 단일 사용자 | 1 | **~33 tok/s** | ~33 tok/s |
| 중간 로드 | 15 | ~20 tok/s | ~300 tok/s |
| 최대 배치 | 100+ | ~6 tok/s | **~620 tok/s** |

### H200 대규모 프로덕션 (Wide-EP)

| 구성 | 총 throughput | 비고 |
|------|:---:|------|
| H200 × 다수 (Wide-EP) | **2,200 tok/s per GPU** | InfiniBand 필수 |
| 이전 구성 | 1,500 tok/s per GPU | |

### Inter-Token Latency (ITL) 한계

동시접속 15 이상에서 ITL이 50ms 비즈니스 요구사항 임계치에 도달. 동시접속 높이면 개별 응답 지연이 급증하는 구조적 한계.

::: warning Qwen3 대비 비교
DeepSeek V3는 Active 37B (Qwen3의 22B 대비 68% 많음) → 동일 GPU에서 **토큰 생성 속도가 약 절반**. 반면 벤치마크 성능은 더 높은 영역이 많음. **성능 vs 속도 트레이드오프**.
:::

::: tip 출처
[DeepSeek V3/R1 8xH100 Benchmarks](https://github.com/dzhsurf/deepseek-v3-r1-deploy-and-benchmarks) · [vLLM Large Scale Serving Blog](https://blog.vllm.ai/2025/12/17/large-scale-serving.html) · [DeepSeek V3 H200 Benchmarking](https://verda.com/blog/deepseek-v3-llm-nvidia-h200-gpu-inference-benchmarking)
:::

---

## 4. Kimi K2.5 (~1T total, 32B active)

### 하드웨어 구성

| 구성 | VRAM | GPU 세팅 | 비고 |
|------|------|---------|------|
| 풀 모델 | ~630 GB | **8x H200 (권장)** | 공식 검증 구성 |
| FP8 | ~500 GB+ | 8x H200 또는 16x H100 | |
| LoRA SFT | 가변 | 2x RTX 4090 + CPU | 44.55 tok/s |

### 추론 성능

| 하드웨어 | Per-user tok/s | 비고 |
|---------|:---:|------|
| ~256GB RAM (CPU offload) | ~10 tok/s | 개발/테스트용 |
| B200 | **>40 tok/s** | 차세대 GPU |
| 8x H200 (TP8) | ~30-40 tok/s | 프로덕션 |

### 에이전트 특화 성능
- **200-300 연속 tool call** 안정 유지 (Kimi K2 Thinking)
- 에이전트 워크플로우에서 **응답 일관성**이 핵심 — 단순 tok/s보다 중요

::: tip 출처
[Kimi K2.5 vLLM Guide](https://docs.vllm.ai/projects/recipes/en/latest/moonshotai/Kimi-K2.5.html) · [Kimi K2.5 Deploy Guide](https://github.com/MoonshotAI/Kimi-K2.5/blob/master/docs/deploy_guidance.md) · [NVIDIA Kimi K2.5 Endpoint](https://developer.nvidia.com/blog/build-with-kimi-k2-5-multimodal-vlm-using-nvidia-gpu-accelerated-endpoints/)
:::

---

## 5. MiMo-V2-Flash (309B/15B active) — 가성비 최강

### 하드웨어 구성

| 구성 | VRAM | GPU 세팅 | 비고 |
|------|------|---------|------|
| FP8 | ~300 GB | **4x H100-80GB** | 4x H100으로 서빙 가능 |
| INT4 | ~150 GB | 2x H100-80GB | 소규모 |

### 추론 성능

| 메트릭 | 값 | 비교 |
|--------|---|------|
| **Output speed** | **129.7 tok/s** (median) | Artificial Analysis 65개 모델 중 **1위** |
| **TTFT** | 2.31s | 추론 모드에서는 19.7s (긴 사고 체인) |
| **Speculative Decoding** | 2.6x speedup | MTP 3-layer draft 모델 활용 |
| **Max concurrent** | 128 requests | SGLang 설정 기준 |
| **Context window** | 256K tokens | |

### MTP (Multi-Token Prediction) 혁신
- 추론 시 MTP 레이어를 **Speculative Decoding의 draft 모델**로 재활용
- **Acceptance length 3.6** → 한 번에 3.6토큰 예측 후 검증
- 결과적으로 **2.6배 디코딩 속도 향상** (추가 GPU 없이)

### 가성비 분석

| 항목 | MiMo-V2-Flash | Qwen3-235B | 비교 |
|------|:---:|:---:|------|
| Active params | **15B** | 22B | 32% 적음 |
| GPU 요구 | 4x H100 | 4x H100 | **동일** |
| Output speed | **130 tok/s** | ~75 tok/s | **73% 빠름** |
| SWE-bench | 73.4% | ~50% | +23pt |
| API 가격 | **$0.10/M** | — | 최저가 |

::: warning Qwen3 사용자에게 추천
같은 4x H100 인프라에서 MiMo-V2-Flash는 **73% 빠른 생성 속도 + 23pt 높은 SWE-bench** 달성. 다국어가 필수가 아니라면 업그레이드 1순위 후보.
:::

::: tip 출처
[MiMo-V2-Flash Artificial Analysis](https://artificialanalysis.ai/models/mimo-v2-0206) · [SGLang MiMo-V2-Flash Support](https://lmsys.org/blog/2025-12-16-mimo-v2-flash/) · [MiMo-V2-Flash GitHub](https://github.com/XiaomiMiMo/MiMo-V2-Flash) · [MiMo-V2-Flash arXiv](https://arxiv.org/html/2601.02780v1)
:::

---

## 6. GLM-5 (744B/40B active) — 최대 규모

### 하드웨어 구성

| 구성 | VRAM | GPU 세팅 | 비고 |
|------|------|---------|------|
| FP8 | ~750 GB | **16x H100-80GB** (2노드) | 대규모 |
| INT4 | ~380 GB | 8x H100-80GB | 실용적 |

### 추론 특성
- Active 40B로 **가장 연산량이 많음** → 단일 사용자 속도 가장 느림
- 하지만 **Chatbot Arena 1451 Elo** (오픈소스 최고)
- DeepSeek V3.2와 동일 아키텍처 → SGLang/vLLM 최적화 코드 재활용 가능

::: tip 출처
[GLM-5 HuggingFace](https://huggingface.co/zai-org/GLM-5) · [SGLang GLM-5 Optimization](https://github.com/sgl-project/sglang/issues/15025)
:::

---

## 7. 서빙 프레임워크 비교 (2026년 최신)

### 프레임워크별 처리량 (H100, Llama 3.1 8B 기준)

| Framework | Output tok/s | TTFT | 특장점 |
|-----------|:---:|------|--------|
| **SGLang** | **~16,200** | 최저급 | Multi-turn 10-20% 빠름, RadixAttention |
| **LMDeploy** | **~16,100** | **최저** | INT4에서 2.4x 빠름, 요청 처리량 1.8x |
| vLLM | ~12,500 | 보통 | 가장 성숙한 생태계, 플러그인 풍부 |
| TGI | ~8,000 | 보통 | HuggingFace 통합, 간편 배포 |

### MoE 대형 모델 서빙 시 권장

| 모델 사이즈 | 추천 프레임워크 | 이유 |
|------------|--------------|------|
| ~235B MoE (Qwen3) | **SGLang** | TP4 최적화, 2.3x vLLM 대비 |
| ~400B MoE (Qwen3.5) | **SGLang** | TP8, Hybrid Attention 지원 |
| ~670B MoE (DeepSeek) | **vLLM (Wide-EP)** | 대규모 EP 최적화, H200 검증 |
| ~300B MoE (MiMo) | **SGLang** | Day-0 지원, MTP speculative decoding |
| ~744B MoE (GLM-5) | **SGLang/vLLM** | DeepSeek V3.2 최적화 코드 재활용 |

### Blackwell GPU 세대 전망
- SGLang on Blackwell: **26,000 input tok/s per GPU** (H100 대비 ~2x)
- TRT-LLM NSA 커널: DeepSeek V3.2에서 **3-5x 추가 가속**

::: tip 출처
[vLLM vs SGLang vs LMDeploy 2026](https://blog.premai.io/vllm-vs-sglang-vs-lmdeploy-fastest-llm-inference-engine-in-2026/) · [SGLang vs vLLM Benchmark](https://medium.com/@saidines12/sglang-vs-vllm-part-1-benchmark-performance-3231a41033ca) · [LLM Inference Engines](https://aimultiple.com/inference-engines)
:::

---

## 8. 종합 비교: 운영 관점 의사결정 가이드

### 같은 4x H100 인프라에서 선택

| 모델 | 가능 여부 | Output tok/s | SWE-bench | 최적 용도 |
|------|:---:|:---:|:---:|----------|
| **Qwen3-235B (FP8)** | **가능** | ~75/user | ~50% | 다국어, 안정성 |
| **MiMo-V2-Flash (FP8)** | **가능** | **~130/user** | 73.4% | **가성비 최강, 코딩** |
| Qwen3.5-397B | 불가 (8x 필요) | — | 76.4% | — |
| DeepSeek V3.2 | 불가 (8x 필요) | — | 67.8% | — |

### 8x H100 인프라에서 선택

| 모델 | Output tok/s | SWE-bench | AIME | 최적 용도 |
|------|:---:|:---:|:---:|----------|
| **Qwen3.5-397B (FP8)** | ~40-50/user | 76.4% | 91.3% | 다국어 + 코딩 |
| **DeepSeek V3.2 (AWQ)** | ~33/user | 67.8% | 89.3% | 추론 + 에이전트 |
| **Qwen3-235B (BF16)** | ~90/user | ~50% | 81.5% | 최대 속도 |
| **GLM-4.7** | ~35/user | 73.8% | 95.7% | 균형형, 수학 |

### 동시 사용자 수 가이드

| 동시 사용자 | Qwen3-235B (4xH100) | DeepSeek V3.2 (8xH100) | MiMo-V2-Flash (4xH100) |
|:---:|------|------|------|
| 1-5명 | 빠름 (45-75 tok/s) | 보통 (25-33 tok/s) | **최고 (100-130 tok/s)** |
| 10-20명 | 양호 (20-30 tok/s) | ITL 50ms 임계치 | 양호 (40-60 tok/s) |
| 50+명 | 배치 모드 전환 | 지연 급증 | 배치 모드 (128 req) |
| 100+명 | 레플리카 증설 필요 | 멀티노드 필수 | 레플리카 증설 |

### 콜드 스타트 시간

| 모델 | 모델 로드 시간 | 최적화 후 | 비고 |
|------|:---:|:---:|------|
| Qwen3-235B | ~435s | **~230s** | 50% 개선 (weight streaming) |
| DeepSeek V3.2 | ~600s+ | ~350s | 모델 크기로 인한 불가피 |
| MiMo-V2-Flash | ~350s | ~200s | Active 15B로 빠름 |

---

## 9. 운영 비용 시뮬레이션 (월간)

### 시나리오: 일일 1000만 토큰 처리

| 옵션 | 월 비용 | 성능 수준 |
|------|:---:|------|
| **Qwen3 자체 서빙 (4xH100)** | **~$8,000** | SWE-bench ~50%, 75 tok/s |
| **MiMo-V2-Flash 자체 서빙 (4xH100)** | **~$8,000** | SWE-bench 73.4%, 130 tok/s |
| MiMo-V2-Flash API | ~$3,000 | SWE-bench 73.4%, 130 tok/s |
| DeepSeek V3.2 API | ~$8,100 | SWE-bench 67.8%, 33 tok/s |
| Claude Opus 4.6 API | **~$270,000** | SWE-bench 80.8% |
| GPT-5 API | ~$120,000 | SWE-bench ~80% |

::: warning 핵심 결론
같은 4x H100 인프라에서 **Qwen3 → MiMo-V2-Flash 전환**하면:
- 추가 비용 **$0** (동일 인프라)
- 생성 속도 **73% 향상** (75→130 tok/s)
- SWE-bench **+23pt** (50%→73.4%)
- 단, 다국어 119개 언어 지원은 Qwen3만 가능
:::
