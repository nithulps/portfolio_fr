# Portfolio Website Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation Steps

### 1. Install Root Dependencies
```bash
cd C:\Users\nithu\CascadeProjects\windsurf-project
npm install
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

# Server dependencies
cd server
npm install

# Client dependencies  
cd ../client
npm install
cd ..
```

### 2. Environment Setup
The `.env` file is already created in the `server` directory with default values:
```
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-super-secret-jwt-key-here
PORT=5000
```

### 3. Seed the Database
```bash
cd server
npm run seed
```

### 4. Start the Application

#### Option 1: Run Both Server and Client (Recommended)
From the root directory:
```bash
npm run dev
```

#### Option 2: Run Separately
Terminal 1 (Server):
```bash
cd server
npm run dev
```

Terminal 2 (Client):
```bash
cd client
npm run dev
```

## Access Points

- **Portfolio Website**: http://localhost:5173
- **Admin Portal**: http://localhost:5173/admin/login
- **API Server**: http://localhost:5000

## Default Admin Credentials

- **Email**: admin@portfolio.com
- **Password**: admin123

## Recent Updates

✅ **Fixed framer-motion import issues** - Removed framer-motion dependency to resolve import errors
✅ **Simplified animations** - Using CSS transitions instead of framer-motion
✅ **Updated dependencies** - All packages are now compatible

## Project Structure

```
windsurf-project/
├── client/          # React frontend (Vite + Tailwind)
├── server/          # Express backend + MongoDB
├── package.json     # Root package file
├── start.bat        # Windows setup script
└── README.md        # Project documentation
```

## Troubleshooting

1. **MongoDB Connection Issues**: 
   - Ensure MongoDB is running locally: `mongod`
   - Or update MONGODB_URI in server/.env for MongoDB Atlas

2. **Port Conflicts**: 
   - Change PORT in server/.env if 5000 is occupied
   - Frontend runs on port 5173 by default

3. **Dependencies Issues**: 
   - Delete node_modules folders and reinstall
   - Run `npm install` in root, server, and client directories

4. **Import Errors**:
   - All framer-motion imports have been removed
   - Using standard CSS animations and transitions

## Features

- ✅ Dynamic portfolio content management
- ✅ JWT-based admin authentication
- ✅ Project showcase with image uploads
- ✅ Skills management with proficiency levels
- ✅ Experience timeline
- ✅ Contact form with validation
- ✅ Fully responsive design
- ✅ File upload functionality
- ✅ Search and filtering
- ✅ Modern UI with Tailwind CSS

## Next Steps

1. Customize the portfolio content through the admin portal
2. Upload your own images and projects
3. Update personal information and social links
4. Deploy to your preferred hosting platform

If npm install fails, you can install dependencies manually:

### Root Dependencies:
```bash
npm install concurrently@^8.2.2
```

### Server Dependencies:
```bash
npm install express@^4.18.2 mongoose@^7.5.0 cors@^2.8.5 dotenv@^16.3.1 bcryptjs@^2.4.3 jsonwebtoken@^9.0.2 multer@^1.4.5-lts.1 express-validator@^7.0.1 nodemon@^3.0.1
```

### Client Dependencies:
```bash
npm install react@^18.2.0 react-dom@^18.2.0 react-router-dom@^6.15.0 axios@^1.5.0 react-hook-form@^7.45.4 react-hot-toast@^2.4.1 lucide-react@^0.279.0 framer-motion@^10.16.4 react-query@^3.39.3 @vitejs/plugin-react@^4.0.3 vite@^4.4.5 autoprefixer@^10.4.15 postcss@^8.4.29 tailwindcss@^3.3.3
```
