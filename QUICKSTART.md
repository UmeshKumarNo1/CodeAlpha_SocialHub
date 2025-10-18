# SocialHub - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Start the Server
```bash
npm start
```

You should see:
```
Server running on 3000
```

### Step 3: Open in Browser
Navigate to: **http://localhost:3000**

---

## 📝 First Time Setup

### Create Your First Account
1. Click **"Sign In"** in the top navigation
2. Go to **"Register"** tab
3. Enter a username and password
4. Click **"Register"**
5. You're now logged in! 🎉

### Create Your First Post
1. On the **Home** page, find the "Create Post" card
2. Type your message (e.g., "Hello SocialHub!")
3. Click **"Post"**
4. Your post appears in the feed!

### Follow Users
1. Click **"Explore"** in navigation
2. Browse available users
3. Click **"Follow"** on any user card
4. Their posts will appear in your feed

### Interact with Posts
- **Like**: Click the ❤️ heart icon
- **Comment**: Click the 💬 comment icon
- **Share**: Click the 📤 share icon (coming soon)

---

## 🎯 Key Pages

### 🏠 Home
- Your main feed
- Create posts
- See posts from followed users
- Trending section
- Suggested users

### 👤 Profile
- Your profile information
- Your posts
- Your statistics
- Edit profile (coming soon)

### 🔍 Explore
- Discover new users
- Browse all users
- Follow/Unfollow
- User search

### 💬 Messages
- Coming soon!

### 🔔 Notifications
- Coming soon!

---

## 🔑 Test Accounts

You can create as many accounts as you want! Try creating multiple accounts to test the follow and like features.

**Example:**
- Account 1: username: `alice`, password: `password123`
- Account 2: username: `bob`, password: `password123`

Then:
1. Login as Alice
2. Create a post
3. Logout
4. Login as Bob
5. Go to Explore
6. Follow Alice
7. Go to Home
8. See Alice's post in your feed!

---

## 🛠️ Troubleshooting

### Port 3000 Already in Use?
```bash
# Change port in backend/app.js
const PORT = process.env.PORT || 3001;
```

### Database Issues?
```bash
# Delete the database to start fresh
rm backend/data.db
npm start
```

### Not Seeing Changes?
- **Backend changes**: Restart the server
- **Frontend changes**: Refresh the browser (Ctrl+R or Cmd+R)

### Login Issues?
- Check that you're using the correct username and password
- Make sure the backend server is running
- Check browser console for errors (F12)

---

## 📱 Mobile Testing

The app is fully responsive! Test on:
- **Mobile**: Resize browser to 320px width
- **Tablet**: Resize browser to 768px width
- **Desktop**: Full screen

---

## 🎨 Customization

### Change Colors
Edit `frontend/style.css`:
```css
:root {
  --primary-color: #0a66c2;  /* Change this */
  --secondary-color: #f3f2ef;
  /* ... */
}
```

### Change App Name
Edit `frontend/index.html`:
```html
<a class="navbar-brand" href="#">SocialHub</a>  <!-- Change this -->
```

### Change Port
Edit `backend/app.js`:
```javascript
const PORT = process.env.PORT || 3000;  // Change 3000
```

---

## 📚 API Examples

### Register User
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123"}'
```

### Create Post (Protected)
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"content":"Hello World!"}'
```

### Get All Posts
```bash
curl http://localhost:3000/api/posts
```

### Like a Post (Protected)
```bash
curl -X POST http://localhost:3000/api/posts/1/like \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🎓 Learning Resources

### Understanding the Code

**Frontend (app.js)**
- `navigateTo()` - Page navigation
- `api()` - API calls
- `renderHome()` - Home page rendering
- `renderProfile()` - Profile page rendering
- `toggleLike()` - Like functionality
- `toggleFollow()` - Follow functionality

**Backend (app.js)**
- `/api/register` - User registration
- `/api/login` - User login
- `/api/posts` - Post management
- `/api/users` - User management
- `/api/follows` - Follow system

---

## 🚀 Next Steps

1. **Explore the code** - Read through app.js and backend/app.js
2. **Add features** - Try implementing image uploads
3. **Customize design** - Change colors and fonts
4. **Deploy** - Host on Heroku, Vercel, or your server
5. **Scale** - Add database optimization and caching

---

## 📞 Need Help?

- Check the **README.md** for detailed documentation
- Review **FEATURES.md** for complete feature list
- Check browser console (F12) for errors
- Verify backend is running on port 3000

---

**Happy coding! 🎉**

