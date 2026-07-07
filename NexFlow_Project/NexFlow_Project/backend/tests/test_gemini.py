import pytest
from unittest import mock
from services.gemini_service import GeminiService, model

@pytest.mark.asyncio
async def test_gemini_service_generate():
    mock_res = mock.MagicMock()
    mock_res.text = "Hello from NexFlow AI."
    with mock.patch.object(model, 'generate_content', return_value=mock_res) as mock_gen:
        response = await GeminiService.generate_async("Say Hello from NexFlow AI.")
        mock_gen.assert_called_once_with("Say Hello from NexFlow AI.")
        assert response == "Hello from NexFlow AI."

@pytest.mark.asyncio
async def test_gemini_service_circuit_breaker():
    GeminiService.reset_circuit_breaker()
    assert not GeminiService.is_circuit_broken()

    with mock.patch.object(model, 'generate_content', side_effect=Exception("Connection failed")):
        with pytest.raises(Exception):
            await GeminiService.generate_async("Test prompt")
    
    assert GeminiService.is_circuit_broken()

    with mock.patch.object(model, 'generate_content') as mock_gen:
        with pytest.raises(RuntimeError) as exc_info:
            await GeminiService.generate_async("Another test prompt")
        assert "circuit broken" in str(exc_info.value)
        mock_gen.assert_not_called()

    GeminiService.reset_circuit_breaker()
    assert not GeminiService.is_circuit_broken()