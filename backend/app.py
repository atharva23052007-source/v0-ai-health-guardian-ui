from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import numpy as np

app = Flask(__name__)
CORS(app) # Enable CORS for Next.js access

# Load the model
model_path = os.path.join(os.path.dirname(__file__), 'bp_model.pkl')
model = None

if os.path.exists(model_path):
    model = joblib.load(model_path)
    print("Model loaded successfully!")
else:
    print("WARNING: bp_model.pkl not found. Please run train_model.py first.")

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({"error": "Model not trained"}), 500
        
    try:
        data = request.json
        # Input format: { "sys": 120, "dia": 80, "age": 25 }
        sys = data.get('sys')
        dia = data.get('dia')
        age = data.get('age')
        
        if None in [sys, dia, age]:
            return jsonify({"error": "Missing input values"}), 400
            
        # Reshape for prediction
        features = np.array([[age, sys, dia]])
        
        # Get prediction and probability
        prediction = model.predict(features)[0]
        probability = model.predict_proba(features)[0][1] # Probability of class 1 (High)
        
        return jsonify({
            "risk": "High" if prediction == 1 else "Normal",
            "probability": f"{round(probability * 100, 1)}%",
            "score": probability
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "AI Guardian Backend is live"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
