// Newest last: the road starts at the top with the oldest entry.
// type: 'education' | 'internship' | 'work' | 'certification' | 'course' | 'milestone' | 'goal'
// Only add entries that can be verified. Types with no entries simply do not appear.
export const experience = [
  {
    id: 'bsc-it',
    type: 'education',
    date: '2023–2026',
    title: 'BSc Information Technology',
    place: 'Mumbai University · CGPI 9.15',
    text: 'Built foundations in software engineering, databases, networking and web development, finishing semester 6 with a 9.8 GPA.',
  },
  {
    id: 'edushield',
    type: 'milestone',
    date: '2025–Present',
    title: 'EduShield',
    place: 'AI academic integrity platform',
    text: 'Designed and developed a full-stack platform with classroom management, assignment workflows, AWS S3 document storage, plagiarism detection and AI-generated content auditing.',
    link: { label: 'View on GitHub', href: 'https://github.com/sammmiksha/edushield' },
  },
  {
    id: 'hack2skill',
    type: 'milestone',
    date: 'April 2026',
    title: 'Hack@Skill Hackathon',
    place: 'Google Solution Challenge · Two-member team',
    text: 'Built SevaSetu v2, a volunteer coordination and resource allocation platform with Firebase real-time sync.',
    link: { label: 'View on GitHub', href: 'https://github.com/sammmiksha/SevaSetu-v2' },
  },
  {
    id: 'cs50x',
    type: 'course',
    date: 'April–June 2026',
    title: 'CS50x: Introduction to Computer Science',
    place: 'Harvard University (online)',
    text: 'C, Python, SQL, algorithms, memory management and systems-level programming. NoteBloom was the final project.',
    link: { label: 'Open NoteBloom', href: 'https://sammmiksha.github.io/notebloom/' },
  },
  {
    id: 'open-source',
    type: 'milestone',
    date: 'June 2026–Present',
    title: 'Open source contributions',
    place: 'GitHub',
    text: 'Bug fixes, feature enhancements, testing improvements and documentation updates across open-source repositories.',
    link: { label: 'See my GitHub', href: 'https://github.com/sammmiksha' },
  },
  {
    id: 'google-ml',
    type: 'course',
    date: 'In progress',
    title: 'Machine Learning Crash Course',
    place: 'Google',
    text: 'Regression models, neural networks, model evaluation and feature engineering.',
  },
  {
    id: 'next',
    type: 'goal',
    date: 'Next',
    title: 'Where the road goes',
    place: 'Upcoming engineering goals',
    text: 'Advanced NLP and RAG, distributed systems, MLOps and AI infrastructure.',
  },
];

export const typeLabels = {
  education: 'Education',
  internship: 'Internship',
  work: 'Experience',
  certification: 'Certification',
  course: 'Course',
  milestone: 'Milestone',
  goal: 'Goal',
};
