const express = require('express')
const router = express.Router()
const HomeContent = require('../models/HomeContent')
const auth = require('../middleware/auth')

// Get all home content sections
router.get('/', async (req, res) => {
  try {
    const content = await HomeContent.find({ isActive: true }).sort({ order: 1 })
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get specific section content
router.get('/:section', async (req, res) => {
  try {
    const content = await HomeContent.findOne({ 
      section: req.params.section, 
      isActive: true 
    })
    if (!content) {
      return res.status(404).json({ message: 'Content section not found' })
    }
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create or update home content section (Admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { section, content, order } = req.body
    
    let homeContent = await HomeContent.findOne({ section })
    
    if (homeContent) {
      // Update existing content
      homeContent.content = { ...homeContent.content, ...content }
      if (order !== undefined) homeContent.order = order
      await homeContent.save()
    } else {
      // Create new content
      homeContent = new HomeContent({
        section,
        content,
        order: order || 0
      })
      await homeContent.save()
    }
    
    res.json(homeContent)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update specific section content (Admin only)
router.put('/:section', auth, async (req, res) => {
  try {
    const { content, order, isActive } = req.body
    
    console.log('Updating section:', req.params.section)
    console.log('Content to update:', content)
    
    const homeContent = await HomeContent.findOne({ section: req.params.section })
    if (!homeContent) {
      return res.status(404).json({ message: 'Content section not found' })
    }
    
    console.log('Current content before update:', homeContent.content)
    
    if (content) {
      // Merge content properly, ensuring all fields are preserved
      homeContent.content = { ...homeContent.content, ...content }
      homeContent.markModified('content')
    }
    if (order !== undefined) homeContent.order = order
    if (isActive !== undefined) homeContent.isActive = isActive
    
    const savedContent = await homeContent.save()
    console.log('Content after save:', savedContent.content)
    
    res.json(savedContent)
  } catch (error) {
    console.error('Error updating home content:', error)
    res.status(400).json({ message: error.message })
  }
})

// Delete home content section (Admin only)
router.delete('/:section', auth, async (req, res) => {
  try {
    const homeContent = await HomeContent.findOneAndDelete({ section: req.params.section })
    if (!homeContent) {
      return res.status(404).json({ message: 'Content section not found' })
    }
    res.json({ message: 'Content section deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Initialize default home content (Admin only)
router.post('/initialize', auth, async (req, res) => {
  try {
    // Check if content already exists
    const existingContent = await HomeContent.find()
    if (existingContent.length > 0) {
      return res.status(400).json({ message: 'Home content already initialized' })
    }

    // Create default content sections
    const defaultSections = [
      {
        section: 'hero',
        content: {
          heroTitle: 'QA Engineer & Software Tester',
          heroSubtitle: 'Hi, I\'m Jithin Paul, a QA Engineer',
          heroDescription: 'passionate about ensuring software quality.',
          linkedinUrl: '',
          githubUrl: '',
          twitterUrl: '',
          email: '',
          cvUrl: '',
          showCvButton: true,
          showLinkedin: true,
          showGithub: true,
          showTwitter: true,
          showEmail: true,
          backgroundType: 'color',
          backgroundColor: '#10b981',
          backgroundImage: '',
          backgroundVideo: ''
        },
        order: 1
      },
      {
        section: 'knowledge_hub',
        content: {
          title: 'Knowledge Hub',
          knowledgeHubCards: [
            {
              title: 'Quality Assurance',
              description: 'Comprehensive testing strategies and methodologies.',
              icon: 'QA',
              color: 'bg-orange-500',
              link: '/qa',
              order: 1,
              backgroundType: 'color',
              backgroundColor: '#f97316',
              backgroundImage: '',
              backgroundVideo: ''
            },
            {
              title: 'Projects',
              description: 'Discover my featured projects and contributions.',
              icon: 'FileText',
              color: 'bg-teal-600',
              link: '/projects',
              order: 2,
              backgroundType: 'color',
              backgroundColor: '#0d9488',
              backgroundImage: '',
              backgroundVideo: ''
            },
            {
              title: 'Knowledge Hub',
              description: 'Explore a curated collection of QA resources.',
              icon: 'QA',
              color: 'bg-green-500',
              link: '/knowledge',
              order: 3,
              backgroundType: 'color',
              backgroundColor: '#10b981',
              backgroundImage: '',
              backgroundVideo: ''
            },
            {
              title: 'Automation',
              description: 'Automated testing frameworks and tools.',
              icon: 'Settings',
              color: 'bg-teal-500',
              link: '/automation',
              order: 4,
              backgroundType: 'color',
              backgroundColor: '#14b8a6',
              backgroundImage: '',
              backgroundVideo: ''
            },
            {
              title: 'Blog & Insights',
              description: 'Read my latest thoughts on QA and testing.',
              icon: 'BookOpen',
              color: 'bg-purple-500',
              link: '/blog',
              order: 5,
              backgroundType: 'color',
              backgroundColor: '#a855f7',
              backgroundImage: '',
              backgroundVideo: ''
            }
          ]
        },
        order: 2
      },
      {
        section: 'blog_insights',
        content: {
          title: 'Blog & Insights',
          blogPosts: [
            {
              title: 'Mastering Test Automation with Selenium',
              description: 'A comprehensive guide to automating web application testing using Selenium.',
              category: 'Automation',
              link: '/blog/selenium-automation',
              image: '/api/placeholder/400/200',
              order: 1,
              backgroundType: 'color',
              backgroundColor: '#f3f4f6',
              backgroundImage: '',
              backgroundVideo: '',
              featured: true,
              publishDate: new Date()
            },
            {
              title: 'Effective Bug Reporting: Best Practices',
              description: 'Learn how to write clear and concise bug reports that lead to faster resolutions.',
              category: 'Quality Assurance',
              link: '/blog/bug-reporting',
              image: '/api/placeholder/400/200',
              order: 2,
              backgroundType: 'color',
              backgroundColor: '#f3f4f6',
              backgroundImage: '',
              backgroundVideo: '',
              featured: true,
              publishDate: new Date()
            }
          ]
        },
        order: 3
      }
    ]

    const createdSections = await HomeContent.insertMany(defaultSections)
    res.json({ 
      message: 'Default home content initialized successfully',
      sections: createdSections 
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
