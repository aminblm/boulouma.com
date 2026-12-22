import { SITE } from '@/lib/site';

export interface Link {
  label: string;
  href: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  date: string;
  level: 'master' | 'bachelor' | 'baccalaureate';
  note?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Reference {
  quote: string;
  name: string;
  title: string;
}

export const CONTACT = {
  name: 'Amin Boulouma',
  location: 'Casablanca, Morocco',
  email: SITE.email,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aminblm/' },
    { label: 'GitHub', href: SITE.github },
  ] satisfies Link[],
};

export const SUMMARY =
  "I'm a software engineer with over 9 years of experience specializing in backend development, data engineering, and full-stack development. I'm at my best building high-performance data pipelines and distributed systems that synthesize information from disparate sources. I've spent that time navigating complex datasets and shaping clinical-style workflows to streamline research and organizational operations, with hands-on depth across Python, C++, Java, and C#.";

export const EXPERIENCE: Experience[] = [
  {
    role: 'Co-Founder & Software Architect',
    company: 'STEALTH STARTUP',
    location: 'REMOTE',
    period: 'January 2023 – January 2026',
    bullets: [
      'I engineered a high-concurrency search engine backend in FastAPI, using asyncio to manage non-blocking I/O for massive data engineering operations via Scrapy.',
      'I analyzed petabyte-scale web data to synthesize information from disparate sources into a reactive Vue 3 dashboard monitoring 100,000+ domains.',
      'I built a unified data contract using Pydantic and TypeScript to navigate end-to-end type safety and ensure data integrity across the entire full-stack application.',
      'I shaped the serving layer for Retrieval-Augmented Generation (RAG), where FastAPI orchestrated sub-second vector searches and streamed responses for research synthesis.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'XROADMEDIA',
    location: 'VIENNA, AUSTRIA',
    period: 'January 2020 – January 2022',
    bullets: [
      'I modernized legacy Python endpoints with FastAPI during a major migration, resulting in a 40% increase in request throughput for data processing APIs.',
      'I built standardized OpenAPI/Swagger communication layers to facilitate seamless backend-to-frontend integration across multi-platform clinical-style interfaces.',
      'I analyzed and optimized critical recommendation logic using Pytest and TestClient to achieve 90%+ code coverage for complex data pipelines.',
      'I navigated complex distributed systems architecture to ensure high availability and scalability for real-time recommendation services.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'BE SHARP KOMMUNIKATIONS GMBH',
    location: 'VIENNA, AUSTRIA',
    period: 'January 2019 – January 2020',
    bullets: [
      'I built the Vacapo and Vallegro platforms by integrating FastAPI as a high-performance middleware layer to bridge data between Odoo and modern SPAs.',
      'I shaped responsive enterprise scheduling and communication workflows using modular Vue components to streamline user-centric clinical workflows.',
      'I analyzed performance bottlenecks to reduce page load times by 30% through server-side caching and optimized virtual DOM rendering for large research datasets.',
      'I navigated the integration of complex backend business logic with modern frontend frameworks to deliver seamless full-stack development solutions.',
    ],
  },
  {
    role: 'AI Engineer',
    company: 'DIGICUST',
    location: 'VIENNA, AUSTRIA',
    period: 'January 2019 – January 2019',
    bullets: [
      'I built an end-to-end data pipeline and automation workflow where FastAPI served as the high-speed inference gateway for OCR and NLP models.',
      'I shaped a specialized VueJS human-in-the-loop interface that allowed researchers to navigate and correct AI-extracted metadata with real-time feedback.',
      'I analyzed and managed complex document states for multi-page metadata using Vuex, ensuring data persistence during long-form data processing.',
      'I navigated large, complex oncology-style datasets to improve the synthesis of information from disparate OCR and NLP data sources.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'THALES',
    location: 'PARIS, FRANCE',
    period: 'January 2018 – January 2018',
    bullets: [
      'I built a centralized auditing system where FastAPI handled the ingestion and aggregation of massive log volumes from distributed Elasticsearch clusters.',
      'I analyzed system health trends by developing a mission-critical dashboard with live-updating D3.js visualizations for real-time decision support.',
      'I shaped security and compliance standards by building robust OAuth2 authentication flows within FastAPI for sensitive internal data auditing tools.',
      'I navigated stringent security protocols to ensure all backend development met mission-critical data protection requirements.',
    ],
  },
  {
    role: 'Data Scientist',
    company: 'INFOLEGALE',
    location: 'LYON, FRANCE',
    period: 'January 2017 – January 2017',
    bullets: [
      'I built data integrity tools with VueJS to let data engineers analyze and manually resolve high-uncertainty duplicates in large-scale datasets.',
      'I navigated the transition of complex data processing scripts into scalable, production-ready backend microservices.',
      'I shaped high-performance microservices using FastAPI and Flask to expose deduplication logic for real-time querying of 17M+ unique records.',
      'I analyzed multi-million record datasets to navigate and refine deduplication algorithms for improved information synthesis.',
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    degree: 'M. Sc. in Business Intelligence',
    institution: 'TU WIEN',
    location: 'Vienna, Austria',
    date: 'January 2021',
    level: 'master',
  },
  {
    degree: 'M. Sc. Eng. in Computer Science',
    institution: 'INSA LYON',
    location: 'Lyon, France',
    date: 'January 2019',
    level: 'master',
  },
  {
    degree: 'B. Sc. in Mathematics & Engineering',
    institution: 'MU CASABLANCA',
    location: 'Casablanca, Morocco',
    date: 'January 2016',
    level: 'bachelor',
    note: 'Ranked #1 in academic standing for two consecutive years',
  },
  {
    degree: 'Baccalaureate in Mathematics & Physics',
    institution: 'MOHAMMEDIA',
    location: 'Morocco',
    date: 'January 2013',
    level: 'baccalaureate',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    group: 'Core Software Engineering',
    items: [
      'Python',
      'C++',
      'Java',
      'C#',
      'Backend Development',
      'Full-stack Development',
      'Data Engineering',
    ],
  },
  {
    group: 'Advanced Data Systems',
    items: [
      'PostgreSQL',
      'Distributed Systems',
      'Data Processing',
      'Data Pipelines',
      'ElasticSearch',
      'Redis',
      'Vector Databases',
    ],
  },
  {
    group: 'Web Technologies & Frameworks',
    items: [
      'FastAPI',
      'Vue.js',
      'React',
      'TypeScript',
      'Node.js',
      'Django',
      'Flask',
      'Next.js',
      'Tailwind CSS',
    ],
  },
  {
    group: 'AI & Research Methodologies',
    items: [
      'NLP',
      'OCR',
      'LLMs',
      'Scikit-learn',
      'TDD',
      'DDD',
      'System architecture',
      'Microservices',
    ],
  },
  {
    group: 'Infrastructure & Tools',
    items: ['Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'Nginx', 'Figma', 'Odoo'],
  },
];

export const PUBLICATIONS: string[] = [
  'Author: Python Programming: A Comprehensive Guide to Software Development (Amazon, 2023).',
  'Research: Comparative analysis of statistical models for Bitcoin Speculative Bubbles (2023).',
  'Distinction: Recipient of the International Student Scholarship (INSA Lyon - TU Wien).',
  'Distinction: Ranked #1 in Academic Standing for two consecutive years at MU Casablanca.',
];

export const AWARDS: string[] = [
  "1st Place: Junction Finland (Europe's Largest Hackathon) – Scored 1150/1200 on Ericsson's Algorithmic Challenge.",
  'Sustainista Prize: Near & Sustainista Blockchain Hackathon, Vienna (2022).',
  '1st Prize: Multiple wins including ScreenDy & Microsoft Hackathon, HubAfrica, and Safi Startup Weekend.',
  'Workshop Host: Led the "Elasticsearch using Python" workshop for HackQuarantine (UK).',
];

export const REFERENCES: Reference[] = [
  {
    quote:
      'Amin carried out his tasks independently and was very popular with his colleagues due to his friendly nature. We wish him all the best!',
    name: 'Guntram Rainer',
    title: 'CEO at BeSharp',
  },
  {
    quote:
      'Ambitious, innovative, and results-oriented. Amin has the capacity to rapidly learn new technologies and integrate into new environments.',
    name: 'Samar Mouchawrab, PhD',
    title: 'VP Academic Affairs, Univ. Mundiapolis',
  },
];
