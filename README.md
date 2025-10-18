# SocialHub - Full-Fledged Social Media Platform

A modern, responsive social media platform built with Express.js backend and vanilla JavaScript frontend. Inspired by Instagram and LinkedIn, featuring multiple pages, sections, and a professional design.

## 🚀 Features

### User Management
- ✅ User Registration & Login with JWT Authentication
- ✅ User Profiles with Bio, Avatar, and Cover Image
- ✅ Profile Statistics (Posts, Followers, Following)
- ✅ User Search & Discovery
- ✅ Follow/Unfollow System

### Posts & Engagement
- ✅ Create Posts with Text Content
- ✅ Like/Unlike Posts
- ✅ Comment on Posts
- ✅ View Post Comments
- ✅ Post Feed with Real-time Updates
- ✅ User-specific Post History

### Pages & Navigation
- ✅ **Home Page** - Main feed with posts and trending
- ✅ **Profile Page** - User profile with posts and stats
- ✅ **Explore Page** - Discover and follow new users
- ✅ **Messages Page** - (Coming Soon)
- ✅ **Notifications Page** - (Coming Soon)
- ✅ **Auth Page** - Login/Register interface

### Design & UX
- ✅ Fully Responsive Design (Mobile, Tablet, Desktop)
- ✅ Modern UI with Trending Fonts (Inter, Poppins)
- ✅ Smooth Animations & Transitions
- ✅ Professional Color Scheme
- ✅ Intuitive Navigation
- ✅ Clean & Organized Layout

## 📁 Project Structure

```
mini-social-auth-app/
├── backend/
│   ├── app.js              # Express server & API routes
│   ├── package.json        # Backend dependencies
│   └── data.db             # SQLite database (auto-created)
├── frontend/
│   ├── index.html          # Main HTML with multi-page structure
│   ├── app.js              # Frontend logic & SPA routing
│   ├── style.css           # Responsive CSS with modern design
│   └── (static files served by Express)
└── README.md               # This file
```

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **SQLite3** for Database
- **JWT** for Authentication
- **bcryptjs** for Password Hashing
- **CORS** for Cross-Origin Requests

### Frontend
- **HTML5** with Semantic Structure
- **CSS3** with Flexbox & Grid
- **Vanilla JavaScript** (No frameworks)
- **Bootstrap 5** for Grid System
- **Font Awesome** for Icons
- **Google Fonts** (Inter, Poppins)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Backend Setup

```bash
cd backend
npm install
npm start
```

The server will run on `http://localhost:3000`

### Frontend
The frontend is automatically served by Express from the `frontend` folder. Simply navigate to `http://localhost:3000` in your browser.

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  passwordHash TEXT,
  bio TEXT DEFAULT '',
  avatar TEXT DEFAULT 'https://via.placeholder.com/150',
  coverImage TEXT DEFAULT 'https://via.placeholder.com/1200x300',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Posts Table
```sql
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  content TEXT,
  image TEXT DEFAULT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Comments Table
```sql
CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  postId INTEGER,
  userId INTEGER,
  content TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Likes Table
```sql
CREATE TABLE likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  postId INTEGER,
  userId INTEGER
)
```

### Follows Table
```sql
CREATE TABLE follows (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  follower INTEGER,
  following INTEGER
)
```

### Notifications Table
```sql
CREATE TABLE notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  type TEXT,
  fromUserId INTEGER,
  postId INTEGER,
  message TEXT,
  read INTEGER DEFAULT 0,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```


## 🔌 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `GET /api/me` - Get current user profile (Protected)

### Users
- `GET /api/users` - Get all users (with search)
- `GET /api/users/:id` - Get user profile
- `PUT /api/me` - Update current user profile (Protected)
- `GET /api/users/:id/posts` - Get user's posts
- `GET /api/users/:id/followers` - Get user's followers
- `GET /api/users/:id/following` - Get user's following list
- `POST /api/users/:id/follow` - Follow/Unfollow user (Protected)

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post (Protected)
- `POST /api/posts/:id/like` - Like/Unlike post (Protected)

### Comments
- `GET /api/posts/:id/comments` - Get post comments
- `POST /api/posts/:id/comments` - Add comment to post (Protected)

## 🎨 Design Features

### Color Scheme
- **Primary**: #0a66c2 (Professional Blue)
- **Secondary**: #f3f2ef (Light Gray)
- **Text Primary**: #000 (Black)
- **Text Secondary**: #666 (Gray)
- **Border**: #e5e5e5 (Light Border)

### Typography
- **Font Family**: Inter (Body), Poppins (Headings)
- **Font Weights**: 300, 400, 500, 600, 700
- **Responsive Font Sizes**: Scales with viewport

### Responsive Breakpoints
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🚀 Usage Guide

### 1. Register a New Account
- Click "Sign In" in the navigation
- Switch to "Register" tab
- Enter username and password
- Click "Register"

### 2. Create a Post
- On Home page, use the "Create Post" card
- Type your message
- Click "Post"

### 3. Interact with Posts
- **Like**: Click the heart icon
- **Comment**: Click the comment icon to expand comments
- **Share**: Click the share icon (coming soon)

### 4. Follow Users
- Go to "Explore" page
- Click "Follow" on any user card
- Or search for users in the search box

### 5. View Profile
- Click "Profile" in navigation
- See your posts and statistics
- Edit profile (coming soon)

## 🔐 Security Features

- JWT-based Authentication
- Password Hashing with bcryptjs
- Protected API Routes
- Token Expiration (7 days)
- CORS Support

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1200px+)

All layouts adapt automatically with:
- Flexible Grid System
- Responsive Typography
- Touch-friendly Buttons
- Mobile-optimized Navigation

## 🎯 Future Enhancements

- [ ] Direct Messaging System
- [ ] Real-time Notifications
- [ ] Image Upload for Posts
- [ ] Hashtag Support
- [ ] User Mentions (@username)
- [ ] Post Sharing
- [ ] User Blocking
- [ ] Report Content
- [ ] Dark Mode
- [ ] Push Notifications
- [ ] Search History
- [ ] Trending Hashtags

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is already in use, modify the PORT in `backend/app.js`:
```javascript
const PORT = process.env.PORT || 3001;
```

### Database Issues
Delete `backend/data.db` to reset the database:
```bash
rm backend/data.db
npm start
```

### CORS Errors
Ensure the frontend is being served from the same origin as the backend.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

### Running in Development Mode
```bash
cd backend
npm start
```

### Making Changes
- Backend changes require server restart
- Frontend changes are reflected immediately (refresh browser)

## 📞 Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Built with ❤️ using Express.js and Vanilla JavaScript**
