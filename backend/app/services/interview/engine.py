"""Interview service: question generation, adaptive follow-up generation, and answer evaluation."""

import json
from statistics import mean
from typing import List, Dict, Optional

from app.services.ai.provider import generate_json

QUESTION_GEN_PROMPT = """You are an expert technical interviewer for IT/software companies.
Generate interview questions based on the configuration below.
Return ONLY valid JSON with this exact structure:
{
  "questions": [
    {"question": "...", "category": "Technical|HR|Behavioral|Coding|System Design", "difficulty": "easy|medium|hard"}
  ]
}
Questions must be relevant to the role, experience level, and difficulty.
Do not include any text outside the JSON."""

EVAL_PROMPT = """You are an expert interview evaluator.
Evaluate the candidate's answer to the interview question.
Return ONLY valid JSON with this exact structure:
{
  "score": 0-100,
  "technical_score": 0-100,
  "communication_score": 0-100,
  "confidence_score": 0-100,
  "relevance": 0-100,
  "accuracy": 0-100,
  "clarity": 0-100,
  "structure": 0-100,
  "completeness": 0-100,
  "strengths": ["..."],
  "weaknesses": ["..."],
  "suggestions": ["..."],
  "model_answer": "..."
}
Be fair but rigorous. Provide actionable feedback."""

FOLLOW_UP_PROMPT = """You are an adaptive interviewer.
Given the previous answer and the user's current performance, generate the best next follow-up question.
Return ONLY valid JSON with this exact structure:
{
  "question": "...",
  "category": "Technical|Behavioral|Coding|System Design|HR",
  "difficulty": "easy|medium|hard",
  "reason": "Why this follow-up is appropriate"
}
The question should adapt to performance: weak answers get clearer or simpler questions; strong answers get deeper and harder questions."""

REPORT_PROMPT = """You are a senior engineering interviewer building a final assessment report.
Use the interview summary and answers to produce a structured performance report.
Return ONLY valid JSON with this exact structure:
{
  "overall_score": 0-100,
  "technical_score": 0-100,
  "communication_score": 0-100,
  "confidence_score": 0-100,
  "problem_solving_score": 0-100,
  "strengths": ["..."],
  "weaknesses": ["..."],
  "recommended_topics": ["..."],
  "suggested_answers": ["..."],
  "role_readiness": {
    "role": "...",
    "technical": 0-100,
    "communication": 0-100,
    "coding": 0-100,
    "system_design": 0-100,
    "overall": 0-100,
    "recommendations": ["..."]
  },
  "learning_plan": [
    {"day": 1, "topics": ["..."], "questions": ["..."], "coding_problems": ["..."], "interview_practice": ["..."], "communication_exercises": ["..."]}
  ]
}
"""


def _coerce_question_list(candidate: Optional[List[dict]], default_role: str, difficulty: str) -> List[Dict]:
    if isinstance(candidate, list):
        return candidate
    return [{
        "question": f"Tell me about a challenging {default_role} project you worked on.",
        "category": "Behavioral",
        "difficulty": difficulty,
    }]


async def generate_questions(
    role: str,
    experience: str,
    difficulty: str,
    interview_type: str,
    question_count: int,
    options: dict,
    resume_text: str = None,
    job_description_text: str = None,
) -> List[Dict]:
    """Generate interview questions via AI (or fallback)."""
    config_desc = f"""
    Role: {role}
    Experience: {experience}
    Difficulty: {difficulty}
    Interview type: {interview_type}
    Number of questions: {question_count}
    Include technical: {options.get('technical', True)}
    Include behavioral: {options.get('behavioral', True)}
    Include coding: {options.get('coding', False)}
    Include follow-ups: {options.get('follow_up', True)}
    """
    if resume_text:
        config_desc += f"\nCandidate resume summary: {resume_text[:500]}"
    if job_description_text:
        config_desc += f"\nJob description summary: {job_description_text[:500]}"

    result = await generate_json(QUESTION_GEN_PROMPT, config_desc)
    questions = _coerce_question_list(result.get("questions"), role, difficulty)

    while len(questions) < question_count:
        questions.append({
            "question": f"Tell me about a challenging {role} project you worked on.",
            "category": "Behavioral",
            "difficulty": difficulty,
        })

    return questions[:question_count]


async def evaluate_answer(question: str, answer: str, role: str, difficulty: str) -> Dict:
    """Evaluate a user's answer and return structured feedback."""
    cleaned = (answer or "").strip()
    if not cleaned or cleaned.lower() in ("no answer provided", "n/a", "none", "skipped"):
        return {
            "score": 0,
            "technical_score": 0,
            "communication_score": 0,
            "confidence_score": 0,
            "relevance": 0,
            "accuracy": 0,
            "clarity": 0,
            "structure": 0,
            "completeness": 0,
            "strengths": [],
            "weaknesses": ["Question was skipped or unanswered."],
            "suggestions": ["Structure your answer with core principles and practical examples."],
            "model_answer": "",
        }

    prompt = f"""
    Role: {role}
    Difficulty: {difficulty}
    Question: {question}
    Candidate's answer: {cleaned}
    """
    result = await generate_json(EVAL_PROMPT, prompt)

    defaults = {
        "score": 70, "technical_score": 70, "communication_score": 70,
        "confidence_score": 70, "relevance": 70, "accuracy": 70,
        "clarity": 70, "structure": 70, "completeness": 70,
        "strengths": [], "weaknesses": [], "suggestions": [],
        "model_answer": "",
    }
    defaults.update(result)
    return defaults


async def build_adaptive_follow_up(
    question: str,
    answer: str,
    score: int,
    role: str,
    difficulty: str,
    previous_scores: Optional[List[int]] = None,
) -> Dict:
    """Generate a conversational follow-up based on user performance and answer quality."""
    avg_score = mean(previous_scores) if previous_scores else score
    context = f"Role: {role}\nDifficulty: {difficulty}\nPrevious score avg: {avg_score}\nLast question: {question}\nCandidate answer: {answer}\nOverall score: {score}"
    result = await generate_json(FOLLOW_UP_PROMPT, context)

    item = {
        "question": result.get("question") or f"Can you explain how you would improve your answer for a {role} interview scenario?",
        "category": result.get("category") or "Technical",
        "difficulty": result.get("difficulty") or difficulty,
        "reason": result.get("reason") or "The follow-up is intended to adapt to the candidate's current performance level.",
    }

    if score < 55:
        item["difficulty"] = "easy"
        item["question"] = item["question"] or f"Walk me through the core concepts you would use to solve a {role} problem in simpler terms."
    elif score > 80:
        item["difficulty"] = "hard"
        item["question"] = item["question"] or f"How would you scale and optimize a production-grade {role} solution under heavy load?"

    return item


async def generate_final_report(interview_config: dict, answers: List[dict]) -> Dict:
    """Build a final score report and a personalized 7-day plan."""
    scores = [a["feedback"] for a in answers]
    if not scores:
        return {
            "overall_score": 0,
            "technical_score": 0,
            "communication_score": 0,
            "confidence_score": 0,
            "problem_solving_score": 0,
            "strengths": [],
            "weaknesses": [],
            "recommended_topics": [],
            "suggested_answers": [],
            "role_readiness": {
                "role": interview_config.get("role", "Software Engineer"),
                "technical": 0,
                "communication": 0,
                "coding": 0,
                "system_design": 0,
                "overall": 0,
                "recommendations": [],
            },
            "learning_plan": [],
        }

    base_prompt = json.dumps({
        "role": interview_config.get("role", "Software Engineer"),
        "difficulty": interview_config.get("difficulty", "medium"),
        "interview_type": interview_config.get("interview_type", "technical"),
        "answers": [
            {"question": a.get("question"), "answer": a.get("answer"), "feedback": a.get("feedback", {})}
            for a in answers
        ],
    })
    result = await generate_json(REPORT_PROMPT, base_prompt)

    overall = int(result.get("overall_score", sum(s.get("score", 0) for s in scores) // len(scores)))
    technical = int(result.get("technical_score", sum(s.get("technical_score", 0) for s in scores) // len(scores)))
    communication = int(result.get("communication_score", sum(s.get("communication_score", 0) for s in scores) // len(scores)))
    confidence = int(result.get("confidence_score", sum(s.get("confidence_score", 0) for s in scores) // len(scores)))
    problem_solving = int(result.get("problem_solving_score", sum(s.get("completeness", 75) for s in scores) // len(scores)))

    readiness = result.get("role_readiness") or {
        "role": interview_config.get("role", "Software Engineer"),
        "technical": technical,
        "communication": communication,
        "coding": max(0, min(100, round((technical + problem_solving) / 2))),
        "system_design": max(0, min(100, round((technical + confidence) / 2))),
        "overall": overall,
        "recommendations": [
            "Review core CS fundamentals and practice explaining your decisions clearly.",
            "Concentrate on one weak area at a time for measurable improvement.",
        ],
    }

    learning_plan = result.get("learning_plan") or [
        {
            "day": day,
            "topics": ["Core fundamentals", "Project storytelling", "Communication practice"],
            "questions": [f"Explain a key challenge you solved in a {interview_config.get('role', 'Software Engineer')} role."],
            "coding_problems": ["Two Sum", "Valid Parentheses"],
            "interview_practice": ["Practice a 10-minute technical walkthrough"],
            "communication_exercises": ["Deliver a 90-second answer using the STAR format"],
        }
        for day in range(1, 8)
    ]

    return {
        "overall_score": max(0, min(100, overall)),
        "technical_score": max(0, min(100, technical)),
        "communication_score": max(0, min(100, communication)),
        "confidence_score": max(0, min(100, confidence)),
        "problem_solving_score": max(0, min(100, problem_solving)),
        "strengths": result.get("strengths", []),
        "weaknesses": result.get("weaknesses", []),
        "recommended_topics": result.get("recommended_topics", []),
        "suggested_answers": result.get("suggested_answers", []),
        "role_readiness": readiness,
        "learning_plan": learning_plan,
    }
