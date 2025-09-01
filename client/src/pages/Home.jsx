import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Download, Linkedin, Github, Twitter, Mail, ExternalLink, FileText, Award, BookOpen, Lightbulb } from 'lucide-react'
import axios from 'axios'

const Home = () => {
  const [portfolio, setPortfolio] = useState(null)
  const [homeContent, setHomeContent] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [portfolioRes, homeContentRes] = await Promise.all([
        axios.get('/api/portfolio'),
        axios.get('/api/home-content')
      ])

      setPortfolio(portfolioRes.data)

      // Organize home content by section
      const contentBySections = {}
      homeContentRes.data.forEach(section => {
        contentBySections[section.section] = section.content
      })

      // Debug log to check what data we're getting
      console.log('Home content data:', contentBySections)
      console.log('Hero content:', contentBySections.hero)

      setHomeContent(contentBySections)

    } catch (error) {
      console.error('Error fetching data:', error)
      // Fallback to default content if API fails
      setHomeContent({
        hero: {
          heroTitle: 'QA Engineer & Software Tester',
          heroSubtitle: 'Hi, I\'m Jithin Paul, a QA Engineer',
          heroDescription: 'passionate about ensuring software quality.',
          cvUrl: '',
          linkedinUrl: '',
          githubUrl: '',
          twitterUrl: '',
          email: '',
          showCvButton: false,
          showLinkedin: false,
          showGithub: false,
          showTwitter: false,
          showEmail: false,
          backgroundType: 'color',
          backgroundColor: '#10b981',
          backgroundImage: '',
          backgroundVideo: ''
        },
        knowledge_hub: {
          title: 'Knowledge Hub',
          knowledgeHubCards: [
            {
              title: 'Knowledge Hub',
              description: 'Explore a curated collection of QA resources.',
              icon: 'QA',
              color: 'bg-green-500',
              link: '/knowledge',
              order: 1
            },
            {
              title: 'Projects',
              description: 'Discover my featured projects and contributions.',
              icon: 'FileText',
              color: 'bg-teal-600',
              link: '/projects',
              order: 2
            },
            {
              title: 'Collections',
              description: 'Browse categorized collections of my work.',
              icon: 'BookOpen',
              color: 'bg-gray-300',
              link: '/collections',
              order: 3
            },
            {
              title: 'Achievements',
              description: 'View my professional achievements and certifications.',
              icon: 'Award',
              color: 'bg-gray-700',
              link: '/achievements',
              order: 4
            },
            {
              title: 'Blogs',
              description: 'Read my latest insights and tutorials on QA.',
              icon: 'Lightbulb',
              color: 'bg-yellow-600',
              link: '/blog',
              order: 5
            }
          ]
        },
        blog_insights: {
          title: 'Blog & Insights',
          blogPosts: [
            {
              title: 'Mastering Test Automation with Selenium',
              description: 'A comprehensive guide to automating web application testing using Selenium.',
              category: 'Automation',
              image: '/api/placeholder/400/200',
              link: '/blog/selenium-automation',
              featured: true,
              order: 1
            },
            {
              title: 'Effective Bug Reporting: Best Practices',
              description: 'Learn how to write clear and concise bug reports that lead to faster resolutions.',
              category: 'Quality Assurance',
              image: '/api/placeholder/400/200',
              link: '/blog/bug-reporting',
              featured: true,
              order: 2
            }
          ]
        }
      })
    } finally {
      setLoading(false)
    }
  }

  const getIconComponent = (iconName) => {
    const icons = {
      FileText,
      Award,
      BookOpen,
      Lightbulb
    }
    return icons[iconName] || FileText
  }

  if (loading || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const heroContent = homeContent.hero || {}
  const knowledgeHubContent = homeContent.knowledge_hub || {}
  const blogInsightsContent = homeContent.blog_insights || {}

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section
        className="text-white py-16 relative overflow-hidden"
        style={{
          backgroundColor: heroContent.backgroundType === 'color' ? heroContent.backgroundColor || '#10b981' : 'transparent',
          backgroundImage: heroContent.backgroundType === 'image' && heroContent.backgroundImage ? `url(${heroContent.backgroundImage})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Background Video */}
        {heroContent.backgroundType === 'video' && heroContent.backgroundVideo && (
          <video
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={heroContent.backgroundVideo} type="video/mp4" />
          </video>
        )}

        {/* Overlay for better text readability */}
        {(heroContent.backgroundType === 'image' || heroContent.backgroundType === 'video') && (
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        )}

        <div className="container-max relative z-10">
          <div className="text-center">
            <h1 className="text-2xl font-semibold mb-2">
              {heroContent.heroTitle || 'QA Engineer & Software Tester'}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-max py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column - Avatar */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="bg-gradient-to-b from-orange-400 to-orange-500 
                w-96 h-auto md:h-56 
                rounded-lg text-center overflow-hidden
                transform transition-all duration-500 hover:scale-105 hover:shadow-xl
                animate-fade-in-up">

              {portfolio.personalInfo?.profileImage ? (
                <img
                  src={portfolio.personalInfo.profileImage}
                  alt={portfolio.personalInfo.name}
                  className="w-full  object-contain rounded-lg"
                />
              ) : (
                <div className="w-full h-full bg-orange-100 flex items-center justify-center">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600">
                    {portfolio.personalInfo?.name?.charAt(0) || "J"}
                  </span>
                </div>
              )}
            </div>


          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2">
            <div className="mb-8 animate-fade-in-right">
              <h1 className="text-4xl font-bold text-gray-900 mb-4 animate-slide-in-down">
                {heroContent.heroSubtitle || `Hi, I'm ${portfolio.personalInfo?.name || 'Jithin Paul'}, a QA Engineer`}
              </h1>
              <p className="text-xl text-gray-700 mb-6 text-justify animate-fade-in delay-300">
                {heroContent.heroDescription || 'passionate about ensuring software quality and delivering exceptional user experiences through comprehensive testing strategies.'}
              </p>

              <div className="flex flex-wrap gap-4 animate-fade-in-up delay-500">
                {/* Debug info */}
                {console.log('Rendering buttons with heroContent:', heroContent)}

                {/* CV Download Button */}
                {Boolean(heroContent.showCvButton) && (
                  <a
                    href={heroContent.cvUrl || '#'}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 hover:shadow-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CV</span>
                  </a>
                )}

                {/* Social Media Links */}
                {heroContent.showLinkedin && (
                  <a
                    href={heroContent.linkedinUrl || 'https://linkedin.com'}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 hover:shadow-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}

                {Boolean(heroContent.showGithub) && (
                  <a
                    href={heroContent.githubUrl || 'https://github.com'}
                    className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 hover:shadow-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {Boolean(heroContent.showTwitter) && (
                  <a
                    href={heroContent.twitterUrl || 'https://twitter.com'}
                    className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 hover:shadow-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="w-4 h-4" />
                    <span>Twitter</span>
                  </a>
                )}

                {Boolean(heroContent.showEmail) && (
                  <a
                    href={`mailto:${heroContent.email || 'contact@example.com'}`}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 hover:shadow-lg"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Knowledge Hub Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            {knowledgeHubContent.title || 'Knowledge Hub'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {(knowledgeHubContent.knowledgeHubCards || [])
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((card, index) => {
                const IconComponent = getIconComponent(card.icon)
                return (
                  <Link
                    key={index}
                    to={card.link || '#'}
                    className="rounded-lg p-6 text-white text-center hover:opacity-90 transition-opacity relative overflow-hidden"
                    style={{
                      backgroundColor: card.backgroundType === 'color' ? card.backgroundColor || '#6b7280' : 'transparent',
                      backgroundImage: card.backgroundType === 'image' && card.backgroundImage ? `url(${card.backgroundImage})` : 'none',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat'
                    }}
                  >
                    {/* Background Video */}
                    {card.backgroundType === 'video' && card.backgroundVideo && (
                      <video
                        autoPlay
                        muted
                        loop
                        className="absolute inset-0 w-full h-full object-cover"
                      >
                        <source src={card.backgroundVideo} type="video/mp4" />
                      </video>
                    )}

                    {/* Overlay for better text readability */}
                    {(card.backgroundType === 'image' || card.backgroundType === 'video') && (
                      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                    )}

                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                        {card.icon === 'QA' ? (
                          <span className="text-2xl font-bold text-gray-700">QA</span>
                        ) : (
                          <IconComponent className="w-8 h-8 text-gray-700" />
                        )}
                      </div>
                      <h3 className="font-bold mb-2">{card.title}</h3>
                      <p className="text-sm opacity-90">{card.description}</p>
                    </div>
                  </Link>
                )
              })}
          </div>
        </section>

        {/* Blog & Insights Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            {blogInsightsContent.title || 'Blog & Insights'}
          </h2>

          <div className="space-y-8">
            {(blogInsightsContent.blogPosts || [])
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((blog, index) => (
                <div key={blog.id || index} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                    <span className="text-sm text-blue-600 font-medium">Recent Post</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{blog.title}</h3>
                    <p className="text-gray-600 mb-4">{blog.description}</p>
                    <Link
                      to={blog.link || '#'}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Read More
                    </Link>
                  </div>
                  <div className={index % 2 === 0 ? 'order-2' : 'order-1'}>
                    <div
                      className="relative rounded-lg h-48 flex items-center justify-center text-white font-bold text-lg overflow-hidden"
                      style={{
                        backgroundColor: blog.backgroundType === 'color' ? blog.backgroundColor :
                          (index % 2 === 0 ? '#0d9488' : '#f97316')
                      }}
                    >
                      {/* Background Media */}
                      {blog.backgroundType === 'image' && blog.backgroundImage && (
                        <>
                          <img
                            src={blog.backgroundImage}
                            alt=""
                            className="absolute inset-0 w-full object-contain"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                        </>
                      )}

                      {blog.backgroundType === 'video' && blog.backgroundVideo && (
                        <>
                          <video
                            src={blog.backgroundVideo}
                            autoPlay
                            muted
                            loop
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                        </>
                      )}

                      {/* Content */}
                      <div className="relative text-center z-10">
                        <div className="text-4xl mb-2">
                          {index % 2 === 0 ? '🔧' : '🐛'}
                        </div>
                        <div className="text-sm uppercase tracking-wider">
                          {blog.category}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </div>

    </div>
  )
}

export default Home
