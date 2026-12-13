import pandas as pd
from pathlib import Path

# Project folder
BASE_DIR = Path(__file__).resolve().parent.parent

# Input and output files
INPUT_FILE = BASE_DIR / "datasets" / "superstore.csv"
OUTPUT_FILE = BASE_DIR / "datasets" / "superstore_business.csv"

print("Reading Superstore dataset...")

# Load original dataset
df = pd.read_csv(INPUT_FILE, encoding="latin1")

# Convert Order Date into date format
df["Order Date"] = pd.to_datetime(
    df["Order Date"],
    errors="coerce"
)

# Convert sales and profit into numbers
df["Sales"] = pd.to_numeric(df["Sales"], errors="coerce")
df["Profit"] = pd.to_numeric(df["Profit"], errors="coerce")

# Remove invalid records
df = df.dropna(subset=["Order Date", "Sales", "Profit"])

# Group transactions by month
monthly_data = df.groupby(
    df["Order Date"].dt.to_period("M")
).agg(
    revenue=("Sales", "sum"),
    net_profit=("Profit", "sum")
).reset_index()

# Calculate expenses
monthly_data["expenses"] = (
    monthly_data["revenue"] - monthly_data["net_profit"]
)

# Prepare final dataset
monthly_data["date"] = monthly_data["Order Date"].astype(str)

final_data = monthly_data[
    ["date", "revenue", "expenses"]
]

# Save converted dataset
final_data.to_csv(OUTPUT_FILE, index=False)

print("\nConversion completed successfully!")
print(f"Total monthly records: {len(final_data)}")
print(f"Saved to: {OUTPUT_FILE}")

print("\nFirst five records:")
print(final_data.head())