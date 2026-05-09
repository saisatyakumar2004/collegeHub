const express = require('express');
const router = express.Router();
const predictorController = require('../controllers/predictorController');
const { authenticateToken } = require('../middleware/auth');

// Get all predictors
router.get('/', predictorController.getPredictors);

// Predict colleges based on exam and rank
router.post('/predict', predictorController.predictColleges);

// Get single predictor
router.get('/:id', predictorController.getPredictor);

// Create predictor (requires auth)
router.post('/', authenticateToken, predictorController.createPredictor);

// Update predictor (requires auth)
router.put('/:id', authenticateToken, predictorController.updatePredictor);

// Delete predictor (requires auth)
router.delete('/:id', authenticateToken, predictorController.deletePredictor);

module.exports = router;
