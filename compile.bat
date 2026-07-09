@echo off
echo ==========================================================
echo           COMPILING SYSTEM RESOURCES
echo ==========================================================
echo.

echo [1/4] Installing Frontend Dependencies & Building React App...
cd frontend
call npm install --legacy-peer-deps
call npm run build
cd ..

echo.
echo [2/4] Cleaning old static resources in Spring Boot backend...
if exist backend\src\main\resources\static (
    rmdir /s /q backend\src\main\resources\static
)
mkdir backend\src\main\resources\static

echo.
echo [3/4] Copying compiled React assets to Backend static folder...
xcopy /s /e /y "frontend\dist\*" "backend\src\main\resources\static\"

echo.
echo [4/4] Compiling Spring Boot Java project...
cd backend
call mvnw.cmd clean compile
cd ..

echo.
echo ==========================================================
echo        Unified Compilation completed successfully!
echo ==========================================================
pause
