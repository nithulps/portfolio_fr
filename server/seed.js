const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const User = require('./models/User');
const Portfolio = require('./models/Portfolio');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Experience = require('./models/Experience');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Portfolio.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Experience.deleteMany({});

    // Create admin user
    const adminUser = new User({
      email: 'admin@portfolio.com',
      password: 'admin123'
    });
    await adminUser.save();
    console.log('✅ Admin user created');

    // Create portfolio data
    const portfolio = new Portfolio({
      personalInfo: {
        name: 'John Doe',
        title: 'Full Stack Developer',
        bio: 'Passionate full-stack developer with expertise in modern web technologies. I love creating innovative solutions and beautiful user experiences.',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        socialLinks: {
          github: 'https://github.com/johndoe',
          linkedin: 'https://linkedin.com/in/johndoe',
          twitter: 'https://twitter.com/johndoe',
          website: 'https://johndoe.dev'
        }
      },
      about: {
        description: 'I am a passionate full-stack developer with over 5 years of experience in building scalable web applications. My expertise spans across modern JavaScript frameworks, cloud technologies, and database management. I enjoy solving complex problems and turning ideas into reality through clean, efficient code.',
        yearsOfExperience: 5,
        projectsCompleted: 50,
        clientsSatisfied: 25
      }
    });
    await portfolio.save();
    console.log('✅ Portfolio data created');

    // Create sample projects
    const projects = [
      {
        title: 'E-Commerce Platform',
        shortDescription: 'A modern e-commerce platform built with React and Node.js',
        description: 'A full-featured e-commerce platform with user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Built using React, Node.js, Express, and MongoDB.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'JWT'],
        category: 'web',
        status: 'completed',
        featured: true,
        liveUrl: 'https://ecommerce-demo.com',
        githubUrl: 'https://github.com/johndoe/ecommerce-platform'
      },
      {
        title: 'Task Management App',
        shortDescription: 'A collaborative task management application',
        description: 'A real-time collaborative task management application with drag-and-drop functionality, team collaboration features, and progress tracking. Built with React, Socket.io, and PostgreSQL.',
        technologies: ['React', 'Socket.io', 'Node.js', 'PostgreSQL', 'Material-UI'],
        category: 'web',
        status: 'completed',
        featured: true,
        liveUrl: 'https://taskmanager-demo.com',
        githubUrl: 'https://github.com/johndoe/task-manager'
      },
      {
        title: 'Weather Mobile App',
        shortDescription: 'Cross-platform weather application',
        description: 'A beautiful cross-platform mobile application that provides weather forecasts, location-based weather data, and interactive maps. Built with React Native and integrated with weather APIs.',
        technologies: ['React Native', 'Expo', 'Weather API', 'Maps'],
        category: 'mobile',
        status: 'completed',
        featured: false,
        githubUrl: 'https://github.com/johndoe/weather-app'
      }
    ];

    for (const projectData of projects) {
      const project = new Project(projectData);
      await project.save();
    }
    console.log('✅ Sample projects created');

    // Create sample skills
    const skills = [
      // Frontend
      { name: 'React', category: 'frontend', proficiency: 90, icon: '⚛️', color: '#61DAFB' },
      { name: 'Vue.js', category: 'frontend', proficiency: 85, icon: '💚', color: '#4FC08D' },
      { name: 'JavaScript', category: 'frontend', proficiency: 95, icon: '🟨', color: '#F7DF1E' },
      { name: 'TypeScript', category: 'frontend', proficiency: 80, icon: '🔷', color: '#3178C6' },
      { name: 'HTML/CSS', category: 'frontend', proficiency: 90, icon: '🎨', color: '#E34F26' },
      { name: 'Tailwind CSS', category: 'frontend', proficiency: 85, icon: '🎨', color: '#06B6D4' },

      // Backend
      { name: 'Node.js', category: 'backend', proficiency: 90, icon: '🟢', color: '#339933' },
      { name: 'Express.js', category: 'backend', proficiency: 85, icon: '🚀', color: '#000000' },
      { name: 'Python', category: 'backend', proficiency: 75, icon: '🐍', color: '#3776AB' },
      { name: 'Java', category: 'backend', proficiency: 70, icon: '☕', color: '#ED8B00' },

      // Database
      { name: 'MongoDB', category: 'database', proficiency: 85, icon: '🍃', color: '#47A248' },
      { name: 'PostgreSQL', category: 'database', proficiency: 80, icon: '🐘', color: '#336791' },
      { name: 'MySQL', category: 'database', proficiency: 75, icon: '🗄️', color: '#4479A1' },

      // Tools
      { name: 'Git', category: 'tools', proficiency: 90, icon: '📝', color: '#F05032' },
      { name: 'Docker', category: 'tools', proficiency: 75, icon: '🐳', color: '#2496ED' },
      { name: 'AWS', category: 'tools', proficiency: 70, icon: '☁️', color: '#FF9900' },
      { name: 'VS Code', category: 'tools', proficiency: 95, icon: '💻', color: '#007ACC' }
    ];

    for (const skillData of skills) {
      const skill = new Skill(skillData);
      await skill.save();
    }
    console.log('✅ Sample skills created');

    // Create sample experience
    const experiences = [
      {
        company: 'Tech Solutions Inc.',
        position: 'Senior Full Stack Developer',
        description: 'Led development of multiple web applications using React, Node.js, and cloud technologies. Mentored junior developers and collaborated with cross-functional teams to deliver high-quality software solutions.',
        startDate: new Date('2021-01-01'),
        current: true,
        location: 'San Francisco, CA',
        companyUrl: 'https://techsolutions.com',
        technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'TypeScript'],
        achievements: [
          'Increased application performance by 40% through optimization',
          'Led a team of 5 developers on a major product launch',
          'Implemented CI/CD pipeline reducing deployment time by 60%'
        ]
      },
      {
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        description: 'Developed and maintained web applications for a fast-growing startup. Worked closely with product managers and designers to implement new features and improve user experience.',
        startDate: new Date('2019-06-01'),
        endDate: new Date('2020-12-31'),
        current: false,
        location: 'Remote',
        companyUrl: 'https://startupxyz.com',
        technologies: ['Vue.js', 'Express.js', 'PostgreSQL', 'Docker'],
        achievements: [
          'Built the company\'s main product from scratch',
          'Reduced page load times by 50%',
          'Implemented real-time features using WebSocket'
        ]
      }
    ];

    for (const expData of experiences) {
      const experience = new Experience(expData);
      await experience.save();
    }
    console.log('✅ Sample experience created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Default Admin Credentials:');
    console.log('Email: admin@portfolio.com');
    console.log('Password: admin123');
    console.log('\n🌐 You can now start the application and login to the admin portal.');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedData();
