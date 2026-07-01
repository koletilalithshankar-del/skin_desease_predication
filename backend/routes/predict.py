import os
from flask import Blueprint, request, jsonify
import datetime

from ..core.preprocess import preprocess_image
from ..core.model import predict_single_image
from ..models.db import predictions_collection

predict_bp = Blueprint('predict', __name__)

# Mock Recommendation Mapping
RECOMMENDATIONS_MAP = {
    "Acne": {
         "causes": "Excess oil (sebum) production, hair follicles clogged by oil and dead skin cells, bacteria, and inflammation.",
         "symptoms": "Whiteheads, blackheads, tender bumps, pimples, and cystic lesions.",
         "precautions": "Wash your face twice daily with a gentle cleanser, avoid scrubbing, and don't pick or squeeze pimples. Use non-comedogenic cosmetics.",
         "consult_doctor_severity": "High"
    },
    "Eczema": {
         "causes": "Immune system activation, genetics, environmental triggers, stress, and impaired skin barrier.",
         "symptoms": "Dry, discolored, itchy skin, inflamed areas, or rough leathery patches.",
         "precautions": "Moisturize frequently (at least twice a day), avoid taking excessively hot showers, use gentle soaps. Identify and avoid triggers.",
         "consult_doctor_severity": "Medium"
    },
    "Melanoma": {
         "causes": "UV radiation from sunlight or tanning lamps, genetic factors (mutations in genes).",
         "symptoms": "A change in an existing mole or the development of a new unusual-looking growth on your skin.",
         "precautions": "Avoid sun exposure during peak hours, wear sunscreen daily, wear protective clothing. Schedule regular skin exams.",
         "consult_doctor_severity": "Critical"
    },
    "Psoriasis": {
         "causes": "An immune system problem that causes skin cells to grow faster than usual. It can be triggered by stress and infections.",
         "symptoms": "Patchy, scaly skin often red or purple depending on skin tone. Often observed on knees, elbows or scalp.",
         "precautions": "Keep your skin moist, avoid harsh soaps, try to minimize stress, and limit alcohol consumption.",
         "consult_doctor_severity": "High"
    },
    "Ringworm": {
         "causes": "A fungal infection caused by dermatophytes living on the dead tissues of skin, hair, and nails.",
         "symptoms": "A scaly ring-shaped area that may cause itching, redness, or hair loss in the affected area.",
         "precautions": "Keep your skin clean and dry. Avoid sharing clothing, towels, or personal items. Wash hands frequently.",
         "consult_doctor_severity": "Low"
    },
    "Vitiligo": {
         "causes": "Loss of pigment-producing cells (melanocytes), which might be due to an autoimmune condition or genetics.",
         "symptoms": "Patchy loss of skin color, usually appearing first on the hands, face, and areas around body openings.",
         "precautions": "Protect skin from the sun with strong sunscreen since areas without pigment are vulnerable to sunburn.",
         "consult_doctor_severity": "Medium"
    }
}

@predict_bp.route('/', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400
        
    file = request.files['image']
    
    try:
        # Preprocess Image
        image_bytes = file.read()
        image_batch = preprocess_image(image_bytes)
        
        # Inference
        predicted_class, confidence, probs = predict_single_image(image_batch)
        
        # Recommendations
        rec_data = RECOMMENDATIONS_MAP.get(predicted_class, {})
        
        # Log to DB if connected (skip auth token verification for simplicity in demo)
        if predictions_collection is not None:
             predictions_collection.insert_one({
                  "predicted_class": predicted_class,
                  "confidence": confidence,
                  "timestamp": datetime.datetime.utcnow()
             })
             
        return jsonify({
             "status": "success",
             "disease": predicted_class,
             "confidence_score": f"{confidence:.2f}%",
             "probabilities": probs,
             "recommendations": rec_data
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500
