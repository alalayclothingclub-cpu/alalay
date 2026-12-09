@echo off
title ALALAY local
set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"
cd /d "%~dp0"
echo.
echo  Iniciando ALALAY en http://localhost:5500 ...
start "" "http://localhost:5500/admin.html"
node server.js
pause
