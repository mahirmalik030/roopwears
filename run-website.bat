@echo off
title ROOP WEARS - Local Web Server
echo ========================================================
echo               ROOP WEARS - LOCAL SERVER
echo ========================================================
echo.
echo Launching Google Chrome / Default Browser...
start "" "http://localhost:3000"
echo Server listening at: http://localhost:3000
echo.
echo Press Ctrl+C in this window to stop the server anytime.
echo.
node server.js
pause
