from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.health import router as health_router
from app.routes.portfolio import router as portfolio_router

app = FastAPI(
    title="Rohatgi Labs API",
    description="API powering the Rohatgi Labs engineering portfolio.",
    version="0.1.0",
)

# Local development origins. Restrict this list to your deployed domain in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api")
app.include_router(portfolio_router, prefix="/api")


@app.get("/")
async def root():
    return {"name": "Rohatgi Labs API", "docs": "/docs"}
