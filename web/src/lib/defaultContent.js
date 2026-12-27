// Terminal Aurora Default Content & Fallback Dataset
export const hero = {
  badge: "SYSTEM V1.0 // 9 LIVE ENGINES ONLINE",
  headline: "ENGINEERING API INFRASTRUCTURE AT LIGHTSPEED",
  subheadline: "StaticFlow is the deterministic AI workbench for modern API architects. Generate OpenAPI specs, synthesize mock servers, optimize database schemas, and debug edge endpoints with sub-millisecond precision.",
  ctaPrimaryText: "Launch Studio",
  ctaPrimaryLink: "/studio",
  ctaSecondaryText: "Explore Library",
  ctaSecondaryLink: "/library",
  terminalSnippet: "staticflow init --engine SF-01 --target openapi.yaml --dry-run=false"
}

export const stats = [
  { label: "LIVE ENGINES", value: "09", desc: "Production ZeroGPU endpoints" },
  { label: "PLANNED ENGINES", value: "11", desc: "In active development" },
  { label: "CORE LATENCY", value: "12ms", desc: "Deterministic transformer throughput" },
  { label: "COST TO RUN", value: "$0", desc: "Zero compute overhead on free tier" }
]

export const steps = [
  {
    step: "01",
    title: "Select Engine & Target",
    desc: "Choose from 9 specialized neural engines (SF-01 to SF-19) tailored for OpenAPI generation, SQL synthesis, or payload mocking."
  },
  {
    step: "02",
    title: "Stream Prompt & Context",
    desc: "Provide natural language requirements or raw schemas into the studio terminal or dispatch through voice command mode."
  },
  {
    step: "03",
    title: "Inspect & Deploy",
    desc: "Verify generated contracts with integrated validator readouts, copy verified JSON/YAML payloads, or export directly to your repository."
  }
]

export const liveFeatures = [
  {
    id: "sf-01",
    engine_id: "SF-01",
    name: "OpenAPI 3.1 Architect",
    tagline: "Deterministic contract synthesis from natural language",
    description: "Transforms rough functional requirements into strict, schema-compliant OpenAPI 3.1 specifications with complete error models.",
    status: "live",
    is_live: true,
    tab: "OpenAPI Generator",
    sort_order: 1
  },
  {
    id: "sf-02",
    engine_id: "SF-02",
    name: "Mock Server Synthesizer",
    tagline: "Realistic JSON payload and wire-mock generation",
    description: "Instantly crafts edge-case resilient synthetic dataset mocks matching strict regex validations and relational constraints.",
    status: "live",
    is_live: true,
    tab: "Mock Server",
    sort_order: 2
  },
  {
    id: "sf-03",
    engine_id: "SF-03",
    name: "Schema Migrator & Normalizer",
    tagline: "Postgres, MySQL, and SQLite DDL generation",
    description: "Converts legacy relational schemas into optimized 3NF migrations with indexed foreign keys and strict column types.",
    status: "live",
    is_live: true,
    tab: "Schema Migrator",
    sort_order: 3
  },
  {
    id: "sf-04",
    engine_id: "SF-04",
    name: "SDK Generator (TypeScript/Go/Python)",
    tagline: "Type-safe client libraries with zero dependencies",
    description: "Compiles OpenAPI contracts into idiomatic, asynchronous client SDKs with built-in retry policies and error handling.",
    status: "live",
    is_live: true,
    tab: "SDK Builder",
    sort_order: 4
  },
  {
    id: "sf-05",
    engine_id: "SF-05",
    name: "Endpoint Security Auditor",
    tagline: "OWASP API Top 10 vulnerability scanner",
    description: "Analyzes endpoints for BOLA, broken authentication, rate-limiting loopholes, and sensitive data exposure hazards.",
    status: "live",
    is_live: true,
    tab: "Security Audit",
    sort_order: 5
  },
  {
    id: "sf-06",
    engine_id: "SF-06",
    name: "GraphQL-to-REST Transpiler",
    tagline: "Bidirectional schema and resolver bridge",
    description: "Maps nested GraphQL mutations and queries directly to idempotent RESTful HTTP endpoints and controllers.",
    status: "live",
    is_live: true,
    tab: "GraphQL Bridge",
    sort_order: 6
  },
  {
    id: "sf-07",
    engine_id: "SF-07",
    name: "Latency & Payload Optimizer",
    tagline: "Response compression and query pruning",
    description: "Analyzes JSON serialization bottlenecks and suggests field masks, sparse fieldsets, and caching headers.",
    status: "live",
    is_live: true,
    tab: "Payload Optimizer",
    sort_order: 7
  },
  {
    id: "sf-09",
    engine_id: "SF-09",
    name: "Regex & Validation Matrix",
    tagline: "Bulletproof boundary condition testing",
    description: "Generates strict PCRE/ECMAScript validation expressions for complex international tax numbers, IBANs, and custom URIs.",
    status: "live",
    is_live: true,
    tab: "Regex Engine",
    sort_order: 8
  },
  {
    id: "sf-19",
    engine_id: "SF-19",
    name: "Webhook Circuit Synthesizer",
    tagline: "Signature verification and retry handlers",
    description: "Creates HMAC-SHA256 signature verification middleware and dead-letter queue handlers for external event ingestion.",
    status: "live",
    is_live: true,
    tab: "Webhook Studio",
    sort_order: 9
  }
]

export const features = liveFeatures

export const roadmap = [
  { engine_id: "SF-08", name: "gRPC & Protobuf Compiler", status: "planned", quarter: "Q3 2025" },
  { engine_id: "SF-10", name: "Chaos Injection Simulator", status: "planned", quarter: "Q3 2025" },
  { engine_id: "SF-11", name: "OAuth2 / OIDC Token Inspector", status: "planned", quarter: "Q3 2025" },
  { engine_id: "SF-12", name: "Rate Limit Algorithmic Tuner", status: "planned", quarter: "Q4 2025" },
  { engine_id: "SF-13", name: "AsyncAPI Event Streamer", status: "planned", quarter: "Q4 2025" },
  { engine_id: "SF-14", name: "Kafka Message Topology Builder", status: "planned", quarter: "Q4 2025" },
  { engine_id: "SF-15", name: "Zero-Trust Service Mesh Profiler", status: "planned", quarter: "Q1 2026" },
  { engine_id: "SF-16", name: "API Cost Forecaster (Cloud Run/Lambda)", status: "planned", quarter: "Q1 2026" },
  { engine_id: "SF-17", name: "Database Sharding Key Advisor", status: "planned", quarter: "Q1 2026" },
  { engine_id: "SF-18", name: "WebSocket Protocol Multiplexer", status: "planned", quarter: "Q2 2026" },
  { engine_id: "SF-20", name: "LLM Agent Tool Registry Generator", status: "planned", quarter: "Q2 2026" }
]

export const roadmapFeatures = roadmap
export const roadmapEngines = roadmap

export const pricing = [
  {
    id: "p1",
    name: "Terminal Explorer",
    price: "$0",
    period: "forever free",
    desc: "Essential access for independent developers and architects.",
    features: [
      "Access to all 9 Live Engines",
      "Unlimited Web Studio invocations",
      "Prompt Library copy & export",
      "AI Assistant Gradio integration",
      "Command Palette (⌘K) workflow"
    ],
    cta: "Launch Studio",
    cta_link: "/studio",
    is_popular: false,
    sort_order: 1
  },
  {
    id: "p2",
    name: "Operator Pro",
    price: "$29",
    period: "per operator / mo",
    desc: "Enhanced throughput and high-priority ZeroGPU queue slots.",
    features: [
      "Everything in Terminal Explorer",
      "Dedicated High-Memory ZeroGPU queue",
      "Direct CLI Token Authentication",
      "Custom Engine Prompt Storage in Supabase",
      "Webhook and Payload Replay logs"
    ],
    cta: "Start Operator Trial",
    cta_link: "/pricing",
    is_popular: true,
    sort_order: 2
  },
  {
    id: "p3",
    name: "Enterprise Grid",
    price: "Custom",
    period: "annual contract",
    desc: "Air-gapped deployment, private HuggingFace Space, and SLA.",
    features: [
      "Self-hosted Docker / Kubernetes deployment",
      "Custom Fine-tuned SF Engines on internal specs",
      "Dedicated Enterprise SLA (99.99%)",
      "SOC2 Type II & GDPR compliance pack",
      "Dedicated Solutions Architect support"
    ],
    cta: "Contact Architecture Team",
    cta_link: "/feedback",
    is_popular: false,
    sort_order: 3
  }
]

export const pricingTiers = pricing
export const defaultPricing = pricing

export const docs = [
  {
    id: "doc-1",
    title: "Quickstart Guide",
    category: "Getting Started",
    summary: "Initialize your StaticFlow environment and connect to the live engines in under 2 minutes.",
    content: "StaticFlow provides immediate access to 9 neural API engines without mandatory API keys on the public tier.",
    sort_order: 1
  },
  {
    id: "doc-2",
    title: "HF Space Architecture",
    category: "Infrastructure",
    summary: "How Gradio ZeroGPU workers power deterministic code synthesis with zero client-side latency.",
    content: "Each engine runs on zero-allocated GPU instances that spin up dynamically to serve inference queries.",
    sort_order: 2
  },
  {
    id: "doc-3",
    title: "Voice Command Grammar",
    category: "Inputs",
    summary: "Full dictionary of supported Web Speech API terminal navigation and engine execution commands.",
    content: "Say 'go to studio', 'open roadmap', 'generate openapi', or 'clear terminal' to trigger voice actions.",
    sort_order: 3
  }
]

export const defaultDocs = docs

export const prompts = [
  {
    id: "pr-1",
    title: "E-Commerce Stripe Webhook Handler",
    category: "SF-19 Webhooks",
    engine: "SF-19",
    prompt: "Generate an idempotent Express/TypeScript webhook handler verifying Stripe-Signature headers with Prisma transaction recording.",
    sort_order: 1
  },
  {
    id: "pr-2",
    title: "Fintech Double-Entry Ledger Schema",
    category: "SF-03 Database",
    engine: "SF-03",
    prompt: "Design a high-throughput PostgreSQL double-entry ledger schema with CHECK constraints ensuring debits equal credits.",
    sort_order: 2
  },
  {
    id: "pr-3",
    title: "B2B SaaS Multi-Tenant OpenAPI Spec",
    category: "SF-01 OpenAPI",
    engine: "SF-01",
    prompt: "Draft an OpenAPI 3.1 specification for workspace organization management with RBAC roles (Owner, Admin, Member, Billing).",
    sort_order: 3
  }
]

export const defaultPrompts = prompts

export const changelog = [
  {
    id: "cl-1",
    version: "v1.0.0",
    release_date: "2025-05-20",
    title: "Terminal Aurora Web Release",
    badge: "MAJOR",
    description: "Initial production deployment of StaticFlow React 18 web platform with 9 live Gradio engines, Command Palette, and CMS.",
    items: [
      "9 Live Engines integrated via @gradio/client",
      "Terminal Aurora strict Volt / Void design identity",
      "Web Speech API voice navigation and dictation",
      "Supabase CMS with graceful offline degradation"
    ]
  },
  {
    id: "cl-2",
    version: "v0.9.0",
    release_date: "2025-05-15",
    title: "Gradio Space ZeroGPU Deployment",
    badge: "CORE",
    description: "Launched the primary HuggingFace Space backend housing 8 interactive tabs and multi-engine inference pipelines.",
    items: [
      "ZeroGPU dynamic allocation tuning",
      "OpenAPI 3.1 validator engine integration",
      "Mock server synthetic payload generator"
    ]
  }
]

export const defaultChangelog = changelog

export default {
  hero,
  stats,
  steps,
  liveFeatures,
  features,
  roadmap,
  roadmapFeatures,
  roadmapEngines,
  pricing,
  pricingTiers,
  defaultPricing,
  docs,
  defaultDocs,
  prompts,
  defaultPrompts,
  changelog,
  defaultChangelog
}
