import { useState, useEffect } from 'react'
import { Save, Plus, Edit, Trash2, Eye, EyeOff, Upload, FileText, Image, Video, ChevronUp, ChevronDown, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import CloudinaryUpload from '../../components/CloudinaryUpload'
import axios from 'axios'

const AdminHomeContent = () => {
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadedCvUrl, setUploadedCvUrl] = useState('')
  const [uploadingBackground, setUploadingBackground] = useState(false)
  const [knowledgeHubCards, setKnowledgeHubCards] = useState([])
  const [blogPosts, setBlogPosts] = useState([])
  const [showCardModal, setShowCardModal] = useState(false)
  const [editingCard, setEditingCard] = useState(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm()

  useEffect(() => {
    fetchHomeContent()
  }, [])

  const fetchHomeContent = async () => {
    try {
      const response = await axios.get('/api/home-content')
      setSections(response.data)
      
      // Set form values for the active section
      const activeData = response.data.find(section => section.section === activeSection)
      if (activeData) {
        populateForm(activeData)
      }
    } catch (error) {
      console.error('Error fetching home content:', error)
      // Only show error toast if not during save operation
      if (!saving) {
        toast.error('Failed to fetch home content')
      }
      if (error.response && error.response.data) {
        setSections(error.response.data.sections)
        
        // Populate form with existing data
        error.response.data.sections.forEach(section => {
          if (section.section === 'hero') {
            setValue('heroTitle', section.content.heroTitle || '')
            setValue('heroSubtitle', section.content.heroSubtitle || '')
            setValue('heroDescription', section.content.heroDescription || '')
            setValue('cvUrl', section.content.cvUrl || '')
            setValue('linkedinUrl', section.content.linkedinUrl || '')
            setValue('githubUrl', section.content.githubUrl || '')
            setValue('twitterUrl', section.content.twitterUrl || '')
            setValue('email', section.content.email || '')
            setValue('showCvButton', Boolean(section.content.showCvButton))
            setValue('showLinkedin', Boolean(section.content.showLinkedin))
            setValue('showGithub', Boolean(section.content.showGithub))
            setValue('showTwitter', Boolean(section.content.showTwitter))
            setValue('showEmail', Boolean(section.content.showEmail))
            setValue('backgroundType', section.content.backgroundType || 'color')
            setValue('backgroundColor', section.content.backgroundColor || '#10b981')
            setValue('backgroundImage', section.content.backgroundImage || '')
            setValue('backgroundVideo', section.content.backgroundVideo || '')
            
            console.log('Setting hero form values:', {
              showCvButton: Boolean(section.content.showCvButton),
              showLinkedin: Boolean(section.content.showLinkedin),
              showGithub: Boolean(section.content.showGithub),
              showTwitter: Boolean(section.content.showTwitter),
              showEmail: Boolean(section.content.showEmail)
            })
          } else if (section.section === 'knowledge_hub') {
            setValue('title', section.content.title || '')
            setKnowledgeHubCards(section.content.knowledgeHubCards || [])
            section.content.knowledgeHubCards?.forEach((card, index) => {
              setValue(`cards.${index}.title`, card.title || '')
              setValue(`cards.${index}.description`, card.description || '')
              setValue(`cards.${index}.icon`, card.icon || 'QA')
              setValue(`cards.${index}.color`, card.color || 'bg-green-500')
              setValue(`cards.${index}.link`, card.link || '')
              setValue(`cards.${index}.backgroundType`, card.backgroundType || 'color')
              setValue(`cards.${index}.backgroundColor`, card.backgroundColor || '#10b981')
              setValue(`cards.${index}.backgroundImage`, card.backgroundImage || '')
              setValue(`cards.${index}.backgroundVideo`, card.backgroundVideo || '')
              setValue(`cards.${index}.order`, card.order || index + 1)
            })
          } else if (section.section === 'blog_insights') {
            setValue('title', section.content.title || '')
            setBlogPosts(section.content.blogPosts || [])
            section.content.blogPosts?.forEach((post, index) => {
              setValue(`posts.${index}.title`, post.title || '')
              setValue(`posts.${index}.description`, post.description || '')
              setValue(`posts.${index}.category`, post.category || '')
              setValue(`posts.${index}.image`, post.image || '')
              setValue(`posts.${index}.link`, post.link || '')
              setValue(`posts.${index}.order`, post.order || index + 1)
              setValue(`posts.${index}.backgroundType`, post.backgroundType || 'color')
              setValue(`posts.${index}.backgroundColor`, post.backgroundColor || '#f3f4f6')
              setValue(`posts.${index}.backgroundImage`, post.backgroundImage || '')
              setValue(`posts.${index}.backgroundVideo`, post.backgroundVideo || '')
            })
          }
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const populateForm = (sectionData) => {
    const content = sectionData.content
    
    if (activeSection === 'hero') {
      setValue('heroTitle', content.heroTitle || '')
      setValue('heroSubtitle', content.heroSubtitle || '')
      setValue('heroDescription', content.heroDescription || '')
      setValue('linkedinUrl', content.linkedinUrl || '')
      setValue('githubUrl', content.githubUrl || '')
      setValue('twitterUrl', content.twitterUrl || '')
      setValue('email', content.email || '')
      setValue('cvUrl', content.cvUrl || '')
      setValue('showCvButton', Boolean(content.showCvButton))
      setValue('showLinkedin', Boolean(content.showLinkedin))
      setValue('showGithub', Boolean(content.showGithub))
      setValue('showTwitter', Boolean(content.showTwitter))
      setValue('showEmail', Boolean(content.showEmail))
      setValue('backgroundType', content.backgroundType || 'color')
      setValue('backgroundColor', content.backgroundColor || '#10b981')
      setValue('backgroundImage', content.backgroundImage || '')
      setValue('backgroundVideo', content.backgroundVideo || '')
    } else if (activeSection === 'knowledge_hub') {
      setValue('title', content.title || '')
      // Handle knowledge hub cards
      if (content.knowledgeHubCards) {
        content.knowledgeHubCards.forEach((card, index) => {
          setValue(`cards.${index}.title`, card.title || '')
          setValue(`cards.${index}.description`, card.description || '')
          setValue(`cards.${index}.icon`, card.icon || '')
          setValue(`cards.${index}.color`, card.color || '')
          setValue(`cards.${index}.link`, card.link || '')
        })
      }
    } else if (activeSection === 'blog_insights') {
      setValue('title', content.title || '')
      // Handle blog posts
      if (content.blogPosts) {
        content.blogPosts.forEach((post, index) => {
          setValue(`posts.${index}.title`, post.title || '')
          setValue(`posts.${index}.description`, post.description || '')
          setValue(`posts.${index}.category`, post.category || '')
          setValue(`posts.${index}.link`, post.link || '')
        })
      }
    }
  }

  const handleCvUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      toast.error('Please select a PDF file')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB')
      return
    }

    setUploading(true)
    const formData = new FormData()
    formData.append('cv', file)

    try {
      const response = await axios.post('/api/upload/cv', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      
      const cvUrl = response.data.url
      setUploadedCvUrl(cvUrl)
      setValue('cvUrl', cvUrl)
      toast.success('CV uploaded successfully!')
    } catch (error) {
      console.error('Error uploading CV:', error)
      toast.error('Failed to upload CV')
    } finally {
      setUploading(false)
    }
  }

  const handleBackgroundUpload = async (event, type) => {
    const file = event.target.files[0]
    if (!file) return

    const allowedTypes = type === 'image' 
      ? ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      : ['video/mp4', 'video/webm', 'video/ogg']

    if (!allowedTypes.includes(file.type)) {
      toast.error(`Please select a valid ${type} file`)
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error('File size must be less than 50MB')
      return
    }

    setUploadingBackground(true)
    const formData = new FormData()
    formData.append(type, file)

    try {
      const response = await axios.post(`/api/upload/${type}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      
      const mediaUrl = response.data.url
      if (type === 'image') {
        setValue('backgroundImage', mediaUrl)
        setValue('backgroundType', 'image')
      } else {
        setValue('backgroundVideo', mediaUrl)
        setValue('backgroundType', 'video')
      }
      toast.success(`Background ${type} uploaded successfully!`)
    } catch (error) {
      console.error(`Error uploading background ${type}:`, error)
      toast.error(`Failed to upload background ${type}`)
    } finally {
      setUploadingBackground(false)
    }
  }

  const handleCardBackgroundUpload = async (event, type, cardIndex) => {
    const file = event.target.files[0]
    if (!file) return

    const allowedTypes = type === 'image' 
      ? ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      : ['video/mp4', 'video/webm', 'video/ogg']

    if (!allowedTypes.includes(file.type)) {
      toast.error(`Please select a valid ${type} file`)
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error('File size must be less than 50MB')
      return
    }

    setUploadingBackground(true)
    const formData = new FormData()
    formData.append(type, file)

    try {
      const response = await axios.post(`/api/upload/${type}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      
      const mediaUrl = response.data.url
      if (type === 'image') {
        setValue(`cards.${cardIndex}.backgroundImage`, mediaUrl)
        setValue(`cards.${cardIndex}.backgroundType`, 'image')
      } else {
        setValue(`cards.${cardIndex}.backgroundVideo`, mediaUrl)
        setValue(`cards.${cardIndex}.backgroundType`, 'video')
      }
      toast.success(`Card ${cardIndex + 1} background ${type} uploaded successfully!`)
    } catch (error) {
      console.error(`Error uploading card background ${type}:`, error)
      toast.error(`Failed to upload card background ${type}`)
    } finally {
      setUploadingBackground(false)
    }
  }

  const addNewCard = () => {
    const newCard = {
      title: '',
      description: '',
      icon: 'QA',
      color: 'bg-gray-500',
      link: '',
      backgroundType: 'color',
      backgroundColor: '#6b7280',
      backgroundImage: '',
      backgroundVideo: '',
      order: knowledgeHubCards.length + 1
    }
    setKnowledgeHubCards([...knowledgeHubCards, newCard])
    
    // Set form values for the new card
    const index = knowledgeHubCards.length
    setValue(`cards.${index}.title`, '')
    setValue(`cards.${index}.description`, '')
    setValue(`cards.${index}.icon`, 'QA')
    setValue(`cards.${index}.color`, 'bg-gray-500')
    setValue(`cards.${index}.link`, '')
    setValue(`cards.${index}.backgroundType`, 'color')
    setValue(`cards.${index}.backgroundColor`, '#6b7280')
    setValue(`cards.${index}.backgroundImage`, '')
    setValue(`cards.${index}.backgroundVideo`, '')
    setValue(`cards.${index}.order`, index + 1)
  }

  const removeCard = (index) => {
    const updatedCards = knowledgeHubCards.filter((_, i) => i !== index)
    setKnowledgeHubCards(updatedCards)
    
    // Clear form values for removed card and reindex remaining cards
    updatedCards.forEach((card, newIndex) => {
      setValue(`cards.${newIndex}.order`, newIndex + 1)
    })
    
    toast.success('Card removed successfully!')
  }

  const moveCard = (index, direction) => {
    const newCards = [...knowledgeHubCards]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    
    if (targetIndex < 0 || targetIndex >= newCards.length) return
    
    // Swap cards
    [newCards[index], newCards[targetIndex]] = [newCards[targetIndex], newCards[index]]
    
    // Update orders
    newCards.forEach((card, i) => {
      card.order = i + 1
      setValue(`cards.${i}.order`, i + 1)
    })
    
    setKnowledgeHubCards(newCards)
    toast.success('Card order updated!')
  }

  const addNewPost = () => {
    const newPost = {
      title: '',
      description: '',
      category: '',
      image: '',
      link: '',
      order: blogPosts.length + 1,
      backgroundType: 'color',
      backgroundColor: '#f3f4f6',
      backgroundImage: '',
      backgroundVideo: ''
    }
    setBlogPosts([...blogPosts, newPost])
    
    // Set form values for the new post
    const index = blogPosts.length
    setValue(`posts.${index}.title`, '')
    setValue(`posts.${index}.description`, '')
    setValue(`posts.${index}.category`, '')
    setValue(`posts.${index}.image`, '')
    setValue(`posts.${index}.link`, '')
    setValue(`posts.${index}.order`, index + 1)
    setValue(`posts.${index}.backgroundType`, 'color')
    setValue(`posts.${index}.backgroundColor`, '#f3f4f6')
    setValue(`posts.${index}.backgroundImage`, '')
    setValue(`posts.${index}.backgroundVideo`, '')
  }

  const removePost = (index) => {
    const updatedPosts = blogPosts.filter((_, i) => i !== index)
    setBlogPosts(updatedPosts)
    
    // Clear form values for removed post and reindex remaining posts
    updatedPosts.forEach((post, newIndex) => {
      setValue(`posts.${newIndex}.order`, newIndex + 1)
    })
    
    toast.success('Blog post removed successfully!')
  }

  const movePost = (index, direction) => {
    const newPosts = [...blogPosts]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    
    if (targetIndex < 0 || targetIndex >= newPosts.length) return
    
    // Swap posts
    [newPosts[index], newPosts[targetIndex]] = [newPosts[targetIndex], newPosts[index]]
    
    // Update orders
    newPosts.forEach((post, i) => {
      post.order = i + 1
      setValue(`posts.${i}.order`, i + 1)
    })
    
    setBlogPosts(newPosts)
    toast.success('Blog post order updated!')
  }

  const handlePostBackgroundUpload = async (event, type, postIndex) => {
    const file = event.target.files[0]
    if (!file) return

    const allowedTypes = type === 'image' 
      ? ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      : ['video/mp4', 'video/webm', 'video/ogg']

    if (!allowedTypes.includes(file.type)) {
      toast.error(`Please select a valid ${type} file`)
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error('File size must be less than 50MB')
      return
    }

    setUploadingBackground(true)
    const formData = new FormData()
    formData.append(type, file)

    try {
      const response = await axios.post(`/api/upload/${type}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      
      const mediaUrl = response.data.url
      if (type === 'image') {
        setValue(`posts.${postIndex}.backgroundImage`, mediaUrl)
        setValue(`posts.${postIndex}.backgroundType`, 'image')
      } else {
        setValue(`posts.${postIndex}.backgroundVideo`, mediaUrl)
        setValue(`posts.${postIndex}.backgroundType`, 'video')
      }
      toast.success(`Post ${postIndex + 1} background ${type} uploaded successfully!`)
    } catch (error) {
      console.error(`Error uploading post background ${type}:`, error)
      toast.error(`Failed to upload post background ${type}`)
    } finally {
      setUploadingBackground(false)
    }
  }

  const openCardModal = (card = null, index = null) => {
    setEditingCard(card ? { ...card, index } : null)
    setShowCardModal(true)
  }

  const closeCardModal = () => {
    setShowCardModal(false)
    setEditingCard(null)
  }

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      let content = {}
      
      if (activeSection === 'hero') {
        // Debug log to see what data is being submitted
        console.log('Form data being submitted:', data)
        
        content = {
          heroTitle: data.heroTitle,
          heroSubtitle: data.heroSubtitle,
          heroDescription: data.heroDescription,
          linkedinUrl: data.linkedinUrl,
          githubUrl: data.githubUrl,
          twitterUrl: data.twitterUrl,
          email: data.email,
          cvUrl: data.cvUrl,
          showCvButton: Boolean(data.showCvButton),
          showLinkedin: Boolean(data.showLinkedin),
          showGithub: Boolean(data.showGithub),
          showTwitter: Boolean(data.showTwitter),
          showEmail: Boolean(data.showEmail),
          backgroundType: data.backgroundType,
          backgroundColor: data.backgroundColor,
          backgroundImage: data.backgroundImage,
          backgroundVideo: data.backgroundVideo
        }
        
        console.log('Content being sent to API:', content)
      } else if (activeSection === 'knowledge_hub') {
        content = {
          title: data.title,
          knowledgeHubCards: knowledgeHubCards.map((card, index) => ({
            title: data.cards?.[index]?.title || card.title || '',
            description: data.cards?.[index]?.description || card.description || '',
            icon: data.cards?.[index]?.icon || card.icon || 'QA',
            color: data.cards?.[index]?.color || card.color || 'bg-gray-500',
            link: data.cards?.[index]?.link || card.link || '',
            order: data.cards?.[index]?.order || card.order || index + 1,
            backgroundType: data.cards?.[index]?.backgroundType || card.backgroundType || 'color',
            backgroundColor: data.cards?.[index]?.backgroundColor || card.backgroundColor || '#6b7280',
            backgroundImage: data.cards?.[index]?.backgroundImage || card.backgroundImage || '',
            backgroundVideo: data.cards?.[index]?.backgroundVideo || card.backgroundVideo || ''
          }))
        }
      } else if (activeSection === 'blog_insights') {
        content = {
          title: data.title,
          blogPosts: blogPosts.map((post, index) => ({
            title: data.posts?.[index]?.title || post.title || '',
            description: data.posts?.[index]?.description || post.description || '',
            category: data.posts?.[index]?.category || post.category || '',
            image: data.posts?.[index]?.image || post.image || '',
            link: data.posts?.[index]?.link || post.link || '',
            order: data.posts?.[index]?.order || post.order || index + 1,
            backgroundType: data.posts?.[index]?.backgroundType || post.backgroundType || 'color',
            backgroundColor: data.posts?.[index]?.backgroundColor || post.backgroundColor || '#f3f4f6',
            backgroundImage: data.posts?.[index]?.backgroundImage || post.backgroundImage || '',
            backgroundVideo: data.posts?.[index]?.backgroundVideo || post.backgroundVideo || '',
            featured: true,
            publishDate: new Date()
          }))
        }
      }

      const response = await axios.put(`/api/home-content/${activeSection}`, { content })
      console.log('API Response:', response.data)
      
      toast.success('Content updated successfully!')
      
      // Refetch data to update form with saved values
      setTimeout(async () => {
        await fetchHomeContent()
      }, 500)
    } catch (error) {
      console.error('Error updating content:', error)
      toast.error('Failed to update content')
    } finally {
      setSaving(false)
    }
  }

  const initializeContent = async () => {
    try {
      await axios.post('/api/home-content/initialize')
      toast.success('Default content initialized successfully!')
      fetchHomeContent()
    } catch (error) {
      console.error('Error initializing content:', error)
      toast.error('Failed to initialize content')
    }
  }

  const handleSectionChange = (section) => {
    setActiveSection(section)
    reset()
    const sectionData = sections.find(s => s.section === section)
    if (sectionData) {
      populateForm(sectionData)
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Home Page Content</h1>
            <p className="text-gray-600 mt-2">Manage your home page sections and content</p>
          </div>
          {sections.length === 0 && (
            <button
              onClick={initializeContent}
              className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
            >
              <Plus className="w-4 h-4" />
              <span>Initialize Default Content</span>
            </button>
          )}
        </div>

        {sections.length > 0 && (
          <>
            {/* Section Tabs */}
            <div className="border-b border-gray-200 mb-8">
              <nav className="-mb-px flex space-x-8">
                {[
                  { key: 'hero', label: 'Hero Section' },
                  { key: 'knowledge_hub', label: 'Knowledge Hub' },
                  { key: 'blog_insights', label: 'Blog & Insights' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => handleSectionChange(tab.key)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeSection === tab.key
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content Form */}
            <div className="card p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Hero Section Form */}
                {activeSection === 'hero' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hero Title
                      </label>
                      <input
                        type="text"
                        {...register('heroTitle')}
                        className="input-field"
                        placeholder="QA Engineer & Software Tester"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hero Subtitle
                      </label>
                      <input
                        type="text"
                        {...register('heroSubtitle')}
                        className="input-field"
                        placeholder="Hi, I'm [Name], a QA Engineer"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hero Description
                      </label>
                      <textarea
                        rows={3}
                        {...register('heroDescription')}
                        className="input-field resize-none"
                        placeholder="passionate about ensuring software quality."
                      />
                    </div>

                    {/* Social Media Links */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Links</h3>
                      
                      <div className="space-y-4">
                        {/* LinkedIn */}
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900">LinkedIn</h4>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                {...register('showLinkedin')}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              <span className="ml-3 text-sm font-medium text-gray-700">Show</span>
                            </label>
                          </div>
                          <input
                            type="url"
                            {...register('linkedinUrl')}
                            className="input-field"
                            placeholder="https://linkedin.com/in/username"
                          />
                        </div>

                        {/* GitHub */}
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900">GitHub</h4>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                {...register('showGithub')}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              <span className="ml-3 text-sm font-medium text-gray-700">Show</span>
                            </label>
                          </div>
                          <input
                            type="url"
                            {...register('githubUrl')}
                            className="input-field"
                            placeholder="https://github.com/username"
                          />
                        </div>

                        {/* Twitter */}
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900">Twitter</h4>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                {...register('showTwitter')}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              <span className="ml-3 text-sm font-medium text-gray-700">Show</span>
                            </label>
                          </div>
                          <input
                            type="url"
                            {...register('twitterUrl')}
                            className="input-field"
                            placeholder="https://twitter.com/username"
                          />
                        </div>

                        {/* Email */}
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900">Email</h4>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                {...register('showEmail')}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              <span className="ml-3 text-sm font-medium text-gray-700">Show</span>
                            </label>
                          </div>
                          <input
                            type="email"
                            {...register('email')}
                            className="input-field"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Header Background */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Header Background</h3>
                      
                      <div className="space-y-4">
                        {/* Background Type Selection */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Background Type
                          </label>
                          <select
                            {...register('backgroundType')}
                            className="input-field"
                          >
                            <option value="color">Solid Color</option>
                            <option value="image">Background Image</option>
                            <option value="video">Background Video</option>
                          </select>
                        </div>

                        {/* Color Picker */}
                        {watch('backgroundType') === 'color' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Background Color
                            </label>
                            <input
                              type="color"
                              {...register('backgroundColor')}
                              className="h-10 w-20 rounded border border-gray-300"
                            />
                          </div>
                        )}

                        {/* Image Upload */}
                        {watch('backgroundType') === 'image' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Upload Background Image
                            </label>
                            <div className="flex items-center space-x-4">
                              <label className="relative cursor-pointer">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleBackgroundUpload(e, 'image')}
                                  className="sr-only"
                                  disabled={uploadingBackground}
                                />
                                <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                  uploadingBackground ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                                }`}>
                                  {uploadingBackground ? (
                                    <>
                                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                      <span className="text-sm text-gray-600">Uploading...</span>
                                    </>
                                  ) : (
                                    <>
                                      <Image className="w-4 h-4 text-gray-500" />
                                      <span className="text-sm text-gray-600">Choose Image File</span>
                                    </>
                                  )}
                                </div>
                              </label>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              Upload an image file (max 50MB). This will be used for the header background.
                            </p>
                            
                            <div className="mt-3">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Or enter Image URL manually
                              </label>
                              <input
                                type="url"
                                {...register('backgroundImage')}
                                className="input-field"
                                placeholder="https://example.com/path/to/image.jpg"
                              />
                              <p className="text-xs text-gray-500 mt-1">
                                Alternatively, enter a direct URL to your background image.
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Video Upload */}
                        {watch('backgroundType') === 'video' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Upload Background Video
                            </label>
                            <div className="flex items-center space-x-4">
                              <label className="relative cursor-pointer">
                                <input
                                  type="file"
                                  accept="video/*"
                                  onChange={(e) => handleBackgroundUpload(e, 'video')}
                                  className="sr-only"
                                  disabled={uploadingBackground}
                                />
                                <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                  uploadingBackground ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                                }`}>
                                  {uploadingBackground ? (
                                    <>
                                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                      <span className="text-sm text-gray-600">Uploading...</span>
                                    </>
                                  ) : (
                                    <>
                                      <Video className="w-4 h-4 text-gray-500" />
                                      <span className="text-sm text-gray-600">Choose Video File</span>
                                    </>
                                  )}
                                </div>
                              </label>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              Upload a video file (max 50MB). Supported formats: MP4, WebM, OGG.
                            </p>
                            
                            <div className="mt-3">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Or enter Video URL manually
                              </label>
                              <input
                                type="url"
                                {...register('backgroundVideo')}
                                className="input-field"
                                placeholder="https://example.com/path/to/video.mp4"
                              />
                              <p className="text-xs text-gray-500 mt-1">
                                Alternatively, enter a direct URL to your background video.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* CV Upload */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">CV/Resume</h3>
                      
                      <div className="space-y-4">
                        {/* CV Button Toggle */}
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900">Download CV Button</h4>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                {...register('showCvButton')}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              <span className="ml-3 text-sm font-medium text-gray-700">Show</span>
                            </label>
                          </div>
                        </div>

                        {/* File Upload */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Upload CV/Resume (PDF)
                          </label>
                          <div className="flex items-center space-x-4">
                            <label className="relative cursor-pointer">
                              <input
                                type="file"
                                accept=".pdf"
                                onChange={handleCvUpload}
                                className="sr-only"
                                disabled={uploading}
                              />
                              <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                uploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                              }`}>
                                {uploading ? (
                                  <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                    <span className="text-sm text-gray-600">Uploading...</span>
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm text-gray-600">Choose PDF File</span>
                                  </>
                                )}
                              </div>
                            </label>
                            {watch('cvUrl') && (
                              <a
                                href={watch('cvUrl')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                              >
                                <FileText className="w-4 h-4" />
                                <span>View Current CV</span>
                              </a>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-gray-500">
                            Upload a PDF file (max 10MB). This will be used for the "Download CV" button.
                          </p>
                        </div>

                        {/* Manual URL Input (Alternative) */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Or enter CV URL manually
                          </label>
                          <input
                            type="url"
                            {...register('cvUrl')}
                            className="input-field"
                            placeholder="https://example.com/path/to/cv.pdf"
                          />
                          <p className="mt-1 text-xs text-gray-500">
                            Alternatively, enter a direct URL to your CV hosted elsewhere.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Knowledge Hub Section Form */}
                {activeSection === 'knowledge_hub' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Section Title
                      </label>
                      <input
                        type="text"
                        {...register('title')}
                        className="input-field"
                        placeholder="Knowledge Hub"
                      />
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Knowledge Hub Cards</h3>
                        <button
                          type="button"
                          onClick={addNewCard}
                          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Card</span>
                        </button>
                      </div>
                      
                      {knowledgeHubCards.map((card, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium text-gray-900">Card {index + 1} (Order: {card.order || index + 1})</h4>
                            <div className="flex items-center space-x-2">
                              {/* Move Up */}
                              <button
                                type="button"
                                onClick={() => moveCard(index, 'up')}
                                disabled={index === 0}
                                className={`p-1 rounded ${index === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:text-gray-800'}`}
                                title="Move Up"
                              >
                                ↑
                              </button>
                              
                              {/* Move Down */}
                              <button
                                type="button"
                                onClick={() => moveCard(index, 'down')}
                                disabled={index === knowledgeHubCards.length - 1}
                                className={`p-1 rounded ${index === knowledgeHubCards.length - 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:text-gray-800'}`}
                                title="Move Down"
                              >
                                ↓
                              </button>
                              
                              {/* Remove Card */}
                              <button
                                type="button"
                                onClick={() => removeCard(index)}
                                className="p-1 text-red-600 hover:text-red-800"
                                title="Remove Card"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Title
                              </label>
                              <input
                                type="text"
                                {...register(`cards.${index}.title`)}
                                className="input-field"
                              />
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Icon
                              </label>
                              <select {...register(`cards.${index}.icon`)} className="input-field">
                                <option value="QA">QA</option>
                                <option value="FileText">FileText</option>
                                <option value="BookOpen">BookOpen</option>
                                <option value="Award">Award</option>
                                <option value="Lightbulb">Lightbulb</option>
                              </select>
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Background Type
                              </label>
                              <select {...register(`cards.${index}.backgroundType`)} className="input-field">
                                <option value="color">Solid Color</option>
                                <option value="image">Background Image</option>
                                <option value="video">Background Video</option>
                              </select>
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Link
                              </label>
                              <input
                                type="text"
                                {...register(`cards.${index}.link`)}
                                className="input-field"
                                placeholder="/link-path"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Sort Order
                              </label>
                              <input
                                type="number"
                                {...register(`cards.${index}.order`)}
                                className="input-field"
                                min="1"
                                placeholder="1"
                              />
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Description
                            </label>
                            <textarea
                              rows={2}
                              {...register(`cards.${index}.description`)}
                              className="input-field resize-none"
                            />
                          </div>

                          {/* Background Media Options */}
                          <div className="mt-4 space-y-4">
                            {/* Color Picker */}
                            {watch(`cards.${index}.backgroundType`) === 'color' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Background Color
                                </label>
                                <input
                                  type="color"
                                  {...register(`cards.${index}.backgroundColor`)}
                                  className="h-10 w-20 rounded border border-gray-300"
                                />
                              </div>
                            )}

                            {/* Image Upload */}
                            {watch(`cards.${index}.backgroundType`) === 'image' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Upload Background Image
                                </label>
                                <div className="flex items-center space-x-4">
                                  <label className="relative cursor-pointer">
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => handleCardBackgroundUpload(e, 'image', index)}
                                      className="sr-only"
                                      disabled={uploadingBackground}
                                    />
                                    <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                      uploadingBackground ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                                    }`}>
                                      {uploadingBackground ? (
                                        <>
                                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                          <span className="text-sm text-gray-600">Uploading...</span>
                                        </>
                                      ) : (
                                        <>
                                          <Image className="w-4 h-4 text-gray-500" />
                                          <span className="text-sm text-gray-600">Choose Image</span>
                                        </>
                                      )}
                                    </div>
                                  </label>
                                </div>
                                
                                <div className="mt-3">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Or enter Image URL
                                  </label>
                                  <input
                                    type="url"
                                    {...register(`cards.${index}.backgroundImage`)}
                                    className="input-field"
                                    placeholder="https://example.com/image.jpg"
                                  />
                                </div>
                              </div>
                            )}

                            {/* Video Upload */}
                            {watch(`cards.${index}.backgroundType`) === 'video' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Upload Background Video
                                </label>
                                <div className="flex items-center space-x-4">
                                  <label className="relative cursor-pointer">
                                    <input
                                      type="file"
                                      accept="video/*"
                                      onChange={(e) => handleCardBackgroundUpload(e, 'video', index)}
                                      className="sr-only"
                                      disabled={uploadingBackground}
                                    />
                                    <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                      uploadingBackground ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                                    }`}>
                                      {uploadingBackground ? (
                                        <>
                                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                          <span className="text-sm text-gray-600">Uploading...</span>
                                        </>
                                      ) : (
                                        <>
                                          <Video className="w-4 h-4 text-gray-500" />
                                          <span className="text-sm text-gray-600">Choose Video</span>
                                        </>
                                      )}
                                    </div>
                                  </label>
                                </div>
                                
                                <div className="mt-3">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Or enter Video URL
                                  </label>
                                  <input
                                    type="url"
                                    {...register(`cards.${index}.backgroundVideo`)}
                                    className="input-field"
                                    placeholder="https://example.com/video.mp4"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Blog Insights Section Form */}
                {activeSection === 'blog_insights' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Section Title
                      </label>
                      <input
                        type="text"
                        {...register('title')}
                        className="input-field"
                        placeholder="Blog & Insights"
                      />
                    </div>

                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900">Blog Posts</h3>
                        <button
                          type="button"
                          onClick={addNewPost}
                          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Post</span>
                        </button>
                      </div>
                      
                      {blogPosts.map((post, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="font-medium text-gray-900">
                              Post {index + 1} (Order: {post.order || index + 1})
                            </h4>
                            <div className="flex items-center space-x-2">
                              <button
                                type="button"
                                onClick={() => movePost(index, 'up')}
                                disabled={index === 0}
                                className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <ChevronUp className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => movePost(index, 'down')}
                                disabled={index === blogPosts.length - 1}
                                className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <ChevronDown className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removePost(index)}
                                className="p-1 text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Title
                              </label>
                              <input
                                type="text"
                                {...register(`posts.${index}.title`)}
                                className="input-field"
                              />
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Category
                              </label>
                              <input
                                type="text"
                                {...register(`posts.${index}.category`)}
                                className="input-field"
                                placeholder="Automation, Quality Assurance, etc."
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Sort Order
                              </label>
                              <input
                                type="number"
                                {...register(`posts.${index}.order`)}
                                className="input-field"
                                min="1"
                                placeholder="1"
                              />
                            </div>
                            
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Link
                              </label>
                              <input
                                type="text"
                                {...register(`posts.${index}.link`)}
                                className="input-field"
                                placeholder="/blog/post-slug"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Image URL
                              </label>
                              <input
                                type="text"
                                {...register(`posts.${index}.image`)}
                                className="input-field"
                                placeholder="https://example.com/image.jpg"
                              />
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Description
                            </label>
                            <textarea
                              rows={3}
                              {...register(`posts.${index}.description`)}
                              className="input-field resize-none"
                            />
                          </div>

                          {/* Background Media Options */}
                          <div className="mt-4 space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Background Type
                              </label>
                              <select
                                {...register(`posts.${index}.backgroundType`)}
                                className="input-field"
                              >
                                <option value="color">Solid Color</option>
                                <option value="image">Background Image</option>
                                <option value="video">Background Video</option>
                              </select>
                            </div>

                            {/* Color Picker */}
                            {watch(`posts.${index}.backgroundType`) === 'color' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Background Color
                                </label>
                                <input
                                  type="color"
                                  {...register(`posts.${index}.backgroundColor`)}
                                  className="h-10 w-20 rounded border border-gray-300"
                                />
                              </div>
                            )}

                            {/* Image Upload */}
                            {watch(`posts.${index}.backgroundType`) === 'image' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Upload Background Image
                                </label>
                                <div className="flex items-center space-x-4">
                                  <label className="relative cursor-pointer">
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => handlePostBackgroundUpload(e, 'image', index)}
                                      className="sr-only"
                                      disabled={uploadingBackground}
                                    />
                                    <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                      uploadingBackground ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                                    }`}>
                                      {uploadingBackground ? (
                                        <>
                                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                          <span className="text-sm text-gray-600">Uploading...</span>
                                        </>
                                      ) : (
                                        <>
                                          <Image className="w-4 h-4 text-gray-500" />
                                          <span className="text-sm text-gray-600">Choose Image</span>
                                        </>
                                      )}
                                    </div>
                                  </label>
                                </div>
                                
                                <div className="mt-3">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Or enter Image URL
                                  </label>
                                  <input
                                    type="url"
                                    {...register(`posts.${index}.backgroundImage`)}
                                    className="input-field"
                                    placeholder="https://example.com/image.jpg"
                                  />
                                </div>
                              </div>
                            )}

                            {/* Video Upload */}
                            {watch(`posts.${index}.backgroundType`) === 'video' && (
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Upload Background Video
                                </label>
                                <div className="flex items-center space-x-4">
                                  <label className="relative cursor-pointer">
                                    <input
                                      type="file"
                                      accept="video/*"
                                      onChange={(e) => handlePostBackgroundUpload(e, 'video', index)}
                                      className="sr-only"
                                      disabled={uploadingBackground}
                                    />
                                    <div className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                      uploadingBackground ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                                    }`}>
                                      {uploadingBackground ? (
                                        <>
                                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                          <span className="text-sm text-gray-600">Uploading...</span>
                                        </>
                                      ) : (
                                        <>
                                          <Video className="w-4 h-4 text-gray-500" />
                                          <span className="text-sm text-gray-600">Choose Video</span>
                                        </>
                                      )}
                                    </div>
                                  </label>
                                </div>
                                
                                <div className="mt-3">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Or enter Video URL
                                  </label>
                                  <input
                                    type="url"
                                    {...register(`posts.${index}.backgroundVideo`)}
                                    className="input-field"
                                    placeholder="https://example.com/video.mp4"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Submit Button */}
                <div className="flex justify-end pt-6 border-t border-gray-200">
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
          </>
        )}

        {/* Card Edit Modal */}
        {showCardModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingCard ? 'Edit Card' : 'Add New Card'}
                </h3>
                <button
                  onClick={closeCardModal}
                  className="p-1 text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit((data) => {
                if (editingCard) {
                  // Update existing card
                  const updatedCards = [...knowledgeHubCards]
                  updatedCards[editingCard.index] = {
                    ...updatedCards[editingCard.index],
                    title: data.cardTitle,
                    description: data.cardDescription,
                    icon: data.cardIcon,
                    color: data.cardColor,
                    link: data.cardLink,
                    order: data.cardOrder,
                    backgroundType: data.cardBackgroundType,
                    backgroundColor: data.cardBackgroundColor,
                    backgroundImage: data.cardBackgroundImage,
                    backgroundVideo: data.cardBackgroundVideo
                  }
                  setKnowledgeHubCards(updatedCards)
                  toast.success('Card updated successfully!')
                } else {
                  // Add new card
                  const newCard = {
                    title: data.cardTitle || '',
                    description: data.cardDescription || '',
                    icon: data.cardIcon || 'QA',
                    color: data.cardColor || 'bg-gray-500',
                    link: data.cardLink || '',
                    order: knowledgeHubCards.length + 1,
                    backgroundType: data.cardBackgroundType || 'color',
                    backgroundColor: data.cardBackgroundColor || '#6b7280',
                    backgroundImage: data.cardBackgroundImage || '',
                    backgroundVideo: data.cardBackgroundVideo || ''
                  }
                  setKnowledgeHubCards([...knowledgeHubCards, newCard])
                  toast.success('Card added successfully!')
                }
                closeCardModal()
              })}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        {...register('cardTitle')}
                        className="input-field"
                        defaultValue={editingCard?.title || ''}
                        placeholder="Card title"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Icon/Text
                      </label>
                      <input
                        type="text"
                        {...register('cardIcon')}
                        className="input-field"
                        defaultValue={editingCard?.icon || 'QA'}
                        placeholder="QA, DEV, etc."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      {...register('cardDescription')}
                      className="input-field resize-none"
                      defaultValue={editingCard?.description || ''}
                      placeholder="Card description"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Link
                      </label>
                      <input
                        type="text"
                        {...register('cardLink')}
                        className="input-field"
                        defaultValue={editingCard?.link || ''}
                        placeholder="/path/to/page"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Order
                      </label>
                      <input
                        type="number"
                        {...register('cardOrder')}
                        className="input-field"
                        defaultValue={editingCard?.order || knowledgeHubCards.length + 1}
                        min="1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Background Type
                    </label>
                    <select
                      {...register('cardBackgroundType')}
                      className="input-field"
                      defaultValue={editingCard?.backgroundType || 'color'}
                    >
                      <option value="color">Solid Color</option>
                      <option value="image">Background Image</option>
                      <option value="video">Background Video</option>
                    </select>
                  </div>

                  {watch('cardBackgroundType') === 'color' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Background Color
                      </label>
                      <input
                        type="color"
                        {...register('cardBackgroundColor')}
                        className="h-10 w-20 rounded border border-gray-300"
                        defaultValue={editingCard?.backgroundColor || '#6b7280'}
                      />
                    </div>
                  )}

                  {watch('cardBackgroundType') === 'image' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Background Image URL
                      </label>
                      <input
                        type="url"
                        {...register('cardBackgroundImage')}
                        className="input-field"
                        defaultValue={editingCard?.backgroundImage || ''}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  )}

                  {watch('cardBackgroundType') === 'video' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Background Video URL
                      </label>
                      <input
                        type="url"
                        {...register('cardBackgroundVideo')}
                        className="input-field"
                        defaultValue={editingCard?.backgroundVideo || ''}
                        placeholder="https://example.com/video.mp4"
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={closeCardModal}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {editingCard ? 'Update Card' : 'Add Card'}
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

export default AdminHomeContent
