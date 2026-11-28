export interface Service {
  id: string;
  code: string;
  title: string;
  descriptor: string;
  shortSummary: string;
  summary: string;
  offerings: string[];
  technologies: string[];
}

export const PRACTICES: Service[] = [
  {
    id: 'commerce',
    code: 'SYSTEM / 01',
    title: 'Commerce',
    descriptor: 'High-Scale Commerce Platforms & Architectures',
    shortSummary: 'Distinctive storefronts. Seamless checkout. The infrastructure to keep growing.',
    summary: 'Engineered digital flagships and headless commerce architectures built for resilience, instant load speeds, and global checkout conversion.',
    offerings: [
      'Shopify Plus & Headless Commerce',
      'Custom Checkout & Payment Integrations',
      'Omnichannel ERP & Inventory Sync',
      'High-Concurrency Flash-Sale Infrastructure'
    ],
    technologies: ['Shopify Storefront API', 'Next.js', 'Remix', 'GraphQL', 'Stripe', 'Redis']
  },
  {
    id: 'software',
    code: 'SYSTEM / 02',
    title: 'Software',
    descriptor: 'SaaS Platforms & Distributed Cloud Backends',
    shortSummary: 'From the first prototype to the platform your entire business runs on.',
    summary: 'Custom software applications and scalable distributed systems designed from first principles with strict type-safety and observable reliability.',
    offerings: [
      'Multi-tenant SaaS Architecture',
      'High-Throughput API & Microservice Design',
      'Cloud Infrastructure & Kubernetes (IaC)',
      'Cross-Platform Web & Mobile Applications'
    ],
    technologies: ['TypeScript', 'Go', 'Rust', 'PostgreSQL', 'AWS / GCP', 'Docker / K8s']
  },
  {
    id: 'geospatial',
    code: 'SYSTEM / 03',
    title: 'Geospatial',
    descriptor: 'Spatial Data Platforms, Remote Sensing & Web GIS',
    shortSummary: 'Turn satellite imagery, spatial data, and field signals into clear interactive maps.',
    summary: 'Geospatial engineering platforms that transform satellite imagery, GIS layers, and watershed or land-cover telemetry into fast, actionable monitoring systems.',
    offerings: [
      'Satellite & Remote Sensing Data Pipelines',
      'Interactive Web GIS & Map Dashboards',
      'Forestry, Watershed & Environmental Monitoring',
      'Spatial Databases & Geoprocessing APIs'
    ],
    technologies: ['PostGIS / PostgreSQL', 'Python / GeoPandas', 'Mapbox / MapLibre', 'Google Earth Engine', 'Rasterio / GDAL', 'Next.js']
  },
  {
    id: 'ai',
    code: 'SYSTEM / 04',
    title: 'AI',
    descriptor: 'Applied AI, Machine Learning & Workflow Automation',
    shortSummary: 'Put your data to work with useful AI, search, and thoughtful automation.',
    summary: 'Pragmatic AI integration that delivers measurable business efficiency—semantic search, domain-specific retrieval, automated workflows, and data pipelines.',
    offerings: [
      'Domain-Specific RAG & Vector Search',
      'Autonomous Workflow & Document Pipelines',
      'Recommendation & Personalization Engines',
      'Internal Tooling & Operations Automation'
    ],
    technologies: ['Python', 'LangChain / LlamaIndex', 'pgvector / Pinecone', 'FastAPI', 'Ray']
  },
  {
    id: 'labs',
    code: 'SYSTEM / 05',
    title: 'Labs',
    descriptor: 'Proprietary Products & System Prototypes',
    shortSummary: 'Make the unknown tangible. Explore, prototype, and validate what comes next.',
    summary: 'Our internal foundry building proprietary software, developer primitives, and venture prototypes exploring emergent paradigms.',
    offerings: [
      'Rapid Technical Feasibility Prototyping',
      'Open Source Primitives & Frameworks',
      'Venture Co-Creation & Spin-outs',
      'Design System Tooling & Benchmarks'
    ],
    technologies: ['Astro', 'WebAssembly', 'Tailwind CSS', 'Edge Compute', 'Vite']
  }
];

export const PRINCIPLES = [
  {
    number: '01',
    name: 'Intelligent',
    tagline: 'Clear thinking over technological theatre',
    description: 'We prioritize straightforward architectures and battle-tested fundamentals over passing industry hype and unnecessary complexity.'
  },
  {
    number: '02',
    name: 'Precise',
    tagline: 'Engineering discipline and structured execution',
    description: 'Every interface, database query, and deployment pipeline is held to rigorous standards of type safety, observability, and clean execution.'
  },
  {
    number: '03',
    name: 'Progressive',
    tagline: 'A constant search for better systems and outcomes',
    description: 'We continually refine performance, latency, user experience, and architectural efficiency to keep client systems ahead of the curve.'
  },
  {
    number: '04',
    name: 'Quietly Confident',
    tagline: 'Understated capability; never dependent on hype',
    description: 'We let system uptime, revenue throughput, and code craftsmanship speak for themselves rather than relying on marketing jargon.'
  },
  {
    number: '05',
    name: 'Crafted',
    tagline: 'Software and experiences built with attention to detail',
    description: 'From micro-interactions to zero-allocation backend loops, we obsess over the details that transform software into a competitive advantage.'
  }
];

export const CASE_STUDIES = [
  {
    id: 'case-01',
    category: 'COMMERCE / 01',
    client: 'Omnichannel Fashion & Lifestyle Flagship',
    headline: 'Sub-second headless commerce handling 80,000 req/min flash sales',
    metrics: [
      { label: 'Conversion Lift', value: '+34%' },
      { label: 'Page Load (P95)', value: '420ms' },
      { label: 'Uptime on Black Friday', value: '100%' }
    ],
    stack: ['Shopify Plus', 'Next.js', 'Tailwind', 'Cloudflare Workers', 'Redis']
  },
  {
    id: 'case-02',
    category: 'SOFTWARE / 02',
    client: 'Fintech Reconciliation & Ledger Platform',
    headline: 'High-concurrency ledger processing 4M+ daily financial transactions',
    metrics: [
      { label: 'Processing Speed', value: '12x faster' },
      { label: 'Reconciliation Error', value: '0.000%' },
      { label: 'Monthly Cloud Cost', value: '-42%' }
    ],
    stack: ['Go', 'PostgreSQL', 'Kafka', 'Kubernetes', 'Terraform']
  },
  {
    id: 'case-03',
    category: 'INTELLIGENCE / 03',
    client: 'Enterprise Logistics & Document Engine',
    headline: 'Automated multimodal document extraction and semantic audit pipeline',
    metrics: [
      { label: 'Manual Time Saved', value: '1,400 hrs/mo' },
      { label: 'Extraction Accuracy', value: '99.4%' },
      { label: 'Processing Latency', value: '< 1.8s' }
    ],
    stack: ['Python', 'FastAPI', 'pgvector', 'PyTorch', 'AWS Bedrock']
  }
];

export const CAPABILITIES = [
  {
    area: 'Architecture & Engineering',
    items: ['Distributed Systems', 'Domain-Driven Design', 'Event-Driven Architectures', 'High-Concurrency APIs', 'Database Optimization']
  },
  {
    area: 'Modern Frontend & UX',
    items: ['Next.js / Remix / Astro', 'React / TypeScript', 'Tailwind CSS / Design Systems', 'Web Performance (Core Web Vitals)', 'Micro-frontends']
  },
  {
    area: 'Cloud & Infrastructure',
    items: ['AWS / Google Cloud Platform', 'Kubernetes & Docker', 'Terraform (IaC)', 'CI/CD Automation', 'Zero-Downtime Deployments']
  },
  {
    area: 'Data & Intelligence',
    items: ['Applied LLM & RAG Systems', 'Vector Search & Embeddings', 'Data Pipelines & Kafka', 'Automated QA & Evaluation', 'PostgreSQL & Redis']
  }
];
