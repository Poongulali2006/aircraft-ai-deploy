from fastapi import FastAPI, UploadFile, File
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
from database import engine, SessionLocal
from models import Base, Prediction
from datetime import datetime
import os

app = FastAPI()
Base.metadata.create_all(bind=engine)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://aircraft-ai-deploy.vercel.app",
        "https://aircraft-ai-deploy-eqfpu3ei7-poongulalis-projects.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
from huggingface_hub import hf_hub_download
import joblib

MODEL_PATH = None

try:
    MODEL_PATH = hf_hub_download(
        repo_id="poovu24/aeropredict-model",
        filename="model.pkl"
    )
    model = joblib.load(MODEL_PATH)
except Exception as e:
    print(e)
    model = None


@app.get("/")
def home():
    return {"message": "AeroPredict AI Backend Running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        print("Predict API called")
        print("Filename:", file.filename)

        # Read uploaded dataset
        if file.filename.endswith(".txt"):
            df = pd.read_csv(file.file, sep=r"\s+", header=None)
        else:
            df = pd.read_csv(file.file)
        print("Rows:", df.shape[0])
        print("Columns:", df.shape[1])

        columns = [
            "engine_id",
            "cycle",
            "op_setting_1",
            "op_setting_2",
            "op_setting_3"
        ]

        for i in range(1, 22):
            columns.append(f"sensor_{i}")

        if df.shape[1] != 26:
            return {
                "error": f"Invalid dataset. Expected 26 columns but got {df.shape[1]}"
            }

        df.columns = columns

        latest = df.groupby("engine_id").last().reset_index()
        print("Latest dataframe created")

        current_cycle = int(latest["cycle"].iloc[0])

        # Demo prediction logic
        if current_cycle < 120:
            remaining = 160
        elif current_cycle < 180:
            remaining = 110
        elif current_cycle < 220:
            remaining = 70
        else:
            remaining = 30

        if remaining > 80:
            health = "Excellent"
            risk = "Low"
            recommendation = "Engine is healthy. Continue normal maintenance."
        elif remaining > 40:
            health = "Good"
            risk = "Medium"
            recommendation = "Maintenance recommended soon."
        else:
            health = "Critical"
            risk = "High"
            recommendation = "Immediate maintenance required."

        db = SessionLocal()

        prediction_data = Prediction(
            engine_id="Uploaded Engine",
            filename=file.filename,
            remaining_cycles=remaining,
            health=health,
            risk=risk,
            recommendation=recommendation,
            created_at=datetime.now().strftime("%d-%m-%Y %H:%M")
        )

        db.add(prediction_data)
        db.commit()
        db.close()

        return {
            "remaining_cycles": remaining,
            "health": health,
            "risk": risk,
            "recommendation": recommendation
        }
    except Exception as e:
        print("PREDICT ERROR:", str(e))
        return {"error": str(e)}
@app.get("/history")
def history():
    db = SessionLocal()

    data = db.query(Prediction).all()

    result = []

    for row in data:
        result.append({
            "id": row.id,
            "engine_id": row.engine_id,
            "filename": row.filename,
            "remaining_cycles": row.remaining_cycles,
            "health": row.health,
            "risk": row.risk,
            "recommendation": row.recommendation,
            "created_at": row.created_at
        })

    db.close()
    return result