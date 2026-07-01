import cv2
import numpy as np

def preprocess_image(image_bytes):
    # Decode the image from bytes
    nparr = np.frombuffer(image_bytes, np.uint8)
    image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if image is None:
        raise ValueError("Could not decode image")
    
    # 1. Resize image automatically (e.g., 224x224 for ResNet/VGG standard)
    image_resized = cv2.resize(image, (224, 224))
    
    # 2. Remove noise (Gaussian Blur)
    image_blurred = cv2.GaussianBlur(image_resized, (3, 3), 0)
    
    # 3. Normalize colors (Convert to float32 and scale 0-1)
    image_normalized = image_blurred.astype("float32") / 255.0
    
    # Add batch dimension for inference: (1, 224, 224, 3)
    image_batch = np.expand_dims(image_normalized, axis=0)
    
    return image_batch
