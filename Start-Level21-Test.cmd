@echo off
cd /d "%~dp0"
set "PORT=8084"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 18 or newer first.
  pause
  exit /b 1
)
echo Starting Vaultaris Level 21 on http://127.0.0.1:%PORT%/?level21test=1
echo Keep this window open while playing. Press Ctrl+C to stop.
node serve.cjs
pause
