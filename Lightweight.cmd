@echo off
setlocal
cd /d "%~dp0"
node scripts/session.mjs --launch
if errorlevel 1 pause
