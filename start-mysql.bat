@echo off
echo Demarrage de MySQL80...
net start MySQL80
if %errorlevel% equ 0 (
    echo MySQL80 a demarre avec succes!
) else (
    echo Erreur lors du demarrage de MySQL80
)
pause
