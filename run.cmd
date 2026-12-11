@echo off
chcp 65001 >nul
title ConfigurationST - запуск
echo ============================================
echo   ConfigurationST - запуск приложения
echo ============================================
echo.
echo [1/3] Запуск API (http://localhost:1101)...
start "ConfigurationST API" cmd /k dotnet run --project "%~dp0Svel.ConfigurationST.WebApiEndpoint"
echo [2/3] Запуск интерфейса (http://localhost:1100)...
start "ConfigurationST UI" cmd /k dotnet run --project "%~dp0Svel.ConfigurationST.MainWebUiApp"
echo [3/3] Ожидание запуска и открытие браузера...
timeout /t 10 >nul
start http://localhost:1100
echo.
echo Готово. Для остановки закройте окна "ConfigurationST API" и "ConfigurationST UI".
timeout /t 5 >nul
