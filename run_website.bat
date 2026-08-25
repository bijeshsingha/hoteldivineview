@echo off
title Hotel Divine View - Direct Booking Website (Port 3000)
echo ========================================================
echo   Hotel Divine View - Direct Booking Website (Next.js)
echo ========================================================
echo.
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting Next.js Dev Server on http://localhost:3000...
start http://localhost:3000
npm run dev
