import { Lang } from './cv.model';

export interface TitledText {
  title: string;
  text: string;
}

export interface ProjectPage {
  seo: { title: string; description: string };
  lead: string;
  facts: { term: string; text: string }[];
  goal: TitledText & { more: string };
  flow: { title: string; intro: string; steps: TitledText[] };
  problems: { title: string; items: TitledText[] };
  optimizations: { title: string; intro: string; items: TitledText[] };
  next: TitledText;
}

const TECH = '.NET 9, ASP.NET Boilerplate, EF Core, PostgreSQL, Angular 19, Tailwind CSS';

export const SKILLMAP: Record<Lang, ProjectPage> = {
  ro: {
    seo: {
      title: 'SkillMap, platformă de învățare online – Alexandru Negru',
      description:
        'Cum am construit SkillMap, platformă LMS cu .NET, Angular și PostgreSQL: crearea cursurilor, problemele rezolvate și optimizările aplicate.',
    },
    lead: 'Platformă de învățare online, dezvoltată ca lucrare de licență despre optimizarea aplicațiilor web construite cu .NET și Angular.',
    facts: [
      { term: 'An', text: '2025' },
      { term: 'Rol', text: 'Proiectare și dezvoltare, backend și frontend' },
      { term: 'Stadiu', text: 'Prototip funcțional' },
      { term: 'Tehnologii', text: TECH },
    ],
    goal: {
      title: 'Scopul',
      text: 'SkillMap oferă instructorilor un loc în care pregătesc cursuri complete, cu lecții text și video. Accesul este împărțit pe roluri: administrator, instructor și student.',
      more: 'În lucrare, aplicația a servit drept studiu de caz: ce se poate optimiza în server, în baza de date și în interfață atunci când .NET și Angular lucrează împreună.',
    },
    flow: {
      title: 'Cum se creează un curs',
      intro:
        'Instructorul trece prin patru etape. Fiecare se salvează separat, deci cursul poate fi continuat oricând.',
      steps: [
        { title: 'Date generale', text: 'Titlu, categorie, nivel, durată și limbă' },
        { title: 'Prezentare', text: 'Descriere, cerințe, obiective, imagine și trailer' },
        { title: 'Structură', text: 'Secțiuni și lecții, text sau video' },
        { title: 'Trimitere', text: 'Cursul complet este trimis spre verificare' },
      ],
    },
    problems: {
      title: 'Probleme rezolvate',
      items: [
        {
          title: 'Videoclipuri mari',
          text: 'Serverul respingea lecțiile video de dimensiuni mari. Am configurat încărcarea pentru fișiere de până la 4 GB.',
        },
        {
          title: 'Videoclipuri protejate',
          text: 'Lecțiile video puteau fi deschise prin link direct. Acum sunt păstrate într-un spațiu privat și ajung doar la instructor și la studenții înscriși.',
        },
        {
          title: 'Reorganizarea cursului',
          text: 'Secțiunile și lecțiile pot fi mutate, redenumite sau șterse în orice moment, iar ordinea lor rămâne corectă.',
        },
        {
          title: 'Trei limbi',
          text: 'Interfața este disponibilă în română, engleză și rusă, iar categoriile de cursuri au traduceri proprii.',
        },
      ],
    },
    optimizations: {
      title: 'Optimizări',
      intro:
        'Am urmărit trei direcții: mai puține date transferate, mai puține interogări și mai puțin de afișat.',
      items: [
        {
          title: 'Server',
          text: 'Răspunsurile conțin doar datele necesare, iar listele folosite des sunt păstrate în cache.',
        },
        {
          title: 'Baza de date',
          text: 'Cursurile și categoriile sunt căutate prin indexuri, iar citirile nu urmăresc inutil modificările.',
        },
        {
          title: 'Interfață',
          text: 'Modulele secundare se încarcă la cerere, iar pagina actualizează doar elementele schimbate.',
        },
      ],
    },
    next: {
      title: 'Extinderi posibile',
      text: 'Teste și certificate la finalul cursului, plăți online, rapoarte de progres și notificări în timp real.',
    },
  },
  en: {
    seo: {
      title: 'SkillMap, online learning platform – Alexandru Negru',
      description:
        'How I built SkillMap, an LMS with .NET, Angular and PostgreSQL: course creation, the problems solved and the optimizations applied.',
    },
    lead: "Online learning platform, developed as a Bachelor's thesis on optimizing web applications built with .NET and Angular.",
    facts: [
      { term: 'Year', text: '2025' },
      { term: 'Role', text: 'Design and development, backend and frontend' },
      { term: 'Stage', text: 'Working prototype' },
      { term: 'Technologies', text: TECH },
    ],
    goal: {
      title: 'Goal',
      text: 'SkillMap gives instructors one place to prepare complete courses, with text and video lessons. Access is split by role: administrator, instructor and student.',
      more: 'In the thesis, the application served as the case study: what can be optimized on the server, in the database and in the interface when .NET and Angular work together.',
    },
    flow: {
      title: 'How a course is created',
      intro:
        'The instructor goes through four stages. Each one is saved separately, so a course can be continued at any time.',
      steps: [
        { title: 'General details', text: 'Title, category, level, duration and language' },
        { title: 'Presentation', text: 'Description, requirements, objectives, image and trailer' },
        { title: 'Structure', text: 'Sections and lessons, text or video' },
        { title: 'Submission', text: 'The complete course is sent for review' },
      ],
    },
    problems: {
      title: 'Problems solved',
      items: [
        {
          title: 'Large videos',
          text: 'The server rejected large video lessons. I configured uploads for files of up to 4 GB.',
        },
        {
          title: 'Protected videos',
          text: 'Video lessons could be opened through a direct link. They are now kept in private storage and reach only the instructor and enrolled students.',
        },
        {
          title: 'Reorganizing a course',
          text: 'Sections and lessons can be moved, renamed or deleted at any time, and their order stays correct.',
        },
        {
          title: 'Three languages',
          text: 'The interface is available in Romanian, English and Russian, and course categories have their own translations.',
        },
      ],
    },
    optimizations: {
      title: 'Optimizations',
      intro:
        'I followed three directions: less data transferred, fewer queries and less to render.',
      items: [
        {
          title: 'Server',
          text: 'Responses contain only the data that is needed, and frequently used lists are cached.',
        },
        {
          title: 'Database',
          text: 'Courses and categories are looked up through indexes, and reads skip unnecessary change tracking.',
        },
        {
          title: 'Interface',
          text: 'Secondary modules load on demand, and the page updates only the elements that changed.',
        },
      ],
    },
    next: {
      title: 'Possible extensions',
      text: 'Tests and certificates at the end of a course, online payments, progress reports and real-time notifications.',
    },
  },
  ru: {
    seo: {
      title: 'SkillMap, платформа онлайн-обучения – Александру Негру',
      description:
        'Как создана SkillMap, LMS-платформа на .NET, Angular и PostgreSQL: создание курсов, решённые задачи и выполненные оптимизации.',
    },
    lead: 'Платформа онлайн-обучения, разработанная как дипломная работа об оптимизации веб-приложений на .NET и Angular.',
    facts: [
      { term: 'Год', text: '2025' },
      { term: 'Роль', text: 'Проектирование и разработка, backend и frontend' },
      { term: 'Стадия', text: 'Рабочий прототип' },
      { term: 'Технологии', text: TECH },
    ],
    goal: {
      title: 'Цель',
      text: 'SkillMap даёт преподавателям одно место для подготовки полноценных курсов с текстовыми и видеоуроками. Доступ разделён по ролям: администратор, преподаватель и студент.',
      more: 'В дипломной работе приложение стало практическим примером: что можно оптимизировать на сервере, в базе данных и в интерфейсе, когда .NET и Angular работают вместе.',
    },
    flow: {
      title: 'Как создаётся курс',
      intro:
        'Преподаватель проходит четыре этапа. Каждый сохраняется отдельно, поэтому к курсу можно вернуться в любой момент.',
      steps: [
        { title: 'Общие данные', text: 'Название, категория, уровень, длительность и язык' },
        { title: 'Презентация', text: 'Описание, требования, цели, изображение и трейлер' },
        { title: 'Структура', text: 'Разделы и уроки, текст или видео' },
        { title: 'Отправка', text: 'Готовый курс отправляется на проверку' },
      ],
    },
    problems: {
      title: 'Решённые задачи',
      items: [
        {
          title: 'Большие видео',
          text: 'Сервер отклонял видеоуроки большого размера. Загрузка настроена для файлов до 4 ГБ.',
        },
        {
          title: 'Защищённые видео',
          text: 'Видеоуроки можно было открыть по прямой ссылке. Теперь они хранятся в закрытом каталоге и доступны только преподавателю и записанным студентам.',
        },
        {
          title: 'Изменение структуры курса',
          text: 'Разделы и уроки можно перемещать, переименовывать и удалять в любой момент, их порядок остаётся верным.',
        },
        {
          title: 'Три языка',
          text: 'Интерфейс доступен на румынском, английском и русском, а у категорий курсов есть собственные переводы.',
        },
      ],
    },
    optimizations: {
      title: 'Оптимизация',
      intro:
        'Работа шла в трёх направлениях: меньше передаваемых данных, меньше запросов и меньше отрисовки.',
      items: [
        {
          title: 'Сервер',
          text: 'Ответы содержат только нужные данные, а часто используемые списки хранятся в кеше.',
        },
        {
          title: 'База данных',
          text: 'Курсы и категории ищутся по индексам, а при чтении изменения не отслеживаются без необходимости.',
        },
        {
          title: 'Интерфейс',
          text: 'Второстепенные модули загружаются по требованию, а страница обновляет только изменившиеся элементы.',
        },
      ],
    },
    next: {
      title: 'Возможное развитие',
      text: 'Тесты и сертификаты в конце курса, онлайн-оплата, отчёты о прогрессе и уведомления в реальном времени.',
    },
  },
};
