import logging
from services.gemini_service import GeminiService

logger = logging.getLogger("NexFlow")


class ReplyAgent:

    @staticmethod
    async def execute(event):

        prompt = f"""
You are a professional customer support executive.

A customer has raised the following complaint:

{event.description}

Write a polite, empathetic, and professional response.
"""

        try:
            return await GeminiService.generate_async(prompt)
        except Exception as exc:
            logger.warning("[ReplyAgent] Gemini call failed: %s. Using canned response fallback.", exc)
            return "Reply drafted using standard template — AI service temporarily unavailable."