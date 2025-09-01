import { useState, useEffect } from 'react'
import { Save, Upload, User, Mail, Phone, MapPin, Globe, Github, Linkedin, Twitter } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import CloudinaryUpload from '../../components/CloudinaryUpload'
import axios from 'axios'

const AdminProfile = () => {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('personal')
  const [profileImageUrl, setProfileImageUrl] = useState('')

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    fetchPortfolio()
  }, [])

  const fetchPortfolio = async () => {
    try {
      const response = await axios.get('/api/portfolio')
      setPortfolio(response.data)
      
      // Populate form with existing data
      if (response.data.personalInfo) {
        const info = response.data.personalInfo
        setValue('name', info.name || '')
        setValue('title', info.title || '')
        setValue('bio', info.bio || '')
        setValue('email', info.email || '')
        setValue('phone', info.phone || '')
        setValue('location', info.location || '')
        setValue('profileImage', info.profileImage || '')
        setProfileImageUrl(info.profileImage || '')
        setValue('resume', info.resume || '')
        setValue('website', info.socialLinks?.website || '')
        setValue('github', info.socialLinks?.github || '')
        setValue('linkedin', info.socialLinks?.linkedin || '')
        setValue('twitter', info.socialLinks?.twitter || '')
      }
      
      if (response.data.about) {
        const about = response.data.about
        setValue('description', about.description || '')
        setValue('yearsOfExperience', about.yearsOfExperience || 0)
        setValue('projectsCompleted', about.projectsCompleted || 0)
        setValue('clientsSatisfied', about.clientsSatisfied || 0)
      }
    } catch (error) {
      console.error('Error fetching portfolio:', error)
      toast.error('Failed to fetch portfolio data')
    } finally {
      setLoading(false)
    }
  }

  const handleProfileImageUpload = (result) => {
    setProfileImageUrl(result.url)
    setValue('profileImage', result.url)
    toast.success('Profile image uploaded successfully!')
  }

  const handleProfileImageError = (error) => {
    console.error('Profile image upload error:', error)
    toast.error('Failed to upload profile image')
  }

  const onSubmitPersonal = async (data) => {
    setSaving(true)
    try {
      const personalData = {
        name: data.name,
        title: data.title,
        bio: data.bio,
        email: data.email,
        phone: data.phone,
        location: data.location,
        profileImage: profileImageUrl || data.profileImage,
        resume: data.resume,
        socialLinks: {
          website: data.website,
          github: data.github,
          linkedin: data.linkedin,
          twitter: data.twitter
        }
      }

      await axios.put('/api/portfolio/personal', personalData)
      toast.success('Personal information updated successfully!')
      fetchPortfolio()
    } catch (error) {
      console.error('Error updating personal info:', error)
      toast.error('Failed to update personal information')
    } finally {
      setSaving(false)
    }
  }

  const onSubmitAbout = async (data) => {
    setSaving(true)
    try {
      const aboutData = {
        description: data.description,
        yearsOfExperience: parseInt(data.yearsOfExperience) || 0,
        projectsCompleted: parseInt(data.projectsCompleted) || 0,
        clientsSatisfied: parseInt(data.clientsSatisfied) || 0
      }

      await axios.put('/api/portfolio/about', aboutData)
      toast.success('About section updated successfully!')
      fetchPortfolio()
    } catch (error) {
      console.error('Error updating about section:', error)
      toast.error('Failed to update about section')
    } finally {
      setSaving(false)
    }
  }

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
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600 mt-2">Manage your personal information and portfolio details</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('personal')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'personal'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Personal Information
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'about'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              About Section
            </button>
          </nav>
        </div>

        {/* Personal Information Tab */}
        {activeTab === 'personal' && (
          <div className="card p-8">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmitPersonal)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="input-field"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Professional Title *
                  </label>
                  <input
                    type="text"
                    {...register('title', { required: 'Title is required' })}
                    className="input-field"
                    placeholder="e.g., Full Stack Developer"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio *
                </label>
                <textarea
                  rows={3}
                  {...register('bio', { required: 'Bio is required' })}
                  className="input-field resize-none"
                  placeholder="Brief description about yourself"
                />
                {errors.bio && (
                  <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Email *
                  </label>
                  <input
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="input-field"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="input-field"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Location
                </label>
                <input
                  type="text"
                  {...register('location')}
                  className="input-field"
                  placeholder="City, Country"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Image
                  </label>
                  <div className="space-y-4">
                    {profileImageUrl && (
                      <div className="flex items-center space-x-4">
                        <img
                          src={profileImageUrl}
                          alt="Profile preview"
                          className="w-16 h-16 rounded-full object-contain border-2 border-gray-200"
                        />
                        <div className="text-sm text-gray-600">
                          Current profile image
                        </div>
                      </div>
                    )}
                    <CloudinaryUpload
                      type="image"
                      onUploadSuccess={handleProfileImageUpload}
                      onUploadError={handleProfileImageError}
                      buttonText="Upload Profile Image"
                      accept="image/*"
                      maxSize={5 * 1024 * 1024} // 5MB
                      showPreview={false}
                      currentUrl={profileImageUrl}
                    />
                    <input
                      type="hidden"
                      {...register('profileImage')}
                      value={profileImageUrl}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Resume URL
                  </label>
                  <input
                    type="url"
                    {...register('resume')}
                    className="input-field"
                    placeholder="https://example.com/resume.pdf"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Globe className="w-4 h-4 inline mr-1" />
                      Website
                    </label>
                    <input
                      type="url"
                      {...register('website')}
                      className="input-field"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Github className="w-4 h-4 inline mr-1" />
                      GitHub
                    </label>
                    <input
                      type="url"
                      {...register('github')}
                      className="input-field"
                      placeholder="https://github.com/username"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Linkedin className="w-4 h-4 inline mr-1" />
                      LinkedIn
                    </label>
                    <input
                      type="url"
                      {...register('linkedin')}
                      className="input-field"
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Twitter className="w-4 h-4 inline mr-1" />
                      Twitter
                    </label>
                    <input
                      type="url"
                      {...register('twitter')}
                      className="input-field"
                      placeholder="https://twitter.com/username"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* About Section Tab */}
        {activeTab === 'about' && (
          <div className="card p-8">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">About Section</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmitAbout)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detailed Description
                </label>
                <textarea
                  rows={6}
                  {...register('description')}
                  className="input-field resize-none"
                  placeholder="Write a detailed description about yourself, your background, and what you do..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min="0"
                    {...register('yearsOfExperience')}
                    className="input-field"
                    placeholder="5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Projects Completed
                  </label>
                  <input
                    type="number"
                    min="0"
                    {...register('projectsCompleted')}
                    className="input-field"
                    placeholder="50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Happy Clients
                  </label>
                  <input
                    type="number"
                    min="0"
                    {...register('clientsSatisfied')}
                    className="input-field"
                    placeholder="25"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminProfile
