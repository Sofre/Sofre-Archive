export type CampaignRecord = {
  id: string
  title: string
  organization: string
  period: string
  domain: string
  systems: string[]
  responsibilities: string[]
  achievements: string[]
  previewUrl?: string
  logoUrl?: string
}

export const serviceHistory: CampaignRecord[] = [
  {
    id: '003',
    title: 'Backend AI Engineer',
    organization: 'FlyRank AI',
    previewUrl: 'https://flyrank.ai/',
    logoUrl: '/logos/flyrank.svg',
    period: 'October 2026 – Present',
    domain: 'AI Systems and Backend Engineering',
    systems: ['FastAPI', 'Pydantic', 'REST APIs', 'Claude', 'Prompt Optimization', 'AI Fluency'],
    responsibilities: [
      'Creating FastAPI endpoints for AI-powered backend services.',
      'Building a platform for managing and monitoring AI models and prompt-based workflows.',
    ],
    achievements: [
      'Completed several Claude coursework modules.',
      'Developed practical prompt optimization skills for reliable and effective AI interactions.',
    ],
  },
  {
    id: '002',
    title: 'Academy Instructor',
    organization: 'Meerkat Academy',
    previewUrl: 'https://skopje.meerkat.mk/',
    logoUrl: '/logos/meerkat.svg',
    period: 'September 2026 – Present',
    domain: 'Technical Education',
    systems: ['Artificial Intelligence', 'Cybersecurity', 'Game Development', 'C++', 'Programming', 'Curriculum Development'],
    responsibilities: [
      'Teach Fundamentals of AI and Cybersecurity , Game Development and lastly Programming with C++.',
      'Prepare and organize structured academy programs.',
      'Follow academy standards and maintain a 70% practical and 30% theoretical approach.',
    ],
    achievements: [
      'Received positive feedback from students.',
      'Contributed to increased academy sign-ups.',
      'Created the course curriculum: Fundamentals of AI and Cybersecurity.',
    ],
  },
  {
    id: '001',
    title: 'Automation Engineer Intern',
    organization: 'SisKon',
    previewUrl: 'https://siskon.com.mk/',
    logoUrl: '/logos/siskon.png',
    period: 'June 2025 – September 2025',
    domain: 'Industrial Automation',
    systems: ['PLC Programming', 'Ladder Logic (LAD)', 'Function Block (FBD)', 'Siemens Step 7', 'TIA Portal', 'SCADA', 'WinCC'],
    responsibilities: [
      'Gained hands-on experience with PLC programming using Ladder Logic (LAD) and Function Block (FBD).',
      'Worked with Siemens Step 7-line hardware configurations and SCADA systems.',
      'Assisted in configuring WinCC on an IPC for a SCADA system and protection setup at a substation in Elbasan, Albania.',
    ],
    achievements: [
      'Developed practical understanding of industrial control architecture, field configuration, and supervision layers.',
      'Strengthened the connection between automation logic and reliable, observable real-world system operation.',
    ],
  },
]
