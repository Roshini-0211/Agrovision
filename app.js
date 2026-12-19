/* ==========================================================================
   AGRO AI — COMPLETE FRONTEND CONTROLLER
   Connects to Java 25 Backend (:8080) & Python FastAPI Backend (:8000)
   with Seamless Offline/Local Fallback Support
   ========================================================================== */

const JAVA_API_BASE = "http://localhost:8080/api";
const PYTHON_API_BASE = "http://localhost:8000/api/ai";

// --------------------------------------------------------------------------
// 1. MULTILANGUAGE DICTIONARY (ENGLISH, HINDI, MARATHI)
// --------------------------------------------------------------------------
const I18N = {
  en: {
    app_subtitle: "Smart Kisan Companion",
    sunlight_mode: "Sunlight Mode",
    logout: "Logout",
    nav_open_page: "Open Page (Dashboard)",
    nav_chatbot: "AI Chatbot (AgroBot)",
    nav_disease: "Disease Detector & Graphs",
    nav_prices: "Crop Count & Mandi Prices",
    nav_weather: "Weather Profit Advisor",
    nav_fertilizer: "Soil & Fertilizer Calculator",
    nav_schemes: "Govt Schemes & Insurance",
    nav_help: "Help Menu (Step-by-Step)",
    nav_settings: "Settings & Language",
    voice_ready: "Voice Assistant Ready",
    voice_hint: "Tap mic & say 'Open crop prices' or ask any farming question.",
    speak_now: "Speak Now",
    kpi_crops: "Total Crops Tracked",
    kpi_profit_crop: "Highest Profit Crop Now",
    kpi_weather: "Today's Weather Summary",
    kpi_bot_status: "AgroBot & Mic Status",
    open_page_title: "🏡 Farmer Open Page — Complete Farm Control Center",
    open_page_desc: "Tap any module card below or use the microphone button at the bottom-right for hands-free navigation."
  },
  hi: {
    app_subtitle: "स्मार्ट किसान सहायक",
    sunlight_mode: "धूप मोड",
    logout: "लॉग आउट",
    nav_open_page: "ओपन पेज (डैशबोर्ड)",
    nav_chatbot: "एआई चैटबॉट (AgroBot)",
    nav_disease: "रोग पहचान और ग्राफ",
    nav_prices: "फसल संख्या और मंडी भाव",
    nav_weather: "मौसम आधारित लाभ सलाहकार",
    nav_fertilizer: "मिट्टी और खाद कैलकुलेटर",
    nav_schemes: "सरकारी योजनाएं और बीमा",
    nav_help: "सहायता मेनू (स्टेप-बाय-स्टेप)",
    nav_settings: "सेटिंग्स और भाषा",
    voice_ready: "वॉइस असिस्टेंट तैयार है",
    voice_hint: "माइक दबाएं और बोलें 'मंडी भाव खोलो' या कोई भी खेती का सवाल पूछें।",
    speak_now: "अभी बोलें",
    kpi_crops: "कुल ट्रैक की गई फसलें",
    kpi_profit_crop: "अभी सबसे अधिक लाभ वाली फसल",
    kpi_weather: "आज का मौसम सारांश",
    kpi_bot_status: "AgroBot और माइक स्थिति",
    open_page_title: "🏡 किसान ओपन पेज — संपूर्ण खेती नियंत्रण केंद्र",
    open_page_desc: "नीचे किसी भी कार्ड पर टैप करें या हैंड्स-फ्री नेविगेशन के लिए नीचे दाईं ओर माइक बटन दबाएं।"
  },
  mr: {
    app_subtitle: "स्मार्ट शेतकरी सहाय्यक",
    sunlight_mode: "सूर्यप्रकाश मोड",
    logout: "लॉग आउट",
    nav_open_page: "ओपन पेज (डॅशबोर्ड)",
    nav_chatbot: "एआय चॅटबॉट (AgroBot)",
    nav_disease: "पीक रोग तपासणी आणि आलेख",
    nav_prices: "पीक संख्या आणि बाजारभाव",
    nav_weather: "हवामान आधारित नफा सल्लागार",
    nav_fertilizer: "माती आणि खत कॅल्क्युलेटर",
    nav_schemes: "सरकारी योजना आणि पीक विमा",
    nav_help: "मदत मेनू (टप्प्याटप्प्याने)",
    nav_settings: "सेटिंग्ज आणि भाषा",
    voice_ready: "व्हॉइस असिस्टंट तयार आहे",
    voice_hint: "माइक दाबा आणि बोला 'बाजारभाव उघडा' किंवा शेतीचा कोणताही प्रश्न विचारा.",
    speak_now: "आता बोला",
    kpi_crops: "एकूण नोंदवलेली पिके",
    kpi_profit_crop: "सध्या सर्वाधिक नफा देणारे पीक",
    kpi_weather: "आजचा हवामान अंदाज",
    kpi_bot_status: "AgroBot आणि माइक स्थिती",
    open_page_title: "🏡 शेतकरी ओपन पेज — संपूर्ण शेती नियंत्रण केंद्र",
    open_page_desc: "खालील कोणत्याही कार्डवर टॅप करा किंवा आवाजाने वापरण्यासाठी उजव्या कोपऱ्यातील माइक बटण दाबा."
  }
};

// --------------------------------------------------------------------------
// 2. SEED / FALLBACK DATASETS (SYNCED WITH MYSQL SCHEMA)
// --------------------------------------------------------------------------
let cropPricesData = [
  { id: 1, cropName: "Soybean", category: "Cash Crops", mandiName: "Latur APMC", currentPrice: 4890, mspPrice: 4892, trend: -2 },
  { id: 2, cropName: "Wheat (Lokwan)", category: "Cereals", mandiName: "Indore Mandi", currentPrice: 2680, mspPrice: 2425, trend: 45 },
  { id: 3, cropName: "Cotton (Long Staple)", category: "Cash Crops", mandiName: "Akola APMC", currentPrice: 7650, mspPrice: 7521, trend: 80 },
  { id: 4, cropName: "Tur / Arhar Dal", category: "Pulses", mandiName: "Kalaburagi Mandi", currentPrice: 8250, mspPrice: 7550, trend: 110 },
  { id: 5, cropName: "Onion (Red)", category: "Vegetables", mandiName: "Lasalgaon APMC", currentPrice: 2450, mspPrice: 1800, trend: 95 },
  { id: 6, cropName: "Tomato (Hybrid)", category: "Vegetables", mandiName: "Kolar APMC", currentPrice: 2100, mspPrice: 1500, trend: -40 },
  { id: 7, cropName: "Rice / Paddy (Common)", category: "Cereals", mandiName: "Karnal Mandi", currentPrice: 2410, mspPrice: 2300, trend: 25 },
  { id: 8, cropName: "Chana (Gram)", category: "Pulses", mandiName: "Bikaner Mandi", currentPrice: 5890, mspPrice: 5650, trend: 35 },
  { id: 9, cropName: "Maize (Kharif)", category: "Cereals", mandiName: "Davangere APMC", currentPrice: 2290, mspPrice: 2225, trend: 15 },
  { id: 10, cropName: "Groundnut", category: "Cash Crops", mandiName: "Rajkot APMC", currentPrice: 6850, mspPrice: 6783, trend: 50 },
  { id: 11, cropName: "Potato (Jyoti)", category: "Vegetables", mandiName: "Agra Mandi", currentPrice: 1620, mspPrice: 1400, trend: 20 },
  { id: 12, cropName: "Moong (Green Gram)", category: "Pulses", mandiName: "Merta Mandi", currentPrice: 8550, mspPrice: 8682, trend: -30 },
  { id: 13, cropName: "Jowar (Maldandi)", category: "Cereals", mandiName: "Solapur APMC", currentPrice: 3540, mspPrice: 3421, trend: 40 },
  { id: 14, cropName: "Turmeric (Finger)", category: "Cash Crops", mandiName: "Sangli APMC", currentPrice: 13800, mspPrice: 11500, trend: 210 }
];

const govtSchemesFullData = [
  {
    id: "pm-kisan",
    icon: "💰",
    category: "income",
    ownerOnly: true,
    name: "PM-KISAN Samman Nidhi",
    benefit: "₹6,000 per year in 3 equal installments of ₹2,000 directly into Aadhaar-linked bank account.",
    docs: [
      "Aadhaar Card (with linked mobile number for OTP e-KYC)",
      "Land Ownership Record (7/12 extract / Khasra / Khatauni)",
      "Aadhaar-seeded Bank Account Passbook & IFSC"
    ],
    portalUrl: "https://pmkisan.gov.in/",
    portalLabel: "pmkisan.gov.in",
    helpline: "155261 / 1800-115-526"
  },
  {
    id: "pmfby",
    icon: "🛡️",
    category: "insurance",
    ownerOnly: false,
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    benefit: "Comprehensive crop insurance against drought, flood, hailstorm & post-harvest losses at 1.5%–2% premium.",
    docs: [
      "Aadhaar Card & Bank Account Details",
      "Land Record (7/12) or Registered Tenancy Agreement",
      "Sowing Certificate from Gram Panchayat / Patwari"
    ],
    portalUrl: "https://pmfby.gov.in/",
    portalLabel: "pmfby.gov.in",
    helpline: "14447 (Krishi Rakshak)"
  },
  {
    id: "kcc",
    icon: "💳",
    category: "loan",
    ownerOnly: false,
    name: "Kisan Credit Card (KCC)",
    benefit: "Short-term crop loans up to ₹3 Lakh at subsidized 4% effective annual interest rate.",
    docs: [
      "Aadhaar Card, PAN Card & Voter ID",
      "Certified Landholding / Cropping Pattern Record",
      "2 Passport-size Photographs"
    ],
    portalUrl: "https://fasalrin.gov.in/",
    portalLabel: "fasalrin.gov.in",
    helpline: "Nearest Cooperative / Commercial Bank"
  },
  {
    id: "shc",
    icon: "🌱",
    category: "soil",
    ownerOnly: false,
    name: "Soil Health Card Scheme",
    benefit: "Free laboratory testing of 12 soil parameters (N, P, K, pH, Micronutrients) every 2 years.",
    docs: [
      "Aadhaar Card & Mobile Number",
      "Farm Survey / Khasra Number"
    ],
    portalUrl: "https://soilhealth.dac.gov.in/",
    portalLabel: "soilhealth.dac.gov.in",
    helpline: "District Krishi Vigyan Kendra (KVK)"
  },
  {
    id: "pmksy",
    icon: "💧",
    category: "irrigation",
    ownerOnly: true,
    name: "PM Krishi Sinchayee Yojana (Per Drop More Crop)",
    benefit: "45% to 55% government subsidy on Drip and Sprinkler micro-irrigation systems.",
    docs: [
      "7/12 Extract & 8A Land Certificate",
      "Aadhaar Card & Bank Passbook",
      "Quotation from Government-Registered Drip Dealer"
    ],
    portalUrl: "https://pmksy.gov.in/",
    portalLabel: "pmksy.gov.in",
    helpline: "State Agriculture / Horticulture Office"
  }
];

const helpGuidesData = [
  {
    title: "1. How to Register & Login",
    steps: [
      "Open the Agro AI portal and select 'New Farmer Register' if you are visiting for the first time.",
      "Enter your Full Name, unique Mobile Number or Email, State, District/Village, Land Area in Acres, Primary Soil Type, and Preferred Language.",
      "Click 'Complete Registration & Open Page' to automatically save your farmer profile and launch the main dashboard.",
      "For returning visits, enter your Mobile/Email and Password on the Login tab or click 'Instant Demo Login'."
    ]
  },
  {
    title: "2. How to Use AgroBot (AI Chatbot) via Text, Voice & Camera",
    steps: [
      "Click 'AI Chatbot (AgroBot)' in the sidebar or tap the floating robot button at the bottom-right corner.",
      "Type your farming question or tap one of the quick-suggestion chips for instant answers.",
      "Tap the microphone icon (🎙️) inside the chat bar to speak your question in English, Hindi, or Marathi.",
      "Tap the camera icon (📷) to capture a live leaf photo (with front/back flip support) or attach a file inside chat for immediate disease diagnosis, and click '🔊 Read Aloud' to hear any reply."
    ]
  },
  {
    title: "3. How to Use the Farmer Disease Detector & Read Graphs",
    steps: [
      "Open 'Disease Detector & Graphs' from the sidebar menu and select your crop name from the dropdown.",
      "Click 'Open Live Camera' to capture a leaf directly with your front/back camera or click the upload box to select a daylight photo.",
      "Click 'Analyze Disease & Generate Graphs' to view the Disease Name, AI Confidence %, Organic Cure, and Chemical Spray Dosage.",
      "Inspect Graph 1 (Doughnut Chart) to compare the percentage of Infected Leaf Area vs Healthy Tissue and AI Confidence.",
      "Inspect Graph 2 (6-Month Line Chart) to track seasonal regional outbreak risk in your district before planning sprays."
    ]
  },
  {
    title: "4. How to Check Crop Count, Mandi Prices & Calculate Harvest Earnings",
    steps: [
      "Navigate to 'Crop Count & Mandi Prices' to view the live 'Total Crops Listed' counter badge at the top-right.",
      "Use the search box or category dropdown (Cereals, Pulses, Cash Crops, Vegetables) to filter mandi rates.",
      "Compare Current Mandi Price against Govt MSP using the green 'Above MSP' and red 'Below MSP' badges.",
      "Scroll to the 'Interactive Harvest Earnings Calculator', choose your crop and harvested Quintals to see Gross Revenue and Net Profit."
    ]
  },
  {
    title: "5. How to Find the Most Profitable Crop in Weather Advisor",
    steps: [
      "Open 'Weather Profit Advisor' where your registered Soil Type is automatically pre-selected.",
      "Enter or adjust Temperature (°C), Expected Rainfall (mm), and Humidity (%) for your upcoming season.",
      "Click 'Calculate Most Profitable Crops' to highlight the #1 highest-profit crop banner at the top.",
      "Compare Net Profit (₹/Acre) visually in the Bar Chart and inspect yield, cost, and water requirements in the table."
    ]
  },
  {
    title: "6. How to Use the Fertilizer Calculator & Govt Schemes Hub",
    steps: [
      "Open 'Soil & Fertilizer Calculator', pick your crop and farm acreage (plus optional Soil N-P-K values).",
      "Click 'Calculate Fertilizer Bags & Cost' to get exact Urea (45kg), DAP (50kg), and MOP (50kg) bag counts and total cost.",
      "Open 'Govt Schemes & Insurance' to browse PM-KISAN, PMFBY, KCC, and micro-irrigation subsidies.",
      "Use the '3-Click Scheme Eligibility Checker' at the top of the schemes page to find schemes matched to your farm status."
    ]
  },
  {
    title: "7. How to Use the Microphone Voice Assistant & Change Language",
    steps: [
      "Tap the green floating Microphone button (🎙️) at the bottom-right corner on any screen.",
      "Speak voice commands like 'Open disease detector', 'Open crop prices', 'Open weather profit', or 'Open help'.",
      "To switch between English, हिंदी, and मराठी, use the top-right language dropdown or open 'Settings & Language'.",
      "Use the '☀️ Sunlight Mode' button in the top header for high-contrast visibility when working outdoors in bright sunlight."
    ]
  }
];

let severityChartInstance = null;
let trendChartInstance = null;
let weatherChartInstance = null;
let selectedChatImageFile = null;
let chatMediaStream = null;
let diseaseMediaStream = null;
let capturedCameraBlob = null;
let diseaseFacingMode = "environment"; // "environment" = Back Camera, "user" = Front Camera
let chatFacingMode = "environment";

// --------------------------------------------------------------------------
// 3. AUTHENTICATION LOGIC (index.html)
// --------------------------------------------------------------------------
function toggleAuthTab(mode) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  if (!loginForm) return;

  hideAuthAlert();
  if (mode === "login") {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
  } else {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
  }
}

function showAuthAlert(msg, isSuccess = false) {
  const box = document.getElementById("authAlert");
  if (!box) return;
  box.textContent = msg;
  box.classList.remove("hidden", "success");
  if (isSuccess) box.classList.add("success");
}

function hideAuthAlert() {
  const box = document.getElementById("authAlert");
  if (box) box.classList.add("hidden");
}

function switchAuthLanguage(lang) {
  localStorage.setItem("agro_lang", lang);
  const regLang = document.getElementById("regLanguage");
  if (regLang) regLang.value = lang;
}

async function handleRegister(event) {
  event.preventDefault();
  const payload = {
    fullName: document.getElementById("regName").value.trim(),
    identifier: document.getElementById("regIdentifier").value.trim(),
    state: document.getElementById("regState").value,
    district: document.getElementById("regDistrict").value.trim(),
    landArea: parseFloat(document.getElementById("regLandArea").value) || 2.0,
    soilType: document.getElementById("regSoilType").value,
    preferredLanguage: document.getElementById("regLanguage").value,
    password: document.getElementById("regPassword").value
  };

  try {
    const res = await fetch(`${JAVA_API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Backend registration unavailable");
    const data = await res.json();
    saveUserSessionAndRedirect(data);
  } catch (err) {
    const localUsers = JSON.parse(localStorage.getItem("agro_registered_users") || "[]");
    const newUser = { id: Date.now(), token: "local-jwt-token", ...payload };
    localUsers.push(newUser);
    localStorage.setItem("agro_registered_users", JSON.stringify(localUsers));
    saveUserSessionAndRedirect(newUser);
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch(`${JAVA_API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || "Invalid credentials");
    }
    const data = await res.json();
    saveUserSessionAndRedirect(data);
  } catch (err) {
    const localUsers = JSON.parse(localStorage.getItem("agro_registered_users") || "[]");
    const found = localUsers.find(u => u.identifier === identifier && u.password === password);
    if (found) {
      saveUserSessionAndRedirect(found);
    } else {
      showAuthAlert("Invalid credentials or backend offline. Please register a new account or start the backend.");
    }
  }
}

function saveUserSessionAndRedirect(user) {
  localStorage.setItem("agro_current_user", JSON.stringify(user));
  localStorage.setItem("agro_lang", user.preferredLanguage || "en");
  showAuthAlert("Login successful! Opening your Agro AI Dashboard...", true);
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 400);
}

function logoutFarmer() {
  stopDiseaseCamera();
  stopChatCamera();
  localStorage.removeItem("agro_current_user");
  window.location.href = "index.html";
}

// --------------------------------------------------------------------------
// 4. DASHBOARD INITIALIZATION (dashboard.html)
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.classList.contains("dashboard-body")) return;

  let user = JSON.parse(localStorage.getItem("agro_current_user"));
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  populateFarmerContext(user);
  const savedLang = user.preferredLanguage || localStorage.getItem("agro_lang") || "en";
  changeAppLanguage(savedLang, false);

  loadCropPricesFromBackend();
  initDiseaseCharts([34, 66, 94.2], [12, 18, 25, 38, 44, 34]);
  predictWeatherProfit();
  calculateFertilizerBags();
  renderGovtSchemes();
  renderHelpGuides();
});

function populateFarmerContext(user) {
  document.getElementById("hdrFarmerName").textContent = user.fullName;
  document.getElementById("hdrDistrict").textContent = `${user.district}, ${user.state || "India"}`;
  document.getElementById("hdrSoilType").textContent = user.soilType;
  document.getElementById("hdrLandArea").textContent = user.landArea;

  document.getElementById("wpSoil").value = user.soilType || "Black Cotton";
  document.getElementById("fertAcres").value = user.landArea || 4.0;
  document.getElementById("setFullName").value = user.fullName;
  document.getElementById("setDistrict").value = user.district;
  document.getElementById("setLandArea").value = user.landArea;
  document.getElementById("setSoilType").value = user.soilType || "Black Cotton";
}

function navigateTo(sectionId) {
  stopDiseaseCamera();
  stopChatCamera();

  document.querySelectorAll(".content-section").forEach(sec => sec.classList.add("hidden"));
  const target = document.getElementById(sectionId);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-section") === sectionId);
  });

  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

function toggleHighContrast() {
  document.body.classList.toggle("high-contrast");
}

// --------------------------------------------------------------------------
// 5. MULTILANGUAGE SWITCHING & PROFILE UPDATE
// --------------------------------------------------------------------------
async function changeAppLanguage(lang, persist = true) {
  localStorage.setItem("agro_lang", lang);
  const topSel = document.getElementById("topLangSelect");
  const setSel = document.getElementById("settingsLangSelect");
  if (topSel) topSel.value = lang;
  if (setSel) setSel.value = lang;

  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  if (persist) {
    const user = JSON.parse(localStorage.getItem("agro_current_user"));
    if (user) {
      user.preferredLanguage = lang;
      localStorage.setItem("agro_current_user", JSON.stringify(user));
      fetch(`${JAVA_API_BASE}/users/${user.id}/language`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: lang })
      }).catch(() => {});
    }
  }
}

function saveFarmerSettings(event) {
  event.preventDefault();
  const user = JSON.parse(localStorage.getItem("agro_current_user"));
  if (!user) return;

  user.fullName = document.getElementById("setFullName").value.trim();
  user.district = document.getElementById("setDistrict").value.trim();
  user.landArea = parseFloat(document.getElementById("setLandArea").value) || 2.0;
  user.soilType = document.getElementById("setSoilType").value;

  localStorage.setItem("agro_current_user", JSON.stringify(user));
  populateFarmerContext(user);
  alert("Farmer profile updated successfully!");
}

// --------------------------------------------------------------------------
// 6. AI CHATBOT (AGROBOT — TEXT + VOICE + FRONT/BACK CAMERA + TTS READ ALOUD)
// --------------------------------------------------------------------------
function sendSuggestionChip(text) {
  document.getElementById("chatInput").value = text;
  handleChatSubmit(new Event("submit"));
}

function handleChatImageSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  stopChatCamera();
  selectedChatImageFile = file;
  document.getElementById("chatAttachedFileName").textContent = `🌿 Attached: ${file.name}`;
  document.getElementById("chatImagePreviewBar").classList.remove("hidden");
}

async function startChatCamera() {
  const video = document.getElementById("chatCameraVideo");
  const container = document.getElementById("chatCameraContainer");

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Camera API is not available. Ensure you are running on http://localhost or HTTPS.");
    return;
  }

  // Stop existing stream before opening/flipping front & back cameras
  if (chatMediaStream) {
    chatMediaStream.getTracks().forEach(track => track.stop());
    chatMediaStream = null;
  }

  try {
    chatMediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: chatFacingMode } },
      audio: false
    });
    video.srcObject = chatMediaStream;
    container.classList.remove("hidden");
  } catch (err) {
    console.error("Chat Camera Error:", err);
    alert(`Could not access camera (${err.name}). Please allow camera permission in your browser.`);
  }
}

function switchChatCamera() {
  chatFacingMode = chatFacingMode === "environment" ? "user" : "environment";
  startChatCamera();
}

function captureChatCameraPhoto() {
  const video = document.getElementById("chatCameraVideo");
  const canvas = document.getElementById("chatCameraCanvas");
  if (!video || !video.videoWidth) return;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  canvas.toBlob(blob => {
    if (!blob) return;
    selectedChatImageFile = new File([blob], "chat-camera-leaf.jpg", { type: "image/jpeg" });
    document.getElementById("chatAttachedFileName").textContent = "📸 Captured: chat-camera-leaf.jpg";
    document.getElementById("chatImagePreviewBar").classList.remove("hidden");
    const fileInput = document.getElementById("chatImageInput");
    if (fileInput) fileInput.value = "";
  }, "image/jpeg", 0.9);

  stopChatCamera();
}

function stopChatCamera() {
  if (chatMediaStream) {
    chatMediaStream.getTracks().forEach(track => track.stop());
    chatMediaStream = null;
  }
  const container = document.getElementById("chatCameraContainer");
  if (container) container.classList.add("hidden");
}

function clearChatImage() {
  selectedChatImageFile = null;
  const fileInput = document.getElementById("chatImageInput");
  if (fileInput) fileInput.value = "";
  document.getElementById("chatImagePreviewBar").classList.add("hidden");
}

async function handleChatSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  if (!message && !selectedChatImageFile) return;

  const user = JSON.parse(localStorage.getItem("agro_current_user")) || {};
  const lang = localStorage.getItem("agro_lang") || "en";

  const userDisplayText = selectedChatImageFile
    ? `${message || "Please analyze this leaf photo"} [📎 ${selectedChatImageFile.name}]`
    : message;
  appendChatMessage("user", userDisplayText);
  input.value = "";

  const formData = new FormData();
  formData.append("message", message || "Analyze attached leaf image");
  formData.append("language", lang);
  formData.append("district", user.district || "Pune");
  formData.append("soil_type", user.soilType || "Black Cotton");
  if (selectedChatImageFile) {
    formData.append("image", selectedChatImageFile);
  }
  clearChatImage();

  try {
    const res = await fetch(`${PYTHON_API_BASE}/chat`, {
      method: "POST",
      body: formData
    });
    if (!res.ok) throw new Error("Python chatbot offline");
    const data = await res.json();
    appendChatMessage("bot", data.reply);
  } catch (err) {
    const fallbackReply = generateLocalAgroBotReply(message, lang, user);
    appendChatMessage("bot", fallbackReply);
  }
}

function appendChatMessage(sender, text) {
  const container = document.getElementById("chatMessages");
  const wrapper = document.createElement("div");
  wrapper.className = `chat-msg ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";
  bubble.innerHTML = `<strong>${sender === "user" ? "You" : "AgroBot"}:</strong> ${text}`;

  if (sender === "bot") {
    const actions = document.createElement("div");
    actions.className = "msg-actions";
    const speakBtn = document.createElement("button");
    speakBtn.className = "btn-speak";
    speakBtn.textContent = "🔊 Read Aloud";
    speakBtn.onclick = () => speakText(text);
    actions.appendChild(speakBtn);
    bubble.appendChild(actions);
  }

  wrapper.appendChild(bubble);
  container.appendChild(wrapper);
  container.scrollTop = container.scrollHeight;
}

function generateLocalAgroBotReply(query, lang, user) {
  const q = (query || "").toLowerCase();
  if (q.includes("profit") || q.includes("weather") || q.includes("लाभ") || q.includes("नफा")) {
    return `Based on ${user.soilType || "Black Cotton"} soil and current 29°C weather in ${user.district || "your district"}, Soybean (₹48,500/acre net profit) and Turmeric (₹64,000/acre) are the highest-earning choices. Open the Weather Profit Advisor tab for the full 5-crop graph.`;
  }
  if (q.includes("price") || q.includes("msp") || q.includes("soybean") || q.includes("wheat") || q.includes("भाव")) {
    return `Today's Mandi Rates: Wheat (Lokwan) is trading at ₹2,680/Quintal (₹255 above Govt MSP ₹2,425), Soybean at ₹4,890/Quintal, and Tur Dal at ₹8,250/Quintal. We are currently tracking ${cropPricesData.length} crops live.`;
  }
  if (q.includes("blight") || q.includes("disease") || q.includes("leaf") || q.includes("रोग")) {
    return `For Early Blight or Fungal Leaf Spot, spray Mancozeb 75% WP @ 2.5g/liter water or Neem Oil (1500 ppm) @ 3ml/liter for organic control. Upload or capture a leaf image in the Disease Detector menu to generate severity and outbreak trend graphs.`;
  }
  if (q.includes("scheme") || q.includes("kisan") || q.includes("pmfby") || q.includes("योजना")) {
    return `You can claim ₹6,000/year under PM-KISAN Samman Nidhi and insure crops at 1.5%–2% premium under PMFBY. Check the Govt Schemes tab for the 3-Click Eligibility Checker.`;
  }
  return `Namaste ${user.fullName || "Kisan"}! For your ${user.landArea || 4} acres of ${user.soilType || "Black Cotton"} soil, I recommend checking today's Mandi vs MSP rates or scanning any suspicious crop leaves in the Disease Detector.`;
}

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/AgroBot:|🔊 Read Aloud/g, "").trim();
  const utterance = new SpeechSynthesisUtterance(clean);
  const lang = localStorage.getItem("agro_lang") || "en";
  utterance.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
  window.speechSynthesis.speak(utterance);
}

// --------------------------------------------------------------------------
// 7. FARMER DISEASE DETECTOR (FILE UPLOAD + FRONT/BACK CAMERA + CHART.JS GRAPHS)
// --------------------------------------------------------------------------
function previewLeafImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  capturedCameraBlob = null;
  stopDiseaseCamera();

  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById("leafPreviewImg");
    img.src = e.target.result;
    img.classList.remove("hidden");
    const placeholder = document.getElementById("uploadPlaceholder");
    if (placeholder) placeholder.classList.add("hidden");
  };
  reader.readAsDataURL(file);
}

async function startDiseaseCamera() {
  const video = document.getElementById("diseaseCameraVideo");
  const container = document.getElementById("cameraContainer");
  const openBtn = document.getElementById("openCameraBtn");
  const flipBtn = document.getElementById("flipCameraBtn");
  const captureBtn = document.getElementById("capturePhotoBtn");
  const closeBtn = document.getElementById("closeCameraBtn");

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Camera API is not available. Make sure you opened the site using http://localhost or HTTPS.");
    return;
  }

  // Stop active tracks before switching front & back cameras on mobile
  if (diseaseMediaStream) {
    diseaseMediaStream.getTracks().forEach(track => track.stop());
    diseaseMediaStream = null;
  }

  try {
    diseaseMediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: diseaseFacingMode } },
      audio: false
    });
    video.srcObject = diseaseMediaStream;
    if (container) container.classList.remove("hidden");
    if (flipBtn) flipBtn.classList.remove("hidden");
    if (captureBtn) captureBtn.classList.remove("hidden");
    if (closeBtn) closeBtn.classList.remove("hidden");
    if (openBtn) openBtn.classList.add("hidden");
  } catch (err) {
    console.error("Camera Error:", err);
    alert(`Could not access camera (${err.name}). Please allow camera permission in your browser address bar.`);
  }
}

function switchDiseaseCamera() {
  diseaseFacingMode = diseaseFacingMode === "environment" ? "user" : "environment";
  startDiseaseCamera();
}

function captureLeafFromCamera() {
  const video = document.getElementById("diseaseCameraVideo");
  const canvas = document.getElementById("diseaseCameraCanvas");
  const previewImg = document.getElementById("leafPreviewImg");

  if (!video || !video.videoWidth) return;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  previewImg.src = canvas.toDataURL("image/jpeg", 0.9);
  previewImg.classList.remove("hidden");
  const placeholder = document.getElementById("uploadPlaceholder");
  if (placeholder) placeholder.classList.add("hidden");

  canvas.toBlob(blob => {
    capturedCameraBlob = blob;
    const fileInput = document.getElementById("leafFileInput");
    if (fileInput) fileInput.value = "";
  }, "image/jpeg", 0.9);

  stopDiseaseCamera();
}

function stopDiseaseCamera() {
  if (diseaseMediaStream) {
    diseaseMediaStream.getTracks().forEach(track => track.stop());
    diseaseMediaStream = null;
  }
  const container = document.getElementById("cameraContainer");
  const openBtn = document.getElementById("openCameraBtn");
  const flipBtn = document.getElementById("flipCameraBtn");
  const captureBtn = document.getElementById("capturePhotoBtn");
  const closeBtn = document.getElementById("closeCameraBtn");

  if (container) container.classList.add("hidden");
  if (flipBtn) flipBtn.classList.add("hidden");
  if (captureBtn) captureBtn.classList.add("hidden");
  if (closeBtn) closeBtn.classList.add("hidden");
  if (openBtn) openBtn.classList.remove("hidden");
}

async function analyzeLeafDisease() {
  const crop = document.getElementById("diseaseCropSelect").value;
  const fileInput = document.getElementById("leafFileInput");
  const user = JSON.parse(localStorage.getItem("agro_current_user")) || {};

  const formData = new FormData();
  formData.append("crop", crop);
  formData.append("district", user.district || "Pune");

  if (capturedCameraBlob) {
    formData.append("file", capturedCameraBlob, "camera-leaf.jpg");
  } else if (fileInput && fileInput.files[0]) {
    formData.append("file", fileInput.files[0]);
  }

  try {
    const res = await fetch(`${PYTHON_API_BASE}/detect-disease`, {
      method: "POST",
      body: formData
    });
    if (!res.ok) throw new Error("Python disease detector offline");
    const data = await res.json();
    updateDiseaseUI(data);
  } catch (err) {
    const fallbackProfiles = {
      Tomato: {
        diseaseName: "Tomato Early Blight (Alternaria solani)",
        confidence: 94.6,
        severity: 34,
        organicCure: "Spray Neem Oil (1500 ppm) @ 3 ml/L + Trichoderma viride @ 5 g/L every 7 days.",
        chemicalTreatment: "Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin 23% SC @ 1 ml/L (200 L/acre).",
        prevention: "Prune lower leaves touching soil, stake plants, and avoid evening overhead irrigation.",
        trend: [14, 19, 27, 39, 45, 34]
      },
      Cotton: {
        diseaseName: "Cotton Bacterial Leaf Blight (Xanthomonas)",
        confidence: 92.8,
        severity: 29,
        organicCure: "Foliar spray of Pseudomonas fluorescens @ 10 g/L water at early symptom stage.",
        chemicalTreatment: "Copper Oxychloride 50% WP @ 2.5 g/L + Streptocycline @ 0.15 g/L.",
        prevention: "Use acid-delinted certified seeds and destroy post-harvest cotton stalks.",
        trend: [10, 15, 22, 31, 36, 29]
      },
      Soybean: {
        diseaseName: "Soybean Rust (Phakopsora pachyrhizi)",
        confidence: 95.1,
        severity: 38,
        organicCure: "Spray Potassium Bicarbonate @ 5 g/L + Neem Seed Kernel Extract (NSKE 5%).",
        chemicalTreatment: "Hexaconazole 5% EC @ 1 ml/L or Propiconazole 25% EC @ 1 ml/L water.",
        prevention: "Maintain 45 cm row spacing for airflow and avoid excess nitrogen fertilizer.",
        trend: [11, 16, 28, 42, 49, 38]
      }
    };
    const selected = fallbackProfiles[crop] || {
      diseaseName: `${crop} Cercospora Leaf Spot`,
      confidence: 91.5,
      severity: 26,
      organicCure: "Spray Neem Oil (1500 ppm) @ 3 ml/L + Bacillus subtilis bio-fungicide @ 5 g/L.",
      chemicalTreatment: "Carbendazim 12% + Mancozeb 63% WP @ 2 g/L water.",
      prevention: "Ensure proper field drainage and remove infected crop debris.",
      trend: [9, 14, 20, 29, 33, 26]
    };
    updateDiseaseUI(selected);
  }
}

function updateDiseaseUI(data) {
  const sev = data.severity || data.severity_percent || 34;
  const conf = data.confidence || data.confidence_percent || 94.2;
  const sevLabel = sev > 40 ? "High" : sev > 20 ? "Moderate" : "Mild";

  document.getElementById("diagSeverityBadge").textContent = `Severity: ${sev}% (${sevLabel})`;
  document.getElementById("diagDiseaseName").textContent = data.diseaseName || data.disease_name;
  document.getElementById("diagConfidence").textContent = `${conf}%`;
  document.getElementById("diagOrganic").textContent = data.organicCure || data.organic_cure;
  document.getElementById("diagChemical").textContent = data.chemicalTreatment || data.chemical_treatment;
  document.getElementById("diagPrevention").textContent = data.prevention || data.prevention_steps;

  const healthy = Math.max(0, 100 - sev);
  const trendData = data.trend || data.outbreak_trend || [12, 18, 25, 38, 44, sev];
  initDiseaseCharts([sev, healthy, conf], trendData);
}

function initDiseaseCharts(breakdownValues, trendValues) {
  const ctx1 = document.getElementById("diseaseSeverityChart");
  const ctx2 = document.getElementById("diseaseTrendChart");
  if (!ctx1 || !ctx2 || typeof Chart === "undefined") return;

  if (severityChartInstance) severityChartInstance.destroy();
  if (trendChartInstance) trendChartInstance.destroy();

  severityChartInstance = new Chart(ctx1, {
    type: "doughnut",
    data: {
      labels: ["Infected Leaf Area (%)", "Healthy Tissue (%)", "AI Confidence Score (%)"],
      datasets: [{
        data: breakdownValues,
        backgroundColor: ["#c81e1e", "#1b6b3a", "#d97706"],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } }
    }
  });

  trendChartInstance = new Chart(ctx2, {
    type: "line",
    data: {
      labels: ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Current Month"],
      datasets: [{
        label: "District Infection Risk (%)",
        data: trendValues,
        borderColor: "#1b6b3a",
        backgroundColor: "rgba(27, 107, 58, 0.16)",
        fill: true,
        tension: 0.35,
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });
}

// --------------------------------------------------------------------------
// 8. CROP MARKET PRICES (COUNT + MSP COMPARISON + HARVEST CALCULATOR)
// --------------------------------------------------------------------------
async function loadCropPricesFromBackend() {
  try {
    const res = await fetch(`${JAVA_API_BASE}/crops`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        cropPricesData = data;
      }
    }
  } catch (err) {
    // Uses seeded cropPricesData
  }
  renderCropTable(cropPricesData);
  populateHarvestCalculatorDropdown();
}

function renderCropTable(list) {
  const tbody = document.getElementById("cropPriceTableBody");
  if (!tbody) return;

  document.getElementById("totalCropsBadge").textContent = `${list.length} Crops`;
  document.getElementById("kpiCropCount").textContent = `${cropPricesData.length} Crops`;

  tbody.innerHTML = list.map(c => {
    const aboveMsp = c.currentPrice >= c.mspPrice;
    const perKg = (c.currentPrice / 100).toFixed(2);
    const trendHtml = c.trend >= 0
      ? `<span class="text-green"><strong>▲ +₹${c.trend}</strong></span>`
      : `<span class="text-red"><strong>▼ -₹${Math.abs(c.trend)}</strong></span>`;

    return `
      <tr>
        <td><strong>${c.cropName}</strong></td>
        <td>${c.category}</td>
        <td>${c.mandiName}</td>
        <td><strong>₹${c.currentPrice.toLocaleString("en-IN")}</strong></td>
        <td>₹${perKg}/kg</td>
        <td>₹${c.mspPrice.toLocaleString("en-IN")}</td>
        <td>
          <span class="badge ${aboveMsp ? "badge-success" : "badge-danger"}">
            ${aboveMsp ? "Above MSP" : "Below MSP"}
          </span>
        </td>
        <td>${trendHtml}</td>
      </tr>
    `;
  }).join("");
}

function filterCropTable() {
  const term = document.getElementById("cropSearchInput").value.toLowerCase();
  const cat = document.getElementById("cropCategoryFilter").value;

  const filtered = cropPricesData.filter(c => {
    const matchesText = c.cropName.toLowerCase().includes(term) || c.mandiName.toLowerCase().includes(term);
    const matchesCat = cat === "ALL" || c.category === cat;
    return matchesText && matchesCat;
  });
  renderCropTable(filtered);
}

function populateHarvestCalculatorDropdown() {
  const sel = document.getElementById("calcCropSelect");
  if (!sel) return;
  sel.innerHTML = cropPricesData.map((c, idx) =>
    `<option value="${idx}">${c.cropName} (₹${c.currentPrice}/Qtl | MSP ₹${c.mspPrice})</option>`
  ).join("");
  calculateHarvestEarnings();
}

function calculateHarvestEarnings() {
  const idx = parseInt(document.getElementById("calcCropSelect").value, 10) || 0;
  const qtl = parseFloat(document.getElementById("calcQuintals").value) || 0;
  const cost = parseFloat(document.getElementById("calcCostPerAcre").value) || 0;
  const crop = cropPricesData[idx] || cropPricesData[0];

  const gross = crop.currentPrice * qtl;
  const mspTotal = crop.mspPrice * qtl;
  const diff = gross - mspTotal;
  const net = gross - cost;

  document.getElementById("calcGrossRevenue").textContent = `₹${gross.toLocaleString("en-IN")}`;
  const diffEl = document.getElementById("calcMspDiff");
  diffEl.textContent = diff >= 0
    ? `+₹${diff.toLocaleString("en-IN")} Above MSP`
    : `-₹${Math.abs(diff).toLocaleString("en-IN")} Below MSP`;
  diffEl.className = diff >= 0 ? "text-green" : "text-red";
  document.getElementById("calcNetProfit").textContent = `₹${net.toLocaleString("en-IN")}`;
}

// --------------------------------------------------------------------------
// 9. WEATHER-BASED PROFITABLE CROP ADVISOR
// --------------------------------------------------------------------------
async function predictWeatherProfit() {
  const temp = parseFloat(document.getElementById("wpTemp").value) || 29;
  const rainfall = parseFloat(document.getElementById("wpRain").value) || 120;
  const humidity = parseFloat(document.getElementById("wpHumidity").value) || 68;
  const soil = document.getElementById("wpSoil").value;

  document.getElementById("kpiWeather").textContent = `${temp}°C | ${humidity}% RH | ${rainfall}mm`;

  try {
    const res = await fetch(`${PYTHON_API_BASE}/weather-profit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ temperature: temp, rainfall, humidity, soil_type: soil })
    });
    if (!res.ok) throw new Error("Python weather advisor offline");
    const data = await res.json();
    renderWeatherProfitResults(data.recommendations);
  } catch (err) {
    const crops = [
      { crop: "Soybean", yieldQtl: 13.5, cost: 17500, price: 4890, water: "Moderate (450mm)", soilBonus: soil === "Black Cotton" ? 4500 : 1000 },
      { crop: "Turmeric", yieldQtl: 22.0, cost: 52000, price: 5400, water: "High (900mm)", soilBonus: rainfall > 100 ? 4000 : -3000 },
      { crop: "Cotton", yieldQtl: 11.0, cost: 26000, price: 7650, water: "Moderate (600mm)", soilBonus: soil === "Black Cotton" ? 5000 : 0 },
      { crop: "Wheat", yieldQtl: 19.5, cost: 18500, price: 2680, water: "Low-Med (380mm)", soilBonus: temp < 26 ? 6000 : -2000 },
      { crop: "Onion", yieldQtl: 75.0, cost: 34000, price: 1120, water: "Moderate (500mm)", soilBonus: soil === "Loamy" || soil === "Red Soil" ? 4500 : 1000 }
    ];

    const ranked = crops.map(c => {
      const netProfit = Math.round((c.yieldQtl * c.price) - c.cost + c.soilBonus);
      return { ...c, netProfit };
    }).sort((a, b) => b.netProfit - a.netProfit);

    renderWeatherProfitResults(ranked);
  }
}

function renderWeatherProfitResults(rankedList) {
  const top = rankedList[0];
  document.getElementById("topProfitWinnerBanner").innerHTML =
    `🏆 <strong>Highest Profit Crop: ${top.crop}</strong> — Expected Net Profit: <strong>₹${top.netProfit.toLocaleString("en-IN")} / Acre</strong>`;
  document.getElementById("kpiTopCrop").textContent = `${top.crop} (₹${top.netProfit.toLocaleString("en-IN")}/ac)`;

  const tbody = document.getElementById("weatherProfitTableBody");
  tbody.innerHTML = rankedList.map((item, i) => `
    <tr>
      <td><strong>#${i + 1} ${item.crop}</strong></td>
      <td>${item.yieldQtl} Qtl</td>
      <td>₹${item.cost.toLocaleString("en-IN")}</td>
      <td class="text-green"><strong>₹${item.netProfit.toLocaleString("en-IN")}</strong></td>
      <td>${item.water}</td>
    </tr>
  `).join("");

  const ctx = document.getElementById("weatherProfitChart");
  if (!ctx || typeof Chart === "undefined") return;
  if (weatherChartInstance) weatherChartInstance.destroy();

  weatherChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: rankedList.map(r => r.crop),
      datasets: [{
        label: "Projected Net Profit (₹ / Acre)",
        data: rankedList.map(r => r.netProfit),
        backgroundColor: ["#1b6b3a", "#2e8b57", "#3b82f6", "#d97706", "#6b7280"],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });
}

// --------------------------------------------------------------------------
// 10. SOIL & FERTILIZER DOSAGE CALCULATOR
// --------------------------------------------------------------------------
async function calculateFertilizerBags() {
  const crop = document.getElementById("fertCrop").value;
  const acres = parseFloat(document.getElementById("fertAcres").value) || 1.0;

  const npkPerAcre = {
    Wheat: { urea: 2.2, dap: 1.1, mop: 0.6 },
    Rice: { urea: 2.4, dap: 1.1, mop: 0.7 },
    Soybean: { urea: 0.6, dap: 1.3, mop: 0.5 },
    Cotton: { urea: 2.5, dap: 1.2, mop: 0.8 },
    Sugarcane: { urea: 4.5, dap: 2.0, mop: 1.5 },
    Tomato: { urea: 2.0, dap: 1.5, mop: 1.2 },
    Onion: { urea: 1.8, dap: 1.2, mop: 1.0 }
  };

  const rate = npkPerAcre[crop] || npkPerAcre.Wheat;
  const ureaBags = +(rate.urea * acres).toFixed(1);
  const dapBags = +(rate.dap * acres).toFixed(1);
  const mopBags = +(rate.mop * acres).toFixed(1);
  const totalCost = Math.round((ureaBags * 266) + (dapBags * 1350) + (mopBags * 1700));

  document.getElementById("resUreaBags").textContent = `${ureaBags} Bags`;
  document.getElementById("resDapBags").textContent = `${dapBags} Bags`;
  document.getElementById("resMopBags").textContent = `${mopBags} Bags`;
  document.getElementById("resTotalFertCost").textContent = `₹${totalCost.toLocaleString("en-IN")}`;
}

// --------------------------------------------------------------------------
// 11. GOVT SCHEMES & 3-CLICK ELIGIBILITY CHECKER (CLICKABLE CARDS + MODAL)
// --------------------------------------------------------------------------
function renderGovtSchemes(list = govtSchemesFullData) {
  const container = document.getElementById("schemesListContainer");
  if (!container) return;

  container.innerHTML = list.map(s => `
    <div class="feature-card" onclick="openSchemeModalById('${s.id}')" style="cursor: pointer; border-left: 5px solid #1b6b3a;">
      <div>
        <div class="fc-icon">${s.icon}</div>
        <h3>${s.name}</h3>
        <p><strong>Benefit:</strong> ${s.benefit}</p>
        <p><strong>Documents:</strong> ${s.docs.join(", ")}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; gap:8px;">
        <span class="fc-link">View Details &amp; Apply →</span>
        <a href="${s.portalUrl}" target="_blank" rel="noopener noreferrer"
           onclick="event.stopPropagation()"
           class="btn btn-outline btn-sm">
          ${s.portalLabel} ↗
        </a>
      </div>
    </div>
  `).join("");
}

function openSchemeModalById(schemeId) {
  const scheme = govtSchemesFullData.find(s => s.id === schemeId);
  if (!scheme) return;

  let modal = document.getElementById("schemeDetailModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "schemeDetailModal";
    modal.style.cssText = "display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:9999; align-items:center; justify-content:center; padding:1rem;";
    modal.innerHTML = `
      <div class="card" style="max-width:540px; width:100%; position:relative; background:#fff; padding:1.5rem; border-radius:14px;">
        <button type="button" onclick="closeSchemeModalBox()" style="position:absolute; top:12px; right:14px; border:none; background:#f1f5f9; border-radius:50%; width:32px; height:32px; cursor:pointer; font-weight:bold;">✕</button>
        <span id="modalSchemeBadge" class="badge badge-success" style="display:inline-block; margin-bottom:8px;"></span>
        <h3 id="modalSchemeTitle" style="margin-bottom:6px;"></h3>
        <p id="modalSchemeBenefit" class="text-green" style="font-weight:700; margin-bottom:10px;"></p>
        <div style="background:#f8fafc; padding:12px; border-radius:8px; margin-bottom:14px;">
          <strong>📄 Required Documents:</strong>
          <ul id="modalSchemeDocs" style="margin:6px 0 0 18px;"></ul>
        </div>
        <div style="display:flex; gap:10px;">
          <a id="modalSchemePortal" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1; text-align:center;">
            Apply on Official Portal ↗
          </a>
          <button type="button" class="btn btn-outline" onclick="closeSchemeModalBox()">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  document.getElementById("modalSchemeBadge").textContent = `Official Govt Scheme • Helpline: ${scheme.helpline}`;
  document.getElementById("modalSchemeTitle").textContent = scheme.name;
  document.getElementById("modalSchemeBenefit").textContent = scheme.benefit;
  document.getElementById("modalSchemePortal").href = scheme.portalUrl;
  document.getElementById("modalSchemeDocs").innerHTML = scheme.docs.map(d => `<li>${d}</li>`).join("");
  modal.style.display = "flex";
}

function closeSchemeModalBox() {
  const modal = document.getElementById("schemeDetailModal");
  if (modal) modal.style.display = "none";
}

function checkSchemeEligibility() {
  const owner = document.getElementById("eligLandOwnership").value;
  const aadhaar = document.getElementById("eligAadhaarBank").value;
  const goal = document.getElementById("eligGoal").value;

  const box = document.getElementById("eligibilityResultBox");
  box.classList.remove("hidden");

  const filtered = govtSchemesFullData.filter(s => {
    if (owner === "tenant" && s.ownerOnly) return false;
    if (goal !== "all" && s.category !== goal) return false;
    return true;
  });
  renderGovtSchemes(filtered);

  if (aadhaar === "no") {
    box.innerHTML = `⚠️ <strong>Action Needed:</strong> Link your Aadhaar with your bank account (NPCI DBT mapping) first. Showing <strong>${filtered.length}</strong> scheme(s) below—click any card to view documents.`;
    return;
  }

  box.innerHTML = `✅ <strong>${filtered.length} Eligible Scheme(s) Found!</strong> Click any card below to view documents &amp; apply on the official portal.`;
}

function filterGovtSchemesInline() {
  checkSchemeEligibility();
}

// --------------------------------------------------------------------------
// 12. COMPREHENSIVE HELP MENU (MULTIPLE STEP-BY-STEP STATEMENTS)
// --------------------------------------------------------------------------
function renderHelpGuides() {
  const container = document.getElementById("helpCardsContainer");
  if (!container) return;
  container.innerHTML = helpGuidesData.map(guide => `
    <div class="help-card">
      <h3>${guide.title}</h3>
      <ol class="help-steps-list">
        ${guide.steps.map(step => `<li>${step}</li>`).join("")}
      </ol>
    </div>
  `).join("");
}

// --------------------------------------------------------------------------
// 13. GLOBAL MICROPHONE VOICE ASSISTANT (WEB SPEECH API: EN-IN / HI-IN / MR-IN)
// --------------------------------------------------------------------------
function startGlobalVoiceAssistant() {
  runSpeechRecognition(transcript => {
    const cmd = transcript.toLowerCase();
    if (cmd.includes("disease") || cmd.includes("leaf") || cmd.includes("रोग")) {
      navigateTo("sec-disease");
      speakText("Opening Farmer Disease Detector and Graphs.");
    } else if (cmd.includes("price") || cmd.includes("mandi") || cmd.includes("msp") || cmd.includes("भाव")) {
      navigateTo("sec-prices");
      speakText("Opening Crop Count and Mandi Prices.");
    } else if (cmd.includes("weather") || cmd.includes("profit") || cmd.includes("मौसम") || cmd.includes("नफा")) {
      navigateTo("sec-weather-profit");
      speakText("Opening Weather Based Profitable Crop Advisor.");
    } else if (cmd.includes("fertilizer") || cmd.includes("urea") || cmd.includes("खाद")) {
      navigateTo("sec-fertilizer");
      speakText("Opening Soil and Fertilizer Calculator.");
    } else if (cmd.includes("scheme") || cmd.includes("insurance") || cmd.includes("योजना")) {
      navigateTo("sec-schemes");
      speakText("Opening Government Schemes and Crop Insurance Hub.");
    } else if (cmd.includes("help") || cmd.includes("guide") || cmd.includes("मदत") || cmd.includes("सहायता")) {
      navigateTo("sec-help");
      speakText("Opening Step-by-Step Help Menu.");
    } else if (cmd.includes("setting") || cmd.includes("language") || cmd.includes("भाषा")) {
      navigateTo("sec-settings");
      speakText("Opening Settings and Language Menu.");
    } else if (cmd.includes("home") || cmd.includes("open page") || cmd.includes("dashboard")) {
      navigateTo("sec-open-page");
      speakText("Opening Main Dashboard.");
    } else {
      navigateTo("sec-chatbot");
      document.getElementById("chatInput").value = transcript;
      handleChatSubmit(new Event("submit"));
    }
  });
}

function startChatVoiceInput() {
  runSpeechRecognition(transcript => {
    document.getElementById("chatInput").value = transcript;
    handleChatSubmit(new Event("submit"));
  });
}

function runSpeechRecognition(onResultCallback) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const toast = document.getElementById("voiceToast");
  const micBtn = document.getElementById("globalMicBtn");

  if (!SpeechRecognition) {
    alert("Speech Recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
    return;
  }

  // Stop active camera streams so audio hardware isn't blocked on mobile
  if (typeof stopDiseaseCamera === "function") stopDiseaseCamera();
  if (typeof stopChatCamera === "function") stopChatCamera();

  const recognition = new SpeechRecognition();
  const lang = localStorage.getItem("agro_lang") || "en";
  recognition.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
  recognition.interimResults = true; // Captures live words immediately and prevents early timeout
  recognition.maxAlternatives = 1;

  let finalTranscript = "";

  toast.textContent = `🎙️ Listening (${recognition.lang})... Speak now`;
  toast.classList.remove("hidden");
  if (micBtn) micBtn.classList.add("listening");

  recognition.onresult = event => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript;
      } else {
        interim += event.results[i][0].transcript;
      }
    }
    toast.textContent = `🗣️ Hearing: "${finalTranscript || interim}"`;
  };

  recognition.onerror = event => {
    console.error("SpeechRecognition Error:", event.error);
    let errorMsg = "⚠️ Could not hear clearly. Tap mic and try again.";
    if (event.error === "not-allowed") {
      errorMsg = "🚫 Microphone blocked! Allow mic permission in browser settings.";
    } else if (event.error === "no-speech") {
      errorMsg = "🔇 No voice detected. Check active mic in browser/Windows settings.";
    } else if (event.error === "network") {
      errorMsg = "🌐 Internet connection required for speech recognition.";
    } else if (event.error === "audio-capture") {
      errorMsg = "🎙️ No microphone hardware found or another app is using it.";
    }
    toast.textContent = errorMsg;
    setTimeout(() => toast.classList.add("hidden"), 3500);
    if (micBtn) micBtn.classList.remove("listening");
  };

  recognition.onend = () => {
    if (micBtn) micBtn.classList.remove("listening");
    if (finalTranscript.trim()) {
      toast.textContent = `✅ Heard: "${finalTranscript.trim()}"`;
      setTimeout(() => toast.classList.add("hidden"), 2500);
      onResultCallback(finalTranscript.trim());
    }
  };

  try {
    recognition.start();
  } catch (err) {
    console.error("Mic start error:", err);
  }
}
