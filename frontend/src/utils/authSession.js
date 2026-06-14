export const DASHBOARD_PATHS = {
  student: '/student/dashboard',
  organizer: '/organizer/dashboard',
  admin: '/admin/dashboard',
}

export function storeAuthSession({ token, user, rememberMe }) {
  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem('eventhive_token', token)
  storage.setItem('eventhive_user', JSON.stringify(user))
}

export function getDashboardPath(role) {
  return DASHBOARD_PATHS[role] || '/dashboard'
}
