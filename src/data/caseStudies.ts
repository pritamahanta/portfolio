import type { ProjectId } from './projects'

type FlowStep = { title: string; description: string }
type CaseStudy = {
  period: string
  problem: string
  solution: string
  stack: readonly string[]
  flows: readonly { title: string; steps: readonly FlowStep[] }[]
  decisions: readonly { title: string; description: string }[]
  outcome: string
  limitations: string
}

export const caseStudies: Record<ProjectId, CaseStudy> = {
  cfpm: {
    period: 'August 2026',
    problem: 'Competitive programmers need to understand where they spend time, which problems they struggle with, and what to practice next. Native profile and problemset pages do not expose all of those personalized views in one place.',
    solution: 'CF Performance Mirror adds timing analytics, personal practice filters, a timer and friend-submission visibility directly to existing Codeforces pages. The extension integrates with public Codeforces APIs and browser storage without requiring a separate backend.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'WebExtension APIs', 'IndexedDB'],
    flows: [
      {
        title: 'Client-side data flow',
        steps: [
          { title: 'Codeforces page', description: 'Identify the profile, problem or problemset context.' },
          { title: 'Request coordination', description: 'Reuse in-flight requests and cached public data; pace API calls.' },
          { title: 'Process submissions', description: 'Compute timings, attempts, status and practice filters.' },
          { title: 'Native integration', description: 'Render the relevant extension controls and results on the page.' },
        ],
      },
    ],
    decisions: [
      { title: 'Cache public metadata', description: 'Store public metadata with a 15-minute TTL. The problem archive is cached in IndexedDB across tabs, with storage fallbacks.' },
      { title: 'Deduplicate and pace requests', description: 'Share in-flight requests, batch supported lookups, and coordinate the interval between API requests across tabs when browser capabilities allow.' },
      { title: 'Preserve native workflows', description: 'Integrate controls and filtered results into the existing problemset instead of forcing users into a separate dashboard.' },
    ],
    outcome: 'As of December 2026, the extension had 2,500+ installs, 550+ weekly active users, 400+ daily active users, 420,000+ impressions and a 4.9/5 user rating, as reported in my resume.',
    limitations: 'The extension depends on Codeforces page structure and API behavior. Friend features require an existing Codeforces login; online checks are estimates based on recent profile observations and may take time to complete.',
  },
  codetrail: {
    period: 'December 2026',
    problem: 'A new codebase can be difficult to navigate. Keyword search alone may miss the implementation behind a question, while an AI answer without a source is difficult to trust.',
    solution: 'CodeTrail indexes a specific GitHub repository commit and lets an AI agent investigate questions using bounded, read-only tools. Its answers reference source locations and show an import-based dependency map derived from the indexed code.',
    stack: ['Python', 'FastAPI', 'PydanticAI', 'PostgreSQL', 'pgvector', 'Celery', 'Redis', 'React'],
    flows: [
      {
        title: 'Asynchronous indexing',
        steps: [
          { title: 'Commit snapshot', description: 'Resolve a public repository to a specific commit and record the snapshot.' },
          { title: 'Celery worker', description: 'Download the snapshot and analyze supported TypeScript source.' },
          { title: 'Structural index', description: 'Store source files, function-aware chunks and import edges in PostgreSQL.' },
          { title: 'Embeddings', description: 'Persist vector embeddings in pgvector and track indexing coverage.' },
        ],
      },
      {
        title: 'Investigation',
        steps: [
          { title: 'Question', description: 'Scope the request to an indexed snapshot.' },
          { title: 'Agent loop', description: 'Select and call bounded search, source-reading and navigation tools.' },
          { title: 'Hybrid retrieval', description: 'Combine keyword and vector results with Reciprocal Rank Fusion.' },
          { title: 'Evidence-backed answer', description: 'Return source citations, focused import maps and the tool trace.' },
        ],
      },
    ],
    decisions: [
      { title: 'Commit-level reproducibility', description: 'Bind indexed files and citations to the same snapshot so links refer to the code investigated, even if the repository changes later.' },
      { title: 'Separate indexing from requests', description: 'Run download and indexing work through Celery and Redis rather than blocking the API request; report progress to the client.' },
      { title: 'Evidence before generation', description: 'Use an iterative tool-calling agent with bounded source windows and hybrid retrieval, rather than treating similarity alone as proof.' },
    ],
    outcome: 'The application combines asynchronous repository indexing, saved investigation history, real-time progress streaming, commit-level source citations and visual dependency maps.',
    limitations: 'Structural analysis currently targets public TypeScript source. Import edges are not runtime call graphs, and semantic retrieval depends on embedding coverage. Source citations help verify answers but do not guarantee that every AI conclusion is correct.',
  },
  pash: {
    period: 'October 2025',
    problem: 'A Unix shell is a practical way to learn operating-system concepts: parsing, processes, inter-process communication, signals and terminal ownership.',
    solution: 'Pash implements a Unix-style shell in C using POSIX APIs, with a recursive-descent parser, pipelines, redirection, foreground and background jobs, and an interactive browser terminal backed by the real shell process.',
    stack: ['C', 'POSIX APIs', 'Node.js', 'node-pty', 'xterm.js', 'WebSockets', 'Docker'],
    flows: [
      {
        title: 'Command execution',
        steps: [
          { title: 'Read input', description: 'Read the line and expand supported environment variables.' },
          { title: 'Parse', description: 'Validate commands, pipelines and redirection before execution.' },
          { title: 'Create processes', description: 'Use fork, execvp, pipes and file descriptors to run external commands.' },
          { title: 'Manage jobs', description: 'Track process groups, forward signals and wait for foreground jobs.' },
        ],
      },
      {
        title: 'Remote terminal',
        steps: [
          { title: 'Browser', description: 'xterm.js captures input and displays terminal output.' },
          { title: 'WebSocket', description: 'Carry terminal input, output and resize messages.' },
          { title: 'Node.js PTY', description: 'node-pty connects the browser to a server-side pseudo-terminal.' },
          { title: 'Pash process', description: 'Run the actual shell in a non-root container environment.' },
        ],
      },
    ],
    decisions: [
      { title: 'Parse before forking', description: 'Validate the command structure with a recursive-descent parser before starting child processes.' },
      { title: 'Process-group job control', description: 'Use process groups and terminal ownership to coordinate foreground and background jobs and signal delivery.' },
      { title: 'Real shell over the web', description: 'Bridge browser terminal interaction to a server-side PTY over WebSockets; use session isolation and resource limits in the web deployment.' },
    ],
    outcome: 'The shell supports external commands, built-ins, pipelines, redirection, job control and persistent command history. The web terminal lets visitors interact with a server-side Pash process rather than a JavaScript shell simulation.',
    limitations: 'Pash is an educational shell, not a complete Bash replacement. Shell scripting and glob expansion are not supported, and the implementation does not claim full POSIX shell conformance.',
  },
}
