from fastapi import FastAPI
from app.api.routes import router

app = FastAPI(title="FemCare AI")

app.include_router(router)


@app.get("/api/health")
def health():
    return {"status": "ok"}
