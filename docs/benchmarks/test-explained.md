# 벤치마크 테스트 상세 설명: 무엇을 측정하고 왜 차이가 나는가

> 각 벤치마크가 **정확히 어떤 능력**을 측정하는지, 그리고 Qwen3 대비 최신 모델이 **왜 그렇게 큰 차이**를 보이는지 설명합니다.

---

## 1. SWE-bench Verified — 실제 소프트웨어 버그 수정

### 테스트 방법
1. 12개 인기 Python 오픈소스 프로젝트(Django, Flask, Scikit-learn, Matplotlib, Sympy 등)에서 **실제 GitHub 이슈 500개** 추출
2. 모델에게 이슈 설명 + 전체 코드 리포지토리 제공
3. 모델이 버그를 분석하고 **코드 패치(diff)를 생성**
4. 생성된 패치를 리포지토리에 적용 후 **기존 테스트 스위트 실행**
5. 테스트가 통과하면 성공

### 왜 어려운가

```
[이슈 예시]
"Django의 QuerySet.union()에서 ORDER BY가 무시되는 버그"

모델이 해야 하는 일:
1. Django 코드베이스 (수천 개 파일) 탐색
2. QuerySet.union() 관련 코드 위치 파악
3. ORDER BY 처리 로직의 버그 원인 분석
4. 정확한 수정 패치 생성
5. 기존 테스트를 깨지 않는 수정
```

- 단순 코드 생성이 아닌 **리포지토리 수준 이해 + 디버깅 + 정확한 수정** 필요
- 실제 개발자가 Pull Request로 해결한 이슈 → 현실 업무 난이도

### 왜 Qwen3 (~50%) → MiniMax M2.5 (80.2%)로 +30pt 차이?

| 능력 | Qwen3 수준 | 최신 모델 수준 | 개선 원인 |
|------|----------|-------------|----------|
| **코드 탐색** | 관련 파일 찾기 약함 | 리포지토리 구조 정확히 파악 | 에이전트 스캐폴딩 강화 |
| **버그 원인 분석** | 표면적 분석 | 다단계 추론으로 근본 원인 도달 | 추론 시간 스케일링 |
| **정확한 패치 생성** | 문법 오류 빈번 | 컨텍스트 일관성 유지 | 장문 코드 처리 능력 |
| **테스트 회귀 방지** | 다른 테스트 깨뜨림 | 부수 효과 고려한 수정 | 더 넓은 컨텍스트 이해 |

> **핵심**: 2025년 이후 모델들이 "코드 에이전트"로서의 능력 — 탐색, 분석, 수정, 검증 — 이 통합적으로 크게 향상됨. 단순 코드 생성력만의 차이가 아님.
>
> **Source**: [SWE-bench Verified - OpenAI](https://openai.com/index/introducing-swe-bench-verified/) · [What skills does SWE-bench evaluate? - Epoch AI](https://epoch.ai/blog/what-skills-does-swe-bench-verified-evaluate)

---

## 2. AIME (American Invitational Mathematics Examination) — 수학 올림피아드

### 테스트 방법
1. 미국 수학 경시대회 **AIME 본시험 문제** 15문항 (매년 갱신)
2. 각 문제의 답은 **000~999 사이 정수** (정확한 숫자만 정답)
3. 모델이 풀이 과정을 거쳐 최종 답을 생성
4. **Pass@1**: 한 번의 시도로 정답을 맞추는 비율

### 문제 예시 (난이도 느끼기)

```
[AIME 2025 실제 유형]
"양의 정수 n에 대해 f(n)을 n의 모든 약수의 합이라 하자.
 f(f(n)) = n + 72를 만족하는 n의 개수를 구하시오."

필요한 능력:
- 약수의 합(sigma 함수) 성질 이해
- 다단계 대수적 추론
- 경우의 수 체계적 탐색
- 정확한 계산
```

### 왜 Qwen3 (81.5%) → Kimi K2.5 (96.1%)로 +15pt 차이?

| 능력 | Qwen3 | Kimi K2.5 | 차이 원인 |
|------|-------|-----------|----------|
| **다단계 추론** | 3-4단계 추론 가능 | 7-10단계 긴 추론 체인 | 추론 시간 스케일링 (더 오래 "생각") |
| **계산 정확도** | 중간 계산에서 오류 | 자기 검증 + 되돌아가기 | RL 기반 추론 훈련 |
| **전략 선택** | 무차별 시도 경향 | 문제 구조 파악 후 전략적 접근 | 수학 특화 훈련 데이터 |
| **답 검증** | 최종 답 검증 약함 | "이 답이 맞는지 역산" 습관 | 강화학습 리워드 설계 |

> **핵심**: DeepSeek-R1의 "순수 RL 추론" 접근법이 2025년에 증명된 이후, 후속 모델들이 RL 기반 장문 사고(long chain-of-thought)를 대폭 강화. 모델이 "더 오래 생각"할 수 있게 되면서 수학 성능이 급등.
>
> **Source**: [Artificial Analysis Intelligence Benchmarking](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

---

## 3. GPQA Diamond — 대학원 수준 과학 문제

### 테스트 방법
1. **198개 4지선다 문제** (물리, 화학, 생물학)
2. 해당 분야 **PhD 전문가가 출제**
3. 핵심: **비전문가는 인터넷 검색을 해도 풀 수 없는 수준** (Google-Proof)
4. 전문가 정답률 ~81%, 비전문가 정답률 ~34%

### 문제 예시

```
[GPQA 유형 - 양자 화학]
"수소 원자의 미세 구조에서 Lamb shift가 발생하는
 주된 원인을 양자전기역학(QED) 관점에서 설명할 때,
 어떤 보정이 가장 지배적인가?"

A) 전자의 자기 에너지 보정
B) 진공 편극 보정
C) 핵 유한 크기 효과
D) 전자-전자 상호작용 보정

→ 정답: A (전자 자기 에너지)
→ 대학원 양자역학 수준의 지식 필요
```

### 왜 Qwen3 (~68%) → Qwen3.5 (88.4%)로 +20pt 차이?

| 능력 | Qwen3 | Qwen3.5 | 차이 원인 |
|------|-------|---------|----------|
| **전문 지식 깊이** | 학부 수준 | 대학원 수준 | 고품질 과학 논문 훈련 데이터 확대 |
| **추론 + 지식 결합** | 지식은 있으나 적용 약함 | 지식을 추론에 정확히 연결 | Hybrid Thinking 아키텍처 |
| **선택지 분석** | 1-2개 오답 소거 | 4개 모두 분석 후 최적 선택 | 추론 깊이 증가 |

> **Source**: [GPQA Diamond - Epoch AI](https://epoch.ai/benchmarks/gpqa-diamond) · [GPQA Diamond Benchmark](https://artificialanalysis.ai/evaluations/gpqa-diamond)

---

## 4. LiveCodeBench — 실시간 코딩 대회 문제

### 테스트 방법
1. **Codeforces, LeetCode, AtCoder** 등에서 가져온 알고리즘 문제
2. 정기적으로 **새 문제가 추가**되어 데이터 오염 방지 (v5→v6 갱신)
3. 모델이 Python 코드를 생성하면 **실제 실행하여 테스트 케이스 통과 여부** 판정
4. Pass@1: 한 번의 코드 생성으로 모든 테스트 통과

### 문제 예시

```python
# [LiveCodeBench 유형 - 동적 프로그래밍]
# "N개의 도시가 있고, 각 도시 쌍 사이에 이동 비용이 주어진다.
#  모든 도시를 정확히 한 번 방문하고 출발 도시로 돌아오는
#  최소 비용 경로를 구하시오. (N ≤ 20)"
#
# 필요한 능력:
# - TSP (Traveling Salesman Problem) 인식
# - 비트마스크 DP 알고리즘 설계
# - 시간 복잡도 O(2^N * N^2) 구현
# - 에지 케이스 처리
```

### 왜 Qwen3 (70.7) → GLM-5 (89.0)로 +18pt 차이?

| 능력 | Qwen3 | GLM-5/V3.2-Speciale | 차이 원인 |
|------|-------|---------------------|----------|
| **알고리즘 인식** | 기본 패턴 매칭 | 문제 구조 → 알고리즘 매핑 정교 | 코딩 대회 데이터 특화 훈련 |
| **코드 정확성** | 논리 오류 빈번 | 첫 시도 정확도 높음 | 코드 생성 후 자체 검증 |
| **에지 케이스** | 간과하는 경우 다수 | 체계적 케이스 분석 | 테스트 케이스 사고 훈련 |
| **시간 복잡도** | TLE (시간 초과) 빈번 | 최적 알고리즘 선택 | 경쟁 프로그래밍 특화 |

> **주의**: LiveCodeBench v6은 v5보다 난이도가 높아짐. 따라서 Qwen3의 v5 점수와 최신 모델의 v6 점수를 직접 비교할 때는 난이도 차이를 감안해야 함. 실제 개선폭은 표시된 것보다 **더 클 수 있음**.

---

## 5. HumanEval — 함수 수준 코드 생성

### 테스트 방법
1. **164개 Python 함수** 문제 (docstring → 함수 구현)
2. 모델이 함수 본체를 생성하면 **유닛 테스트 실행**
3. Pass@1: 한 번에 정확한 구현

### 예시

```python
def has_close_elements(numbers: List[float], threshold: float) -> bool:
    """Check if in given list of numbers, are any two numbers
    closer to each other than given threshold.
    >>> has_close_elements([1.0, 2.0, 3.0], 0.5)
    False
    >>> has_close_elements([1.0, 2.8, 3.0, 4.0], 0.3)
    True
    """
    # 모델이 이 부분을 생성
```

### 왜 Kimi K2.5가 99%인가?

HumanEval은 현재 **벤치마크 포화(saturated)** 상태:
- 문제가 비교적 단순한 함수 수준
- 2023년 GPT-4가 ~67%일 때는 의미 있었으나, 2026년에는 상위 모델 대부분 90%+
- Kimi K2.5 99%는 164개 중 162개 정답 → 거의 완벽
- **더 이상 모델 구분력이 없음** → SWE-bench, LiveCodeBench 같은 어려운 벤치마크로 이동

---

## 6. MMLU / MMLU-Pro — 지식 백과사전

### 테스트 방법
1. **57개 학문 분야** (STEM, 인문, 사회과학, 법학, 의학 등) 약 14,000문제
2. 4지선다 객관식
3. MMLU-Pro: 더 어려운 10지선다, 추론 필요 비중 높음

### 왜 격차가 작은가 (Qwen3 87% → Kimi K2.5 92%, +5pt)

- MMLU는 **지식 기반** 벤치마크 → 충분한 훈련 데이터로 포화 가능
- 2024년부터 이미 상위 모델 85%+ 밀집 → 천장 효과
- 실질적 차별화는 MMLU-Pro(추론 비중 높음)에서 나타남

---

## 7. Terminal-Bench 2.0 — CLI 에이전트 코딩

### 테스트 방법
1. 터미널/CLI 환경에서 **멀티스텝 작업** 수행
2. 파일 조작, 프로세스 관리, 시스템 설정 등 실무 작업
3. 모델이 bash 명령어를 순차적으로 생성하여 목표 달성

### 왜 Qwen3 (22.5) → Qwen3.5 (52.5)로 +133% 차이?

가장 극적인 개선. 이유:
- Qwen3는 **에이전트 행동(agentic behavior)** 훈련이 미흡했음
- Qwen3.5는 **Tau2-Bench (에이전트 벤치마크)에서도 86.7%** → 에이전트 특화 훈련 대폭 강화
- 도구 사용, 상태 추적, 다단계 계획 수립 능력이 가장 크게 향상된 영역

---

## 8. IFBench — 지시 따르기 정확도

### 테스트 방법
1. 복잡한 제약 조건이 포함된 지시문 제공
2. 예: "300자 이내로, 비유를 2개 이상 사용하여, 존댓말로, 마지막 문장은 질문으로"
3. 모든 제약 조건을 동시에 만족하는지 평가

### Qwen3.5 (76.5)가 GPT-5.2 (75.4)를 능가한 이유

- **지시 따르기**는 RLHF/DPO의 품질에 크게 의존
- Qwen3.5는 지시 따르기에 특화된 **인간 피드백 데이터**를 대폭 확충
- 제약 조건 동시 만족은 "추론 + 출력 제어"의 결합 → Hybrid Attention 아키텍처 유리

---

## 종합: 왜 이렇게 큰 차이가 나는가?

### 3가지 핵심 원인

#### 1. 추론 시간 스케일링 (Inference-Time Scaling)
2025년 DeepSeek-R1이 증명: 모델이 답을 내기 전에 **더 오래 "생각"**하면 정확도가 올라감.
- Qwen3: 짧은 사고 체인 → 빠르지만 복잡한 문제에 약함
- Kimi K2.5/V3.2-Speciale: 긴 사고 체인 (수백~수천 토큰) → 느리지만 정확

#### 2. 에이전트 능력 (Agentic Capability)
SWE-bench에서 +30pt 차이의 핵심:
- Qwen3: 코드 생성만 잘함
- MiniMax M2.5: 코드 탐색 → 분석 → 수정 → 검증을 **자율적으로 수행**
- 모델이 "개발자처럼 행동"하는 능력이 2025-2026에 급격히 향상

#### 3. 특화 훈련 데이터 + RL 강화
- 수학: 올림피아드 문제 + 풀이 과정 데이터 + RL 리워드
- 코딩: 실제 PR/이슈 데이터 + 테스트 통과 여부로 RL 훈련
- 과학: 고품질 논문/교과서 데이터 확대
- 에이전트: 도구 사용 궤적 + 멀티스텝 작업 RL 훈련

::: tip 출처 종합
[SWE-bench Verified - OpenAI](https://openai.com/index/introducing-swe-bench-verified/) · [What skills does SWE-bench evaluate? - Epoch AI](https://epoch.ai/blog/what-skills-does-swe-bench-verified-evaluate) · [GPQA Diamond - Epoch AI](https://epoch.ai/benchmarks/gpqa-diamond) · [Artificial Analysis Methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [SWE-bench FAQ](https://www.swebench.com/SWE-bench/faq/)
:::
