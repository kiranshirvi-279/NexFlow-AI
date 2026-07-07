import os
import logging

import httpx
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger("NexFlow")

SLACK_WEBHOOK_URL = os.getenv("SLACK_WEBHOOK_URL", "")


class SlackService:
    """
    Sends messages to a Slack channel via an Incoming Webhook.

    Reads SLACK_WEBHOOK_URL from the environment.  If the URL is not
    configured or the HTTP request fails, the service logs the message
    locally instead of crashing — the demo must never break on a bad
    network call.
    """

    @staticmethod
    async def send_notification(message: str) -> bool:
        """
        POST a message to the configured Slack webhook.

        Returns True if the message was delivered, False if it fell back to
        local logging.
        """
        if not SLACK_WEBHOOK_URL:
            logger.info(
                "[SlackService] No SLACK_WEBHOOK_URL configured. "
                "Message logged locally: %s",
                message,
            )
            return False

        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                response = await client.post(
                    SLACK_WEBHOOK_URL,
                    json={"text": message},
                )
                response.raise_for_status()

            logger.info("[SlackService] ✔ Message sent to Slack successfully.")
            return True

        except Exception as exc:
            # Graceful fallback: log the message instead of crashing
            logger.warning(
                "[SlackService] Slack POST failed (%s). "
                "Falling back to local log. Message: %s",
                exc,
                message,
            )
            return False
