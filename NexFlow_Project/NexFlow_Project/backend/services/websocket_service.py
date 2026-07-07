import logging
from typing import List
from fastapi import WebSocket

logger = logging.getLogger("NexFlow")


class ConnectionManager:

    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        logger.info("[WebSocket] Connected client. Total clients: %d", len(self.active_connections))

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
            logger.info("[WebSocket] Disconnected client. Total clients: %d", len(self.active_connections))

    async def broadcast(self, message: dict):
        logger.info("[WebSocket] Broadcasting message to %d clients", len(self.active_connections))
        for connection in list(self.active_connections):
            try:
                await connection.send_json(message)
            except Exception as e:
                logger.warning("[WebSocket] Failed to send to connection: %s. Disconnecting.", e)
                self.disconnect(connection)


manager = ConnectionManager()
