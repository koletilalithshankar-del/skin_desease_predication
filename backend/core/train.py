import tensorflow as tf
import os

def build_model(num_classes):
    """
    Dummy/Mock model training and initialization architecture 
    to demonstrate training pipeline logic.
    """
    model = tf.keras.Sequential([
        tf.keras.layers.Conv2D(32, (3,3), activation='relu', input_shape=(224, 224, 3)),
        tf.keras.layers.MaxPooling2D(pool_size=(2, 2)),
        tf.keras.layers.Conv2D(64, (3,3), activation='relu'),
        tf.keras.layers.MaxPooling2D(pool_size=(2, 2)),
        tf.keras.layers.Flatten(),
        tf.keras.layers.Dense(128, activation='relu'),
        tf.keras.layers.Dropout(0.5),
        tf.keras.layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
    return model

def train_stub():
    print("Building mock CNN for 6 skin disease classes...")
    model = build_model(6)
    model.summary()
    print("Model architecture ready. (Data ingestion not present in this stub)")
    
if __name__ == "__main__":
    train_stub()
