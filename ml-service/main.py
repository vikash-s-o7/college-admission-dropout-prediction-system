import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import uvicorn

app = FastAPI(title="AI Admission Dropout Predictor Model Service")

# Dynamic global model state
model = None
feature_columns = [
    'age', 'gender_num', 'area_num', 'mark_10th', 'mark_12th', 'attendance', 
    'arrears', 'parent_edu_num', 'income', 'study_hours', 'financial_issues', 
    'early_marriage', 'no_family_support', 'working_student', 'health_issues', 'no_internet'
]

# Generate synthetic dataset for model pre-training
def generate_synthetic_data(n_samples=1000):
    np.random.seed(42)
    
    # Independent variables
    age = np.random.randint(17, 21, size=n_samples)
    gender_num = np.random.choice([0, 1], size=n_samples)  # 0: Male, 1: Female
    area_num = np.random.choice([0, 1], size=n_samples)    # 0: Urban, 1: Rural
    mark_10th = np.random.randint(40, 100, size=n_samples)
    mark_12th = np.random.randint(40, 100, size=n_samples)
    attendance = np.random.randint(50, 100, size=n_samples)
    arrears = np.random.choice([0, 1], p=[0.8, 0.2], size=n_samples)
    parent_edu_num = np.random.randint(0, 4, size=n_samples) # 0: None, 1: School, 2: College, 3: PG
    income = np.random.randint(50000, 1200000, size=n_samples)
    study_hours = np.random.randint(1, 10, size=n_samples)
    financial_issues = np.random.choice([0, 1], p=[0.7, 0.3], size=n_samples)
    early_marriage = np.random.choice([0, 1], p=[0.9, 0.1], size=n_samples)
    no_family_support = np.random.choice([0, 1], p=[0.85, 0.15], size=n_samples)
    working_student = np.random.choice([0, 1], p=[0.92, 0.08], size=n_samples)
    health_issues = np.random.choice([0, 1], p=[0.95, 0.05], size=n_samples)
    no_internet = np.random.choice([0, 1], p=[0.75, 0.25], size=n_samples)
    
    df = pd.DataFrame({
        'age': age, 'gender_num': gender_num, 'area_num': area_num, 
        'mark_10th': mark_10th, 'mark_12th': mark_12th, 'attendance': attendance,
        'arrears': arrears, 'parent_edu_num': parent_edu_num, 'income': income,
        'study_hours': study_hours, 'financial_issues': financial_issues,
        'early_marriage': early_marriage, 'no_family_support': no_family_support,
        'working_student': working_student, 'health_issues': health_issues,
        'no_internet': no_internet
    })
    
    # Calculate synthetic target dropout probability
    # Base risk starts at 20%
    risk_score = 0.2
    risk_score += (100 - mark_12th) * 0.005
    risk_score += (100 - attendance) * 0.006
    risk_score += arrears * 0.15
    risk_score += (1000000 - income) * 0.0000002
    risk_score += financial_issues * 0.20
    risk_score += early_marriage * 0.25
    risk_score += working_student * 0.18
    risk_score += no_family_support * 0.12
    risk_score += no_internet * 0.08
    risk_score -= study_hours * 0.02
    
    dropout = (risk_score > 0.45).astype(int)
    df['dropout'] = dropout
    return df

# Initialize & Pre-Train model
df_train = generate_synthetic_data(1200)
X = df_train[feature_columns]
y = df_train['dropout']
X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Calculate default metrics
y_pred = model.predict(X_val)
metrics = {
    "accuracy": round(accuracy_score(y_val, y_pred) * 100, 2),
    "precision": round(precision_score(y_val, y_pred) * 100, 2),
    "recall": round(recall_score(y_val, y_pred) * 100, 2),
    "f1": round(f1_score(y_val, y_pred) * 100, 2),
    "matrix": confusion_matrix(y_val, y_pred).tolist()
}

class PredictionRequest(BaseModel):
    age: int
    gender: str          # Male, Female
    area_type: str       # Rural, Urban
    mark_10th: float
    mark_12th: float
    attendance: float
    arrear_history: str  # Yes, No
    parent_education: str# None, School, College, Postgraduate
    family_income: float
    study_hours: float
    financial_problems: str # Yes, No
    early_marriage_risk: str# Yes, No
    family_support: str  # Yes, No
    working_student: str # Yes, No
    health_issues: str   # Yes, No
    internet_access: str # Yes, No

class TrainRequest(BaseModel):
    algorithm: str
    dataset: Optional[List[Dict[str, Any]]] = None

@app.get("/")
def read_root():
    return {"status": "online", "model": "RandomForestClassifier", "features_count": len(feature_columns)}

@app.post("/predict")
def predict(req: PredictionRequest):
    global model
    if model is None:
        raise HTTPException(status_code=503, detail="Model not initialized")
    
    # Process features
    gender_num = 1 if req.gender.lower() == "female" else 0
    area_num = 1 if req.area_type.lower() == "rural" else 0
    arrears = 1 if req.arrear_history.lower() == "yes" else 0
    
    parent_edu_map = {"none": 0, "school": 1, "college": 2, "postgraduate": 3}
    parent_edu_num = parent_edu_map.get(req.parent_education.lower(), 1)
    
    financial_issues = 1 if req.financial_problems.lower() == "yes" else 0
    early_marriage = 1 if req.early_marriage_risk.lower() == "yes" else 0
    no_family_support = 1 if req.family_support.lower() == "no" else 0
    working_student = 1 if req.working_student.lower() == "yes" else 0
    health_issues = 1 if req.health_issues.lower() == "yes" else 0
    no_internet = 1 if req.internet_access.lower() == "no" else 0
    
    # Build dataframe row
    row = pd.DataFrame([{
        'age': req.age,
        'gender_num': gender_num,
        'area_num': area_num,
        'mark_10th': req.mark_10th,
        'mark_12th': req.mark_12th,
        'attendance': req.attendance,
        'arrears': arrears,
        'parent_edu_num': parent_edu_num,
        'income': req.family_income,
        'study_hours': req.study_hours,
        'financial_issues': financial_issues,
        'early_marriage': early_marriage,
        'no_family_support': no_family_support,
        'working_student': working_student,
        'health_issues': health_issues,
        'no_internet': no_internet
    }])
    
    # Reorder columns
    row = row[feature_columns]
    
    # Predict probabilities
    prob = model.predict_proba(row)[0]
    risk_score = round(prob[1] * 100, 2)
    
    # Categorize Risk
    if risk_score < 30.0:
        category = "LOW_RISK"
    elif risk_score < 70.0:
        category = "MEDIUM_RISK"
    else:
        category = "HIGH_RISK"
        
    confidence = round(max(prob) * 100, 2)
    
    # Identify key risk factors
    reasons = []
    suggestions = []
    
    if req.mark_12th < 60.0:
        reasons.append("Low academic performance in 12th standard (under 60%).")
        suggestions.append("Enroll in bridge courses and peer-tutoring groups.")
    if req.attendance < 75.0:
        reasons.append("Low school attendance (under 75%), indicating potential disengagement.")
        suggestions.append("Implement closer counseling monitoring and contact parents to track attendance issues.")
    if financial_issues:
        reasons.append("Severe family financial distress and funding constraints.")
        suggestions.append("Refer to the financial assistance desk and recommend girl child, first graduate, or community scholarships.")
    if early_marriage:
        reasons.append("High risk of early family marriage halting higher studies.")
        suggestions.append("Refer to psychological/family counseling sessions to address social and marital pressures.")
    if working_student:
        reasons.append("Student is currently working, which competes with higher study hours.")
        suggestions.append("Explore evening colleges, distance/online learning platforms, or work-study programs.")
    if no_family_support:
        reasons.append("Lack of support from family members regarding college enrollment.")
        suggestions.append("Schedule a family counseling meeting with parents to explain potential future income gains.")
        
    if len(reasons) == 0:
        reasons.append("No critical risk factors identified. Solid baseline parameters.")
        suggestions.append("Continue standard admission enrollment. Connect with college orientation cell.")
        
    # Get feature importances mapping
    importances = model.feature_importances_
    feat_imp = {}
    for col, imp in zip(feature_columns, importances):
        feat_imp[col] = round(float(imp), 4)
        
    return {
        "risk_score": risk_score,
        "risk_category": category,
        "confidence_score": confidence,
        "reasons": reasons,
        "suggestions": suggestions,
        "feature_importance": feat_imp
    }

@app.post("/train")
def train(req: TrainRequest):
    global model, metrics
    
    # Re-train using synthetic data or passed data
    df = None
    if req.dataset and len(req.dataset) > 50:
        # Convert incoming dataset format to DataFrame
        try:
            records = []
            for item in req.dataset:
                gender_num = 1 if str(item.get("gender", "")).lower() == "female" else 0
                area_num = 1 if str(item.get("area_type", "")).lower() == "rural" else 0
                arrears = 1 if str(item.get("arrear_history", "")).lower() == "yes" else 0
                
                parent_edu_map = {"none": 0, "school": 1, "college": 2, "postgraduate": 3}
                parent_edu_num = parent_edu_map.get(str(item.get("parent_education", "")).lower(), 1)
                
                financial_issues = 1 if str(item.get("financial_problems", "")).lower() == "yes" else 0
                early_marriage = 1 if str(item.get("early_marriage_risk", "")).lower() == "yes" else 0
                no_family_support = 1 if str(item.get("family_support", "")).lower() == "no" else 0
                working_student = 1 if str(item.get("working_student", "")).lower() == "yes" else 0
                health_issues = 1 if str(item.get("health_issues", "")).lower() == "yes" else 0
                no_internet = 1 if str(item.get("internet_access", "")).lower() == "no" else 0
                
                records.append({
                    'age': int(item.get("age", 18)),
                    'gender_num': gender_num,
                    'area_num': area_num,
                    'mark_10th': float(item.get("mark_10th", 70.0)),
                    'mark_12th': float(item.get("mark_12th", 70.0)),
                    'attendance': float(item.get("attendance", 85.0)),
                    'arrears': arrears,
                    'parent_edu_num': parent_edu_num,
                    'income': float(item.get("family_income", 300000.0)),
                    'study_hours': float(item.get("study_hours", 4.0)),
                    'financial_issues': financial_issues,
                    'early_marriage': early_marriage,
                    'no_family_support': no_family_support,
                    'working_student': working_student,
                    'health_issues': health_issues,
                    'no_internet': no_internet,
                    'dropout': int(item.get("dropout", 0))
                })
            df = pd.DataFrame(records)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid custom dataset parameters: {str(e)}")
    else:
        # Fallback to generating new synthetic training data
        df = generate_synthetic_data(1500)
        
    X_new = df[feature_columns]
    y_new = df['dropout']
    
    X_train, X_val, y_train, y_val = train_test_split(X_new, y_new, test_size=0.2, random_state=42)
    
    if req.algorithm.lower() == "logistic regression":
        from sklearn.linear_model import LogisticRegression
        new_model = LogisticRegression(max_iter=1000, random_state=42)
    elif req.algorithm.lower() == "gradient boosting" or req.algorithm.lower() == "xgboost":
        from sklearn.ensemble import GradientBoostingClassifier
        new_model = GradientBoostingClassifier(n_estimators=100, random_state=42)
    else:
        new_model = RandomForestClassifier(n_estimators=100, random_state=42)
        
    new_model.fit(X_train, y_train)
    model = new_model
    
    # Calculate metrics
    y_pred = model.predict(X_val)
    metrics = {
        "accuracy": round(accuracy_score(y_val, y_pred) * 100, 2),
        "precision": round(precision_score(y_val, y_pred) * 100, 2),
        "recall": round(recall_score(y_val, y_pred) * 100, 2),
        "f1": round(f1_score(y_val, y_pred) * 100, 2),
        "matrix": confusion_matrix(y_val, y_pred).tolist()
    }
    
    return {
        "status": "success",
        "algorithm": req.algorithm,
        "accuracy": metrics["accuracy"],
        "precision": metrics["precision"],
        "recall": metrics["recall"],
        "f1": metrics["f1"],
        "matrix": metrics["matrix"]
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
