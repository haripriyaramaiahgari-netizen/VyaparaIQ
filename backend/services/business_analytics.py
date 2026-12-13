
import pandas as pd


def analyse_business(df: pd.DataFrame) -> dict:
    """
    Analyse business sales data and return key performance metrics.

    Required columns:
    date, revenue, expenses
    """

    required_columns = {"date", "revenue", "expenses"}

    missing = required_columns - set(df.columns)

    if missing:
        raise ValueError(
            f"Missing required columns: {', '.join(sorted(missing))}"
        )

    data = df.copy()

    data["date"] = pd.to_datetime(data["date"], errors="coerce")
    data["revenue"] = pd.to_numeric(data["revenue"], errors="coerce")
    data["expenses"] = pd.to_numeric(data["expenses"], errors="coerce")

    data = data.dropna(subset=["date", "revenue", "expenses"])

    if data.empty:
        raise ValueError("No valid sales records found.")

    if (data["revenue"] < 0).any() or (data["expenses"] < 0).any():
        raise ValueError("Revenue and expenses cannot be negative.")

    data["profit"] = data["revenue"] - data["expenses"]

    total_revenue = float(data["revenue"].sum())
    total_expenses = float(data["expenses"].sum())
    net_profit = float(data["profit"].sum())

    profit_margin = (
        (net_profit / total_revenue) * 100
        if total_revenue > 0 else 0
    )

    monthly = (
        data.assign(month=data["date"].dt.to_period("M").astype(str))
        .groupby("month", as_index=False)
        .agg(
            revenue=("revenue", "sum"),
            expenses=("expenses", "sum"),
            profit=("profit", "sum")
        )
        .sort_values("month")
    )

    return {
        "total_revenue": round(total_revenue, 2),
        "total_expenses": round(total_expenses, 2),
        "net_profit": round(net_profit, 2),
        "profit_margin_percent": round(profit_margin, 2),
        "total_records": int(len(data)),
        "monthly_performance": monthly.to_dict(orient="records")
    }