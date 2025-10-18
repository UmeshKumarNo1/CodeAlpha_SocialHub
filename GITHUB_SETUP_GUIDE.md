# 📤 GitHub Setup Guide - CodeAlpha_SocialHub

This guide will help you push the SocialHub project to GitHub.

---

## 📋 Prerequisites

1. **GitHub Account** - Create one at https://github.com
2. **Git Installed** - Download from https://git-scm.com
3. **SSH Key or Personal Access Token** - For authentication

---

## 🚀 Step-by-Step Setup

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name**: `CodeAlpha_SocialHub`
3. **Description**: "A complete, production-ready social media platform built with Express.js, SQLite3, and Vanilla JavaScript"
4. **Visibility**: Public (or Private if you prefer)
5. **Initialize repository**: Leave unchecked (we already have files)
6. Click **Create repository**

---

### Step 2: Configure Git (First Time Only)

If you haven't configured git before, run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

### Step 3: Add Remote Repository

In your project directory, run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

### Step 4: Rename Branch (if needed)

```bash
git branch -M main
```

---

### Step 5: Push to GitHub

```bash
git push -u origin main
```

You'll be prompted to authenticate. Use:
- **Username**: Your GitHub username
- **Password**: Your personal access token (not your password)

---

## 🔑 Creating a Personal Access Token

If you don't have a personal access token:

1. Go to https://github.com/settings/tokens
2. Click **Generate new token**
3. Give it a name: `CodeAlpha_SocialHub`
4. Select scopes:
   - ✅ repo (full control of private repositories)
   - ✅ workflow (update GitHub Actions)
5. Click **Generate token**
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

---

## 🔐 Using SSH (Alternative)

For easier authentication without tokens:

### 1. Generate SSH Key

```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

Press Enter for all prompts to use defaults.

### 2. Add SSH Key to GitHub

```bash
# Copy the public key
cat ~/.ssh/id_ed25519.pub
```

1. Go to https://github.com/settings/keys
2. Click **New SSH key**
3. Paste the key
4. Click **Add SSH key**

### 3. Update Remote URL

```bash
git remote set-url origin git@github.com:YOUR_USERNAME/CodeAlpha_SocialHub.git
```

### 4. Push to GitHub

```bash
git push -u origin main
```

---

## 📝 Verify Upload

After pushing, verify your repository:

1. Go to https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub
2. You should see:
   - ✅ All files uploaded
   - ✅ README.md displayed
   - ✅ Commit history
   - ✅ File structure

---

## 📂 Repository Structure on GitHub

Your repository will have:

```
CodeAlpha_SocialHub/
├── backend/
│   ├── app.js
│   ├── package.json
│   └── data.db
├── frontend/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── .gitignore
├── README.md
├── README_GITHUB.md
├── QUICKSTART.md
├── FEATURES.md
├── API_DOCUMENTATION.md
└── ... (other documentation)
```

---

## 🔄 Making Updates

After the initial push, to update your repository:

```bash
# Make changes to your files
# Then:

git add .
git commit -m "Description of changes"
git push origin main
```

---

## 📊 Repository Settings

### Add Topics (Tags)

1. Go to your repository
2. Click **Settings** (gear icon)
3. Scroll to **Topics**
4. Add relevant topics:
   - `social-media`
   - `express`
   - `sqlite`
   - `javascript`
   - `web-app`
   - `full-stack`

### Add Description

1. Go to repository home
2. Click **Edit** (pencil icon)
3. Add description:
   ```
   A complete, production-ready social media platform with user authentication, 
   posts, comments, likes, follow system, messaging, and notifications.
   ```

### Add Website Link

If you deploy the app, add the live URL in the repository settings.

---

## 🌟 Make Your Repository Stand Out

### 1. Add a Badge to README

```markdown
![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Production%20Ready-brightgreen)
```

### 2. Add Screenshots

Create a `screenshots/` folder with images of:
- Home page
- Profile page
- Explore page
- Messages
- Notifications

### 3. Add Contributing Guidelines

Create `CONTRIBUTING.md` with:
- How to fork
- How to create branches
- Commit message format
- Pull request process

### 4. Add License

Create `LICENSE` file with MIT license text.

---

## 🐛 Troubleshooting

### "fatal: remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub.git
```

### "Permission denied (publickey)"

Use HTTPS instead of SSH:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub.git
```

### "fatal: 'origin' does not appear to be a 'git' repository"

Make sure you're in the correct directory:

```bash
cd /path/to/CodeAlpha_SocialHub
git remote -v
```

### "Updates were rejected because the tip of your current branch is behind"

```bash
git pull origin main
git push origin main
```

---

## 📚 Useful Git Commands

```bash
# Check status
git status

# View commit history
git log

# View remote URLs
git remote -v

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name

# Delete branch
git branch -d feature-name

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## 🎉 You're Done!

Your SocialHub project is now on GitHub! 🚀

### Next Steps:

1. ✅ Share the repository link
2. ✅ Add collaborators if needed
3. ✅ Enable GitHub Pages for documentation
4. ✅ Set up GitHub Actions for CI/CD
5. ✅ Create releases for versions

---

## 📞 Need Help?

- GitHub Docs: https://docs.github.com
- Git Docs: https://git-scm.com/doc
- Stack Overflow: https://stackoverflow.com/questions/tagged/github

---

**Happy coding! 🚀**

**Repository**: https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub

