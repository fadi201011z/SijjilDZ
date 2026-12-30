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

set "CARGO_CMD=cargo"
where cargo >nul 2>nul
if errorlevel 1 (
  if exist "%USERPROFILE%\.cargo\bin\cargo.exe" (
    set "CARGO_CMD=%USERPROFILE%\.cargo\bin\cargo.exe"
    set "PATH=%USERPROFILE%\.cargo\bin;%PATH%"
  ) else (
    echo ==========================================
    echo   SijjilDZ - Desktop Admin
    echo ==========================================
    echo.
    echo [ERROR] Rust/Cargo is not installed.
    echo The desktop app uses Tauri and requires Rust.
    echo.
    echo Install Rust from: https://rustup.rs/
    echo After installing, restart your PC/terminal and run this file again.
    echo.
    echo Alternative: run "run-local.cmd" to open the web version,
    echo then go to http://localhost:5173/admin/login
    echo.
    pause
    exit /b 1
  )
)

echo ==========================================
echo   SijjilDZ - Desktop Admin (Tauri)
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

if not exist "app-desktop\node_modules\" (
  echo [2/4] Installing desktop app dependencies...
  pushd "%~dp0app-desktop"
  call npm install
  if errorlevel 1 (
    echo [ERROR] Failed to install desktop app dependencies.
    popd
    pause
    exit /b 1
  )
  popd
) else (
  echo [2/4] Desktop app dependencies already installed.
)

echo [3/4] Starting API server (http://localhost:3001)...
start "SijjilDZ API Server" /D "%~dp0server" cmd /k "set NODE_ENV=development&& set COOKIE_SECURE=false&& set FRONTEND_ORIGIN=http://localhost:5173&& npm run dev"

echo [4/4] Starting desktop app (Tauri dev)...
echo      First run may take several minutes (Rust build).
echo.
pushd "%~dp0app-desktop"
call npm run tauri dev
set "TAURI_EXIT=%ERRORLEVEL%"
popd

if not "%TAURI_EXIT%"=="0" (
  echo.
  echo [ERROR] Desktop app failed to start (exit code %TAURI_EXIT%).
  echo Make sure Rust and Tauri prerequisites are installed:
  echo https://tauri.app/start/prerequisites/
  echo.
  pause
  exit /b %TAURI_EXIT%
)

pause
