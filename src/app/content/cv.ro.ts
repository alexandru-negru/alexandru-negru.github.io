import { Cv } from './cv.model';

export const CV_RO: Cv = {
  seo: {
    title: 'Alexandru Negru – Full Stack Developer .NET și Angular, Chișinău',
    description:
      'Full Stack Developer (programator) din Chișinău, în IT din 2021. Dezvolt aplicații web cu .NET, Angular și PostgreSQL, sisteme CRM, integrări și agenți AI.',
    keywords:
      'Alexandru Negru, Negru Alexandru, Full Stack Developer, programator Chișinău, dezvoltator web Moldova, .NET, C#, ASP.NET Core, Angular, PostgreSQL, CRM, integrări API, agenți AI, chatboturi',
  },
  cvLang: 'ro',
  role: 'Full Stack Developer',
  availability: 'Accept proiecte noi',
  tagline:
    'Dezvolt aplicații .NET și Angular și le leg de sistemele pe care o companie le folosește deja',
  profile:
    'Full Stack Developer cu peste 5 ani de experiență în IT, din 2021. Specializare în ecosistemul .NET, Angular și PostgreSQL, de la modelarea datelor și API-uri până la interfețe web. Experiență în sisteme CRM, fluxuri de business și integrarea sistemelor externe.',
  aiProfile:
    'Experiență practică în integrarea soluțiilor AI în aplicații: agenți AI, chatboturi și căutare inteligentă în documente, precum și în dezvoltarea boților pentru Telegram, web și automatizarea proceselor interne.',
  nav: {
    work: 'Experiență',
    projects: 'Proiecte',
    skills: 'Competențe',
    contact: 'Contact',
  },
  titles: {
    work: 'Experiență profesională',
    projects: 'Proiecte',
    skills: 'Competențe tehnice',
    education: 'Educație',
    languages: 'Limbi',
    contact: 'Hai să lucrăm împreună',
  },
  jobs: [
    {
      id: 'dev',
      years: [null, 2023],
      title: 'Full Stack Developer',
      period: ['noiembrie 2023', 'prezent'],
      org: 'AC Technologies LTD',
      summary: [
        'Platformă enterprise pentru gestionarea relațiilor comerciale și a documentelor dintre companii.',
      ],
      points: [
        'Proiectarea și dezvoltarea modulelor de business ale platformei, de la baza de date până la interfața web.',
        'Proiectarea API-urilor și a modelului de date pentru procesele comerciale și documentele asociate.',
        'Automatizarea fluxurilor de lucru dintre companii și asigurarea trasabilității operațiunilor.',
        'Dezvoltarea interfețelor web multilingve pentru utilizatori și administratori.',
        'Testarea automată, integrarea continuă (CI/CD) și publicarea aplicațiilor.',
        'Dezvoltarea unui agent AI (în curs) care execută sarcini operaționale, pentru reducerea muncii manuale și răspunsuri mai rapide.',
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
      title: 'Inginer programator principal',
      period: ['septembrie 2022', 'noiembrie 2023'],
      org: 'Moldtelecom',
      summary: ['Sistem CRM pentru suport clienți în domeniul telecomunicațiilor.'],
      points: [
        'Dezvoltarea și extinderea modulelor CRM pentru gestionarea solicitărilor clienților.',
        'Integrarea CRM-ului cu platformele de facturare, service management și administrare a echipamentelor.',
        'Automatizarea proceselor interne și a prelucrării datelor în Oracle.',
        'Optimizarea performanței bazei de date, cu reducerea timpului de execuție de 2\u2060-\u20605 ori pentru procedurile vizate.',
      ],
      tech: ['C#', '.NET API', 'Vue.js', 'Vuetify', 'Oracle SQL', 'REST API'],
    },
    {
      years: [2022, 2021],
      title: 'Tehnician sisteme informaționale',
      period: ['august 2021', 'septembrie 2022'],
      org: 'Moldtelecom',
      summary: [],
      points: [
        'Mentenanța și extinderea aplicațiilor enterprise desktop și web.',
        'Analiza cerințelor și suport tehnic pentru sistemele operaționale.',
        'Analiza datelor și optimizarea interogărilor Oracle SQL.',
      ],
      tech: [],
    },
  ],
  projects: [
    {
      id: 'sk',
      years: [2025, 2025],
      title: 'SkillMap, platformă de învățare online (LMS)',
      period: ['2025'],
      summary: ['Lucrare de licență cu tema optimizării aplicațiilor.'],
      points: [
        'Proiectarea și dezvoltarea platformei, backend și frontend.',
        'Implementarea creării și administrării cursurilor, cu lecții text și video și acces pe roluri: administrator, instructor, student.',
        'Optimizarea aplicației prin cache pe server, interogări și indexuri eficiente în baza de date și încărcarea la cerere a modulelor din interfață.',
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
      title: 'Serviciu de web scraping și monitorizare a companiilor',
      period: ['2025', '2026'],
      summary: [
        'Serviciu care urmărește surse web și își anunță abonații când apar date noi despre companiile din lista lor.',
      ],
      points: [
        'Dezvoltarea procesului automat de colectare și actualizare a datelor din surse web.',
        'Implementarea abonării la liste de companii și a notificării utilizatorilor la apariția datelor noi.',
      ],
      tech: ['C#', '.NET Web API', 'EF Core', 'PostgreSQL', 'Selenium', 'AngleSharp'],
    },
  ],
  education: [
    {
      years: [2025, 2021],
      title: 'Licență, Informatică',
      period: ['2021', '2025'],
      summary: ['Universitatea Pedagogică de Stat „Ion Creangă”'],
      points: [],
      tech: [],
    },
    {
      years: [2021, 2017],
      title: 'Colegiu, Administrarea bazelor de date',
      period: ['2017', '2021'],
      summary: ['Centrul de Excelență în Informatică și Tehnologii Informaționale'],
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
      term: 'Baze de date',
      items: ['PostgreSQL', 'SQL Server', 'Oracle SQL (funcții, proceduri, optimizare)'],
    },
    {
      term: 'AI și automatizare',
      items: ['OpenAI (GPT)', 'Claude', 'agenți AI', 'RAG', 'chatboturi', 'Telegram Bot API'],
    },
    {
      term: 'Testare și livrare',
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
      term: 'Instrumente',
      items: ['Git', 'Jira', 'AngleSharp'],
    },
  ],
  languages: [
    {
      term: 'Română',
      items: ['nativ'],
    },
    {
      term: 'Rusă',
      items: ['profesional'],
    },
    {
      term: 'Engleză',
      items: ['A2', 'citire de documentație tehnică'],
    },
  ],
  timeline: {
    lanes: {
      work: 'Muncă',
      proj: 'Proiecte',
      edu: 'Studii',
    },
    runs: {
      dev: 'AC Technologies',
      mt: 'Moldtelecom',
      sk: 'SkillMap',
      ws: 'Web scraping',
      uni: 'Licență, Informatică',
      col: 'Colegiu, Administrarea bazelor de date',
    },
    short: {
      uni: 'Licență',
      col: 'Colegiu',
    },
    now: 'prezent',
  },
  chart: {
    caption: 'Timpul de execuție al procedurilor Oracle optimizate',
    before: 'Înainte',
    after: 'După',
    result: 'de 2\u2060-\u20605 ori mai mic',
  },
  actions: {
    theme: 'Schimbă tema',
    email: 'Scrie-mi',
    view: 'Vezi CV',
    download: 'Descarcă CV',
    source: 'Cod sursă',
    top: 'Înapoi sus',
    copy: 'Copiază adresa',
    copied: 'Adresă copiată',
  },
  contact: {
    direct: 'Direct pe email',
    profiles: 'Profiluri și CV',
    visits: 'Statistici de vizite fără cookies, prin Umami',
  },
  viewer: {
    back: 'Înapoi la pagină',
    noViewer: 'Browserul tău nu afișează PDF-uri în pagină.',
    open: 'Deschide CV-ul',
  },
  form: {
    title: 'Scrie-mi',
    intro: 'Pentru un proiect, o colaborare sau o întrebare.',
    name: 'Nume',
    email: 'Email',
    message: 'Mesaj',
    send: 'Trimite mesajul',
    sending: 'Se trimite',
    subject: 'Mesaj de pe pagina CV',
    sent: 'Mesajul a fost trimis. Îți răspund pe email.',
    openedMailApp: 'Mesajul e pregătit în aplicația ta de email. Trimite-l de acolo.',
    failed: 'Mesajul nu s-a trimis. Scrie-mi la adresa de mai jos.',
  },
};
