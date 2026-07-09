@echo off
echo =============================================================
echo   Starting AI-Based Dropout Prediction & Counseling System
echo =============================================================
echo.

echo [1/2] Starting Python ML Service in a background window...
start "ML Service - FastAPI" cmd.exe /c "setup-ml.bat"

echo [2/2] Starting Spring Boot Backend (Serving Frontend on Port 8080)...
echo Connect to: http://localhost:8080
echo.
cd backend
call mvnw.cmd spring-boot:run
cd ..
