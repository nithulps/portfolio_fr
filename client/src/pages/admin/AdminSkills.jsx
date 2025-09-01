import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search, X, Settings } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import axios from 'axios'

const AdminSkills = () => {
  const [skills, setSkills] = useState([])
  const [filteredSkills, setFilteredSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingSkill, setEditingSkill] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [categories, setCategories] = useState(['frontend', 'backend', 'database', 'tools', 'other'])
  const [editingCategory, setEditingCategory] = useState(null)
  const [showCategoryModal, setShowCategoryModal] = useState(false)

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()
  const { register: registerCategory, handleSubmit: handleCategorySubmit, reset: resetCategory, setValue: setCategoryValue, formState: { errors: categoryErrors } } = useForm()

  useEffect(() => {
    fetchSkills()
  }, [])

  useEffect(() => {
    let filtered = skills

    if (searchTerm) {
      filtered = filtered.filter(skill =>
        skill.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(skill => skill.category === filterCategory)
    }

    setFilteredSkills(filtered)
  }, [skills, searchTerm, filterCategory])

  const fetchSkills = async () => {
    try {
      const response = await axios.get('/api/skills')
      setSkills(response.data)
      setFilteredSkills(response.data)
    } catch (error) {
      console.error('Error fetching skills:', error)
      toast.error('Failed to fetch skills')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data) => {
    try {
      if (editingSkill) {
        await axios.put(`/api/skills/${editingSkill._id}`, data)
        toast.success('Skill updated successfully!')
      } else {
        await axios.post('/api/skills', data)
        toast.success('Skill created successfully!')
      }

      setShowModal(false)
      setEditingSkill(null)
      reset()
      fetchSkills()
    } catch (error) {
      console.error('Error saving skill:', error)
      toast.error('Failed to save skill')
    }
  }

  const handleEdit = (skill) => {
    setEditingSkill(skill)
    setValue('name', skill.name)
    setValue('category', skill.category)
    setValue('proficiency', skill.proficiency)
    setValue('icon', skill.icon || '')
    setValue('color', skill.color || '#3b82f6')
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await axios.delete(`/api/skills/${id}`)
        toast.success('Skill deleted successfully!')
        fetchSkills()
      } catch (error) {
        console.error('Error deleting skill:', error)
        toast.error('Failed to delete skill')
      }
    }
  }

  const openModal = () => {
    setEditingSkill(null)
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
    
    const hasSkillsInCategory = skills.some(skill => skill.category === categoryToDelete)
    if (hasSkillsInCategory) {
      toast.error('Cannot delete category that contains skills!')
      return
    }
    
    setCategories(categories.filter(cat => cat !== categoryToDelete))
    toast.success('Category deleted successfully!')
  }

  const groupedSkills = filteredSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {})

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
            <h1 className="text-3xl font-bold text-gray-900">Skills</h1>
            <p className="text-gray-600 mt-2">Manage your technical skills and expertise</p>
          </div>
          <button
            onClick={openModal}
            className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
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

        {/* Skills Display */}
        {Object.keys(groupedSkills).length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No skills found</h3>
            <p className="text-gray-500 mb-6">Get started by adding your first skill</p>
            <button onClick={openModal} className="btn-primary">
              Add Skill
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedSkills).map(([category, categorySkills], index) => (
              <div
                key={category}
                className="card p-6 hover:shadow-lg transition-shadow"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-4 capitalize">
                  {category} Skills ({categorySkills.length})
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill._id}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{skill.icon || '🔧'}</span>
                          <span className="font-medium text-gray-900">{skill.name}</span>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(skill)}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(skill._id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Proficiency</span>
                          <span className="font-medium">{skill.proficiency}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full transition-all duration-300"
                            style={{ 
                              width: `${skill.proficiency}%`,
                              backgroundColor: skill.color || '#3b82f6'
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-md shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {editingSkill ? 'Edit Skill' : 'Add New Skill'}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false)
                    setEditingSkill(null)
                    reset()
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Skill name is required' })}
                    className="input-field"
                    placeholder="e.g., React, Node.js, Python"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Proficiency (1-100) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    {...register('proficiency', { 
                      required: 'Proficiency is required',
                      min: { value: 1, message: 'Minimum value is 1' },
                      max: { value: 100, message: 'Maximum value is 100' }
                    })}
                    className="input-field"
                    placeholder="85"
                  />
                  {errors.proficiency && (
                    <p className="mt-1 text-sm text-red-600">{errors.proficiency.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Icon (Emoji)
                  </label>
                  <input
                    type="text"
                    {...register('icon')}
                    className="input-field"
                    placeholder="⚛️ (optional emoji)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <input
                    type="color"
                    {...register('color')}
                    className="input-field h-10"
                    defaultValue="#3b82f6"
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
                    {editingSkill ? 'Update' : 'Create'} Skill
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
                    placeholder="e.g., frontend, backend"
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

export default AdminSkills
