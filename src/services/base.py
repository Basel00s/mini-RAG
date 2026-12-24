from helpers.config import get_settings


def get_welcome_message():
    app_settings = get_settings()
    app_name = app_settings.app_name
    app_version = app_settings.app_version
    return {"message": f"Welcome to {app_name} version {app_version}!"}