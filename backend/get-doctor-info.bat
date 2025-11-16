@echo off
echo.
echo ========================================
echo   Getting Doctor Information
echo ========================================
echo.
echo Starting backend server to create doctors...
echo.
start /B npm start
timeout /t 5 /nobreak >nul
echo.
echo Checking doctor accounts...
echo.
node show-doctor-ids.js
echo.
echo Press any key to exit...
pause >nul
