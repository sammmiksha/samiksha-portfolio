// The single source for everything in the project book. Edit here only.
//
// A thumbnail is picked up automatically from src/assets/projects/<id>.webp.
// Leave a field `null` when there is nothing verified to say: the book shows a
// "not written yet" note for text and hides the button for links.
// Copy is taken from each project's README and Samiksha's own journal notes.

const shots = import.meta.glob('../assets/projects/*.webp', { eager: true, import: 'default', query: '?url' });

const entries = [
  {
    id: 'website-audit',
    name: 'Website Audit Platform',
    tagline: 'A full website health report from a single URL.',
    stack: ['React', 'Vite', 'Python', 'FastAPI', 'Playwright', 'PostgreSQL', 'SQLite', 'Docker'],
    github: 'https://github.com/sammmiksha/website-audit-platform',
    live: 'https://website-audit-platform-hazel.vercel.app',
    problem: 'Checking a website for issues by hand is slow and inconsistent.',
    solution:
      'Crawls a site and runs it through four audit engines, then produces a scored, readable report of what works, what is broken and how to fix it.',
    features: [
      'Technical, SEO, accessibility and mobile audits',
      'Fast static crawl with a Playwright fallback for single-page apps',
      '0–100 score per category plus an overall health score',
      'Actionable fixes and audit history',
    ],
    challenges: ['Combining lightweight parsing with headless-browser crawling.'],
    learned: ['Structuring a crawler behind a clean API.', 'Documenting architecture clearly.'],
    intro: 'Paste a link and this one gives the whole website a check-up!',
  },
  {
    id: 'desktop-pet',
    name: 'Desktop Pet',
    tagline: 'Buddy, a friendly puppy who lives on your Windows desktop.',
    stack: ['Electron', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
    github: 'https://github.com/sammmiksha/desktop-pet',
    live: 'https://desktop-pet-ten.vercel.app',
    problem: 'Desktops are static and impersonal. A small companion makes them feel more alive.',
    solution: 'An Electron app where Buddy wanders the screen, turns toward your cursor and gives configurable break reminders.',
    features: [
      'Walking, scratching, stretching, yawning and sleeping poses',
      'Roams the desktop and can be dragged around',
      'Custom break reminders and messages',
      'Runs locally with no telemetry or account',
    ],
    challenges: ['Managing character animation states.', 'Fixing proportions through a structured redesign brief.'],
    learned: ['Building a desktop app with Electron.'],
    intro: 'Meet Buddy! He reminds you to take breaks. Good boy.',
  },
  {
    id: 'tullip',
    name: 'TULLIP – Expense Tracker',
    tagline: 'A calm, local-first money journal for spending, savings and small wins.',
    stack: ['React', 'TypeScript', 'Vite', 'Capacitor', 'SQLite', 'IndexedDB'],
    github: 'https://github.com/sammmiksha/TULLIP',
    live: 'https://tullip.patilsamiksha179.workers.dev/',
    problem: 'Managing money can feel overwhelming, and most tools want an account or a bank connection.',
    solution: 'A personal finance journal that keeps every record on the device, in the browser or as a native Android app.',
    features: [
      'Income, expense and transfer journal with receipts',
      'Wish jars that track money actually reserved',
      'Budgets, calendar and monthly reports',
      'PDF and CSV statements, JSON backups and an app lock',
    ],
    challenges: null,
    learned: null,
    intro: 'My little money journal. Money today, wishes tomorrow!',
  },
  {
    id: 'ordertracker',
    name: 'OrderTracker',
    tagline: 'One place to follow parcels from Indian shops and couriers.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'Vite'],
    github: 'https://github.com/sammmiksha/ordertracker',
    live: null,
    problem: 'Parcel updates are scattered across separate shopping apps and courier websites.',
    solution: 'A privacy-first web app built around consignment IDs, Indian logistics hubs and a delivery timeline.',
    features: [
      'Detects the courier from the consignment number',
      'Map of India showing the last scanned hub',
      'Arriving today, tomorrow and later this week',
      'Step-by-step scan history for each parcel',
    ],
    challenges: null,
    learned: null,
    intro: 'Where is my parcel? This one knows which hub to look at.',
  },
  {
    id: 'cost-optimization',
    name: 'Cost Optimization Platform',
    tagline: 'KitchenOptima: ordering and staffing plans for restaurants.',
    stack: ['Python', 'FastAPI', 'OR-Tools', 'PostgreSQL', 'SQLite', 'JavaScript', 'HTML', 'Chart.js'],
    github: 'https://github.com/sammmiksha/kitchenoptima',
    live: null,
    problem: 'Most restaurant owners guess when deciding how much food to order and how to staff each week.',
    solution: 'Turns sales history, recipes, stock and supplier costs into specific recommendations that explain themselves.',
    features: [
      'Weekly ingredient ordering based on forecast demand',
      'Shift scheduling with an OR-Tools solver',
      'Recipe margin and food cost tracking',
      'Plain-English reasons and manual overrides',
    ],
    challenges: [
      'Repositioning a general platform into a focused niche product.',
      'Designing onboarding and overrides so non-technical owners stay in control.',
    ],
    learned: ['Turning solver output into humanized, actionable recommendations.'],
    intro: 'Maths in the kitchen! It plans the week so owners can stop guessing.',
  },
  {
    id: 'postmortem-ai',
    name: 'PostMortem-AI',
    tagline: 'Turns raw incident reports into structured postmortems, locally.',
    stack: ['React', 'Vite', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Ollama', 'Docker'],
    github: 'https://github.com/sammmiksha/PostMortem-AI',
    live: null,
    problem:
      'Writing postmortems by hand takes time, which leads to inconsistent documentation, late root cause analysis and lost knowledge.',
    solution:
      'An incident intelligence platform that writes the postmortem, traces likely commits and searches past incidents using locally hosted models.',
    features: [
      'AI-generated incident reports through a local LLM',
      'Git root cause analysis with ranked commits',
      'Similar-incident search over vector embeddings',
      'Generated regression tests, alert rules and runbooks',
    ],
    challenges: [
      'Building reliable AI workflows while keeping reports accurate and explainable.',
      'Balancing automation with human-readable documentation standards.',
    ],
    learned: [
      'Designing prompts that consistently generate structured engineering reports.',
      'Creating schemas that store incident history and generated analyses.',
    ],
    intro: 'When something breaks, this one helps the team learn from it.',
  },
  {
    id: 'flimfare',
    name: 'FlimFare',
    tagline: 'A retro digital photobooth that runs entirely in the browser.',
    stack: ['React', 'Vite', 'JavaScript', 'Fabric.js', 'WebRTC', 'HTML', 'CSS'],
    github: 'https://github.com/sammmiksha/FlimFare',
    live: 'https://sammmiksha.github.io/FlimFare/',
    problem: 'Most online photo editors feel complex and lose the instant, nostalgic feel of a photo booth.',
    solution: 'Capture from the webcam, decorate with stickers and text, and export printable strips without leaving the browser.',
    features: [
      'Webcam capture with countdown, or photo upload',
      'Polaroid, Digicam and Film Strip layouts',
      'Drag, resize and rotate stickers and text',
      'High-resolution PNG, JPEG and WEBP export',
    ],
    challenges: [
      'Cropping images to fit frames with different aspect ratios.',
      'Keeping exports sharp enough to print with high-DPI rendering.',
    ],
    learned: [
      'Engineering Fabric.js workflows for drag, resize, rotate and layers.',
      'Designing a fully client-side architecture that preserves privacy.',
    ],
    intro: 'Say cheese! Snap, style, export, repeat.',
  },
];

export const projects = entries.map((p) => ({ ...p, image: shots[`../assets/projects/${p.id}.webp`] ?? null }));
