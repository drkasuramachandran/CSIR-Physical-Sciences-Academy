@echo off
echo Stopping local CSIR Academy processes...
taskkill /FI "WINDOWTITLE eq CSIR API*" /T /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq CSIR Frontend*" /T /F >nul 2>&1
echo Done.
