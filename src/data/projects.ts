export const projects = [
  {
    name: 'CF Performance Mirror',
    category: 'Developer tools',
    description: 'A cross-browser extension for Codeforces analytics, practice filtering and submission tracking.',
    detail: '2,500+ installs · 400+ daily active users',
    technologies: 'React / TypeScript / REST APIs',
    href: 'https://github.com/pritamahanta/cf-performance-mirror',
  },
  {
    name: 'CodeTrail',
    category: 'Applied AI',
    description: 'An AI agent that investigates GitHub repositories using tool calling, code analysis and hybrid retrieval.',
    detail: 'Commit-level citations · Dependency graphs',
    technologies: 'Python / FastAPI / PostgreSQL / Redis',
    href: 'https://github.com/pritamahanta/codetrail',
  },
  {
    name: 'Pash',
    category: 'Systems programming',
    description: 'A POSIX Unix shell in C with process management, job control and an interactive web terminal.',
    detail: 'Process control · Concurrent shell sessions',
    technologies: 'C / POSIX / Docker / WebSockets',
    href: 'https://github.com/pritamahanta/Pash',
  },
] as const
