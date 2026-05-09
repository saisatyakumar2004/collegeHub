# College Discovery Platform - Feature Usage Guide

## Overview
This is a comprehensive college discovery platform with features for finding colleges, comparing them, predicting admission chances, and discussing with other users.

---

## Features

### 1. College Predictor Tool
**URL**: `http://localhost:3000/predictor`

**Purpose**: Predict which colleges you can get admission to based on your exam score and rank.

**How to Use**:
1. Navigate to the Predictor page from the navbar
2. Select your exam:
   - JEE Main
   - JEE Advanced
   - NEET
   - BITSAT
   - VITEEE
3. Enter your rank (e.g., 5000)
4. Select your category (General, OBC, SC, ST)
5. Click "Predict Colleges"
6. View the list of colleges where you can get admission
7. Click on any college to see detailed information
8. Save colleges to your saved list (requires login)

**Backend Endpoints**:
- `GET /api/predictor` - Get all predictor mappings
- `POST /api/predictor/predict` - Get colleges for your rank
- `POST /api/predictor` - Add new predictor mapping (admin only)
- `PUT /api/predictor/:id` - Update predictor mapping (admin only)
- `DELETE /api/predictor/:id` - Delete predictor mapping (admin only)

**Example Request**:
```bash
POST /api/predictor/predict
{
  "exam": "JEE Main",
  "rank": 5000,
  "category": "General"
}
```

---

### 2. Q&A Discussion Forum
**URL**: `http://localhost:3000/qa`

**Purpose**: Ask questions, answer others' questions, and discuss college-related topics.

**How to Use**:

#### Viewing Questions:
1. Navigate to Q&A page from navbar
2. Browse all questions
3. Click on a question to see answers
4. Filter by category or search for specific topics

#### Asking a Question (Requires Login):
1. Click "Ask Question" button
2. Fill in the question title
3. Provide detailed description
4. Select a category:
   - General
   - College
   - Exam
   - Admission
   - Career
5. Click "Post Question"
6. Your question appears at the top of the list

#### Answering Questions (Requires Login):
1. Find a question you can help with
2. Click "Answer Question"
3. Type your answer
4. Click "Post Answer"
5. Your answer appears in the answers section

#### Deleting Your Content (Author Only):
- Click "Delete" button on your question or answer
- Confirm deletion

**Backend Endpoints**:
- `GET /api/qa` - Get all questions (supports filters)
- `GET /api/qa?category=Exam&search=JEE` - Filter and search
- `GET /api/qa/:id` - Get single question with all answers
- `POST /api/qa` - Create new question (auth required)
- `POST /api/qa/:id/answers` - Add answer to question (auth required)
- `DELETE /api/qa/:id` - Delete question (auth required)
- `DELETE /api/qa/:questionId/answers/:answerId` - Delete answer (auth required)

**Example Requests**:
```bash
# Get all questions in Exam category
GET /api/qa?category=Exam

# Search for questions
GET /api/qa?search=JEE

# Create a question
POST /api/qa
Headers: Authorization: Bearer <token>
{
  "title": "Which is the best college for CSE?",
  "description": "I got JEE rank 5000, which colleges should I choose?",
  "category": "College"
}

# Add an answer
POST /api/qa/123/answers
Headers: Authorization: Bearer <token>
{
  "content": "Based on your rank, IIT Delhi or IIT Bombay would be great choices..."
}
```

**Filter Options**:
- Category: General, College, Exam, Admission, Career
- Search: Full-text search on title and description
- Sorting: By newest first
- Display: Up to 50 questions per load

---

### 3. Authentication & Saved Items
**Login URL**: `http://localhost:3000/login`
**Register URL**: `http://localhost:3000/register`
**Saved Colleges URL**: `http://localhost:3000/saved`

**Features**:
- User registration with email and password
- Login authentication with JWT tokens
- Save favorite colleges for later
- Create and save college comparisons
- Persistent login across browser sessions

**How to Use**:

#### Registration:
1. Click "Register" button in navbar
2. Enter email, name, and password
3. Click "Register"
4. You'll be logged in automatically

#### Login:
1. Click "Login" button in navbar
2. Enter your email and password
3. Click "Login"

#### Save Colleges:
1. On any college detail page, click "Save" button
2. College is added to your saved list
3. Access saved colleges from navbar → "Saved Colleges"

#### Create Comparison:
1. Select colleges you want to compare (max 3)
2. Click "Create Comparison"
3. View side-by-side comparison of college features

---

## Database Models

### College
```javascript
{
  _id: ObjectId,
  name: String,
  location: String,
  fees: Number,
  rating: Number (0-10),
  description: String,
  establishedYear: Number,
  courses: [String],
  placementPercentage: Number (0-100),
  createdAt: Date,
  updatedAt: Date
}
```

### User
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Question
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  userName: String,
  title: String,
  description: String,
  category: String (enum),
  answers: [
    {
      _id: ObjectId,
      userId: ObjectId,
      userName: String,
      content: String,
      createdAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Predictor
```javascript
{
  _id: ObjectId,
  exam: String (enum),
  minRank: Number,
  maxRank: Number,
  colleges: [ObjectId] (ref: College),
  category: String (enum),
  createdAt: Date,
  updatedAt: Date
}
```

### SavedCollege
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  collegeId: ObjectId (ref: College),
  savedAt: Date
}
```

### Comparison
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  name: String,
  colleges: [ObjectId] (ref: College),
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Base URL
- Local: `http://localhost:5000/api`
- All endpoints require proper headers for authenticated routes:
  ```
  Authorization: Bearer <JWT_TOKEN>
  Content-Type: application/json
  ```

---

## Testing the Features

### 1. Test Predictor:
1. Start the server (seeded with sample predictor data)
2. Go to `/predictor`
3. Select "JEE Main", enter rank "5000"
4. Should show IIT Delhi, IIT Bombay, IIT Madras

### 2. Test Q&A:
1. Go to `/qa`
2. Try filtering by category
3. Login and create a test question
4. Answer your own or someone else's question
5. Delete the test data

### 3. Test Auth & Saved Items:
1. Register a new account
2. Go to a college detail page
3. Click "Save" to add to saved colleges
4. Visit `/saved` to see saved colleges
5. Create a comparison and save it

---

## Common Issues & Solutions

### 1. Predictor shows "No colleges found"
**Cause**: No predictor data exists for that rank/exam combination
**Solution**: Add predictor data through the API or admin panel

### 2. Can't save colleges without login
**Expected Behavior**: Login is required to save colleges
**Solution**: Login first, then save

### 3. Questions not appearing
**Cause**: Database might not have been seeded
**Solution**: Restart server to trigger seed, or insert sample data manually

### 4. Authentication errors
**Cause**: JWT token might be expired or invalid
**Solution**: Logout and login again

---

## Future Enhancements

1. **Admin Panel**: Manage predictors and colleges
2. **Email Notifications**: Notify on new answers
3. **User Voting**: Upvote/downvote on Q&A
4. **Advanced Search**: More filtering options
5. **Mobile App**: React Native version
6. **Video Content**: Add college tours and reviews
7. **Chat Feature**: Real-time messaging between users
8. **Analytics**: Dashboard for trending questions
9. **Recommendation Engine**: AI-based college recommendations
10. **Payment Integration**: For premium features

---

## Support
For issues or questions, create a discussion in the Q&A forum or contact support.
