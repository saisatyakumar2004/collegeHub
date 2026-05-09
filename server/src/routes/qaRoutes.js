const express = require('express');
const router = express.Router();
const qaController = require('../controllers/qaController');
const { authenticateToken } = require('../middleware/auth');

// Get all questions
router.get('/', qaController.getQuestions);

// Get single question
router.get('/:id', qaController.getQuestion);

// Create question (requires auth)
router.post('/', authenticateToken, qaController.createQuestion);

// Add answer to question (requires auth)
router.post('/:id/answers', authenticateToken, qaController.addAnswer);

// Delete answer (requires auth)
router.delete('/:questionId/answers/:answerId', authenticateToken, qaController.deleteAnswer);

// Delete question (requires auth)
router.delete('/:id', authenticateToken, qaController.deleteQuestion);

module.exports = router;
