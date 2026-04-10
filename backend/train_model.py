import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
import joblib
import os

def generate_mock_data(n=1000):
    # Features
    age = np.random.randint(18, 90, n)
    systolic = np.random.randint(90, 200, n)
    diastolic = np.random.randint(60, 130, n)
    
    # Target (1 = High Risk, 0 = Normal)
    # Heuristic: Stage 2 hypertension (140/90) or Stage 1 (130/80) with age factors
    risk = []
    for a, s, d in zip(age, systolic, diastolic):
        if s >= 140 or d >= 90:
            r = 1
        elif a > 50 and (s >= 135 or d >= 85):
            r = 1
        else:
            r = 0
            
        # Add some noise (10% chance to flip)
        if np.random.random() < 0.1:
            r = 1 - r
        risk.append(r)
        
    return pd.DataFrame({
        'age': age,
        'systolic': systolic,
        'diastolic': diastolic,
        'risk': risk
    })

def train():
    print("Generating mock dataset...")
    df = generate_mock_data(2000)
    
    X = df[['age', 'systolic', 'diastolic']]
    y = df['risk']
    
    print("Training LogisticRegression model...")
    model = LogisticRegression()
    model.fit(X, y)
    
    print("Score:", model.score(X, y))
    
    # Ensure backend directory exists
    if not os.path.exists('backend'):
        os.makedirs('backend')
        
    print("Saving model to backend/bp_model.pkl...")
    joblib.dump(model, 'backend/bp_model.pkl')
    print("Done!")

if __name__ == "__main__":
    train()
