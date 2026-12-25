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
    text = text.strip()
    text = re.sub(r'^```json|^```|```$', '', text, flags=re.MULTILINE).strip()
    start = text.find('{')
    end = text.rfind('}') + 1
    if start >= 0 and end > start:
        return json.loads(text[start:end])
    return json.loads(text)

def clean_code(text: str):
    text = text.strip()
    text = re.sub(r'^```python|^```|```$', '', text, flags=re.MULTILINE).strip()
    return text

# --- CORE FUNCTIONS (DEFINED BEFORE UI) ---
@spaces.GPU
def generate_spec_flow(description):
    if not description or not description.strip():
        return "⚠️ Please provide a valid API description.", "{}", gr.update(choices=get_registry_titles())
    for p in PROVIDERS:
        if not p.get("key") or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            with httpx.Client(timeout=60) as client:
                r = client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_SPEC},
                                                            {"role": "user", "content": description}],
                          "temperature": 0.2, "max_tokens": 3500})
                if r.status_code == 200:
                    content = r.json()["choices"][0]["message"]["content"]
                    spec = extract_json(content)
                    latency = int((time.time() - start) * 1000)
                    spec_str = json.dumps(spec, indent=2)
                    title = spec.get("info", {}).get("title", "Generated API")
                    save_to_registry(title, description, p["name"], spec_str)
                    return f"✅ Generated by {p['name']} in {latency}ms", spec_str, gr.update(choices=get_registry_titles())
        except Exception:
            continue
    # Mock fallback
    mock = {"openapi": "3.0.0", "info": {"title": "Demo API (Mock)", "version": "1.0.0"},
            "paths": {"/items": {"get": {"summary": "List items", "responses": {"200": {"description": "OK"}}}}}}
    mock_str = json.dumps(mock, indent=2)
    save_to_registry("Demo API (Mock)", description, "mock", mock_str)
    return "⚠️ Generated with fallback mock (add API keys in Space Settings -> Secrets)", mock_str, gr.update(choices=get_registry_titles())

@spaces.GPU
def generate_python_code(spec_str):
    if not spec_str or spec_str == "{}":
        return "⚠️ No spec provided. Generate or load a spec first.", ""
    for p in PROVIDERS:
        if not p.get("key") or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            with httpx.Client(timeout=60) as client:
                r = client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_CODE},
                                                            {"role": "user", "content": spec_str}],
                          "temperature": 0.2, "max_tokens": 3500})
                if r.status_code == 200:
                    code = r.json()["choices"][0]["message"]["content"]
                    latency = int((time.time() - start) * 1000)
                    return f"✅ Generated by {p['name']} in {latency}ms", clean_code(code)
        except Exception:
            continue
    return "❌ Code generation failed or no API keys configured.", "# Add API keys in Space Settings -> Secrets"

@spaces.GPU
def generate_tests(spec_str):
    if not spec_str or spec_str == "{}":
        return "⚠️ No spec provided. Generate or load a spec first.", ""
    for p in PROVIDERS:
        if not p.get("key") or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            with httpx.Client(timeout=60) as client:
                r = client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_TESTS},
                                                            {"role": "user", "content": spec_str}],
                          "temperature": 0.2, "max_tokens": 3500})
                if r.status_code == 200:
                    tests = r.json()["choices"][0]["message"]["content"]
                    latency = int((time.time() - start) * 1000)
                    return f"✅ Generated by {p['name']} in {latency}ms", clean_code(tests)
        except Exception:
            continue
    return "❌ Test generation failed or no API keys configured.", "# Add API keys in Space Settings -> Secrets"

@spaces.GPU
def run_security_audit(spec_str):
    if not spec_str or spec_str == "{}":
        return "⚠️ No spec provided. Generate or load a spec first.", "{}"
    for p in PROVIDERS:
        if not p.get("key") or p["key"] == "paste-your":
            continue
        try:
            start = time.time()
            with httpx.Client(timeout=60) as client:
                r = client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"], "messages": [{"role": "system", "content": SYSTEM_PROMPT_SECURITY},
                                                            {"role": "user", "content": spec_str}],
                          "temperature": 0.2, "max_tokens": 2000})
                if r.status_code == 200:
                    audit = r.json()["choices"][0]["message"]["content"]
                    latency = int((time.time() - start) * 1000)
                    return f"✅ Audited by {p['name']} in {latency}ms", clean_code(audit)
        except Exception:
            continue
    return "❌ Security audit failed or no API keys configured.", "{}"

def ingest_spec_from_file(file_upload, paste_json):
    if file_upload:
        try:
            with open(file_upload.name, "r") as f:
                spec = json.load(f)
            return "✅ Spec loaded from file", json.dumps(spec, indent=2)
        except Exception as e:
            return f"❌ Error reading file: {e}", "{}"
    if paste_json and paste_json.strip():
        try:
            spec = json.loads(paste_json)
            return "✅ Spec loaded from paste", json.dumps(spec, indent=2)
        except Exception as e:
            return f"❌ Error parsing JSON: {e}", "{}"
    return "Waiting for spec...", "{}"

@spaces.GPU
def monitor_api(api_url):
    if not api_url or not api_url.strip():
        return "🟡 **Warning**: No URL provided. Please enter a valid API endpoint."
    try:
        start = time.time()
        with httpx.Client(timeout=10) as client:
            r = client.get(api_url)
            latency = int((time.time() - start) * 1000)
            status_code = r.status_code
            response_size = len(r.content)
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
                result += "\n\n✅ API is performing well"
            elif grade == "D":
                result += "\n\n⚠️ API response is slow"
            else:
                result += "\n\n❌ API has issues"
            return result
    except httpx.TimeoutException:
        return f"🔴 **Timeout**: The request to `{api_url}` timed out after 10 seconds"
    except httpx.ConnectError:
        return f"🔴 **Connection Error**: Could not connect to `{api_url}`\n❌ Host unreachable"
    except Exception as e:
        return f"🔴 **Error**: `{str(e)}`"

# --- GRADIO APP WITH 8 TABS ---
with gr.Blocks(title="StaticFlow AI") as demo:
    gr.Markdown("# ⚡ StaticFlow AI\n### AI-Powered API Engineering Platform • $0 Cost • Lightweight Architecture")

    with gr.Tabs():
        # TAB 1: API STUDIO
        with gr.TabItem("🛠️ API Studio"):
            with gr.Row():
                with gr.Column(scale=1):
                    desc = gr.Textbox(
                        lines=4,
                        label="Natural Language API Requirement",
                        placeholder="e.g. Build an e-commerce API with users, products, shopping cart and payments. Include auth.",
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
            status_code_box = gr.Markdown()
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
                file_upload = gr.File(label="Upload OpenAPI JSON File", file_types=[".json"])
                paste_input = gr.Textbox(label="Or paste JSON here", lines=4)
            ingest_btn = gr.Button("Import Spec", variant="primary")
            status_ingest = gr.Markdown()
            spec_from_ingest = gr.Code(label="Loaded Spec", language="json", lines=8)

        # TAB 6: AUTOMATED TESTS
        with gr.TabItem("🧪 Automated Tests"):
            gr.Markdown("Generate pytest test suites from OpenAPI spec.")
            test_btn = gr.Button("Generate Tests 🔬", variant="primary")
            status_test = gr.Markdown()
            test_output = gr.Code(label="Generated Pytest Code", language="python", lines=10)

        # TAB 7: OWASP SECURITY AUDIT
        with gr.TabItem("🔒 OWASP Security Audit"):
            gr.Markdown("Run OWASP Top 10 security checks on OpenAPI spec.")
            audit_btn = gr.Button("Run Security Audit 🛡️", variant="primary")
            status_audit = gr.Markdown()
            audit_output = gr.Code(label="Security Audit Results", language="json", lines=10)

        # TAB 8: API MONITOR
        with gr.TabItem("📊 API Monitor"):
            gr.Markdown("### Real-time API Health Monitoring\nMonitor availability, latency, and reliability of any HTTP endpoint.")
            with gr.Row():
                url_input = gr.Textbox(
                    label="API Endpoint URL",
                    placeholder="https://api.example.com/health",
                    scale=4
                )
                check_btn = gr.Button("Check API Health 📊", variant="primary", scale=1)
            monitor_output = gr.Markdown()
            with gr.Row():
                btn_httpbin = gr.Button("Test httpbin.org", size="sm")
                btn_github = gr.Button("Test GitHub API", size="sm")

    # --- EVENT BINDINGS ---
    btn_gen.click(
        fn=generate_spec_flow,
        inputs=desc,
        outputs=[status_box, spec_output, registry_dropdown],
        api_name="generate_spec_flow"
    )

    btn_codegen.click(
        fn=generate_python_code,
        inputs=spec_output,
        outputs=[status_code_box, code_output]
    )

    btn_load.click(
        fn=load_saved_api,
        inputs=registry_dropdown,
        outputs=[spec_output, registry_status]
    )

    ingest_btn.click(
        fn=ingest_spec_from_file,
        inputs=[file_upload, paste_input],
        outputs=[status_ingest, spec_from_ingest]
    )

    test_btn.click(
        fn=generate_tests,
        inputs=spec_output,
        outputs=[status_test, test_output]
    )

    audit_btn.click(
        fn=run_security_audit,
        inputs=spec_output,
        outputs=[status_audit, audit_output]
    )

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

demo.launch()