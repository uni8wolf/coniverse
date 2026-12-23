@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Coniverse needs Node.js 18 or newer.
  echo Install it from https://nodejs.org/ by choosing the LTS button, then double-click this file again.
  echo.
  pause
  exit /b 1
)
node serve.mjs --open
if errorlevel 1 (
  echo.
  pause
)
endlocal
