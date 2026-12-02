import requests

s = requests.Session()
email = 'delete_verify_user@test.com'
r = s.post('http://127.0.0.1:8000/api/auth/register', json={'name':'Verify Delete','email':email,'password':'Password123!'})
if r.status_code == 400:
    r = s.post('http://127.0.0.1:8000/api/auth/login', json={'email':email,'password':'Password123!'})
assert r.status_code == 200, f"Auth failed: {r.text}"
token = r.json()['access_token']
headers = {'Authorization': f'Bearer {token}'}

# Create Interview 1
iv1_res = s.post('http://127.0.0.1:8000/api/interviews/create', headers=headers, json={
    'interview_type': 'technical', 'role': 'Frontend Lead', 'difficulty': 'hard', 'question_count': 2, 'duration_minutes': 20
})
assert iv1_res.status_code == 200, f"Create iv1 failed: {iv1_res.text}"
iv1_id = iv1_res.json()['id']

# Create Interview 2
iv2_res = s.post('http://127.0.0.1:8000/api/interviews/create', headers=headers, json={
    'interview_type': 'hr', 'role': 'Engineering Manager', 'difficulty': 'medium', 'question_count': 2, 'duration_minutes': 25
})
assert iv2_res.status_code == 200, f"Create iv2 failed: {iv2_res.text}"
iv2_id = iv2_res.json()['id']

# Answer and Complete Interview 1
s.post(f'http://127.0.0.1:8000/api/interviews/{iv1_id}/complete', headers=headers)

# Answer and Complete Interview 2
s.post(f'http://127.0.0.1:8000/api/interviews/{iv2_id}/complete', headers=headers)

# Check list before delete
lst_before = s.get('http://127.0.0.1:8000/api/interviews/', headers=headers).json()
print(f"Interviews before delete: {len(lst_before)}")
assert any(x['id'] == iv1_id for x in lst_before), "iv1 must be in list"
assert any(x['id'] == iv2_id for x in lst_before), "iv2 must be in list"

# Check stats before delete
stats_before = s.get('http://127.0.0.1:8000/api/dashboard/stats', headers=headers).json()
initial_completed = stats_before['interviews_completed']
print(f"Completed interviews before delete: {initial_completed}")

# Delete Interview 1
del_res = s.delete(f'http://127.0.0.1:8000/api/interviews/{iv1_id}', headers=headers)
print(f"Delete response: {del_res.status_code} {del_res.json()}")
assert del_res.status_code == 200

# Check list after delete: Interview 1 is gone, Interview 2 remains intact
lst_after = s.get('http://127.0.0.1:8000/api/interviews/', headers=headers).json()
print(f"Interviews after delete: {len(lst_after)}")
assert not any(x['id'] == iv1_id for x in lst_after), "Deleted interview 1 must NOT exist"
assert any(x['id'] == iv2_id for x in lst_after), "Other interview 2 MUST remain intact"

# Check stats after delete: completed count reduced by 1
stats_after = s.get('http://127.0.0.1:8000/api/dashboard/stats', headers=headers).json()
print(f"Completed interviews after delete: {stats_after['interviews_completed']}")
assert stats_after['interviews_completed'] == initial_completed - 1, "Completed count must decrement"

# Re-query list to simulate browser refresh
lst_refresh = s.get('http://127.0.0.1:8000/api/interviews/', headers=headers).json()
assert not any(x['id'] == iv1_id for x in lst_refresh), "Deleted interview must remain deleted after refresh"
assert any(x['id'] == iv2_id for x in lst_refresh), "Other interview must remain in list after refresh"

print("ALL VERIFICATION CHECKS PASSED SUCCESSFULLY!")
