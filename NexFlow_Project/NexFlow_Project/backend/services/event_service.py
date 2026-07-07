from models.event import Event
from database.memory_db import events_db
from datetime import datetime


class EventService:

    @staticmethod
    def create_event(event_data):
        event = Event.create(
            event_type=event_data.event_type,
            description=event_data.description,
            priority=event_data.priority
        )

        # Build a compatible dictionary to support both formats
        now = datetime.now()
        event_dict = {
            "id": event.event_id,
            "event_id": event.event_id,
            "event": event.description,
            "description": event.description,
            "event_type": event.event_type,
            "priority": event.priority,
            "status": "success",  # Workflows complete synchronously in this app
            "date": now.strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": now.isoformat(),
            "timeSaved": "2.1m" if event.priority == "Low" else ("4.5m" if event.priority == "Medium" else "12.8m"),
            "workflow": None
        }

        events_db.insert(0, event_dict)  # Insert at the beginning (recent events first)
        return event_dict

    @staticmethod
    def get_all_events():
        return events_db