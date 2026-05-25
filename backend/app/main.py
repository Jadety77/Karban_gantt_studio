from fastapi import FastAPI
from fastapi.responses import HTMLResponse, JSONResponse
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="PMM Backend")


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
