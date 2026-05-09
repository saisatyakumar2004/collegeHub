const { SavedCollege, Comparison, College } = require('../models');

// Save a college for a user
exports.saveCollege = async (req, res) => {
  try {
    const { collegeId } = req.body;
    const userId = req.user.id;

    if (!collegeId) {
      return res.status(400).json({ error: 'College ID is required' });
    }

    const savedCollege = new SavedCollege({
      userId,
      collegeId,
    });

    await savedCollege.save();

    res.status(201).json({
      message: 'College saved successfully',
      data: savedCollege,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'College already saved' });
    }
    console.error('Error saving college:', err);
    res.status(500).json({ error: 'Failed to save college' });
  }
};

// Get saved colleges for a user
exports.getSavedColleges = async (req, res) => {
  try {
    const userId = req.user.id;

    const savedColleges = await SavedCollege.find({ userId }).populate('collegeId');

    const colleges = savedColleges.map((sc) => sc.collegeId);

    res.json(colleges);
  } catch (err) {
    console.error('Error fetching saved colleges:', err);
    res.status(500).json({ error: 'Failed to fetch saved colleges' });
  }
};

// Remove saved college
exports.removeCollege = async (req, res) => {
  try {
    const { collegeId } = req.params;
    const userId = req.user.id;

    await SavedCollege.deleteOne({ userId, collegeId });

    res.json({ message: 'College removed from saved' });
  } catch (err) {
    console.error('Error removing college:', err);
    res.status(500).json({ error: 'Failed to remove college' });
  }
};

// Create comparison
exports.createComparison = async (req, res) => {
  try {
    const { collegeIds, name } = req.body;
    const userId = req.user.id;

    if (!collegeIds || collegeIds.length < 2) {
      return res.status(400).json({ error: 'At least 2 colleges are required for comparison' });
    }

    const comparison = new Comparison({
      userId,
      name: name || `Comparison ${new Date().toLocaleDateString()}`,
      colleges: collegeIds,
    });

    await comparison.save();

    res.status(201).json({
      message: 'Comparison created successfully',
      data: comparison,
    });
  } catch (err) {
    console.error('Error creating comparison:', err);
    res.status(500).json({ error: 'Failed to create comparison' });
  }
};

// Get comparison data
exports.getComparison = async (req, res) => {
  try {
    const { comparisonId } = req.params;
    const userId = req.user.id;

    const comparison = await Comparison.findOne({ _id: comparisonId, userId }).populate('colleges');

    if (!comparison) {
      return res.status(404).json({ error: 'Comparison not found' });
    }

    res.json({
      comparison,
      colleges: comparison.colleges,
    });
  } catch (err) {
    console.error('Error fetching comparison:', err);
    res.status(500).json({ error: 'Failed to fetch comparison' });
  }
};

// Get all comparisons for a user
exports.getUserComparisons = async (req, res) => {
  try {
    const userId = req.user.id;

    const comparisons = await Comparison.find({ userId }).sort({ createdAt: -1 });

    res.json(comparisons);
  } catch (err) {
    console.error('Error fetching comparisons:', err);
    res.status(500).json({ error: 'Failed to fetch comparisons' });
  }
};

// Delete comparison
exports.deleteComparison = async (req, res) => {
  try {
    const { comparisonId } = req.params;
    const userId = req.user.id;

    await Comparison.deleteOne({ _id: comparisonId, userId });

    res.json({ message: 'Comparison deleted successfully' });
  } catch (err) {
    console.error('Error deleting comparison:', err);
    res.status(500).json({ error: 'Failed to delete comparison' });
  }
};
