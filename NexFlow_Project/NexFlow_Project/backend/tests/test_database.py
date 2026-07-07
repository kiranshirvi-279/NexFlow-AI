import pytest
from database.memory_db import events_db, approvals_db, agents_db

def test_database_structures_non_empty():
    # Assert database structures are non-empty lists
    assert isinstance(agents_db, list)
    assert len(agents_db) > 0
    assert isinstance(approvals_db, list)
    assert len(approvals_db) > 0
    assert isinstance(events_db, list)
    assert len(events_db) > 0

def test_agents_db_schema():
    expected_keys = {"id", "name", "status", "currentTask", "lastRun", "successRate", "completedToday", "responseTime"}
    for agent in agents_db:
        assert isinstance(agent, dict)
        assert expected_keys.issubset(agent.keys())

def test_approvals_db_schema():
    expected_keys = {"id", "customer", "request", "amount", "reason", "recommendation", "confidence", "details"}
    for approval in approvals_db:
        assert isinstance(approval, dict)
        assert expected_keys.issubset(approval.keys())

def test_events_db_schema():
    expected_keys = {"id", "event_id", "description", "event_type", "priority", "status", "date", "created_at"}
    for event in events_db:
        assert isinstance(event, dict)
        assert expected_keys.issubset(event.keys())

def test_event_insertion_persistence():
    initial_count = len(events_db)
    
    new_event = {
        "id": "evt-test-123",
        "event_id": "evt-test-123",
        "event": "Test Event Description",
        "description": "Test Event Description",
        "event_type": "customer_complaint",
        "priority": "Low",
        "status": "success",
        "date": "2026-07-07 12:00:00",
        "created_at": "2026-07-07T12:00:00.000Z",
        "timeSaved": "2.1m",
        "reasoning": "Test reasoning",
        "workflow": None
    }
    
    # Insert new event
    events_db.insert(0, new_event)
    
    # Assert persistence
    assert len(events_db) == initial_count + 1
    assert events_db[0]["id"] == "evt-test-123"
    
    # Clean up test event to avoid polluting memory database
    events_db.remove(new_event)
