const { Predictor, College } = require('../models');

// Get all predictors or filter by exam
exports.getPredictors = async (req, res) => {
  try {
    const { exam, category } = req.query;
    let filter = {};

    if (exam) {
      filter.exam = exam;
    }

    if (category) {
      filter.category = category;
    }

    const predictors = await Predictor.find(filter).populate('colleges');
    res.json(predictors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Predict colleges based on exam and rank
exports.predictColleges = async (req, res) => {
  try {
    const { exam, rank, category = 'General' } = req.body;

    if (!exam || !rank) {
      return res.status(400).json({ message: 'Exam and rank are required' });
    }

    // Find predictors where the rank falls within min and max
    const predictors = await Predictor.find({
      exam,
      category,
      minRank: { $lte: rank },
      maxRank: { $gte: rank },
    }).populate('colleges');

    if (predictors.length === 0) {
      return res.json({
        message: 'No colleges found for this exam and rank combination',
        colleges: [],
      });
    }

    // Collect all colleges from matching predictors
    const collegeSet = new Set();
    predictors.forEach((predictor) => {
      predictor.colleges.forEach((college) => {
        collegeSet.add(college._id.toString());
      });
    });

    // Fetch the college details
    const colleges = await College.find({ _id: { $in: Array.from(collegeSet) } });

    res.json({
      exam,
      rank,
      category,
      colleges,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get specific predictor
exports.getPredictor = async (req, res) => {
  try {
    const predictor = await Predictor.findById(req.params.id).populate('colleges');

    if (!predictor) {
      return res.status(404).json({ message: 'Predictor not found' });
    }

    res.json(predictor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create predictor (admin only - for now anyone with auth can do it)
exports.createPredictor = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { exam, minRank, maxRank, colleges, category } = req.body;

    if (!exam || minRank === undefined || maxRank === undefined || !colleges) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const predictor = new Predictor({
      exam,
      minRank,
      maxRank,
      colleges,
      category: category || 'General',
    });

    await predictor.save();
    await predictor.populate('colleges');

    res.status(201).json(predictor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update predictor
exports.updatePredictor = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { exam, minRank, maxRank, colleges, category } = req.body;

    const predictor = await Predictor.findByIdAndUpdate(
      req.params.id,
      {
        exam,
        minRank,
        maxRank,
        colleges,
        category,
        updatedAt: new Date(),
      },
      { new: true }
    ).populate('colleges');

    if (!predictor) {
      return res.status(404).json({ message: 'Predictor not found' });
    }

    res.json(predictor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete predictor
exports.deletePredictor = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const predictor = await Predictor.findByIdAndDelete(req.params.id);

    if (!predictor) {
      return res.status(404).json({ message: 'Predictor not found' });
    }

    res.json({ message: 'Predictor deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
