from fastapi import FastAPI
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'livegood')]

# Import after setting up db connection
from backend.routes import router
from backend.seed_data import check_and_seed

# Create the main app
app = FastAPI(title="LiveGood Website API", version="1.0.0")

# Include the API routes
app.include_router(router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Initialize database with seed data if needed"""
    logger.info("🚀 Starting LiveGood API server...")
    await check_and_seed()
    logger.info("✅ Server startup complete!")

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    logger.info("🛑 Shutting down LiveGood API server...")
    client.close()

# Health check endpoint
@app.get("/")
async def root():
    return {"message": "LiveGood API is running!", "version": "1.0.0"}

# Additional health check for monitoring
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "livegood-api"}