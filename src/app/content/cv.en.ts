import { Cv } from './cv.model';

export const CV_EN: Cv = {
  seo: {
    title: 'Alexandru Negru – Full Stack Developer, .NET and Angular',
    description:
      'Full Stack Developer in Chișinău, Moldova, in IT since 2021. I build web applications with .NET, Angular and PostgreSQL, CRM systems, integrations and AI agents.',
    keywords:
      'Alexandru Negru, Negru Alexandru, Full Stack Developer, software developer Moldova, web developer Chisinau, .NET, C#, ASP.NET Core, Angular, PostgreSQL, CRM, API integrations, AI agents, chatbots',
  },
  cvLang: 'en',
  role: 'Full Stack Developer',
  availability: 'Available for projects',
  tagline:
    'I build .NET and Angular applications and connect them to the systems a company already runs',
  profile:
    'Full Stack Developer with over 5 years of experience in IT, since 2021. Specialized in the .NET ecosystem, Angular and PostgreSQL, from data modeling and APIs to web interfaces. Experienced in CRM systems, business workflows and integration with external systems.',
  aiProfile:
    'Hands-on experience integrating AI solutions into applications: AI agents, chatbots and intelligent document search, as well as building bots for Telegram, web and internal process automation.',
  nav: {
    work: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
  },
  titles: {
    work: 'Professional Experience',
    projects: 'Projects',
    skills: 'Technical Skills',
    education: 'Education',
    languages: 'Languages',
    contact: "Let's work together",
  },
  jobs: [
    {
      id: 'dev',
      years: [null, 2023],
      title: 'Full Stack Developer',
      period: ['November 2023', 'Present'],
      org: 'AC Technologies LTD',
      summary: [
        'Enterprise platform for managing commercial relationships and documents between companies.',
      ],
      points: [
        "Design and develop the platform's business modules, from the database to the web interface.",
        'Design the APIs and the data model for commercial processes and related documents.',
        'Automate workflows between companies and ensure the traceability of operations.',
        'Develop multilingual web interfaces for users and administrators.',
        'Work on automated testing, continuous integration (CI/CD) and application deployment.',
        'Develop an AI agent (in progress) that performs operational tasks, to reduce manual work and response time.',
      ],
      tech: [
        'C#',
        'ASP.NET Core',
        'ASP.NET Boilerplate',
        'EF Core',
        'PostgreSQL',
        'Angular',
        'RxJS',
        'Angular Material',
        'Docker',
      ],
    },
    {
      id: 'mt',
      years: [2023, 2022],
      chart: true,
      title: 'Software Engineer',
      period: ['September 2022', 'November 2023'],
      org: 'Moldtelecom',
      summary: ['Customer support CRM system in the telecommunications industry.'],
      points: [
        'Developed and extended CRM modules for managing customer requests.',
        'Integrated the CRM with billing, service management and equipment management platforms.',
        'Automated internal processes and data processing in Oracle.',
        'Optimized database performance, making the targeted procedures run 2\u2060-\u20605 times faster.',
      ],
      tech: ['C#', '.NET API', 'Vue.js', 'Vuetify', 'Oracle SQL', 'REST API'],
    },
    {
      years: [2022, 2021],
      title: 'Information Systems Technician',
      period: ['August 2021', 'September 2022'],
      org: 'Moldtelecom',
      summary: [],
      points: [
        'Maintained and extended enterprise desktop and web applications.',
        'Analyzed requirements and provided technical support for operational systems.',
        'Analyzed data and optimized Oracle SQL queries.',
      ],
      tech: [],
    },
  ],
  projects: [
    {
      id: 'sk',
      years: [2025, 2025],
      title: 'SkillMap, online learning platform (LMS)',
      period: ['2025'],
      summary: ["Bachelor's thesis on application optimization."],
      points: [
        'Designed and developed the platform, backend and frontend.',
        'Implemented course creation and management, with text and video lessons and role-based access: administrator, instructor, student.',
        'Optimized the application through server-side caching, efficient database queries and indexes, and lazy loading of interface modules.',
      ],
      tech: [
        '.NET 9',
        'ASP.NET Boilerplate',
        'EF Core',
        'PostgreSQL',
        'Angular 19',
        'Tailwind CSS',
        'NSwag',
      ],
      link: 'https://github.com/alexandru-negru/skillmap-server',
    },
    {
      id: 'ws',
      years: [2025, 2026],
      title: 'Web scraping and company monitoring service',
      period: ['2025', '2026'],
      summary: [
        'Service that tracks web sources and notifies subscribers of new data about the companies on their list.',
      ],
      points: [
        'Developed the automated process for collecting and updating data from web sources.',
        'Implemented subscriptions to company lists and user notifications when new data appears.',
      ],
      tech: ['C#', '.NET Web API', 'EF Core', 'PostgreSQL', 'Selenium', 'AngleSharp'],
    },
  ],
  education: [
    {
      years: [2025, 2021],
      title: 'Bachelor of Computer Science',
      period: ['2021', '2025'],
      summary: ['Ion Creangă State Pedagogical University'],
      points: [],
      tech: [],
    },
    {
      years: [2021, 2017],
      title: 'College Diploma, Database Administration',
      period: ['2017', '2021'],
      summary: ['Center of Excellence in Informatics and Information Technologies'],
      points: [],
      tech: [],
    },
  ],
  skills: [
    {
      term: 'Backend',
      items: [
        'C#',
        '.NET',
        'ASP.NET Core',
        'ASP.NET Boilerplate (ABP)',
        'Entity Framework Core',
        'REST API',
        'JWT',
        'Swagger',
      ],
    },
    {
      term: 'Frontend',
      items: [
        'Angular',
        'TypeScript',
        'RxJS',
        'Angular Material',
        'Transloco',
        'Vue.js',
        'Vuetify',
        'Tailwind CSS',
      ],
    },
    {
      term: 'Databases',
      items: ['PostgreSQL', 'SQL Server', 'Oracle SQL (functions, procedures, optimization)'],
    },
    {
      term: 'AI and automation',
      items: ['OpenAI (GPT)', 'Claude', 'AI agents', 'RAG', 'chatbots', 'Telegram Bot API'],
    },
    {
      term: 'Testing and delivery',
      items: [
        'xUnit',
        'Selenium',
        'CI/CD (GitHub Actions)',
        'Docker',
        'Linux',
        'Windows Server (IIS)',
      ],
    },
    {
      term: 'Tools',
      items: ['Git', 'Jira', 'AngleSharp'],
    },
  ],
  languages: [
    {
      term: 'Romanian',
      items: ['native'],
    },
    {
      term: 'Russian',
      items: ['professional'],
    },
    {
      term: 'English',
      items: ['A2', 'reading technical documentation'],
    },
  ],
  timeline: {
    lanes: {
      work: 'Work',
      proj: 'Projects',
      edu: 'Studies',
    },
    runs: {
      dev: 'AC Technologies',
      mt: 'Moldtelecom',
      sk: 'SkillMap',
      ws: 'Web scraping',
      uni: 'Bachelor of Computer Science',
      col: 'College, Database Administration',
    },
    short: {
      uni: "Bachelor's",
      col: 'College',
    },
    now: 'present',
  },
  chart: {
    caption: 'Execution time of the optimized Oracle procedures',
    before: 'Before',
    after: 'After',
    result: '2\u2060-\u20605 times shorter',
  },
  actions: {
    theme: 'Switch theme',
    email: 'Email me',
    view: 'View CV',
    download: 'Download CV',
    source: 'Source code',
    top: 'Back to top',
    copy: 'Copy address',
    copied: 'Address copied',
  },
  contact: {
    direct: 'By email',
    profiles: 'Profiles and CV',
    visits: 'Visit statistics without cookies, by Umami',
  },
  viewer: {
    back: 'Back to the page',
    noViewer: 'Your browser does not show PDF files inside a page.',
    open: 'Open the CV',
  },
  form: {
    title: 'Write to me',
    intro: 'For a project, a collaboration or a question.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending',
    subject: 'Message from the CV page',
    sent: 'Your message was sent. I will reply by email.',
    openedMailApp: 'The message is ready in your email app. Send it from there.',
    failed: 'The message was not sent. Please use the address below.',
  },
};
