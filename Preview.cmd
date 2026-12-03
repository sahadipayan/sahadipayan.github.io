@echo off
cd /d "%~dp0"
python build.py
if errorlevel 1 (
  pause
  exit /b 1
)
echo.
echo Portfolio preview: http://127.0.0.1:8765/
echo Keep this window open while viewing. Press Ctrl+C to stop.
echo.
start "" "http://127.0.0.1:8765/"
python -m http.server 8765 --bind 127.0.0.1 --directory dist
pause
