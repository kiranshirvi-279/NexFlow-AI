from dataclasses import dataclass
from datetime import datetime
from typing import Optional, Dict, Any
from uuid import uuid4


@dataclass
class Event:
    event_id: str
    event_type: str
    description: str
    priority: str
    status: str
    created_at: str
    workflow: Optional[Dict[str, Any]] = None

    @classmethod
    def create(cls, event_type: str, description: str, priority: str):
        return cls(
            event_id=str(uuid4()),
            event_type=event_type,
            description=description,
            priority=priority,
            status="Pending",
            created_at=datetime.now().isoformat()
        )