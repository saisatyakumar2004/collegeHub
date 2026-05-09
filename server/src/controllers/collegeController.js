const { College } = require('../models');

// Get all colleges with pagination and filtering
exports.getColleges = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', location = '', minFees = 0, maxFees = Infinity } = req.query;
    const skip = (page - 1) * limit;

    let filter = {};

    // Search by name
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    // Filter by location
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    // Filter by fees range
    if (minFees) {
      filter.fees = { $gte: parseInt(minFees) };
    }
    if (maxFees && maxFees !== Infinity) {
      if (filter.fees) {
        filter.fees.$lte = parseInt(maxFees);
      } else {
        filter.fees = { $lte: parseInt(maxFees) };
      }
    }

    // Get total count
    const total = await College.countDocuments(filter);

    // Get paginated results
    const colleges = await College.find(filter)
      .sort({ rating: -1 })
      .limit(limit)
      .skip(skip);

    res.json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit),
      data: colleges,
    });
  } catch (err) {
    console.error('Error fetching colleges:', err);
    res.status(500).json({ error: 'Failed to fetch colleges' });
  }
};

// Get college by ID
exports.getCollegeById = async (req, res) => {
  try {
    const { id } = req.params;

    const college = await College.findById(id);

    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }

    res.json(college);
  } catch (err) {
    console.error('Error fetching college:', err);
    res.status(500).json({ error: 'Failed to fetch college' });
  }
};

// Get all unique locations for filter
exports.getLocations = async (req, res) => {
  try {
    const locations = await College.distinct('location');
    res.json(locations.sort());
  } catch (err) {
    console.error('Error fetching locations:', err);
    res.status(500).json({ error: 'Failed to fetch locations' });
  }
};

// Get fee range for filter
exports.getFeeRange = async (req, res) => {
  try {
    const result = await College.aggregate([
      {
        $group: {
          _id: null,
          minFees: { $min: '$fees' },
          maxFees: { $max: '$fees' },
        },
      },
    ]);

    const feeRange = result[0] || { minFees: 0, maxFees: 0 };

    res.json({
      min: feeRange.minFees || 0,
      max: feeRange.maxFees || 0,
    });
  } catch (err) {
    console.error('Error fetching fee range:', err);
    res.status(500).json({ error: 'Failed to fetch fee range' });
  }
};
