export const eventCategories = [
  'Technical',
  'Workshop',
  'Hackathon',
  'Career',
  'Startup',
  'Cultural',
]

export const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'popular', label: 'Popular' },
  { value: 'upcoming', label: 'Upcoming' },
]

export const dummyEvents = [
  {
    id: 'evt-001',
    name: 'BuildX Tech Summit',
    category: 'Technical',
    date: '2026-07-18',
    time: '10:00 AM',
    venue: 'Innovation Hall, City Campus',
    seats: 120,
    organizer: 'EventHive Tech Club',
    popularity: 98,
    createdAt: '2026-06-10',
    description:
      'A flagship technical summit bringing together students, mentors, and industry experts for hands-on sessions and inspiring talks.',
    speaker: 'Dr. Ananya Rao · CTO, CloudNova',
    agenda: [
      '09:30 AM · Check-in and networking',
      '10:30 AM · Opening keynote',
      '12:00 PM · Hands-on technical sessions',
      '03:00 PM · Panel discussion and Q&A',
    ],
    banner:
      'linear-gradient(135deg, rgba(56,189,248,0.95), rgba(99,102,241,0.9), rgba(15,23,42,0.95))',
  },
  {
    id: 'evt-002',
    name: 'Design Sprint Workshop',
    category: 'Workshop',
    date: '2026-07-09',
    time: '02:00 PM',
    venue: 'Creative Studio 2',
    seats: 48,
    organizer: 'Design Circle',
    popularity: 82,
    createdAt: '2026-06-12',
    description:
      'A practical workshop focused on product thinking, interface design, and collaborative prototyping for modern teams.',
    speaker: 'Priya Menon · Senior Product Designer',
    agenda: [
      '01:30 PM · Registration and seating',
      '02:00 PM · Design systems overview',
      '03:15 PM · Live prototyping walkthrough',
      '04:30 PM · Feedback clinic',
    ],
    banner:
      'linear-gradient(135deg, rgba(34,197,94,0.92), rgba(14,165,233,0.88), rgba(15,23,42,0.95))',
  },
  {
    id: 'evt-003',
    name: 'Midnight Hackathon',
    category: 'Hackathon',
    date: '2026-07-26',
    time: '08:00 PM',
    venue: 'Main Auditorium',
    seats: 200,
    organizer: 'CodeForge Community',
    popularity: 100,
    createdAt: '2026-06-14',
    description:
      'A high-energy overnight hackathon where developers build real solutions, pitch ideas, and compete for top prizes.',
    speaker: 'Arjun Iyer · Founder, DevSprint Labs',
    agenda: [
      '07:00 PM · Team check-in',
      '08:00 PM · Problem statement reveal',
      '10:00 PM · Mentoring round one',
      '07:30 AM · Final demos and judging',
    ],
    banner:
      'linear-gradient(135deg, rgba(249,115,22,0.95), rgba(168,85,247,0.9), rgba(15,23,42,0.95))',
  },
  {
    id: 'evt-004',
    name: 'Career Connect Expo',
    category: 'Career',
    date: '2026-08-02',
    time: '11:30 AM',
    venue: 'Expo Center',
    seats: 80,
    organizer: 'Placement Cell',
    popularity: 76,
    createdAt: '2026-06-08',
    description:
      'A career-focused expo connecting students with recruiters, internships, and growth opportunities.',
    speaker: 'Meera Kapoor · Head of Talent Acquisition',
    agenda: [
      '10:00 AM · Opening and recruiter intro',
      '11:00 AM · Resume review sessions',
      '01:00 PM · Campus interviews',
      '03:30 PM · Career guidance panel',
    ],
    banner:
      'linear-gradient(135deg, rgba(236,72,153,0.95), rgba(59,130,246,0.9), rgba(15,23,42,0.95))',
  },
  {
    id: 'evt-005',
    name: 'Founders Meet',
    category: 'Startup',
    date: '2026-07-22',
    time: '03:30 PM',
    venue: 'Seminar Block A',
    seats: 60,
    organizer: 'Startup Guild',
    popularity: 88,
    createdAt: '2026-06-13',
    description:
      'A founder networking session for students interested in startup culture, pitching, and idea validation.',
    speaker: 'Rohan Desai · Startup Mentor',
    agenda: [
      '03:00 PM · Networking and introductions',
      '03:45 PM · Founder stories',
      '04:30 PM · Pitch practice session',
      '05:30 PM · Closing mixer',
    ],
    banner:
      'linear-gradient(135deg, rgba(20,184,166,0.95), rgba(37,99,235,0.9), rgba(15,23,42,0.95))',
  },
  {
    id: 'evt-006',
    name: 'Cultural Night Fest',
    category: 'Cultural',
    date: '2026-07-30',
    time: '06:30 PM',
    venue: 'Open Air Theatre',
    seats: 300,
    organizer: 'Student Council',
    popularity: 91,
    createdAt: '2026-06-11',
    description:
      'A vibrant cultural showcase with performances, music, and creative energy from across campus.',
    speaker: 'Aisha Khan · Cultural Program Director',
    agenda: [
      '05:00 PM · Gate opening',
      '06:00 PM · Opening performances',
      '07:15 PM · Main stage showcase',
      '09:00 PM · Awards and closing act',
    ],
    banner:
      'linear-gradient(135deg, rgba(244,63,94,0.95), rgba(234,179,8,0.9), rgba(15,23,42,0.95))',
  },
]
