from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from .routes.users import usersroutes
from .routes.messages import messageroutes
from .dependencies.database.dbSchemas import create_tables
from api.routes.roles import rolesroutes

app = FastAPI()

# Local development and production frontend origins
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://robot-delivery-frontend.onrender.com",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database tables
create_tables()

# Register API routes
app.include_router(usersroutes.router)
app.include_router(messageroutes.router)

@app.get("/")
async def root():
    content = {"message": "Hello World2"}
    headers = {
        "X-Web-Framework": "FastAPI",
        "Content-Language": "en-US",
        "Content-Type": "application/json",
    }

    return JSONResponse(content=content, headers=headers)
