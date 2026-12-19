# AgroVision AI

AgroVision AI is a browser-based smart-farming portal with farmer authentication, mandi-price tracking, fertilizer and weather-profit advisory, and image-assisted leaf-condition guidance.

Repository: https://github.com/Roshini-0211/Agrovision

## Features

- Farmer registration, login, profiles, crop prices, and scan history backed by MySQL.
- FastAPI advisory API: chat, leaf-image analysis, weather-profit estimates, and fertilizer calculations.
- Static HTML/CSS/JavaScript frontend with English, Hindi, and Marathi interface content.
- MySQL schema and seed data.

## Architecture

`index.html` and `dashboard.html` are served as static files. `app.js` calls the Java API at `http://localhost:8080/api` and the FastAPI service at `http://localhost:8000/api/ai`. The Java server persists farmer data in MySQL; Python handles advisory routes.

## Setup

1. Install MySQL 8+, JDK 21+, Python 3.10+, and Maven.
2. Create a database and user, then import `agro_ai.sql` (replace the included illustrative seed account before production use).
3. Copy `.env.example` to `.env`, fill in your own MySQL credentials, and load those values into your shell before starting Java.
4. Install Python packages: `py -m pip install -r requirements.txt`.
5. Start the advisory API: `py -m uvicorn main:app --reload --port 8000`.
6. Start the Java API: `mvn dependency:copy-dependencies; javac -cp "target/dependency/*" AgroServer.java; java -cp ".;target/dependency/*" AgroServer`.
7. Serve this directory with a local static web server, for example `npx serve .`, then open its displayed URL.

## API

Python: `POST /api/ai/chat`, `/api/ai/detect-disease`, `/api/ai/weather-profit`, and `/api/ai/fertilizer`.

Java: `POST /api/auth/register`, `POST /api/auth/login`, `GET|POST /api/crops`, `PUT /api/users/{id}`, `POST|GET /api/scans`.

## Important limitations

Leaf analysis uses RGB heuristics and crop knowledge profiles; no trained model weights or dataset were present in the permitted source, so it is not a validated ML classifier. Price and advisory values are illustrative data and should be verified before farm decisions.

## Attribution and license

Integrated with permission from the copyright holder of the original [AgroVision_AI](https://github.com/kanchanmohalkar2007/AgroVision_AI) project. The reference did not include a license; this repository preserves attribution and should not be relicensed beyond the owner’s permission.
