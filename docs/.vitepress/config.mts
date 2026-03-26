import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/llm-bm-report-2/',
  title: 'LLM Benchmark Report 2026',
  description: 'Open-Source vs Commercial LLM — 종합 벤치마크 & 성능 비교 리포트',
  lang: 'ko-KR',
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Serif+KR:wght@400;700;900&family=JetBrains+Mono:wght@400;700&display=swap', rel: 'stylesheet' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'LLM Report 2026',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Overview', link: '/guide/overview' },
      {
        text: 'Benchmarks',
        items: [
          { text: 'Qwen3 vs Latest Models', link: '/benchmarks/qwen3-vs-latest' },
          { text: 'Coding', link: '/benchmarks/coding' },
          { text: 'Reasoning & Math', link: '/benchmarks/reasoning' },
          { text: 'Multilingual', link: '/benchmarks/multilingual' },
          { text: 'Long Context', link: '/benchmarks/long-context' },
        ]
      },
      {
        text: 'Deployment',
        items: [
          { text: 'Hardware & Serving', link: '/deployment/hardware' },
          { text: 'Cost Analysis', link: '/deployment/cost' },
        ]
      },
      { text: 'Use Cases', link: '/usecases/overview' },
      { text: 'Model Lineage', link: '/lineage/overview' },
      { text: 'Work Log', link: '/worklog/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Overview', link: '/guide/overview' },
            { text: 'Model Landscape', link: '/guide/models' },
            { text: 'Qwen3-235B Deep Dive', link: '/guide/qwen3-deep-dive' },
          ]
        }
      ],
      '/benchmarks/': [
        {
          text: 'Benchmark Comparisons',
          items: [
            { text: 'Qwen3 vs Latest Models', link: '/benchmarks/qwen3-vs-latest' },
            { text: 'Coding', link: '/benchmarks/coding' },
            { text: 'Reasoning & Math', link: '/benchmarks/reasoning' },
            { text: 'Multilingual', link: '/benchmarks/multilingual' },
            { text: 'Long Context', link: '/benchmarks/long-context' },
            { text: 'Summary Table', link: '/benchmarks/summary' },
            { text: 'Test Explained (벤치마크 상세 설명)', link: '/benchmarks/test-explained' },
          ]
        }
      ],
      '/deployment/': [
        {
          text: 'On-Premises Deployment',
          items: [
            { text: 'Hardware & Serving', link: '/deployment/hardware' },
            { text: 'Serving Comparison (모델별 서빙 비교)', link: '/deployment/serving-comparison' },
            { text: 'Cost Analysis', link: '/deployment/cost' },
          ]
        }
      ],
      '/usecases/': [
        {
          text: 'Real-World Use Cases',
          items: [
            { text: 'Overview', link: '/usecases/overview' },
            { text: 'RAG Pipeline', link: '/usecases/rag' },
            { text: 'Code Assistant', link: '/usecases/code-assistant' },
            { text: 'Document & Data', link: '/usecases/document-data' },
          ]
        }
      ],
      '/lineage/': [
        {
          text: 'Model Lineage (연대기)',
          items: [
            { text: 'Overview', link: '/lineage/overview' },
            { text: 'Qwen Family', link: '/lineage/qwen' },
            { text: 'DeepSeek Family', link: '/lineage/deepseek' },
            { text: 'Llama Family', link: '/lineage/llama' },
            { text: 'GLM Family', link: '/lineage/glm' },
            { text: 'Kimi Family', link: '/lineage/kimi' },
            { text: 'Others', link: '/lineage/others' },
          ]
        }
      ],
      '/worklog/': [
        {
          text: 'Work Log',
          items: [
            { text: 'Overview', link: '/worklog/' },
            { text: 'Phase 1: Research', link: '/worklog/phase1-research' },
            { text: 'Phase 2: Site Build', link: '/worklog/phase2-build' },
            { text: 'Phase 3: Content', link: '/worklog/phase3-content' },
            { text: 'Lessons Learned', link: '/worklog/lessons' },
          ]
        }
      ],
    },
    socialLinks: [
      { icon: 'github', link: '#' }
    ],
    footer: {
      message: 'LLM Benchmark Report — Open-Source vs Commercial',
      copyright: '© 2026 Agentic Flow Team'
    },
    outline: {
      level: [2, 3],
      label: '목차'
    },
    search: {
      provider: 'local'
    },
    lastUpdated: {
      text: 'Last updated'
    },
  },
  markdown: {
    lineNumbers: true,
  }
})
