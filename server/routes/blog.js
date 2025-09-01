const express = require('express')
const router = express.Router()
const BlogPost = require('../models/BlogPost')
const auth = require('../middleware/auth')

// Get all blog posts with pagination, search, and filters
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 6
    const skip = (page - 1) * limit
    const search = req.query.search || ''
    const category = req.query.category || ''
    const sortBy = req.query.sortBy || 'publishedAt'
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1

    // Build query
    let query = { published: true }
    
    if (search) {
      query.$text = { $search: search }
    }
    
    if (category) {
      query.category = category
    }

    // Get total count for pagination
    const total = await BlogPost.countDocuments(query)
    
    // Get posts
    const posts = await BlogPost.find(query)
      .select('title slug excerpt author category tags featuredImage publishedAt readTime views likes')
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit)

    // Get categories for filter
    const categories = await BlogPost.distinct('category', { published: true })

    res.json({
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      },
      categories
    })
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Get single blog post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ 
      slug: req.params.slug, 
      published: true 
    })

    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' })
    }

    // Increment views
    await BlogPost.findByIdAndUpdate(post._id, { $inc: { views: 1 } })

    // Get related posts
    const relatedPosts = await BlogPost.find({
      _id: { $ne: post._id },
      category: post.category,
      published: true
    })
    .select('title slug excerpt featuredImage publishedAt readTime')
    .limit(3)
    .sort({ publishedAt: -1 })

    res.json({ post, relatedPosts })
  } catch (error) {
    console.error('Error fetching blog post:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Admin routes (protected)

// Get all posts for admin (including unpublished)
router.get('/admin/posts', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const skip = (page - 1) * limit

    const total = await BlogPost.countDocuments()
    const posts = await BlogPost.find()
      .select('title slug excerpt author category published publishedAt views likes')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    res.json({
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total
      }
    })
  } catch (error) {
    console.error('Error fetching admin blog posts:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Create new blog post
router.post('/admin/posts', auth, async (req, res) => {
  try {
    const postData = { ...req.body }
    
    // Generate slug if not provided
    if (!postData.slug && postData.title) {
      postData.slug = postData.title
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
    }
    
    const post = new BlogPost(postData)
    await post.save()
    res.status(201).json(post)
  } catch (error) {
    console.error('Error creating blog post:', error)
    res.status(400).json({ message: error.message })
  }
})

// Update blog post
router.put('/admin/posts/:id', auth, async (req, res) => {
  try {
    const postData = { ...req.body }
    
    // Generate slug if title is being updated and no slug provided
    if (postData.title && !postData.slug) {
      postData.slug = postData.title
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
    }
    
    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      postData,
      { new: true, runValidators: true }
    )
    
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' })
    }
    
    res.json(post)
  } catch (error) {
    console.error('Error updating blog post:', error)
    res.status(400).json({ message: error.message })
  }
})

// Delete blog post
router.delete('/admin/posts/:id', auth, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id)
    
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' })
    }
    
    res.json({ message: 'Blog post deleted successfully' })
  } catch (error) {
    console.error('Error deleting blog post:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Initialize sample blog posts
router.post('/admin/initialize', auth, async (req, res) => {
  try {
    const existingPosts = await BlogPost.countDocuments()
    
    if (existingPosts > 0) {
      return res.json({ message: 'Blog posts already exist' })
    }

    const samplePosts = [
      {
        title: 'Mastering Test Automation with Selenium',
        excerpt: 'A comprehensive guide to building robust and scalable test automation frameworks using Selenium.',
        content: `
# Mastering Test Automation with Selenium

Test automation has become an indispensable part of modern software development. It not only accelerates the testing process but also enhances the reliability and quality of software products. This guide explores the benefits of test automation, best practices, and essential tools.

## Benefits of Test Automation

Automating tests offers numerous advantages, including increased efficiency, improved accuracy, and reduced costs. It allows for continuous testing, enabling early detection of defects and faster feedback loops.

## Best Practices for Test Automation

It's crucial to follow best practices such as selecting the right tools for automation, maintaining test scripts, and implementing a robust test framework. Proper planning and continuous learning are key to successful test automation.

## Essential Tools for Test Automation

Several tools are available to support test automation, each with its strengths and weaknesses. Popular options include Selenium for web applications, Appium for mobile apps, and JUnit for unit testing. Choosing the right tool depends on the specific needs of the project.

## Conclusion

Mastering test automation requires a combination of technical skills, strategic planning, and continuous learning. By understanding the benefits, following best practices, and utilizing the right tools, you can significantly enhance your software testing capabilities.
        `,
        author: 'Jithin Paul',
        category: 'Automation',
        tags: ['Selenium', 'Testing', 'Automation'],
        published: true,
        readTime: 8,
        views: 245,
        likes: 12
      },
      {
        title: 'The Role of AI in Modern QA',
        excerpt: 'Exploring how artificial intelligence is transforming quality assurance processes and improving software quality.',
        content: `
# The Role of AI in Modern QA

Artificial Intelligence is revolutionizing the field of Quality Assurance, bringing new possibilities for automated testing, predictive analysis, and intelligent test case generation.

## AI-Powered Test Generation

Modern AI tools can analyze application behavior and automatically generate comprehensive test cases, reducing manual effort and improving test coverage.

## Predictive Quality Analytics

Machine learning algorithms can predict potential defects based on historical data, code changes, and development patterns, enabling proactive quality measures.

## Intelligent Test Maintenance

AI can help maintain test suites by automatically updating test scripts when UI elements change, reducing maintenance overhead.

## Future Implications

As AI continues to evolve, we can expect even more sophisticated QA tools that will further streamline the testing process and improve software quality.
        `,
        author: 'Jithin Paul',
        category: 'QA Engineering',
        tags: ['AI', 'Machine Learning', 'QA'],
        published: true,
        readTime: 6,
        views: 189,
        likes: 8
      },
      {
        title: 'Effective Test Planning for Agile Projects',
        excerpt: 'Strategies for creating efficient and adaptable test plans in agile development environments.',
        content: `
# Effective Test Planning for Agile Projects

Agile development requires a different approach to test planning. Traditional waterfall test plans don't work well in fast-paced, iterative environments.

## Agile Testing Principles

Test planning in agile focuses on collaboration, flexibility, and continuous feedback. Tests should be planned incrementally and adapted based on changing requirements.

## Sprint-Based Planning

Break down testing activities into sprint-sized chunks, ensuring that testing keeps pace with development and provides timely feedback.

## Risk-Based Testing

Prioritize testing efforts based on risk assessment, focusing on critical functionality and areas most likely to contain defects.

## Continuous Integration

Integrate testing into the CI/CD pipeline to ensure rapid feedback and maintain quality throughout the development cycle.
        `,
        author: 'Jithin Paul',
        category: 'Test Strategy',
        tags: ['Agile', 'Test Planning', 'Strategy'],
        published: true,
        readTime: 7,
        views: 156,
        likes: 15
      }
    ]

    await BlogPost.insertMany(samplePosts)
    res.json({ message: 'Sample blog posts created successfully' })
  } catch (error) {
    console.error('Error initializing blog posts:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
