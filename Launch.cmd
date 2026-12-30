@echo off
setlocal
cd /d "%~dp0"
node scripts/session.mjs --launch --full
if errorlevel 1 pause
