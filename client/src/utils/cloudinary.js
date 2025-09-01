// Cloudinary utility functions for frontend

/**
 * Upload file to Cloudinary via backend API
 * @param {File} file - File to upload
 * @param {string} type - Upload type ('image', 'video', 'document', 'cv')
 * @param {function} onProgress - Progress callback (optional)
 * @returns {Promise} Upload response
 */
export const uploadToCloudinary = async (file, type = 'image', onProgress = null) => {
  const formData = new FormData()
  
  // Backend routes expect specific field names
  const fieldName = type === 'cv' ? 'document' : 
                   type === 'document' ? 'document' :
                   type === 'video' ? 'video' : 'image'
  
  formData.append(fieldName, file)

  try {
    const token = localStorage.getItem('token')
    
    // Map frontend types to backend endpoints
    const endpoint = type === 'cv' ? 'document' : type
    
    const response = await fetch(`/api/upload/${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Upload failed')
    }

    return await response.json()
  } catch (error) {
    console.error('Upload error:', error)
    throw error
  }
}

/**
 * Upload multiple images to Cloudinary
 * @param {FileList} files - Files to upload
 * @param {function} onProgress - Progress callback (optional)
 * @returns {Promise} Upload response
 */
export const uploadMultipleImages = async (files, onProgress = null) => {
  const formData = new FormData()
  
  Array.from(files).forEach(file => {
    formData.append('images', file)
  })

  try {
    const token = localStorage.getItem('token')
    
    const response = await fetch('/api/upload/multiple', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Upload failed')
    }

    return await response.json()
  } catch (error) {
    console.error('Multiple upload error:', error)
    throw error
  }
}

/**
 * Delete file from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @param {string} resourceType - Resource type ('image', 'video', 'raw')
 * @returns {Promise} Delete response
 */
export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    const token = localStorage.getItem('token')
    
    const response = await fetch(`/api/upload/${publicId}?type=${resourceType}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Delete failed')
    }

    return await response.json()
  } catch (error) {
    console.error('Delete error:', error)
    throw error
  }
}

/**
 * Get optimized URLs for existing Cloudinary asset
 * @param {string} publicId - Cloudinary public ID
 * @param {object} options - Optimization options
 * @returns {Promise} Optimized URLs
 */
export const getOptimizedUrls = async (publicId, options = {}) => {
  try {
    const queryParams = new URLSearchParams(options).toString()
    const url = `/api/upload/optimize/${publicId}${queryParams ? `?${queryParams}` : ''}`
    
    const response = await fetch(url)
    
    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Optimization failed')
    }

    return await response.json()
  } catch (error) {
    console.error('Optimization error:', error)
    throw error
  }
}

/**
 * Extract public ID from Cloudinary URL
 * @param {string} cloudinaryUrl - Full Cloudinary URL
 * @returns {string} Public ID
 */
export const extractPublicId = (cloudinaryUrl) => {
  if (!cloudinaryUrl) return null
  
  try {
    // Handle different Cloudinary URL formats
    const urlParts = cloudinaryUrl.split('/')
    const uploadIndex = urlParts.findIndex(part => part === 'upload')
    
    if (uploadIndex === -1) return null
    
    // Get everything after version (if exists) or after upload/
    let publicIdParts = urlParts.slice(uploadIndex + 1)
    
    // Remove version if it exists (starts with 'v' followed by numbers)
    if (publicIdParts[0] && /^v\d+$/.test(publicIdParts[0])) {
      publicIdParts = publicIdParts.slice(1)
    }
    
    // Join the remaining parts and remove file extension
    const publicIdWithExt = publicIdParts.join('/')
    const lastDotIndex = publicIdWithExt.lastIndexOf('.')
    
    return lastDotIndex > 0 ? publicIdWithExt.substring(0, lastDotIndex) : publicIdWithExt
  } catch (error) {
    console.error('Error extracting public ID:', error)
    return null
  }
}

/**
 * Generate Cloudinary transformation URL
 * @param {string} publicId - Cloudinary public ID
 * @param {object} transformations - Transformation options
 * @returns {string} Transformed URL
 */
export const generateTransformationUrl = (publicId, transformations = {}) => {
  if (!publicId) return ''
  
  const cloudName = 'dgmsmexmh' // This should match your Cloudinary cloud name
  const baseUrl = `https://res.cloudinary.com/${cloudName}/image/upload`
  
  // Build transformation string
  const transformParts = []
  
  if (transformations.width) transformParts.push(`w_${transformations.width}`)
  if (transformations.height) transformParts.push(`h_${transformations.height}`)
  if (transformations.crop) transformParts.push(`c_${transformations.crop}`)
  if (transformations.quality) transformParts.push(`q_${transformations.quality}`)
  if (transformations.format) transformParts.push(`f_${transformations.format}`)
  
  const transformString = transformParts.length > 0 ? `${transformParts.join(',')}/` : ''
  
  return `${baseUrl}/${transformString}${publicId}`
}

/**
 * Validate file type and size before upload
 * @param {File} file - File to validate
 * @param {object} options - Validation options
 * @returns {object} Validation result
 */
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 50 * 1024 * 1024, // 50MB default
    allowedTypes = ['image/*', 'video/*', 'application/pdf'],
    allowedExtensions = []
  } = options

  const errors = []

  // Check file size
  if (file.size > maxSize) {
    errors.push(`File size must be less than ${Math.round(maxSize / (1024 * 1024))}MB`)
  }

  // Check file type
  const isTypeAllowed = allowedTypes.some(type => {
    if (type.endsWith('/*')) {
      return file.type.startsWith(type.slice(0, -1))
    }
    return file.type === type
  })

  if (!isTypeAllowed) {
    errors.push(`File type ${file.type} is not allowed`)
  }

  // Check file extension if specified
  if (allowedExtensions.length > 0) {
    const fileExtension = file.name.split('.').pop().toLowerCase()
    if (!allowedExtensions.includes(fileExtension)) {
      errors.push(`File extension .${fileExtension} is not allowed`)
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Create a preview URL for uploaded file
 * @param {File} file - File to preview
 * @returns {string} Preview URL
 */
export const createFilePreview = (file) => {
  if (!file) return null
  
  if (file.type.startsWith('image/')) {
    return URL.createObjectURL(file)
  }
  
  return null // For non-image files, return null
}

/**
 * Cleanup preview URL to prevent memory leaks
 * @param {string} previewUrl - Preview URL to cleanup
 */
export const cleanupPreview = (previewUrl) => {
  if (previewUrl && previewUrl.startsWith('blob:')) {
    URL.revokeObjectURL(previewUrl)
  }
}
