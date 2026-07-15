from pathlib import Path
import pandas as pd

# -----------------------------
# Locate dataset automatically
# -----------------------------
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "dataset" / "CMAPSSData" / "train_FD001.txt"

print("Looking for dataset at:")
print(DATA_PATH)

# Column names
columns = ["engine_id", "cycle", "op_setting_1", "op_setting_2", "op_setting_3"]

for i in range(1, 22):
    columns.append(f"sensor_{i}")

# Read dataset
df = pd.read_csv(
    DATA_PATH,
    sep=r"\s+",
    header=None,
    names=columns
)
# Calculate Remaining Useful Life (RUL)

max_cycle = df.groupby("engine_id")["cycle"].max().reset_index()
max_cycle.columns = ["engine_id", "max_cycle"]

df = df.merge(max_cycle, on="engine_id")

df["RUL"] = df["max_cycle"] - df["cycle"]

df.drop("max_cycle", axis=1, inplace=True)

print(df[["engine_id","cycle","RUL"]].head())

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
import joblib

# Features
X = df.drop(["engine_id", "cycle", "RUL"], axis=1)

# Target
y = df["RUL"]

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)

# Train model
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)

# Evaluate
mae = mean_absolute_error(y_test, predictions)

print("MAE:", mae)

# Save model
joblib.dump(model, "../models/model.pkl")

print("✅ Model Saved Successfully!")

print("\n✅ Dataset Loaded Successfully!")
print(df.head())
print("\nShape:", df.shape)
print("\nNumber of Engines:", df["engine_id"].nunique())