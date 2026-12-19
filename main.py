from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from chatbot_engine import generate_agrobot_reply
from disease_detector import analyze_leaf_image
from profit_and_fertilizer import calculate_fertilizer_dosage, calculate_weather_profit

app = FastAPI(title="Agro AI Python 3.14 ML & Advisory Engine", version="1.0.0")

# Enable CORS so frontend (port 5500 / localhost) can communicate with FastAPI (port 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class WeatherProfitRequest(BaseModel):
    temperature: float = 29.0
    rainfall: float = 120.0
    humidity: float = 68.0
    soil_type: str = "Black Cotton"


class FertilizerRequest(BaseModel):
    crop: str = "Wheat"
    acres: float = 4.0
    soil_n: float | None = None
    soil_p: float | None = None
    soil_k: float | None = None


@app.get("/")
def health_check():
    return {
        "status": "online",
        "service": "Agro AI Python 3.14 FastAPI Engine",
        "endpoints": [
            "/api/ai/chat",
            "/api/ai/detect-disease",
            "/api/ai/weather-profit",
            "/api/ai/fertilizer",
        ],
    }


@app.post("/api/ai/chat")
async def agrobot_chat(
    message: str = Form(""),
    language: str = Form("en"),
    district: str = Form("Pune"),
    soil_type: str = Form("Black Cotton"),
    image: UploadFile | None = File(None),
):
    diagnosis = None
    if image is not None:
        raw_bytes = await image.read()
        if raw_bytes:
            diagnosis = analyze_leaf_image(
                crop="Crop", image_bytes=raw_bytes, district=district
            )

    reply = generate_agrobot_reply(
        message=message,
        language=language,
        district=district,
        soil_type=soil_type,
        image_diagnosis=diagnosis,
    )
    return {"reply": reply, "diagnosis": diagnosis}


@app.post("/api/ai/detect-disease")
async def detect_disease(
    crop: str = Form("Tomato"),
    district: str = Form("Pune"),
    file: UploadFile | None = File(None),
):
    raw_bytes = await file.read() if file is not None else None
    img_bytes = raw_bytes if raw_bytes else None
    return analyze_leaf_image(crop=crop, image_bytes=img_bytes, district=district)


@app.post("/api/ai/weather-profit")
def weather_profit(req: WeatherProfitRequest):
    return calculate_weather_profit(
        temperature=req.temperature,
        rainfall=req.rainfall,
        humidity=req.humidity,
        soil_type=req.soil_type,
    )


@app.post("/api/ai/fertilizer")
def fertilizer_calculator(req: FertilizerRequest):
    return calculate_fertilizer_dosage(
        crop=req.crop,
        acres=req.acres,
        soil_n=req.soil_n,
        soil_p=req.soil_p,
        soil_k=req.soil_k,
    )