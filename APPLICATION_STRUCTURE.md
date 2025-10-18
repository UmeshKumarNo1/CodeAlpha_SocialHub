# SocialHub - Application Structure

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    SOCIALHUB PLATFORM                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────┐         ┌──────────────────────┐  │
│  │   FRONTEND (SPA)     │         │   BACKEND (API)      │  │
│  │                      │         │                      │  │
│  │  • HTML5             │◄───────►│  • Express.js        │  │
│  │  • CSS3              │  HTTP   │  • SQLite3           │  │
│  │  • Vanilla JS        │  JSON   │  • JWT Auth          │  │
│  │  • Bootstrap 5       │         │  • bcryptjs          │  │
│  │  • Font Awesome      │         │  • CORS              │  │
│  │                      │         │                      │  │
│  └──────────────────────┘         └──────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Directory Structure

```
mini-social-auth-app/
│
├── backend/
│   ├── app.js                    # Main server & API routes
│   ├── package.json              # Dependencies
│   ├── package-lock.json         # Lock file
│   ├── node_modules/             # Installed packages
│   └── data.db                   # SQLite database
│
├── frontend/
│   ├── index.html                # Main HTML (multi-page)
│   ├── app.js                    # SPA logic & API calls
│   ├── style.css                 # Responsive styling
│   └── (served by Express)
│
├── README.md                     # Main documentation
├── QUICKSTART.md                 # Quick start guide
├── FEATURES.md                   # Feature list
├── INSTALLATION.md               # Setup guide
├── API_DOCUMENTATION.md          # API reference
├── PROJECT_SUMMARY.md            # Project overview
├── COMPLETION_REPORT.md          # Completion report
└── APPLICATION_STRUCTURE.md      # This file
```

---

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERACTION                         │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              FRONTEND (app.js)                              │
│  • navigateTo() - Page routing                              │
│  • api() - API calls                                        │
│  • renderHome() - Feed rendering                            │
│  • toggleLike() - Like functionality                        │
│  • toggleFollow() - Follow functionality                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              HTTP REQUEST (JSON)                            │
│  • POST /api/login                                          │
│  • POST /api/posts                                          │
│  • POST /api/posts/:id/like                                 │
│  • GET /api/users                                           │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND (app.js)                               │
│  • authMiddleware - JWT verification                        │
│  • Route handlers - Business logic                          │
│  • Database queries - Data operations                       │
│  • Error handling - Response formatting                     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              DATABASE (SQLite)                              │
│  • users - User accounts                                    │
│  • posts - User posts                                       │
│  • comments - Post comments                                 │
│  • likes - Post likes                                       │
│  • follows - User follows                                   │
│  • notifications - Notifications                            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              HTTP RESPONSE (JSON)                           │
│  • { success: true, data: {...} }                           │
│  • { success: false, message: "..." }                       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              FRONTEND (app.js)                              │
│  • Parse response                                           │
│  • Update UI                                                │
│  • Store in localStorage                                    │
│  • Render updated content                                   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    USER SEES UPDATE                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Frontend Pages

### Home Page
```
┌─────────────────────────────────────────────────────────────┐
│  Navigation Bar                                             │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────────┐  ┌──────────────┐  │
│  │   Sidebar    │  │   Main Feed      │  │   Right Bar  │  │
│  │              │  │                  │  │              │  │
│  │ • Profile    │  │ • Create Post    │  │ • Search     │  │
│  │ • Stats      │  │ • Post 1         │  │ • Suggested  │  │
│  │ • Trending   │  │ • Post 2         │  │   Users      │  │
│  │              │  │ • Post 3         │  │              │  │
│  └──────────────┘  └──────────────────┘  └──────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Profile Page
```
┌─────────────────────────────────────────────────────────────┐
│  Navigation Bar                                             │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │  Cover Image                                            ││
│  │  ┌──────────────────────────────────────────────────┐  ││
│  │  │ Avatar │ Name                                    │  ││
│  │  │        │ @username                              │  ││
│  │  │        │ Bio                                     │  ││
│  │  │        │ Posts: 12 | Followers: 5 | Following: 3│  ││
│  │  │        │ [Edit Profile] [Back]                  │  ││
│  │  └──────────────────────────────────────────────────┘  ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  Posts                                                       │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Post 1                                                  ││
│  │ Post 2                                                  ││
│  │ Post 3                                                  ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Explore Page
```
┌─────────────────────────────────────────────────────────────┐
│  Navigation Bar                                             │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Explore                                                     │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ User Card 1  │  │ User Card 2  │  │ User Card 3  │      │
│  │ Avatar       │  │ Avatar       │  │ Avatar       │      │
│  │ Name         │  │ Name         │  │ Name         │      │
│  │ Bio          │  │ Bio          │  │ Bio          │      │
│  │ [Follow]     │  │ [Follow]     │  │ [Follow]     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ User Card 4  │  │ User Card 5  │  │ User Card 6  │      │
│  │ Avatar       │  │ Avatar       │  │ Avatar       │      │
│  │ Name         │  │ Name         │  │ Name         │      │
│  │ Bio          │  │ Bio          │  │ Bio          │      │
│  │ [Follow]     │  │ [Follow]     │  │ [Follow]     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│                      USERS                                  │
├─────────────────────────────────────────────────────────────┤
│ id (PK)                                                     │
│ username (UNIQUE)                                           │
│ passwordHash                                                │
│ bio                                                         │
│ avatar                                                      │
│ coverImage                                                  │
│ createdAt                                                   │
└─────────────────────────────────────────────────────────────┘
         │                    │                    │
         │                    │                    │
         ▼                    ▼                    ▼
    ┌─────────┐          ┌─────────┐         ┌──────────┐
    │  POSTS  │          │ FOLLOWS │         │ COMMENTS │
    ├─────────┤          ├─────────┤         ├──────────┤
    │ id (PK) │          │ id (PK) │         │ id (PK)  │
    │ userId  │          │follower │         │ postId   │
    │ content │          │following│         │ userId   │
    │ image   │          └─────────┘         │ content  │
    │createdAt│                              │createdAt │
    └─────────┘                              └──────────┘
         │
         ▼
    ┌─────────┐
    │  LIKES  │
    ├─────────┤
    │ id (PK) │
    │ postId  │
    │ userId  │
    └─────────┘
```

---

## 🔌 API Endpoints

```
Authentication
├── POST /api/register
├── POST /api/login
└── GET /api/me (Protected)

Users
├── GET /api/users
├── GET /api/users/:id
├── PUT /api/me (Protected)
├── GET /api/users/:id/posts
├── GET /api/users/:id/followers
├── GET /api/users/:id/following
└── POST /api/users/:id/follow (Protected)

Posts
├── GET /api/posts
├── POST /api/posts (Protected)
└── POST /api/posts/:id/like (Protected)

Comments
├── GET /api/posts/:id/comments
└── POST /api/posts/:id/comments (Protected)
```

---

## 🎨 Component Hierarchy

```
App
├── Navigation Bar
│   ├── Logo
│   ├── Nav Links
│   └── Auth Button
│
├── Home Page
│   ├── Sidebar
│   │   ├── Profile Card
│   │   └── Trending
│   ├── Main Feed
│   │   ├── Create Post Card
│   │   └── Post Cards
│   │       ├── Post Header
│   │       ├── Post Content
│   │       ├── Post Actions
│   │       └── Comments Section
│   └── Right Sidebar
│       ├── Search Box
│       └── Suggested Users
│
├── Profile Page
│   ├── Cover Image
│   ├── Profile Info
│   │   ├── Avatar
│   │   ├── Name
│   │   ├── Bio
│   │   ├── Stats
│   │   └── Actions
│   └── Posts
│
├── Explore Page
│   └── User Grid
│       └── User Cards
│
└── Auth Page
    ├── Login Form
    └── Register Form
```

---

## 🔐 Authentication Flow

```
User Input
    │
    ▼
Register/Login
    │
    ▼
Backend Validation
    │
    ├─ Success ──► Hash Password ──► Create JWT ──► Return Token
    │
    └─ Failure ──► Return Error
    
Token Storage
    │
    ▼
localStorage
    │
    ├─ token
    └─ user

API Requests
    │
    ▼
Include Token in Header
    │
    ▼
Backend Verification
    │
    ├─ Valid ──► Process Request
    │
    └─ Invalid ──► Return 401
```

---

**Application Structure Complete ✅**

