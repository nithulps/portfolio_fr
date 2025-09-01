const mongoose = require('mongoose')

const homeContentSchema = new mongoose.Schema({
  section: {
    type: String,
    required: true,
    enum: ['hero', 'knowledge_hub', 'blog_insights'],
    unique: true
  },
  content: {
    // Hero section content
    heroTitle: String,
    heroSubtitle: String,
    heroDescription: String,
    
    // Social media links
    linkedinUrl: String,
    githubUrl: String,
    twitterUrl: String,
    email: String,
    cvUrl: String,
    
    // Toggle switches for social media buttons
    showCvButton: Boolean,
    showLinkedin: Boolean,
    showGithub: Boolean,
    showTwitter: Boolean,
    showEmail: Boolean,
    
    // Header background media
    backgroundImage: String,
    backgroundVideo: String,
    backgroundType: {
      type: String,
      enum: ['color', 'image', 'video'],
      default: 'color'
    },
    backgroundColor: {
      type: String,
      default: '#10b981'
    },
    
    // Knowledge Hub cards
    knowledgeHubCards: [{
      title: String,
      description: String,
      icon: String,
      color: String,
      link: String,
      backgroundType: { type: String, default: 'color' },
      backgroundColor: String,
      backgroundImage: String,
      backgroundVideo: String,
      order: Number
    }],
    
    // Blog & Insights
    blogPosts: [{
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      category: { type: String, default: '' },
      image: { type: String, default: '' },
      link: { type: String, default: '' },
      order: { type: Number, default: 1 },
      backgroundType: { type: String, enum: ['color', 'image', 'video'], default: 'color' },
      backgroundColor: { type: String, default: '#f3f4f6' },
      backgroundImage: { type: String, default: '' },
      backgroundVideo: { type: String, default: '' },
      featured: { type: Boolean, default: false },
      publishDate: { type: Date, default: Date.now }
    }],
    
    // General content
    title: String,
    subtitle: String,
    description: String,
    buttonText: String,
    buttonLink: String,
    image: String,
    backgroundColor: String,
    textColor: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('HomeContent', homeContentSchema)
