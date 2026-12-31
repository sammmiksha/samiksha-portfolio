// `icon` is a key in components/SkillCard/icons.jsx.
// `match` lists the stack names in projects.js that prove the skill in use.
export const skillGroups = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', icon: 'python', match: ['Python'] },
      { name: 'JavaScript', icon: 'javascript', match: ['JavaScript'] },
      { name: 'Java', icon: 'java', match: ['Java'] },
      { name: 'C#', icon: 'csharp', match: ['C#'] },
      { name: 'C++', icon: 'cpp', match: ['C++'] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', icon: 'react', match: ['React'] },
      { name: 'HTML', icon: 'html', match: ['HTML'] },
      { name: 'CSS', icon: 'css', match: ['CSS'] },
      { name: 'JavaScript', icon: 'javascript', match: ['JavaScript'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'Python', icon: 'python', match: ['Python'] },
      { name: 'FastAPI', icon: 'fastapi', match: ['FastAPI'] },
      { name: 'REST APIs', icon: 'rest', match: ['FastAPI'] },
      { name: 'Node.js', icon: 'node', match: ['Node.js'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql', match: ['PostgreSQL'] },
      { name: 'SQLite', icon: 'sqlite', match: ['SQLite'] },
      { name: 'SQL', icon: 'sql', match: ['PostgreSQL', 'SQLite'] },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Technologies',
    skills: [
      { name: 'Git', icon: 'git', match: [] },
      { name: 'GitHub', icon: 'github', match: [] },
      { name: 'Playwright', icon: 'playwright', match: ['Playwright'] },
      { name: 'Vite', icon: 'vite', match: ['Vite'] },
      { name: 'Capacitor', icon: 'capacitor', match: ['Capacitor'] },
      { name: 'AI-assisted development tools', icon: 'ai', match: [] },
    ],
  },
];
