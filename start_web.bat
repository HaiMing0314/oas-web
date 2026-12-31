@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo [oas-web] Freeing port 22288 if already in use...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":22288" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>nul
)

set "PY=python"
if exist "toolkit\python.exe" set "PY=toolkit\python.exe"

echo [oas-web] Starting OnmyojiAutoScript server with oas-web console...
start "" "http://127.0.0.1:22288/"
"%PY%" server.py
pause
