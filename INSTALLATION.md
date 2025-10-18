# SocialHub - Installation & Setup Guide

## 📋 Prerequisites

Before you start, make sure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)
- A **text editor** (VS Code recommended)
- A **web browser** (Chrome, Firefox, Safari, Edge)

---

## 🚀 Installation Steps

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- express (web framework)
- sqlite3 (database)
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)
- body-parser (request parsing)
- cors (cross-origin support)

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
Server running on 3000
```

### Step 4: Open in Browser
Open your web browser and go to:
```
http://localhost:3000
```

---

## ✅ Verification

### Check Backend is Running
- Terminal shows: `Server running on 3000`
- No error messages

### Check Frontend Loads
- Browser shows SocialHub interface
- Navigation bar visible
- Auth page displayed (if not logged in)

### Check Database Created
- File `backend/data.db` exists
- Created automatically on first run

---

## 🔧 Troubleshooting

### Issue: "Port 3000 already in use"

**Solution 1: Use different port**
```bash
# Edit backend/app.js
const PORT = process.env.PORT || 3001;  # Change 3000 to 3001
```

**Solution 2: Kill process on port 3000**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Issue: "npm: command not found"

**Solution**: Install Node.js from https://nodejs.org/

### Issue: "Cannot find module 'express'"

**Solution**: Run `npm install` in the backend directory

### Issue: "SQLITE_ERROR: no such column"

**Solution**: Delete the database and restart
```bash
rm backend/data.db
npm start
```

### Issue: "Cannot GET /"

**Solution**: Make sure you're accessing http://localhost:3000 (not localhost:3000/)

### Issue: Frontend not loading

**Solution**: 
1. Check backend is running
2. Refresh browser (Ctrl+R or Cmd+R)
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check browser console for errors (F12)

---

## 📁 Project Structure

```
mini-social-auth-app/
├── backend/
│   ├── app.js                 # Main server file
│   ├── package.json           # Dependencies
│   ├── package-lock.json      # Dependency lock file
│   ├── node_modules/          # Installed packages
│   └── data.db                # SQLite database (auto-created)
├── frontend/
│   ├── index.html             # Main HTML file
│   ├── app.js                 # Frontend JavaScript
│   ├── style.css              # Styling
│   └── (served by Express)
├── README.md                  # Main documentation
├── QUICKSTART.md              # Quick start guide
├── FEATURES.md                # Feature list
├── PROJECT_SUMMARY.md         # Project overview
└── INSTALLATION.md            # This file
```

---

## 🎯 First Time User Guide

### 1. Create Account
- Click "Sign In" button
- Go to "Register" tab
- Enter username and password
- Click "Register"

### 2. Create Post
- Type in "Create Post" box
- Click "Post" button
- See your post in feed

### 3. Follow Users
- Click "Explore" in navigation
- Click "Follow" on users
- See their posts in feed

### 4. Interact
- Click ❤️ to like posts
- Click 💬 to comment
- Click 👤 to view profiles

---

## 🔐 Security Notes

### Default Settings
- JWT expires in 7 days
- Passwords hashed with bcryptjs
- Protected API routes require token

### For Production
- Change JWT_SECRET in app.js
- Use environment variables
- Enable HTTPS
- Add rate limiting
- Add input validation
- Use production database

---

## 📊 Database

### Auto-Created Tables
1. **users** - User accounts
2. **posts** - User posts
3. **comments** - Post comments
4. **likes** - Post likes
5. **follows** - User follows
6. **notifications** - Notifications (ready)

### Reset Database
```bash
# Delete database file
rm backend/data.db

# Restart server
npm start
```

---

## 🌐 Network Access

### Local Only (Default)
```
http://localhost:3000
```

### Access from Other Devices
```
http://<YOUR_IP>:3000
```

Find your IP:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

---

## 📦 Dependencies

### Backend Dependencies
```json
{
  "express": "^4.18.2",
  "sqlite3": "^5.1.6",
  "cors": "^2.8.5",
  "body-parser": "^1.20.2",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.0"
}
```

### Frontend Dependencies
- Bootstrap 5 (CDN)
- Font Awesome (CDN)
- Google Fonts (CDN)
- No npm packages needed

---

## 🚀 Development Tips

### Hot Reload
- Frontend: Refresh browser (Ctrl+R)
- Backend: Restart server (Ctrl+C, then npm start)

### Debugging
- Open browser console (F12)
- Check Network tab for API calls
- Check Application tab for localStorage

### Testing
- Create multiple accounts
- Test follow/unfollow
- Test like/unlike
- Test comments
- Test on mobile (resize browser)

---

## 📞 Getting Help

1. **Check Documentation**
   - README.md - Full documentation
   - QUICKSTART.md - Quick start
   - FEATURES.md - Feature list

2. **Check Code Comments**
   - app.js has detailed comments
   - style.css organized by sections

3. **Check Browser Console**
   - Press F12
   - Look for error messages
   - Check Network tab

4. **Reset Everything**
   - Delete backend/data.db
   - Delete backend/node_modules
   - Run npm install again
   - Run npm start

---

## ✨ Next Steps

1. ✅ Installation complete
2. 📝 Read QUICKSTART.md
3. 🎨 Customize colors in style.css
4. 🚀 Deploy to production
5. 🔧 Add new features

---

**Installation Complete! 🎉**

Start the server and visit http://localhost:3000

