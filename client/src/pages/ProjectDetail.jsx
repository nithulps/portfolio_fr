import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react'
import axios from 'axios'

const ProjectDetail = () => {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProject()
  }, [id])

  const fetchProject = async () => {
    try {
      const response = await axios.get(`/api/projects/${id}`)
      setProject(response.data)
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <Link to="/projects" className="btn-primary">
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="section-padding bg-white pb-0">
        <div className="container-max">
          <div>
            <Link
              to="/projects"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  {project.title}
                </h1>
                <p className="text-xl text-gray-600 mb-6">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-4 mb-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline flex items-center space-x-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Code</span>
                    </a>
                  )}<div className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium ${project.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : project.status === 'in-progress'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                  <div className={`w-2 h-2 rounded-full mr-2 ${project.status === 'completed'
                      ? 'bg-green-500'
                      : project.status === 'in-progress'
                        ? 'bg-yellow-500'
                        : 'bg-gray-500'
                    }`}></div>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </div>
                  
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Timeline
                    </h3>
                    <p className="text-gray-600">
                      {project.startDate && new Date(project.startDate).toLocaleDateString()} - {' '}
                      {project.endDate ? new Date(project.endDate).toLocaleDateString() : 'Present'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Tag className="w-4 h-4 mr-2" />
                      Category
                    </h3>
                    <p className="text-gray-600 capitalize">{project.category}</p>
                  </div>
                </div>
              </div>

              {project.images && project.images[0] && (
                <div className="order-first relative overflow-hidden w-full h-62 sm:h-60 md:h-58 lg:order-last">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full object-contain transition-transform hover:scale-105 rounded-lg shadow-lg"
                  />
                </div>

              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">About This Project</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Additional Images */}
              {project.images && project.images.length > 1 && (
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Project Gallery</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.images.slice(1).map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${project.title} ${index + 2}`}
                        className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-8">
              {/* Technologies */}
              <div className="card p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
