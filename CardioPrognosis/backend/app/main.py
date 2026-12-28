
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ConfigDict
from typing import Literal


# Load trained ML pipeline
BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_PATH = (
    BASE_DIR / "models" / "cardio_predict_pipeline.joblib"
)

if not MODEL_PATH.exists():
    raise FileNotFoundError(f"Model not found: {MODEL_PATH}")

model = joblib.load(MODEL_PATH)


# Initialize FastAPI
app = FastAPI(
    title="CardioPrognosis API",
    description="Heart Disease Prediction ML Prototype",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Input validation
class HeartDiseaseInput(BaseModel):

    model_config = ConfigDict(extra="forbid")

    # Numerical features
    age: float = Field(gt=0, le=120)
    trestbps: float = Field(ge=50, le=250)
    chol: float = Field(ge=80, le=700)
    thalach: float = Field(ge=40, le=250)
    oldpeak: float = Field(ge=-5, le=10)

    # Categorical features
    sex: Literal[0, 1]
    cp: Literal[1, 2, 3, 4]
    fbs: Literal[0, 1]
    restecg: Literal[0, 1, 2]
    exang: Literal[0, 1]
    slope: Literal[1, 2, 3]
    ca: Literal[0, 1, 2, 3]
    thal: Literal[3, 6, 7]

class PredictionResponse(BaseModel):
    prediction: int
    prediction_label: str
    positive_probability: float
    message: str


@app.get("/")
def home():
    return {
        "message": "Welcome to CardioPrognosis API",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": model is not None
    }


@app.post("/predict", response_model=PredictionResponse)
def predict(data: HeartDiseaseInput):

    try:
        input_data = pd.DataFrame([data.model_dump()])

        prediction = int(model.predict(input_data)[0])

        probabilities = model.predict_proba(input_data)[0]
        positive_probability = float(probabilities[1])

        return PredictionResponse(
            prediction=prediction,
            prediction_label=(
                "Positive dataset label"
                if prediction == 1
                else "Negative dataset label"
            ),
            positive_probability=round(
                positive_probability, 4
            ),
            message=(
                "This is an educational ML prediction, "
                "not a medical diagnosis."
            )
        )

    except Exception:
        # Keep internal model errors out of the public response.
        raise HTTPException(
            status_code=500,
            detail="Prediction could not be completed. Please try again."
        )