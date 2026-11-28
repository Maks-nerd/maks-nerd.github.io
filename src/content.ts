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

type Job = { company: string; role: string; period: string; place: string; stack: string[]; points: string[] };

export type Dict = {
  meta: { title: string; description: string };
  nav: { about: string; work: string; skills: string; contact: string };
  hero: { edit: string; edits: (n: number) => string; reset: string; hint: string; compiled: string; role: string; summary: string; ctaContact: string; ctaCv: string; years: string };
  about: { label: string; text: string; stats: { value: string; label: string }[] };
  work: { label: string; title: string; swipe: string; jobs: Job[]; earlier: string; earlierText: string };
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
      description: "Web tech lead and senior full-stack engineer with {years}+ years of experience. React, Next.js, TypeScript, Node.js, Go.",
    },
    nav: { about: "About", work: "Work", skills: "Skills", contact: "Contact" },
    hero: {
      edit: "click any value in the code and change it",
      edits: (n) => (n === 1 ? "1 edit" : `${n} edits`),
      reset: "reset",
      hint: "then scroll to compile",
      compiled: "compiled in 0.9s",
      role: "Web Tech Lead · Senior Front-End & Full-Stack Engineer",
      summary: "I build web apps in TypeScript, from the first component to the last microservice.",
      ctaContact: "Let's talk",
      ctaCv: "Download CV",
      years: "years in production",
    },
    about: {
      label: "About",
      text: "I'm a front-end and full-stack engineer with {years}+ years of commercial experience. React and Next.js on the front end, Node.js or Go behind them, running in the cloud. I've worked for startups and enterprise clients, built a SaaS front end from scratch, mentored engineers and set code standards for large GraphQL-driven UIs. Right now I lead web development at an outstaff company.",
      stats: [
        { value: "{years}+", label: "years of commercial experience" },
        { value: "24", label: "recommendations on LinkedIn" },
        { value: "5", label: "startup products taken to production" },
        { value: "85%", label: "of an HR CRM back end written by me" },
      ],
    },
    work: {
      label: "Experience",
      title: "Where I've shipped",
      swipe: "swipe",
      jobs: [
        {
          company: "CODEVOG",
          role: "Web Tech Lead / Senior Developer",
          period: "2025 — now",
          place: "Remote",
          stack: ["React", "TypeScript", "Vite", "Next.js"],
          points: [
            "Lead web development on outstaff client projects.",
            "Build and maintain a B2B web platform and a marketing SaaS product (NDA).",
            "Use Claude Code daily for writing and reviewing code.",
          ],
        },
        {
          company: "Freelance",
          role: "Full-Stack Developer",
          period: "2025",
          place: "Kyiv",
          stack: ["Next.js", "React", "TypeScript", "APIs"],
          points: ["Full-stack work for clients: front ends plus the back end behind them (APIs, database, deployment)."],
        },
        {
          company: "Sygnal.io",
          role: "Full-Stack Developer",
          period: "2023 — 2025",
          place: "Remote",
          stack: ["React", "Relay", "Next.js", "Go", "gRPC", "DynamoDB"],
          points: [
            "Owned the front end of a SaaS dashboard: auth, users, analytics, product catalog, themes.",
            "Built the Next.js landing page and a help center with Algolia search.",
            "Extended Go microservices and led the React 19 migration.",
          ],
        },
        {
          company: "Dinamicka Development",
          role: "Full-Stack Developer",
          period: "2021 — 2023",
          place: "Kyiv",
          stack: ["React", "Vue", "NestJS", "Prisma", "RabbitMQ", "Mapbox"],
          points: [
            "Shipped a finance CRM and a sports dashboard CRM on time.",
            "Built a real-time sports analytics dashboard with a video editor.",
            "Rewrote a legacy Django app as an SPA; wrote ~85% of an HR CRM back end.",
          ],
        },
      ],
      earlier: "2015 — 2021",
      earlierText: "Terrapromo, THE CAPITAL, BuildWeb, Web-Dev: corporate and real estate websites, WordPress, WooCommerce, Laravel, Yii2, and my first team of junior developers.",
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
      lines: [
        "$ claude \"review this pull request\"",
        "✓ read 14 files",
        "✓ found 2 edge cases in useCheckout()",
        "✓ suggested tests for both",
        "$ git commit -m \"fix: handle empty cart\"",
      ],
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
    footer: { built: "Built with Next.js, Motion and a WebGL shader. Hosted for free on GitHub Pages.", source: "Source" },
  },
  uk: {
    meta: {
      title: "Максим Калішенко · Web Tech Lead та Senior Full-Stack інженер",
      description: "Web tech lead і senior full-stack інженер з досвідом понад {years} років. React, Next.js, TypeScript, Node.js, Go.",
    },
    nav: { about: "Про мене", work: "Досвід", skills: "Стек", contact: "Контакти" },
    hero: {
      edit: "клікніть будь-яке значення в коді й змініть його",
      edits: (n) => (n === 1 ? "1 зміна" : n < 5 ? `${n} зміни` : `${n} змін`),
      reset: "скинути",
      hint: "потім прокрутіть, щоб скомпілювати",
      compiled: "скомпільовано за 0.9с",
      role: "Web Tech Lead · Senior Front-End та Full-Stack інженер",
      summary: "Створюю вебзастосунки на TypeScript: від першого компонента до останнього мікросервісу.",
      ctaContact: "Написати мені",
      ctaCv: "Завантажити CV",
      years: "років у продакшні",
    },
    about: {
      label: "Про мене",
      text: "Я front-end і full-stack інженер з понад {years} роками комерційного досвіду. React і Next.js на фронтенді, Node.js або Go на бекенді, усе це в хмарі. Працював зі стартапами й великими клієнтами, з нуля запускав фронтенд SaaS-продукту, менторив інженерів і встановлював стандарти коду для великих інтерфейсів на GraphQL. Зараз керую веброзробкою в аутстаф-компанії.",
      stats: [
        { value: "{years}+", label: "років комерційного досвіду" },
        { value: "24", label: "рекомендації в LinkedIn" },
        { value: "5", label: "стартапів, доведених до продакшну" },
        { value: "85%", label: "бекенду HR CRM написав я" },
      ],
    },
    work: {
      label: "Досвід",
      title: "Де я запускав продукти",
      swipe: "гортайте",
      jobs: [
        {
          company: "CODEVOG",
          role: "Web Tech Lead / Senior Developer",
          period: "2025 — дотепер",
          place: "Віддалено",
          stack: ["React", "TypeScript", "Vite", "Next.js"],
          points: [
            "Керую веброзробкою на клієнтських аутстаф-проєктах.",
            "Розробляю B2B-вебплатформу та маркетинговий SaaS-продукт (NDA).",
            "Щодня пишу й рев'юю код разом із Claude Code.",
          ],
        },
        {
          company: "Фриланс",
          role: "Full-Stack Developer",
          period: "2025",
          place: "Київ",
          stack: ["Next.js", "React", "TypeScript", "API"],
          points: ["Full-stack проєкти для клієнтів: фронтенд і бекенд під ним (API, база даних, деплой)."],
        },
        {
          company: "Sygnal.io",
          role: "Full-Stack Developer",
          period: "2023 — 2025",
          place: "Віддалено",
          stack: ["React", "Relay", "Next.js", "Go", "gRPC", "DynamoDB"],
          points: [
            "Повністю відповідав за фронтенд SaaS-дашборда: авторизація, користувачі, аналітика, каталог, теми.",
            "Зробив лендинг на Next.js і довідковий центр з пошуком Algolia.",
            "Розширював Go-мікросервіси й провів міграцію на React 19.",
          ],
        },
        {
          company: "Dinamicka Development",
          role: "Full-Stack Developer",
          period: "2021 — 2023",
          place: "Київ",
          stack: ["React", "Vue", "NestJS", "Prisma", "RabbitMQ", "Mapbox"],
          points: [
            "Вчасно здав фінансову CRM і CRM зі спортивним дашбордом.",
            "Зробив спортивний аналітичний дашборд у реальному часі з відеоредактором.",
            "Переписав застарілий Django-застосунок як SPA; написав ~85% бекенду HR CRM.",
          ],
        },
      ],
      earlier: "2015 — 2021",
      earlierText: "Terrapromo, THE CAPITAL, BuildWeb, Web-Dev: корпоративні сайти й сайти нерухомості, WordPress, WooCommerce, Laravel, Yii2 і моя перша команда junior-розробників.",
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
      lines: [
        "$ claude \"переглянь цей пул-реквест\"",
        "✓ прочитано 14 файлів",
        "✓ знайдено 2 крайні випадки в useCheckout()",
        "✓ запропоновано тести для обох",
        "$ git commit -m \"fix: handle empty cart\"",
      ],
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
    footer: { built: "Зроблено на Next.js, Motion і WebGL-шейдері. Хоститься безкоштовно на GitHub Pages.", source: "Код" },
  },
};
