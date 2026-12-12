from fastapi import FastAPI
from pydantic import BaseModel, Field
from uuid import uuid4
from datetime import datetime, timezone

app = FastAPI(title="HUMNEX API", version="0.1.0")

class TaskCreate(BaseModel):
    requester_id: str
    category: str = Field(min_length=2, max_length=60)
    description: str = Field(min_length=5, max_length=1000)
    society_id: str
    proposed_amount_inr: int = Field(ge=0, le=100000)

@app.get("/health")
def health():
    return {"status": "ok", "service": "humnex-api"}

@app.post("/api/tasks", status_code=201)
def create_task(payload: TaskCreate):
    # Starter-only in-memory response. Replace with authenticated,
    # persistent database operations before real users or deployment.
    return {
        "task_id": str(uuid4()),
        **payload.model_dump(),
        "status": "open",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "demo_only": True
    }
