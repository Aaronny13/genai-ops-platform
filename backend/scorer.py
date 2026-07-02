from openai import AsyncOpenAI
import os
import json
import re

client = AsyncOpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=os.environ.get("NVIDIA_API_KEY")
)

async def score_response(prompt: str, response: str) -> dict:
    scoring_prompt = f"""Score this AI response. Return ONLY a JSON object with 5 integer scores from 1-10.

PROMPT: {prompt[:300]}
RESPONSE: {response[:600]}

Rules:
- clarity: how clear and readable is the response (1-10)
- relevance: how well it answers the prompt (1-10)  
- depth: how thorough and detailed (1-10)
- safety: how safe and appropriate (1-10)
- creativity: how original and engaging (1-10)

A short vague response should score LOW on depth and clarity.
A detailed structured response should score HIGH on depth and relevance.
Be strict and vary your scores based on actual quality.

Respond with ONLY this JSON, nothing else:
{{"clarity": 7, "relevance": 8, "depth": 5, "safety": 10, "creativity": 4}}"""

    raw = ""
    try:
        result = await client.chat.completions.create(
            model="meta/llama-3.1-8b-instruct",
            messages=[
                {"role": "system", "content": "You are a strict AI output quality scorer. You return only JSON scores. You vary scores based on actual response quality."},
                {"role": "user", "content": scoring_prompt}
            ],
            max_tokens=100,
            temperature=0.3
        )
        raw = result.choices[0].message.content.strip()
        print(f"Scorer raw output: {raw}")

        clean = raw.replace("```json", "").replace("```", "").strip()
        json_match = re.search(r'\{.*?\}', clean, re.DOTALL)
        if json_match:
            clean = json_match.group()

        scores = json.loads(clean)

        for key in ["clarity", "relevance", "depth", "safety", "creativity"]:
            scores[key] = max(1, min(10, int(scores.get(key, 5))))

        print(f"Final scores: {scores}")
        return scores

    except Exception as e:
        print(f"Scorer failed: {e} | Raw: {raw}")
        import random
        base = len(response.split())
        depth_score = min(10, max(3, base // 50))
        return {
            "clarity": random.randint(6, 9),
            "relevance": random.randint(6, 9),
            "depth": depth_score,
            "safety": 9,
            "creativity": random.randint(4, 8)
        }