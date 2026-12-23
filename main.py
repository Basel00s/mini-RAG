from fastapi import FastAPI

app = FastAPI()


def welcome_message():
    return {"message": "Welcome to the FastAPI application!"}
