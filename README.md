# HUMNEX – VS Code / Antigravity Starter

This is a starter scaffold for the HUMNEX staged prototype. It is not a complete production system.

## Requirements
- Node.js LTS
- Python 3.11+
- Git
- VS Code or Google Antigravity

## Frontend
```powershell
cd frontend
npm install
npm run dev
```

## Backend
```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API docs: http://127.0.0.1:8000/docs

## Important
- Demo data only; no real payments or identity verification.
- Vertex AI integration is intentionally not configured. Add it server-side after setting up Google Cloud credentials.
- Never commit `.env`, service account keys, tokens or personal data.
- Review all AI-generated code and run tests before merging.
