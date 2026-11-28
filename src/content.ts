export const LANGS = ["en", "uk"] as const;
export type Lang = (typeof LANGS)[number];

export const LINKS = {
  email: "maksim.kalishenko.nerd@gmail.com",
  linkedin: "https://www.linkedin.com/in/maksym-kalishenko/",
  telegram: "https://t.me/CrazyMaks0_0",
  github: "https://github.com/Maks-nerd",
  djinni: "https://djinni.co/q/65d3845a0a/",
  source: "https://github.com/Maks-nerd/maks-nerd.github.io",
  cv: { en: "/cv/Maksym-Kalishenko-CV-EN.pdf", uk: "/cv/Maksym-Kalishenko-CV-UA.pdf" },
};

/* ---------- experience is computed, never typed by hand ---------- */
export const CAREER_START = new Date(2015, 8, 1); // Sep 2015, first commercial job
const BREAK_MONTHS = 20; // Aug 2017 – Mar 2019, Budapest

export function experienceYears(now = new Date()) {
  const months = (now.getFullYear() - CAREER_START.getFullYear()) * 12 + now.getMonth() - CAREER_START.getMonth() - BREAK_MONTHS;
  return Math.max(1, Math.floor(months / 12));
}
/** "{years}" placeholders in copy get the live number */
export const withYears = (s: string, years: number) => s.replaceAll("{years}", String(years));

export const SKILLS = {
  frontend: ["TypeScript", "React", "Next.js", "Relay", "Apollo GraphQL", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "Material UI", "Vite", "Chrome extensions"],
  backend: ["Node.js", "NestJS", "Express", "Go", "GraphQL", "gRPC", "REST", "WebSockets", "RabbitMQ", "Prisma"],
  data: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "AWS", "Docker", "Kubernetes", "CI/CD", "Jest", "Cypress", "bun", "rspack", "Biome", "Claude Code"],
};

export type EraId = "e2015" | "break" | "e2019" | "e2021" | "e2023";
export type Era = { id: EraId; year: number; period: string; place: string; company: string; role: string; title: string; text: string; points: string[]; stack: string[] };

export type Dict = {
  meta: { title: string; description: string };
  nav: { story: string; now: string; skills: string; contact: string };
  intro: { kicker: string; role: string; lead: string; travel: string; from: string; to: string; ctaContact: string; ctaCv: string; stats: { value: string; label: string }[] };
  hud: { label: string };
  eras: Era[];
  mock: {
    e2015: { brand: string; nav: string[]; slides: string[]; more: string; footer: string };
    e2019: { appbar: string; listings: { title: string; price: string }[]; tour: string };
    e2021: { title: string; live: string; home: string; away: string; feed: string[] };
    e2023: { title: string; search: string; tabs: string[]; metric: string; metricValue: string; badge: string };
    pause: { postcard: string; stamp: string };
  };
  now: {
    label: string;
    title: string;
    period: string;
    text: string;
    editHint: string;
    changes: (n: number) => string;
    reset: string;
    saved: string;
    rendered: string;
    roleLine: string;
    points: string[];
  };
  highlights: { label: string; title: string; items: { title: string; text: string }[] };
  skills: { label: string; title: string; groups: { frontend: string; backend: string; data: string } };
  ai: { label: string; title: string; text: string; lines: string[] };
  contact: { label: string; title: string; text: string; email: string; copied: string; cv: string };
  palette: { placeholder: string; hint: string; goTo: string; actions: { copyEmail: string; switchLang: string; theme: string; openLinkedin: string; openTelegram: string; downloadCv: string; source: string } };
  footer: { built: string; source: string };
};

export const DICT: Record<Lang, Dict> = {
  en: {
    meta: {
      title: "Maksym Kalishenko · Web Tech Lead & Senior Full-Stack Engineer",
      description: "Web tech lead and senior full-stack engineer with {years}+ years of experience. Scroll through ten years of the web, from jQuery to React 19.",
    },
    nav: { story: "Story", now: "Now", skills: "Stack", contact: "Contact" },
    intro: {
      kicker: "Web Tech Lead · Senior Full-Stack Engineer",
      role: "I build web apps in TypeScript, from the first component to the last microservice.",
      lead: "I've been shipping for the web since 2015. The web changed its look four times since then, and so did my code.",
      travel: "Scroll to travel through time",
      from: "2015",
      to: "now",
      ctaContact: "Let's talk",
      ctaCv: "Download CV",
      stats: [
        { value: "{years}+", label: "years in production" },
        { value: "24", label: "LinkedIn recommendations" },
        { value: "5", label: "startups taken to production" },
      ],
    },
    hud: { label: "year" },
    eras: [
      {
        id: "e2015",
        year: 2015,
        period: "2015 — 2017",
        place: "Kremenchuk",
        company: "Web-Dev → BuildWeb",
        role: "Frontend & Backend Developer",
        title: "jQuery, Bootstrap and FTP",
        text: "My first commercial job. Turnkey responsive websites on WordPress, Joomla and a custom Smarty CMS, deployed by dragging files into FileZilla.",
        points: ["Responsive sites before it was the default", "WordPress and Joomla themes from scratch", "A custom CMS on Smarty templates"],
        stack: ["jQuery", "Bootstrap 3", "PHP", "MySQL", "WordPress"],
      },
      {
        id: "break",
        year: 2017,
        period: "2017 — 2019",
        place: "Budapest",
        company: "",
        role: "",
        title: "A pause in Budapest",
        text: "I moved to Budapest and took a break from work. Good coffee, long walks along the Danube.",
        points: [],
        stack: [],
      },
      {
        id: "e2019",
        year: 2019,
        period: "2019 — 2021",
        place: "Kyiv",
        company: "THE CAPITAL → Terrapromo",
        role: "Full-Stack Developer",
        title: "Material cards and real estate",
        text: "Real estate websites with 3D tours, corporate sites, custom WordPress themes and plugins, WooCommerce, Laravel and Yii2. At Terrapromo I led my first small team of juniors.",
        points: ["3D imagery for real estate listings", "WooCommerce, Laravel, Yii2, XML and PDF exports", "First team lead role"],
        stack: ["WordPress", "WooCommerce", "Laravel", "SCSS", "Gulp"],
      },
      {
        id: "e2021",
        year: 2021,
        period: "2021 — 2023",
        place: "Kyiv",
        company: "Dinamicka Development",
        role: "Full-Stack Developer",
        title: "Dashboards that update live",
        text: "Client projects end to end: a real-time sports analytics dashboard with a video editor, a finance CRM, a Unity ↔ React SDK, and about 85% of the back end for an HR CRM.",
        points: ["Real-time updates over Socket.IO", "NestJS microservices with RabbitMQ", "Rewrote a legacy Django app as an SPA"],
        stack: ["React", "Vue", "NestJS", "Prisma", "RabbitMQ", "Mapbox"],
      },
      {
        id: "e2023",
        year: 2023,
        period: "2023 — 2025",
        place: "Remote",
        company: "Sygnal.io",
        role: "Full-Stack Developer",
        title: "A SaaS product, front to back",
        text: "I owned the front end of a SaaS dashboard, built the Next.js landing page and help center, extended the Go microservices and led the React 19 migration.",
        points: ["React + Relay + shadcn/ui", "Go services over gRPC, every feature with tests", "bun, rspack and Biome in the toolchain"],
        stack: ["React 19", "Relay", "Next.js", "Go", "gRPC", "DynamoDB"],
      },
    ],
    mock: {
      e2015: {
        brand: "WebStudio",
        nav: ["Home", "Services", "Portfolio", "Contacts"],
        slides: ["Responsive design!", "WordPress themes", "SEO friendly"],
        more: "Learn more »",
        footer: "© 2015 All rights reserved. Best viewed in Chrome.",
      },
      e2019: {
        appbar: "Real Estate",
        listings: [
          { title: "Riverside apartments", price: "from $68 000" },
          { title: "Park residence", price: "from $95 000" },
        ],
        tour: "3D tour",
      },
      e2021: { title: "Match analytics", live: "LIVE", home: "Home", away: "Away", feed: ["Shot on target · 63'", "Corner · 61'", "Yellow card · 58'"] },
      e2023: { title: "Analytics", search: "Search…", tabs: ["Overview", "Products", "Users"], metric: "Active users", metricValue: "12 480", badge: "React 19" },
      pause: { postcard: "Greetings from Budapest", stamp: "2017" },
    },
    now: {
      label: "Now",
      title: "Today I lead web development",
      period: "2025 — now",
      text: "Web tech lead and senior developer at CODEVOG, on a B2B web platform and a marketing SaaS product (NDA). Before that, a few months of freelance full-stack work.",
      editHint: "this code is live: click any value and change it",
      changes: (n) => (n === 1 ? "1 change" : `${n} changes`),
      reset: "reset",
      saved: "⌘S · PR #42 opened to maksym/me (just kidding)",
      rendered: "rendered",
      roleLine: "Web Tech Lead",
      points: ["Lead web development on client projects", "React, TypeScript, Vite, Next.js", "Claude Code every day, every line still reviewed"],
    },
    highlights: {
      label: "Highlights",
      title: "Things I'm proud of",
      items: [
        { title: "Real-time sports analytics", text: "WebSocket dashboard with multi-camera video and live event sync." },
        { title: "React 19 + Relay migration", text: "Moved a large app to React 19 and cut a lot of legacy code on the way." },
        { title: "Unity ↔ React SDK", text: "A typed SDK connecting Unity 3D WebGL games to a React dashboard." },
        { title: "Mapbox editor", text: "Fast geometry editing and 3D scenes for a real estate SaaS." },
        { title: "Go microservices", text: "New features across services talking over gRPC, every one shipped with tests." },
        { title: "Mentoring", text: "Growth plans for juniors, Storybook docs and a standard PR review process." },
      ],
    },
    skills: { label: "Stack", title: "Tools I reach for", groups: { frontend: "Front end", backend: "Back end", data: "Data, cloud & tooling" } },
    ai: {
      label: "AI workflow",
      title: "I ship with an AI pair",
      text: "Claude Code is part of my daily routine: writing features, reviewing pull requests, exploring unfamiliar code. I still read every line before it ships.",
      lines: ["$ claude \"review this pull request\"", "✓ read 14 files", "✓ found 2 edge cases in useCheckout()", "✓ suggested tests for both", "$ git commit -m \"fix: handle empty cart\""],
    },
    contact: {
      label: "Contact",
      title: "Let's build something",
      text: "Have a product, a project or just a question? The fastest way to reach me is email or Telegram.",
      email: "Copy email",
      copied: "Copied!",
      cv: "CV (PDF)",
    },
    palette: {
      placeholder: "Type a command or search…",
      hint: "to open",
      goTo: "Go to",
      actions: {
        copyEmail: "Copy email",
        switchLang: "Перейти українською",
        theme: "Toggle light / dark theme",
        openLinkedin: "Open LinkedIn",
        openTelegram: "Message on Telegram",
        downloadCv: "Download CV",
        source: "View source on GitHub",
      },
    },
    footer: { built: "Built with Next.js, Motion and bun. Every era above is plain React and CSS. Hosted for free on GitHub Pages.", source: "Source" },
  },
  uk: {
    meta: {
      title: "Максим Калішенко · Web Tech Lead та Senior Full-Stack інженер",
      description: "Web tech lead і senior full-stack інженер, понад {years} років досвіду. Прогорніть десять років вебу: від jQuery до React 19.",
    },
    nav: { story: "Історія", now: "Зараз", skills: "Стек", contact: "Контакти" },
    intro: {
      kicker: "Web Tech Lead · Senior Full-Stack інженер",
      role: "Створюю вебзастосунки на TypeScript: від першого компонента до останнього мікросервісу.",
      lead: "Роблю веб з 2015 року. Відтоді веб чотири рази змінив свій вигляд, а разом із ним і мій код.",
      travel: "Прокрутіть, щоб подорожувати в часі",
      from: "2015",
      to: "зараз",
      ctaContact: "Написати мені",
      ctaCv: "Завантажити CV",
      stats: [
        { value: "{years}+", label: "років у продакшні" },
        { value: "24", label: "рекомендації в LinkedIn" },
        { value: "5", label: "стартапів до продакшну" },
      ],
    },
    hud: { label: "рік" },
    eras: [
      {
        id: "e2015",
        year: 2015,
        period: "2015 — 2017",
        place: "Кременчук",
        company: "Web-Dev → BuildWeb",
        role: "Frontend & Backend Developer",
        title: "jQuery, Bootstrap і FTP",
        text: "Моя перша комерційна робота. Адаптивні сайти «під ключ» на WordPress, Joomla та власній CMS на Smarty, деплой перетягуванням файлів у FileZilla.",
        points: ["Адаптивні сайти, коли це ще не було нормою", "Теми WordPress і Joomla з нуля", "Власна CMS на шаблонах Smarty"],
        stack: ["jQuery", "Bootstrap 3", "PHP", "MySQL", "WordPress"],
      },
      {
        id: "break",
        year: 2017,
        period: "2017 — 2019",
        place: "Будапешт",
        company: "",
        role: "",
        title: "Пауза в Будапешті",
        text: "Переїхав до Будапешта й узяв перерву в роботі. Хороша кава, довгі прогулянки вздовж Дунаю.",
        points: [],
        stack: [],
      },
      {
        id: "e2019",
        year: 2019,
        period: "2019 — 2021",
        place: "Київ",
        company: "THE CAPITAL → Terrapromo",
        role: "Full-Stack Developer",
        title: "Material-картки й нерухомість",
        text: "Сайти нерухомості з 3D-турами, корпоративні сайти, власні теми й плагіни WordPress, WooCommerce, Laravel і Yii2. У Terrapromo вперше керував невеликою командою junior-розробників.",
        points: ["3D-візуалізації для об'єктів нерухомості", "WooCommerce, Laravel, Yii2, експорт у XML і PDF", "Перша роль тимліда"],
        stack: ["WordPress", "WooCommerce", "Laravel", "SCSS", "Gulp"],
      },
      {
        id: "e2021",
        year: 2021,
        period: "2021 — 2023",
        place: "Київ",
        company: "Dinamicka Development",
        role: "Full-Stack Developer",
        title: "Дашборди, що оновлюються наживо",
        text: "Клієнтські проєкти від і до: спортивний аналітичний дашборд у реальному часі з відеоредактором, фінансова CRM, SDK Unity ↔ React і близько 85% бекенду HR CRM.",
        points: ["Оновлення в реальному часі через Socket.IO", "Мікросервіси на NestJS з RabbitMQ", "Переписав застарілий Django-застосунок як SPA"],
        stack: ["React", "Vue", "NestJS", "Prisma", "RabbitMQ", "Mapbox"],
      },
      {
        id: "e2023",
        year: 2023,
        period: "2023 — 2025",
        place: "Віддалено",
        company: "Sygnal.io",
        role: "Full-Stack Developer",
        title: "SaaS-продукт від фронтенду до бекенду",
        text: "Повністю відповідав за фронтенд SaaS-дашборда, зробив лендинг і довідковий центр на Next.js, розширював мікросервіси на Go й провів міграцію на React 19.",
        points: ["React + Relay + shadcn/ui", "Сервіси на Go через gRPC, кожна фіча з тестами", "bun, rspack і Biome в інструментах"],
        stack: ["React 19", "Relay", "Next.js", "Go", "gRPC", "DynamoDB"],
      },
    ],
    mock: {
      e2015: {
        brand: "ВебСтудія",
        nav: ["Головна", "Послуги", "Портфоліо", "Контакти"],
        slides: ["Адаптивний дизайн!", "Теми для WordPress", "SEO-оптимізація"],
        more: "Детальніше »",
        footer: "© 2015 Усі права захищено. Найкраще у Chrome.",
      },
      e2019: {
        appbar: "Нерухомість",
        listings: [
          { title: "ЖК «Над річкою»", price: "від $68 000" },
          { title: "Парк-резиденс", price: "від $95 000" },
        ],
        tour: "3D-тур",
      },
      e2021: { title: "Аналітика матчу", live: "НАЖИВО", home: "Господарі", away: "Гості", feed: ["Удар у площину · 63'", "Кутовий · 61'", "Жовта картка · 58'"] },
      e2023: { title: "Аналітика", search: "Пошук…", tabs: ["Огляд", "Продукти", "Користувачі"], metric: "Активні користувачі", metricValue: "12 480", badge: "React 19" },
      pause: { postcard: "Привіт із Будапешта", stamp: "2017" },
    },
    now: {
      label: "Зараз",
      title: "Сьогодні я керую веброзробкою",
      period: "2025 — дотепер",
      text: "Web tech lead і senior-розробник у CODEVOG: B2B-вебплатформа та маркетинговий SaaS-продукт (NDA). Перед цим кілька місяців full-stack фрилансу.",
      editHint: "цей код живий: клікніть будь-яке значення й змініть його",
      changes: (n) => (n === 1 ? "1 зміна" : n < 5 ? `${n} зміни` : `${n} змін`),
      reset: "скинути",
      saved: "⌘S · PR #42 надіслано до maksym/me (жартую)",
      rendered: "відрендерено",
      roleLine: "Web Tech Lead",
      points: ["Керую веброзробкою на клієнтських проєктах", "React, TypeScript, Vite, Next.js", "Claude Code щодня, кожен рядок усе одно рев'юю"],
    },
    highlights: {
      label: "Найкраще",
      title: "Чим я пишаюся",
      items: [
        { title: "Спортивна аналітика в реальному часі", text: "Дашборд на WebSockets з відео з кількох камер і синхронізацією подій." },
        { title: "Міграція на React 19 + Relay", text: "Переніс великий застосунок на React 19 і прибрав багато легасі-коду." },
        { title: "SDK Unity ↔ React", text: "Типізований SDK, що поєднує ігри на Unity 3D WebGL з дашбордом на React." },
        { title: "Редактор на Mapbox", text: "Швидке редагування геометрії та 3D-сцени для SaaS у сфері нерухомості." },
        { title: "Мікросервіси на Go", text: "Нові фічі в кількох сервісах через gRPC, кожна з тестами." },
        { title: "Менторство", text: "Плани розвитку для junior-розробників, документація в Storybook і стандартний процес рев'ю." },
      ],
    },
    skills: { label: "Стек", title: "Інструменти, якими працюю", groups: { frontend: "Фронтенд", backend: "Бекенд", data: "Дані, хмара й інструменти" } },
    ai: {
      label: "Робота з AI",
      title: "Працюю в парі з AI",
      text: "Claude Code — частина мого щоденного процесу: нові фічі, рев'ю пул-реквестів, розбір незнайомого коду. Кожен рядок я все одно читаю перед релізом.",
      lines: ["$ claude \"переглянь цей пул-реквест\"", "✓ прочитано 14 файлів", "✓ знайдено 2 крайні випадки в useCheckout()", "✓ запропоновано тести для обох", "$ git commit -m \"fix: handle empty cart\""],
    },
    contact: {
      label: "Контакти",
      title: "Створимо щось разом",
      text: "Маєте продукт, проєкт чи просто запитання? Найшвидше зі мною зв'язатися через email або Telegram.",
      email: "Скопіювати email",
      copied: "Скопійовано!",
      cv: "CV (PDF)",
    },
    palette: {
      placeholder: "Введіть команду або пошук…",
      hint: "щоб відкрити",
      goTo: "Перейти до",
      actions: {
        copyEmail: "Скопіювати email",
        switchLang: "Switch to English",
        theme: "Світла / темна тема",
        openLinkedin: "Відкрити LinkedIn",
        openTelegram: "Написати в Telegram",
        downloadCv: "Завантажити CV",
        source: "Код сайту на GitHub",
      },
    },
    footer: { built: "Зроблено на Next.js, Motion і bun. Кожна епоха вище — звичайні React і CSS. Хоститься безкоштовно на GitHub Pages.", source: "Код" },
  },
};
