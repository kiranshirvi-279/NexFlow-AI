import os
import asyncio
import logging

import google.generativeai as genai

from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger("NexFlow")

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)


model = genai.GenerativeModel(
    os.getenv("MODEL_NAME")
)


class GeminiService:
    _circuit_broken = False

    @classmethod
    def reset_circuit_breaker(cls):
        cls._circuit_broken = False
        logger.info("[GeminiService] Circuit breaker reset.")

    @classmethod
    def trip_circuit_breaker(cls):
        cls._circuit_broken = True
        logger.warning("[GeminiService] Circuit breaker TRIPPED.")

    @classmethod
    def is_circuit_broken(cls) -> bool:
        return cls._circuit_broken

    @staticmethod
    def generate(prompt):
        """Synchronous Gemini call (kept for backward compat / simple scripts)."""
        if GeminiService.is_circuit_broken():
            raise RuntimeError("Gemini service is unavailable (circuit broken).")
        response = model.generate_content(prompt)
        return response.text

    @staticmethod
    async def generate_async(prompt):
        """Async wrapper — runs the blocking Gemini SDK call in a thread pool with a 5s timeout."""
        if GeminiService.is_circuit_broken():
            logger.warning("[GeminiService] Short-circuiting call (circuit is broken).")
            raise RuntimeError("Gemini service is unavailable (circuit broken).")

        try:
            response = await asyncio.wait_for(
                asyncio.to_thread(model.generate_content, prompt),
                timeout=5.0
            )
            return response.text
        except Exception as exc:
            logger.warning("[GeminiService] generate_async failed: %s. Tripping circuit breaker.", exc)
            GeminiService.trip_circuit_breaker()
            raise