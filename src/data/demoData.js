// demoData.js
// Seed data used to populate localStorage the first time the app runs.
// This gives markers/examiners a fully populated demo without needing
// to manually create accounts and listings.

export const DEMO_STUDENT = {
  id: 'user-student-demo',
  role: 'student',
  fullName: 'Aisha Patel',
  email: 'student@internlink.com',
  password: 'student123',
  university: 'Victoria University',
  degree: 'Bachelor of Information Technology',
  major: 'Cybersecurity',
  yearOfStudy: '3rd Year',
  skills: ['Cybersecurity', 'Python', 'Networking', 'Communication'],
  preferredLocation: 'Sydney',
  preferredWorkType: 'Hybrid',
  careerInterests: 'Cybersecurity, Cloud Security, Risk Analysis',
  availability: 'Immediately',
  resumeName: 'Aisha_Patel_Resume.pdf',
  profileComplete: 85
}

export const DEMO_COMPANY = {
  id: 'user-company-demo',
  role: 'company',
  companyName: 'SecureTech Australia',
  contactPerson: 'Michael Chen',
  email: 'company@internlink.com',
  password: 'company123',
  industry: 'Cybersecurity',
  location: 'Sydney',
  companySize: '50-200 employees',
  website: 'https://securetech.example.com',
  description:
    'SecureTech Australia helps businesses protect their digital infrastructure through managed security services, penetration testing and staff training.'
}

export const COMPANIES = [
  { name: 'SecureTech Australia', industry: 'Cybersecurity', location: 'Sydney' },
  { name: 'CodeWave Solutions', industry: 'Software Development', location: 'Sydney' },
  { name: 'Insight Analytics', industry: 'Data Analytics', location: 'Melbourne' },
  { name: 'CloudWorks', industry: 'Information Technology', location: 'Sydney' },
  { name: 'BrightSocial', industry: 'Marketing', location: 'Brisbane' }
]

export const INTERNSHIPS = [
  {
    id: 'int-001',
    title: 'Cybersecurity Intern',
    company: 'SecureTech Australia',
    location: 'Sydney',
    workType: 'Hybrid',
    category: 'Cybersecurity',
    duration: '12 weeks',
    paid: true,
    stipend: 900,
    positions: 2,
    deadline: '2026-09-15',
    requiredSkills: ['Cybersecurity', 'Python', 'Networking'],
    description:
      'Join our security operations team to help monitor threats, assist with vulnerability assessments and learn how a real-world SOC operates.',
    responsibilities: [
      'Assist with daily security monitoring and alert triage',
      'Support vulnerability scanning and reporting',
      'Help document incident response procedures',
      'Participate in security awareness training sessions'
    ],
    requirements: [
      'Currently studying IT, Cybersecurity or related degree',
      'Basic understanding of networking concepts',
      'Willingness to learn security tools and frameworks'
    ],
    listingType: 'Featured',
    postedDate: '2026-06-01',
    status: 'Active'
  },
  {
    id: 'int-002',
    title: 'Software Developer Intern',
    company: 'CodeWave Solutions',
    location: 'Sydney',
    workType: 'Remote',
    category: 'Software Development',
    duration: '16 weeks',
    paid: true,
    stipend: 800,
    positions: 3,
    deadline: '2026-08-30',
    requiredSkills: ['React', 'JavaScript', 'Git'],
    description:
      'Work alongside our engineering team building customer-facing features for our SaaS product using modern web technologies.',
    responsibilities: [
      'Build and test UI components in React',
      'Fix bugs and improve performance',
      'Participate in code reviews and daily stand-ups',
      'Collaborate with designers on new features'
    ],
    requirements: [
      'Familiarity with React and JavaScript fundamentals',
      'Basic Git and version control knowledge',
      'Good problem-solving skills'
    ],
    listingType: 'Basic',
    postedDate: '2026-06-05',
    status: 'Active'
  },
  {
    id: 'int-003',
    title: 'Data Analyst Intern',
    company: 'Insight Analytics',
    location: 'Melbourne',
    workType: 'Hybrid',
    category: 'Data Analytics',
    duration: '12 weeks',
    paid: true,
    stipend: 750,
    positions: 2,
    deadline: '2026-09-01',
    requiredSkills: ['SQL', 'Excel', 'Python'],
    description:
      'Help our analytics team clean, analyse and visualise client data to support business decision-making.',
    responsibilities: [
      'Clean and organise raw datasets',
      'Build dashboards and reports',
      'Support ad-hoc data analysis requests',
      'Present findings to the analytics team'
    ],
    requirements: [
      'Studying Data Analytics, IT or related field',
      'Understanding of SQL and spreadsheet tools',
      'Basic Python skills preferred'
    ],
    listingType: 'Premium',
    postedDate: '2026-05-20',
    status: 'Active'
  },
  {
    id: 'int-004',
    title: 'IT Support Intern',
    company: 'CloudWorks',
    location: 'Sydney',
    workType: 'On-site',
    category: 'Information Technology',
    duration: '10 weeks',
    paid: false,
    stipend: 0,
    positions: 2,
    deadline: '2026-08-20',
    requiredSkills: ['Troubleshooting', 'Windows', 'Customer Support'],
    description:
      'Support our internal IT helpdesk, assisting staff with hardware, software and account issues.',
    responsibilities: [
      'Respond to helpdesk tickets',
      'Set up new staff workstations',
      'Maintain IT asset records',
      'Escalate complex issues to senior technicians'
    ],
    requirements: [
      'Basic troubleshooting knowledge',
      'Friendly, customer-focused attitude',
      'Available to work on-site'
    ],
    listingType: 'Basic',
    postedDate: '2026-06-10',
    status: 'Active'
  },
  {
    id: 'int-005',
    title: 'Marketing Intern',
    company: 'BrightSocial',
    location: 'Brisbane',
    workType: 'Remote',
    category: 'Marketing',
    duration: '8 weeks',
    paid: false,
    stipend: 0,
    positions: 3,
    deadline: '2026-08-10',
    requiredSkills: ['Social Media', 'Canva', 'Communication'],
    description:
      'Assist our social media team with content creation, scheduling and campaign performance tracking.',
    responsibilities: [
      'Create graphics and short-form content',
      'Schedule posts across social platforms',
      'Track engagement metrics',
      'Support influencer outreach campaigns'
    ],
    requirements: [
      'Interest in social media and digital marketing',
      'Basic design skills (Canva or similar)',
      'Strong written communication'
    ],
    listingType: 'Basic',
    postedDate: '2026-06-08',
    status: 'Active'
  },
  {
    id: 'int-006',
    title: 'Business Analyst Intern',
    company: 'FutureOps',
    location: 'Sydney',
    workType: 'Hybrid',
    category: 'Business',
    duration: '12 weeks',
    paid: true,
    stipend: 700,
    positions: 1,
    deadline: '2026-09-05',
    requiredSkills: ['Research', 'Excel', 'Documentation'],
    description:
      'Support our operations team with process research, documentation and reporting for internal projects.',
    responsibilities: [
      'Research industry trends and competitors',
      'Prepare process documentation',
      'Assist with reporting and Excel modelling',
      'Support project coordination tasks'
    ],
    requirements: [
      'Studying Business, Commerce or related degree',
      'Strong Excel and documentation skills',
      'Detail-oriented and organised'
    ],
    listingType: 'Basic',
    postedDate: '2026-06-02',
    status: 'Active'
  },
  {
    id: 'int-007',
    title: 'UI/UX Design Intern',
    company: 'PixelNest',
    location: 'Melbourne',
    workType: 'Remote',
    category: 'Design',
    duration: '10 weeks',
    paid: true,
    stipend: 650,
    positions: 2,
    deadline: '2026-08-25',
    requiredSkills: ['Figma', 'Wireframing', 'User Research'],
    description:
      'Join our design team to create wireframes, prototypes and support user research for client projects.',
    responsibilities: [
      'Create wireframes and prototypes in Figma',
      'Support user research and testing sessions',
      'Contribute to the design system',
      'Present design concepts to the team'
    ],
    requirements: [
      'Studying Design, HCI or related field',
      'Portfolio demonstrating design fundamentals',
      'Familiarity with Figma'
    ],
    listingType: 'Featured',
    postedDate: '2026-06-04',
    status: 'Active'
  },
  {
    id: 'int-008',
    title: 'Finance Intern',
    company: 'GrowthEdge',
    location: 'Sydney',
    workType: 'On-site',
    category: 'Finance',
    duration: '12 weeks',
    paid: true,
    stipend: 700,
    positions: 1,
    deadline: '2026-09-10',
    requiredSkills: ['Excel', 'Accounting', 'Reporting'],
    description:
      'Support the finance team with bookkeeping, reporting and financial analysis tasks.',
    responsibilities: [
      'Assist with accounts payable/receivable',
      'Prepare financial reports and summaries',
      'Support budget tracking',
      'Help reconcile monthly statements'
    ],
    requirements: [
      'Studying Accounting, Finance or Commerce',
      'Strong Excel skills',
      'High attention to detail'
    ],
    listingType: 'Basic',
    postedDate: '2026-06-07',
    status: 'Active'
  }
]

export const DEMO_APPLICATIONS = [
  {
    id: 'APP-2026-001',
    internshipId: 'int-001',
    studentId: 'user-student-demo',
    studentName: 'Aisha Patel',
    studentEmail: 'student@internlink.com',
    coverLetter:
      'I am very interested in this cybersecurity role as it aligns closely with my studies and career goals.',
    availabilityDate: '2026-08-01',
    resumeName: 'Aisha_Patel_Resume.pdf',
    dateApplied: '2026-06-15',
    matchScore: 86,
    status: 'Shortlisted'
  },
  {
    id: 'APP-2026-002',
    internshipId: 'int-003',
    studentId: 'user-student-demo',
    studentName: 'Aisha Patel',
    studentEmail: 'student@internlink.com',
    coverLetter: 'I would love to bring my Python and SQL skills to your analytics team.',
    availabilityDate: '2026-08-15',
    resumeName: 'Aisha_Patel_Resume.pdf',
    dateApplied: '2026-06-18',
    matchScore: 58,
    status: 'Under Review'
  }
]

export const DEMO_INVOICE = {
  id: 'inv-demo-001',
  invoiceNumber: 'IL-2026-001',
  companyId: 'user-company-demo',
  companyName: 'SecureTech Australia',
  plan: 'Featured Listing',
  subtotal: 49,
  gst: 4.9,
  total: 53.9,
  date: '2026-06-01',
  status: 'PAID',
  paymentMethod: 'Demo Credit Card'
}

export const TESTIMONIALS = [
  {
    name: 'Priya Nair',
    role: 'IT Student, Deakin University',
    quote:
      'InternLink made it so much easier to find internships that actually matched my skills instead of scrolling through irrelevant listings.'
  },
  {
    name: 'James O\u2019Connor',
    role: 'HR Manager, CodeWave Solutions',
    quote:
      'We filled two intern positions within two weeks. The applicant tracking made shortlisting simple.'
  },
  {
    name: 'Tran Le',
    role: 'Business Student, RMIT',
    quote:
      'The match score gave me confidence about which roles were worth applying for. It saved me a lot of time.'
  }
]

export const CATEGORIES = [
  'Information Technology',
  'Cybersecurity',
  'Software Development',
  'Data Analytics',
  'Business',
  'Marketing',
  'Finance',
  'Design'
]

export const LOCATIONS = ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Remote']
export const WORK_TYPES = ['On-site', 'Remote', 'Hybrid']
