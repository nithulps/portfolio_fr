import { Routes, Route } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { ProfileProvider } from './context/ProfileContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProjects from './pages/admin/AdminProjects'
import AdminSkills from './pages/admin/AdminSkills'
import AdminExperience from './pages/admin/AdminExperience'
import AdminProfile from './pages/admin/AdminProfile'
import AdminHomeContent from './pages/admin/AdminHomeContent'
import AdminBlogPosts from './pages/admin/AdminBlogPosts'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { user } = useAuth()

  return (
    <ProfileProvider>
      <div className="min-h-screen bg-gray-50">
        <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        } />
        <Route path="/projects" element={
          <>
            <Navbar />
            <Projects />
            <Footer />
          </>
        } />
        <Route path="/projects/:id" element={
          <>
            <Navbar />
            <ProjectDetail />
            <Footer />
          </>
        } />
        <Route path="/about" element={
          <>
            <Navbar />
            <About />
            <Footer />
          </>
        } />
        <Route path="/contact" element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        } />
        <Route path="/blog" element={
          <>
            <Navbar />
            <Blog />
            <Footer />
          </>
        } />
        <Route path="/blog/:slug" element={
          <>
            <Navbar />
            <BlogPost />
            <Footer />
          </>
        } />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/projects" element={
          <ProtectedRoute>
            <AdminProjects />
          </ProtectedRoute>
        } />
        <Route path="/admin/experience" element={
          <ProtectedRoute>
            <AdminExperience />
          </ProtectedRoute>
        } />
        <Route path="/admin/profile" element={
          <ProtectedRoute>
            <AdminProfile />
          </ProtectedRoute>
        } />
        <Route path="/admin/skills" element={
          <ProtectedRoute>
            <AdminSkills />
          </ProtectedRoute>
        } />
        <Route path="/admin/home-content" element={
          <ProtectedRoute>
            <AdminHomeContent />
          </ProtectedRoute>
        } />
        <Route path="/admin/blog-posts" element={
          <ProtectedRoute>
            <AdminBlogPosts />
          </ProtectedRoute>
        } />
        </Routes>
      </div>
    </ProfileProvider>
  )
}

export default App
