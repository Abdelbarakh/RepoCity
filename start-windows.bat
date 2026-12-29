@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  if not exist ".venv\Scripts\python.exe" python -m venv .venv
) else (
  if not exist ".venv\Scripts\python.exe" py -m venv .venv
)
if not exist ".venv\Scripts\python.exe" (
  echo Install Python 3.11 or newer and try again.
  pause
  exit /b 1
)
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 (
  echo Dependency installation failed.
  pause
  exit /b 1
)
echo RepoCity: http://127.0.0.1:8000
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process 'http://127.0.0.1:8000'"
".venv\Scripts\python.exe" -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
pause
