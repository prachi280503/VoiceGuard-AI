# 🛡️ VoiceGuard AI

### AI-Powered Voice Call Compliance & Risk Monitoring Platform

\<p align="center">   \<strong>Intelligent • Secure • Explainable • Real-Time Compliance\</strong> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Python-3.10+-blue?logo=python&logoColor=white](https://img.shields.io/badge/Python-3.10+-blue?logo=python\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/License-MIT-green](https://img.shields.io/badge/License-MIT-green)" /> \</p>

---

## 🚀 Overview

**VoiceGuard AI** is an intelligent voice call compliance and risk monitoring platform designed to analyze call transcripts, detect Personally Identifiable Information (PII), identify policy violations, evaluate risk levels, and maintain audit records.

The platform combines a modern React dashboard with a Python FastAPI backend to provide an integrated environment for AI-assisted compliance monitoring.

It helps organizations identify potentially sensitive information, monitor compliance requirements, and understand risk indicators through an intuitive dashboard.

## ✨ Key Features

### 1. AI-Powered Call Analysis

- Analyze voice call transcripts.
- Detect sensitive information.
- Identify potential compliance violations.
- Generate structured analysis results.

### 2. PII Detection

- Detect personally identifiable information.
- Identify sensitive data types.
- Highlight potential privacy risks.

### 3. Intelligent Risk Monitoring

- Calculate risk scores.
- Categorize calls by risk level.
- Identify high-risk interactions.
- Support compliance review workflows.

### 4. Policy Violation Detection

- Detect unauthorized credential requests.
- Identify multiple policy violations.
- Evaluate compliance conditions.

### 5. Compliance Validation

- Mandatory disclosure verification.
- Invariant validation.
- Compliance pass/fail evaluation.

### 6. Audit Logging

- Maintain audit records.
- Store call analysis information.
- Support traceability and compliance review.

### 7. Interactive Dashboard

- Overview of call activity.
- PII detection statistics.
- Policy violation metrics.
- Risk distribution visualization.
- Call analysis and monitoring interface.

---

## 🖥️ Application Preview

Add your actual application screenshots here after uploading them to your repository.

| Dashboard                | Call Analysis                |
| ------------------------ | ---------------------------- |
| Add dashboard screenshot | Add call analysis screenshot |

| Risk Monitoring                | Compliance                |
| ------------------------------ | ------------------------- |
| Add risk monitoring screenshot | Add compliance screenshot |

---

## 🏗️ System Architecture

```text
                 VOICEGUARD AI
                       |
          +------------+------------+
          |                         |
     React + Vite              FastAPI
      Frontend                 Backend
          |                         |
          |                    API Router
          |                         |
          |             +-----------+-----------+
          |             |           |           |
          |         PII Engine  Policy Engine  Risk Engine
          |             |           |           |
          |             +-----------+-----------+
          |                         |
          |                 Invariant Checker
          |                         |
          |                   Audit Service
          |                         |
          |                    Database
          |                         |
          +---------- API ----------+
```

## 🛠️ Technology Stack

| Layer           | Technologies              |
| --------------- | ------------------------- |
| Frontend        | React.js, JavaScript, CSS |
| Build Tool      | Vite                      |
| Backend         | Python, FastAPI           |
| API             | REST API                  |
| Validation      | Pydantic                  |
| Database        | SQLite                    |
| Testing         | Pytest                    |
| API Testing     | Swagger UI                |
| Version Control | Git, GitHub               |

---

## 📂 Project Structure

```text
VoiceGuard-AI/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes.py
│   │   ├── core/
│   │   │   ├── pii_detector.py
│   │   │   ├── policy_engine.py
│   │   │   ├── risk_engine.py
│   │   │   └── invariant_checker.py
│   │   ├── database/
│   │   │   └── db.py
│   │   ├── models/
│   │   │   └── schemas.py
│   │   ├── services/
│   │   │   └── audit_service.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── voiceguard.db
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── docs/
│   └── performance_results.md
│
├── sample_data/
│
├── tests/
│   ├── load_test.py
│   └── test_invariants.py
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Python 3.10 or above
- Node.js and npm
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/prachi280503/VoiceGuard-AI.git

cd VoiceGuard-AI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
python -m uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 🔗 API Integration

The frontend communicates with the FastAPI backend through REST API endpoints.

API version prefix:

```text
/api/v1
```

Interactive API documentation is available through Swagger UI:

`http://127.0.0.1:8000/docs`

---

## 📊 Performance Testing

VoiceGuard AI was evaluated using a local development environment load test.

| Metric          |             Result |
| --------------- | -----------------: |
| Total Calls     |             10,000 |
| Failed Calls    |                  0 |
| Processing Time |    129.003 seconds |
| Throughput      | 77.52 calls/second |

**Note:** These figures represent a local development benchmark and are not a production capacity guarantee.

---

## 🔒 Security & Privacy

The platform includes:

- PII detection mechanisms.
- Sensitive information identification.
- Policy violation checks.
- Compliance validation.
- Audit record generation.

**Important:** This project is a prototype and should undergo security, privacy, and production-readiness reviews before handling real customer information.

---

## 🔮 Future Enhancements

- Real-time voice stream processing.
- Speech-to-text integration.
- Advanced machine learning-based risk classification.
- Role-based authentication and authorization.
- Advanced compliance reporting.
- Cloud deployment and scalable infrastructure.
- Automated alerts for high-risk interactions.

---

## 👩‍💻 Author

**Prachi Birle**

B.Tech – Artificial Intelligence & Machine Learning

GitHub: [@prachi280503](https://github.com/prachi280503)

Project: [VoiceGuard AI](https://github.com/prachi280503/VoiceGuard-AI)

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub!

**Built with ❤️ using React, FastAPI and Python.**
