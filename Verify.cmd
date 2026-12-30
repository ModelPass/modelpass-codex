@echo off
setlocal
cd /d "%~dp0"
node scripts/session.mjs --launch --full --verify
pause
