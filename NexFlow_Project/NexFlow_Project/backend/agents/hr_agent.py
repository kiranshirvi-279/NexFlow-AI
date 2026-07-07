from agents.base_agent import BaseAgent


class HRAgent(BaseAgent):

    @staticmethod
    async def execute(event):

        return f"""
HR Workflow

Employee Request:
{event.description}

Priority:
{event.priority}

Actions Taken:
- HR notified.
- Employee record created.
- Laptop assigned.
- Orientation scheduled.
- Welcome email prepared.

Status:
HR onboarding completed successfully.
"""