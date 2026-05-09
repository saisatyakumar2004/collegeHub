const express = require('express');
const collegeController = require('../controllers/collegeController');

const router = express.Router();

router.get('/', collegeController.getColleges);
router.get('/locations', collegeController.getLocations);
router.get('/fee-range', collegeController.getFeeRange);
router.get('/:id', collegeController.getCollegeById);

module.exports = router;
