import logging
from services.gemini_service import GeminiService

logger = logging.getLogger("NexFlow")


class RefundAgent:

    @staticmethod
    async def execute(event):

        prompt = f"""
You are a refund processing assistant.

Customer complaint:

{event.description}

Write a refund approval message.

Mention:
- refund approved
- expected processing time
- next steps

Be professional.
"""

        try:
            return await GeminiService.generate_async(prompt)
        except Exception as exc:
            logger.warning("[RefundAgent] Gemini call failed: %s. Using canned response fallback.", exc)
            return "Refund request drafted using standard template — AI service temporarily unavailable."