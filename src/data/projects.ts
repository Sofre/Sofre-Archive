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
}

export const liveDeployments: LiveDeployment[] = [
  {
    id: '001',
    name: 'Sofre Archive',
    url: 'https://sofre-archive.vercel.app/',
    repositoryUrl: 'https://github.com/Sofre/Sofre-Archive',
  },
  {
    id: '002',
    name: 'Meerkat Leaderboard',
    url: 'https://meerkat-leaderboard.vercel.app/',
  },
  {
    id: '003',
    name: 'Buba Klub MKD',
    url: 'https://bubaklubmkd.mk/',
    repositoryUrl: 'https://github.com/Sofre/buba-club-mkd',
  },
]
