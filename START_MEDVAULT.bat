@echo off
echo.
echo ========================================
echo   MedVault - Starting System
echo ========================================
echo.

echo [1/3] Starting Backend Server...
start "MedVault Backend" cmd /k "cd backend && npm start"
timeout /t 5 /nobreak >nul

echo [2/3] Starting Frontend Server...
start "MedVault Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 3 /nobreak >nul

echo [3/3] Opening Browser...
timeout /t 5 /nobreak >nul
start http://localhost:5173

echo.
echo ========================================
echo   MedVault is Ready!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Doctor Login Credentials:
echo   Email:    shivamgupta1046@gmail.com
echo   Password: Doctor@123
echo.
echo Press any key to exit this window...
echo (Backend and Frontend will keep running)
pause >nul
