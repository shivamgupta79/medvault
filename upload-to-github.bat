@echo off
echo ========================================
echo   MedVault - GitHub Upload Script
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Git is installed. Proceeding...
echo.

REM Step 1: Check if already initialized
if not exist .git (
    echo [1/7] Initializing Git repository...
    git init
    echo.
) else (
    echo [1/7] Git repository already initialized.
    echo.
)

REM Step 2: Configure Git (if not already configured)
echo [2/7] Checking Git configuration...
git config user.name >nul 2>&1
if errorlevel 1 (
    set /p USERNAME="Enter your name: "
    set /p EMAIL="Enter your email: "
    git config --global user.name "%USERNAME%"
    git config --global user.email "%EMAIL%"
    echo Configuration saved!
) else (
    echo Git already configured.
)
echo.

REM Step 3: Add all files
echo [3/7] Adding all files to Git...
git add .
echo.

REM Step 4: Commit
echo [4/7] Creating commit...
git commit -m "Initial commit: MedVault - Blockchain Medical Records System"
echo.

REM Step 5: Get GitHub repository URL
echo [5/7] GitHub Repository Setup
echo.
echo Please create a repository on GitHub first:
echo 1. Go to https://github.com/new
echo 2. Create a new repository named 'medvault'
echo 3. DO NOT initialize with README
echo 4. Copy the repository URL
echo.
set /p REPO_URL="Enter your GitHub repository URL (e.g., https://github.com/username/medvault.git): "

REM Step 6: Add remote
echo.
echo [6/7] Adding GitHub remote...
git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%
echo Remote added successfully!
echo.

REM Step 7: Rename branch and push
echo [7/7] Pushing to GitHub...
git branch -M main
echo.
echo Pushing to GitHub... (You may need to enter your credentials)
echo If prompted for password, use a Personal Access Token from:
echo https://github.com/settings/tokens
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Upload FAILED!
    echo ========================================
    echo.
    echo Common issues:
    echo 1. Authentication failed - Use Personal Access Token
    echo 2. Repository doesn't exist - Create it on GitHub first
    echo 3. Network issues - Check your internet connection
    echo.
    echo See GITHUB_UPLOAD_GUIDE.md for detailed help.
    pause
    exit /b 1
) else (
    echo.
    echo ========================================
    echo   SUCCESS! Project uploaded to GitHub
    echo ========================================
    echo.
    echo Your repository: %REPO_URL%
    echo.
    echo Next steps:
    echo 1. Visit your repository on GitHub
    echo 2. Add a description and topics
    echo 3. Share with others!
    echo.
)

pause
