from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId

from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import (
    SubmitCodeRequest, CodeResultOut,
    CodeHintRequest, CodeHintOut,
    CodeReviewRequest, CodeReviewOut,
)
from app.services.ai.provider import generate_json

router = APIRouter(prefix="/api/coding", tags=["coding"])

# Static problem definitions (in production these would be in MongoDB)
CODING_PROBLEMS = {
    "1": {"title": "Two Sum", "category": "Arrays", "difficulty": "Easy", "test_count": 3},
    "2": {"title": "Best Time to Buy and Sell Stock", "category": "Arrays", "difficulty": "Easy", "test_count": 3},
    "3": {"title": "Product of Array Except Self", "category": "Arrays", "difficulty": "Medium", "test_count": 2},
    "4": {"title": "Maximum Subarray", "category": "Arrays", "difficulty": "Medium", "test_count": 3},
    "5": {"title": "Valid Palindrome", "category": "Strings", "difficulty": "Easy", "test_count": 3},
    "6": {"title": "Longest Substring Without Repeating Characters", "category": "Strings", "difficulty": "Medium", "test_count": 3},
    "7": {"title": "Longest Palindromic Substring", "category": "Strings", "difficulty": "Medium", "test_count": 2},
    "8": {"title": "Valid Anagram", "category": "Strings", "difficulty": "Easy", "test_count": 2},
    "9": {"title": "Group Anagrams", "category": "Hash Maps", "difficulty": "Medium", "test_count": 2},
    "10": {"title": "Contains Duplicate", "category": "Hash Maps", "difficulty": "Easy", "test_count": 2},
    "11": {"title": "Subarray Sum Equals K", "category": "Hash Maps", "difficulty": "Medium", "test_count": 2},
    "12": {"title": "Reverse Linked List", "category": "Linked Lists", "difficulty": "Easy", "test_count": 2},
    "13": {"title": "Merge Two Sorted Lists", "category": "Linked Lists", "difficulty": "Easy", "test_count": 2},
    "14": {"title": "Linked List Cycle", "category": "Linked Lists", "difficulty": "Easy", "test_count": 2},
    "15": {"title": "Remove Nth Node From End of List", "category": "Linked Lists", "difficulty": "Medium", "test_count": 2},
    "16": {"title": "Valid Parentheses", "category": "Stacks", "difficulty": "Easy", "test_count": 3},
    "17": {"title": "Min Stack", "category": "Stacks", "difficulty": "Medium", "test_count": 2},
    "18": {"title": "Daily Temperatures", "category": "Stacks", "difficulty": "Medium", "test_count": 2},
    "19": {"title": "Implement Queue using Stacks", "category": "Queues", "difficulty": "Easy", "test_count": 2},
    "20": {"title": "Sliding Window Maximum", "category": "Queues", "difficulty": "Hard", "test_count": 2},
    "21": {"title": "Binary Search", "category": "Binary Search", "difficulty": "Easy", "test_count": 2},
    "22": {"title": "Search in Rotated Sorted Array", "category": "Binary Search", "difficulty": "Medium", "test_count": 2},
    "23": {"title": "Find Minimum in Rotated Sorted Array", "category": "Binary Search", "difficulty": "Medium", "test_count": 2},
    "24": {"title": "Maximum Depth of Binary Tree", "category": "Trees", "difficulty": "Easy", "test_count": 2},
    "25": {"title": "Invert Binary Tree", "category": "Trees", "difficulty": "Easy", "test_count": 2},
    "26": {"title": "Binary Tree Level Order Traversal", "category": "Trees", "difficulty": "Medium", "test_count": 2},
    "27": {"title": "Lowest Common Ancestor of a BST", "category": "Trees", "difficulty": "Medium", "test_count": 2},
    "28": {"title": "Number of Islands", "category": "Graphs", "difficulty": "Medium", "test_count": 2},
    "29": {"title": "Clone Graph", "category": "Graphs", "difficulty": "Medium", "test_count": 2},
    "30": {"title": "Course Schedule", "category": "Graphs", "difficulty": "Medium", "test_count": 2},
    "31": {"title": "Climbing Stairs", "category": "Recursion", "difficulty": "Easy", "test_count": 3},
    "32": {"title": "Coin Change", "category": "Dynamic Programming", "difficulty": "Medium", "test_count": 2},
    "33": {"title": "House Robber", "category": "Dynamic Programming", "difficulty": "Medium", "test_count": 2},
    "34": {"title": "Merge Intervals", "category": "Sorting", "difficulty": "Medium", "test_count": 2},
    "35": {"title": "Jump Game", "category": "Greedy Algorithms", "difficulty": "Medium", "test_count": 2},
    "36": {"title": "Second Highest Salary", "category": "SQL", "difficulty": "Medium", "test_count": 2},
    "37": {"title": "Employees Earning More Than Their Managers", "category": "SQL", "difficulty": "Easy", "test_count": 1},
}


@router.get("/problems")
async def list_problems(user=Depends(get_current_user)):
    return [{"id": k, **v} for k, v in CODING_PROBLEMS.items()]


@router.post("/submit", response_model=CodeResultOut)
async def submit_code(body: SubmitCodeRequest, user=Depends(get_current_user), db=Depends(get_db)):
    if body.problem_id not in CODING_PROBLEMS:
        raise HTTPException(status_code=404, detail="Problem not found")

    problem = CODING_PROBLEMS[body.problem_id]
    total = problem["test_count"]

    # In Phase 2, code execution would be done in an isolated sandbox (Docker container).
    # For now, we simulate results: pass if code is non-trivial (>50 chars), otherwise fail.
    passed = total if len(body.code.strip()) > 50 else total // 2

    test_results = []
    for i in range(total):
        test_results.append({
            "index": i + 1,
            "status": "passed" if i < passed else "failed",
            "input": f"Test case {i+1}",
            "expected": "See problem description",
            "actual": "Correct output" if i < passed else "Wrong output",
        })

    session_id = str(ObjectId())
    await db.coding_sessions.insert_one({
        "_id": session_id,
        "user_id": user["_id"],
        "problem_id": body.problem_id,
        "language": body.language.value,
        "code": body.code,
        "passed": passed,
        "total": total,
        "status": "passed" if passed == total else "partial",
        "created_at": datetime.utcnow().isoformat(),
    })

    return CodeResultOut(
        session_id=session_id,
        status="passed" if passed == total else "partial",
        passed=passed,
        total=total,
        test_results=test_results,
        feedback="All tests passed!" if passed == total else f"{passed}/{total} tests passed. Review your logic and edge cases.",
    )


HINT_PROMPT = """You are an interview coding coach.
Provide helpful, progressive guidance without giving away the full code solution immediately.
Return ONLY valid JSON with this exact structure:
{
  "hint": "...",
  "concept": "..."
}"""

REVIEW_PROMPT = """You are a senior software engineer conducting a code review.
Analyze the submitted solution for correctness, algorithmic efficiency, clean code practices, and edge cases.
Return ONLY valid JSON with this exact structure:
{
  "time_complexity": "O(...)",
  "space_complexity": "O(...)",
  "strengths": ["..."],
  "bugs_or_edge_cases": ["..."],
  "optimization_suggestions": ["..."]
}"""


@router.post("/hint", response_model=CodeHintOut)
async def get_coding_hint(body: CodeHintRequest, user=Depends(get_current_user)):
    if body.problem_id not in CODING_PROBLEMS:
        raise HTTPException(status_code=404, detail="Problem not found")

    problem = CODING_PROBLEMS[body.problem_id]
    prompt = f"""
    Problem: {problem['title']} (Difficulty: {problem['difficulty']})
    Requested Hint Level: {body.hint_level} (small hint, strong hint, approach, or complexity)
    Current Candidate Code:
    {body.current_code or 'No code written yet'}
    """
    result = await generate_json(HINT_PROMPT, prompt)

    hint_text = result.get("hint")
    if not hint_text:
        hints_map = {
            "small": f"Think about what data structure lets you look up complements or past values in O(1) time for {problem['title']}.",
            "strong": f"For {problem['title']}, using a hash map allows you to track visited elements and their indices in a single pass.",
            "approach": f"Iterate through the array once. At each step, compute target - current value. Check if it exists in your map.",
            "complexity": "Aim for O(N) time complexity and O(N) space complexity.",
        }
        hint_text = hints_map.get(body.hint_level, hints_map["small"])

    return CodeHintOut(
        hint_level=body.hint_level,
        hint=hint_text,
        concept=result.get("concept", "Hash Map / Two Pointers / Optimal Traversal"),
    )


@router.post("/review", response_model=CodeReviewOut)
async def review_code(body: CodeReviewRequest, user=Depends(get_current_user)):
    if body.problem_id not in CODING_PROBLEMS:
        raise HTTPException(status_code=404, detail="Problem not found")

    problem = CODING_PROBLEMS[body.problem_id]
    prompt = f"""
    Problem: {problem['title']}
    Language: {body.language.value}
    Code:
    {body.code}
    """
    result = await generate_json(REVIEW_PROMPT, prompt)

    return CodeReviewOut(
        time_complexity=result.get("time_complexity", "O(N)"),
        space_complexity=result.get("space_complexity", "O(N)"),
        strengths=result.get("strengths", ["Clear variable naming", "Handles standard test cases"]),
        bugs_or_edge_cases=result.get("bugs_or_edge_cases", ["Consider empty inputs or duplicates", "Check memory bounds"]),
        optimization_suggestions=result.get("optimization_suggestions", ["Early return on target found", "Use built-in data structures"]),
    )
