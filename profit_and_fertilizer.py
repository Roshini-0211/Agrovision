def calculate_weather_profit(
    temperature: float, rainfall: float, humidity: float, soil_type: str
) -> dict:
    crops_db = [
        {
            "crop": "Turmeric",
            "yieldQtl": 22.0,
            "cost": 52000,
            "price": 5400,
            "water": "High (900mm)",
            "idealSoils": ["Black Cotton", "Loamy", "Red Soil"],
            "optTemp": (24, 34),
            "minRain": 90,
        },
        {
            "crop": "Soybean",
            "yieldQtl": 13.5,
            "cost": 17500,
            "price": 4890,
            "water": "Moderate (450mm)",
            "idealSoils": ["Black Cotton", "Loamy"],
            "optTemp": (24, 33),
            "minRain": 60,
        },
        {
            "crop": "Cotton",
            "yieldQtl": 11.0,
            "cost": 26000,
            "price": 7650,
            "water": "Moderate (600mm)",
            "idealSoils": ["Black Cotton", "Alluvial"],
            "optTemp": (25, 36),
            "minRain": 55,
        },
        {
            "crop": "Onion",
            "yieldQtl": 75.0,
            "cost": 34000,
            "price": 1120,
            "water": "Moderate (500mm)",
            "idealSoils": ["Loamy", "Red Soil", "Alluvial"],
            "optTemp": (18, 30),
            "minRain": 40,
        },
        {
            "crop": "Wheat",
            "yieldQtl": 19.5,
            "cost": 18500,
            "price": 2680,
            "water": "Low-Med (380mm)",
            "idealSoils": ["Alluvial", "Loamy", "Black Cotton"],
            "optTemp": (14, 26),
            "minRain": 25,
        },
        {
            "crop": "Tur / Arhar Dal",
            "yieldQtl": 9.5,
            "cost": 16000,
            "price": 8250,
            "water": "Low-Med (400mm)",
            "idealSoils": ["Black Cotton", "Red Soil"],
            "optTemp": (24, 35),
            "minRain": 50,
        },
    ]

    results = []
    for item in crops_db:
        gross = item["yieldQtl"] * item["price"]
        base_profit = gross - item["cost"]

        soil_adj = 4500 if soil_type in item["idealSoils"] else -1500
        t_min, t_max = item["optTemp"]
        temp_adj = 2500 if (t_min <= temperature <= t_max) else -3500
        rain_adj = 2000 if rainfall >= item["minRain"] else -4000

        net_profit = round(base_profit + soil_adj + temp_adj + rain_adj)
        results.append(
            {
                "crop": item["crop"],
                "yieldQtl": item["yieldQtl"],
                "cost": item["cost"],
                "projectedPrice": item["price"],
                "netProfit": net_profit,
                "water": item["water"],
            }
        )

    results.sort(key=lambda x: x["netProfit"], reverse=True)
    top_5 = results[:5]

    return {
        "topCrop": top_5[0]["crop"],
        "topNetProfit": top_5[0]["netProfit"],
        "recommendations": top_5,
    }


def calculate_fertilizer_dosage(
    crop: str,
    acres: float,
    soil_n: float | None = None,
    soil_p: float | None = None,
    soil_k: float | None = None,
) -> dict:
    # Standard bags per acre: Urea (45kg), DAP (50kg), MOP (50kg)
    rates = {
        "Wheat": {"urea": 2.2, "dap": 1.1, "mop": 0.6},
        "Rice": {"urea": 2.4, "dap": 1.1, "mop": 0.7},
        "Soybean": {"urea": 0.6, "dap": 1.3, "mop": 0.5},
        "Cotton": {"urea": 2.5, "dap": 1.2, "mop": 0.8},
        "Sugarcane": {"urea": 4.5, "dap": 2.0, "mop": 1.5},
        "Tomato": {"urea": 2.0, "dap": 1.5, "mop": 1.2},
        "Onion": {"urea": 1.8, "dap": 1.2, "mop": 1.0},
    }

    base = rates.get(crop, rates["Wheat"]).copy()

    if soil_n is not None and soil_n > 280:
        base["urea"] *= 0.85
    if soil_p is not None and soil_p > 22:
        base["dap"] *= 0.85
    if soil_k is not None and soil_k > 250:
        base["mop"] *= 0.85

    urea_bags = round(base["urea"] * acres, 1)
    dap_bags = round(base["dap"] * acres, 1)
    mop_bags = round(base["mop"] * acres, 1)

    total_cost = round((urea_bags * 266) + (dap_bags * 1350) + (mop_bags * 1700))

    return {
        "crop": crop,
        "acres": acres,
        "ureaBags45kg": urea_bags,
        "dapBags50kg": dap_bags,
        "mopBags50kg": mop_bags,
        "estimatedCostInr": total_cost,
    }