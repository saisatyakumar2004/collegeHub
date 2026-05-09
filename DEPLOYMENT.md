# Deployment Guide for College Discovery Platform

## 📤 Deployment Overview

This guide covers deploying the College Discovery Platform to production using:
- **Frontend**: Vercel
- **Backend**: Railway or Render
- **Database**: PostgreSQL (hosted)

---

## 🚀 Backend Deployment (Railway)

### Step 1: Prepare Backend for Production

1. Update `server/.env` for production:
```env
NODE_ENV=production
PORT=5000
DB_HOST=<production-db-host>
DB_PORT=5432
DB_NAME=college_discovery
DB_USER=<production-db-user>
DB_PASSWORD=<production-db-password>
JWT_SECRET=<strong-random-secret>
CORS_ORIGIN=https://your-frontend-domain.com
```

2. Build and test locally:
```bash
cd server
npm install
npm start
```

### Step 2: Deploy to Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect your GitHub repository
5. Select the `college-discovery` project
6. Railway will detect Node.js project

### Step 3: Configure Railway

1. Go to project settings
2. Add environment variables from `server/.env`
3. Set up PostgreSQL:
   - Click "Add" → "Database" → "PostgreSQL"
   - Railway will create database URL automatically
   - Update `DB_*` variables with Railway PostgreSQL details

4. Deploy:
   - Railway auto-deploys on GitHub push
   - Or manually trigger deployment in dashboard

### Step 4: Get Backend URL
- Railway will provide URL like: `https://your-app.railway.app`
- Backend API: `https://your-app.railway.app/api`

---

## 🚀 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. Update `client/.env.production`:
```env
REACT_APP_API_URL=https://your-backend.railway.app/api
```

2. Build and test:
```bash
cd client
npm install
npm run build
```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel CLI
```bash
npm install -g vercel
cd client
vercel
```

#### Option B: Using GitHub Integration
1. Go to https://vercel.com
2. Click "New Project"
3. Select "Import Git Repository"
4. Select your GitHub repository
5. Set project root to `client/`
6. Add environment variables

### Step 3: Configure Vercel

1. In Vercel dashboard, go to Settings → Environment Variables
2. Add:
   ```
   REACT_APP_API_URL=https://your-backend.railway.app/api
   ```
3. Deploy

### Step 4: Get Frontend URL
- Vercel will provide URL like: `https://your-app.vercel.app`
- Your frontend is now live!

---

## 🌐 Alternative: Backend Deployment (Render)

### Step 1: Prepare for Render

Similar to Railway setup, prepare `server/.env`

### Step 2: Deploy to Render

1. Go to https://render.com
2. Click "New" → "Web Service"
3. Connect GitHub repository
4. Select project root: `server`
5. Set Build Command: `npm install`
6. Set Start Command: `npm start`
7. Add environment variables
8. Create PostgreSQL database via Render
9. Deploy

---

## ✅ Post-Deployment Checklist

- [ ] Backend API is accessible
- [ ] Frontend loads without errors
- [ ] Can register and login
- [ ] Can browse colleges
- [ ] Can save colleges
- [ ] Can create comparisons
- [ ] All API endpoints working
- [ ] Environment variables are set
- [ ] Database is properly configured
- [ ] CORS is allowing frontend domain

---

## 🔍 Testing Production

### 1. Check Backend Health
```bash
curl https://your-backend.railway.app/api/health
```

### 2. Check Colleges Endpoint
```bash
curl https://your-backend.railway.app/api/colleges?limit=1
```

### 3. Test Frontend
- Visit https://your-app.vercel.app
- Register and login
- Test all features

---

## 🆘 Deployment Issues

### Backend won't start on Railway
- Check logs in Railway dashboard
- Verify all environment variables are set
- Ensure database URL is correct

### Frontend showing 404 errors
- Check REACT_APP_API_URL is correct
- Verify CORS settings in backend
- Check network requests in browser DevTools

### Database connection issues
- Verify PostgreSQL URL format
- Check credentials
- Ensure database exists

### CORS errors
- Update CORS_ORIGIN in backend .env
- Add frontend URL exactly as it appears in browser

---

## 📊 Environment Variables Reference

### Backend
```env
NODE_ENV=production
PORT=5000
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=college_discovery
DB_USER=postgres
DB_PASSWORD=strong-password
JWT_SECRET=very-long-random-string
CORS_ORIGIN=https://your-frontend.com
```

### Frontend
```env
REACT_APP_API_URL=https://your-backend.com/api
```

---

## 🔐 Security Best Practices

1. **Never commit .env files**: Already in .gitignore
2. **Use strong JWT_SECRET**: Generate with `openssl rand -hex 32`
3. **Enable HTTPS**: Both Vercel and Railway use HTTPS by default
4. **Set proper CORS**: Restrict to your frontend domain only
5. **Use environment variables**: Never hardcode secrets
6. **Update dependencies**: Run `npm update` regularly

---

## 📈 Monitoring

### Railway
- Dashboard shows real-time logs
- Memory/CPU usage graphs
- Auto-scaling available

### Vercel
- Real-time logs and analytics
- Build logs
- Performance metrics

---

## 💰 Cost Estimation

- **Vercel**: Free tier available (enough for learning)
- **Railway**: Pay-as-you-go (first $5 free)
- **PostgreSQL on Railway**: Free tier or $15-50/month

---

## 🔄 CI/CD Setup

GitHub Actions auto-deployment:

1. Push to main branch
2. Railway auto-deploys backend
3. Vercel auto-deploys frontend
4. Live in minutes!

---

## 📚 Useful Links

- Railway Docs: https://docs.railway.app
- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- PostgreSQL Hosting: https://railway.app or https://render.com

---

**Deployment successful? Share your live URL! 🎉**
