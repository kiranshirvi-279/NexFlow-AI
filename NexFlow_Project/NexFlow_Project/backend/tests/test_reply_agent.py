import pytest
from unittest import mock
from models.event import Event
from agents.reply_agent import ReplyAgent
from services.gemini_service import GeminiService

@pytest.mark.asyncio
async def test_reply_agent_execution():
    event = Event.create(
        event_type="customer_complaint",
        description="The customer received a damaged laptop.",
        priority="High"
    )
    with mock.patch.object(GeminiService, 'generate_async', return_value="Mocked customer reply") as mock_gen:
        response = await ReplyAgent.execute(event)
        mock_gen.assert_called_once()
        assert response == "Mocked customer reply"

@pytest.mark.asyncio
async def test_reply_agent_fallback():
    event = Event.create(
        event_type="customer_complaint",
        description="The customer received a damaged laptop.",
        priority="High"
    )
    with mock.patch.object(GeminiService, 'generate_async', side_effect=Exception("API limit exceeded")) as mock_gen:
        response = await ReplyAgent.execute(event)
        mock_gen.assert_called_once()
        assert response == "Reply drafted using standard template — AI service temporarily unavailable."