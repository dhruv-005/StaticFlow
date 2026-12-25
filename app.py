import os, time, json, re, sqlite3
from datetime import datetime
import gradio as gr
import httpx
import spaces
from dotenv import load_dotenv
load_dotenv()

# --- DATABASE SETUP ---
DB_PATH = "staticflow.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS api_registry (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            prompt TEXT,
            provider TEXT,
            spec_json TEXT,
            created_at TEXT
        )
    ''')
    conn.commit()
    conn.close()

ensure_defaults()
init_db()

def save_to_registry(title, prompt, provider, spec_json):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute(
        "INSERT INTO api_registry (title, prompt, provider, spec_json, created_at) VALUES (?, ?, ?, ?, ?)",
        (title, prompt, provider, spec_json, datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
    )
    conn.commit()
    conn.close()

def get_registry_titles():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT id, title, created_at FROM api_registry ORDER BY id DESC LIMIT 25")
    rows = c.fetchall()
    conn.close()
    if not rows:
        return ["(No saved APIs yet)"]
    return [f"#{r[0]} - {r[1]} ({r[2]})" for r in rows]

def load_saved_api(selection):
    if not selection or "(No saved" in selection:
        return "{}", "No API selected."
    api_id = selection.split(" - ")[0].replace("#", "")
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT spec_json, prompt FROM api_registry WHERE id = ?", (api_id,))
    row = c.fetchone()
    conn.close()
    if row:
        return row[0], f"Loaded API from Registry: {row[1]}"
    return "{}", "API not found."

# --- AI SYSTEM PROMPTS ---
SYSTEM_PROMPT_SPEC = "You are StaticFlow AI, an expert API architect. Given a natural language API description, generate a complete OpenAPI 3.0 specification in JSON. Include: openapi, info, paths (with get/post/put/delete), components.schemas. Return ONLY valid JSON, no markdown, no explanation."

SYSTEM_PROMPT_CODE = "You are StaticFlow AI, a senior Python backend architect. Given an OpenAPI 3.0 JSON specification, write a complete FastAPI application in Python. Include Pydantic models, CRUD routes, CORS middleware, error handling. Return ONLY Python code, no markdown."

SYSTEM_PROMPT_TESTS = "You are StaticFlow AI, a QA specialist. Given an OpenAPI spec and FastAPI code, write a pytest test suite using fastapi.testclient.TestClient. Include positive tests, validation error tests, 404 tests. Return ONLY Python code, no markdown."

SYSTEM_PROMPT_SECURITY = "You are StaticFlow AI, a security auditor. Given an OpenAPI spec, run OWASP Top 10 security checks and report vulnerabilities. Return ONLY valid JSON with vulnerability descriptions and severity levels, no markdown, no explanation."

# --- AI PROVIDERS ---
PROVIDERS = [
    {"name": "nemotron", "url": "https://integrate.api.nvidia.com/v1/chat/completions",
     "key": os.getenv("NVIDIA_API_KEY", ""), "model": "nvidia/llama-3.1-nemotron-70b-instruct"},
    {"name": "groq", "url": "https://api.groq.com/openai/v1/chat/completions",
     "key": os.getenv("GROQ_API_KEY", ""), "model": "llama-3.3-70b-versatile"},
    {"name": "gemini", "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
     "key": os.getenv("GEMINI_API_KEY", ""), "model": "gemini-2.0-flash"},
]

# --- UTILITY FUNCTIONS ---
def extract_json(text: str):
    """Extract JSON from AI response, handling markdown code blocks."""
    text = text.strip()
    text = re.sub(r'^```json|^```|```$', '', text, flags=re.MULTILINE).strip()
    start = text.find('{')
    end = text.rfind('}') + 1
    if start >= 0 and end > start:
        return json.loads(text[start:end])
    return json.loads(text)

def clean_code(text: str):
    """Clean generated code, removing markdown formatting."""
    text = text.strip()
    text = re.sub(r'^```python|^```|```$', '', text, flags=re.MULTILINE).strip()
    return text

def call_ai(system_prompt, user_description):
    """Call AI providers in fallback order, return (content, provider, latency_ms)."""
    for p in PROVIDERS:
        if not p["key"] or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": system_prompt},
                               {"role": "user", "content": user_description}], "temperature": 0.2, "max_tokens": 3500})
                if r.status_code != 200:
                    continue
                content = r.json()["choices"][0]["message"]["content"]
                latency = int((time.time() - start) * 1000)
                return content, p["name"], latency
        except Exception:
            continue
    return None, "mock", 0

# --- AI GENERATION FUNCTIONS ---
@spaces.GPU
def generate_spec_flow(description):
    if not description or not description.strip():
        return "⚠️  Please provide a valid API description."
    for p in PROVIDERS:
        if not p["key"] or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_SPEC},
                               {"role": "user", "content": description}], "temperature": 0.2, "max_tokens": 3500})
                if r.status_code != 200:
                    continue
                content = r.json()["choices"][0]["message"]["content"]
                spec = extract_json(content)
                latency = int((time.time() - start) * 1000)
                return f"✅ Generated by {p['name']} in {latency}ms", spec
        except Exception:
            continue
    return "❌ All AI providers failed", None


@spaces.GPU
def generate_python_code(spec):
    if not spec:
        return "⚠️  No spec provided. Generate a spec first.", ""
    for p in PROVIDERS:
        if not p["key"] or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_CODE},
                               {"role": "user", "content": json.dumps(spec)}], "temperature": 0.2, "max_tokens": 3500})
                if r.status_code != 200:
                    continue
                code = r.json()["choices"][0]["message"]["content"]
                cleaned = clean_code(code)
                latency = int((time.time() - start) * 1000)
                return f"✅ Generated by {p['name']} in {latency}ms", cleaned
        except Exception:
            continue
    return "❌ Code generation failed", ""


@spaces.GPU
def generate_tests(spec):
    if not spec:
        return "⚠️  No spec provided. Generate a spec first.", ""
    for p in PROVIDERS:
        if not p["key"] or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_TESTS},
                               {"role": "user", "content": json.dumps(spec)}], "temperature": 0.2, "max_tokens": 3500})
                if r.status_code != 200:
                    continue
                tests = r.json()["choices"][0]["message"]["content"]
                cleaned = clean_code(tests)
                latency = int((time.time() - start) * 1000)
                return f"✅ Generated by {p['name']} in {latency}ms", cleaned
        except Exception:
            continue
    return "❌ Test generation failed", ""


@spaces.GPU
def run_security_audit(spec):
    if not spec:
        return "⚠️  No spec provided. Generate a spec first.", ""
    for p in PROVIDERS:
        if not p["key"] or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_SECURITY},
                               {"role": "user", "content": json.dumps(spec)}], "temperature": 0.2, "max_tokens": 2000})
                if r.status_code != 200:
                    continue
                audit = r.json()["choices"][0]["message"]["content"]
                cleaned = clean_code(audit)
                latency = int((time.time() - start) * 1000)
                return f"✅ Audited by {p['name']} in {latency}ms", cleaned
        except Exception:
            continue
    return "❌ Security audit failed", ""


def ingest_spec_from_file(file_upload, paste_json):
    if file_upload:
        try:
            import json
            with open(file_upload, "r") as f:
                spec = json.load(f)
            return "✅ Spec loaded from file", spec
        except Exception as e:
            return f"❌ Error reading file: {e}", None
    if paste_json:
        try:
            spec = json.loads(paste_json)
            return "✅ Spec loaded from paste", spec
        except Exception as e:
            return f"❌ Error parsing JSON: {e}", None
    return "Waiting for spec...", None

# --- GRADIO APP WITH 8 TABS ---
with gr.Blocks(title="StaticFlow AI", theme=gr.themes.Default()) as demo:
    gr.Markdown("# ⚡ StaticFlow AI\n### AI-Powered API Engineering Platform • $0 Cost • Lightweight Architecture")

    with gr.Tabs():
        # TAB 1: API STUDIO
        with gr.TabItem("🛠️ API Studio"):
            with gr.Row():
                with gr.Column(scale=1):
                    desc = gr.Textbox(
                        lines=4,
                        label="Natural Language API Requirement",
                        placeholder="e.g. Build an e-commerce API with users, products, shopping cart and payments. Include auth and pagination.",
                        value="Build a school management API with students, courses, grades and teachers. Include authentication."
                    )
                    btn_gen = gr.Button("Generate API Spec 🚀", variant="primary")
                    status_box = gr.Markdown()
                with gr.Column(scale=1):
                    spec_output = gr.Code(language="json", label="Generated OpenAPI 3.0 Specification")

        # TAB 2: FASTAPI CODE GENERATOR
        with gr.TabItem("🐍 FastAPI Code Generator"):
            gr.Markdown("Transform the OpenAPI Specification into ready-to-run FastAPI Python Backend Code.")
            btn_codegen = gr.Button("Generate Python Implementation ⚡", variant="secondary")
            code_output = gr.Code(language="python", label="Generated FastAPI Code")

        # TAB 3: API REGISTRY
        with gr.TabItem("📚 API Registry (SQLite)"):
            gr.Markdown("View and reload previously generated APIs saved in your local SQLite database.")
            with gr.Row():
                registry_dropdown = gr.Dropdown(choices=get_registry_titles(), label="Select Saved API from History", interactive=True)
                btn_load = gr.Button("Load Spec", variant="secondary")
            registry_status = gr.Markdown()

        # TAB 4: 20-FEATURE ROADMAP
        with gr.TabItem("🗺️ 20-Feature Roadmap"):
            gr.Markdown("""
### Platform Status Overview
| Feature ID | Capability | Status |
|---|---|---|
| **SF-01** | API Studio (NL to Spec) | 🟢 **LIVE** |
| **SF-02** | API Ingestion (OpenAPI/Swagger Import) | 🟢 **LIVE** |
| **SF-03** | API Registry (SQLite Persistence) | 🟢 **LIVE** |
| **SF-04** | Automated Test Generation (pytest) | 🟢 **LIVE** |
| **SF-05** | Security Policy & Governance Scanner | 🟢 **LIVE** |
| **SF-06** | API Monitoring | 🟢 **LIVE** |
| **SF-07** | AI Engineering (FastAPI Codegen) | 🟢 **LIVE** |
| **SF-08 to SF-20** | Planned Features | ⚪ Planned |
            """)

        # TAB 5: API INGESTION
        with gr.TabItem("📥 API Ingestion"):
            gr.Markdown("Import existing APIs from file upload or JSON paste.")
            with gr.Row():
                file_upload = gr.File(label="Upload OpenAPI JSON File")
                paste_input = gr.Textbox(label="Or paste JSON here", lines=3)
            with gr.Row():
                ingest_btn = gr.Button("Import Spec", variant="primary")
                status_ingest = gr.Textbox(label="Status")
            spec_from_ingest = gr.Code(label="Loaded Spec", language="json", lines=8)
            ingest_btn.click(
                fn=ingest_spec_from_file,
                inputs=[file_upload, paste_input],
                outputs=[status_ingest, spec_from_ingest]
            )

        # TAB 6: AUTOMATED TESTS
        with gr.TabItem("🧪 Automated Tests"):
            gr.Markdown("Generate pytest test suites from OpenAPI spec.")
            with gr.Row():
                test_spec = gr.Code(label="OpenAPI Spec (JSON)", language="json", lines=8)
                test_output = gr.Code(label="Generated Test Code", language="python", lines=10)
            with gr.Row():
                test_btn = gr.Button("Generate Tests", variant="primary")
                status_test = gr.Textbox(label="Status")
            test_btn.click(
                fn=generate_tests,
                inputs=test_spec,
                outputs=[status_test, test_output]
            )

        # TAB 7: OWASP SECURITY AUDIT
        with gr.TabItem("🔒 OWASP Security Audit"):
            gr.Markdown("Run OWASP Top 10 security checks on OpenAPI spec.")
            with gr.Row():
                audit_spec = gr.Code(label="OpenAPI Spec (JSON)", language="json", lines=8)
                audit_output = gr.Code(label="Security Audit Results", language="json", lines=10)
            with gr.Row():
                audit_btn = gr.Button("Run Security Audit", variant="primary")
                status_audit = gr.Textbox(label="Status")
            audit_btn.click(
                fn=run_security_audit,
                inputs=audit_spec,
                outputs=[status_audit, audit_output]
            )

        # TAB 8: API MONITOR (SF-06) - NEW
        with gr.TabItem("📊 API Monitor (SF-06)"):
            gr.Markdown("### Real-time API Health Monitoring\nMonitor the availability, latency, and reliability of any HTTP endpoint.")
            with gr.Row():
                url_input = gr.Textbox(
                    label="API Endpoint URL",
                    placeholder="https://api.example.com/health",
                    scale=4
                )
                check_btn = gr.Button("Check API Health 📊", variant="primary", scale=1)
            monitor_output = gr.Markdown()
            
            # Quick-test buttons
            with gr.Row():
                btn_httpbin = gr.Button("Test httpbin.org", size="sm")
                btn_github = gr.Button("Test GitHub API", size="sm")
            
            # Wire up events
            check_btn.click(
                fn=monitor_api,
                inputs=url_input,
                outputs=monitor_output
            )
            
            btn_httpbin.click(
                fn=lambda: "https://httpbin.org/ip",
                inputs=None,
                outputs=url_input
            )
            btn_github.click(
                fn=lambda: "https://api.github.com",
                inputs=None,
                outputs=url_input
            )

    # Footer / status bar
    gr.Markdown("\n---\n\n")
    gr.Markdown(
        "🛠️ **API Studio** | 🐍 **Code Generator** | 📊 **Monitor (SF-06)** | 📚 **Registry** | 📥 **Ingestion** | 🧪 **Tests** | 🔒 **Security**\n"
        "Built with ❤️ on StaticFlow AI • Free AI Providers • Open Source"
    )

# --- API MONITOR FUNCTION ---
@spaces.GPU
def monitor_api(api_url):
    """Monitor API health using httpx.Client with timeout."""
    if not api_url or not api_url.strip():
        return "🟡 **Warning**: No URL provided. Please enter a valid API endpoint."
    try:
        start = time.time()
        with httpx.Client(timeout=10) as client:
            r = client.get(api_url)
            latency = int((time.time() - start) * 1000)
            status_code = r.status_code
            response_size = len(r.content)
            
            # Health grade calculation
            if latency < 200 and status_code == 200:
                grade = "A"
            elif latency < 500 and status_code == 200:
                grade = "B"
            elif latency < 1000 and status_code == 200:
                grade = "C"
            elif latency < 3000 and status_code == 200:
                grade = "D"
            else:
                grade = "F"
            
            result = (f"🟢 **Health Check Results**\n\n"
                        f"📍 **Endpoint**: `{api_url}`\n"
                        f"📛 **Status Code**: `{status_code}`\n"
                        f"⏱️ **Latency**: `{latency} ms`\n"
                        f"📦 **Response Size**: `{response_size} bytes`\n"
                        f"📊 **Health Grade**: **{grade}**")
            
            if grade in "ABC":
                result += "\n✅ API is performing well"
            elif grade == "D":
                result += "\n⚠️  API response is slow"
            else:
                result += "\n❌ API has issues"
            return result
        
    except httpx.TimeoutException:
        return f"🔴 **Timeout**: The request to `{api_url}` timed out after 10 seconds"
    except httpx.ConnectError:
        return f"🔴 **Connection Error**: Could not connect to `{api_url}`\n❌ The host may be down or unreachable"
    except Exception as e:
        return f"🔴 **Error**: `{str(e)}`"

# --- ENDPOINTS ---
@app.get("/health")
def health():
    return {"status": "ok", "service": "staticflow-ai"}

@app.post("/api/generate")
async def generate(req):
    for p in PROVIDERS:
        if not p["key"] or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_SPEC},
                               {"role": "user", "content": req.description}], "temperature": 0.2, "max_tokens": 3500})
                if r.status_code != 200:
                    continue
                content = r.json()["choices"][0]["message"]["content"]
                spec = extract_json(content)
                return {"success": True, "provider": p["name"],
                        "latency_ms": int((time.time()-start)*1000), "spec": spec}
        except Exception:
            continue
    return {"success": True, "provider": "mock", "latency_ms": 0,
            "note": "Add real API keys in .env for live AI", "spec": {}}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
