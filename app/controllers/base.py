from fastapi import APIRouter

from app.services.base import get_welcome_message

base_router = APIRouter(prefix="/base", tags=["Base Endpoints"])


@base_router.get("/")
async def welcome_message():
    return get_welcome_message()

