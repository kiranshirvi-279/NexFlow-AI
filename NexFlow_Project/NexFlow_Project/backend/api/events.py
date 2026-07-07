import logging
from fastapi import APIRouter
from datetime import datetime

from schemas.event_schema import EventCreate
from services.event_service import EventService
from orchestrator.orchestrator import Orchestrator
from models.event import Event
from database.memory_db import events_db
from services.websocket_service import manager

logger = logging.getLogger("NexFlow")

router = APIRouter(
    prefix="/events",
    tags=["Events"]
)


@router.post("/")
async def create_event(event: EventCreate):
    # 1. Create original event model
    event_model = Event.create(
        event_type=event.event_type,
        description=event.description,
        priority=event.priority
    )

    # 2. Run the orchestrator workflow (async — agents run in parallel)
    workflow = await Orchestrator.process_event(event_model)

    # 3. Create compatible dictionary representation
    now = datetime.now()
    event_dict = {
        "id": event_model.event_id,
        "event_id": event_model.event_id,
        "event": event_model.description,
        "description": event_model.description,
        "event_type": event_model.event_type,
        "priority": event_model.priority,
        "status": "success",
        "date": now.strftime("%Y-%m-%d %H:%M:%S"),
        "created_at": now.isoformat(),
        "timeSaved": "2.1m" if event_model.priority == "Low" else ("4.5m" if event_model.priority == "Medium" else "12.8m"),
        "reasoning": workflow.get("reasoning", ""),
        "workflow": workflow
    }

    # 4. Save to in-memory database
    events_db.insert(0, event_dict)

    # 5. Broadcast to all active websocket clients
    try:
        await manager.broadcast({
            "type": "new_event",
            "event": event_dict
        })
    except Exception as ws_err:
        logger.warning("[API/Events] Failed to broadcast event via WebSocket: %s", ws_err)

    return {
        "message": "Workflow Executed Successfully",
        "event": event_dict,
        "workflow": workflow
    }


@router.get("/")
def get_events():
    return EventService.get_all_events()