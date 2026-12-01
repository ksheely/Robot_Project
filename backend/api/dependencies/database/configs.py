import os
from dotenv import load_dotenv
from sqlalchemy import create_engine

load_dotenv()

SECRET_PW = os.getenv("SECRET_PW")
DATABASE_URL = os.getenv("DATABASE_URL")

# Support Render and the original database configuration
if not DATABASE_URL:
    raise ValueError("DATABASE_URL is not configured")

if DATABASE_URL.startswith("postgresql://"):
    SQLALCHEMY_DATABASE_URL = DATABASE_URL.replace(
        "postgresql://", "postgresql+psycopg2://", 1
    )
elif DATABASE_URL.startswith("postgresql+psycopg2://"):
    SQLALCHEMY_DATABASE_URL = DATABASE_URL
else:
    SQLALCHEMY_DATABASE_URL = (
        f"postgresql+psycopg2://postgres:{SECRET_PW}{DATABASE_URL}"
    )


class Engine:
    _instance = None

    @classmethod
    def get(cls):
        """Get or create the engine instance. Only runs once."""
        if cls._instance is None:
            cls._instance = create_engine(SQLALCHEMY_DATABASE_URL)
        return cls._instance
