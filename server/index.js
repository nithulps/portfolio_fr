const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

// Routes
const portfolioRoutes = require('./routes/portfolio')
const experienceRoutes = require('./routes/experience')
const skillsRoutes = require('./routes/skills')
const projectRoutes = require('./routes/projects')
const authRoutes = require('./routes/auth')
const uploadRoutes = require('./routes/upload')
const homeContentRoutes = require('./routes/homeContent')
const blogRoutes = require('./routes/blog')
const profileRoutes = require('./routes/profile')

app.use('/api/portfolio', portfolioRoutes)
app.use('/api/experience', experienceRoutes)
app.use('/api/skills', skillsRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/home-content', homeContentRoutes)
app.use('/api/blog', blogRoutes)
app.use('/api/profile', profileRoutes)

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running successfully!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
