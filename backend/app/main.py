from fastapi import FastAPI, Request, Response, HTTPException, status
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from uuid import uuid4

load_dotenv()

app = FastAPI(title="PMM Backend")

# Very small in-memory session store for MVP only
SESSIONS: dict[str, str] = {}

# Allow local frontend during development to send cookies
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoginRequest(BaseModel):
    username: str
    password: str


@app.get("/", response_class=HTMLResponse)
async def root():
    return (
        "<html><body><h1>PMM Backend — Hello World</h1>"
        "<p>Visit <a href='/api/ping'>/api/ping</a> for JSON API.</p>"
        "</body></html>"
    )


@app.get("/health")
async def health():
    return JSONResponse({"status": "ok"})


@app.get("/hello", response_class=HTMLResponse)
async def hello():
    return HTMLResponse("<html><body><h1>Hello, world</h1></body></html>")


@app.get("/api/ping")
async def ping():
    return {"status": "ok", "message": "pong"}


@app.post("/login")
async def login(req: LoginRequest, response: Response):
    # Hardcoded credentials for MVP
    if req.username == "user" and req.password == "password":
        token = uuid4().hex
        SESSIONS[token] = req.username
        # Set an HTTP-only cookie for session token
        response.set_cookie(
            key="session",
            value=token,
            httponly=True,
            samesite="lax",
        )
        return {"status": "ok", "username": req.username}

    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")


@app.post("/logout")
async def logout(request: Request, response: Response):
    token = request.cookies.get("session")
    if token and token in SESSIONS:
        SESSIONS.pop(token, None)
    # Clear cookie
    response.delete_cookie("session")
    return {"status": "ok"}


@app.get("/api/whoami")
async def whoami(request: Request):
    token = request.cookies.get("session")
    if token and token in SESSIONS:
        return {"username": SESSIONS[token]}
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
