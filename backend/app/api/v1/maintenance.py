import random
import uuid
from datetime import datetime, timezone

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class CreatePredictionRequest(BaseModel):
    asset_id: str


class MaintenancePrediction(BaseModel):
    id: str
    asset_id: str
    health_score: int
    time_to_failure_hours: int
    recommended_maintenance: str
    spare_parts_needed: list[str]
    created_at: str


class ScheduleItem(BaseModel):
    task: str
    due_in_hours: int
    priority: str


@router.post("/predictions")
async def create_prediction(req: CreatePredictionRequest) -> MaintenancePrediction:
    return MaintenancePrediction(
        id=str(uuid.uuid4()),
        asset_id=req.asset_id,
        health_score=random.randint(40, 95),
        time_to_failure_hours=random.randint(24, 720),
        recommended_maintenance="Replace bearing",
        spare_parts_needed=["Bearing 6204", "Grease"],
        created_at=datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
    )


@router.get("/predictions/{prediction_id}/schedule")
async def get_prediction_schedule(prediction_id: str) -> list[ScheduleItem]:
    return [
        ScheduleItem(task="Replace bearing", due_in_hours=48, priority="High"),
        ScheduleItem(task="Lubricate joints", due_in_hours=120, priority="Medium"),
        ScheduleItem(task="Inspect seals", due_in_hours=240, priority="Low"),
    ]
