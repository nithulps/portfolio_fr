import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import axios from 'axios'

const Home = () => {
  const [portfolio, setPortfolio] = useState(null)
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [portfolioRes, projectsRes, skillsRes] = await Promise.all([
        axios.get('/api/portfolio'),
        axios.get('/api/projects'),
        axios.get('/api/skills')
      ])
      
      setPortfolio(portfolioRes.data)
      setProjects(projectsRes.data.slice(0, 3))
      setSkills(skillsRes.data.slice(0, 8))
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900">
                Hi, I'm{' '}
                <span className="text-primary-600">{portfolio.personalInfo.name}</span>
              </h1>
              <h2 className="text-xl lg:text-2xl text-gray-600 font-medium">
                {portfolio.personalInfo.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {portfolio.personalInfo.bio}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/projects"
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={portfolio.personalInfo.resume || '#'}
                  className="btn-outline flex items-center justify-center space-x-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              </div>

              <div className="flex space-x-4">
                {portfolio.personalInfo.socialLinks?.github && (
                  <a
                    href={portfolio.personalInfo.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {portfolio.personalInfo.socialLinks?.linkedin && (
                  <a
                    href={portfolio.personalInfo.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                <a
                  href={`mailto:${portfolio.personalInfo.email}`}
                  className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                {portfolio.personalInfo.profileImage ? (
                  <img
                    src={portfolio.personalInfo.profileImage}
                    alt={portfolio.personalInfo.name}
                    className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full object-contain"
                  />
                ) : (
                  <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 bg-white rounded-full flex items-center justify-center">
                    <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary-600">
                      {portfolio.personalInfo.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {portfolio.about && (
        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {portfolio.about.yearsOfExperience}+
                </div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {portfolio.about.projectsCompleted}+
                </div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {portfolio.about.clientsSatisfied}+
                </div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Featured Projects
              </h2>
              <p className="text-lg text-gray-600">
                Some of my recent work that I'm proud of
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project._id}
                  className="card p-6 hover:shadow-lg transition-shadow"
                >
                  {project.images && project.images[0] && (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-32 sm:h-40 md:h-48 object-contain rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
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
                        className="flex items-center space-x-1 text-gray-600 hover:text-gray-700"
                      >
                        <Github className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/projects" className="btn-primary">
                View All Projects
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {skills.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Skills & Technologies
              </h2>
              <p className="text-lg text-gray-600">
                Technologies I work with
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {skills.map((skill) => (
                <div
                  key={skill._id}
                  className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="text-3xl mb-3">{skill.icon || '🔧'}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{skill.name}</h3>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.proficiency}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 mt-1 block">
                    {skill.proficiency}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-max text-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Have a project in mind? Let's discuss how we can bring it to life.
            </p>
            <Link
              to="/contact"
              className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
