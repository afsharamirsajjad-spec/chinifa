@echo off
title Chinify Audio Check
cd /d "%~dp0tools"
netstat -ano | findstr ":8099" | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 goto open
echo Starting Chinify audio-check server on port 8099...
start "Chinify Admin Server 8099" /min python -X utf8 admin_server.py 8099
timeout /t 3 /nobreak >nul
:open
start "" "http://127.0.0.1:8099/tools/admin/audio-check.html?lesson=1"
exit
