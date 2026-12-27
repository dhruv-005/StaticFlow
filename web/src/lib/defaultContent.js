export const hero = {
  headline: 'Describe the API. Get the spec. Ship the code.',
  subheadline: 'Autonomous API engineering platform. Prompt-to-OpenAPI 3.1, zero-hallucination FastAPI generation, automated OWASP security audits, and continuous synthetic health monitoring.',
  cta_primary: 'LAUNCH STUDIO →',
  cta_secondary: 'EXPLORE REGISTRY',
}

export const stats = [
  { value: '9', label: 'LIVE ENGINES' },
  { value: '11', label: 'IN PIPELINE' },
  { value: '0ms', label: 'COLD START' },
  { value: '$0', label: 'ZERO COST FOREVER' },
]

export const steps = [
  { step: '01', title: 'Natural Language Prompt', desc: 'Describe endpoints, models, auth, and business logic in plain engineering English.' },
  { step: '02', title: 'OpenAPI 3.1 Generation', desc: 'Multi-provider AI generates fully compliant schemas with deterministic validation.' },
  { step: '03', title: 'FastAPI Code & Tests', desc: 'Instant production-ready async Python microservice with full pytest test suite.' },
  { step: '04', title: 'OWASP Audit & Deploy', desc: 'Automated vulnerability scanner checks against top 10 API threats before shipping.' },
]

export const liveFeatures = [
  { id: 'SF-01', title: 'Prompt-to-Spec Engine', desc: 'Natural language to validated OpenAPI 3.1 schema generation with automatic flow diagramming.', status: 'LIVE' },
  { id: 'SF-02', title: 'FastAPI Code Generator', desc: 'Turns OpenAPI specs into production-grade Python async microservices with Pydantic models.', status: 'LIVE' },
  { id: 'SF-03', title: 'API Registry & Catalog', desc: 'Centralized SQLite database with full CRUD operations for versioning and searching API blueprints.', status: 'LIVE' },
  { id: 'SF-04', title: 'Spec Ingestion Pipeline', desc: 'Import existing OpenAPI 3.0 / 3.1 or Swagger 2.0 JSON files directly into the active workspace.', status: 'LIVE' },
  { id: 'SF-05', title: 'Automated Test Suite Gen', desc: 'Generates comprehensive pytest suites covering positive paths, edge cases, and 4xx/5xx responses.', status: 'LIVE' },
  { id: 'SF-06', title: 'OWASP API Security Auditor', desc: 'Analyzes specs for BOLA, broken auth, rate limits, sensitive data leaks, and injectables.', status: 'LIVE' },
  { id: 'SF-07', title: 'Live Endpoint Health Monitor', desc: 'Runs synthetic HTTP probes against deployed endpoints measuring latency, status codes, and headers.', status: 'LIVE' },
  { id: 'SF-09', title: 'StaticFlow CLI Engine', desc: 'Full command-line interface to generate specs, export code, and run audits from local terminal.', status: 'LIVE' },
  { id: 'SF-19', title: 'Multi-Provider Failover', desc: 'NVIDIA NIM (Nemotron 70B), Groq (Llama 3.3 70B), and Gemini 2.0 Flash automatic failover.', status: 'LIVE' },
]

export const roadmap = [
  { id: 'SF-01', title: 'Prompt-to-Spec Engine', status: 'live', milestone: 'M1' },
  { id: 'SF-02', title: 'FastAPI Code Generator', status: 'live', milestone: 'M1' },
  { id: 'SF-03', title: 'API Registry & Catalog', status: 'live', milestone: 'M1' },
  { id: 'SF-04', title: 'Spec Ingestion Pipeline', status: 'live', milestone: 'M1' },
  { id: 'SF-05', title: 'Automated Test Suite Gen', status: 'live', milestone: 'M1' },
  { id: 'SF-06', title: 'OWASP API Security Auditor', status: 'live', milestone: 'M2' },
  { id: 'SF-07', title: 'Live Endpoint Health Monitor', status: 'live', milestone: 'M2' },
  { id: 'SF-08', title: 'Interactive API Playground', status: 'planned', milestone: 'M2' },
  { id: 'SF-09', title: 'StaticFlow CLI Engine', status: 'live', milestone: 'M3' },
  { id: 'SF-10', title: 'SDK Generator (TS, Go, Python)', status: 'planned', milestone: 'M3' },
  { id: 'SF-11', title: 'Mock Server Generator', status: 'planned', milestone: 'M3' },
  { id: 'SF-12', title: 'Postman Collection Export', status: 'planned', milestone: 'M3' },
  { id: 'SF-13', title: 'GraphQL Schema Converter', status: 'planned', milestone: 'M4' },
  { id: 'SF-14', title: 'Database Schema Migrator', status: 'planned', milestone: 'M4' },
  { id: 'SF-15', title: 'API Diff & Breaking Change Detector', status: 'planned', milestone: 'M4' },
  { id: 'SF-16', title: 'Synthetic Load Testing Engine', status: 'planned', milestone: 'M4' },
  { id: 'SF-17', title: 'API Lifecycle & Deprecation Tracker', status: 'planned', milestone: 'M4' },
  { id: 'SF-18', title: 'Webhook Testing Hub', status: 'planned', milestone: 'M4' },
  { id: 'SF-19', title: 'Multi-Provider Failover', status: 'live', milestone: 'M5' },
  { id: 'SF-20', title: 'Enterprise RBAC & Workspaces', status: 'planned', milestone: 'M5' },
]

export const pricing = [
  {
    tier: 'Community',
    price: '$0',
    period: 'forever',
    description: 'For individual developers and open source hackers.',
    features: [
      'Unlimited Prompt-to-Spec runs',
      'FastAPI code generator',
      'SQLite API Registry access',
      'OWASP Security Auditor',
      'Community GitHub support',
    ],
    cta: 'GET STARTED FREE',
    highlight: false,
  },
  {
    tier: 'Hacker Pro',
    price: '$0',
    period: 'forever',
    description: 'For engineers building and shipping production microservices.',
    features: [
      'Everything in Community',
      'Multi-provider LLM failover',
      'Live Synthetic Health Monitoring',
      'StaticFlow CLI access',
      'Automated Pytest suites',
    ],
    cta: 'LAUNCH STUDIO →',
    highlight: true,
  },
  {
    tier: 'Cloud Engine',
    price: '$0',
    period: 'forever',
    description: 'Full platform capabilities powered by HuggingFace ZeroGPU.',
    features: [
      'ZeroGPU Cloud acceleration',
      'Full API Ingestion pipeline',
      'Supabase CMS & Registry sync',
      'Voice commands & Assistant',
      'Priority failover routing',
    ],
    cta: 'DEPLOY YOUR SPEC',
    highlight: false,
  },
]

export const docs = [
  {
    slug: 'quick-start',
    title: 'Quick Start',
    category: 'Getting Started',
    content: '# Quick Start Guide\\n\\nGet up and running with StaticFlow in under 60 seconds.\\n\\n## 1. Launch Studio\\nNavigate to `/#/studio` or open the HuggingFace Space.\\n\\n## 2. Enter Natural Language Prompt\\nDescribe your API requirements.\\n\\n## 3. Generate OpenAPI 3.1 Spec\\nClick Generate Spec & Flow.\\n\\n## 4. Export FastAPI Microservice\\nExport production-ready async FastAPI code.',
  },
  {
    slug: 'architecture',
    title: 'System Architecture',
    category: 'Deep Dive',
    content: '# StaticFlow Architecture\\n\\nStaticFlow uses a multi-provider AI pipeline with zero credit card requirements.\\n\\n## AI Engine Failover\\n1. NVIDIA NIM (Nemotron 70B)\\n2. Groq (Llama 3.3 70B)\\n3. Google Gemini (Gemini 2.0 Flash)\\n\\n## Client Layer\\nReact 18 + Vite 5 SPA with HashRouter and Terminal Aurora styling.',
  },
  {
    slug: 'cli-guide',
    title: 'CLI Reference',
    category: 'Tooling',
    content: '# StaticFlow CLI\\n\\nRun StaticFlow from your terminal.\\n\\n```bash\\ngit clone https://github.com/dhruv-005/StaticFlow.git\\ncd StaticFlow\\npython cli.py generate --prompt "User auth service with JWT"\\n```',
  },
]

export const prompts = [
  {
    id: 'p1',
    title: 'Auth & RBAC Microservice',
    description: 'JWT authentication, refresh tokens, role-based permissions, and password reset flows.',
    category: 'Security',
    prompt: 'Design a high-security user authentication API with JWT access and refresh tokens, bcrypt hashing, and role-based access control.',
  },
  {
    id: 'p2',
    title: 'Stripe Subscription Engine',
    description: 'Webhooks, recurring billing, seat tiers, and usage-based metering.',
    category: 'Payments',
    prompt: 'Create an OpenAPI 3.1 specification for a SaaS billing service handling Stripe webhook verification and subscription lifecycle.',
  },
  {
    id: 'p3',
    title: 'IoT Telemetry Stream',
    description: 'High-throughput sensor ingestion, batch queries, and device health status.',
    category: 'Data',
    prompt: 'Build an IoT device telemetry API with endpoints for batch sensor metrics ingestion and threshold alert triggers.',
  },
]

export const changelog = [
  {
    version: 'v1.2.0',
    date: '2026-12-26',
    title: 'Terminal Aurora Web Launch & Multi-Provider AI',
    badge: 'MAJOR',
    description: 'Launched the complete React 18 web platform with Terminal Aurora design, Supabase CMS, Voice Commands, and HuggingFace Studio integration.',
    changes: [
      'Multipage Terminal Aurora React site with 14 components and 9 public pages',
      'Full Admin CMS for live content and feature management',
      'Site-wide AI Assistant connected to HuggingFace Gradio Space',
      'Voice navigation & voice input using Web Speech API',
      'Three $0 tiers with zero credit card requirement',
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-15',
    title: 'OWASP API Security Auditor & Health Monitoring',
    badge: 'FEATURE',
    description: 'Added automated security scanner checking for BOLA and broken authentication.',
    changes: [
      'SF-06 OWASP Top 10 API Security Auditor',
      'SF-07 Synthetic Endpoint Health Monitor with latency tracking',
      'Automated Pytest test suite generator (SF-05)',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-01',
    title: 'StaticFlow Engine Core Release',
    badge: 'RELEASE',
    description: 'Initial release of Prompt-to-Spec, FastAPI Code Generator, and SQLite API Registry.',
    changes: [
      'SF-01 Prompt-to-Spec engine with OpenAPI 3.1 validation',
      'SF-02 FastAPI async code generator with Pydantic v2 schemas',
      'SF-03 Centralized API Registry catalog',
    ],
  },
]
