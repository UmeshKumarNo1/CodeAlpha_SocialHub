# SocialHub - API Documentation

## 🔌 Base URL
```
http://localhost:3000/api
```

## 🔐 Authentication

All protected endpoints require:
```
Authorization: Bearer <JWT_TOKEN>
```

Get token from login/register response.

---

## 📝 Authentication Endpoints

### Register User
**POST** `/register`

Request:
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john_doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### Login User
**POST** `/login`

Request:
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john_doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### Get Current User Profile
**GET** `/me` (Protected)

Response:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john_doe",
    "bio": "Software developer",
    "avatar": "https://via.placeholder.com/150",
    "coverImage": "https://via.placeholder.com/1200x300",
    "createdAt": "2025-10-18T10:30:00Z",
    "followersCount": 5,
    "followingCount": 3,
    "postsCount": 12
  }
}
```

---

## 👥 User Endpoints

### Get All Users
**GET** `/users?search=john`

Query Parameters:
- `search` (optional) - Search by username

Response:
```json
{
  "users": [
    {
      "id": 1,
      "username": "john_doe",
      "avatar": "https://via.placeholder.com/150",
      "bio": "Software developer"
    }
  ]
}
```

---

### Get User Profile
**GET** `/users/:id`

Response:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john_doe",
    "bio": "Software developer",
    "avatar": "https://via.placeholder.com/150",
    "coverImage": "https://via.placeholder.com/1200x300",
    "createdAt": "2025-10-18T10:30:00Z",
    "followersCount": 5,
    "followingCount": 3,
    "postsCount": 12
  }
}
```

---

### Update User Profile
**PUT** `/me` (Protected)

Request:
```json
{
  "bio": "Updated bio",
  "avatar": "https://example.com/avatar.jpg",
  "coverImage": "https://example.com/cover.jpg"
}
```

Response:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john_doe",
    "bio": "Updated bio",
    "avatar": "https://example.com/avatar.jpg",
    "coverImage": "https://example.com/cover.jpg"
  }
}
```

---

### Get User Posts
**GET** `/users/:id/posts`

Response:
```json
{
  "posts": [
    {
      "id": 1,
      "userId": 1,
      "content": "Hello World!",
      "image": null,
      "createdAt": "2025-10-18T10:30:00Z",
      "username": "john_doe",
      "avatar": "https://via.placeholder.com/150",
      "likes": 5,
      "comments": []
    }
  ]
}
```

---

### Get User Followers
**GET** `/users/:id/followers`

Response:
```json
{
  "followers": [
    {
      "id": 2,
      "username": "jane_doe",
      "avatar": "https://via.placeholder.com/150"
    }
  ]
}
```

---

### Get User Following
**GET** `/users/:id/following`

Response:
```json
{
  "following": [
    {
      "id": 3,
      "username": "bob_smith",
      "avatar": "https://via.placeholder.com/150"
    }
  ]
}
```

---

## 📮 Post Endpoints

### Get All Posts
**GET** `/posts`

Response:
```json
{
  "posts": [
    {
      "id": 1,
      "userId": 1,
      "content": "Hello World!",
      "image": null,
      "createdAt": "2025-10-18T10:30:00Z",
      "username": "john_doe",
      "avatar": "https://via.placeholder.com/150",
      "likes": 5,
      "comments": [
        {
          "id": 1,
          "postId": 1,
          "userId": 2,
          "content": "Great post!",
          "username": "jane_doe"
        }
      ]
    }
  ]
}
```

---

### Create Post
**POST** `/posts` (Protected)

Request:
```json
{
  "content": "Hello World!",
  "image": null
}
```

Response:
```json
{
  "success": true,
  "id": 1
}
```

---

## ❤️ Like Endpoints

### Like/Unlike Post
**POST** `/posts/:id/like` (Protected)

Response:
```json
{
  "success": true,
  "action": "liked"
}
```

or

```json
{
  "success": true,
  "action": "unliked"
}
```

---

## 💬 Comment Endpoints

### Get Post Comments
**GET** `/posts/:id/comments`

Response:
```json
{
  "comments": [
    {
      "id": 1,
      "postId": 1,
      "userId": 2,
      "content": "Great post!",
      "createdAt": "2025-10-18T10:35:00Z",
      "username": "jane_doe"
    }
  ]
}
```

---

### Add Comment
**POST** `/posts/:id/comments` (Protected)

Request:
```json
{
  "content": "Great post!"
}
```

Response:
```json
{
  "success": true,
  "id": 1
}
```

---

## 👥 Follow Endpoints

### Follow/Unfollow User
**POST** `/users/:id/follow` (Protected)

Response:
```json
{
  "success": true,
  "action": "followed"
}
```

or

```json
{
  "success": true,
  "action": "unfollowed"
}
```

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "username and password required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid token"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "user not found"
}
```

---

## 🧪 Testing with cURL

### Register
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

### Create Post
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"content":"Hello World!"}'
```

### Get Posts
```bash
curl http://localhost:3000/api/posts
```

### Like Post
```bash
curl -X POST http://localhost:3000/api/posts/1/like \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📊 Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Server Error |

---

## 🔑 Token Format

JWT tokens contain:
```json
{
  "id": 1,
  "username": "john_doe",
  "iat": 1697616600,
  "exp": 1698221400
}
```

Expires in 7 days.

---

**API Documentation Complete ✅**

