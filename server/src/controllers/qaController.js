const { Question } = require('../models');

// Get all questions with filters
exports.getQuestions = async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const questions = await Question.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single question
exports.getQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id).populate('userId', 'name email');

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create question (requires auth)
exports.createQuestion = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const question = new Question({
      userId: req.user.id,
      userName: req.user.name,
      title,
      description,
      category: category || 'General',
    });

    await question.save();
    await question.populate('userId', 'name email');

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add answer to question (requires auth)
exports.addAnswer = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ message: 'Answer content is required' });
    }

    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    question.answers.push({
      userId: req.user.id,
      userName: req.user.name,
      content,
    });

    await question.save();
    await question.populate('userId', 'name email');

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete answer (requires auth)
exports.deleteAnswer = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { questionId, answerId } = req.params;
    const question = await Question.findById(questionId);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const answerIndex = question.answers.findIndex((ans) => ans._id.toString() === answerId);
    if (answerIndex === -1) {
      return res.status(404).json({ message: 'Answer not found' });
    }

    // Check if user is the answer author
    if (question.answers[answerIndex].userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this answer' });
    }

    question.answers.splice(answerIndex, 1);
    await question.save();

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete question (requires auth)
exports.deleteQuestion = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    // Check if user is the question author
    if (question.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this question' });
    }

    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: 'Question deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
