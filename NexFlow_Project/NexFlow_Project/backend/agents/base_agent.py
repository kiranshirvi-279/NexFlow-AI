class BaseAgent:

    @staticmethod
    async def execute(event):
        raise NotImplementedError("Each agent must implement execute().")