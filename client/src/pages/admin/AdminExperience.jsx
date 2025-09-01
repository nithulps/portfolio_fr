import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Calendar, MapPin, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import axios from 'axios'

const AdminExperience = () => {
  const [experiences, setExperiences] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingExperience, setEditingExperience] = useState(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm()
  const watchCurrent = watch('current', false)

  useEffect(() => {
    fetchExperiences()
  }, [])

  const fetchExperiences = async () => {
    try {
      const response = await axios.get('/api/experience')
      setExperiences(response.data)
    } catch (error) {
      console.error('Error fetching experiences:', error)
      toast.error('Failed to fetch experiences')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data) => {
    try {
      const experienceData = {
        ...data,
        technologies: data.technologies ? data.technologies.split(',').map(tech => tech.trim()) : [],
        achievements: data.achievements ? data.achievements.split('\n').filter(achievement => achievement.trim()) : []
      }

      if (editingExperience) {
        await axios.put(`/api/experience/${editingExperience._id}`, experienceData)
        toast.success('Experience updated successfully!')
      } else {
        await axios.post('/api/experience', experienceData)
        toast.success('Experience created successfully!')
      }

      setShowModal(false)
      setEditingExperience(null)
      reset()
      fetchExperiences()
    } catch (error) {
      console.error('Error saving experience:', error)
      toast.error('Failed to save experience')
    }
  }

  const handleEdit = (experience) => {
    setEditingExperience(experience)
    setValue('company', experience.company)
    setValue('position', experience.position)
    setValue('description', experience.description)
    setValue('startDate', new Date(experience.startDate).toISOString().split('T')[0])
    setValue('endDate', experience.endDate ? new Date(experience.endDate).toISOString().split('T')[0] : '')
    setValue('current', experience.current)
    setValue('location', experience.location || '')
    setValue('companyUrl', experience.companyUrl || '')
    setValue('technologies', experience.technologies ? experience.technologies.join(', ') : '')
    setValue('achievements', experience.achievements ? experience.achievements.join('\n') : '')
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      try {
        await axios.delete(`/api/experience/${id}`)
        toast.success('Experience deleted successfully!')
        fetchExperiences()
      } catch (error) {
        console.error('Error deleting experience:', error)
        toast.error('Failed to delete experience')
      }
    }
  }

  const openModal = () => {
    setEditingExperience(null)
    reset()
    setShowModal(true)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    })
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Experience</h1>
            <p className="text-gray-600 mt-2">Manage your work experience and career history</p>
          </div>
          <button
            onClick={openModal}
            className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Experience</span>
          </button>
        </div>

        {/* Experience List */}
        {experiences.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No experience added yet</h3>
            <p className="text-gray-500 mb-6">Get started by adding your work experience</p>
            <button onClick={openModal} className="btn-primary">
              Add Experience
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <div
                key={experience._id}
                className="card p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {experience.position}
                      </h3>
                      {experience.current && (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold text-primary-600">
                          {experience.company}
                        </span>
                        {experience.companyUrl && (
                          <a
                            href={experience.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700"
                          >
                            ↗
                          </a>
                        )}
                      </div>
                      
                      {experience.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{experience.location}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {formatDate(experience.startDate)} - {' '}
                          {experience.current ? 'Present' : formatDate(experience.endDate)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4 md:mt-0">
                    <button
                      onClick={() => handleEdit(experience)}
                      className="text-primary-600 hover:text-primary-700 p-2"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(experience._id)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {experience.description}
                </p>

                {experience.achievements && experience.achievements.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {experience.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {experience.technologies && experience.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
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
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-10 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {editingExperience ? 'Edit Experience' : 'Add New Experience'}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false)
                    setEditingExperience(null)
                    reset()
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company *
                    </label>
                    <input
                      type="text"
                      {...register('company', { required: 'Company is required' })}
                      className="input-field"
                      placeholder="Company name"
                    />
                    {errors.company && (
                      <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Position *
                    </label>
                    <input
                      type="text"
                      {...register('position', { required: 'Position is required' })}
                      className="input-field"
                      placeholder="Job title"
                    />
                    {errors.position && (
                      <p className="mt-1 text-sm text-red-600">{errors.position.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={4}
                    {...register('description', { required: 'Description is required' })}
                    className="input-field resize-none"
                    placeholder="Describe your role and responsibilities"
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      {...register('startDate', { required: 'Start date is required' })}
                      className="input-field"
                    />
                    {errors.startDate && (
                      <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      {...register('endDate')}
                      className="input-field"
                      disabled={watchCurrent}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="current"
                    {...register('current')}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <label htmlFor="current" className="text-sm font-medium text-gray-700">
                    I currently work here
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      {...register('location')}
                      className="input-field"
                      placeholder="City, Country"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company URL
                    </label>
                    <input
                      type="url"
                      {...register('companyUrl')}
                      className="input-field"
                      placeholder="https://company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Technologies
                  </label>
                  <input
                    type="text"
                    {...register('technologies')}
                    className="input-field"
                    placeholder="React, Node.js, MongoDB (comma separated)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Key Achievements
                  </label>
                  <textarea
                    rows={4}
                    {...register('achievements')}
                    className="input-field resize-none"
                    placeholder="One achievement per line"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingExperience ? 'Update' : 'Create'} Experience
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminExperience
