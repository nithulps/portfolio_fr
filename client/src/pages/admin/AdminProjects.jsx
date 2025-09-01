import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ExternalLink, Github, Search, Filter, X, Settings } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import CloudinaryUpload from '../../components/CloudinaryUpload'
import axios from 'axios'

const AdminProjects = () => {
  const [projects, setProjects] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [categories, setCategories] = useState(['web', 'mobile', 'desktop', 'other'])
  const [editingCategory, setEditingCategory] = useState(null)
  const [uploadedImages, setUploadedImages] = useState([])

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()
  const { register: registerCategory, handleSubmit: handleCategorySubmit, reset: resetCategory, setValue: setCategoryValue, formState: { errors: categoryErrors } } = useForm()
  const statuses = ['completed', 'in-progress', 'planned']

  useEffect(() => {
    fetchProjects()
  }, [])

  useEffect(() => {
    let filtered = projects

    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(project => project.category === filterCategory)
    }

    setFilteredProjects(filtered)
  }, [projects, searchTerm, filterCategory])

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/projects')
      setProjects(response.data)
      setFilteredProjects(response.data)
    } catch (error) {
      console.error('Error fetching projects:', error)
      toast.error('Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data) => {
    try {
      const projectData = {
        ...data,
        technologies: data.technologies.split(',').map(tech => tech.trim()),
        images: uploadedImages.length > 0 ? uploadedImages : (data.images ? data.images.split(',').map(img => img.trim()) : [])
      }

      if (editingProject) {
        await axios.put(`/api/projects/${editingProject._id}`, projectData)
        toast.success('Project updated successfully!')
      } else {
        await axios.post('/api/projects', projectData)
        toast.success('Project created successfully!')
      }

      setShowModal(false)
      setEditingProject(null)
      setUploadedImages([])
      reset()
      fetchProjects()
    } catch (error) {
      console.error('Error saving project:', error)
      toast.error('Failed to save project')
    }
  }

  const handleEdit = (project) => {
    setEditingProject(project)
    setValue('title', project.title)
    setValue('shortDescription', project.shortDescription)
    setValue('description', project.description)
    setValue('technologies', project.technologies.join(', '))
    setValue('images', project.images.join(', '))
    setValue('liveUrl', project.liveUrl || '')
    setValue('githubUrl', project.githubUrl || '')
    setValue('category', project.category)
    setValue('status', project.status)
    setValue('featured', project.featured)
    // Set uploaded images for editing
    setUploadedImages(project.images || [])
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await axios.delete(`/api/projects/${id}`)
        toast.success('Project deleted successfully!')
        fetchProjects()
      } catch (error) {
        console.error('Error deleting project:', error)
        toast.error('Failed to delete project')
      }
    }
  }

  const openModal = () => {
    setEditingProject(null)
    setUploadedImages([])
    reset()
    setShowModal(true)
  }

  const openCategoryModal = (category = null) => {
    setEditingCategory(category)
    if (category) {
      setCategoryValue('name', category)
    } else {
      resetCategory()
    }
    setShowCategoryModal(true)
  }

  const onCategorySubmit = async (data) => {
    try {
      if (editingCategory) {
        // Edit existing category
        const updatedCategories = categories.map(cat => 
          cat === editingCategory ? data.name : cat
        )
        setCategories(updatedCategories)
        toast.success('Category updated successfully!')
      } else {
        // Add new category
        if (categories.includes(data.name)) {
          toast.error('Category already exists!')
          return
        }
        setCategories([...categories, data.name])
        toast.success('Category added successfully!')
      }
      setShowCategoryModal(false)
      setEditingCategory(null)
      resetCategory()
    } catch (error) {
      console.error('Error managing category:', error)
      toast.error('Failed to manage category')
    }
  }

  const deleteCategory = (categoryToDelete) => {
    if (categories.length <= 1) {
      toast.error('Cannot delete the last category!')
      return
    }
    
    const hasProjectsInCategory = projects.some(project => project.category === categoryToDelete)
    if (hasProjectsInCategory) {
      toast.error('Cannot delete category that contains projects!')
      return
    }
    
    setCategories(categories.filter(cat => cat !== categoryToDelete))
    toast.success('Category deleted successfully!')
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
            <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-2">Manage your portfolio projects</p>
          </div>
          <button
            onClick={openModal}
            className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="input-field"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
            <button
              onClick={() => openCategoryModal()}
              className="btn-secondary flex items-center space-x-1 px-3"
              title="Manage Categories"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Categories</span>
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-500 mb-6">Get started by creating your first project</p>
            <button onClick={openModal} className="btn-primary">
              Add Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={project._id}
                className="card overflow-hidden hover:shadow-lg transition-shadow"
              >
                {project.images && project.images[0] && (
                  <div className="relative overflow-hidden w-full h-32 sm:h-40 md:h-48 ">
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full  object-contain"
                    />
                    {project.featured && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {project.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.status === 'completed' 
                        ? 'bg-green-100 text-green-700'
                        : project.status === 'in-progress'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {project.shortDescription}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-700"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(project)}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(project._id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {editingProject ? 'Edit Project' : 'Add New Project'}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false)
                    setEditingProject(null)
                    setUploadedImages([])
                    reset()
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title *
                    </label>
                    <input
                      type="text"
                      {...register('title', { required: 'Title is required' })}
                      className="input-field"
                      placeholder="Project title"
                    />
                    {errors.title && (
                      <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    <select
                      {...register('category', { required: 'Category is required' })}
                      className="input-field"
                    >
                      <option value="">Select category</option>
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Short Description *
                  </label>
                  <input
                    type="text"
                    {...register('shortDescription', { required: 'Short description is required' })}
                    className="input-field"
                    placeholder="Brief project description"
                  />
                  {errors.shortDescription && (
                    <p className="mt-1 text-sm text-red-600">{errors.shortDescription.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={4}
                    {...register('description', { required: 'Description is required' })}
                    className="input-field resize-none"
                    placeholder="Detailed project description"
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Technologies *
                  </label>
                  <input
                    type="text"
                    {...register('technologies', { required: 'Technologies are required' })}
                    className="input-field"
                    placeholder="React, Node.js, MongoDB (comma separated)"
                  />
                  {errors.technologies && (
                    <p className="mt-1 text-sm text-red-600">{errors.technologies.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Live URL
                    </label>
                    <input
                      type="url"
                      {...register('liveUrl')}
                      className="input-field"
                      placeholder="https://example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      {...register('githubUrl')}
                      className="input-field"
                      placeholder="https://github.com/username/repo"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Project Images
                  </label>
                  <CloudinaryUpload
                    onUploadSuccess={(result) => {
                      const newImages = [...uploadedImages, result.url]
                      setUploadedImages(newImages)
                      setValue('images', newImages.join(', '))
                      toast.success('Image uploaded successfully!')
                    }}
                    onUploadError={(error) => {
                      console.error('Upload error:', error)
                      toast.error('Failed to upload image')
                    }}
                    folder="portfolio/projects"
                    multiple={true}
                    showPreview={false}
                  />
                  
                  {/* Display uploaded images */}
                  {uploadedImages.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">Uploaded Images:</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {uploadedImages.map((imageUrl, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={imageUrl}
                              alt={`Project image ${index + 1}`}
                              className="w-full h-16 sm:h-18 md:h-20 object-contain rounded-lg border"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const newImages = uploadedImages.filter((_, i) => i !== index)
                                setUploadedImages(newImages)
                                setValue('images', newImages.join(', '))
                              }}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Hidden input for form submission */}
                  <input
                    type="hidden"
                    {...register('images')}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select {...register('status')} className="input-field">
                      {statuses.map(status => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex items-center space-x-2 pt-6">
                    <input
                      type="checkbox"
                      id="featured"
                      {...register('featured')}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                      Featured Project
                    </label>
                  </div>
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
                    {editingProject ? 'Update' : 'Create'} Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Category Management Modal */}
        {showCategoryModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-md shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  Manage Categories
                </h3>
                <button
                  onClick={() => {
                    setShowCategoryModal(false)
                    setEditingCategory(null)
                    resetCategory()
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                </button>
              </div>

              {/* Add/Edit Category Form */}
              <form onSubmit={handleCategorySubmit(onCategorySubmit)} className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    {...registerCategory('name', { required: 'Category name is required' })}
                    className="input-field"
                    placeholder="e.g., web, mobile, desktop"
                  />
                  {categoryErrors.name && (
                    <p className="mt-1 text-sm text-red-600">{categoryErrors.name.message}</p>
                  )}
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategory(null)
                      resetCategory()
                    }}
                    className="btn-secondary"
                  >
                    {editingCategory ? 'Cancel Edit' : 'Clear'}
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingCategory ? 'Update' : 'Add'} Category
                  </button>
                </div>
              </form>

              {/* Existing Categories List */}
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Existing Categories</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700 capitalize">{category}</span>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => openCategoryModal(category)}
                          className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                          title="Edit Category"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => deleteCategory(category)}
                          className="p-1 text-red-600 hover:bg-red-100 rounded"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminProjects
