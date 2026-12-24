from fastapi import FastAPI
from controllers import base


app = FastAPI()
app.include_router(base.base_router)
