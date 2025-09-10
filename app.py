from flask import Flask, request, jsonify, render_template, url_for
from flask_cors import CORS
import random
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)  # Allow frontend requests

# Configure the upload folder
UPLOAD_FOLDER = "static/uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/")
def index():
    """Serve the main HTML file."""
    return render_template("index.html")

@app.route("/login", methods=["POST"])
def login():
    """Dummy login route."""
    data = request.json
    username = data.get("username")
    password = data.get("password")

    # Replace with real database validation in a production environment
    if username == "admin" and password == "1234":
        return jsonify({"status": "success", "message": "Login successful!"})
    return jsonify({"status": "error", "message": "Invalid credentials"}), 401

@app.route("/analyze", methods=["POST"])
def analyze():
    """Upload and analyze an image."""
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    if file:
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
        file.save(filepath)

        # Simulate skin analysis
        skin_types = ["Dry Skin", "Oily Skin", "Combination Skin", "Normal Skin", "Sensitive Skin"]
        results = {
            "skinType": random.choice(skin_types),
            "hydration": round(random.uniform(7, 10), 1),
            "evenness": round(random.uniform(6, 9), 1),
            "pores": round(random.uniform(5, 8), 1),
            "smoothness": round(random.uniform(6, 9), 1),
            "redness": round(random.uniform(5, 8), 1),
            "spots": round(random.uniform(5, 8), 1),
            "overallScore": round(random.uniform(7.5, 9.5), 1),
            "imageUrl": url_for('static', filename=f'uploads/{filename}') # Generate a URL for the image
        }
        return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)