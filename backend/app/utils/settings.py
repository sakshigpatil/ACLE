from functools import lru_cache
from datetime import timedelta

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = Field(default="ACLE")
    app_env: str = Field(default="development")
    app_debug: bool = Field(default=True)
    database_url: str = Field(default="sqlite:///./acle.db")
    jwt_secret_key: str = Field(default="change-me-in-production")
    jwt_algorithm: str = Field(default="HS256")
    jwt_access_token_expire_minutes: int = Field(default=30)
    jwt_refresh_token_expire_days: int = Field(default=14)
    cors_origins: str = Field(default="http://localhost:5173")

    @property
    def access_token_expires_delta(self) -> timedelta:
        return timedelta(minutes=self.jwt_access_token_expire_minutes)

    @property
    def refresh_token_expires_delta(self) -> timedelta:
        return timedelta(days=self.jwt_refresh_token_expire_days)

    @property
    def password_reset_expires_delta(self) -> timedelta:
        return timedelta(hours=1)


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
