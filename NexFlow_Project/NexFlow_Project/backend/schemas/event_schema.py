from pydantic import BaseModel
from typing import Literal


class EventCreate(BaseModel):
    event_type: Literal[
        "customer_complaint",
        "low_stock",
        "new_employee"
    ]

    description: str

    priority: Literal[
        "Low",
        "Medium",
        "High"
    ]