const express = require('express')
const auth = require('../middleware/auth')
const { 
  uploadImage, 
  uploadVideo, 
  uploadDocument, 
  deleteFromCloudinary,
  getOptimizedUrl,
  getResponsiveImageUrls 
} = require('../config/cloudinary')

const router = express.Router()

// @route   POST /api/upload/image
// @desc    Upload image file to Cloudinary
// @access  Private
router.post('/image', auth, (req, res) => {
  console.log('Image upload request received');
  console.log('Headers:', req.headers);
  console.log('Content-Type:', req.get('Content-Type'));
  
  uploadImage.single('image')(req, res, (err) => {
    if (err) {
      console.error('Multer/Cloudinary error:', err);
      return res.status(400).json({ 
        message: err.message || 'Upload failed',
        error: err.toString()
      });
    }

    try {
      if (!req.file) {
        console.log('No file in request');
        return res.status(400).json({ message: 'No file uploaded' });
      }

      console.log('File uploaded successfully:', req.file);

      // Get optimized URL and responsive versions
      const optimizedUrl = getOptimizedUrl(req.file.public_id)
      const responsiveUrls = getResponsiveImageUrls(req.file.public_id)

      res.json({
        message: 'Image uploaded successfully',
        url: req.file.path, // Cloudinary URL
        optimizedUrl,
        responsiveUrls,
        publicId: req.file.public_id,
        filename: req.file.filename,
        originalName: req.file.originalname,
        format: req.file.format,
        width: req.file.width,
        height: req.file.height,
        bytes: req.file.bytes
      });
    } catch (error) {
      console.error('Image upload processing error:', error);
      res.status(500).json({ 
        message: 'Server error during image upload',
        error: error.message
      });
    }
  });
});

// @route   POST /api/upload/video
// @desc    Upload video file to Cloudinary
// @access  Private
router.post('/video', auth, uploadVideo.single('video'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    res.json({
      message: 'Video uploaded successfully',
      url: req.file.path, // Cloudinary URL
      publicId: req.file.public_id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      format: req.file.format,
      duration: req.file.duration,
      width: req.file.width,
      height: req.file.height,
      bytes: req.file.bytes
    });
  } catch (error) {
    console.error('Video upload error:', error);
    res.status(500).json({ message: 'Server error during video upload' });
  }
});

// @route   POST /api/upload/document
// @desc    Upload document/PDF file to Cloudinary
// @access  Private
router.post('/document', auth, uploadDocument.single('document'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    res.json({
      message: 'Document uploaded successfully',
      url: req.file.path, // Cloudinary URL
      publicId: req.file.public_id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      format: req.file.format,
      bytes: req.file.bytes
    });
  } catch (error) {
    console.error('Document upload error:', error);
    res.status(500).json({ message: 'Server error during document upload' });
  }
});

// @route   POST /api/upload/cv
// @desc    Upload CV/Resume PDF file to Cloudinary
// @access  Private
router.post('/cv', auth, uploadDocument.single('cv'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    res.json({
      message: 'CV uploaded successfully',
      url: req.file.path, // Cloudinary URL
      publicId: req.file.public_id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      format: req.file.format,
      bytes: req.file.bytes
    });
  } catch (error) {
    console.error('CV upload error:', error);
    res.status(500).json({ message: 'Server error during CV upload' });
  }
});

// @route   POST /api/upload/multiple
// @desc    Upload multiple image files to Cloudinary
// @access  Private
router.post('/multiple', auth, uploadImage.array('images', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const files = req.files.map(file => ({
      url: file.path,
      optimizedUrl: getOptimizedUrl(file.public_id),
      responsiveUrls: getResponsiveImageUrls(file.public_id),
      publicId: file.public_id,
      filename: file.filename,
      originalName: file.originalname,
      format: file.format,
      width: file.width,
      height: file.height,
      bytes: file.bytes
    }));

    res.json({
      message: 'Files uploaded successfully',
      files: files
    });
  } catch (error) {
    console.error('Multiple upload error:', error);
    res.status(500).json({ message: 'Server error during multiple file upload' });
  }
});

// @route   DELETE /api/upload/:publicId
// @desc    Delete file from Cloudinary
// @access  Private
router.delete('/:publicId', auth, async (req, res) => {
  try {
    const publicId = req.params.publicId;
    const resourceType = req.query.type || 'image'; // image, video, raw

    const result = await deleteFromCloudinary(publicId, resourceType);
    
    if (result.result === 'ok') {
      res.json({ message: 'File deleted successfully', result });
    } else {
      res.status(404).json({ message: 'File not found or already deleted' });
    }
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Server error during file deletion' });
  }
});

// @route   GET /api/upload/optimize/:publicId
// @desc    Get optimized URL for existing Cloudinary asset
// @access  Public
router.get('/optimize/:publicId', (req, res) => {
  try {
    const publicId = req.params.publicId;
    const options = req.query; // Allow passing optimization options as query params

    const optimizedUrl = getOptimizedUrl(publicId, options);
    const responsiveUrls = getResponsiveImageUrls(publicId);

    res.json({
      optimizedUrl,
      responsiveUrls,
      publicId
    });
  } catch (error) {
    console.error('Optimization error:', error);
    res.status(500).json({ message: 'Server error during URL optimization' });
  }
});

// Error handling middleware for multer errors
router.use((error, req, res, next) => {
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large' });
  }
  
  if (error.message.includes('Invalid file type')) {
    return res.status(400).json({ message: error.message });
  }
  
  console.error('Upload middleware error:', error);
  res.status(500).json({ message: 'Upload error occurred' });
});

module.exports = router;
