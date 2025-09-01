const express = require('express')
const auth = require('../middleware/auth')
const User = require('../models/User')
const { uploadImage, deleteFromCloudinary } = require('../config/cloudinary')

const router = express.Router()

// @route   GET /api/profile
// @desc    Get current user profile
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/profile
// @desc    Update user profile
// @access  Private
router.put('/', auth, async (req, res) => {
  try {
    const { name, email } = req.body
    
    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Update fields if provided
    if (name !== undefined) user.name = name
    if (email !== undefined) user.email = email

    await user.save()
    
    // Return user without password
    const updatedUser = await User.findById(req.user.id).select('-password')
    res.json(updatedUser)
  } catch (error) {
    console.error('Update profile error:', error)
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' })
    }
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   POST /api/profile/upload-image
// @desc    Upload profile image
// @access  Private
router.post('/upload-image', auth, (req, res) => {
  console.log('Profile image upload request received')
  
  uploadImage.single('image')(req, res, async (err) => {
    if (err) {
      console.error('Profile image upload error:', err)
      return res.status(400).json({ 
        message: err.message || 'Upload failed',
        error: err.toString()
      })
    }

    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No image file uploaded' })
      }

      console.log('Profile image uploaded successfully:', req.file)

      const user = await User.findById(req.user.id)
      if (!user) {
        return res.status(404).json({ message: 'User not found' })
      }

      // Delete old profile image if exists
      if (user.profileImagePublicId) {
        try {
          await deleteFromCloudinary(user.profileImagePublicId, 'image')
          console.log('Old profile image deleted:', user.profileImagePublicId)
        } catch (deleteError) {
          console.error('Error deleting old profile image:', deleteError)
        }
      }

      // Update user with new profile image
      user.profileImage = req.file.path
      user.profileImagePublicId = req.file.public_id
      await user.save()

      res.json({
        message: 'Profile image uploaded successfully',
        profileImage: req.file.path,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          profileImage: user.profileImage,
          role: user.role
        }
      })
    } catch (error) {
      console.error('Profile image processing error:', error)
      res.status(500).json({ 
        message: 'Server error during profile image upload',
        error: error.message
      })
    }
  })
})

// @route   DELETE /api/profile/remove-image
// @desc    Remove profile image
// @access  Private
router.delete('/remove-image', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Delete image from Cloudinary if exists
    if (user.profileImagePublicId) {
      try {
        await deleteFromCloudinary(user.profileImagePublicId, 'image')
        console.log('Profile image deleted from Cloudinary:', user.profileImagePublicId)
      } catch (deleteError) {
        console.error('Error deleting profile image from Cloudinary:', deleteError)
      }
    }

    // Remove profile image from user
    user.profileImage = ''
    user.profileImagePublicId = ''
    await user.save()

    res.json({
      message: 'Profile image removed successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Remove profile image error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
