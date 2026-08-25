@echo off
title Yashraj PMS Direct API Bridge (Port 5000)
echo ========================================================
echo   Yashraj PMS - Direct API Bridge (Local SQL Server)
echo ========================================================
echo.
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  npm install
)
echo Starting Bridge on http://localhost:5000...
node server.js
pause
