import pytest
from unittest import mock
from models.event import Event
from agents.refund_agent import RefundAgent
from services.gemini_service import GeminiService

@pytest.mark.asyncio
async def test_refund_agent_execution():
    event = Event.create(
        event_type="customer_complaint",
        description="Customer received damaged laptop",
        priority="High"
    )
    with mock.patch.object(GeminiService, 'generate_async', return_value="Mocked refund response") as mock_gen:
        response = await RefundAgent.execute(event)
        mock_gen.assert_called_once()
        assert response == "Mocked refund response"

@pytest.mark.asyncio
async def test_refund_agent_fallback():
    event = Event.create(
        event_type="customer_complaint",
        description="Customer received damaged laptop",
        priority="High"
    )
    with mock.patch.object(GeminiService, 'generate_async', side_effect=Exception("API limit exceeded")) as mock_gen:
        response = await RefundAgent.execute(event)
        mock_gen.assert_called_once()
        assert response == "Refund request drafted using standard template — AI service temporarily unavailable."