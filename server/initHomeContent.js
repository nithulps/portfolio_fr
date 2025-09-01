const mongoose = require('mongoose');
const dotenv = require('dotenv');
const HomeContent = require('./models/HomeContent');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

const initializeHomeContent = async () => {
  try {
    // Check if content already exists
    const existingContent = await HomeContent.find();
    if (existingContent.length > 0) {
      console.log('Home content already exists');
      return;
    }

    // Create default content sections
    const defaultSections = [
      {
        section: 'hero',
        content: {
          heroTitle: 'QA Engineer & Software Tester',
          heroSubtitle: 'Hi, I\'m Jithin Paul, a QA Engineer',
          heroDescription: 'passionate about ensuring software quality and delivering exceptional user experiences through comprehensive testing strategies.'
        },
        order: 1
      },
      {
        section: 'knowledge_hub',
        content: {
          title: 'Knowledge Hub',
          knowledgeHubCards: [
            {
              title: 'Testing Expertise',
              description: 'Comprehensive testing methodologies and best practices.',
              icon: 'TestTube',
              color: 'bg-green-500',
              link: '/testing',
              order: 1
            },
            {
              title: 'Automation Tools',
              description: 'Advanced automation frameworks and tools.',
              icon: 'Cog',
              color: 'bg-blue-500',
              link: '/automation',
              order: 2
            },
            {
              title: 'Quality Assurance',
              description: 'Quality processes and continuous improvement.',
              icon: 'Shield',
              color: 'bg-purple-500',
              link: '/qa',
              order: 3
            },
            {
              title: 'Bug Tracking',
              description: 'Efficient bug tracking and resolution strategies.',
              icon: 'Bug',
              color: 'bg-red-500',
              link: '/bugs',
              order: 4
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
              title: 'Best Practices in Test Automation',
              excerpt: 'Discover the key principles and strategies for implementing effective test automation in your projects.',
              image: '/images/automation-blog.jpg',
              date: '2024-01-15',
              readTime: '5 min read',
              link: '/blog/test-automation-best-practices',
              order: 1
            },
            {
              title: 'Manual vs Automated Testing',
              excerpt: 'Understanding when to use manual testing versus automated testing for optimal software quality.',
              image: '/images/manual-vs-auto.jpg',
              date: '2024-01-10',
              readTime: '7 min read',
              link: '/blog/manual-vs-automated-testing',
              order: 2
            },
            {
              title: 'Performance Testing Strategies',
              excerpt: 'Learn how to implement comprehensive performance testing to ensure your applications scale effectively.',
              image: '/images/performance-testing.jpg',
              date: '2024-01-05',
              readTime: '6 min read',
              link: '/blog/performance-testing-strategies',
              order: 3
            }
          ]
        },
        order: 3
      }
    ];

    // Insert default sections
    await HomeContent.insertMany(defaultSections);
    console.log('Home content initialized successfully');
    
  } catch (error) {
    console.error('Error initializing home content:', error);
  } finally {
    mongoose.connection.close();
  }
};

initializeHomeContent();
