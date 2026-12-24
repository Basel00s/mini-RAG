from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")  # ignore extra .env keys

    app_name: str
    app_version: str
    api_key: str


def get_settings():
    return Settings()