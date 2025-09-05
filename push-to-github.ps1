# Complete PowerShell Script to Push Client List Table to GitHub
# Repository: https://github.com/Varuntd123/Client_list_table

Write-Host "🚀 Starting GitHub Repository Setup and Push Process..." -ForegroundColor Green
Write-Host ""

# Step 1: Navigate to project directory
Write-Host "📁 Navigating to project directory..." -ForegroundColor Yellow
Set-Location "C:\Users\Varun TD\Desktop\CreateEXP\client-list-table"
Write-Host "Current directory: $(Get-Location)" -ForegroundColor Cyan

# Step 2: Check if Git is installed
Write-Host ""
Write-Host "🔧 Checking Git installation..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✅ Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git not found. Please install Git first." -ForegroundColor Red
    exit 1
}

# Step 3: Initialize Git repository (if not already done)
Write-Host ""
Write-Host "📦 Initializing Git repository..." -ForegroundColor Yellow
git init
Write-Host "✅ Git repository initialized" -ForegroundColor Green

# Step 4: Configure Git user (if not already configured)
Write-Host ""
Write-Host "👤 Configuring Git user..." -ForegroundColor Yellow
$gitUserName = git config --global user.name
$gitUserEmail = git config --global user.email

if (-not $gitUserName) {
    Write-Host "Setting Git username..." -ForegroundColor Cyan
    git config --global user.name "Varuntd123"
}

if (-not $gitUserEmail) {
    Write-Host "Setting Git email..." -ForegroundColor Cyan
    git config --global user.email "your-email@example.com"
}

Write-Host "✅ Git user configured" -ForegroundColor Green

# Step 5: Add all files to staging
Write-Host ""
Write-Host "📋 Adding all files to Git staging..." -ForegroundColor Yellow
git add .
Write-Host "✅ All files added to staging area" -ForegroundColor Green

# Step 6: Check status
Write-Host ""
Write-Host "📊 Checking Git status..." -ForegroundColor Yellow
git status

# Step 7: Create initial commit
Write-Host ""
Write-Host "💾 Creating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Complete Client List Table with Sort Configuration Panel

Features:
- Multi-criteria sorting with sidebar panel
- Real-time table updates
- TypeScript + Tailwind CSS
- VS Code debugging setup
- localStorage and URL persistence
- Responsive design matching reference image"

Write-Host "✅ Initial commit created" -ForegroundColor Green

# Step 8: Add GitHub remote repository
Write-Host ""
Write-Host "🌐 Adding GitHub remote repository..." -ForegroundColor Yellow
try {
    git remote add origin https://github.com/Varuntd123/Client_list_table.git
    Write-Host "✅ Remote repository added" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Remote already exists, updating..." -ForegroundColor Yellow
    git remote set-url origin https://github.com/Varuntd123/Client_list_table.git
}

# Step 9: Set main branch
Write-Host ""
Write-Host "🌿 Setting main branch..." -ForegroundColor Yellow
git branch -M main
Write-Host "✅ Main branch set" -ForegroundColor Green

# Step 10: Push to GitHub
Write-Host ""
Write-Host "🚀 Pushing to GitHub repository..." -ForegroundColor Yellow
Write-Host "Note: You may be prompted for GitHub credentials" -ForegroundColor Cyan

try {
    git push -u origin main
    Write-Host ""
    Write-Host "🎉 SUCCESS! Project pushed to GitHub!" -ForegroundColor Green
    Write-Host "Repository URL: https://github.com/Varuntd123/Client_list_table" -ForegroundColor Cyan
} catch {
    Write-Host ""
    Write-Host "❌ Push failed. This might be due to:" -ForegroundColor Red
    Write-Host "   1. Authentication issues (GitHub credentials)" -ForegroundColor Yellow
    Write-Host "   2. Repository doesn't exist on GitHub" -ForegroundColor Yellow
    Write-Host "   3. Network connectivity issues" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Solutions:" -ForegroundColor Cyan
    Write-Host "   1. Create the repository on GitHub first: https://github.com/new" -ForegroundColor White
    Write-Host "   2. Use GitHub CLI: gh auth login" -ForegroundColor White
    Write-Host "   3. Use GitHub Desktop for easier authentication" -ForegroundColor White
}

# Step 11: Final status check
Write-Host ""
Write-Host "📊 Final repository status:" -ForegroundColor Yellow
git remote -v
git branch -a
git log --oneline -5

Write-Host ""
Write-Host "✅ Script completed!" -ForegroundColor Green
Write-Host "Repository: https://github.com/Varuntd123/Client_list_table" -ForegroundColor Cyan
