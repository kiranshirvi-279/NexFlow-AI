import pytest
import asyncio
import time
from unittest import mock
from orchestrator.workflow_engine import WorkflowEngine
from agents.reply_agent import ReplyAgent
from agents.refund_agent import RefundAgent
from models.event import Event

@pytest.mark.asyncio
async def test_workflow_engine_execution_concurrency():
    # 1. Create a dummy event
    event = Event.create(
        event_type="customer_complaint",
        description="Test description",
        priority="High"
    )
    
    # 2. Set up task list for two agents
    tasks = [
        {"agent": "ReplyAgent", "task": "Generate response"},
        {"agent": "RefundAgent", "task": "Process refund"}
    ]
    
    # 3. Mock agent execute calls to simulate delay (using asyncio.sleep)
    async def mock_reply_execute(*args, **kwargs):
        await asyncio.sleep(1.0)
        return "mock reply"
        
    async def mock_refund_execute(*args, **kwargs):
        await asyncio.sleep(1.2)
        return "mock refund"

    # 4. Patch the agent execute methods
    with mock.patch.object(ReplyAgent, 'execute', side_effect=mock_reply_execute), \
         mock.patch.object(RefundAgent, 'execute', side_effect=mock_refund_execute):
         
        start_time = time.perf_counter()
        results = await WorkflowEngine.execute(event, tasks)
        end_time = time.perf_counter()
        
    total_elapsed = end_time - start_time
    
    # 5. Assertions
    # Concurrency check: 1.0s + 1.2s = 2.2s if sequential, but should be ~1.2s if concurrent.
    # We assert it is significantly less than 2.2s (e.g. less than 1.6s).
    assert total_elapsed < 2.0, f"Execution was sequential rather than parallel: took {total_elapsed:.2f}s"
    assert len(results) == 2
    
    for r in results:
        assert "agent" in r
        assert "task" in r
        assert "output" in r
        assert "elapsed_ms" in r
        assert isinstance(r["elapsed_ms"], int)
        
    # Check specific outputs to ensure they mapped correctly
    reply_res = next(r for r in results if r["agent"] == "ReplyAgent")
    refund_res = next(r for r in results if r["agent"] == "RefundAgent")
    
    assert reply_res["output"] == "mock reply"
    assert refund_res["output"] == "mock refund"
