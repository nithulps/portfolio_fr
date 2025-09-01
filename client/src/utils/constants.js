export const API_BASE_URL = '/api'

export const ROUTES = {
  HOME: '/',
  PROJECTS: '/projects',
  ABOUT: '/about',
  CONTACT: '/contact',
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_PROJECTS: '/admin/projects',
  ADMIN_SKILLS: '/admin/skills',
  ADMIN_EXPERIENCE: '/admin/experience',
  ADMIN_PROFILE: '/admin/profile'
}

export const PROJECT_CATEGORIES = [
  { value: 'web', label: 'Web Application' },
  { value: 'mobile', label: 'Mobile App' },
  { value: 'desktop', label: 'Desktop App' },
  { value: 'other', label: 'Other' }
]

export const PROJECT_STATUSES = [
  { value: 'completed', label: 'Completed', color: 'green' },
  { value: 'in-progress', label: 'In Progress', color: 'yellow' },
  { value: 'planned', label: 'Planned', color: 'gray' }
]

export const SKILL_CATEGORIES = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'database', label: 'Database' },
  { value: 'tools', label: 'Tools & Others' },
  { value: 'other', label: 'Other' }
]
