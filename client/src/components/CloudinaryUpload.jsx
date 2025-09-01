import { useState, useRef } from 'react'
import { Upload, Image, Video, FileText, X, Check } from 'lucide-react'
import { uploadToCloudinary, validateFile, createFilePreview, cleanupPreview } from '../utils/cloudinary'
import toast from 'react-hot-toast'

const CloudinaryUpload = ({ 
  type = 'image', 
  onUploadSuccess, 
  onUploadError,
  accept,
  maxSize,
  className = '',
  buttonText,
  showPreview = true,
  currentUrl = '',
  disabled = false
}) => {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentUrl)
  const fileInputRef = useRef(null)

  const getAcceptTypes = () => {
    if (accept) return accept
    
    switch (type) {
      case 'image':
        return 'image/*'
      case 'video':
        return 'video/*'
      case 'document':
      case 'cv':
        return '.pdf,.doc,.docx'
      default:
        return '*/*'
    }
  }

  const getMaxSize = () => {
    if (maxSize) return maxSize
    
    switch (type) {
      case 'image':
        return 10 * 1024 * 1024 // 10MB
      case 'video':
        return 100 * 1024 * 1024 // 100MB
      case 'document':
      case 'cv':
        return 50 * 1024 * 1024 // 50MB
      default:
        return 50 * 1024 * 1024
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'image':
        return <Image className="w-5 h-5" />
      case 'video':
        return <Video className="w-5 h-5" />
      case 'document':
      case 'cv':
        return <FileText className="w-5 h-5" />
      default:
        return <Upload className="w-5 h-5" />
    }
  }

  const getButtonText = () => {
    if (buttonText) return buttonText
    
    switch (type) {
      case 'image':
        return 'Upload Image'
      case 'video':
        return 'Upload Video'
      case 'document':
        return 'Upload Document'
      case 'cv':
        return 'Upload CV'
      default:
        return 'Upload File'
    }
  }

  const handleFileSelect = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file
    const validation = validateFile(file, {
      maxSize: getMaxSize(),
      allowedTypes: [getAcceptTypes()]
    })

    if (!validation.isValid) {
      toast.error(validation.errors.join(', '))
      return
    }

    // Create preview for images
    if (showPreview && file.type.startsWith('image/')) {
      const previewUrl = createFilePreview(file)
      setPreview(previewUrl)
    }

    try {
      setUploading(true)
      const result = await uploadToCloudinary(file, type)
      
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully!`)
      
      // Update preview with Cloudinary URL
      if (showPreview) {
        setPreview(result.url)
      }
      
      if (onUploadSuccess) {
        onUploadSuccess(result)
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error(error.message || 'Upload failed')
      
      // Reset preview on error
      if (showPreview) {
        setPreview(currentUrl)
      }
      
      if (onUploadError) {
        onUploadError(error)
      }
    } finally {
      setUploading(false)
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const clearPreview = () => {
    if (preview && preview.startsWith('blob:')) {
      cleanupPreview(preview)
    }
    setPreview('')
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Button */}
      <div className="flex items-center space-x-4">
        <input
          ref={fileInputRef}
          type="file"
          accept={getAcceptTypes()}
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled || uploading}
        />
        
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || uploading}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Uploading...</span>
            </>
          ) : (
            <>
              {getIcon()}
              <span>{getButtonText()}</span>
            </>
          )}
        </button>

        {preview && showPreview && (
          <button
            type="button"
            onClick={clearPreview}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            title="Clear preview"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Preview */}
      {showPreview && preview && (
        <div className="relative">
          {type === 'image' && (
            <div className="relative inline-block">
              <img
                src={preview}
                alt="Preview"
                className="max-w-xs max-h-48 rounded-lg border border-gray-200 object-contain"
                onError={() => setPreview('')}
              />
              <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
                <Check className="w-3 h-3" />
              </div>
            </div>
          )}
          
          {type === 'video' && (
            <div className="relative inline-block">
              <video
                src={preview}
                className="max-w-xs max-h-48 rounded-lg border border-gray-200"
                controls
                onError={() => setPreview('')}
              />
              <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
                <Check className="w-3 h-3" />
              </div>
            </div>
          )}
          
          {(type === 'document' || type === 'cv') && (
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200 max-w-xs">
              <FileText className="w-8 h-8 text-gray-500" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {type === 'cv' ? 'CV/Resume' : 'Document'} uploaded
                </p>
                <p className="text-xs text-gray-500">
                  Click to view
                </p>
              </div>
              <div className="bg-green-500 text-white rounded-full p-1">
                <Check className="w-3 h-3" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Upload Instructions */}
      <div className="text-xs text-gray-500">
        <p>
          Max size: {Math.round(getMaxSize() / (1024 * 1024))}MB • 
          Accepted: {getAcceptTypes()}
        </p>
      </div>
    </div>
  )
}

export default CloudinaryUpload
