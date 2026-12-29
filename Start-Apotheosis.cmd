@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Install Node.js 24 or newer, or open dist\index.html for browser-only practice.
 pause
 exit /b 1
)
set PORT=4173
node server.mjs serve --open
if errorlevel 1 pause
