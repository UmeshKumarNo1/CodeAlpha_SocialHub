const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const SECRET = process.env.JWT_SECRET || 'change_this_secret_for_prod';

app.use(bodyParser.json());
// Serve static frontend files from ../frontend folder
app.use(express.static(path.join(__dirname, '..', 'frontend')));

const dbFile = path.join(__dirname, 'data.db');
const db = new sqlite3.Database(dbFile);

// init tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    passwordHash TEXT,
    bio TEXT DEFAULT '',
    avatar TEXT DEFAULT 'https://via.placeholder.com/150',
    coverImage TEXT DEFAULT 'https://via.placeholder.com/1200x300',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    content TEXT,
    image TEXT DEFAULT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    postId INTEGER,
    userId INTEGER,
    content TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS likes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    postId INTEGER,
    userId INTEGER
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS follows (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    follower INTEGER,
    following INTEGER
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    type TEXT,
    fromUserId INTEGER,
    postId INTEGER,
    message TEXT,
    read INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// helpers for async DB ops
function runAsync(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err); else resolve(this);
    });
  });
}
function allAsync(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err); else resolve(rows);
    });
  });
}
function getAsync(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err); else resolve(row);
    });
  });
}

// create JWT
function createToken(user) {
  return jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '7d' });
}

// middleware to protect routes
async function authMiddleware(req, res, next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).json({ success:false, message:'No authorization header' });
  const parts = header.split(' ');
  if (parts.length !== 2) return res.status(401).json({ success:false, message:'Invalid auth header' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload; // { id, username }
    next();
  } catch (e) {
    return res.status(401).json({ success:false, message:'Invalid token' });
  }
}

// Register
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.json({ success:false, message:'username and password required' });
  try {
    const existing = await getAsync('SELECT * FROM users WHERE username = ?', [username]);
    if (existing) return res.json({ success:false, message:'username taken' });
    const hash = await bcrypt.hash(password, 10);
    const r = await runAsync('INSERT INTO users (username,passwordHash) VALUES (?,?)', [username, hash]);
    const user = { id: r.lastID, username };
    const token = createToken(user);
    res.json({ success:true, user, token });
  } catch (e) {
    res.json({ success:false, message: e.message });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.json({ success:false, message:'username and password required' });
  const user = await getAsync('SELECT * FROM users WHERE username = ?', [username]);
  if (!user) return res.json({ success:false, message:'user not found' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.json({ success:false, message:'invalid credentials' });
  const userSafe = { id: user.id, username: user.username };
  const token = createToken(userSafe);
  res.json({ success:true, user: userSafe, token });
});

// Get current profile
app.get('/api/me', authMiddleware, async (req, res) => {
  const user = await getAsync('SELECT id,username,bio,avatar,coverImage,createdAt FROM users WHERE id=?', [req.user.id]);
  const followers = await allAsync('SELECT * FROM follows WHERE following=?', [req.user.id]);
  const following = await allAsync('SELECT * FROM follows WHERE follower=?', [req.user.id]);
  const posts = await allAsync('SELECT COUNT(*) as count FROM posts WHERE userId=?', [req.user.id]);
  res.json({ success:true, user: { ...user, followersCount: followers.length, followingCount: following.length, postsCount: posts[0].count } });
});

// Get user profile by ID
app.get('/api/users/:id', async (req, res) => {
  const userId = req.params.id;
  const user = await getAsync('SELECT id,username,bio,avatar,coverImage,createdAt FROM users WHERE id=?', [userId]);
  if (!user) return res.json({ success:false, message:'user not found' });
  const followers = await allAsync('SELECT * FROM follows WHERE following=?', [userId]);
  const following = await allAsync('SELECT * FROM follows WHERE follower=?', [userId]);
  const posts = await allAsync('SELECT COUNT(*) as count FROM posts WHERE userId=?', [userId]);
  res.json({ success:true, user: { ...user, followersCount: followers.length, followingCount: following.length, postsCount: posts[0].count } });
});

// Update user profile
app.put('/api/me', authMiddleware, async (req, res) => {
  const { bio, avatar, coverImage } = req.body;
  try {
    await runAsync('UPDATE users SET bio=?, avatar=?, coverImage=? WHERE id=?', [bio || '', avatar || '', coverImage || '', req.user.id]);
    const user = await getAsync('SELECT id,username,bio,avatar,coverImage FROM users WHERE id=?', [req.user.id]);
    res.json({ success:true, user });
  } catch (e) {
    res.json({ success:false, message: e.message });
  }
});

// Create post (protected)
app.post('/api/posts', authMiddleware, async (req, res) => {
  const { content, image } = req.body;
  if (!content) return res.json({ success:false, message:'content required' });
  const r = await runAsync('INSERT INTO posts (userId,content,image) VALUES (?,?,?)', [req.user.id, content, image || null]);
  res.json({ success:true, id: r.lastID });
});

// Delete post (protected)
app.delete('/api/posts/:id', authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const post = await getAsync('SELECT * FROM posts WHERE id=?', [postId]);
  if (!post) return res.json({ success:false, message:'post not found' });
  if (post.userId !== req.user.id) return res.json({ success:false, message:'unauthorized' });

  await runAsync('DELETE FROM posts WHERE id=?', [postId]);
  await runAsync('DELETE FROM comments WHERE postId=?', [postId]);
  await runAsync('DELETE FROM likes WHERE postId=?', [postId]);
  res.json({ success:true });
});

// Get posts (public)
app.get('/api/posts', async (req, res) => {
  const posts = await allAsync(`SELECT p.*, u.username, u.avatar, u.id as userId FROM posts p JOIN users u ON p.userId=u.id ORDER BY p.createdAt DESC`);
  for (const p of posts) {
    const cmts = await allAsync('SELECT c.*, u.username FROM comments c JOIN users u ON c.userId=u.id WHERE postId=? ORDER BY createdAt ASC', [p.id]);
    const likes = await allAsync('SELECT * FROM likes WHERE postId=?', [p.id]);
    p.comments = cmts;
    p.likes = likes.length;
  }
  res.json({ posts });
});

// Comments
app.get('/api/posts/:id/comments', async (req, res) => {
  const postId = req.params.id;
  const comments = await allAsync('SELECT c.*, u.username FROM comments c JOIN users u ON c.userId=u.id WHERE postId=? ORDER BY createdAt ASC', [postId]);
  res.json({ comments });
});

app.post('/api/posts/:id/comments', authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const { content } = req.body;
  if (!content) return res.json({ success:false, message:'content required' });
  const r = await runAsync('INSERT INTO comments (postId,userId,content) VALUES (?,?,?)', [postId, req.user.id, content]);
  res.json({ success:true, id: r.lastID });
});

// Like toggle
app.post('/api/posts/:id/like', authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  const existing = await getAsync('SELECT * FROM likes WHERE postId=? AND userId=?', [postId, userId]);
  if (existing) {
    await runAsync('DELETE FROM likes WHERE id=?', [existing.id]);
    return res.json({ success:true, action:'unliked' });
  } else {
    await runAsync('INSERT INTO likes (postId,userId) VALUES (?,?)', [postId, userId]);
    return res.json({ success:true, action:'liked' });
  }
});

// Follow/unfollow
app.post('/api/users/:id/follow', authMiddleware, async (req, res) => {
  const following = req.params.id;
  const follower = req.user.id;
  if (parseInt(following) === follower) return res.json({ success:false, message:'cannot follow yourself' });
  const existing = await getAsync('SELECT * FROM follows WHERE follower=? AND following=?', [follower, following]);
  if (existing) {
    await runAsync('DELETE FROM follows WHERE id=?', [existing.id]);
    return res.json({ success:true, action:'unfollowed' });
  } else {
    await runAsync('INSERT INTO follows (follower,following) VALUES (?,?)', [follower, following]);
    return res.json({ success:true, action:'followed' });
  }
});

// Get users list (public)
app.get('/api/users', async (req, res) => {
  const search = req.query.search || '';
  let users;
  if (search) {
    users = await allAsync('SELECT id,username,avatar,bio FROM users WHERE username LIKE ? LIMIT 20', [`%${search}%`]);
  } else {
    users = await allAsync('SELECT id,username,avatar,bio FROM users LIMIT 50');
  }
  res.json({ users });
});

// Get user posts
app.get('/api/users/:id/posts', async (req, res) => {
  const userId = req.params.id;
  const posts = await allAsync(`SELECT p.*, u.username, u.avatar FROM posts p JOIN users u ON p.userId=u.id WHERE p.userId=? ORDER BY p.createdAt DESC`, [userId]);
  for (const p of posts) {
    const cmts = await allAsync('SELECT c.*, u.username FROM comments c JOIN users u ON c.userId=u.id WHERE postId=? ORDER BY createdAt ASC', [p.id]);
    const likes = await allAsync('SELECT * FROM likes WHERE postId=?', [p.id]);
    p.comments = cmts;
    p.likes = likes.length;
  }
  res.json({ posts });
});

// Get followers
app.get('/api/users/:id/followers', async (req, res) => {
  const userId = req.params.id;
  const followers = await allAsync('SELECT u.id,u.username,u.avatar FROM follows f JOIN users u ON f.follower=u.id WHERE f.following=?', [userId]);
  res.json({ followers });
});

// Get following
app.get('/api/users/:id/following', async (req, res) => {
  const userId = req.params.id;
  const following = await allAsync('SELECT u.id,u.username,u.avatar FROM follows f JOIN users u ON f.following=u.id WHERE f.follower=?', [userId]);
  res.json({ following });
});

// Get notifications (protected)
app.get('/api/notifications', authMiddleware, async (req, res) => {
  const notifications = await allAsync('SELECT * FROM notifications WHERE userId=? ORDER BY createdAt DESC LIMIT 50', [req.user.id]);
  res.json({ notifications });
});

// Fallback: serve index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on', PORT));
