@echo off
title Publicar ALALAY en Firebase
set "PATH=%APPDATA%\npm;C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo.
echo  Publicando https://alalay-ca6d1-3de57.web.app ...
echo.
call firebase deploy --only hosting:alalay-ca6d1-3de57,firestore:rules
echo.
pause
