from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def welcome_message():
    response = {"message": "Welcome to the FastAPI application!"}
    return response

@app.get("/test")
def test_endpoint():
    response = {"message": "This is a test endpoint."}
    return response
