# 🛡️ VoiceGuard AI
### AI-Powered Voice Call Compliance & Risk Monitoring Platform

<p align="center">
  **Intelligent • Secure • Explainable • Real-Time Compliance**
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-blue?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

---

## 🚀 Overview

**VoiceGuard AI** is an AI-powered voice call compliance and risk monitoring platform designed to analyze voice call data, identify potential compliance risks, and maintain audit records.

The platform provides a web-based interface backed by a FastAPI application, enabling users to submit individual or bulk call analysis requests and retrieve audit records.

It aims to make voice call compliance monitoring more intelligent, efficient, and accessible.

## ✨ Key Features

- **AI-Powered Call Analysis:** Analyze individual call records.
- **Bulk Call Analysis:** Submit multiple calls for analysis.
- **Compliance Monitoring:** Support voice call compliance and risk assessment workflows.
- **Audit Records:** Retrieve previously generated call audit records.
- **REST API:** FastAPI-powered backend endpoints.
- **Interactive Frontend:** React-based user interface.
- **API Documentation:** Interactive Swagger UI through FastAPI.
- **Cloud Deployment:** Backend and frontend deployed independently.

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

Open a terminal:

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

Backend will run at:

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

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

The backend exposes the following endpoints through its API interface.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/api/v1/analyze` | Analyze an individual call |
| POST | `/api/v1/analyze/bulk` | Analyze multiple calls |
| GET | `/api/v1/audit/{callId}` | Retrieve a call audit record |

### API Documentation

FastAPI automatically provides interactive API documentation.

```text
http://127.0.0.1:8000/docs
```

## 🌐 Live Deployment

VoiceGuard AI is deployed using Render.

| Component | Platform | Status |
|---|---|---|
| Frontend | Render Static Site | Live |
| Backend | Render Web Service | Live |
| API Documentation | FastAPI Swagger | Live |

### 🚀 Access the Application

- **Live Website:** [VoiceGuard AI Frontend](YOUR_FRONTEND_URL)
- **Backend API:** [VoiceGuard AI Backend](YOUR_BACKEND_URL)
- **Swagger Documentation:** [Explore API Docs](YOUR_BACKEND_URL/docs)

> Replace the three placeholder URLs with your actual Render deployment URLs.

## 🔐 Environment Variables

The frontend uses Vite environment variables to connect to the backend.

Create a `.env` file inside the frontend directory:

```env
V