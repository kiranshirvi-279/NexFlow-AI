class TaskPlanner:
    """
    Converts selected AI agent names into executable task descriptors.

    Instead of hardcoding tasks by event_type, this now accepts the agent list
    returned by the EventRouter (which may be LLM-driven or fallback-based)
    and generates a task entry for each agent.
    """

    # Human-readable task descriptions per agent
    _TASK_DESCRIPTIONS = {
        "ReplyAgent": "Generate a professional customer reply",
        "RefundAgent": "Process customer refund",
        "InventoryAgent": "Notify inventory team and restock items",
        "HRAgent": "Start employee onboarding process",
    }

    @staticmethod
    def create_tasks(agent_names: list) -> list:
        """
        Build task list from the agent names selected by the EventRouter.

        Parameters
        ----------
        agent_names : list[str]
            e.g. ["ReplyAgent", "RefundAgent"]

        Returns
        -------
        list[dict]
            [{"agent": "ReplyAgent", "task": "Generate a professional ..."}, ...]
        """
        tasks = []
        for name in agent_names:
            tasks.append({
                "agent": name,
                "task": TaskPlanner._TASK_DESCRIPTIONS.get(
                    name, f"Execute {name} workflow"
                ),
            })
        return tasks