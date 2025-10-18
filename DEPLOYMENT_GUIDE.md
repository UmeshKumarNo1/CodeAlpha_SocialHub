# 🚀 Deployment Guide - CodeAlpha_SocialHub

Complete guide to deploy your SocialHub application to production.

---

## 🌐 Deployment Options

### 1. **Heroku** (Easiest - Free tier available)
### 2. **Vercel** (Frontend only)
### 3. **Railway** (Modern alternative)
### 4. **DigitalOcean** (VPS)
### 5. **AWS** (Scalable)

---

## 🟣 Option 1: Deploy to Heroku

### Prerequisites
- Heroku account (https://www.heroku.com)
- Heroku CLI installed

### Step 1: Install Heroku CLI

```bash
# Windows
choco install heroku-cli

# macOS
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 2: Login to Heroku

```bash
heroku login
```

### Step 3: Create Heroku App

```bash
heroku create CodeAlpha-SocialHub
```

### Step 4: Set Environment Variables

```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key_here
```

### Step 5: Deploy

```bash
git push heroku main
```

### Step 6: View Live App

```bash
heroku open
```

Your app is now live at: `https://CodeAlpha-SocialHub.herokuapp.com`

---

## 🔵 Option 2: Deploy to Railway

### Prerequisites
- Railway account (https://railway.app)
- GitHub repository

### Step 1: Connect GitHub

1. Go to https://railway.app
2. Click **New Project**
3. Select **Deploy from GitHub**
4. Authorize Railway
5. Select `CodeAlpha_SocialHub` repository

### Step 2: Configure

1. Railway auto-detects Node.js
2. Set environment variables:
   - `NODE_ENV`: production
   - `JWT_SECRET`: your_secret_key

### Step 3: Deploy

Railway automatically deploys on push to main branch.

Your app is live at the provided Railway URL.

---

## 🟠 Option 3: Deploy to DigitalOcean

### Prerequisites
- DigitalOcean account
- SSH key

### Step 1: Create Droplet

1. Go to DigitalOcean
2. Create new Droplet
3. Choose Ubuntu 22.04
4. Select $5/month plan
5. Add SSH key
6. Create Droplet

### Step 2: SSH into Droplet

```bash
ssh root@your_droplet_ip
```

### Step 3: Install Dependencies

```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Install Git
apt install -y git

# Install PM2 (process manager)
npm install -g pm2
```

### Step 4: Clone Repository

```bash
cd /var/www
git clone https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub.git
cd CodeAlpha_SocialHub/backend
npm install
```

### Step 5: Start with PM2

```bash
pm2 start app.js --name "socialhub"
pm2 startup
pm2 save
```

### Step 6: Setup Nginx Reverse Proxy

```bash
apt install -y nginx

# Create config
nano /etc/nginx/sites-available/socialhub
```

Add:
```nginx
server {
    listen 80;
    server_name your_domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable:
```bash
ln -s /etc/nginx/sites-available/socialhub /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### Step 7: Setup SSL (Let's Encrypt)

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your_domain.com
```

Your app is now live at: `https://your_domain.com`

---

## 🟢 Option 4: Deploy to AWS

### Prerequisites
- AWS account
- AWS CLI installed

### Step 1: Create EC2 Instance

1. Go to AWS Console
2. Launch EC2 instance
3. Choose Ubuntu 22.04
4. Select t2.micro (free tier)
5. Configure security groups (allow ports 80, 443, 3000)

### Step 2: Connect and Setup

```bash
ssh -i your_key.pem ubuntu@your_instance_ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs git

# Clone and setup
git clone https://github.com/YOUR_USERNAME/CodeAlpha_SocialHub.git
cd CodeAlpha_SocialHub/backend
npm install
npm start
```

### Step 3: Use Elastic IP

1. Allocate Elastic IP
2. Associate with your instance
3. Use this IP for domain

### Step 4: Setup Domain

1. Point domain to Elastic IP
2. Setup SSL with Let's Encrypt
3. Configure Nginx as reverse proxy

---

## 📋 Pre-Deployment Checklist

- [ ] All code committed to GitHub
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Tests passing
- [ ] No console errors
- [ ] Images optimized
- [ ] Security headers set
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Error logging setup

---

## 🔒 Security Best Practices

### 1. Environment Variables

Never commit secrets! Use `.env` file:

```bash
# .env
NODE_ENV=production
JWT_SECRET=your_very_secret_key_here
DATABASE_URL=your_database_url
```

### 2. HTTPS

Always use HTTPS in production.

### 3. Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);
```

### 4. CORS

```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

### 5. Helmet

```javascript
const helmet = require('helmet');
app.use(helmet());
```

---

## 📊 Monitoring & Maintenance

### Monitor Performance

- Use PM2 Plus for monitoring
- Setup error tracking (Sentry)
- Monitor database performance
- Check server logs regularly

### Backup Database

```bash
# Daily backup
0 2 * * * sqlite3 /path/to/data.db ".backup '/backups/data-$(date +\%Y\%m\%d).db'"
```

### Update Dependencies

```bash
npm outdated
npm update
npm audit fix
```

---

## 🐛 Troubleshooting

### App crashes on startup

```bash
# Check logs
pm2 logs socialhub

# Restart
pm2 restart socialhub
```

### Database locked error

```bash
# Restart application
pm2 restart socialhub
```

### Port already in use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

---

## 📈 Performance Optimization

### 1. Enable Compression

```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Cache Static Files

```javascript
app.use(express.static('frontend', {
  maxAge: '1d'
}));
```

### 3. Database Indexing

```sql
CREATE INDEX idx_posts_userId ON posts(userId);
CREATE INDEX idx_comments_postId ON comments(postId);
```

### 4. CDN for Images

Use Cloudinary or similar for image hosting.

---

## 🎉 Post-Deployment

1. ✅ Test all features
2. ✅ Monitor error logs
3. ✅ Setup automated backups
4. ✅ Configure monitoring alerts
5. ✅ Document deployment process
6. ✅ Create runbook for team

---

## 📞 Support

- Heroku Docs: https://devcenter.heroku.com
- Railway Docs: https://docs.railway.app
- DigitalOcean Docs: https://docs.digitalocean.com
- AWS Docs: https://docs.aws.amazon.com

---

**Your app is ready for production! 🚀**

