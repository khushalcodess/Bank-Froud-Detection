# 🛡️ FraudGuard — Real-Time Bank Fraud Detection System

> An end-to-end full-stack banking platform with an ML-powered fraud detection engine that scores every transaction in real time using XGBoost + SHAP explainability.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-ML%20API-000000?logo=flask&logoColor=white)
![XGBoost](https://img.shields.io/badge/XGBoost-Model-EB5E28)
![SHAP](https://img.shields.io/badge/SHAP-Explainability-blueviolet)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend%20%2B%20ML-Render-46E3B7?logo=render&logoColor=white)

---

## 📑 Table of Contents

- [Problem Statement](#-problem-statement)
- [Live Demo](#-live-demo)
- [Screenshots](#-screenshots)
- [Project Architecture](#️-project-architecture)
- [Tech Stack](#️-tech-stack)
- [Features](#-features)
- [How Risk Scoring Works](#-how-risk-scoring-works)
- [Model Details](#-model-details)
- [Test Credentials](#-test-credentials)
- [Sample Test Transactions](#-sample-test-transactions)
- [Project Structure](#-project-structure)
- [Local Setup](#-local-setup)
- [Environment Variables](#-environment-variables)
- [Core API Endpoints](#-core-api-endpoints)
- [ML API Example](#-ml-api-example)
- [Security Notes](#-security-notes)
- [Limitations](#️-limitations)
- [Future Improvements](#-future-improvements)
- [Author](#-author)
- [License](#-license)

---

## 🚨 Problem Statement

Digital banking fraud is rising fast — fraudulent transfers, account takeovers, and money-mule networks cost users and banks billions every year, and most fraud detection happens *after* the money is already gone.

**FraudGuard** solves this by scoring every transaction **before** it completes, using a machine learning model trained on transaction behavior patterns (amount anomalies, odd hours, new receivers, transaction frequency) — flagging suspicious activity instantly instead of relying on manual review after the fact.

---

## 🌐 Live Demo

| Layer | URL |
|---|---|
| Frontend (Vercel) | [https://bank-froud-30nz8nles-khushal-s-projects-cd4b8ce2.vercel.app/](https://bank-froud-30nz8nles-khushal-s-projects-cd4b8ce2.vercel.app/) |
| Backend API (Render) | [https://fraudguard-backend-9ss1.onrender.com](https://fraudguard-backend-9ss1.onrender.com) |
| ML Service (Render) | Deployed separately as a Flask microservice (called internally by the backend) |

> ⚠️ Free-tier Render services spin down on inactivity — the first request after idle may take ~50 seconds to respond.

---

## 📸 Screenshots

| Login | User Dashboard | Admin Dashboard |
|---|---|---|
| ![Login](screenshots/login.png) | ![User Dashboard](screenshots/user-dashboard.png) | ![Admin Dashboard](screenshots/admin-dashboard.png) |

| Send Money (Safe) | Send Money (Flagged) | Fraud Alerts |
|---|---|---|
| ![Safe Transaction](screenshots/send-safe.png) | ![Flagged Transaction](screenshots/send-flagged.png) | ![Fraud Alerts](screenshots/alerts.png) |

---

## 🏗️ Project Architecture

```
User (React Frontend — Vercel)
        │  HTTP requests (JWT auth)
        ▼
Node.js / Express Backend (Render)
        │
        ├── MongoDB Atlas ── users, transactions, alerts
        │
        └── POST /predict ──────────────► Flask ML Service (Render)
                                                  │
                                          scaler.transform(features)
                                                  ▼
                                          XGBoost Model (fraud_model_v2.pkl)
                                                  │
                                          risk_score (0–100) + SHAP reasons
                                                  ▼
                                     status: safe / suspicious / flagged
                                                  │
                                                  ▼
                              Transaction saved + Alert created (if risky)
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, React Router, Bootstrap, Chart.js |
| Backend | Node.js, Express 5, JWT Auth, bcrypt |
| Database | MongoDB Atlas (Mongoose ODM) |
| ML Service | Python, Flask, XGBoost, scikit-learn, SHAP |
| Deployment | Vercel (frontend) · Render (backend + ML API) |

---

## ✨ Features

- 🔐 JWT-based authentication with role-based access (`user` / `admin`)
- 💸 Send-money flow scored live against the fraud model before completion
- 📊 Admin dashboard — daily/monthly/yearly stats, fraud trend charts, risk distribution
- 🚨 Automatic fraud alert generation for `suspicious` / `flagged` transactions
- 🧠 Explainable AI — every risk score comes with the top 3 contributing reasons (via SHAP)
- 👥 Admin user management — block/unblock accounts
- 🔍 Global search across users & transactions

---

## 🎯 How Risk Scoring Works

Every transaction is sent to the ML service, which returns a **risk score from 0 to 100**. The backend maps that score to a status:

| Risk Score | Status | What the system does |
|---|---|---|
| 0 – 30 | ✅ **Safe** | Transaction is approved normally |
| 31 – 70 | ⚡ **Suspicious** | Transaction is saved and an alert is created for admins |
| 71 – 100 | 🚩 **Flagged** | Transaction is flagged as high risk and an alert is created for admins |

**Signals used by the model** include:

- Transaction amount compared with the user's average amount
- Time of day (odd-hour activity)
- Whether the receiver is new for this user
- Transaction frequency in a short window

---

## 🧠 Model Details

| Item | Details |
|---|---|
| Algorithm | XGBoost classifier |
| Preprocessing | `scaler.transform(features)` (scikit-learn scaler) |
| Explainability | SHAP — top 3 contributing reasons returned with each prediction |
| Model file | `fraud_model_v2.pkl` |
| Output | `risk_score` (0–100), `status`, `reasons` |

### Performance

> Replace the `xx` values with the results from your training notebook.

| Metric | Score |
|---|---|
| Precision | xx% |
| Recall | xx% |
| F1-score | xx% |
| ROC-AUC | xx% |

---

## 🧪 Test Credentials

Use these to try the app immediately without registering:

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@test.com` | `123456` |
| **User** | `yourname@gmail.com` | `123456` |

> Note: the admin account already exists in the database. The user account is a sample — register it once via `/Signup` (or use your own email) before logging in.

---

## 💳 Sample Test Transactions

The ML model scores transactions using amount, time of day, receiver history, and frequency. Use these scenarios via **Send Money** to see each verdict in action:

| Scenario | Amount | Time | Receiver | Expected Result |
|---|---|---|---|---|
| Normal transfer | ₹500 – ₹5,000 | Daytime (9 AM–9 PM) | Existing/known receiver | ✅ **Safe** (risk score < 31) |
| Odd hour + new receiver | ₹15,000+ | Late night (11 PM–5 AM) | New account, first-time | ⚡ **Suspicious** (risk score 31–70) |
| High-value anomaly | ₹50,000+ (well above your average) | Any time | Brand-new receiver | 🚩 **Flagged** (risk score ≥ 71) |
| Rapid-fire transfers | Multiple sends within the same hour | Any time | Any | ⚡/🚩 **Suspicious → Flagged** as frequency climbs |

> 💡 Tip: a fresh account starts with no transaction history, so `user_avg_amount` defaults low — the *very first* large transfer you send is the easiest way to trigger a **Flagged** result for demo purposes.

---

## 📁 Project Structure

```
fraudguard/
├── backend/          # Express API, JWT auth, Mongoose models
├── frontend/         # React app (user + admin dashboards)
├── ml-model/         # Flask service + XGBoost model
├── screenshots/      # Images used in this README
└── README.md
```

---

## 🚀 Local Setup

**Prerequisites:** Node.js 18+, Python 3.11, and a MongoDB Atlas connection string.

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. ML Service (start this first)
```bash
cd ml-model
pip install -r requirements.txt
python app.py
```
Runs on `http://127.0.0.1:5000` by default.

### 3. Backend
```bash
cd backend
npm install
# create a .env file — see Environment Variables below
npm run dev
```
Runs on `http://localhost:3001`.

### 4. Frontend
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000`.

---

## 🔑 Environment Variables

**backend/.env**
```env
PORT=3001
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
ML_API_URL=http://127.0.0.1:5000
```

**frontend/.env**
```env
REACT_APP_API_URL=http://localhost:3001/api
```

> Never commit `.env` files. Make sure `.env` is listed in your `.gitignore`.

---

## 📡 Core API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/profile` | Get logged-in user's profile |
| POST | `/api/transactions/send` | Send money (scored by ML model) |
| GET | `/api/transactions/my` | Get logged-in user's transactions |
| GET | `/api/transactions/all` | *(admin)* All transactions |
| GET | `/api/admin/stats` | *(admin)* Dashboard statistics |
| GET | `/api/admin/alerts` | *(admin)* Fraud alerts feed |
| GET | `/api/admin/users` | *(admin)* All registered users |

Protected routes require the header `Authorization: Bearer <token>`.

---

## 🤖 ML API Example

**Request** — `POST /predict`
```json
{
  "amount": 50000,
  "hour": 2,
  "is_new_receiver": 1,
  "user_avg_amount": 800,
  "txn_count_1h": 4
}
```

**Response**
```json
{
  "risk_score": 87,
  "status": "flagged",
  "reasons": [
    "Amount far above your average",
    "Unusual hour",
    "New receiver"
  ]
}
```

> Field names are illustrative — adjust them to match your actual `app.py`.

---

## 🔒 Security Notes

- Passwords are hashed with **bcrypt** before being stored
- Authentication uses **JWT**, with role checks on admin routes
- Secrets live in `.env` files and are never committed
- Blocked users are prevented from using their accounts

---

## ⚠️ Limitations

- Built for educational/demo purposes, not production banking use
- The model is trained on behavior patterns and is not validated against real bank data
- Free-tier hosting means cold starts on the first request

---

## 🔮 Future Improvements

- Email/SMS alerts for flagged transactions
- Scheduled model retraining pipeline
- Docker + docker-compose setup and CI/CD
- Two-factor authentication
- Rate limiting and stricter input validation

---

## 👤 Author

**Khushal**
[GitHub](https://github.com/your-username) · [LinkedIn](https://linkedin.com/in/your-profile) · your-email@example.com

---

## 📄 License

This project is for educational/demo purposes as part of a fraud-detection portfolio project.
