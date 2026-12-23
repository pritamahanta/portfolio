export const projects = [
  {
    id: 'cfpm',
    name: 'CF Performance Mirror',
    category: 'Developer tools',
    description: 'A cross-browser extension for Codeforces analytics, personalized practice filters, and submission tracking. Built to make competitive programming practice more focused.',
    detail: 'TTL caching · Request deduplication · Rate limiting',
    technologies: ['React', 'TypeScript', 'REST APIs'],
    href: 'https://github.com/pritamahanta/cf-performance-mirror',
    links: [
      { label: 'Chrome Store', href: 'https://chromewebstore.google.com/detail/cf-performance-mirror/lpbkkcofbkmghobeeeipbdgohbckcdgj' },
      { label: 'Firefox Add-ons', href: 'https://addons.mozilla.org/en-US/firefox/addon/cf-performance-mirror-firefox/' },
    ],
    metrics: [
      { value: '2,500+', label: 'Installs' },
      { value: '400+', label: 'Daily active users' },
      { value: '4.9/5', label: 'User rating' },
    ],
  },
  {
    id: 'codetrail',
    name: 'CodeTrail',
    category: 'Applied AI',
    description: 'An AI agent that investigates GitHub repositories through code analysis, iterative tool calling, and hybrid retrieval.',
    detail: 'Commit-level citations · Dependency graphs',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    href: 'https://github.com/pritamahanta/codetrail',
    links: [{ label: 'Live app', href: 'https://codetrail-vj98.onrender.com/' }],
  },
  {
    id: 'pash',
    name: 'Pash',
    category: 'Systems programming',
    description: 'A POSIX Unix shell in C with process management, job control, pipelines, and a browser-based terminal.',
    detail: 'Process control · Concurrent shell sessions',
    technologies: ['C', 'POSIX', 'Docker', 'WebSockets'],
    href: 'https://github.com/pritamahanta/Pash',
    links: [{ label: 'Live terminal', href: 'https://pash-hp1u.onrender.com/' }],
  },
] as const

export type Project = (typeof projects)[number]
export type ProjectId = Project['id']
