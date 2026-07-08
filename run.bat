@echo off
echo Starting Backend (Spring Boot)...
start "Backend - Spring Boot" cmd /k "cd backend && mvnw spring-boot:run"

echo Starting Frontend (Vite/React)...
start "Frontend - React" cmd /k "cd frontend && npm run dev"

echo Both applications are starting up in separate windows!
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
pause
