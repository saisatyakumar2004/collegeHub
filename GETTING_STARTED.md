# 🎯 College Discovery Platform - MongoDB Edition

## ⚡ Quick Start (10 minutes)

### Prerequisites
- MongoDB installed and running
- Node.js installed
- Git (optional)

### Commands

```bash
# 1. Install backend
cd server
npm install

# 2. Seed database with 10 sample colleges
npm run seed

# 3. Start backend server
npm start

# ---- In a new terminal ----

# 4. Install frontend
cd client
npm install

# 5. Start frontend
npm start
```

✅ **Done!** Visit http://localhost:3000

---

## 📦 Installation Guide

### Step 1: Install MongoDB

#### 🪟 Windows
1. Download: https://www.mongodb.com/try/download/community
2. Run `.msi` installer
3. Check "Install MongoDB as a Service"
4. Complete installation
5. MongoDB starts automatically ✅

#### 🍎 macOS
```bash
brew install mongodb-community
brew services start mongodb-community
```

#### 🐧 Linux (Ubuntu)
```bash
sudo apt-get update
sudo apt-get install mongodb-org
sudo systemctl start mongod
```

#### ☁️ Cloud (MongoDB Atlas - No Installation)
1. Visit: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster (M0 free tier)
4. Get connection string
5. Update `server/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college_discovery
```

---

### Step 2: Verify MongoDB is Running

```bash
mongosh
```

If successful, you'll see:
```
test>
```

Type `exit` to quit.

---

### Step 3: Backend Setup

```bash
cd d:\internship\college-discovery\server

# Install dependencies
npm install

# Seed 10 sample colleges
npm run seed

# Start backend
npm start
```

Expected output:
```
✅ MongoDB connected
Seeding database with sample colleges...
✅ Server running on port 5000
```

---

### Step 4: Frontend Setup

In a **new terminal**:

```bash
cd d:\internship\college-discovery\client

# Install dependencies
npm install

# Start frontend
npm start
```

Browser should open to http://localhost:3000

---

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health**: http://localhost:5000/api/health

---

## 🧪 Testing the App

1. **Register**
   - Go to http://localhost:3000/register
   - Fill in email, name, password
   - Click Register

2. **Login**
   - Use your registered email and password
   - You're logged in! ✅

3. **Browse Colleges**
   - Search by college name
   - Filter by location
   - View college details

4. **Save Colleges**
   - Click "Save" on any college card
   - Go to "Saved Colleges" in navbar

5. **Compare Colleges**
   - Check college cards to select them
   - Select 2-3 colleges
   - Click "Compare Now"
   - View comparison table

---

## 📊 Sample Data

10 colleges are auto-seeded:

| College | Location | Rating | Placement |
|---------|----------|--------|-----------|
| IIT Delhi | New Delhi | 9.8 | 98.5% |
| IIT Bombay | Mumbai | 9.9 | 99% |
| IIT Madras | Chennai | 9.7 | 97.5% |
| Delhi University | New Delhi | 8.5 | 75% |
| Mumbai University | Mumbai | 8.3 | 72% |
| Bangalore Tech | Bangalore | 8.9 | 96% |
| Techno India | Kolkata | 7.8 | 85% |
| Amity University | Noida | 7.9 | 82% |
| Pune Tech | Pune | 8.6 | 91% |
| NIT Trichy | Trichy | 8.8 | 94% |

---

## 🛠️ Development Commands

### Backend

```bash
cd server

# Development (with auto-reload)
npm run dev

# Production
npm start

# Seed database
npm run seed
```

### Frontend

```bash
cd client

# Development
npm start

# Production build
npm run build
```

### Root (Both)

```bash
# Using PM2 (production-like)
npm start

# Using Concurrently
npm run dev

# Stop all
npm stop

# View logs
npm run logs
```

---

## 🔑 Features

### ✅ College Listing
- Browse all colleges
- Pagination (6 per page)
- Sort by rating

### ✅ Search & Filters
- Search by college name
- Filter by location
- Filter by fees range

### ✅ College Details
- Overview tab
  - Fees, Placement %, Established year
- Courses tab
  - List of offered courses
- Placements tab
  - Placement statistics with charts

### ✅ Comparison (HIGH PRIORITY)
- Select 2-3 colleges
- Compare:
  - Fees
  - Placement %
  - Ratings
  - Location
- Save comparisons

### ✅ Authentication
- User registration
- Secure login (JWT)
- Password hashing (bcrypt)

### ✅ User Features
- Save favorite colleges
- Create comparisons
- View saved comparisons
- Manage profile

---

## 📱 Tech Stack

```
Frontend:
├── React.js 18.2
├── React Router v6
├── Axios (API client)
├── Tailwind CSS (styling)
└── localStorage (auth)

Backend:
├── Node.js + Express
├── MongoDB (database)
├── Mongoose (ODM)
├── JWT (authentication)
├── bcryptjs (password hashing)
└── CORS

Process Manager:
├── PM2 (production)
└── Concurrently (development)
```

---

## 🆘 Troubleshooting

### ❌ "Connection refused" Error

**Error Message**:
```
ECONNREFUSED connect ECONNREFUSED 127.0.0.1:27017
```

**Cause**: MongoDB is not running

**Solution**:
- **Windows**: Start "MongoDB Server" from Services
- **macOS**: `brew services start mongodb-community`
- **Linux**: `sudo systemctl start mongod`

---

### ❌ "Cannot find module 'mongoose'"

**Cause**: Dependencies not installed

**Solution**:
```bash
cd server
npm install
```

---

### ❌ "Port 3000/5000 already in use"

**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

---

### ❌ "Database seeding failed"

**Cause**: MongoDB not connected

**Solution**:
1. Start MongoDB
2. Run `npm run seed` again

---

## 📚 Project Structure

```
college-discovery/
├── server/                    # Backend
│   ├── src/
│   │   ├── config/           # MongoDB connection
│   │   ├── models/           # Mongoose schemas
│   │   ├── controllers/      # Business logic
│   │   ├── routes/           # API endpoints
│   │   ├── middleware/       # Auth middleware
│   │   ├── seeds/            # Sample data
│   │   └── index.js          # Main server
│   ├── package.json
│   ├── .env                  # MongoDB URI
│   └── .env.example
│
├── client/                   # Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── utils/            # Helper functions
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── ecosystem.config.js       # PM2 configuration
├── package.json              # Root scripts
├── README.md
├── QUICK_START.md
├── MONGODB_SETUP.md
├── MONGODB_MIGRATION.md
├── CONVERSION_COMPLETE.md
└── DEPLOYMENT.md
```

---

## 🚀 Deployment

See **DEPLOYMENT.md** for:
- **Frontend** → Vercel
- **Backend** → Railway or Render
- **Database** → MongoDB Atlas

---

## 📞 Support

| Issue | Solution |
|-------|----------|
| MongoDB won't start | Check installation, run `mongod` |
| Dependencies missing | Run `npm install` |
| Port in use | Kill process on port 3000/5000 |
| API not working | Check backend is running |
| Data lost | Reseed: `npm run seed` |

---

## ✅ Checklist

Before starting, make sure:

- [ ] MongoDB is installed
- [ ] MongoDB is running (`mongosh` works)
- [ ] Node.js is installed
- [ ] You're in `server/` directory
- [ ] Ran `npm install`
- [ ] `.env` has `MONGODB_URI`
- [ ] Ran `npm run seed`

---

## 🎯 One-Command Start

From root directory:

```bash
# Install + Seed + Start (backend only)
cd server && npm install && npm run seed && npm start

# In another terminal (frontend)
cd client && npm install && npm start
```

---

## 🌟 Features at a Glance

| Feature | Implemented |
|---------|-------------|
| College Listing | ✅ |
| Search | ✅ |
| Filter (Location, Fees) | ✅ |
| College Details | ✅ |
| Comparison (2-3) | ✅ |
| User Registration | ✅ |
| User Login | ✅ |
| Save Colleges | ✅ |
| Save Comparisons | ✅ |
| JWT Auth | ✅ |
| Responsive Design | ✅ |
| MongoDB Integration | ✅ |

---

## 🎓 Learning Resources

- MongoDB Basics: https://docs.mongodb.com/
- Mongoose Guide: https://mongoosejs.com/
- Express.js: https://expressjs.com/
- React.js: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/

---

## 📝 Additional Documentation

- **README.md** - Full feature documentation
- **QUICK_START.md** - 5-minute quick start
- **MONGODB_SETUP.md** - MongoDB installation details
- **MONGODB_MIGRATION.md** - What changed
- **MIGRATION_SUMMARY.md** - Technical changes
- **DEPLOYMENT.md** - Production deployment guide

---

## 🎉 You're Ready!

Everything is set up and ready to run.

**Just run**:
```bash
cd server && npm start
```

Then in another terminal:
```bash
cd client && npm start
```

**Visit**: http://localhost:3000

---

**Happy coding! 🚀**

For detailed help, check any of the documentation files above.
