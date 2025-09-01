import { useState, useEffect } from 'react'
import { Download, Mail, MapPin, Calendar } from 'lucide-react'
import axios from 'axios'

const About = () => {
  const [portfolio, setPortfolio] = useState(null)
  const [experience, setExperience] = useState([])
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [portfolioRes, experienceRes, skillsRes] = await Promise.all([
        axios.get('/api/portfolio'),
        axios.get('/api/experience'),
        axios.get('/api/skills')
      ])
      
      setPortfolio(portfolioRes.data)
      setExperience(experienceRes.data)
      setSkills(skillsRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {})

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
                About Me
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                {portfolio?.about?.description || 'Passionate developer with a love for creating innovative solutions and beautiful user experiences.'}
              </p>
              
              <div className="space-y-3">
                {portfolio?.personalInfo?.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-600">{portfolio.personalInfo.email}</span>
                  </div>
                )}
                {portfolio?.personalInfo?.location && (
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-600">{portfolio.personalInfo.location}</span>
                  </div>
                )}
              </div>

              {portfolio?.personalInfo?.resume && (
                <a
                  href={portfolio.personalInfo.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              )}
            </div>

            <div className="flex justify-center">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center">
                {portfolio?.personalInfo?.profileImage ? (
                  <img
                    src={portfolio.personalInfo.profileImage}
                    alt={portfolio.personalInfo.name}
                    className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-2xl object-contain"
                  />
                ) : (
                  <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 bg-white rounded-2xl flex items-center justify-center">
                    <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary-600">
                      {portfolio?.personalInfo?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {portfolio?.about && (
        <section className="section-padding bg-primary-600">
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">
                  {portfolio.about.yearsOfExperience}+
                </div>
                <div className="text-primary-100">Years of Experience</div>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">
                  {portfolio.about.projectsCompleted}+
                </div>
                <div className="text-primary-100">Projects Completed</div>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">
                  {portfolio.about.clientsSatisfied}+
                </div>
                <div className="text-primary-100">Happy Clients</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experience.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Work Experience
              </h2>
              <p className="text-lg text-gray-600">
                My professional journey and key achievements
              </p>
            </div>

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div
                  key={exp._id}
                  className="card p-8 relative"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {exp.position}
                      </h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-primary-600 font-semibold">
                          {exp.company}
                        </span>
                        {exp.location && (
                          <>
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-600">{exp.location}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(exp.startDate).toLocaleDateString('en-US', { 
                          month: 'short', 
                          year: 'numeric' 
                        })} - {' '}
                        {exp.current 
                          ? 'Present' 
                          : new Date(exp.endDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              year: 'numeric' 
                            })
                        }
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-600">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {Object.keys(groupedSkills).length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Skills & Expertise
              </h2>
              <p className="text-lg text-gray-600">
                Technologies and tools I work with
              </p>
            </div>

            <div className="space-y-12">
              {Object.entries(groupedSkills).map(([category, categorySkills], index) => (
                <div
                  key={category}
                  className="card p-8"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-6 capitalize">
                    {category} Skills
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categorySkills.map((skill) => (
                      <div key={skill._id} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-900">
                            {skill.name}
                          </span>
                          <span className="text-sm text-gray-600">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${skill.proficiency}%`, backgroundColor: skill.color || '#3b82f6' }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default About
