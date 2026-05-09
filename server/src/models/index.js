const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// College Schema
const collegeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  fees: {
    type: Number,
  },
  rating: {
    type: Number,
    min: 0,
    max: 10,
  },
  description: String,
  establishedYear: Number,
  courses: [String],
  placementPercentage: {
    type: Number,
    min: 0,
    max: 100,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Saved College Schema
const savedCollegeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  collegeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'College',
    required: true,
  },
  savedAt: {
    type: Date,
    default: Date.now,
  },
});

savedCollegeSchema.index({ userId: 1, collegeId: 1 }, { unique: true });

// Comparison Schema
const comparisonSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: String,
  colleges: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'College',
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Question Schema for Q&A
const questionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  userName: String,
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['College', 'Exam', 'Admission', 'Career', 'General'],
    default: 'General',
  },
  answers: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      userName: String,
      content: String,
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Predictor Schema for exam rank to college prediction
const predictorSchema = new mongoose.Schema({
  exam: {
    type: String,
    required: true,
    enum: ['JEE Main', 'JEE Advanced', 'NEET', 'BITSAT', 'VITEEE'],
  },
  minRank: {
    type: Number,
    required: true,
  },
  maxRank: {
    type: Number,
    required: true,
  },
  colleges: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'College',
    },
  ],
  category: {
    type: String,
    enum: ['General', 'OBC', 'SC', 'ST'],
    default: 'General',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Create Models
const User = mongoose.model('User', userSchema);
const College = mongoose.model('College', collegeSchema);
const SavedCollege = mongoose.model('SavedCollege', savedCollegeSchema);
const Comparison = mongoose.model('Comparison', comparisonSchema);
const Question = mongoose.model('Question', questionSchema);
const Predictor = mongoose.model('Predictor', predictorSchema);

module.exports = { User, College, SavedCollege, Comparison, Question, Predictor };
