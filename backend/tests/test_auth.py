import sys
import os

# Ensure backend package is importable when pytest is run from repo root
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import httpx
from app.main import SESSIONS

# These tests assume the backend server is running at 127.0.0.1:8000
BASE = "http://127.0.0.1:8000"



def test_ping():
    with httpx.Client(base_url=BASE, timeout=5.0) as c:
        r = c.get("/api/ping")
        assert r.status_code == 200
        assert r.json().get("status") == "ok"


def test_login_success_and_whoami():
    # Ensure no session
    SESSIONS.clear()
    with httpx.Client(base_url=BASE, timeout=5.0) as c:
        r = c.post("/login", json={"username": "user", "password": "password"})
        assert r.status_code == 200
        assert r.json().get("username") == "user"

        # cookie should be set
        assert "session" in r.cookies

        # whoami using same client (cookies preserved)
        r2 = c.get("/api/whoami")
        assert r2.status_code == 200
        assert r2.json().get("username") == "user"


def test_login_failure():
    with httpx.Client(base_url=BASE, timeout=5.0) as c:
        r = c.post("/login", json={"username": "user", "password": "wrong"})
        assert r.status_code == 401
