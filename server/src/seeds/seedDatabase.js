const { College, Predictor } = require('../models');

const collegesData = [
  {
    name: 'Indian Institute of Technology (IIT) Delhi',
    location: 'New Delhi',
    fees: 1500000,
    rating: 9.8,
    description: 'Leading engineering college in India',
    establishedYear: 1961,
    courses: ['BTech', 'MTech', 'PhD', 'Diploma'],
    placementPercentage: 98.5,
  },
  {
    name: 'IIT Bombay',
    location: 'Mumbai',
    fees: 1500000,
    rating: 9.9,
    description: 'Premier engineering institute',
    establishedYear: 1958,
    courses: ['BTech', 'MTech', 'PhD', 'Diploma'],
    placementPercentage: 99.0,
  },
  {
    name: 'IIT Madras',
    location: 'Chennai',
    fees: 1500000,
    rating: 9.7,
    description: 'Top tier engineering institution',
    establishedYear: 1959,
    courses: ['BTech', 'MTech', 'PhD'],
    placementPercentage: 97.5,
  },
  {
    name: 'Delhi University',
    location: 'New Delhi',
    fees: 500000,
    rating: 8.5,
    description: "India's premier university",
    establishedYear: 1922,
    courses: ['BA', 'BSc', 'BCom', 'MA', 'MSc'],
    placementPercentage: 75.0,
  },
  {
    name: 'Mumbai University',
    location: 'Mumbai',
    fees: 450000,
    rating: 8.3,
    description: 'Historic university in western India',
    establishedYear: 1857,
    courses: ['BA', 'BSc', 'BCom', 'MA', 'MSc'],
    placementPercentage: 72.0,
  },
  {
    name: 'Bangalore Institute of Technology',
    location: 'Bangalore',
    fees: 1200000,
    rating: 8.9,
    description: 'Leading tech institute',
    establishedYear: 1979,
    courses: ['BTech', 'MTech', 'MBA'],
    placementPercentage: 96.0,
  },
  {
    name: 'Techno India University',
    location: 'Kolkata',
    fees: 800000,
    rating: 7.8,
    description: 'Private engineering and management institute',
    establishedYear: 1997,
    courses: ['BTech', 'MBA', 'BCA'],
    placementPercentage: 85.0,
  },
  {
    name: 'Amity University',
    location: 'Noida',
    fees: 900000,
    rating: 7.9,
    description: 'Multi-disciplinary university',
    establishedYear: 2005,
    courses: ['BTech', 'MBA', 'BCA', 'B.Tech'],
    placementPercentage: 82.0,
  },
  {
    name: 'Pune Institute of Computer Technology',
    location: 'Pune',
    fees: 600000,
    rating: 8.6,
    description: 'Autonomous college in western India',
    establishedYear: 1983,
    courses: ['BTech', 'MTech'],
    placementPercentage: 91.0,
  },
  {
    name: 'NIT Trichy',
    location: 'Tiruchirappalli',
    fees: 1200000,
    rating: 8.8,
    description: 'National Institute of Technology',
    establishedYear: 1964,
    courses: ['BTech', 'MTech', 'PhD'],
    placementPercentage: 94.0,
  },
];

const seedDatabase = async () => {
  try {
    // Clear existing data
    await College.deleteMany({});
    await Predictor.deleteMany({});

    // Insert college data
    const colleges = await College.insertMany(collegesData);

    // Create predictor data mapping exam ranks to colleges
    const predictorData = [
      // JEE Main predictors
      {
        exam: 'JEE Main',
        minRank: 1,
        maxRank: 5000,
        category: 'General',
        colleges: [colleges[0]._id, colleges[1]._id, colleges[2]._id], // IIT Delhi, IIT Bombay, IIT Madras
      },
      {
        exam: 'JEE Main',
        minRank: 5001,
        maxRank: 15000,
        category: 'General',
        colleges: [colleges[9]._id, colleges[5]._id], // NIT Trichy, BIT Bangalore
      },
      {
        exam: 'JEE Main',
        minRank: 15001,
        maxRank: 50000,
        category: 'General',
        colleges: [colleges[6]._id, colleges[7]._id, colleges[8]._id], // Techno India, Amity, PICT
      },
      // JEE Advanced predictors
      {
        exam: 'JEE Advanced',
        minRank: 1,
        maxRank: 2000,
        category: 'General',
        colleges: [colleges[0]._id, colleges[1]._id, colleges[2]._id],
      },
      {
        exam: 'JEE Advanced',
        minRank: 2001,
        maxRank: 5000,
        category: 'General',
        colleges: [colleges[9]._id, colleges[5]._id],
      },
      // NEET predictors
      {
        exam: 'NEET',
        minRank: 1,
        maxRank: 100,
        category: 'General',
        colleges: [colleges[3]._id, colleges[4]._id],
      },
      {
        exam: 'NEET',
        minRank: 101,
        maxRank: 1000,
        category: 'General',
        colleges: [colleges[6]._id, colleges[7]._id],
      },
      // BITSAT predictors
      {
        exam: 'BITSAT',
        minRank: 1,
        maxRank: 1000,
        category: 'General',
        colleges: [colleges[5]._id, colleges[8]._id],
      },
      // VITEEE predictors
      {
        exam: 'VITEEE',
        minRank: 1,
        maxRank: 5000,
        category: 'General',
        colleges: [colleges[6]._id, colleges[7]._id],
      },
    ];

    await Predictor.insertMany(predictorData);

    console.log('Database seeded successfully with college and predictor data');
  } catch (err) {
    console.error('Error seeding database:', err);
    throw err;
  }
};

module.exports = { seedDatabase };
