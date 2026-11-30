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
    subtitle: 'LLM-driven multi-agent conflict simulation with deterministic validation',
    objective:
      'Simulate geopolitical tensions, coalition dynamics, and crisis scenarios with autonomous country agents, while validating proposed actions against predefined world constraints.',
    architecture: [
      'Autonomous Country Agents',
      'Secretary and Board Agents',
      'LLM Proposal Layer',
      'Deterministic Simulation Engine',
      'World-Constraint Validation',
      'Cloud and Local Model Router',
    ],
    technologies: [
      'Python',
      'LLMs',
      'Multi-Agent Systems',
      'Ollama',
      'Cloud/Local Model Routing',
      'Prompt Engineering',
      'Token Usage Tracking',
    ],
    implementation:
      'Designed autonomous country agents with Secretary and Board-level agents for structural validation and strategic evaluation. Built a deterministic simulation engine that checks LLM-generated actions against predefined world constraints before they affect simulation state. Implemented model routing between cloud-hosted models and local Ollama models, detailed execution modes, and token-spending tracking.',
    status: 'Completed Project / IHCONCS 2026 Research Paper',
    features: [
      'Autonomous country agents with Secretary and Board-level structural validation and strategic evaluation',
      'Deterministic simulation engine with constraint checks before state updates',
      'Routing between cloud-hosted and local Ollama models',
      'Detailed execution modes and token-spending tracking',
    ],
    links: [{ label: 'GitHub Repository', url: 'https://github.com/Sofre/MACSWC' }],
    note: 'Authored as a research paper for the IHCONCS 2026 Conference in Zagreb. The source remains restricted from public release.',
  },
  {
    id: '002',
    code: 'BUBA-CLUB',
    title: 'Buba Club MKD — Web Platform for the VW Beetle Club of North Macedonia',
    subtitle: 'Official website of the Retro Classic Beetle Club North Macedonia',
    objective:
      'Develop and maintain the official website for the Retro Classic Beetle Club North Macedonia, including its news, events, and growing photo collection.',
    architecture: [
      'Vue 3 and Vite Frontend',
      'NestJS Backend',
      'Cloud Object Storage',
      'On-Demand Image Delivery',
      'SMTP Email',
      'Cloudflare Bot Protection',
    ],
    implementation:
      'Built a Vue 3 and Vite frontend with a NestJS backend. Implemented an image-delivery layer over cloud object storage with compression, thumbnail, medium, and high-resolution variants, lazy loading, and on-demand delivery to reduce bandwidth and storage costs. The system supports adding club photos over time, and its maintenance process is documented for future developers. Configured SMTP for email delivery and Cloudflare protection against bot spam.',
    technologies: [
      'Vue 3',
      'Vite',
      'NestJS',
      'Cloud Object Storage',
      'Image Compression and Resizing',
      'Lazy Loading',
      'SMTP',
      'Cloudflare',
    ],
    status: 'Completed and Deployed',
    features: [
      'Official club website for the Retro Classic Beetle Club North Macedonia',
      'Responsive Vue 3 and Vite frontend with a NestJS backend',
      'Compressed thumbnails and selectable medium/high-resolution images',
      'Lazy and on-demand image delivery for bandwidth efficiency',
      'SMTP email delivery and Cloudflare bot-spam protection',
      'Documented image pipeline for future maintainers',
    ],
    links: [
      { label: 'Live Website', url: 'https://bubaklubmkd.mk/' },
      { label: 'GitHub Repository', url: 'https://github.com/Sofre/buba-club-mkd' },
    ],
    note: 'Completed and deployed at bubaklubmkd.mk. The image-delivery workflow is documented to support ongoing maintenance and future photo additions.',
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
    code: 'SOFRE-SPACE',
    title: 'Sofre Space',
    subtitle: 'Interactive engineering portfolio and project space',
    objective:
      'Present professional experience, academic work, technical projects, research interests, and contact information through an interactive space interface.',
    architecture: ['Vue Application', 'Vite Build', 'Component System', 'Deployment Health API'],
    technologies: ['Vue', 'TypeScript', 'Vite', 'SCSS', 'Three.js'],
    implementation:
      'Built a responsive portfolio interface with project records, live deployment monitoring, terminal interactions, and a system-style visual presentation.',
    status: 'Live Deployment',
    features: [
      'Interactive project and personnel hub',
      'Live deployment health monitoring',
      'Responsive mechanical terminal interface',
      'Structured research and experience sections',
    ],
    links: [
      { label: 'Live Project', url: 'https://sofre.space/' },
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
    note: 'This project is registered as a live deployment in the space.',
  },
  {
    id: '006',
    code: 'BUBA-CLUB',
    title: 'Buba Club MKD',
    subtitle: 'Completed and deployed website for the Retro Classic Beetle Club North Macedonia',
    objective:
      'Provide a public community platform for club news, events, and VW Beetle enthusiast updates across Macedonia.',
    architecture: ['Community Website', 'Public Frontend', 'Content Platform'],
    technologies: ['Web Development', 'Vercel', 'Community Platform'],
    implementation:
      'Maintained and deployed a public community website for club activities and enthusiast information.',
    status: 'Completed and Deployed',
    features: [
      'Community news and event presentation',
      'Public live website',
      'Macedonian VW enthusiast focus',
    ],
    links: [
      { label: 'Visit Live Project', url: 'https://bubaklubmkd.mk/' },
      { label: 'GitHub Repository', url: 'https://github.com/Sofre/buba-club-mkd' },
    ],
    note: 'Live deployment at bubaklubmkd.mk.',
  },
]

export type LiveDeployment = {
  id: string
  name: string
  url: string
  seoConfigured: boolean
  category?: string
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
    name: 'Sofre Space',
    url: 'https://sofre.space/',
    seoConfigured: true,
    repositoryUrl: 'https://github.com/Sofre/Sofre-Archive',
    deploymentSite: 'Vercel',
    sslStatus: 'Valid HTTPS',
  },
  {
    id: '002',
    name: 'Meerkat Leaderboard',
    url: 'https://meerkat-leaderboard.vercel.app/',
    seoConfigured: false,
    deploymentSite: 'Vercel',
    sslStatus: 'Valid HTTPS',
  },
  {
    id: '003',
    name: 'Buba Club MKD',
    url: 'https://bubaklubmkd.mk/',
    seoConfigured: true,
    repositoryUrl: 'https://github.com/Sofre/buba-club-mkd',
    deploymentSite: 'Technical NDA',
    sslStatus: 'Valid HTTPS',
  },
]
