export interface ExperienceLink {
  text: string
  url: string
}

export interface ExperienceVideo {
  title: string
  youtubeId?: string
  videoUrl?: string
  description?: string
}

export interface Experience {
  id: string
  title: string
  company: string
  startYear: number
  endYear: number | null
  duration: string
  description: string[]
  achievements?: string[]
  type: 'founder' | 'freelance' | 'lead_po' | 'pm' | 'lead_ba' | 'consultant' | 'integrations'
  color: string
  companyUrl?: string
  logo?: string
  links?: ExperienceLink[]
  videos?: ExperienceVideo[]
}

export const experiences: Experience[] = [
  {
    id: 'planhat',
    title: 'Integrations Specialist',
    company: 'Planhat',
    startYear: 2026,
    endYear: null,
    duration: '2026 - now',
    type: 'integrations',
    color: '#0ea5e9',
    logo: '/experienceicons/planhat.png',
    description: [
      'Planhat is an Agentic Customer Platform (CRM/CSP) used by leading SaaS and enterprise companies to run customer success and revenue operations',
      'Clients run Planhat inside a wide SaaS ecosystem (HubSpot, Salesforce, Snowflake, BigQuery, Zendesk, Intercom, Pendo, and more), which adds complexity to their data flows',
      'Manage integration issues between Planhat and this ecosystem so client data keeps syncing correctly',
      'Built a proactive error-monitoring tool that catches data errors before clients raise them, saving dozens of tickets',
      'Built an AI Formulas Builder that lets support configure automations without engineering, saving hundreds of engineering hours per month',
    ],
    companyUrl: 'https://www.planhat.com/',
  },
  {
    id: 'myproduct',
    title: 'Startup Founder',
    company: 'priroda.tech',
    startYear: 2025,
    endYear: null,
    duration: '2025 - now',
    type: 'founder',
    color: '#10b981',
    logo: '/experienceicons/priroda.png',
    description: [
      'Management software for independent flower shops in Spain and Europe: iPad + web',
      'Live on the App Store with paying shops in production; self-serve signup, flat subscription',
      'AI that books supplier delivery notes from a photo; runs inside ChatGPT and Claude (81 actions)',
      'Built solo end to end: product, FastAPI + Supabase + React stack, multilingual site and films',
    ],
  },
  {
    id: 'professormadrid',
    title: 'Product Founder',
    company: 'Professor Madrid',
    startYear: 2026,
    endYear: null,
    duration: '2026 - now',
    type: 'founder',
    color: '#fbbf24',
    logo: '/experienceicons/professormadrid.png',
    description: [
      'AI Spanish tutor for iOS, built solo. Live on the App Store with 5 paying customers in the first 6 months',
    ],
    companyUrl: 'https://professormadrid.com',
  },
  {
    id: 'freelance',
    title: 'Freelance Product Builder',
    company: 'Outsourcing of IT Development & Product Management',
    startYear: 2024,
    endYear: null,
    duration: '2024 - now',
    type: 'freelance',
    color: '#8b5cf6',
    logo: '/experienceicons/freelance.png',
    description: [
      'Several assignments for different clients',
    ],
    links: [
      { text: 'ScrumLaunch', url: 'https://www.scrumlaunch.com/' },
      { text: 'Blackthorn Vision', url: 'https://blackthorn-vision.com/' },
      { text: 'Kingmaker', url: 'http://kingmaker.com' },
      { text: 'SignalSpot.io', url: 'https://www.signalfocus.io' },
      { text: 'Tribute Technologies', url: 'https://www.tributetech.com/' },
    ],
  },
  {
    id: 'lead_po',
    title: 'Lead Product Owner',
    company: 'Boosta - EdTech (online tutoring platform)',
    startYear: 2023,
    endYear: 2024,
    duration: '2023 - 2024 (1 year)',
    type: 'lead_po',
    color: '#f59e0b',
    logo: '/experienceicons/boosta.png',
    description: [
      'EdTech tutoring platform and ghost-writing services portfolio targeting Tier 1 country students',
      'Reduced cycle time (4 months→6 weeks) of new products and major features release',
      'Organized 3 scrum teams, cleared and reprioritized backlogs',
      'Re-launched SDLC flow for 3x faster development and release of new product sites',
    ],
    companyUrl: 'https://boosta.biz/',
    links: [
      { text: 'PapersOwl', url: 'https://papersowl.com' },
      { text: 'EduBirdie', url: 'https://edubirdie.com' },
      { text: 'MySuperGeek', url: 'https://mysupergeek.com' },
    ],
  },
  {
    id: 'roboticspm',
    title: 'Product Manager',
    company: 'Takeoff Technologies (US)',
    startYear: 2019,
    endYear: 2023,
    duration: '2019 - 2023 (3 years)',
    type: 'pm',
    color: '#06b6d4',
    logo: '/experienceicons/takeoff.png',
    description: [
      'Software-and-hardware solution for grocery retailers to speed up online food order fulfillment',
      'Led product scalability initiatives in e-grocery automation (B2B SaaS)',
      'Managed 2 scrum teams daily, worked with grocery shop network clients',
      'Reduced retailer onboarding from ~3 months to 3-4 weeks (3x improvement)',
    ],
    videos: [
      {
        title: 'TakeOff Technologies Product Demo',
        youtubeId: 'MkjkP5xsBNw',
        description: 'See the technology and product in action'
      }
    ],
    links: [
      { text: 'Detailed Work Presentation', url: 'https://docs.google.com/presentation/d/1xpm3mZBh8x3RLvNOWsgS3Q7RUoIyTAePjoXVw1CzK0I/edit?usp=sharing' }
    ],
  },
  {
    id: 'lead_ba',
    title: 'Lead Business Analyst',
    company: 'Eleks LLC (Kernel - Ukrainian Agricultural Company)',
    startYear: 2017,
    endYear: 2019,
    duration: '2017 - 2019 (2 years)',
    type: 'lead_ba',
    color: '#ec4899',
    logo: '/experienceicons/eleks.png',
    description: [
      'Comprehensive ERP solution for agricultural company managing crop fields and machinery operations',
      'Managed the scope and overall logic of the ERP system for 50,000 field operations',
      'Coordinated system for 7,500 fields and 12,000 machine fleet',
      'Responsible for scope, logic, and client expectations',
    ],
    companyUrl: 'https://eleks.com/',
    videos: [
      {
        title: 'Kernel Project Overview',
        youtubeId: 'dzAuINeog4w',
        description: 'Understanding the agricultural technology project (starts at 3:45)'
      }
    ],
  },
  {
    id: 'consultant',
    title: 'Operational Business Consultant',
    company: 'EY - Business Consulting',
    startYear: 2011,
    endYear: 2016,
    duration: '2011 - 2016 (5 years)',
    type: 'consultant',
    color: '#6366f1',
    logo: '/experienceicons/ey.png',
    description: [
      'IT systems design, process optimization, and KPI development across corporate, government, and industrial sectors',
      'Different projects across Ukraine and Kazakhstan',
      'Operational consultancy for major corporate clients: banks, government institutions, factories',
      'Helped top-management reduce operational costs, frame processes, and plan IT automations',
    ],
    companyUrl: 'https://www.ey.com/en_ua/consulting',
  },
]
