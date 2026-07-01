from flask import Blueprint, request, jsonify
import jwt
import datetime
import bcrypt
import os

from ..models.db import users_collection

auth_bp = Blueprint('auth', __name__)
JWT_SECRET = os.getenv("JWT_SECRET", "super_secret_skin_key")

@auth_bp.route('/register', methods=['POST'])
def register():
    # If DB not connected, return mock success for testing
    if users_collection is None:
        return jsonify({"message": "Mock Registration successful (DB not found)", "token": "mock-token-abc"}), 201

    data = request.json
    email = data.get('email')
    password = data.get('password')
    name = data.get('name')
    
    if not email or not password or not name:
        return jsonify({"error": "Missing fields"}), 400
        
    if users_collection.find_one({"email": email}):
        return jsonify({"error": "User already exists"}), 409
        
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    
    new_user = {
        "name": name,
        "email": email,
        "password": hashed_password,
        "role": "user",
        "created_at": datetime.datetime.utcnow()
    }
    
    users_collection.insert_one(new_user)
    
    token = jwt.encode({
        "email": email,
        "role": "user",
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=24)
    }, JWT_SECRET, algorithm="HS256")
    
    return jsonify({"message": "Registration successful", "token": token}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    if users_collection is None:
        return jsonify({"message": "Mock Login successful", "token": "mock-token-123"}), 200

    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({"error": "Missing credentials"}), 400
        
    user = users_collection.find_one({"email": email})
    
    if user and bcrypt.checkpw(password.encode('utf-8'), user['password']):
        token = jwt.encode({
            "email": email,
            "role": user.get("role", "user"),
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, JWT_SECRET, algorithm="HS256")
        
        return jsonify({
            "message": "Login successful",
            "token": token,
            "user": {"name": user["name"], "email": email}
        }), 200
        
    return jsonify({"error": "Invalid email or password"}), 401
