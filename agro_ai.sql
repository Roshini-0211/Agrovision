-- ==========================================================================
-- AGRO AI — COMPLETE MYSQL DATABASE SCHEMA & SEED DATA
-- Matches AgroServer.java (JDK 25 + MySQL Connector/J)
-- ==========================================================================

CREATE DATABASE IF NOT EXISTS agro_ai
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE agro_ai;

-- --------------------------------------------------------------------------
-- 1. FARMERS / USERS TABLE
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    identifier VARCHAR(120) NOT NULL UNIQUE,
    state VARCHAR(80) NOT NULL,
    district VARCHAR(120) NOT NULL,
    land_area DOUBLE NOT NULL DEFAULT 2.0,
    soil_type VARCHAR(60) NOT NULL,
    preferred_language VARCHAR(10) NOT NULL DEFAULT 'en',
    password_hash VARCHAR(64) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- --------------------------------------------------------------------------
-- 2. CROP MARKET PRICES & GOVT MSP TABLE
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS crop_prices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    crop_name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(60) NOT NULL,
    mandi_name VARCHAR(100) NOT NULL,
    current_price DOUBLE NOT NULL,
    msp_price DOUBLE NOT NULL,
    trend INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- --------------------------------------------------------------------------
-- 3. LEAF DISEASE SCAN HISTORY TABLE
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS disease_scans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NULL,
    crop_name VARCHAR(80) NOT NULL,
    disease_name VARCHAR(160) NOT NULL,
    confidence_percent DOUBLE NOT NULL,
    severity_percent DOUBLE NOT NULL,
    district VARCHAR(120) NOT NULL,
    capture_source VARCHAR(40) NOT NULL DEFAULT 'upload',
    scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_scans_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- --------------------------------------------------------------------------
-- 4. SEED 14 MANDI CROPS & GOVT MSP RATES
-- --------------------------------------------------------------------------
INSERT INTO crop_prices (crop_name, category, mandi_name, current_price, msp_price, trend) VALUES
('Soybean', 'Cash Crops', 'Latur APMC', 4890.00, 4892.00, -2),
('Wheat (Lokwan)', 'Cereals', 'Indore Mandi', 2680.00, 2425.00, 45),
('Cotton (Long Staple)', 'Cash Crops', 'Akola APMC', 7650.00, 7521.00, 80),
('Tur / Arhar Dal', 'Pulses', 'Kalaburagi Mandi', 8250.00, 7550.00, 110),
('Onion (Red)', 'Vegetables', 'Lasalgaon APMC', 2450.00, 1800.00, 95),
('Tomato (Hybrid)', 'Vegetables', 'Kolar APMC', 2100.00, 1500.00, -40),
('Rice / Paddy (Common)', 'Cereals', 'Karnal Mandi', 2410.00, 2300.00, 25),
('Chana (Gram)', 'Pulses', 'Bikaner Mandi', 5890.00, 5650.00, 35),
('Maize (Kharif)', 'Cereals', 'Davangere APMC', 2290.00, 2225.00, 15),
('Groundnut', 'Cash Crops', 'Rajkot APMC', 6850.00, 6783.00, 50),
('Potato (Jyoti)', 'Vegetables', 'Agra Mandi', 1620.00, 1400.00, 20),
('Moong (Green Gram)', 'Pulses', 'Merta Mandi', 8550.00, 8682.00, -30),
('Jowar (Maldandi)', 'Cereals', 'Solapur APMC', 3540.00, 3421.00, 40),
('Turmeric (Finger)', 'Cash Crops', 'Sangli APMC', 13800.00, 11500.00, 210)
ON DUPLICATE KEY UPDATE
    category = VALUES(category),
    mandi_name = VALUES(mandi_name),
    current_price = VALUES(current_price),
    msp_price = VALUES(msp_price),
    trend = VALUES(trend);

-- --------------------------------------------------------------------------
-- 6. VERIFY TABLES & DATA
-- --------------------------------------------------------------------------
SHOW TABLES;
SELECT * FROM users;
SELECT * FROM crop_prices;
SELECT * FROM disease_scans;
