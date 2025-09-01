const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  personalInfo: {
    name: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    bio: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: String,
    location: String,
    profileImage: String,
    resume: String,
    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      website: String
    }
  },
  about: {
    description: String,
    yearsOfExperience: Number,
    projectsCompleted: Number,
    clientsSatisfied: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
