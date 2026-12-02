import pytest
import os
import sys
from fastapi.testclient import TestClient

# Add backend directory to sys.path
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.main import app


@pytest.fixture(scope="session")
def client():
    with TestClient(app) as c:
        yield c


def test_health_and_root(client):
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "healthy"}

    res = client.get("/")
    assert res.status_code == 200
    assert "Smart Interview Preparation System API" in res.json().get("message", "")


def test_auth_and_user_flow(client):
    import uuid
    email = f"test_{uuid.uuid4().hex[:8]}@example.com"
    password = "SecurePassword123!"

    # 1. Register
    reg_res = client.post("/api/auth/register", json={
        "name": "Alex Candidate",
        "email": email,
        "password": password,
    })
    assert reg_res.status_code == 200, reg_res.text
    data = reg_res.json()
    assert "access_token" in data
    assert data["user"]["email"] == email
    token = data["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Duplicate registration should fail
    dup_res = client.post("/api/auth/register", json={
        "name": "Alex Candidate",
        "email": email,
        "password": password,
    })
    assert dup_res.status_code == 400

    # 3. Login
    login_res = client.post("/api/auth/login", json={
        "email": email,
        "password": password,
    })
    assert login_res.status_code == 200
    assert "access_token" in login_res.json()

    # 4. Get Current User (/api/auth/me)
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200
    assert me_res.json()["email"] == email

    # 5. Update Profile
    update_res = client.put("/api/users/profile", headers=headers, json={
        "name": "Alex Senior Engineer",
        "role": "Full Stack Developer",
        "experience": "experienced",
    })
    assert update_res.status_code == 200
    assert update_res.json()["name"] == "Alex Senior Engineer"


def test_interview_lifecycle(client):
    import uuid
    email = f"interview_user_{uuid.uuid4().hex[:8]}@example.com"
    reg_res = client.post("/api/auth/register", json={
        "name": "Morgan Tester",
        "email": email,
        "password": "Password123!",
    })
    token = reg_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Create interview
    create_payload = {
        "interview_type": "technical",
        "role": "Software Engineer",
        "experience": "intermediate",
        "difficulty": "medium",
        "question_count": 3,
        "duration_minutes": 20,
        "options": {
            "use_resume": False,
            "use_job_description": False,
            "technical": True,
            "behavioral": True,
            "coding": False,
            "follow_up": True,
        },
    }
    create_res = client.post("/api/interviews/create", headers=headers, json=create_payload)
    assert create_res.status_code == 200, create_res.text
    interview_data = create_res.json()
    interview_id = interview_data["id"]
    questions = interview_data["questions"]
    assert len(questions) == 3

    # Submit an answer to the first question
    first_q = questions[0]
    answer_res = client.post(f"/api/interviews/{interview_id}/answer", headers=headers, json={
        "question_id": first_q["id"],
        "answer": "In React, the Virtual DOM is a lightweight in-memory representation of the real DOM. When state changes, a new VDOM tree is created and diffed with the previous one, minimizing expensive real DOM manipulations.",
    })
    assert answer_res.status_code == 200, answer_res.text
    feedback = answer_res.json()
    assert "score" in feedback
    assert "strengths" in feedback

    # Complete interview
    comp_res = client.post(f"/api/interviews/{interview_id}/complete", headers=headers)
    assert comp_res.status_code == 200, comp_res.text
    result = comp_res.json()
    assert "overall_score" in result
    assert "categories" in result
    assert "learning_plan" in result

    # Fetch result
    get_res = client.get(f"/api/interviews/{interview_id}/result", headers=headers)
    assert get_res.status_code == 200
    assert get_res.json()["overall_score"] == result["overall_score"]

    # List interviews
    list_res = client.get("/api/interviews/", headers=headers)
    assert list_res.status_code == 200
    assert len(list_res.json()) >= 1


def test_coding_and_system_design(client):
    import uuid
    email = f"coder_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "Dev", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # Coding problems
    p_res = client.get("/api/coding/problems", headers=headers)
    assert p_res.status_code == 200
    problems = p_res.json()
    assert len(problems) > 0

    # Submit code
    sub_res = client.post("/api/coding/submit", headers=headers, json={
        "problem_id": "1",
        "language": "python",
        "code": "def twoSum(nums, target):\n    lookup = {}\n    for i, n in enumerate(nums):\n        if target - n in lookup: return [lookup[target-n], i]\n        lookup[n] = i\n    return []",
    })
    assert sub_res.status_code == 200
    assert "passed" in sub_res.json()

    # Get coding hint
    hint_res = client.post("/api/coding/hint", headers=headers, json={
        "problem_id": "1",
        "hint_level": "small",
        "current_code": "def twoSum(nums, target): pass",
    })
    assert hint_res.status_code == 200
    assert "hint" in hint_res.json()

    # System Design problems & submit
    sd_prob = client.get("/api/system-design/problems", headers=headers)
    assert sd_prob.status_code == 200
    assert len(sd_prob.json()) > 0

    sd_sub = client.post("/api/system-design/submit", headers=headers, json={
        "problem_id": "1",
        "notes": "Use SHA-256 and base62 encoding for short URLs. Key-value store like Redis for caching top URLs. Relational DB for persistence with primary index on hash key.",
        "components": ["API Gateway", "Application Servers", "Redis Cache", "PostgreSQL", "Load Balancer"],
    })
    assert sd_sub.status_code == 200
    assert "scalability" in sd_sub.json()


def test_chatbot_context_and_history(client):
    import uuid
    email = f"bot_user_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "Sam", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # Send message
    chat_res = client.post("/api/chatbot/message", headers=headers, json={
        "message": "What should I practice today for a software engineer role?",
        "context": {"current_page": "dashboard", "target_role": "Software Engineer"},
    })
    assert chat_res.status_code == 200
    assert "reply" in chat_res.json()
    assert "session_id" in chat_res.json()

    # Get history
    hist_res = client.get("/api/chatbot/history", headers=headers)
    assert hist_res.status_code == 200
    assert len(hist_res.json()) >= 2

    # Clear history
    del_res = client.delete("/api/chatbot/history", headers=headers)
    assert del_res.status_code == 200
    assert del_res.json()["deleted_count"] >= 2


def test_job_description_flow(client):
    import uuid
    email = f"jd_user_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "Jordan", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    jd_text = """
    We are seeking a Full Stack Developer with strong experience in Python, FastAPI, React, and MongoDB.
    Responsibilities:
    - Build scalable REST APIs using FastAPI and Pydantic.
    - Develop responsive UI with React and Tailwind CSS.
    - Write unit tests and participate in code reviews.
    Qualifications:
    - 3+ years of experience with Python and JavaScript.
    - Experience with Docker and microservices architecture.
    """
    # Analyze JD
    analyze_res = client.post("/api/job-description/analyze", headers=headers, json={"text": jd_text})
    assert analyze_res.status_code == 200
    jd_id = analyze_res.json()["jd_id"]
    assert "required_skills" in analyze_res.json()

    # Generate interview from JD
    gen_res = client.post("/api/job-description/generate-interview", headers=headers, json={
        "jd_id": jd_id,
        "question_count": 3,
        "difficulty": "medium",
    })
    assert gen_res.status_code == 200
    assert len(gen_res.json()["questions"]) == 3


def test_problem1_new_user_dashboard_stats(client):
    """Problem 1: Verify fresh user has 0 interviews, 0 questions practiced, and empty stats."""
    import uuid
    email = f"fresh_user_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "New Candidate", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # Stats should be zeroed
    stats_res = client.get("/api/dashboard/stats", headers=headers)
    assert stats_res.status_code == 200
    data = stats_res.json()
    assert data["interviews_completed"] == 0
    assert data["questions_practiced"] == 0
    assert data["average_score"] == 0
    assert data["technical_score"] == 0
    assert data["communication_score"] == 0
    assert data["current_streak"] == 0

    # Activity should be empty list
    act_res = client.get("/api/dashboard/activity", headers=headers)
    assert act_res.status_code == 200
    assert act_res.json() == []

    # Weekly should have 7 days with score 0
    week_res = client.get("/api/dashboard/weekly", headers=headers)
    assert week_res.status_code == 200
    assert len(week_res.json()) == 7
    assert all(d["score"] == 0 for d in week_res.json())


def test_problem2_evaluation_workflow_and_empty_answers(client):
    """Problem 2: Verify empty answers rejected (422), duplicate submission rejected (400),
    skips recorded without fake scores, and unanswered questions tagged in report."""
    import uuid
    email = f"eval_user_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "Eval Tester", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # Create interview with 3 questions
    create_res = client.post("/api/interviews/create", headers=headers, json={
        "interview_type": "technical",
        "role": "Backend Developer",
        "experience": "intermediate",
        "difficulty": "medium",
        "question_count": 3,
        "duration_minutes": 20,
    })
    assert create_res.status_code == 200
    iv = create_res.json()
    iv_id = iv["id"]
    q0 = iv["questions"][0]["id"]
    q1 = iv["questions"][1]["id"]
    q2 = iv["questions"][2]["id"]

    # 1. Empty answer must be rejected with 422
    empty_res = client.post(f"/api/interviews/{iv_id}/answer", headers=headers, json={
        "question_id": q0,
        "answer": "",
    })
    assert empty_res.status_code == 422

    # 2. Whitespace-only answer must be rejected with 422
    space_res = client.post(f"/api/interviews/{iv_id}/answer", headers=headers, json={
        "question_id": q0,
        "answer": "   \n\t  ",
    })
    assert space_res.status_code == 422

    # 3. Valid answer should succeed
    valid_res = client.post(f"/api/interviews/{iv_id}/answer", headers=headers, json={
        "question_id": q0,
        "answer": "A relational database uses structured schemas with foreign keys and ACID transactions, whereas NoSQL offers flexible schemas.",
    })
    assert valid_res.status_code == 200
    assert valid_res.json()["score"] > 0

    # 4. Duplicate answer to q0 must be rejected with 400
    dup_res = client.post(f"/api/interviews/{iv_id}/answer", headers=headers, json={
        "question_id": q0,
        "answer": "Submitting again should fail.",
    })
    assert dup_res.status_code == 400

    # 5. Skip question 1 via explicit skip endpoint
    skip_res = client.post(f"/api/interviews/{iv_id}/skip", headers=headers, json={"question_id": q1})
    assert skip_res.status_code == 200
    assert skip_res.json()["status"] == "skipped"

    # 6. Complete interview (q2 left unanswered)
    comp_res = client.post(f"/api/interviews/{iv_id}/complete", headers=headers)
    assert comp_res.status_code == 200
    result = comp_res.json()

    # Question-by-question validation
    qa = {item["id"]: item for item in result["question_analysis"]}
    assert qa[q0]["status"] == "answered"
    assert qa[q0]["score"] > 0
    assert "relational database" in qa[q0]["userAnswer"]

    assert qa[q1]["status"] == "unanswered"
    assert qa[q1]["score"] == 0
    assert qa[q1]["userAnswer"] == "(Unanswered / Skipped)"

    assert qa[q2]["status"] == "unanswered"
    assert qa[q2]["score"] == 0
    assert qa[q2]["userAnswer"] == "(Unanswered / Skipped)"

    # 7. Idempotency test: calling complete again returns existing saved result
    recomp_res = client.post(f"/api/interviews/{iv_id}/complete", headers=headers)
    assert recomp_res.status_code == 200
    assert recomp_res.json()["overall_score"] == result["overall_score"]


def test_problem3_coding_problems_expansion(client):
    """Problem 3: Verify coding library expanded to >= 30 problems covering all topics."""
    import uuid
    email = f"coder_exp_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "Dev Exp", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # Fetch problems
    res = client.get("/api/coding/problems", headers=headers)
    assert res.status_code == 200
    problems = res.json()
    assert len(problems) >= 30, f"Expected >= 30 problems, got {len(problems)}"

    # Verify coverage across required topics
    categories = {p["category"] for p in problems}
    required_topics = [
        "Arrays", "Strings", "Hash Maps", "Linked Lists", "Stacks", "Queues",
        "Binary Search", "Trees", "Graphs", "Recursion", "Dynamic Programming",
        "Sorting", "Greedy Algorithms", "SQL"
    ]
    for topic in required_topics:
        assert topic in categories, f"Topic '{topic}' missing from coding problems"

    # Submit code for problem "1" and "36" (SQL)
    sub1 = client.post("/api/coding/submit", headers=headers, json={
        "problem_id": "1",
        "language": "python",
        "code": "def two_sum(nums, target):\n    lookup = {}\n    for i, n in enumerate(nums):\n        if target - n in lookup: return [lookup[target-n], i]\n        lookup[n] = i\n    return []",
    })
    assert sub1.status_code == 200
    assert sub1.json()["passed"] > 0

    sub_sql = client.post("/api/coding/submit", headers=headers, json={
        "problem_id": "36",
        "language": "python",
        "code": "SELECT MAX(salary) as SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);",
    })
    assert sub_sql.status_code == 200


def test_problem5_interview_persistence_and_retry_preservation(client):
    """Problem 5: Ensure completed interview saved once, retrying preserves earlier attempts."""
    import uuid
    email = f"retry_user_{uuid.uuid4().hex[:8]}@example.com"
    reg = client.post("/api/auth/register", json={"name": "Retry Tester", "email": email, "password": "Password123!"})
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # First interview attempt
    iv1_res = client.post("/api/interviews/create", headers=headers, json={
        "interview_type": "technical", "role": "Frontend Developer", "difficulty": "easy", "question_count": 2, "duration_minutes": 15
    })
    iv1_id = iv1_res.json()["id"]
    client.post(f"/api/interviews/{iv1_id}/answer", headers=headers, json={
        "question_id": iv1_res.json()["questions"][0]["id"],
        "answer": "Virtual DOM reconciliation compares tree nodes to minimize actual browser repaint operations.",
    })
    comp1 = client.post(f"/api/interviews/{iv1_id}/complete", headers=headers)
    assert comp1.status_code == 200

    # Second interview attempt (Retry)
    iv2_res = client.post("/api/interviews/create", headers=headers, json={
        "interview_type": "technical", "role": "Frontend Developer", "difficulty": "medium", "question_count": 2, "duration_minutes": 20
    })
    iv2_id = iv2_res.json()["id"]
    assert iv1_id != iv2_id, "Retry interview must have unique identifier"

    # Both interviews must exist in history
    list_res = client.get("/api/interviews/", headers=headers)
    assert list_res.status_code == 200
    history = list_res.json()
    ids = [item["id"] for item in history]
    assert iv1_id in ids, "First interview attempt must be preserved"
    assert iv2_id in ids, "Second interview attempt must be present"


def test_bug3_delete_interview_workflow(client):
    """Bug 3: Verify permanent interview deletion, ownership check, 404/403 errors, and history update."""
    import uuid
    # Create User 1 (Owner)
    email1 = f"owner_{uuid.uuid4().hex[:8]}@example.com"
    reg1 = client.post("/api/auth/register", json={"name": "Alice Owner", "email": email1, "password": "Password123!"})
    headers1 = {"Authorization": f"Bearer {reg1.json()['access_token']}"}

    # Create User 2 (Attacker/Other User)
    email2 = f"other_{uuid.uuid4().hex[:8]}@example.com"
    reg2 = client.post("/api/auth/register", json={"name": "Bob Other", "email": email2, "password": "Password123!"})
    headers2 = {"Authorization": f"Bearer {reg2.json()['access_token']}"}

    # User 1 creates an interview
    iv_res = client.post("/api/interviews/create", headers=headers1, json={
        "interview_type": "technical", "role": "Backend Engineer", "difficulty": "medium", "question_count": 2, "duration_minutes": 15
    })
    assert iv_res.status_code == 200
    interview_id = iv_res.json()["id"]

    # Verify interview is in User 1's history
    hist1 = client.get("/api/interviews/", headers=headers1)
    assert any(item["id"] == interview_id for item in hist1.json())

    # User 2 attempts to delete User 1's interview -> 403 Forbidden
    del_forbidden = client.delete(f"/api/interviews/{interview_id}", headers=headers2)
    assert del_forbidden.status_code == 403
    assert "permission" in del_forbidden.json()["detail"].lower()

    # User 1 attempts to delete non-existent interview -> 404 Not Found
    del_nonexistent = client.delete(f"/api/interviews/fake_id_12345678901234567890", headers=headers1)
    assert del_nonexistent.status_code == 404

    # User 1 deletes their own interview -> 200 OK
    del_ok = client.delete(f"/api/interviews/{interview_id}", headers=headers1)
    assert del_ok.status_code == 200
    assert del_ok.json()["status"] == "success"
    assert del_ok.json()["id"] == interview_id

    # Verify interview is no longer in User 1's history
    hist_after = client.get("/api/interviews/", headers=headers1)
    assert not any(item["id"] == interview_id for item in hist_after.json())

    # Calling delete again on the deleted interview -> 404 Not Found
    del_again = client.delete(f"/api/interviews/{interview_id}", headers=headers1)
    assert del_again.status_code == 404


