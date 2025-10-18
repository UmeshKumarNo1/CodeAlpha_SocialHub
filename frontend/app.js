// ===== GLOBAL STATE =====
const API = '/api';
let currentUser = JSON.parse(localStorage.getItem('user') || 'null');
let token = localStorage.getItem('token') || null;
let currentPage = 'home';
let likedPosts = new Set();
let followedUsers = new Set();
let selectedImage = null;

// Emoji list
const emojis = ['😀', '😂', '😍', '🤔', '😎', '🔥', '👍', '❤️', '🎉', '🚀', '💯', '✨', '🌟', '💪', '🎊', '😊', '😘', '😜', '🤗', '😇', '🙌', '👏', '🤝', '💖', '💝', '💗', '🎈', '🎁', '🌈', '⭐', '🌸', '🌺', '🌻', '🌷', '🌹', '🦋', '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🦧', '🐘', '🦛', '🦏', '🐪', '🐫', '🦒', '🦘', '🐃', '🐂', '🐄', '🐎', '🐖', '🐏', '🐑', '🦉', '🦅', '🦆', '🦢', '🦜', '🦚', '🦃', '🦚', '🦜', '🦢', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🦧', '🐘', '🦛', '🦏', '🐪', '🐫', '🦒', '🦘', '🐃', '🐂', '🐄', '🐎', '🐖', '🐏', '🐑', '🦉', '🦅', '🦆', '🦢', '🦜', '🦚', '🦃'];

// ===== API HELPER =====
async function api(path, method = 'GET', body) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);
  try {
    const res = await fetch(API + path, opts);
    return res.json();
  } catch (e) {
    console.error('API Error:', e);
    return { success: false, message: 'Network error' };
  }
}

// ===== NAVIGATION =====
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page-content').forEach(p => p.style.display = 'none');

  // Show selected page
  const pageElement = document.getElementById(page + 'Page');
  if (pageElement) pageElement.style.display = 'block';

  currentPage = page;

  // Update active nav
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  const navItem = document.getElementById('nav' + page.charAt(0).toUpperCase() + page.slice(1));
  if (navItem) navItem.querySelector('.nav-link')?.classList.add('active');

  // Load page content
  if (page === 'home') renderHome();
  else if (page === 'profile') renderProfile();
  else if (page === 'explore') renderExplore();
  else if (page === 'messages') renderMessages();
  else if (page === 'notifications') renderNotifications();
}

// ===== AUTH FUNCTIONS =====
function updateAuthUI() {
  const navAuth = document.getElementById('navAuth');
  const createPostCard = document.getElementById('createPostCard');

  if (!currentUser) {
    navAuth.innerHTML = '<a class="nav-link" href="#" onclick="navigateTo(\'auth\')"><i class="fas fa-sign-in-alt"></i> Sign In</a>';
    if (createPostCard) createPostCard.style.display = 'none';
    navigateTo('auth');
  } else {
    navAuth.innerHTML = `<button class="btn btn-sm btn-outline-danger" onclick="logout()">Logout</button>`;
    if (createPostCard) createPostCard.style.display = 'block';
  }
}

function logout() {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  currentUser = null;
  token = null;
  updateAuthUI();
}

// ===== IMAGE & EMOJI FUNCTIONS =====
function toggleEmojiPicker() {
  const picker = document.getElementById('emojiPicker');
  if (picker.style.display === 'none') {
    picker.style.display = 'block';
    renderEmojiPicker();
  } else {
    picker.style.display = 'none';
  }
}

function renderEmojiPicker() {
  const grid = document.getElementById('emojiGrid');
  grid.innerHTML = '';
  emojis.forEach(emoji => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = emoji;
    btn.style.fontSize = '20px';
    btn.style.border = 'none';
    btn.style.background = 'white';
    btn.style.cursor = 'pointer';
    btn.style.padding = '5px';
    btn.style.borderRadius = '4px';
    btn.onclick = () => {
      const textarea = document.getElementById('postText');
      textarea.value += emoji;
      textarea.focus();
    };
    grid.appendChild(btn);
  });
}

function removeImage() {
  selectedImage = null;
  document.getElementById('imagePreview').style.display = 'none';
  document.getElementById('imageInput').value = '';
}

function generateAvatarUrl(username) {
  // Use DiceBear API for consistent avatars based on username
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(username)}`;
}

async function deletePost(postId) {
  if (!confirm('Are you sure you want to delete this post?')) return;

  const data = await api(`/posts/${postId}`, 'DELETE');
  if (data.success) {
    renderHome();
  } else {
    alert(data.message || 'Failed to delete post');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Image upload handler
  document.getElementById('imageInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        selectedImage = event.target.result;
        const preview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImg');
        previewImg.src = selectedImage;
        preview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }
  });

  // Login
  document.getElementById('loginBtn').onclick = async () => {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    if (!username || !password) return alert('Enter username and password');

    const data = await api('/login', 'POST', { username, password });
    if (data.success) {
      token = data.token;
      currentUser = data.user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));
      updateAuthUI();
      navigateTo('home');
    } else {
      alert(data.message || 'Login failed');
    }
  };

  // Register
  document.getElementById('registerBtn').onclick = async () => {
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (!username || !password) return alert('Enter username and password');
    if (password !== confirmPassword) return alert('Passwords do not match');

    const data = await api('/register', 'POST', { username, password });
    if (data.success) {
      token = data.token;
      currentUser = data.user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));
      updateAuthUI();
      navigateTo('home');
    } else {
      alert(data.message || 'Registration failed');
    }
  };

  // Create Post
  document.getElementById('createPostBtn').onclick = async () => {
    if (!currentUser || !token) return alert('Login first');
    const content = document.getElementById('postText').value.trim();
    if (!content) return alert('Write something to post');

    const postData = { content };
    if (selectedImage) {
      postData.image = selectedImage;
    }

    const data = await api('/posts', 'POST', postData);
    if (data.success) {
      document.getElementById('postText').value = '';
      selectedImage = null;
      document.getElementById('imagePreview').style.display = 'none';
      document.getElementById('emojiPicker').style.display = 'none';
      document.getElementById('imageInput').value = '';
      renderHome();
    } else {
      alert(data.message || 'Failed to create post');
    }
  };

  // Search Users
  document.getElementById('searchUsers').addEventListener('input', async (e) => {
    const search = e.target.value.trim();
    if (search.length < 2) {
      document.getElementById('suggestedUsers').innerHTML = '';
      return;
    }

    const data = await api(`/users?search=${encodeURIComponent(search)}`);
    const container = document.getElementById('suggestedUsers');
    container.innerHTML = '<h6 class="fw-bold mb-3">Suggested Users</h6>';

    if (data.users && data.users.length > 0) {
      data.users.forEach(user => {
        if (currentUser && user.id === currentUser.id) return;
        const isFollowed = followedUsers.has(user.id);
        container.innerHTML += `
          <div class="user-card">
            <img src="${user.avatar}" alt="${user.username}" class="user-card-avatar">
            <div class="user-card-info">
              <div class="user-card-name">${user.username}</div>
              <div class="user-card-username">${user.bio || 'No bio'}</div>
            </div>
            <button class="btn btn-sm ${isFollowed ? 'btn-primary' : 'btn-outline-primary'} user-card-action" onclick="toggleFollow(${user.id})">
              ${isFollowed ? 'Following' : 'Follow'}
            </button>
          </div>
        `;
      });
    } else {
      container.innerHTML += '<p class="text-muted">No users found</p>';
    }
  });

  updateAuthUI();
});

// ===== HOME PAGE =====
async function renderHome() {
  if (!currentUser) return;

  // Update sidebar profile
  const sidebarProfile = document.getElementById('sidebarProfile');
  const meData = await api('/me');
  if (meData.success) {
    const user = meData.user;
    sidebarProfile.innerHTML = `
      <div class="text-center">
        <img src="${user.avatar || generateAvatarUrl(user.username)}" alt="${user.username}" class="rounded-circle mb-2" width="80" height="80">
        <h6 class="fw-bold">${user.username}</h6>
        <p class="text-muted small">${user.bio || 'No bio yet'}</p>
        <div class="d-flex justify-content-around text-center">
          <div>
            <div class="fw-bold">${user.postsCount}</div>
            <small class="text-muted">Posts</small>
          </div>
          <div>
            <div class="fw-bold">${user.followersCount}</div>
            <small class="text-muted">Followers</small>
          </div>
          <div>
            <div class="fw-bold">${user.followingCount}</div>
            <small class="text-muted">Following</small>
          </div>
        </div>
        <button class="btn btn-primary btn-sm w-100 mt-3" onclick="navigateTo('profile')">View Profile</button>
      </div>
    `;
  }

  // Update create post avatar
  document.getElementById('createPostAvatar').src = currentUser.avatar || generateAvatarUrl(currentUser.username);

  // Render feed
  const data = await api('/posts');
  const feed = document.getElementById('feed');
  feed.innerHTML = '';

  if (!data.posts || data.posts.length === 0) {
    feed.innerHTML = '<div class="alert alert-info">No posts yet. Follow users to see their posts!</div>';
    return;
  }

  data.posts.forEach(p => {
    const isLiked = likedPosts.has(p.id);
    const isOwnPost = currentUser && currentUser.id === p.userId;
    const card = document.createElement('div');
    card.className = 'post-card';
    card.innerHTML = `
      <div class="card-body">
        <div class="post-header">
          <img src="${p.avatar || generateAvatarUrl(p.username)}" alt="${p.username}" class="post-avatar">
          <div class="flex-grow-1">
            <div class="post-meta">
              <div>
                <div class="post-username">${p.username}</div>
                <div class="post-timestamp">${new Date(p.createdAt).toLocaleDateString()}</div>
              </div>
            </div>
          </div>
          ${isOwnPost ? `<button class="btn btn-sm btn-danger" onclick="deletePost(${p.id})" title="Delete post"><i class="fas fa-trash"></i></button>` : ''}
        </div>
        <div class="post-content">${p.content}</div>
        ${p.image ? `<img src="${p.image}" alt="Post image" class="post-image">` : ''}
        <div class="post-actions">
          <button class="post-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(${p.id})">
            <i class="fas fa-heart"></i> <span>${p.likes}</span>
          </button>
          <button class="post-action-btn" onclick="toggleComments(${p.id})">
            <i class="fas fa-comment"></i> <span>${p.comments.length}</span>
          </button>
          <button class="post-action-btn" onclick="sharePost(${p.id})">
            <i class="fas fa-share"></i> Share
          </button>
        </div>
        <div class="comments-section" id="comments-${p.id}" style="display:none;">
          <div id="comments-list-${p.id}"></div>
          <div class="comment-input-group">
            <input type="text" class="comment-input" data-id="${p.id}" placeholder="Write a comment...">
            <button class="btn btn-primary btn-sm" onclick="sendComment(${p.id})">Post</button>
          </div>
        </div>
      </div>
    `;
    feed.appendChild(card);
  });

  // Load trending
  renderTrending();
}

async function toggleLike(postId) {
  if (!currentUser || !token) return alert('Login first');
  const data = await api(`/posts/${postId}/like`, 'POST');
  if (data.success) {
    if (data.action === 'liked') {
      likedPosts.add(postId);
    } else {
      likedPosts.delete(postId);
    }
    renderHome();
  }
}

function toggleComments(postId) {
  const area = document.getElementById('comments-' + postId);
  if (area.style.display === 'none') {
    area.style.display = 'block';
    loadComments(postId);
  } else {
    area.style.display = 'none';
  }
}

async function loadComments(postId) {
  const data = await api(`/posts/${postId}/comments`);
  const list = document.getElementById('comments-list-' + postId);
  list.innerHTML = '';

  if (data.comments && data.comments.length > 0) {
    data.comments.forEach(c => {
      list.innerHTML += `
        <div class="comment-item">
          <img src="https://via.placeholder.com/32" alt="${c.username}" class="comment-avatar">
          <div class="comment-content">
            <div class="comment-username">${c.username}</div>
            <div class="comment-text">${c.content}</div>
          </div>
        </div>
      `;
    });
  }
}

async function sendComment(postId) {
  if (!currentUser || !token) return alert('Login first');
  const input = document.querySelector(`.comment-input[data-id="${postId}"]`);
  const content = input.value.trim();
  if (!content) return;

  const data = await api(`/posts/${postId}/comments`, 'POST', { content });
  if (data.success) {
    input.value = '';
    loadComments(postId);
  }
}

function sharePost(postId) {
  alert('Share functionality coming soon!');
}

async function renderTrending() {
  const container = document.getElementById('trendingList');
  container.innerHTML = `
    <div class="trending-item">
      <div class="trending-category">Trending Worldwide</div>
      <div class="trending-title">#Technology</div>
      <div class="trending-count">1.2M posts</div>
    </div>
    <div class="trending-item">
      <div class="trending-category">Trending Worldwide</div>
      <div class="trending-title">#WebDevelopment</div>
      <div class="trending-count">856K posts</div>
    </div>
    <div class="trending-item">
      <div class="trending-category">Trending Worldwide</div>
      <div class="trending-title">#JavaScript</div>
      <div class="trending-count">742K posts</div>
    </div>
    <div class="trending-item">
      <div class="trending-category">Trending Worldwide</div>
      <div class="trending-title">#ReactJS</div>
      <div class="trending-count">523K posts</div>
    </div>
  `;
}

// ===== PROFILE PAGE =====
async function renderProfile() {
  if (!currentUser) return;

  const data = await api(`/users/${currentUser.id}`);
  if (!data.success) return;

  const user = data.user;
  const profileContent = document.getElementById('profileContent');

  profileContent.innerHTML = `
    <div class="profile-header">
      <img src="${user.coverImage || 'https://via.placeholder.com/1200x300'}" alt="Cover" class="profile-cover">
      <div class="profile-info">
        <img src="${user.avatar || generateAvatarUrl(user.username)}" alt="${user.username}" class="profile-avatar">
        <h1 class="profile-name">${user.username}</h1>
        <p class="profile-username">@${user.username}</p>
        <p class="profile-bio">${user.bio || 'No bio yet'}</p>
        <div class="profile-stats">
          <div class="stat-item">
            <div class="stat-number">${user.postsCount}</div>
            <div class="stat-label">Posts</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">${user.followersCount}</div>
            <div class="stat-label">Followers</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">${user.followingCount}</div>
            <div class="stat-label">Following</div>
          </div>
        </div>
        <div class="profile-actions">
          <button class="btn btn-primary" onclick="editProfile()">Edit Profile</button>
          <button class="btn btn-outline-primary" onclick="navigateTo('home')">Back to Home</button>
        </div>
      </div>
    </div>
    <div class="mt-4">
      <h4 class="mb-3">Posts</h4>
      <div id="userPosts"></div>
    </div>
  `;

  // Load user posts
  const postsData = await api(`/users/${currentUser.id}/posts`);
  const postsContainer = document.getElementById('userPosts');

  if (postsData.posts && postsData.posts.length > 0) {
    postsData.posts.forEach(p => {
      postsContainer.innerHTML += `
        <div class="post-card">
          <div class="card-body">
            <div class="post-content">${p.content}</div>
            ${p.image ? `<img src="${p.image}" alt="Post image" class="post-image">` : ''}
            <div class="post-actions">
              <button class="post-action-btn" onclick="toggleLike(${p.id})">
                <i class="fas fa-heart"></i> ${p.likes}
              </button>
              <button class="post-action-btn" onclick="toggleComments(${p.id})">
                <i class="fas fa-comment"></i> ${p.comments.length}
              </button>
            </div>
          </div>
        </div>
      `;
    });
  } else {
    postsContainer.innerHTML = '<p class="text-muted">No posts yet</p>';
  }
}

function editProfile() {
  alert('Edit profile functionality coming soon!');
}

// ===== EXPLORE PAGE =====
let allExploreUsers = [];

async function renderExplore() {
  const data = await api('/users');
  allExploreUsers = data.users || [];

  // Setup event listeners
  document.getElementById('exploreSearch').addEventListener('input', filterExploreUsers);
  document.getElementById('exploreFilter').addEventListener('change', filterExploreUsers);

  // Initial render
  displayExploreUsers(allExploreUsers);
}

function displayExploreUsers(users) {
  const container = document.getElementById('exploreGrid');
  const trendingContainer = document.getElementById('trendingUsersGrid');
  const trendingSection = document.getElementById('trendingUsersSection');
  const exploreTitle = document.getElementById('exploreTitle');

  container.innerHTML = '';
  trendingContainer.innerHTML = '';

  if (!users || users.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="explore-empty-state">
          <i class="fas fa-search"></i>
          <h4>No users found</h4>
          <p>Try adjusting your search or filters</p>
        </div>
      </div>
    `;
    return;
  }

  // Filter out current user
  const filteredUsers = users.filter(u => !currentUser || u.id !== currentUser.id);

  // Get trending users (most followed)
  const trendingUsers = [...filteredUsers]
    .sort((a, b) => (b.followersCount || 0) - (a.followersCount || 0))
    .slice(0, 3);

  // Show trending section if we have trending users
  if (trendingUsers.length > 0) {
    trendingSection.style.display = 'block';
    trendingUsers.forEach(user => {
      const isFollowed = followedUsers.has(user.id);
      trendingContainer.innerHTML += createUserCard(user, isFollowed, true);
    });
  } else {
    trendingSection.style.display = 'none';
  }

  // Show all users
  exploreTitle.textContent = `All Users (${filteredUsers.length})`;
  filteredUsers.forEach(user => {
    const isFollowed = followedUsers.has(user.id);
    container.innerHTML += createUserCard(user, isFollowed, false);
  });
}

function createUserCard(user, isFollowed, isTrending) {
  const postsCount = user.postsCount || 0;
  const followersCount = user.followersCount || 0;
  const followingCount = user.followingCount || 0;

  return `
    <div class="col-md-6 col-lg-4">
      <div class="explore-user-card">
        ${isTrending ? '<span class="trending-badge">🔥 Trending</span>' : ''}
        <img src="${user.avatar || generateAvatarUrl(user.username)}" alt="${user.username}" class="explore-user-avatar">
        <div class="explore-user-name">${user.username}</div>
        <div class="explore-user-username">@${user.username}</div>
        <div class="explore-user-bio">${user.bio || 'No bio yet'}</div>
        <div class="explore-user-stats">
          <div class="explore-user-stat">
            <div class="explore-user-stat-number">${postsCount}</div>
            <div class="explore-user-stat-label">Posts</div>
          </div>
          <div class="explore-user-stat">
            <div class="explore-user-stat-number">${followersCount}</div>
            <div class="explore-user-stat-label">Followers</div>
          </div>
          <div class="explore-user-stat">
            <div class="explore-user-stat-number">${followingCount}</div>
            <div class="explore-user-stat-label">Following</div>
          </div>
        </div>
        <div class="explore-user-action">
          <button class="btn btn-sm ${isFollowed ? 'btn-primary' : 'btn-outline-primary'}" onclick="toggleFollow(${user.id})">
            <i class="fas fa-${isFollowed ? 'check' : 'plus'}"></i> ${isFollowed ? 'Following' : 'Follow'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function filterExploreUsers() {
  const searchTerm = document.getElementById('exploreSearch').value.toLowerCase();
  const filterType = document.getElementById('exploreFilter').value;

  let filtered = allExploreUsers.filter(user => {
    if (currentUser && user.id === currentUser.id) return false;
    return user.username.toLowerCase().includes(searchTerm) ||
           (user.bio && user.bio.toLowerCase().includes(searchTerm));
  });

  // Apply filter
  if (filterType === 'trending') {
    filtered.sort((a, b) => (b.followersCount || 0) - (a.followersCount || 0));
  } else if (filterType === 'recent') {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (filterType === 'mostFollowed') {
    filtered.sort((a, b) => (b.followersCount || 0) - (a.followersCount || 0));
  }

  displayExploreUsers(filtered);
}

async function toggleFollow(userId) {
  if (!currentUser || !token) return alert('Login first');
  const data = await api(`/users/${userId}/follow`, 'POST');
  if (data.success) {
    if (data.action === 'followed') {
      followedUsers.add(userId);
    } else {
      followedUsers.delete(userId);
    }
    if (currentPage === 'explore') renderExplore();
    else if (currentPage === 'home') renderHome();
  }
}

// ===== MESSAGES PAGE =====
async function renderMessages() {
  const conversationsList = document.getElementById('conversationsList');
  const chatArea = document.getElementById('chatArea');

  // Get all users to message
  const data = await api('/users');
  conversationsList.innerHTML = '<h6 class="fw-bold mb-3">Conversations</h6>';

  if (data.users && data.users.length > 0) {
    data.users.forEach(user => {
      if (currentUser && user.id === currentUser.id) return;
      conversationsList.innerHTML += `
        <div class="card mb-2 p-3" style="cursor: pointer;" onclick="openConversation(${user.id}, '${user.username}')">
          <div class="d-flex align-items-center gap-2">
            <img src="${user.avatar || generateAvatarUrl(user.username)}" alt="${user.username}" class="rounded-circle" width="40" height="40">
            <div>
              <div class="fw-bold">${user.username}</div>
              <small class="text-muted">Click to message</small>
            </div>
          </div>
        </div>
      `;
    });
  }

  chatArea.innerHTML = `
    <div class="alert alert-info">
      <h5>💬 Direct Messages</h5>
      <p>Select a user from the left to start messaging.</p>
      <p><strong>Note:</strong> Messages are stored locally in this demo. In production, messages would be saved to the database.</p>
    </div>
  `;
}

function openConversation(userId, username) {
  const chatArea = document.getElementById('chatArea');
  const messages = JSON.parse(localStorage.getItem(`messages_${userId}`) || '[]');

  chatArea.innerHTML = `
    <div class="card">
      <div class="card-header bg-primary text-white">
        <h5 class="mb-0">${username}</h5>
      </div>
      <div class="card-body" style="height: 400px; overflow-y: auto;" id="messagesList">
        ${messages.length === 0 ? '<p class="text-muted">No messages yet. Start the conversation!</p>' : ''}
      </div>
      <div class="card-footer">
        <div class="input-group">
          <input type="text" class="form-control" id="messageInput" placeholder="Type a message...">
          <button class="btn btn-primary" onclick="sendMessage(${userId}, '${username}')">Send</button>
        </div>
      </div>
    </div>
  `;

  // Display existing messages
  const messagesList = document.getElementById('messagesList');
  messagesList.innerHTML = '';
  messages.forEach(msg => {
    messagesList.innerHTML += `
      <div class="mb-2 ${msg.sender === 'me' ? 'text-end' : ''}">
        <span class="badge ${msg.sender === 'me' ? 'bg-primary' : 'bg-secondary'}">${msg.text}</span>
      </div>
    `;
  });

  // Focus on input
  document.getElementById('messageInput').focus();
}

function sendMessage(userId, username) {
  const input = document.getElementById('messageInput');
  const text = input.value.trim();
  if (!text) return;

  const messages = JSON.parse(localStorage.getItem(`messages_${userId}`) || '[]');
  messages.push({ sender: 'me', text, timestamp: new Date().toLocaleTimeString() });
  localStorage.setItem(`messages_${userId}`, JSON.stringify(messages));

  input.value = '';
  openConversation(userId, username);
}

// ===== NOTIFICATIONS PAGE =====
async function renderNotifications() {
  const notificationsList = document.getElementById('notificationsList');

  // Get notifications from API
  const data = await api('/notifications');

  if (data.notifications && data.notifications.length > 0) {
    notificationsList.innerHTML = '';
    data.notifications.forEach(notif => {
      const icon = notif.type === 'like' ? '❤️' : notif.type === 'comment' ? '💬' : '👥';
      notificationsList.innerHTML += `
        <div class="card mb-3 p-3">
          <div class="d-flex align-items-center gap-3">
            <div style="font-size: 24px;">${icon}</div>
            <div class="flex-grow-1">
              <div class="fw-bold">${notif.message}</div>
              <small class="text-muted">${new Date(notif.createdAt).toLocaleDateString()}</small>
            </div>
            ${!notif.read ? '<span class="badge bg-primary">New</span>' : ''}
          </div>
        </div>
      `;
    });
  } else {
    notificationsList.innerHTML = `
      <div class="alert alert-info">
        <h5>🔔 No Notifications</h5>
        <p>You're all caught up! When someone likes your post, comments, or follows you, you'll see it here.</p>
      </div>
    `;
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  if (currentUser && token) {
    navigateTo('home');
  } else {
    navigateTo('auth');
  }
});
