# 🚀 Upload MedVault to GitHub - Complete Guide

## Prerequisites

1. **Git installed** - Check with: `git --version`
2. **GitHub account** - Create at https://github.com
3. **GitHub repository created** - Create a new repo on GitHub

---

## Step-by-Step Instructions

### Step 1: Check Git Status

First, check if Git is already initialized:

```bash
git status
```

If you see "not a git repository", continue to Step 2.
If Git is already initialized, skip to Step 3.

---

### Step 2: Initialize Git Repository (if needed)

```bash
# Initialize Git in your project
git init

# Check status
git status
```

---

### Step 3: Configure Git (First Time Only)

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

---

### Step 4: Create/Update .gitignore

Make sure you have a proper .gitignore file to exclude unnecessary files:

```bash
# Check if .gitignore exists
type .gitignore
```

If it doesn't exist or needs updating, the file should contain:

```
# Dependencies
node_modules/
frontend/node_modules/
backend/node_modules/

# Environment variables
.env
.env.local
.env.production

# Build outputs
frontend/dist/
frontend/build/
backend/dist/

# Logs
*.log
npm-debug.log*
logs/

# OS files
.DS_Store
Thumbs.db
desktop.ini

# IDE
.vscode/
.idea/
*.swp
*.swo

# Blockchain artifacts
blockchain-network/crypto-config/
blockchain-network/channel-artifacts/
blockchain-network/organizations/
*.tar.gz

# Uploaded files
backend/uploads/
uploads/

# Test files
test-results/
coverage/
```

---

### Step 5: Add All Files to Git

```bash
# Add all files to staging
git add .

# Check what will be committed
git status
```

---

### Step 6: Create Initial Commit

```bash
# Commit with a message
git commit -m "Initial commit: MedVault - Blockchain Medical Records System"
```

---

### Step 7: Create GitHub Repository

1. Go to https://github.com
2. Click the **"+"** icon (top right)
3. Select **"New repository"**
4. Fill in:
   - **Repository name**: `medvault` or `MedVault`
   - **Description**: `Blockchain-based Medical Records Management System with Hyperledger Fabric`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README (we already have one)
5. Click **"Create repository"**

---

### Step 8: Connect to GitHub Repository

After creating the repo, GitHub will show you commands. Use these:

```bash
# Add GitHub as remote origin (replace with YOUR repository URL)
git remote add origin https://github.com/YOUR_USERNAME/medvault.git

# Verify remote was added
git remote -v
```

**Example:**
```bash
git remote add origin https://github.com/shivamgupta/medvault.git
```

---

### Step 9: Push to GitHub

```bash
# Push to GitHub (main branch)
git push -u origin main
```

**If you get an error about "master" vs "main":**

```bash
# Rename branch to main
git branch -M main

# Then push
git push -u origin main
```

---

### Step 10: Verify Upload

1. Go to your GitHub repository URL
2. Refresh the page
3. You should see all your files!

---

## 🔐 Authentication Options

### Option 1: HTTPS with Personal Access Token (Recommended)

If prompted for password:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "MedVault Upload"
4. Select scopes: `repo` (full control)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. Use this token as your password when pushing

### Option 2: SSH (Advanced)

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Copy public key
type %USERPROFILE%\.ssh\id_ed25519.pub

# Add to GitHub: Settings → SSH and GPG keys → New SSH key
# Then use SSH URL instead:
git remote set-url origin git@github.com:YOUR_USERNAME/medvault.git
```

---

## 📝 Future Updates

After making changes to your code:

```bash
# Check what changed
git status

# Add changed files
git add .

# Or add specific files
git add frontend/src/pages/Login.jsx

# Commit with descriptive message
git commit -m "Fix: Doctor login role assignment bug"

# Push to GitHub
git push
```

---

## 🌿 Working with Branches (Optional)

```bash
# Create a new branch for features
git checkout -b feature/new-feature

# Make changes, then commit
git add .
git commit -m "Add new feature"

# Push branch to GitHub
git push -u origin feature/new-feature

# Switch back to main
git checkout main

# Merge feature branch
git merge feature/new-feature
```

---

## 🔄 Common Git Commands

```bash
# View commit history
git log

# View short history
git log --oneline

# Check current branch
git branch

# Pull latest changes from GitHub
git pull

# Discard local changes
git checkout -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View differences
git diff

# View remote repositories
git remote -v
```

---

## ⚠️ Troubleshooting

### Problem: "fatal: not a git repository"
**Solution:**
```bash
git init
```

### Problem: "failed to push some refs"
**Solution:**
```bash
# Pull first, then push
git pull origin main --rebase
git push origin main
```

### Problem: "Permission denied"
**Solution:** Use Personal Access Token instead of password

### Problem: "Large files"
**Solution:** Add to .gitignore or use Git LFS
```bash
# Install Git LFS
git lfs install

# Track large files
git lfs track "*.pdf"
git lfs track "*.zip"
```

### Problem: "Merge conflicts"
**Solution:**
```bash
# View conflicts
git status

# Edit conflicted files manually
# Then:
git add .
git commit -m "Resolve merge conflicts"
git push
```

---

## 📋 Complete Command Sequence (Copy-Paste)

```bash
# 1. Initialize (if needed)
git init

# 2. Configure (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 3. Add all files
git add .

# 4. Commit
git commit -m "Initial commit: MedVault - Blockchain Medical Records System"

# 5. Add remote (replace with YOUR URL)
git remote add origin https://github.com/YOUR_USERNAME/medvault.git

# 6. Rename branch to main (if needed)
git branch -M main

# 7. Push to GitHub
git push -u origin main
```

---

## 🎯 Quick Reference Card

| Task | Command |
|------|---------|
| Check status | `git status` |
| Add all files | `git add .` |
| Add specific file | `git add filename` |
| Commit | `git commit -m "message"` |
| Push | `git push` |
| Pull | `git pull` |
| View history | `git log` |
| Create branch | `git checkout -b branch-name` |
| Switch branch | `git checkout branch-name` |
| View branches | `git branch` |
| Clone repo | `git clone URL` |

---

## 📦 What Gets Uploaded

✅ **Included:**
- All source code (frontend, backend, blockchain)
- Configuration files
- Documentation (README, guides)
- Scripts
- Package.json files

❌ **Excluded (via .gitignore):**
- node_modules/
- .env files
- Build outputs
- Log files
- Uploaded user files
- IDE settings

---

## 🌟 Enhance Your GitHub Repository

### Add a Great README Badge

Add these to your README.md:

```markdown
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![Hyperledger Fabric](https://img.shields.io/badge/Hyperledger-Fabric-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)
```

### Add Topics

On GitHub repository page:
- Click ⚙️ (Settings icon) next to "About"
- Add topics: `blockchain`, `healthcare`, `hyperledger-fabric`, `react`, `nodejs`, `medical-records`

### Create a LICENSE

Add a LICENSE file (MIT License recommended):
```bash
# GitHub will help you add this through the web interface
# Repository → Add file → Create new file → Name it "LICENSE"
# Choose a license template
```

---

## ✅ Verification Checklist

After uploading, verify:

- [ ] All folders visible on GitHub
- [ ] README.md displays correctly
- [ ] .gitignore working (no node_modules)
- [ ] All documentation files present
- [ ] Repository description added
- [ ] Topics/tags added
- [ ] License added (optional)
- [ ] Repository is Public/Private as intended

---

## 🎉 Success!

Your MedVault project is now on GitHub! 

**Share your repository:**
```
https://github.com/YOUR_USERNAME/medvault
```

**Clone command for others:**
```bash
git clone https://github.com/YOUR_USERNAME/medvault.git
```

---

**Need help?** Check GitHub's documentation: https://docs.github.com
