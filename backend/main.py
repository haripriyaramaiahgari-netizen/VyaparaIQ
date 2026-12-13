
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import pandas as pd

from backend.services.business_analytics import analyse_business

app = FastAPI(
    title="VyaparaIQ",
    description="AI-Powered Business Growth and Intelligence Platform",
    version="1.0.0"
)

# Allow communication with the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SalesRecord(BaseModel):
    date: str
    revenue: float
    expenses: float


class AnalysisRequest(BaseModel):
    records: List[SalesRecord]


@app.get("/")
def home():
    return {
        "project": "VyaparaIQ",
        "message": "Welcome to VyaparaIQ!",
        "status": "Backend is running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/api/analyse")
def analyse(request: AnalysisRequest):
    try:
        records = [
            record.model_dump()
            for record in request.records
        ]

        df = pd.DataFrame(records)
        result = analyse_business(df)

        return {
            "success": True,
            "message": "Business analysis completed successfully",
            "analysis": result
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