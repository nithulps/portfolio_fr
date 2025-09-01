import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const ProfileContext = createContext()

export const useProfile = () => {
  const context = useContext(ProfileContext)
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider')
  }
  return context
}

export const ProfileProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      const response = await axios.get('/api/profile', {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      setUserProfile(response.data)
    } catch (error) {
      console.error('Error fetching user profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateProfileImage = (imageUrl, publicId) => {
    setUserProfile(prev => ({
      ...prev,
      profileImage: imageUrl,
      profileImagePublicId: publicId
    }))
  }

  const updateProfile = (updatedData) => {
    setUserProfile(prev => ({
      ...prev,
      ...updatedData
    }))
  }

  const refreshProfile = () => {
    fetchUserProfile()
  }

  const value = {
    userProfile,
    loading,
    updateProfileImage,
    updateProfile,
    refreshProfile
  }

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  )
}

export default ProfileContext
