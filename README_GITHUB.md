# 🚀 SocialHub - Full-Featured Social Media Platform

A complete, production-ready social media platform built with **Express.js**, **SQLite3**, and **Vanilla JavaScript**. Features user authentication, posts, comments, likes, follow system, messaging, and notifications.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Production%20Ready-brightgreen)

---

## ✨ Features

### 👤 User Management
- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ User profiles with bio and avatar
- ✅ Follow/unfollow system
- ✅ User search and discovery

### 📝 Posts & Engagement
- ✅ Create posts with text and images
- ✅ Like/unlike posts
- ✅ Comment on posts
- ✅ Delete own posts
- ✅ Real-time feed

### 💬 Messaging
- ✅ Direct messaging between users
- ✅ Message history
- ✅ Persistent storage (localStorage)
- ✅ User list for messaging

### 🔔 Notifications
- ✅ Like notifications
- ✅ Comment notifications
- ✅ Follow notifications
- ✅ Read/unread status
- ✅ Timestamps

### 🎨 User Interface
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with smooth animations
- ✅ Emoji picker (150+ emojis)
- ✅ Image upload with preview
- ✅ Professional color scheme
- ✅ Trending fonts (Inter, Poppins)

### 🔍 Explore Page
- ✅ Discover users
- ✅ Search functionality
- ✅ Filter by trending/recent/most followed
- ✅ User statistics display
- ✅ One-click follow

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive design with Flexbox & Grid
- **Vanilla JavaScript** - No frameworks
- **Bootstrap 5** - Grid system
- **Font Awesome 6.4** - Icons
- **Google Fonts** - Inter & Poppins

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **SQLite3** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

---

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git

---

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/CodeAlpha_SocialHub.git
cd CodeAlpha_SocialHub
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Start the Server
```bash
npm start
```

You should see: `Server running on 3000`

### 4. Open in Browser
```
http://localhost:3000
```

---

## 📚 Usage

### Create an Account
1. Click **Sign In** button
2. Go to **Register** tab
3. Enter username and password
4. Click **Register**

### Create a Post
1. On **Home** page, find "Create Post" box
2. Type your message
3. (Optional) Click **Image** to add photo
4. (Optional) Click **Emoji** to add emoji
5. Click **Post**

### Follow Users
1. Click **Explore** in navigation
2. Browse users or search
3. Click **Follow** button

### Send Messages
1. Click **Messages** in navigation
2. Click any user to start chat
3. Type and send messages

### View Notifications
1. Click **Notifications** in navigation
2. See all your notifications
3. Check likes, comments, and follows

---

## 📁 Project Structure

```
CodeAlpha_SocialHub/
├── backend/
│   ├── app.js                 # Main server & API
│   ├── package.json           # Dependencies
│   ├── data.db               # SQLite database
│   └── node_modules/         # Installed packages
│
├── frontend/
│   ├── index.html            # Main HTML
│   ├── app.js                # SPA logic
│   ├── style.css             # Styling
│   └── (served by Express)
│
├── README.md                 # Documentation
├── QUICKSTART.md             # Quick start guide
├── FEATURES.md               # Feature list
├── API_DOCUMENTATION.md      # API reference
└── ...other docs
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `GET /api/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/me` - Update profile (protected)
- `GET /api/users/:id/posts` - Get user posts
- `GET /api/users/:id/followers` - Get followers
- `GET /api/users/:id/following` - Get following
- `POST /api/users/:id/follow` - Follow user (protected)

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `POST /api/posts/:id/like` - Like post (protected)

### Comments
- `GET /api/posts/:id/comments` - Get comments
- `POST /api/posts/:id/comments` - Add comment (protected)

### Notifications
- `GET /api/notifications` - Get notifications (protected)

---

## 🎨 Design System

### Colors
- **Primary**: #0a66c2 (LinkedIn Blue)
- **Secondary**: #f3f2ef (Light Gray)
- **Text Primary**: #000
- **Text Secondary**: #666
- **Border**: #e5e5e5

### Typography
- **Body**: Inter (300-700)
- **Headings**: Poppins (600-700)

### Responsive Breakpoints
- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1200px+

---

## 🔐 Security

- ✅ JWT authentication with 7-day expiration
- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ Protected API routes
- ✅ Input validation
- ✅ CORS support

---

## 📊 Database Schema

### Users Table
- id, username, passwordHash, bio, avatar, coverImage, createdAt

### Posts Table
- id, userId, content, image, createdAt

### Comments Table
- id, postId, userId, content, createdAt

### Likes Table
- id, postId, userId

### Follows Table
- id, follower, following

### Notifications Table
- id, userId, type, fromUserId, postId, message, read, createdAt

---

## 🧪 Testing

### Test Image Upload
1. Create post
2. Click Image button
3. Select image
4. See preview
5. Post with image ✅

### Test Emoji
1. Create post
2. Click Emoji button
3. Select emoji
4. Emoji in text ✅

### Test Delete
1. Create post
2. Click trash icon
3. Confirm deletion
4. Post removed ✅

### Test Messages
1. Go to Messages
2. Select user
3. Send message
4. Message appears ✅

---

## 🚀 Deployment

### Heroku
```bash
heroku create your-app-name
git push heroku main
```

### Vercel
```bash
vercel
```

### Traditional Server
```bash
npm install -g pm2
pm2 start backend/app.js
```

---

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

---

## 👨‍💻 Author

Created by **CodeAlpha**

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

## 🎉 Acknowledgments

- Bootstrap 5 for responsive grid
- Font Awesome for icons
- Google Fonts for typography
- DiceBear for avatar generation

---

**Version**: 2.0.0  
**Last Updated**: 2025-10-18  
**Status**: ✅ Production Ready

**Happy coding! 🚀**

