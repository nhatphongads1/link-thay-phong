@echo off
cd /d "%~dp0"
start "" http://127.0.0.1:5190
npx --yes http-server -p 5190 -c-1 .
