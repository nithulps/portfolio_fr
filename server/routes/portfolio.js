const express = require('express');
const Portfolio = require('../models/Portfolio');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/portfolio
// @desc    Get portfolio data
// @access  Public
router.get('/', async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne();
    
    if (!portfolio) {
      // Create default portfolio if none exists
      portfolio = new Portfolio({
        personalInfo: {
          name: 'Your Name',
          title: 'Full Stack Developer',
          bio: 'Passionate developer creating amazing web experiences',
          email: 'your.email@example.com',
          socialLinks: {}
        },
        about: {
          description: 'Add your detailed description here...',
          yearsOfExperience: 0,
          projectsCompleted: 0,
          clientsSatisfied: 0
        }
      });
      await portfolio.save();
    }
    
    res.json(portfolio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/portfolio/personal
// @desc    Update personal information
// @access  Private
router.put('/personal', auth, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne();
    
    if (!portfolio) {
      portfolio = new Portfolio({
        personalInfo: req.body,
        about: {
          description: '',
          yearsOfExperience: 0,
          projectsCompleted: 0,
          clientsSatisfied: 0
        }
      });
    } else {
      portfolio.personalInfo = { ...portfolio.personalInfo, ...req.body };
    }
    
    await portfolio.save();
    res.json(portfolio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/portfolio/about
// @desc    Update about section
// @access  Private
router.put('/about', auth, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne();
    
    if (!portfolio) {
      portfolio = new Portfolio({
        personalInfo: {
          name: 'Your Name',
          title: 'Developer',
          bio: 'Bio here',
          email: 'email@example.com'
        },
        about: req.body
      });
    } else {
      portfolio.about = { ...portfolio.about, ...req.body };
    }
    
    await portfolio.save();
    res.json(portfolio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
