import { useState, useEffect } from 'react'
import { 
  FolderOpen, 
  Code, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Eye,
  Plus,
  Edit
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import ProfileImage from '../../components/ProfileImage'
import axios from 'axios'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    experience: 0,
    views: 0
  })
  const [recentProjects, setRecentProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [projectsRes, skillsRes, experienceRes] = await Promise.all([
        axios.get('/api/projects'),
        axios.get('/api/skills'),
        axios.get('/api/experience')
      ])

      setStats({
        projects: projectsRes.data.length,
        skills: skillsRes.data.length,
        experience: experienceRes.data.length,
        views: Math.floor(Math.random() * 1000) + 500 // Mock data
      })

      setRecentProjects(projectsRes.data.slice(0, 5))
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.projects,
      icon: FolderOpen,
      color: 'bg-blue-500',
      link: '/admin/projects'
    },
    {
      title: 'Skills',
      value: stats.skills,
      icon: Code,
      color: 'bg-green-500',
      link: '/admin/skills'
    },
    {
      title: 'Experience',
      value: stats.experience,
      icon: Briefcase,
      color: 'bg-purple-500',
      link: '/admin/experience'
    },
    {
      title: 'Portfolio Views',
      value: stats.views,
      icon: Eye,
      color: 'bg-orange-500',
      link: '/'
    }
  ]

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            <ProfileImage size="xl" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">Welcome back! Here's an overview of your portfolio.</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.title}
                className="card p-6 hover:shadow-lg transition-shadow"
              >
                <Link to={stat.link} className="block">
                  <div className="card p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-lg ${stat.color}`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Projects */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Projects</h2>
              <Link
                to="/admin/projects"
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                View All
              </Link>
            </div>

            {recentProjects.length === 0 ? (
              <div className="text-center py-8">
                <FolderOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No projects yet</p>
                <Link
                  to="/admin/projects"
                  className="btn-primary mt-4 inline-flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project._id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                    {project.images && project.images[0] ? (
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <FolderOpen className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {project.title}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      project.status === 'completed' 
                        ? 'bg-green-100 text-green-800'
                        : project.status === 'in-progress'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            
            <div className="space-y-4">
              <Link
                to="/admin/projects"
                className="flex items-center space-x-3 p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
              >
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Plus className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Add New Project</p>
                  <p className="text-sm text-gray-600">Showcase your latest work</p>
                </div>
              </Link>

              <Link
                to="/admin/skills"
                className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Manage Skills</p>
                  <p className="text-sm text-gray-600">Update your technical skills</p>
                </div>
              </Link>

              <Link
                to="/admin/experience"
                className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Add Experience</p>
                  <p className="text-sm text-gray-600">Update your work history</p>
                </div>
              </Link>

              <Link
                to="/admin/profile"
                className="flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
              >
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Edit className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Edit Profile</p>
                  <p className="text-sm text-gray-600">Update personal information</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Portfolio Preview */}
        <div className="card p-6 bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Portfolio Preview</h2>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex items-center space-x-2"
            >
              <Eye className="w-4 h-4" />
              <span>View Live Site</span>
            </a>
          </div>
          <p className="text-gray-600">
            Your portfolio is live and ready to showcase your work to potential clients and employers.
            Make sure to keep your content updated regularly.
          </p>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminDashboard
