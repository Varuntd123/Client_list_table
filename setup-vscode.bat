@echo off
echo Setting up VS Code configuration for Client List Table project...

REM Create .vscode directory if it doesn't exist
if not exist ".vscode" mkdir .vscode

REM Copy configuration files
echo Copying VS Code configuration files...
copy vscode-launch.json .vscode\launch.json
copy vscode-settings.json .vscode\settings.json
copy vscode-extensions.json .vscode\extensions.json

echo.
echo VS Code setup complete!
echo.
echo Next steps:
echo 1. Open project in VS Code: code .
echo 2. Install recommended extensions when prompted
echo 3. Run: npm install
echo 4. Run: npm run dev
echo 5. Open http://localhost:3000
echo.
pause
