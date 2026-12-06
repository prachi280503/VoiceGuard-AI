# 🛡️ VoiceGuard AI
### AI-Powered Voice Call Compliance & Risk Monitoring Platform

<p align="center">
  <strong>Intelligent • Secure • Explainable • Real-Time Compliance</strong>
</p>

<p align="center">
  <a href="https://voiceguard-ai-frontend-anc9.onrender.com">
    <img src="https://img.shields.io/badge/Live_Demo-Visit_Website-success?style=for-the-badge" />
  </a>
  <a href="https://voiceguard-ai-backend-0em6.onrender.com/docs">
    <img src="https://img.shields.io/badge/API-Swagger_Docs-009688?style=for-the-badge&logo=fastapi" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-blue?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Deployment-Render-purple?logo=render" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

---

## 🌐 Live Deployment

**Experience VoiceGuard AI online!**

| Component | Live Link |
|---|---|
| 🌍 Frontend Website | [Open VoiceGuard AI](https://voiceguard-ai-frontend-anc9.onrender.com) |
| ⚙️ Backend API | [Open Backend](https://voiceguard-ai-backend-0em6.onrender.com) |
| 📚 API Documentation | [Swagger UI](https://voiceguard-ai-backend-0em6.onrender.com/docs) |

**Deployment Platform:** Render

Both frontend and backend are deployed independently and communicate through REST APIs.

---

## 🚀 Overview

VoiceGuard AI is an AI-powered voice call compliance and risk monitoring platform designed to analyze voice call data, identify potential compliance risks, and maintain audit records.

The platform provides a modern web interface backed by a FastAPI application, enabling users to submit individual or bulk call analysis requests and retrieve audit records.

It aims to make voice call compliance monitoring more intelligent, efficient, and accessible.

## ✨ Key Features

- 🤖 **AI-Powered Call Analysis:** Analyze individual call records.
- 📊 **Bulk Call Analysis:** Submit multiple calls for analysis.
- 🛡️ **Compliance Monitoring:** Support voice call compliance and risk assessment workflows.
- 📁 **Audit Records:** Retrieve previously generated call audit records.
- ⚡ **REST API:** FastAPI-powered backend endpoints.
- 💻 **Interactive Frontend:** React-based user interface.
- 📚 **API Documentation:** Interactive Swagger documentation.
- ☁️ **Cloud Deployment:** Independently deployed frontend and backend.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| Styling | CSS |
| Backend | Python, FastAPI |
| API | REST API |
| Server | Uvicorn |
| Deployment | Render |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

```text
VoiceGuard-AI/
│
├── backend/
│   ├── app/
│   │   └── main.py
│   ├── requirements.txt
│   └── ...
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
│   ├── package.json
│   └── vite.config.js
│
├── docs/
├── sample_data/
├── tests/
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run VoiceGuard AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/prachi280503/VoiceGuard-AI.git
```

### 2. Navigate to the Project

```bash
cd VoiceGuard-AI
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/api/v1/analyze` | Analyze an individual call |
| POST | `/api/v1/analyze/bulk` | Analyze multiple calls |
| GET | `/api/v1/audit/{callId}` | Retrieve a call audit record |

### Interactive API Documentation

Explore and test the backend API using Swagger UI:

👉 [VoiceGuard AI – Swagger Documentation](https://voiceguard-ai-backend-0em6.onrender.com/docs)

## 🔐 Environment Variables

The frontend uses Vite environment variables to communicate with the backend.

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

For production, the Render frontend environment variable is configured as:

```env
VITE_API_URL=https://voiceguard-ai-backend-0em6.onrender.com
```

Do not commit private API keys, passwords, or other secrets to GitHub.

## ☁️ Deployment

VoiceGuard AI is deployed on Render.

**Frontend Deployment**
- Platform: Render Static Site
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Root directory: `frontend`

**Backend Deployment**
- Platform: Render Web Service
- Runtime: Python
- Root directory: `backend`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### Production Links

- [Live Application](https://voiceguard-ai-frontend-anc9.onrender.com)
- [Backend Service](https://voiceguard-ai-backend-0em6.onrender.com)
- [API Documentation](https://voiceguard-ai-backend-0em6.onrender.com/docs)

## 🧪 Testing

Run