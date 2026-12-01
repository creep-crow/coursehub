@echo off
setlocal
cd /d "%~dp0"
title CourseHub Server (LAN ^& Local)
set "PYTHONUTF8=1"
for /d %%D in ("%~dp0Python\*") do (
  if /i not "%%~nxD"=="bin" if exist "%%~fD\python.exe" (
    "%%~fD\python.exe" -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>nul
    if not errorlevel 1 (
      set "PORTABLE_PY=%%~fD\python.exe"
      goto run_portable
    )
  )
)
set "PORTABLE_PY=%~dp0Python\bin\python.exe"
if exist "%PORTABLE_PY%" (
  "%PORTABLE_PY%" -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>nul
  if not errorlevel 1 goto run_portable
)
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>nul
  if not errorlevel 1 goto run_py
)
where python >nul 2>nul
if not errorlevel 1 (
  python -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>nul
  if not errorlevel 1 goto run_python
)
echo Python 3.10 or newer is required. Install Python and enable the launcher or PATH option.
pause
exit /b 1

:run_portable
"%PORTABLE_PY%" "%~dp0tools\harness_server.py" %*
goto finished

:run_py
py -3 "%~dp0tools\harness_server.py" %*
goto finished

:run_python
python "%~dp0tools\harness_server.py" %*

:finished
set "HARNESS_EXIT=%ERRORLEVEL%"
if not "%HARNESS_EXIT%"=="0" pause
exit /b %HARNESS_EXIT%
