import os
import pymongo
from pymongo.errors import ConnectionFailure

# Read from env if exists, else use local unauthenticated
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = "skin_disease_db"

def get_db():
    try:
        client = pymongo.MongoClient(MONGO_URI, serverSelectionTimeoutMS=2000)
        # Check connection
        client.admin.command('ping')
        return client[DB_NAME]
    except ConnectionFailure:
        print("Warning: MongoDB connection failed. Returning None.")
        return None

db = get_db()

# Collections
if db is not None:
    users_collection = db["users"]
    predictions_collection = db["predictions"]
else:
    users_collection = None
    predictions_collection = None
