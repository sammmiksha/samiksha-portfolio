export const profile = {
  name: 'Samiksha Patil',
  location: 'Mumbai, India',
  availability: 'Open to internships and collaborations',
  email: 'patilsamiksha179@gmail.com',
  github: 'https://github.com/sammmiksha',
  linkedin: 'https://www.linkedin.com/in/sammmikshapatil',
  // Path inside /public. Replace the file, or point this at another one.
  resume: 'assets/resume.pdf',
  languages: ['English', 'Hindi', 'Marathi'],

  // Contact form backend (https://web3forms.com, free). Enter your email there, then
  // paste the access key you receive. The key is public by design, so it is safe here.
  // While it is empty the form hands the message to the visitor's own email app.
  contact: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '',
  },
};

export const about = {
  intro: [
    "I'm Samiksha, a full-stack developer and aspiring AI/ML systems engineer. I care about building clean, production-ready web APIs, data pipelines and intelligent tools that solve practical problems.",
    'I work mostly with React, FastAPI and PostgreSQL, with a growing focus on natural language processing and large language models.',
  ],
  education: {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Mumbai University',
    years: '2023–2026',
    note: 'CGPI 9.15 · Semester 6 GPA 9.8',
  },
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Full-stack development',
    'Backend engineering',
    'Cybersecurity',
    'Automation',
  ],
  exploring: ['NLP engineering', 'LLM applications', 'Open source contributions', 'Backend architecture'],
  goals: [
    'Advanced NLP and retrieval-augmented generation',
    'Distributed systems fundamentals',
    'Production cloud architecture',
    'MLOps and AI deployment workflows',
  ],
  approach: [
    { title: 'Clean APIs', text: 'Self-documenting, type-safe REST endpoints that make frontend integration smooth.' },
    { title: 'Scalable systems', text: 'Relational schemas, query indexing and backend caching designed for real traffic.' },
    { title: 'User-focused', text: 'Speed and utility first: features exist to solve the problem directly.' },
    { title: 'Learn deeply', text: 'Understand the fundamentals of the algorithm, pipeline or system, not only its interface.' },
  ],
};
