from orchestrator.event_router import EventRouter
from orchestrator.task_planner import TaskPlanner
from orchestrator.workflow_engine import WorkflowEngine
from services.gemini_service import GeminiService


class Orchestrator:

    @staticmethod
    async def process_event(event):
        # Reset circuit breaker at the beginning of event/request processing
        GeminiService.reset_circuit_breaker()

        # Step 1: Decide agents (AI-driven via Gemini, with fallback)
        routing = await EventRouter.get_agents(event)
        agent_names = routing["agents"]
        reasoning = routing["reasoning"]

        # Step 2: Create tasks from the selected agent list
        tasks = TaskPlanner.create_tasks(agent_names)

        # Step 3: Execute tasks (agents run in parallel)
        results = await WorkflowEngine.execute(event, tasks)

        return {
            "agents": agent_names,
            "reasoning": reasoning,
            "tasks": tasks,
            "results": results
        }