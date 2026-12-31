@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "PY=python"
if exist "..\OnmyojiAutoScript-easy-install\toolkit\python.exe" set "PY=..\OnmyojiAutoScript-easy-install\toolkit\python.exe"

echo [oas-web] Starting standalone console (zero changes to OAS)...
"%PY%" serve.py %*
pause
