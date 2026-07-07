import asyncio
import time
import logging

from agents.reply_agent import ReplyAgent
from agents.refund_agent import RefundAgent
from agents.inventory_agent import InventoryAgent
from agents.hr_agent import HRAgent

logger = logging.getLogger("NexFlow")

# Agent class registry — avoids if/elif chain
AGENT_REGISTRY = {
    "ReplyAgent": ReplyAgent,
    "RefundAgent": RefundAgent,
    "InventoryAgent": InventoryAgent,
    "HRAgent": HRAgent,
}


class WorkflowEngine:

    @staticmethod
    async def execute(event, tasks):
        """
        Run all agent tasks concurrently using asyncio.gather().
        Logs start/end timestamps per agent to prove parallelism.
        """

        async def _run_agent(task):
            agent_name = task["agent"]
            agent_class = AGENT_REGISTRY.get(agent_name)

            start = time.perf_counter()
            logger.info("[WorkflowEngine] ▶ %s START at %.4f", agent_name, start)

            if agent_class is None:
                output = f"Unknown Agent: {agent_name}"
            else:
                try:
                    output = await agent_class.execute(event)
                except Exception as exc:
                    logger.warning("[WorkflowEngine] Agent %s failed: %s", agent_name, exc)
                    output = f"Error: Agent execution failed ({exc})"

            end = time.perf_counter()
            elapsed_ms = (end - start) * 1000
            logger.info(
                "[WorkflowEngine] ✔ %s END   at %.4f  (%.0fms)",
                agent_name, end, elapsed_ms,
            )

            return {
                "agent": agent_name,
                "task": task["task"],
                "output": output,
                "elapsed_ms": round(elapsed_ms),
            }

        # Run ALL agents concurrently
        results = await asyncio.gather(*[_run_agent(t) for t in tasks])

        logger.info(
            "[WorkflowEngine] All %d agents completed concurrently.", len(results)
        )

        return list(results)