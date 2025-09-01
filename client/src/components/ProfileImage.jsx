import { useState, useEffect } from 'react'
import { User } from 'lucide-react'
import { useProfile } from '../context/ProfileContext'

const ProfileImage = ({ 
  size = 'md', 
  className = '', 
  showFallback = true,
  onClick = null 
}) => {
  const { userProfile, loading } = useProfile()

  // Size configurations
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
    '2xl': 'w-20 h-20',
    '3xl': 'w-24 h-24'
  }

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
    '2xl': 'w-10 h-10',
    '3xl': 'w-12 h-12'
  }

  // Generate initials from name
  const getInitials = (name) => {
    if (!name) return 'U'
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (loading) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gray-200 animate-pulse ${className}`} />
    )
  }

  const containerClasses = `
    ${sizeClasses[size]} 
    rounded-full 
    overflow-hidden 
    ${onClick ? 'cursor-pointer hover:ring-2 hover:ring-primary-500 hover:ring-offset-2 transition-all' : ''}
    ${className}
  `

  const profileImage = userProfile?.profileImage
  const userName = userProfile?.name || userProfile?.email || ''

  if (profileImage) {
    return (
      <div className={containerClasses} onClick={onClick}>
        <img
          src={profileImage}
          alt={userName}
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        {/* Fallback element (hidden by default) */}
        <div 
          className="w-full h-full bg-primary-100 text-primary-700 flex items-center justify-center font-medium text-sm"
          style={{ display: 'none' }}
        >
          {getInitials(userName)}
        </div>
      </div>
    )
  }

  if (showFallback) {
    return (
      <div className={containerClasses} onClick={onClick}>
        {userName ? (
          <div className="w-full h-full bg-primary-100 text-primary-700 flex items-center justify-center font-medium text-sm">
            {getInitials(userName)}
          </div>
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <User className={`${iconSizes[size]} text-gray-400`} />
          </div>
        )}
      </div>
    )
  }

  return null
}

export default ProfileImage
