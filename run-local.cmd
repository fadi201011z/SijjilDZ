@echo off
setlocal EnableExtensions

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Install Node.js 20+ from https://nodejs.org then try again.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm is not available in PATH.
  pause
  exit /b 1
)

echo ==========================================
echo   SijjilDZ - Local Run
echo ==========================================
echo.

if not exist "server\node_modules\" (
  echo [1/4] Installing server dependencies...
  pushd "%~dp0server"
  call npm install
  if errorlevel 1 (
    echo [ERROR] Failed to install server dependencies.
    popd
    pause
    exit /b 1
  )
  popd
) else (
  echo [1/4] Server dependencies already installed.
)

if not exist "app\node_modules\" (
  echo [2/4] Installing web app dependencies...
  pushd "%~dp0app"
  call npm install
  if errorlevel 1 (
    echo [ERROR] Failed to install web app dependencies.
    popd
    pause
    exit /b 1
  )
  popd
) else (
  echo [2/4] Web app dependencies already installed.
)

echo [3/4] Starting API server (http://localhost:3001)...
start "SijjilDZ API Server" /D "%~dp0server" cmd /k "set NODE_ENV=development&& set COOKIE_SECURE=false&& set FRONTEND_ORIGIN=http://localhost:5173&& npm run dev"

echo [4/4] Starting web app (http://localhost:5173)...
start "SijjilDZ Web App" /D "%~dp0app" cmd /k "npm run dev"

echo.
echo Waiting a few seconds for services to start...
timeout /t 6 /nobreak >nul
start "" "http://localhost:5173"

echo.
echo ------------------------------------------
echo  Web app:  http://localhost:5173
echo  API:      http://localhost:3001/api/health
echo ------------------------------------------
echo  Two windows were opened (server + web).
echo  Close them to stop SijjilDZ.
echo ------------------------------------------
echo.
pause
