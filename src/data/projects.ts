export type Deployment = {
  id: string
  code: string
  title: string
  subtitle: string
  objective: string
  architecture: string[]
  technologies: string[]
  implementation: string
  status: string
  features: string[]
  links: { label: string; url: string }[]
  note: string
}

export const deployments: Deployment[] = [
  {
    id: '001',
    code: 'MACSWC',
    title: 'Multi Agent AI Conflict Simulation with Safety Constraints',
    subtitle: 'Decision-support simulation using autonomous agents and deterministic validation',
    objective:
      'Model geopolitical tensions, coalition dynamics, and crisis scenarios with autonomous country agents constrained by validated rules and safety boundaries.',
    architecture: ['Country Agents', 'Secretary/Board Agents', 'LLM Proposal Layer', 'Validation Engine', 'Simulation State'],
    technologies: ['Python', 'LLMs', 'Multi-Agent Systems', 'Prompt Engineering', 'Mathematical Modeling', 'Optimization'],
    implementation:
      'Designed a simulation engine where autonomous agents generate proposals that are validated against world constraints before affecting the simulation state. The system blends LLM orchestration, structured decision support, and mathematical modeling to improve control and traceability.',
    status: 'Selected for Research / Restricted',
    features: [
      'Autonomous country agents with coordinated strategic behavior',
      'Secretary and board-level validation for structural integrity',
      'Deterministic simulation engine and safety-constrained state updates',
      'LLM orchestration and prompt-driven crisis evaluation',
    ],
    links: [{ label: 'GitHub Repository', url: 'https://github.com/Sofre/MACSWC' }],
    note: 'This capstone project was selected as a research paper for IHCONCS 2026 in Zagreb. It remains restricted from public release while research continues.',
  },
  {
    id: '002',
    code: 'BUBA-CLUB',
    title: 'Buba Club MKD',
    subtitle: 'Community platform for VW Beetle enthusiasts across Macedonia',
    objective:
      'Connect VW Beetle enthusiasts across Macedonia with club news, events, and community updates.',
    implementation:
      'The source repository describes this as a full-stack, frontend-heavy web platform. Further implementation details are not recorded here.',
    architecture: [],
    technologies: [],
    status: 'Public Repository',
    features: [],
    links: [{ label: 'GitHub Repository', url: 'https://github.com/Sofre/buba-club-mkd' }],
    note: 'Project summary sourced from the public GitHub repository description.',
  },
  {
    id: '003',
    code: 'INTELIQUIZ',
    title: 'InteliQuiz Game Platform',
    subtitle: 'AI-powered gamified learning system with review and admin workflows',
    objective:
      'Create a full-stack educational platform to improve engagement, personalize practice, and integrate AI-assisted question generation with governance controls.',
    architecture: ['Frontend', 'Authentication', 'AI Retrieval Pipeline', 'Admin Review', 'Student Analytics'],
    technologies: ['Java', 'Python', ' .NET', 'JWT', 'RAG', 'Embeddings', 'Docker', 'Excel Export'],
    implementation:
      'Developed a gamified questioning system with role-based Admin/Student flows, LLM-backed retrieval and semantic matching, and review before publishing generated questions. The platform includes performance tracking, weak-area detection, and reporting features.',
    status: 'Completed Project',
    features: [
      'AI/RAG pipeline with embeddings and semantic retrieval',
      'Admin approval workflow before question activation',
      'JWT authentication and role-based user access',
      'Performance tracking, weak-area detection, and Excel export',
      'Dockerized deployment for portability',
    ],
    links: [{ label: 'GitHub Repository', url: 'https://github.com/Sofre/InteliQuizzGaming_.NET_wRAG' }],
    note: 'This was a strong integration of full-stack architecture, AI retrieval, and responsible content governance in an applied learning environment.',
  },
  {
    id: '004',
    code: 'SOFRE-ARCHIVE',
    title: 'Sofre Archive',
    subtitle: 'Interactive engineering portfolio and project archive',
    objective:
      'Present professional experience, academic work, technical projects, research interests, and contact information through an interactive archive interface.',
    architecture: ['Vue Application', 'Vite Build', 'Component System', 'Deployment Health API'],
    technologies: ['Vue', 'TypeScript', 'Vite', 'SCSS', 'Three.js'],
    implementation:
      'Built a responsive portfolio interface with archived project records, live deployment monitoring, terminal interactions, and a system-style visual presentation.',
    status: 'Live Deployment',
    features: [
      'Interactive project and personnel archive',
      'Live deployment health monitoring',
      'Responsive mechanical terminal interface',
      'Structured research and experience sections',
    ],
    links: [
      { label: 'Live Project', url: 'https://sofre-archive.vercel.app/' },
      { label: 'GitHub Repository', url: 'https://github.com/Sofre/Sofre-Archive' },
    ],
    note: 'Deployed through Vercel with a public GitHub repository.',
  },
  {
    id: '005',
    code: 'MEERKAT',
    title: 'Meerkat Leaderboard',
    subtitle: 'Live leaderboard and student performance platform',
    objective:
      'Provide a deployed leaderboard experience for tracking and presenting Meerkat Academy results.',
    architecture: ['Web Application', 'Leaderboard Interface', 'Live Deployment'],
    technologies: ['Web Development', 'Frontend Platform', 'Vercel'],
    implementation:
      'Created and deployed a focused leaderboard web application for public access and live result presentation.',
    status: 'Live Deployment',
    features: [
      'Public leaderboard interface',
      'Hosted live deployment',
      'Academy-oriented performance presentation',
    ],
    links: [{ label: 'Visit Live Project', url: 'https://meerkat-leaderboard.vercel.app/' }],
    note: 'This project is registered as a live deployment in the archive.',
  },
  {
    id: '006',
    code: 'BUBA-CLUB',
    title: 'Buba Club MKD',
    subtitle: 'Community web platform for VW Beetle enthusiasts',
    objective:
      'Provide a public community platform for club news, events, and VW Beetle enthusiast updates across Macedonia.',
    architecture: ['Community Website', 'Public Frontend', 'Content Platform'],
    technologies: ['Web Development', 'Vercel', 'Community Platform'],
    implementation:
      'Maintained and deployed a public community website for club activities and enthusiast information.',
    status: 'Live Deployment',
    features: [
      'Community news and event presentation',
      'Public live website',
      'Macedonian VW enthusiast focus',
    ],
    links: [
      { label: 'Visit Live Project', url: 'https://bubaklubmkd.mk/' },
      { label: 'GitHub Repository', url: 'https://github.com/Sofre/buba-club-mkd' },
    ],
    note: 'Public live deployment registered under technical NDA.',
  },
]

export type LiveDeployment = {
  id: string
  name: string
  url: string
  category?: string
  description?: string
  missionBrief?: string
  technologies?: string[]
  deploymentDate?: string
  repositoryUrl?: string
  deploymentSite?: string
  sslStatus?: string
}

export const liveDeployments: LiveDeployment[] = [
  {
    id: '001',
    name: 'Sofre Archive',
    url: 'https://sofre-archive.vercel.app/',
    repositoryUrl: 'https://github.com/Sofre/Sofre-Archive',
    deploymentSite: 'Vercel',
    sslStatus: 'Valid HTTPS',
  },
  {
    id: '002',
    name: 'Meerkat Leaderboard',
    url: 'https://meerkat-leaderboard.vercel.app/',
    deploymentSite: 'Vercel',
    sslStatus: 'Valid HTTPS',
  },
  {
    id: '003',
    name: 'Buba Klub MKD',
    url: 'https://bubaklubmkd.mk/',
    repositoryUrl: 'https://github.com/Sofre/buba-club-mkd',
    deploymentSite: 'Technical NDA',
    sslStatus: 'Valid HTTPS',
  },
]
