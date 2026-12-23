from fastapi import FastAPI, APIRouter

base_router = APIRouter(prefix="/base", tags=["Base Endpoints"])

@base_router.get("/")
def welcome_message():
    response = {"message": "Welcome to the FastAPI application!"}
    return response

@base_router.get("/test")
def test_endpoint():
    response = {"message": "This is a test endpoint."}
    return response