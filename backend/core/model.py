import numpy as np

DISEASE_CLASSES = [
    "Acne",
    "Eczema",
    "Psoriasis",
    "Melanoma",
    "Ringworm",
    "Vitiligo"
]

def load_model():
    # In a real implementation:
    # from tensorflow.keras.models import load_model
    # return load_model('path/to/weights.h5')
    print("Loading Mock AI Model...")
    return "MOCK_MODEL"

# Singleton model loading
model_instance = load_model()

def predict_single_image(image_batch):
    # Predict using the mocked model
    # Mock prediction: generate random confidences that sum to 100
    
    # Random logits
    logits = np.random.rand(len(DISEASE_CLASSES))
    # Softmax
    exp_preds = np.exp(logits)
    probs = exp_preds / np.sum(exp_preds)
    
    # Find max
    predicted_idx = np.argmax(probs)
    predicted_class = DISEASE_CLASSES[predicted_idx]
    confidence_score = float(probs[predicted_idx] * 100)
    
    return predicted_class, confidence_score, probs.tolist()
