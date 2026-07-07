import pytest
from fastapi.testclient import TestClient
from unittest import mock
from main import app
from services.gemini_service import GeminiService

client = TestClient(app)

# Helper mock for Gemini generate_async calls
async def mock_generate_async(prompt, *args, **kwargs):
    if "business-event classifier" in prompt:
        # Router classification request
        return '{"agents": ["ReplyAgent", "RefundAgent"], "reasoning": "Mocked classification reasoning"}'
    else:
        # Agent execution requests
        return "Mocked Gemini response content"

@mock.patch.object(GeminiService, 'generate_async', side_effect=mock_generate_async)
def test_create_event_success(mock_gemini):
    payload = {
        "event_type": "customer_complaint",
        "description": "I bought a laptop but it has a broken keyboard. Please refund.",
        "priority": "High"
    }
    
    response = client.post("/events/", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    
    assert data["message"] == "Workflow Executed Successfully"
    assert "event" in data
    assert "workflow" in data
    
    # Assert reasoning and results are populated correctly
    assert data["event"]["reasoning"] == "Mocked classification reasoning"
    assert data["workflow"]["reasoning"] == "Mocked classification reasoning"
    assert data["workflow"]["agents"] == ["ReplyAgent", "RefundAgent"]
    
    results = data["workflow"]["results"]
    assert len(results) == 2
    assert results[0]["agent"] == "ReplyAgent"
    assert results[0]["output"] == "Mocked Gemini response content"
    assert results[1]["agent"] == "RefundAgent"
    assert results[1]["output"] == "Mocked Gemini response content"

def test_create_event_invalid_payload():
    # Test invalid event_type (not in Literal)
    payload = {
        "event_type": "invalid_type_here",
        "description": "Something broke",
        "priority": "High"
    }
    response = client.post("/events/", json=payload)
    assert response.status_code == 422  # Pydantic validation error
    
    # Test missing fields
    payload_missing = {
        "description": "Something broke"
    }
    response = client.post("/events/", json=payload_missing)
    assert response.status_code == 422
