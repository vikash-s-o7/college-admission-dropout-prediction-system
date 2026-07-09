@echo off
echo ==========================================================
echo       Setting up Python ML Service Virtual Env
echo ==========================================================
cd ml-service

if not exist venv (
    echo [Python Setup] Creating virtual environment (venv)...
    python -m venv venv
) else (
    echo [Python Setup] Virtual environment (venv) already exists.
)

echo [Python Setup] Activating virtual environment...
call venv\Scripts\activate

echo [Python Setup] Installing Scikit-Learn, FastAPI and other libraries...
pip install -r requirements.txt

echo.
echo [Python Setup] Starting FastAPI microservice on http://localhost:8000...
uvicorn main:app --host 127.0.0.1 --port 8000
