@echo off
setlocal EnableExtensions
set "PATH=C:\Program Files\Git\cmd;%APPDATA%\npm;C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"

set "URL=%~1"
if not "%URL%"=="" goto haveurl

echo.
echo  Subir ALALAY2 a GitHub
echo  ----------------------
echo  1) Crea un repositorio VACIO (sin README) en https://github.com/new
echo     Nombre sugerido: alalay-web
echo  2) Copia su URL, por ejemplo: https://github.com/tu-usuario/alalay-web.git
echo.
set /p "URL=Pega la URL del repositorio: "

:haveurl
if "%URL%"=="" (
  echo Falta la URL.
  pause
  exit /b 1
)

git remote get-url origin >nul 2>&1
if errorlevel 1 (
  git remote add origin "%URL%"
) else (
  git remote set-url origin "%URL%"
)

git add -A
git commit -m "Actualizacion automatica"
git push -u origin main
if errorlevel 1 (
  echo.
  echo No se pudo subir. Si es la primera vez, GitHub te pedira iniciar sesion
  echo en una ventana del navegador: acepta y vuelve a ejecutar este archivo.
)
echo.
pause
