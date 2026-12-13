import pandas as pd
from sklearn.ensemble import IsolationForest


def detect_anomalies(df: pd.DataFrame) -> dict:
    """
    Detect unusual financial patterns using Isolation Forest.
    """

    required_columns = {"revenue", "expenses"}

    if not required_columns.issubset(df.columns):
        raise ValueError("Revenue and expenses columns are required.")

    data = df.copy()

    data["revenue"] = pd.to_numeric(
        data["revenue"], errors="coerce"
    )
    data["expenses"] = pd.to_numeric(
        data["expenses"], errors="coerce"
    )

    data = data.dropna(subset=["revenue", "expenses"])

    if len(data) < 10:
        return {
            "available": False,
            "message": (
                "At least 10 records are required for "
                "experimental anomaly detection."
            ),
            "anomalies": []
        }

    features = data[["revenue", "expenses"]]

    model = IsolationForest(
        n_estimators=100,
        contamination=0.10,
        random_state=42
    )

    predictions = model.fit_predict(features)

    data["anomaly"] = predictions == -1

    anomalies = []

    for index, row in data[data["anomaly"]].iterrows():
        anomalies.append({
            "record_index": int(index),
            "revenue": float(row["revenue"]),
            "expenses": float(row["expenses"]),
            "message": "Unusual financial pattern detected."
        })

    return {
        "available": True,
        "algorithm": "Isolation Forest",
        "records_analysed": len(data),
        "anomalies_found": len(anomalies),
        "anomalies": anomalies
    }