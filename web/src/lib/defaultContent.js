export const hero = {
  tag: "AI API ENGINEERING · $0 FOREVER",
  title: "Describe the API. Get the spec. Ship the code.",
  sub: "StaticFlow turns one sentence into a production OpenAPI 3.1 spec, FastAPI code, OWASP security audit, and a pytest suite. No credit card. No GPU. No excuses."
}

export const stats = ["09 CAPABILITIES LIVE", "20 ON THE MAP", "4GB RAM", "$0 INFRA"]

export const steps = [
  { n: "01", t: "DESCRIBE", d: "One sentence in plain English." },
  { n: "02", t: "GENERATE", d: "Spec, code, tests, audit — in seconds." },
  { n: "03", t: "SHIP", d: "Copy, download, deploy anywhere." }
]

export const liveFeatures = [
  { id: "SF-01", title: "Prompt-to-Spec Engine", desc: "One sentence in. Complete OpenAPI 3.1 spec out." },
  { id: "SF-02", title: "FastAPI Code Generator", desc: "Production Python code generated from your spec." },
  { id: "SF-03", title: "API Registry", desc: "Every API you build, saved and searchable." },
  { id: "SF-04", title: "Spec Ingestion", desc: "Drop any OpenAPI file. StaticFlow understands it." },
  { id: "SF-05", title: "Test Generator", desc: "A full pytest suite, written for you." },
  { id: "SF-06", title: "OWASP Audit", desc: "Ten security checks, zero config." },
  { id: "SF-07", title: "API Monitor", desc: "Uptime and latency, checked on demand." },
  { id: "SF-09", title: "CLI", desc: "Everything from the terminal. python cli.py." },
  { id: "SF-19", title: "Multi-Provider Failover", desc: "NVIDIA NIM, Groq, Gemini — automatic failover." }
]

export const roadmapFeatures = [
  { id: "SF-01", title: "Prompt-to-Spec Engine", milestone: "M1", status: "live", desc: "One sentence in. Complete OpenAPI 3.1 spec out." },
  { id: "SF-02", title: "FastAPI Code Generator", milestone: "M1", status: "live", desc: "Production Python code generated from your spec." },
  { id: "SF-03", title: "API Registry", milestone: "M1", status: "live", desc: "Every API you build, saved and searchable." },
  { id: "SF-04", title: "Spec Ingestion", milestone: "M1", status: "live", desc: "Drop any OpenAPI file. StaticFlow understands it." },
  { id: "SF-05", title: "Test Generator", milestone: "M1", status: "live", desc: "A full pytest suite, written for you." },
  { id: "SF-06", title: "OWASP Audit", milestone: "M2", status: "live", desc: "Ten security checks, zero config." },
  { id: "SF-07", title: "API Monitor", milestone: "M2", status: "live", desc: "Uptime and latency, checked on demand." },
  { id: "SF-08", title: "Rate Limit Designer", milestone: "M2", status: "planned", desc: "Throttling rules from your traffic model." },
  { id: "SF-09", title: "CLI", milestone: "M2", status: "live", desc: "Everything from the terminal. python cli.py." },
  { id: "SF-10", title: "Mock Server Generator", milestone: "M2", status: "planned", desc: "A running mock of your API in one click." },
  { id: "SF-11", title: "SDK Generator", milestone: "M3", status: "planned", desc: "Python and JS clients generated from your spec." },
  { id: "SF-12", title: "Docs Publisher", milestone: "M3", status: "planned", desc: "Beautiful API docs rendered from your spec." },
  { id: "SF-13", title: "Contract Testing", milestone: "M3", status: "planned", desc: "Verify consumers never break on deploy." },
  { id: "SF-14", title: "Schema Diff", milestone: "M3", status: "planned", desc: "See exactly what changed between spec versions." },
  { id: "SF-15", title: "Deprecation Radar", milestone: "M3", status: "planned", desc: "Track and announce retiring endpoints." },
  { id: "SF-16", title: "SLA Tracker", milestone: "M4", status: "planned", desc: "Latency and uptime targets, measured." },
  { id: "SF-17", title: "Lifecycle Management", milestone: "M4", status: "planned", desc: "Versioning from draft to sunset." },
  { id: "SF-18", title: "Team Workspaces", milestone: "M4", status: "planned", desc: "Shared registries for your whole team." },
  { id: "SF-19", title: "Multi-Provider Failover", milestone: "M4", status: "live", desc: "NVIDIA NIM, Groq, Gemini — automatic failover." },
  { id: "SF-20", title: "Analytics Dashboard", milestone: "M4", status: "planned", desc: "Every API metric that matters, one screen." }
]

export const pricingTiers = [
  { name: "HOBBYIST", price: "$0", tagline: "For late-night builders.", features: ["All 9 live capabilities", "CLI access", "Community support"], highlighted: false },
  { name: "ENGINEER", price: "$0", tagline: "For shipping real products.", features: ["Everything in Hobbyist", "Roadmap voting", "Priority fixes"], highlighted: true },
  { name: "SELF-HOSTED", price: "$0", tagline: "Run it on your own metal.", features: ["Full source access", "Your own AI keys", "Air-gapped friendly"], highlighted: false }
]

export const prompts = [
  { label: "E-Commerce Payments API", prompt: "Design a payments API with Stripe webhooks, idempotent charges, and refund endpoints", category: "payments" },
  { label: "JWT Auth Microservice", prompt: "Design an auth microservice with JWT access/refresh tokens, role-based access, and rate limiting", category: "auth" },
  { label: "Healthcare FHIR API", prompt: "Design a healthcare API following FHIR standards for patient records and observations", category: "healthcare" },
  { label: "IoT Telemetry API", prompt: "Design an IoT API for device ingestion, telemetry streaming, and fleet management", category: "iot" }
]

export const docs = [
  { slug: "quick-start", title: "Quick Start", content: "## Get running in 60 seconds

1. Clone the repo

`git clone https://github.com/dhruv-005/StaticFlow`

2. Install dependencies

`pip install -r requirements.txt`

3. Add at least one AI provider key to `.env`

4. Launch

`python app.py`

Open `http://localhost:7860` — the Studio is live." },
  { slug: "cli-usage", title: "CLI Usage", content: "## The terminal is first-class

Generate a spec:

`python cli.py generate "auth api with jwt"`

With code and tests:

`python cli.py generate "payments api" --code --test`

Full pipeline:

`python cli.py generate "iot api" --code --test --security --save`" },
  { slug: "ai-providers", title: "AI Providers", content: "## Three free providers, automatic failover

NVIDIA NIM — `NVIDIA_API_KEY` — build.nvidia.com

Groq — `GROQ_API_KEY` — console.groq.com

Google Gemini — `GEMINI_API_KEY` — aistudio.google.com

All free tiers. Add any one and StaticFlow works." },
  { slug: "4gb-guide", title: "The 4GB RAM Guide", content: "## The 4GB Law

This entire platform runs on an i3 laptop with 4GB RAM.

Browser → Vercel (free hosting)
Content → Supabase (free database)
AI → HuggingFace ZeroGPU (free GPU)

Your laptop only runs a text editor." }
]

export const cliExample = 'python cli.py generate "auth api with jwt" --code --test --save'
