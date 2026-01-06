# 🚀 Deployment Guide - Kadjot Fitness

## Quick Deployment Checklist

### ✅ Pre-Deployment Checklist

- [ ] All sensitive data removed from config files
- [ ] Database credentials in `config.example.js` (not `config.js`)
- [ ] `.gitignore` properly configured
- [ ] All scripts have execute permissions
- [ ] README.md is up-to-date
- [ ] Test localhost deployment works

### 📦 What's Included in Repository

```
✅ HTML/CSS/JS files
✅ Exercise reference images
✅ Documentation files
✅ Shell scripts (start.sh, stop.sh)
✅ Backend schema and server code
✅ Example configuration files
❌ node_modules (ignored)
❌ User data (daily_progress files)
❌ Database credentials
❌ Browser cache/temp files
```

## 🌐 Deployment Options

### Option 1: Local Deployment (Recommended for Personal Use)

**Perfect for**: Single-user, personal fitness tracking

1. Clone repository
2. Run `./start.sh`
3. Access at `http://localhost:8080`

**Pros:**
- ✅ No server costs
- ✅ Complete privacy
- ✅ No internet required
- ✅ Full control

**Cons:**
- ❌ Device-specific data
- ❌ No sync between devices
- ❌ Must run locally

---

### Option 2: GitHub Pages (Static Frontend Only)

**Perfect for**: Public sharing, no backend needed

1. Push to GitHub
2. Enable GitHub Pages in repo settings
3. Select `main` branch, `/` (root) folder
4. Access at `https://yourusername.github.io/kadjot-fitness/app/dashboard.html`

**Pros:**
- ✅ Free hosting
- ✅ HTTPS enabled
- ✅ Easy deployment
- ✅ Works on mobile

**Cons:**
- ❌ No backend/API
- ❌ localStorage only
- ❌ No cross-device sync

**Setup:**
```bash
# Push to GitHub
git remote add origin https://github.com/yourusername/kadjot-fitness.git
git push -u origin main

# Enable in GitHub Settings > Pages
```

---

### Option 3: Netlify (Static + Serverless Functions)

**Perfect for**: Easy deployment with potential API

1. Push to GitHub
2. Connect to Netlify
3. Deploy automatically on push

**Pros:**
- ✅ Free tier available
- ✅ Automatic deployments
- ✅ HTTPS included
- ✅ Serverless functions support

**Cons:**
- ❌ Limited backend functionality on free tier
- ❌ More complex setup

**Setup:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd ~/Sites/kadjot
netlify init
netlify deploy --prod
```

---

### Option 4: VPS/Cloud Server (Full Stack)

**Perfect for**: Multi-user, full backend functionality

Recommended services:
- **DigitalOcean**: Droplets from $6/month
- **Linode**: Shared instances from $5/month
- **AWS Lightsail**: From $3.50/month

**Setup:**
```bash
# On VPS
sudo apt update && sudo apt upgrade -y
sudo apt install -y nodejs npm mysql-server nginx

# Clone repo
git clone https://github.com/yourusername/kadjot-fitness.git
cd kadjot-fitness

# Setup backend
cd backend
npm install
cp config.example.js config.js
# Edit config.js with credentials

# Setup database
mysql -u root -p < schema.sql

# Setup Nginx reverse proxy
sudo nano /etc/nginx/sites-available/kadjot
```

**Nginx Config:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /var/www/kadjot-fitness;
    index app/dashboard.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

### Option 5: Docker Container

**Perfect for**: Portable, reproducible deployments

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install Python for static server
RUN apk add --no-cache python3 py3-pip

# Copy app files
COPY . .

# Install backend dependencies
RUN cd backend && npm install

# Expose ports
EXPOSE 8080 3000

# Start script
CMD ["sh", "-c", "python3 -m http.server 8080 & cd backend && npm start"]
```

**Deploy:**
```bash
docker build -t kadjot-fitness .
docker run -p 8080:8080 -p 3000:3000 kadjot-fitness
```

---

## 🔒 Security Considerations

### For Public Deployment:

1. **Never commit:**
   - Database credentials
   - API keys
   - User data
   - node_modules

2. **Use environment variables:**
```javascript
// config.js (for production)
module.exports = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'kadjot_fitness'
};
```

3. **Enable HTTPS:**
   - Use Let's Encrypt (free)
   - Or use platform SSL (GitHub Pages, Netlify)

4. **Add authentication:**
   - If deploying backend publicly
   - Use JWT or session-based auth

---

## 📱 Mobile Access Methods

### Method 1: Local Network (No Internet)
1. Get your computer's IP:
```bash
ipconfig getifaddr en0  # Mac
ifconfig | grep "inet " # Linux
```
2. On phone: `http://YOUR_IP:8080/app/dashboard.html`

### Method 2: GitHub Pages
- Access anywhere: `https://yourusername.github.io/kadjot-fitness/app/dashboard.html`
- Bookmark on phone home screen

### Method 3: PWA Install
- Open in mobile browser
- Add to home screen
- Works like native app

---

## 🧪 Testing Deployment

### Pre-Deployment Test:
```bash
# Start local server
./start.sh

# Test endpoints
curl http://localhost:8080/app/dashboard.html
curl http://localhost:8080/DETAILED_CORE_PROGRAM.html

# Check for broken links
# Open dashboard and click all links

# Test on mobile
# Access via local network IP
```

### Post-Deployment Test:
- [ ] Dashboard loads
- [ ] Can set start date
- [ ] Activities display correctly
- [ ] Checkboxes work
- [ ] Progress updates
- [ ] Calendar export works
- [ ] Exercise links open correctly
- [ ] Mobile responsive
- [ ] No console errors

---

## 🔄 Continuous Deployment

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

---

## 📊 Monitoring

### For Production Deployments:

1. **Uptime monitoring**: UptimeRobot (free)
2. **Error tracking**: Sentry (free tier)
3. **Analytics**: Google Analytics or Plausible

---

## 🆘 Troubleshooting

### Deployment Issues:

**Issue**: 404 errors on GitHub Pages
- **Fix**: Check repo settings, ensure Pages enabled
- Verify path: `/app/dashboard.html`

**Issue**: Blank page after deployment
- **Fix**: Check browser console for errors
- Verify all asset paths are relative

**Issue**: localhost works, deployed version doesn't
- **Fix**: Check for hardcoded `localhost` URLs
- Use relative paths for all resources

**Issue**: Database connection fails
- **Fix**: Verify config.js credentials
- Check MySQL is running
- Verify firewall allows connection

---

## 📞 Support

Questions about deployment?
1. Check this guide
2. Review README.md
3. Open GitHub issue
4. Contact maintainer

---

**Choose your deployment path and get started! 🚀**
