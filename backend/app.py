from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)  # allow React (localhost:5173) to call this API

# ---------- Load medicine mapping ----------
MEDS_PATH = os.path.join(os.path.dirname(__file__), "utils", "disease_to_meds.json")

if os.path.exists(MEDS_PATH):
    with open(MEDS_PATH, "r") as f:
        DISEASE_TO_MEDS = json.load(f)
else:
    DISEASE_TO_MEDS = {}


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(force=True)
    symptoms = data.get("symptoms", [])

    # very simple mock logic just to make the flow work
    if any("chest" in s.lower() for s in symptoms):
        top_disease = "Angina"
        predictions = [
            {"disease": "Angina", "prob": 0.82},
            {"disease": "GERD", "prob": 0.11},
            {"disease": "Anxiety", "prob": 0.07},
        ]
    elif any("fever" in s.lower() for s in symptoms):
        top_disease = "Influenza"
        predictions = [
            {"disease": "Influenza", "prob": 0.85},
            {"disease": "Common Cold", "prob": 0.10},
            {"disease": "COVID-19 (suspected)", "prob": 0.05},
        ]
    else:
        top_disease = "General Checkup Recommended"
        predictions = [
            {"disease": "General Checkup Recommended", "prob": 0.6},
            {"disease": "Non-specific Viral Infection", "prob": 0.4},
        ]

    meds = DISEASE_TO_MEDS.get(top_disease, [])

    return jsonify({
        "predictions": predictions,
        "meds": meds,
    })


@app.route("/doctors", methods=["GET"])
def doctors():
    doctors_list = [
        {
            "name": "Dr. Ananya Verma",
            "specialization": "Internal Medicine",
            "clinic": "City Care Clinic",
            "phone": "+91-9876543210",
            "distance_km": 1.2,
        },
        {
            "name": "Dr. Rohan Patel",
            "specialization": "Cardiologist",
            "clinic": "Heart & Vascular Center",
            "phone": "+91-9822113344",
            "distance_km": 3.8,
        },
    ]
    return jsonify({"doctors": doctors_list})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
