@echo off
echo [1/2] Compiling Backend (Java/Maven)...
cd backend && call mvnw clean compile && cd ..

echo [2/2] Building Frontend (Vite/React)...
cd frontend && npm run build && cd ..

echo.
echo All components compiled successfully!
pause
