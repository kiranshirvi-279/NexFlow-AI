# NexFlow AI — Backend

FastAPI backend powering the NexFlow autonomous operations platform.

## Quick Start

```bash
# 1. Create and activate a virtual environment
python -m venv .venv
.venv\Scripts\activate   # Windows
# source .venv/bin/activate  # macOS/Linux

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy the environment template and fill in your keys
cp .env.example .env
# Edit .env with your GEMINI_API_KEY

# 4. Run the development server
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ | Google Gemini API key |
| `MODEL_NAME` | ✅ | Gemini model to use (e.g. `gemini-2.5-flash`) |
| `SLACK_WEBHOOK_URL` | ❌ | Slack Incoming Webhook URL for real-time notifications |
| `SUPABASE_URL` | ❌ | Supabase project URL (not used in in-memory mode) |
| `SUPABASE_KEY` | ❌ | Supabase anon key (not used in in-memory mode) |
| `DATABASE_URL` | ❌ | Database connection string (not used in in-memory mode) |
| `CORS_ORIGINS` | ❌ | Comma-separated list of allowed origins (defaults to `http://localhost:5173`) |

## Slack Integration

To enable real Slack notifications for inventory alerts and refund approvals:

1. Go to [Slack API: Incoming Webhooks](https://api.slack.com/messaging/webhooks)
2. Create a new webhook for your workspace and channel
3. Copy the webhook URL and add it to your `.env`:
   ```
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/T.../B.../xxx
   ```

If `SLACK_WEBHOOK_URL` is not set, the system gracefully falls back to local logging — the demo will never crash due to a missing or bad webhook.

## Architecture

```
backend/
├── agents/          # Specialist AI agents (ReplyAgent, RefundAgent, etc.)
├── api/             # FastAPI route handlers
├── database/        # In-memory data store
├── models/          # Data models
├── orchestrator/    # Event routing, task planning, workflow execution
├── schemas/         # Pydantic request/response schemas
├── services/        # External service integrations (Gemini, Slack)
├── tests/           # Test scripts
└── main.py          # FastAPI application entry point
```

## Key Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/events/` | Submit a business event for AI-driven processing |
| `GET` | `/events/` | List all processed events |
| `GET` | `/dashboard/` | Dashboard metrics, charts, and recent events |
| `GET` | `/agents/` | List agent operational statuses |
| `GET` | `/approvals/` | List pending human-in-the-loop approvals |
| `POST` | `/approvals/{id}/approve` | Approve a pending request |
| `POST` | `/approvals/{id}/reject` | Reject a pending request |
