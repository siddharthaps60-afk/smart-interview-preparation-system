"""AI service abstraction layer.

Supports OpenAI, Google Gemini, and Anthropic Claude.
The first provider with a configured API key is used.
If no provider is configured, a deterministic fallback returns
mock responses so the entire app remains functional in development.
"""

import json
import logging
from typing import Optional
from app.core.config import get_settings

settings = get_settings()
logger = logging.getLogger(__name__)


def _detect_provider() -> str:
    if settings.openai_api_key:
        return "openai"
    if settings.gemini_api_key:
        return "gemini"
    if settings.anthropic_api_key:
        return "anthropic"
    return "fallback"


PROVIDER = _detect_provider()


async def _call_openai(system_prompt: str, user_prompt: str, json_mode: bool = True) -> str:
    import openai
    client = openai.AsyncOpenAI(api_key=settings.openai_api_key)
    response = await client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        **({"response_format": {"type": "json_object"}} if json_mode else {}),
        max_tokens=2000,
        temperature=0.7,
    )
    return response.choices[0].message.content


async def _call_gemini(system_prompt: str, user_prompt: str, json_mode: bool = True) -> str:
    import google.generativeai as genai
    genai.configure(api_key=settings.gemini_api_key)
    model = genai.GenerativeModel("gemini-1.5-flash")
    full_prompt = f"{system_prompt}\n\n{user_prompt}"
    if json_mode:
        full_prompt += "\n\nReturn ONLY valid JSON, no markdown."
    response = model.generate_content(full_prompt)
    return response.text


async def _call_anthropic(system_prompt: str, user_prompt: str, json_mode: bool = True) -> str:
    import anthropic
    client = anthropic.AsyncAnthropic(api_key=settings.anthropic_api_key)
    full_prompt = f"{system_prompt}\n\n{user_prompt}"
    if json_mode:
        full_prompt += "\n\nReturn ONLY valid JSON, no markdown."
    response = await client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=2000,
        system=system_prompt,
        messages=[{"role": "user", "content": full_prompt}],
    )
    return response.content[0].text


async def generate(system_prompt: str, user_prompt: str, json_mode: bool = True) -> str:
    """Call the active AI provider and return raw text output."""
    try:
        if PROVIDER == "openai":
            return await _call_openai(system_prompt, user_prompt, json_mode)
        elif PROVIDER == "gemini":
            return await _call_gemini(system_prompt, user_prompt, json_mode)
        elif PROVIDER == "anthropic":
            return await _call_anthropic(system_prompt, user_prompt, json_mode)
        else:
            return _fallback(system_prompt, user_prompt)
    except Exception as e:
        logger.warning(f"AI provider {PROVIDER} error: {e}. Using fallback.")
        return _fallback(system_prompt, user_prompt)


async def generate_json(system_prompt: str, user_prompt: str) -> dict:
    """Call generate() and parse the result as JSON, with fallback."""
    raw = await generate(system_prompt, user_prompt, json_mode=True)
    try:
        return json.loads(raw)
    except (json.JSONDecodeError, TypeError):
        # Try to extract JSON from markdown code blocks
        if "```json" in raw:
            start = raw.index("```json") + 7
            end = raw.rindex("```")
            try:
                return json.loads(raw[start:end].strip())
            except json.JSONDecodeError:
                pass
        logger.warning("AI returned non-JSON, using fallback")
        return _fallback_json(system_prompt, user_prompt)


# ─── Fallback (no API key configured) ─────────────────────────────────────

def _fallback(system_prompt: str, user_prompt: str) -> str:
    """Deterministic mock responses for development without AI keys."""
    p = user_prompt.lower()
    if "generate" in system_prompt.lower() and "question" in system_prompt.lower():
        return json.dumps({
            "questions": [
                {"question": "Tell me about yourself and your background.", "category": "HR", "difficulty": "easy"},
                {"question": "Describe a challenging technical problem you solved.", "category": "Behavioral", "difficulty": "medium"},
                {"question": "Explain the difference between SQL and NoSQL databases.", "category": "Technical", "difficulty": "medium"},
                {"question": "How does the Virtual DOM work in React?", "category": "Technical", "difficulty": "medium"},
                {"question": "Design a caching layer for a high-traffic web application.", "category": "System Design", "difficulty": "hard"},
            ]
        })
    if "evaluate" in system_prompt.lower() and "answer" in system_prompt.lower():
        ans_idx = user_prompt.lower().find("candidate's answer:")
        answer_text = user_prompt[ans_idx + len("candidate's answer:"):].strip() if ans_idx != -1 else ""
        if not answer_text or answer_text.lower() in ("no answer provided", "skipped", "none", "n/a"):
            return json.dumps({
                "score": 0, "technical_score": 0, "communication_score": 0,
                "confidence_score": 0, "relevance": 0, "accuracy": 0,
                "clarity": 0, "structure": 0, "completeness": 0,
                "strengths": [],
                "weaknesses": ["No answer was provided."],
                "suggestions": ["Answer with technical depth and practical examples."],
                "model_answer": "Provide a complete answer explaining underlying principles and design trade-offs.",
            })
        return json.dumps({
            "score": 78, "technical_score": 80, "communication_score": 75,
            "confidence_score": 72, "relevance": 85, "accuracy": 80,
            "clarity": 76, "structure": 72, "completeness": 79,
            "strengths": ["Clear explanation", "Good technical knowledge"],
            "weaknesses": ["Could be more structured", "Lacks specific examples"],
            "suggestions": ["Use the STAR method", "Add quantifiable results"],
            "model_answer": "A strong answer would include specific examples, measurable outcomes, and follow the STAR method.",
        })
    if "chatbot" in system_prompt.lower():
        return "I'm your AI interview assistant. I can help with mock interviews, practice questions, resume analysis, and interview preparation tips. Try asking me about starting a mock interview or improving your scores!"
    if "resume" in system_prompt.lower():
        return json.dumps({
            "ats_score": 72,
            "skills": ["JavaScript", "React", "Node.js", "Python", "SQL", "Git"],
            "missing_skills": ["TypeScript", "Docker", "Kubernetes", "GraphQL"],
            "structure_score": 80, "experience_score": 75, "projects_score": 68, "education_score": 90,
            "recommendations": ["Add a professional summary", "Quantify achievements", "Include GitHub link"],
        })
    if "job description" in system_prompt.lower():
        return json.dumps({
            "required_skills": ["Java", "Spring Boot", "SQL", "Microservices"],
            "preferred_skills": ["Docker", "AWS", "Kafka"],
            "technologies": ["Java 11+", "Spring Boot", "PostgreSQL"],
            "experience_required": "3-5 years",
            "keywords": ["microservices", "REST API", "backend", "agile"],
            "interview_topics": ["Java OOP", "Spring Boot", "REST API design", "Microservices"],
        })
    if "system design" in system_prompt.lower():
        return json.dumps({
            "completeness": 75, "scalability": 68, "trade_offs": 62,
            "feedback": "Good component selection. Consider adding caching and discussing CAP trade-offs.",
            "suggestions": ["Add caching strategy", "Discuss database sharding", "Consider rate limiting"],
        })
    return json.dumps({"message": "Fallback response - configure an AI API key for real responses."})


def _fallback_json(system_prompt: str, user_prompt: str) -> dict:
    return json.loads(_fallback(system_prompt, user_prompt))
