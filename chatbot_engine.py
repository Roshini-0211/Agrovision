def generate_agrobot_reply(
    message: str,
    language: str = "en",
    district: str = "Pune",
    soil_type: str = "Black Cotton",
    image_diagnosis: dict | None = None,
) -> str:
    msg = (message or "").lower().strip()

    # 1. If a leaf image was attached inside the chat
    if image_diagnosis:
        disease = image_diagnosis["diseaseName"]
        conf = image_diagnosis["confidence"]
        sev = image_diagnosis["severity"]
        organic = image_diagnosis["organicCure"]
        chem = image_diagnosis["chemicalTreatment"]

        if language == "hi":
            return (
                f"पत्ती की जांच पूरी हुई: **{disease}** ({conf}% सटीकता, गंभीरता {sev}%)। "
                f"जैविक उपचार: {organic} | रासायनिक छिड़काव: {chem}"
            )
        if language == "mr":
            return (
                f"पानाची तपासणी पूर्ण झाली: **{disease}** ({conf}% अचूकता, तीव्रता {sev}%)। "
                f"सेंद्रिय उपाय: {organic} | रासायनिक फवारणी: {chem}"
            )
        return (
            f"Leaf Scan Diagnosis: **{disease}** (Confidence: {conf}%, Severity: {sev}%). "
            f"Organic Cure: {organic} | Chemical Spray: {chem}"
        )

    # 2. Weather & Highest Profit Crop Intent
    if any(k in msg for k in ["profit", "weather", "best crop", "earn", "लाभ", "नफा", "मौसम", "हवामान"]):
        if language == "hi":
            return (
                f"{district} की {soil_type} मिट्टी और वर्तमान मौसम के अनुसार **सोयाबीन (₹48,500/एकड़ शुद्ध लाभ)** "
                f"और **हल्दी (₹64,000/एकड़)** सबसे अधिक लाभ देने वाली फसलें हैं। विस्तृत ग्राफ के लिए 'मौसम आधारित लाभ सलाहकार' खोलें।"
            )
        if language == "mr":
            return (
                f"{district} मधील {soil_type} माती आणि सध्याच्या हवामानानुसार **सोयाबीन (₹48,500/एकर निव्वळ नफा)** "
                f"आणि **हळद (₹64,000/एकर)** सर्वाधिक नफा देणारी पिके आहेत. सविस्तर आलेखासाठी 'हवामान आधारित नफा सल्लागार' उघडा."
            )
        return (
            f"For {soil_type} soil in {district}, **Soybean (₹48,500/acre net profit)** and **Turmeric (₹64,000/acre)** "
            f"offer the highest projected returns right now. Open 'Weather Profit Advisor' for the 5-crop comparison chart."
        )

    # 3. Mandi Prices & Govt MSP Intent
    if any(k in msg for k in ["price", "mandi", "msp", "rate", "soybean", "wheat", "भाव", "बाजारभाव", "मंडी"]):
        if language == "hi":
            return (
                "आज के प्रमुख मंडी भाव: गेहूं (लोकवन) ₹2,680/क्विंटल (MSP ₹2,425 से ऊपर), "
                "सोयाबीन ₹4,890/क्विंटल, कपास ₹7,650/क्विंटल और तूर दाल ₹8,250/क्विंटल। कुल 14 फसलें लाइव ट्रैक की जा रही हैं।"
            )
        if language == "mr":
            return (
                "आजचे प्रमुख बाजारभाव: गहू (लोकवन) ₹2,680/क्विंटल (MSP ₹2,425 पेक्षा जास्त), "
                "सोयाबीन ₹4,890/क्विंटल, कापूस ₹7,650/क्विंटल आणि तूर ₹8,250/क्विंटल. एकूण 14 पिकांचे दर लाइव्ह उपलब्ध आहेत."
            )
        return (
            "Live Mandi Rates: Wheat (Lokwan) is ₹2,680/Quintal (Above Govt MSP ₹2,425), "
            "Soybean is ₹4,890/Quintal, Cotton is ₹7,650/Quintal, and Tur Dal is ₹8,250/Quintal across 14 tracked crops."
        )

    # 4. Crop Disease & Treatment Intent
    if any(k in msg for k in ["blight", "disease", "fungus", "pest", "leaf", "cure", "रोग", "कीड", "पत्ती"]):
        if language == "hi":
            return (
                "झुलसा (Early Blight) या फफूंद रोग के लिए जैविक रूप से नीम तेल (1500 ppm) 3 मिली/लीटर पानी में छिड़कें, "
                "या मैन्कोजेब 75% WP @ 2.5 ग्राम/लीटर का उपयोग करें। आप इस चैट में पत्ती की फोटो भी भेज सकते हैं।"
            )
        if language == "mr":
            return (
                "करपा (Early Blight) किंवा बुरशीजन्य रोगासाठी सेंद्रिय उपाय म्हणून निंबोळी तेल (1500 ppm) 3 मिली/लिटर पाण्यात फवारावे, "
                "किंवा मॅन्कोझेब 75% WP @ 2.5 ग्रॅम/लिटर वापरावे. तुम्ही या चॅटमध्ये पानाचा फोटो देखील जोडू शकता."
            )
        return (
            "For Leaf Blight or Fungal Spot, spray Neem Oil (1500 ppm) @ 3 ml/L for organic control, "
            "or Mancozeb 75% WP @ 2.5 g/L water. You can also attach a leaf photo right here in chat for instant diagnosis."
        )

    # 5. Soil & Fertilizer Dosage Intent
    if any(k in msg for k in ["fertilizer", "urea", "dap", "mop", "npk", "soil", "खाद", "खत", "यूरिया"]):
        return (
            "For balanced NPK nutrition, apply DAP and MOP as a basal dose during sowing, and split Urea into 2–3 top dressings. "
            "Open 'Soil & Fertilizer Calculator' to get exact 45kg/50kg bag counts for your acreage."
        )

    # 6. Govt Schemes & Insurance Intent
    if any(k in msg for k in ["scheme", "pm-kisan", "pmfby", "insurance", "loan", "kcc", "योजना", "विमा", "बीमा"]):
        return (
            "Key active schemes: 1) PM-KISAN (₹6,000/year direct benefit), 2) PMFBY Crop Insurance (1.5%–2% premium), "
            "and 3) Kisan Credit Card (4% subsidized crop loan). Use the 3-Click Eligibility Checker in 'Govt Schemes & Insurance'."
        )

    # 7. Default Multilingual Greeting
    if language == "hi":
        return (
            f"नमस्ते किसान भाई! मैं AgroBot हूँ। आपकी {soil_type} मिट्टी ({district}) के लिए मंडी भाव, "
            f"फसल रोग की पहचान, खाद की मात्रा या सरकारी योजनाओं के बारे में मुझसे पूछें।"
        )
    if language == "mr":
        return (
            f"नमस्कार शेतकरी मित्र! मी AgroBot आहे. तुमच्या {soil_type} जमिनीसाठी ({district}) बाजारभाव, "
            f"पीक रोग तपासणी, खत मात्रा किंवा सरकारी योजनांबद्दल मला प्रश्न विचारा."
        )
    return (
        f"Namaste! I am AgroBot. Ask me about live mandi prices vs MSP, leaf disease diagnosis (with photo upload), "
        f"weather-based profitable crops for {soil_type} soil in {district}, fertilizer bags, or government schemes."
    )