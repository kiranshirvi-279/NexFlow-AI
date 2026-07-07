from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from services.websocket_service import manager

from app.config import settings
from utils.logger import logger
from api.health import router as health_router
from api.events import router as events_router
from api.dashboard import router as dashboard_router
from api.agents import router as agents_router
from api.approvals import router as approvals_router

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION
)

# CORS middleware configuration
origins = [o.strip() for o in settings.CORS_ORIGINS.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(events_router)
app.include_router(dashboard_router)
app.include_router(agents_router)
app.include_router(approvals_router)

@app.get("/")
def home():
    logger.info("Backend Started")
    return {
        "message": "Welcome to NexFlow AI 🚀"
    }


@app.websocket("/ws/events")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Maintain connection alive, await any client message
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception as e:
        logger.warning("[WebSocket] Connection error: %s", e)
        manager.disconnect(websocket)