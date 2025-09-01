@echo off
echo Starting Portfolio Website...
echo.

echo Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install root dependencies
    pause
    exit /b 1
)

echo Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Failed to install server dependencies
    pause
    exit /b 1
)

echo Installing client dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo Failed to install client dependencies
    pause
    exit /b 1
)

echo.
echo Setup complete! 
echo.
echo To seed the database with sample data, run:
echo   cd server && npm run seed
echo.
echo To start the application, run:
echo   npm run dev
echo.
echo Default admin credentials:
echo   Email: admin@portfolio.com
echo   Password: admin123
echo.
pause
