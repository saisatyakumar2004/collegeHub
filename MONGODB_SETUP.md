# MongoDB Setup Guide

## 🚀 MongoDB Installation

### For Windows

#### Option 1: MongoDB Community Edition (Recommended)
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer (`.msi` file)
3. Choose "Complete" installation
4. During setup, check "Install MongoDB as a Service"
5. MongoDB will run automatically

#### Option 2: MongoDB via Chocolatey
```bash
choco install mongodb-community
```

#### Option 3: MongoDB Atlas (Cloud - No Installation)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env` with connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college_discovery
```

### For macOS
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### For Linux (Ubuntu)
```bash
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

---

## ✅ Check if MongoDB is Running

```bash
# Test connection
mongosh  # or 'mongo' on older versions
```

You should see:
```
> 
```

If successful, type:
```javascript
db.version()
```

---

## 📝 .env Configuration

### For Local MongoDB
```env
MONGODB_URI=mongodb://localhost:27017/college_discovery
```

### For MongoDB Atlas (Cloud)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college_discovery?retryWrites=true&w=majority
```

---

## 🔧 Installation Steps

### Step 1: Install MongoDB
- Windows: Run installer or use Chocolatey
- Mac: `brew install mongodb-community && brew services start mongodb-community`
- Linux: `sudo apt-get install mongodb-org && sudo systemctl start mongod`

### Step 2: Verify MongoDB is Running
```bash
mongosh
```

### Step 3: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 4: Seed Database
```bash
npm run seed
```

### Step 5: Start Server
```bash
npm start
```

✅ Server running on http://localhost:5000

---

## 🗄️ Database Structure

**Database**: `college_discovery`

**Collections**:
- `users` - User accounts
- `colleges` - College data
- `savedcolleges` - Saved favorites
- `comparisons` - Saved comparisons

---

## 🐛 Troubleshooting

### MongoDB not running
```bash
# Windows
# Services → Find "MongoDB Server" → Start

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Connection refused error
```
ECONNREFUSED
```
**Solution**: Start MongoDB server first

### Can't find mongosh
```bash
# Install MongoDB shell
npm install -g mongosh
```

---

## 📚 Useful Commands

```bash
# Connect to database
mongosh

# List all databases
show dbs

# Switch to college database
use college_discovery

# List collections
show collections

# View sample data
db.colleges.findOne()

# Count documents
db.colleges.countDocuments()
```

---

## ✨ You're Ready!

```bash
npm install
npm run seed
npm start
```

Visit: http://localhost:3000
