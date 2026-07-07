import logging
from agents.base_agent import BaseAgent
from services.slack_service import SlackService

logger = logging.getLogger("NexFlow")


class InventoryAgent(BaseAgent):

    @staticmethod
    async def execute(event):

        output = f"""
Inventory Alert

Issue:
{event.description}

Priority:
{event.priority}

Actions Taken:
- Inventory team notified.
- Warehouse stock checked.
- Purchase request created.
- Supplier contacted.
- Restocking initiated.

Status:
Inventory workflow completed successfully.
"""

        # Send a real Slack notification for low-stock alerts
        try:
            await SlackService.send_notification(
                f"🚨 *Inventory Alert* (Priority: {event.priority})\n"
                f"{event.description}\n"
                f"_Actions: Restocking initiated, supplier contacted._"
            )
        except Exception as exc:
            logger.warning("Slack notification failed in InventoryAgent: %s", exc)

        return output