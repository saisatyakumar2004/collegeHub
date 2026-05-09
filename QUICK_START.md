# College Discovery Platform - Quick Start Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js installed
- PostgreSQL running locally with default credentials
- PM2 installed globally: `npm install -g pm2`

### Step 1: Install Dependencies
```bash
cd d:\internship\college-discovery
npm run install-all
```

### Step 2: Create Database (if not exists)
```sql
-- Run in PostgreSQL
CREATE DATABASE college_discovery;
```

### Step 3: Initialize Database
```bash
cd server
npm run seed
cd ..
```

### Step 4: Start with PM2
```bash
npm start
```

✅ **Your app is now running!**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api

### View Logs
```bash
npm run logs
```

### Stop Application
```bash
npm stop
```

---

## 🧪 Testing the Features

### 1. Register & Login
1. Visit http://localhost:3000/register
2. Create an account
3. You're logged in!

### 2. Browse Colleges
1. Search by college name
2. Filter by location
3. View college details

### 3. Save Colleges
1. Click "Save" button on any college card
2. Go to "Saved Colleges" in navbar

### 4. Compare Colleges
1. Check the checkbox on college cards
2. Select 2-3 colleges
3. Click "Compare Now"
4. View comparison table and statistics

### 5. My Comparisons
1. After login, go to "My Comparisons"
2. View all saved comparisons
3. Delete if needed

---

## ⚙️ Troubleshooting

### "Port 5000/3000 already in use"
```bash
# Find and kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### "Database connection failed"
```bash
# Check PostgreSQL is running
# Default credentials should be:
# User: postgres
# Password: postgres
# Host: localhost
# Port: 5432
```

### "PM2 not found"
```bash
npm install -g pm2
```

---

## 📊 Sample Test Data

10 colleges are automatically seeded:
- IIT Delhi (⭐9.8, ₹15L, 98.5% placement)
- IIT Bombay (⭐9.9, ₹15L, 99% placement)
- IIT Madras (⭐9.7, ₹15L, 97.5% placement)
- Delhi University (⭐8.5, ₹5L, 75% placement)
- Mumbai University (⭐8.3, ₹4.5L, 72% placement)
- And 5 more colleges...

---

## 🎯 Next Steps

1. **Customize Data**: Edit `server/src/seeds/seedDatabase.js` to add more colleges
2. **Deploy Frontend**: Push to Vercel
3. **Deploy Backend**: Deploy to Railway or Render
4. **Update API URL**: Update `REACT_APP_API_URL` in client .env

---

Need help? Check README.md for detailed documentation!
