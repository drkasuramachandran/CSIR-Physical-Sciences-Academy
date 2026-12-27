@echo off
if "%~1"=="backend" goto backend
if "%~1"=="frontend" goto frontend
py -3.11 --version >nul 2>&1 || goto nopython
where npm >nul 2>&1 || goto nonode
start "CSIR API" cmd /k call "%~f0" backend
start "CSIR Frontend" cmd /k call "%~f0" frontend
echo Starting. The website opens in your browser when it is ready.
timeout /t 8 >nul
exit /b

:backend
cd /d "%~dp0backend"
if not exist ".venv\Scripts\python.exe" py -3.11 -m venv .venv
".venv\Scripts\python.exe" -m pip install -q -r requirements.txt || goto failed
".venv\Scripts\python.exe" -m uvicorn app.main:app --host 127.0.0.1 --port 8000
goto :eof

:frontend
cd /d "%~dp0frontend"
if not exist "node_modules\.bin\vite.cmd" call npm install || goto failed
call npm run dev -- --port 5173 --strictPort --open
goto :eof

:failed
echo Installation failed. Copy the messages above and share them.
goto :eof

:nopython
echo Python 3.11 was not found.
pause
exit /b 1

:nonode
echo Node.js was not found.
pause
exit /b 1
