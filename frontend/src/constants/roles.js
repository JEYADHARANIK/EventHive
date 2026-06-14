export const ROLES = {
  STUDENT: 'student',
  ORGANIZER: 'organizer',
  ADMIN: 'admin',
}

export const PUBLIC_ROLES = [
  {
    value: ROLES.STUDENT,
    label: 'Student',
    description: 'Discover Events · Register for Events · Download Tickets',
  },
  {
    value: ROLES.ORGANIZER,
    label: 'Organizer',
    description: 'Create Events · Manage Attendees · View Analytics',
  },
]
