from fastapi import APIRouter, HTTPException
from database.memory_db import agents_db
import random

router = APIRouter(
    prefix="/agents",
    tags=["Agents"]
)

@router.get("/")
def get_agents():
    return agents_db

@router.post("/{agent_id}/toggle")
def toggle_agent_status(agent_id: str):
    for agent in agents_db:
        if agent["id"] == agent_id:
            # Cycle states: running -> idle -> failed -> running
            if agent["status"] == "running":
                agent["status"] = "idle"
                agent["currentTask"] = "None (Awaiting pipeline trigger)"
            elif agent["status"] == "idle":
                agent["status"] = "failed"
                agent["currentTask"] = "Runtime Error: Process exited with code 1"
            else:
                agent["status"] = "running"
                agent["currentTask"] = "Reinitializing workspace replicas..."
            
            return agent
            
    raise HTTPException(status_code=404, detail="Agent not found")

@router.post("/{agent_id}/restart")
def restart_agent(agent_id: str):
    for agent in agents_db:
        if agent["id"] == agent_id:
            agent["status"] = "running"
            agent["currentTask"] = "Active scan sync completed."
            agent["completedToday"] += 1
            agent["responseTime"] = f"{random.randint(120, 320)}ms"
            return agent
            
    raise HTTPException(status_code=404, detail="Agent not found")
