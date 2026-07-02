from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn

from claude_client import get_ai_response
from scorer import score_response
from database import init_db, save_run, get_all_runs, get_run_by_id

app = FastAPI(title="GenAI Ops Platform API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

class PromptRequest(BaseModel):
    prompt: str
    system_prompt: Optional[str] = None

class CompareRequest(BaseModel):
    prompt_a: str
    prompt_b: str
    system_prompt: Optional[str] = None

@app.get("/")
def root():
    return {"status": "GenAI Ops Platform API is live", "author": "Aaron Sackitey Teye"}

@app.post("/api/run")
async def run_prompt(req: PromptRequest):
    try:
        response_text = await get_ai_response(req.prompt, req.system_prompt)
        scores = await score_response(req.prompt, response_text)
        word_count = len(response_text.split())
        run_id = save_run(req.prompt, req.system_prompt or "", response_text, scores, word_count)
        return {
            "run_id": run_id,
            "prompt": req.prompt,
            "response": response_text,
            "scores": scores,
            "avg_score": round(sum(scores.values()) / len(scores), 1),
            "word_count": word_count,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/compare")
async def compare_prompts(req: CompareRequest):
    try:
        resp_a = await get_ai_response(req.prompt_a, req.system_prompt)
        resp_b = await get_ai_response(req.prompt_b, req.system_prompt)
        scores_a = await score_response(req.prompt_a, resp_a)
        scores_b = await score_response(req.prompt_b, resp_b)
        avg_a = round(sum(scores_a.values()) / len(scores_a), 1)
        avg_b = round(sum(scores_b.values()) / len(scores_b), 1)
        save_run(req.prompt_a, req.system_prompt or "", resp_a, scores_a, len(resp_a.split()))
        save_run(req.prompt_b, req.system_prompt or "", resp_b, scores_b, len(resp_b.split()))
        return {
            "a": {"prompt": req.prompt_a, "response": resp_a, "scores": scores_a, "avg": avg_a},
            "b": {"prompt": req.prompt_b, "response": resp_b, "scores": scores_b, "avg": avg_b},
            "winner": "a" if avg_a > avg_b else "b",
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/runs")
def list_runs():
    return get_all_runs()

@app.get("/api/runs/{run_id}")
def get_run(run_id: int):
    run = get_run_by_id(run_id)
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    return run

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)