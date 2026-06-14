import {
  CalendarDays,
  QrCode,
  BarChart3,
  ShieldCheck,
  Users,
  Ticket,
  Sparkles,
  ClipboardList,
  Megaphone,
} from 'lucide-react'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Login', href: '#cta' },
  { label: 'Sign Up', href: '#cta' },
]

export const featureCards = [
  {
    icon: Sparkles,
    title: 'Event Discovery',
    description: 'Find workshops, hackathons, seminars, and conferences.',
  },
  {
    icon: Ticket,
    title: 'Easy Registration',
    description: 'Register for events in a few clicks.',
  },
  {
    icon: ClipboardList,
    title: 'Organizer Dashboard',
    description: 'Create and manage events efficiently.',
  },
  {
    icon: QrCode,
    title: 'QR Ticket Verification',
    description: 'Fast and secure attendance tracking.',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'View registrations and event performance.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Based Access',
    description: 'Separate experiences for Students, Organizers, and Admins.',
  },
]

export const userTypes = [
  {
    title: 'Students',
    icon: Users,
    points: ['Browse Events', 'Register Events', 'View Tickets'],
  },
  {
    title: 'Organizers',
    icon: CalendarDays,
    points: ['Create Events', 'Manage Attendees', 'Track Registrations'],
  },
  {
    title: 'Admins',
    icon: Megaphone,
    points: ['Manage Platform', 'Manage Users', 'View Analytics'],
  },
]
