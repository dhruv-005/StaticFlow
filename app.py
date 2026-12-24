import os, time, json, re, sqlite3
from datetime import datetime
import gradio as gr
import httpx
import spaces

# --- DATABASE SETUP (SQLite - 0 RAM overhead) ---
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
    c.execute("SELECT id, title, created_at FROM api_registry ORDER BY id DESC LIMIT 20")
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

# --- AI GENERATION LOGIC ---
SYSTEM_PROMPT_SPEC = """You are StaticFlow AI, an expert API architect.
Given a natural language API description, generate a complete OpenAPI 3.0 specification in JSON.
Include: openapi, info, paths (with get/post/put/delete), components.schemas.
Return ONLY valid JSON, no markdown, no explanation."""

SYSTEM_PROMPT_CODE = """You are StaticFlow AI, a Python backend expert.
Given an OpenAPI 3.0 JSON specification, write a complete, production-ready FastAPI application in Python.
Include:
- Pydantic models matching schemas
- All endpoint routes (GET, POST, PUT, DELETE) with realistic mock data/logic
- CORS middleware
- Clean comments and error handling
Return ONLY Python code without markdown blocks or explanation."""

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

PROVIDERS = [
    {"name": "nemotron", "url": "https://integrate.api.nvidia.com/v1/chat/completions",
     "key": os.getenv("NVIDIA_API_KEY"), "model": "nvidia/llama-3.1-nemotron-70b-instruct"},
    {"name": "groq", "url": "https://api.groq.com/openai/v1/chat/completions",
     "key": os.getenv("GROQ_API_KEY"), "model": "llama-3.3-70b-versatile"},
    {"name": "gemini", "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
     "key": os.getenv("GEMINI_API_KEY"), "model": "gemini-2.0-flash"},
]

MOCK_SPEC = {
    "openapi": "3.0.0",
    "info": {"title": "Demo E-Commerce API", "version": "1.0.0", "description": "Auto-generated mock API"},
    "paths": {
        "/products": {"get": {"summary": "List all products", "responses": {"200": {"description": "Success"}}}},
        "/products/{id}": {"get": {"summary": "Get product by ID", "responses": {"200": {"description": "Success"}}}}
    }
}

@spaces.GPU
def generate_spec_flow(description):
    if not description or not description.strip():
        return "⚠️ Please enter a description", "{}", None, gr.update(choices=get_registry_titles())
    
    spec = None
    provider_name = "mock"
    latency = 0
    
    for p in PROVIDERS:
        if not p.get("key"):
            continue
        try:
            start = time.time()
            with httpx.Client(timeout=60) as client:
                r = client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"],
                          "messages": [{"role": "system", "content": SYSTEM_PROMPT_SPEC},
                                       {"role": "user", "content": description}],
                          "temperature": 0.2, "max_tokens": 3500})
                if r.status_code == 200:
                    content = r.json()["choices"][0]["message"]["content"]
                    spec = extract_json(content)
                    provider_name = p["name"]
                    latency = int((time.time() - start) * 1000)
                    break
        except Exception:
            continue
            
    if spec is None:
        spec = MOCK_SPEC
        status_msg = "⚠️ Generated with fallback mock (add API keys in Space Secrets)"
    else:
        status_msg = f"✅ Generated by {provider_name} in {latency}ms"

    spec_str = json.dumps(spec, indent=2)
    title = spec.get("info", {}).get("title", "Untitled API")
    
    # Save to SQLite Registry
    save_to_registry(title, description, provider_name, spec_str)
    
    # Save to downloadable file
    filepath = "/tmp/openapi.json"
    with open(filepath, "w") as f:
        f.write(spec_str)
        
    return status_msg, spec_str, filepath, gr.update(choices=get_registry_titles())

@spaces.GPU
def generate_python_code(spec_str):
    if not spec_str or spec_str == "{}":
        return "# ⚠️ Generate or load an OpenAPI spec first!"
    
    for p in PROVIDERS:
        if not p.get("key"):
            continue
        try:
            with httpx.Client(timeout=60) as client:
                r = client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"],
                          "messages": [{"role": "system", "content": SYSTEM_PROMPT_CODE},
                                       {"role": "user", "content": f"Generate FastAPI code for this spec:\n{spec_str}"}],
                          "temperature": 0.2, "max_tokens": 3500})
                if r.status_code == 200:
                    code = r.json()["choices"][0]["message"]["content"]
                    return clean_code(code)
        except Exception:
            continue
            
    return """# Fallback FastAPI Code (Mock)
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Generated API")

class Item(BaseModel):
    id: int
    name: str

items_db = [Item(id=1, name="Example Item")]

@app.get("/items", response_model=List[Item])
def list_items():
    return items_db

@app.get("/items/{item_id}", response_model=Item)
def get_item(item_id: int):
    for item in items_db:
        if item.id == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item not found")
"""

# --- GRADIO INTERFACE ---
with gr.Blocks(title="StaticFlow AI") as demo:
    gr.Markdown("# ⚡ StaticFlow AI\n### AI-Powered API Engineering Platform • $0 Cost • Lightweight Architecture")
    
    with gr.Tabs():
        # TAB 1: API STUDIO (SF-01)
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
                    download_btn = gr.DownloadButton("📥 Download openapi.json", visible=True)
                with gr.Column(scale=1):
                    spec_output = gr.Code(language="json", label="Generated OpenAPI 3.0 Specification")
        
        # TAB 2: CODE GENERATOR (SF-07)
        with gr.TabItem("🐍 FastAPI Code Generator"):
            gr.Markdown("Transform the active OpenAPI Specification into ready-to-run **FastAPI Python Backend Code**.")
            btn_codegen = gr.Button("Generate Python Implementation ⚡", variant="secondary")
            code_output = gr.Code(language="python", label="Generated FastAPI Code")
        
        # TAB 3: API REGISTRY (SF-03)
        with gr.TabItem("📚 API Registry (SQLite)"):
            gr.Markdown("View and reload previously generated APIs saved in your lightweight local SQLite database.")
            with gr.Row():
                registry_dropdown = gr.Dropdown(choices=get_registry_titles(), label="Select Saved API from History", interactive=True)
                btn_load = gr.Button("Load Spec", variant="secondary")
            registry_status = gr.Markdown()
        
        # TAB 4: ARCHITECTURE ROADMAP
        with gr.TabItem("🗺️ 20-Feature Roadmap"):
            gr.Markdown("""
### Platform Status Overview
| Feature ID | Capability | Status |
|---|---|---|
| **SF-01** | API Studio (NL to Spec) | 🟢 **LIVE** |
| **SF-03** | API Registry (SQLite Persistence) | 🟢 **LIVE** |
| **SF-07** | AI Engineering (FastAPI Codegen) | 🟢 **LIVE** |
| **SF-09** | Developer Portal & Export | 🟢 **LIVE** |
| **SF-02** | API Ingestion (OpenAPI/Swagger import) | 🟡 In Development |
| **SF-04** | Automated Test Generation (pytest) | 🟡 In Development |
| **SF-05** | Security Policy & Governance Scanner | 🟡 Next Up |
| **SF-06 to SF-20** | Gateway, Monitoring, CLI, RAG, Digital Twins | ⚪ Planned |
            """)

    # INTERACTIVE EVENT WIRING
    btn_gen.click(
        fn=generate_spec_flow, 
        inputs=desc, 
        outputs=[status_box, spec_output, download_btn, registry_dropdown]
    )
    
    btn_codegen.click(
        fn=generate_python_code,
        inputs=spec_output,
        outputs=code_output
    )
    
    btn_load.click(
        fn=load_saved_api,
        inputs=registry_dropdown,
        outputs=[spec_output, registry_status]
    )

if __name__ == "__main__":
    demo.launch(server_name="0.0.0.0", server_port=7860)