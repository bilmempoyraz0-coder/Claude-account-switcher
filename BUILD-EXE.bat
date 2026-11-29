@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist package.json (
  echo.
  echo ERROR: package.json was not found next to this file.
  echo You are probably running this from inside a zip/rar archive.
  echo Right-click the zip, choose "Extract All", open the extracted folder, and run BUILD-EXE.bat from there.
  echo.
  pause
  exit /b
)
where node >nul 2>nul || (echo Node.js is not installed. Install it from https://nodejs.org and run this again. & pause & exit /b)
call npm install
call npm run dist
echo.
echo Done! Run ClaudeAccountSwitcher-Setup.exe from the dist folder to install.
start "" "%~dp0dist"
pause
