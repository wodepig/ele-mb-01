@echo off
chcp 65001 >nul 2>&1
cd /d "%~dp0"
powershell -Command "$OutputEncoding = [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new(); .\ele-mb-01.exe --no-sandbox 2>&1 | Tee-Object -FilePath app.log"
pause
