# College Discovery Platform - Setup & Deployment Guide

## 🎓 Project Overview

College Discovery Platform is a full-stack MERN application that allows users to:
- Browse and search colleges
- View detailed college information
- Compare multiple colleges side-by-side
- Save favorite colleges
- User authentication and profile management

## ✨ Features Implemented

1. **College Listing + Search** ✅
   - Search by college name
   - Filter by location
   - Paginated results
   - Interactive college cards

2. **College Detail Page** ✅
   - Complete college information
   - Tabbed interface (Overview, Courses, Placements)
   - Placement statistics
   - Offered courses display

3. **Compare Colleges** ✅ (HIGH PRIORITY)
   - Select up to 3 colleges
   - Comparison table
   - Visual comparison of fees, ratings, placements
   - Save comparisons for logged-in users
   - View/delete saved comparisons

4. **Auth + Saved Items** ✅
   - User registration and login
   - JWT authentication
   - Save favorite colleges
   - Save comparisons
   - User-specific data management

## 🛠️ Tech Stack

- **Frontend**: React.js, React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, PostgreSQL
- **Database**: PostgreSQL
- **Process Manager**: PM2
- **Deployment**: Vercel (Frontend), Railway/Render (Backend)

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn
- PM2 (for production-like development)

## 🚀 Installation & Setup

### 1. Install Dependencies

```bash
cd college-discovery
npm run install-all
```

This will install both server and client dependencies.

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE college_discovery;
```

### 3. Configure Environment Variables

#### Backend (.env in /server)

```bash
cp server/.env.example server/.env
```

Update `server/.env`:
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=college_discovery
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

#### Frontend (.env in /client)

```bash
cp client/.env.example client/.env
```

Update `client/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Initialize Database

```bash
cd server
npm run seed
cd ..
```

This will create tables and seed sample college data.

## 🎯 Running the Application

### Option 1: Using PM2 (Recommended for Production-like Environment)

```bash
npm start
```

This command uses PM2 to start both frontend and backend. To view logs:

```bash
npm run logs
```

To stop:
```bash
npm stop
```

To restart:
```bash
npm restart
```

### Option 2: Using Concurrently (Development)

```bash
npm run dev
```

### Individual Services

**Start Backend Only:**
```bash
cd server
npm run dev
```

**Start Frontend Only:**
```bash
cd client
npm start
```

## 📱 Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health Check**: http://localhost:5000/api/health

## 🔑 Test Accounts

### Register a New Account
1. Go to http://localhost:3000/register
2. Enter your details
3. Click Register

### Login
1. Go to http://localhost:3000/login
2. Use registered email and password
3. Click Login

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Colleges Table
```sql
CREATE TABLE colleges (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  fees INTEGER,
  rating DECIMAL(3, 2),
  description TEXT,
  established_year INTEGER,
  courses TEXT[],
  placement_percentage DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Saved Colleges Table
```sql
CREATE TABLE saved_colleges (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  college_id INTEGER NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, college_id)
);
```

### Comparisons Table
```sql
CREATE TABLE comparisons (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  colleges INTEGER[] NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Colleges
- `GET /api/colleges` - Get colleges with pagination and filters
- `GET /api/colleges/:id` - Get college details
- `GET /api/colleges/locations` - Get unique locations
- `GET /api/colleges/fee-range` - Get fee range

### User (Protected Routes)
- `POST /api/user/save-college` - Save college
- `GET /api/user/saved-colleges` - Get saved colleges
- `DELETE /api/user/saved-colleges/:collegeId` - Remove saved college
- `POST /api/user/comparisons` - Create comparison
- `GET /api/user/comparisons` - Get user's comparisons
- `GET /api/user/comparisons/:comparisonId` - Get comparison details
- `DELETE /api/user/comparisons/:comparisonId` - Delete comparison

## 📦 Deployment

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import project
4. Set environment variables
5. Deploy

### Backend Deployment (Railway/Render)

1. Create account on Railway or Render
2. Connect GitHub repository
3. Set environment variables (DB URL, JWT_SECRET, etc.)
4. Deploy

Update `REACT_APP_API_URL` in frontend to match deployed backend URL.

## 🐛 Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify .env variables are correct
- Check port 5000 is not in use

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check CORS_ORIGIN in backend .env
- Verify REACT_APP_API_URL in frontend .env

### Database connection errors
- Verify PostgreSQL credentials
- Check database exists
- Run seed script: `npm run seed` in server directory

### PM2 issues
- Check logs: `pm2 logs`
- Restart: `pm2 restart all`
- Clear PM2: `pm2 kill` then `npm start`

## 📝 Project Structure

```
college-discovery/
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── init.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── collegeController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── collegeRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── seeds/
│   │   │   └── seedDatabase.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── CollegeCard.js
│   │   │   └── CollegeTable.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── CollegeDetailPage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── SavedCollegesPage.js
│   │   │   ├── ComparisonPage.js
│   │   │   └── ComparisonsListPage.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── useAuth.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── ecosystem.config.js
├── package.json
├── .gitignore
└── README.md
```

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [PM2 Documentation](https://pm2.keymetrics.io/)

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Support

For issues or questions, please check the troubleshooting section or create an issue in the repository.

---

**Happy College Hunting! 🎓**
