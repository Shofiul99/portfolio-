export const PROFILE = {
  name: 'Gazi MD Shofiul Azam',
  shortName: 'Shofiul',
  role: 'CSE Undergraduate & Software Developer',
  location: 'Bangladesh',
  availability: 'Available for Opportunities',
  email: 'shofiulazam5767@gmail.com',
  headlineBio:
    'A Computer Science & Engineering student from Bangladesh building for the web, mobile & desktop — turning ideas into clean, functional software.',
  aboutParagraphs: [
    "I'm Gazi MD Shofiul Azam, a Computer Science & Engineering undergraduate based in Bangladesh, with a passion for building software that is both elegant and purposeful.",
    'My focus spans frontend & full-stack web development, desktop Java applications, and core algorithmic problem solving in C and C++. I believe in writing clean code, shipping working products, and continuously levelling up my craft.',
    'Beyond code, I value discipline, faith, and intentional living — principles I carry into every project I take on.',
  ],
  stats: [
    { value: 'CSE', label: 'Undergraduate' },
    { value: '7+', label: 'Core Technologies' },
    { value: 'Web', label: 'Primary Focus' },
    { value: 'BD', label: 'Based In' },
  ],
  avatarUrl: 'https://avatars.githubusercontent.com/u/154759788?v=4',
  socials: {
    github: 'https://github.com/Shofiul99',
    linkedin: 'https://www.linkedin.com/in/shofiul-azam-34100b312/',
    facebook: 'https://www.facebook.com/gazimd.shofiulazam',
  },
};

export const SKILLS = [
  {
    name: 'C',
    category: 'Core Languages',
    badge: 'C',
    accent: 'from-sky-500/15 to-blue-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
    focus: 'Procedural Programming & Memory',
    summary: 'Low-level logic, pointers, structured problem solving, and foundational algorithms.',
  },
  {
    name: 'C++',
    category: 'Core Languages',
    badge: 'C++',
    accent: 'from-indigo-500/15 to-blue-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    focus: 'DSA & Object-Oriented Design',
    summary: 'Data structures, STL containers, competitive problem solving, and OOP architecture.',
  },
  {
    name: 'Java',
    category: 'Core Languages',
    badge: 'JV',
    accent: 'from-amber-500/15 to-orange-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    focus: 'OOP & Desktop Swing Apps',
    summary: 'Strongly typed OOP, class hierarchies, Java Swing GUI design, and modular code.',
  },
  {
    name: 'HTML',
    category: 'Web & Styling',
    badge: 'H5',
    accent: 'from-orange-500/15 to-rose-500/10 text-orange-700 dark:text-orange-300 border-orange-500/20',
    focus: 'Semantic Markup & Accessibility',
    summary: 'Clean document structure, semantic tags, SEO-ready layouts, and accessible forms.',
  },
  {
    name: 'CSS',
    category: 'Web & Styling',
    badge: 'C3',
    accent: 'from-cyan-500/15 to-sky-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20',
    focus: 'Responsive Layout & Motion',
    summary: 'Flexbox, CSS Grid, custom properties, fluid typography, and smooth transitions.',
  },
  {
    name: 'Tailwind',
    category: 'Web & Styling',
    badge: 'TW',
    accent: 'from-teal-500/15 to-emerald-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20',
    focus: 'Utility-First Design Systems',
    summary: 'Rapid UI prototyping, consistent spacing scales, dark mode theming, and responsive grids.',
  },
  {
    name: 'JavaScript',
    category: 'Web & Styling',
    badge: 'JS',
    accent: 'from-yellow-500/15 to-amber-500/10 text-yellow-700 dark:text-yellow-300 border-yellow-500/20',
    focus: 'Interactive Logic & DOM',
    summary: 'Modern ES6+ syntax, DOM manipulation, event-driven UI, and async web workflows.',
  },
];

export const SUPPORTING_SKILLS = [
  { group: 'Frontend & Frameworks', items: ['React', 'Bootstrap', 'Responsive Design'] },
  { group: 'Backend & Database', items: ['SQL', 'MySQL'] },
  { group: 'CS Foundations', items: ['Algorithms', 'Data Structures', 'Computer Architecture', 'Digital Electronics'] },
  { group: 'Tools & Desktop', items: ['Git', 'GitHub', 'Java Swing', 'Photoshop'] },
];

export const EDUCATION = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    school: 'BGC Trust University, Bangladesh',
    period: '2023 — Present',
    status: 'Current',
    description:
      'Coursework includes Software Engineering, Algorithms, Data Structures, Computer Architecture, Digital Electronics, Complex Analysis, and Database Systems.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'BGC Trust Academy School & College, Bangladesh',
    period: 'Completed',
    status: 'Completed',
    description:
      'Completed HSC with a focus on science and mathematics, laying the foundation for a computer science career.',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'english-janala',
    label: 'Featured 01',
    title: 'English Janala',
    description:
      'Interactive English vocabulary and learning web application with clean UI, lesson cards, and dynamic DOM interactions.',
    liveUrl: 'https://shofiul99.github.io/English-Janala/',
    repoUrl: 'https://github.com/Shofiul99/English-Janala',
    tags: ['HTML', 'Tailwind', 'JavaScript'],
  },
  {
    id: 'pay-oo-website',
    label: 'Featured 02',
    title: 'Payoo Mobile Banking UI',
    description:
      'Mobile financial service web application featuring interactive login, balance management, and clean card-based flows.',
    liveUrl: 'https://shofiul99.github.io/pay-oo-website/',
    repoUrl: 'https://github.com/Shofiul99/pay-oo-website',
    tags: ['HTML', 'Tailwind', 'JavaScript'],
  },
  {
    id: 'tea-house-website',
    label: 'Featured 03',
    title: 'Tea House',
    description:
      'Modern responsive landing page for an artisan tea brand showcasing featured products, reviews, and grid layouts.',
    liveUrl: 'https://shofiul99.github.io/tea-house-website/',
    repoUrl: 'https://github.com/Shofiul99/tea-house-website',
    tags: ['HTML', 'CSS', 'Tailwind'],
  },
];

export const MORE_PROJECTS = [
  {
    name: 'Rock-Paper-Scissor-Game',
    title: 'Rock Paper Scissors Game',
    description:
      'Browser-based interactive game implementing score tracking and dynamic DOM state updates.',
    liveUrl: 'https://shofiul99.github.io/Rock-Paper-Scissor-Game/',
    repoUrl: 'https://github.com/Shofiul99/Rock-Paper-Scissor-Game',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'Influencer-gears-website',
    title: 'Influencer Gears',
    description:
      'Responsive e-commerce product showcase for creator gear with clean card grids and typography.',
    liveUrl: 'https://shofiul99.github.io/Influencer-gears-website/',
    repoUrl: 'https://github.com/Shofiul99/Influencer-gears-website',
    tags: ['HTML', 'CSS'],
  },
  {
    name: 'Flower-Website',
    title: 'Flower Shop Website',
    description:
      'Clean floral storefront UI highlighting seasonal collections with responsive CSS layout.',
    liveUrl: 'https://shofiul99.github.io/Flower-Website/',
    repoUrl: 'https://github.com/Shofiul99/Flower-Website',
    tags: ['HTML', 'CSS'],
  },
  {
    name: 'Architectures-Website',
    title: 'Architecture Website',
    description:
      'Minimalist architecture studio showcase emphasizing editorial typography and balanced grids.',
    liveUrl: 'https://shofiul99.github.io/Architectures-Website/',
    repoUrl: 'https://github.com/Shofiul99/Architectures-Website',
    tags: ['HTML', 'CSS'],
  },
];