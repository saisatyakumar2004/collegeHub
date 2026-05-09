const express = require('express');
const userController = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Saved colleges
router.post('/save-college', authenticateToken, userController.saveCollege);
router.get('/saved-colleges', authenticateToken, userController.getSavedColleges);
router.delete('/saved-colleges/:collegeId', authenticateToken, userController.removeCollege);

// Comparisons
router.post('/comparisons', authenticateToken, userController.createComparison);
router.get('/comparisons', authenticateToken, userController.getUserComparisons);
router.get('/comparisons/:comparisonId', authenticateToken, userController.getComparison);
router.delete('/comparisons/:comparisonId', authenticateToken, userController.deleteComparison);

module.exports = router;
