import os, time, json, re
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import httpx
from dotenv import load_dotenv

load_dotenv()
app = FastAPI(title="StaticFlow AI")

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class GenerateRequest(BaseModel):
    description: str

SYSTEM_PROMPT = """You are StaticFlow AI, an expert API architect.
Given a natural language API description, generate a complete OpenAPI 3.0 specification in JSON.
Include: openapi, info, paths (with get/post/put/delete), components.schemas.
Return ONLY valid JSON, no markdown, no explanation."""

def extract_json(text: str):
    text = text.strip()
    # remove markdown code blocks
    text = re.sub(r'^```json|^```|```$', '', text, flags=re.MULTILINE).strip()
    # find first { to last }
    start = text.find('{')
    end = text.rfind('}') + 1
    if start >= 0 and end > start:
        return json.loads(text[start:end])
    return json.loads(text)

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
    "info": {"title": "Demo API (Mock - Add API keys for real AI)", "version": "1.0.0"},
    "paths": {
        "/users": {"get": {"summary": "List users", "responses": {"200": {"description": "OK"}}}},
        "/users/{id}": {"get": {"summary": "Get user", "responses": {"200": {"description": "OK"}}}}
    }
}

@app.get("/health")
def health():
    return {"status": "ok", "service": "staticflow-ai"}

@app.get("/")
def home():
    return FileResponse("static/index.html")

@app.post("/api/generate")
async def generate(req: GenerateRequest):
    for p in PROVIDERS:
        if not p["key"] or "paste-your" in p["key"]:
            continue
        try:
            start = time.time()
            async with httpx.AsyncClient(timeout=60) as client:
                r = await client.post(p["url"],
                    headers={"Authorization": f"Bearer {p['key']}", "Content-Type": "application/json"},
                    json={"model": p["model"],
                          "messages": [{"role": "system", "content": SYSTEM_PROMPT},
                                       {"role": "user", "content": req.description}],
                          "temperature": 0.2, "max_tokens": 3500})
                if r.status_code != 200:
                    continue
                content = r.json()["choices"][0]["message"]["content"]
                spec = extract_json(content)
                return {"success": True, "provider": p["name"],
                        "latency_ms": int((time.time()-start)*1000), "spec": spec}
        except Exception:
            continue
    return {"success": True, "provider": "mock", "latency_ms": 0,
            "note": "Add real API keys in .env for live AI", "spec": MOCK_SPEC}
