
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import pandas as pd

from backend.services.business_analytics import analyse_business
from backend.services.anomaly_detection import detect_anomalies


# ==========================================
# VYAPARAIQ - FASTAPI CONFIGURATION
# ==========================================

app = FastAPI(
    title="VyaparaIQ",
    description="AI-Powered Business Growth and Intelligence Platform",
    version="1.1.0"
)


# ==========================================
# CORS CONFIGURATION
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "https://vyaparaiq-frontend.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# REQUEST MODELS
# ==========================================

class SalesRecord(BaseModel):
    date: str
    revenue: float
    expenses: float


class AnalysisRequest(BaseModel):
    records: List[SalesRecord]


# ==========================================
# HOME ROUTE
# ==========================================

@app.get("/")
def home():
    return {
        "project": "VyaparaIQ",
        "message": "Welcome to VyaparaIQ!",
        "status": "Backend is running"
    }


# ==========================================
# HEALTH CHECK ROUTE
# ==========================================

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# ==========================================
# BUSINESS ANALYSIS API
# ==========================================

@app.post("/api/analyse")
def analyse(request: AnalysisRequest):

    try:
        # Convert request records into a DataFrame
        records = [
            record.model_dump()
            for record in request.records
        ]

        df = pd.DataFrame(records)

        # Run existing business analytics
        result = analyse_business(df)

        # Run ML anomaly detection
        try:
            ml_result = detect_anomalies(df)

        except Exception as ml_error:
            ml_result = {
                "available": False,
                "message": (
                    "ML anomaly detection could not run: "
                    + str(ml_error)
                ),
                "anomalies": []
            }

        # Return complete analysis
        return {
            "success": True,
            "message": "Business analysis completed successfully",
            "analysis": result,
            "ml_analysis": ml_result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )