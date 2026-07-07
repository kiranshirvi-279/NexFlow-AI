import json
import logging

from services.gemini_service import GeminiService

logger = logging.getLogger("NexFlow")

# All valid agent names the router is allowed to select
VALID_AGENTS = {"ReplyAgent", "RefundAgent", "InventoryAgent", "HRAgent"}


class EventRouter:
    """
    Decides which AI agents should handle a business event.

    Primary path: sends the raw event description to Gemini and asks it to
    return structured JSON identifying the right agents and its reasoning.

    Fallback path (if LLM call fails): a simple dict-based mapping keyed on
    event_type.  This is clearly a degraded mode — it never provides reasoning
    and exists only so the demo doesn't crash when the API is unreachable.
    """

    @staticmethod
    async def get_agents(event) -> dict:
        """
        Returns {"agents": [...], "reasoning": "..."}.
        Uses Gemini to classify the event; falls back to a static map on error.
        """
        try:
            result = await EventRouter._classify_with_gemini(event)
            return result
        except Exception as exc:
            logger.warning(
                "LLM routing failed (%s). Using fallback dict-based routing.",
                exc,
            )
            agents = EventRouter._fallback_routing(event.event_type)
            return {
                "agents": agents,
                "reasoning": f"[Fallback] Static routing for event_type='{event.event_type}' (LLM unavailable)",
            }

    # --------------------------------------------------------------------- #
    #  PRIMARY: Gemini-based classification                                  #
    # --------------------------------------------------------------------- #
    @staticmethod
    async def _classify_with_gemini(event) -> dict:
        prompt = f"""You are a business-event classifier for a retail / e-commerce operations platform.

Given the following unstructured event description, decide which specialist AI agents
should handle it.  Return ONLY valid JSON (no markdown, no code fences).

Valid agent names (pick one or more): ReplyAgent, RefundAgent, InventoryAgent, HRAgent

Event description:
\"\"\"
{event.description}
\"\"\"

Respond with exactly this JSON structure:
{{"agents": ["AgentName", ...], "reasoning": "one-sentence explanation of why these agents were selected"}}
"""
        raw = await GeminiService.generate_async(prompt)

        # Strip markdown code fences if Gemini wraps the response
        cleaned = raw.strip()
        if cleaned.startswith("```"):
            # Remove opening fence (```json or ```)
            cleaned = cleaned.split("\n", 1)[-1]
        if cleaned.endswith("```"):
            cleaned = cleaned.rsplit("```", 1)[0]
        cleaned = cleaned.strip()

        parsed = json.loads(cleaned)

        # Validate structure
        agents_raw = parsed.get("agents", [])
        if not isinstance(agents_raw, list):
            raise ValueError(f"Expected 'agents' to be a list, got {type(agents_raw)}")

        # Filter to only valid agent names
        agents = [a for a in agents_raw if a in VALID_AGENTS]
        reasoning = parsed.get("reasoning", "No reasoning provided by LLM.")

        if not agents:
            logger.warning("LLM returned no valid agents. Raw response: %s", raw)

        return {"agents": agents, "reasoning": reasoning}

    # --------------------------------------------------------------------- #
    #  FALLBACK: dict-based routing (used only if LLM call fails)            #
    # --------------------------------------------------------------------- #
    @staticmethod
    def _fallback_routing(event_type: str) -> list:
        """Fallback if LLM call fails — simple deterministic mapping."""
        routing = {
            "customer_complaint": ["ReplyAgent", "RefundAgent"],
            "low_stock": ["InventoryAgent"],
            "new_employee": ["HRAgent"],
        }
        return routing.get(event_type, [])