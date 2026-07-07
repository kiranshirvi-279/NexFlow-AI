from fastapi import APIRouter
from database.memory_db import events_db, approvals_db, agents_db
from core.pattern_detector import PatternDetector

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/")
def get_dashboard():
    # Dynamic metrics calculation
    running_agents = sum(1 for a in agents_db if a["status"] == "running")
    total_agents = len(agents_db)
    
    # Pre-populate base metrics
    total_events_count = 14820 + len(events_db)
    completed_tasks_count = 1240 + len([e for e in events_db if e["status"] == "success"])

    metrics = {
        "totalEvents": f"{total_events_count:,}",
        "runningAgents": f"{running_agents} / {total_agents}",
        "pendingApproval": len(approvals_db),
        "completedTasks": f"{completed_tasks_count:,}",
        "timeSavedToday": "42.5 hrs"
    }

    # Charts configuration
    charts = {
        "eventsPerDay": [
            { "day": "Mon", "count": 240 },
            { "day": "Tue", "count": 310 },
            { "day": "Wed", "count": 290 },
            { "day": "Thu", "count": 420 },
            { "day": "Fri", "count": 380 },
            { "day": "Sat", "count": 180 },
            { "day": "Sun", "count": 220 }
        ],
        "eventTypes": [
            { "name": "Info", "value": 65, "percentage": 65, "color": "#10b981", "bg": "bg-emerald-500" },
            { "name": "Warning", "value": 20, "percentage": 20, "color": "#f59e0b", "bg": "bg-amber-500" },
            { "name": "Error", "value": 15, "percentage": 15, "color": "#ef4444", "bg": "bg-rose-500" }
        ],
        "completedVsPending": [
            { "label": "10:00", "completed": 85, "pending": 15 },
            { "label": "12:00", "completed": 140, "pending": 22 },
            { "label": "14:00", "completed": 110, "pending": 35 },
            { "label": "16:00", "completed": 165, "pending": 12 },
            { "label": "18:00", "completed": 130, "pending": 28 }
        ],
        "agentPerformance": [
            { "name": "Reply Agent", "speed": 185, "tokens": 342, "success": 98 },
            { "name": "Refund Agent", "speed": 450, "tokens": 890, "success": 97 },
            { "name": "Inventory Agent", "speed": 310, "tokens": 156, "success": 99 },
            { "name": "HR Agent", "speed": 920, "tokens": 289, "success": 95 }
        ]
    }

    # Gather recent events (top 5 from events_db)
    recent_events = []
    for e in events_db[:5]:
        time_str = "12:00:00"
        if "date" in e and " " in e["date"]:
            time_str = e["date"].split(" ")[1]
        elif "created_at" in e and "T" in e["created_at"]:
            time_str = e["created_at"].split("T")[1].split(".")[0]
            
        recent_events.append({
            "id": e["id"],
            "type": e["event"],
            "priority": e["priority"],
            "status": "Success" if e["status"] == "success" else "Failed",
            "time": time_str
        })

    # Proactive pattern detection alerts
    proactive_alerts = PatternDetector.detect_patterns()

    return {
        "metrics": metrics,
        "charts": charts,
        "recentEvents": recent_events,
        "proactiveAlerts": proactive_alerts
    }
