from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "NexFlow AI"
    VERSION: str = "1.0.0"

    DEBUG: bool = True

    GEMINI_API_KEY: str = ""

    SUPABASE_URL: str = ""

    SUPABASE_KEY: str = ""

    DATABASE_URL: str = ""

    CORS_ORIGINS: str = "http://localhost:5173"


settings = Settings()