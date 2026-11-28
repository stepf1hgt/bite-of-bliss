@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "tools\node.exe" (
  echo [Ошибка] Не найден tools\node.exe.
  pause
  exit /b 1
)

echo Проверьте, что PostgreSQL запущен.
echo Запускаем сайт на http://localhost:3001
start "" http://localhost:3001
"%~dp0tools\node.exe" "%~dp0node_modules\next\dist\bin\next" start -p 3001
pause
