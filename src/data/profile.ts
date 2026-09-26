export const contact = {
  business: 'codewithrafsun@gmail.com',
  personal: 'mahedihasanrafsan@gmail.com',
  phone: '+8801306654467',
  whatsapp: 'https://wa.me/8801306654467',
  ecosystem: 'https://codesunorg.vercel.app',
  location: 'Gazipur, Dhaka — Bangladesh',
};

export const socials = [
  { label: 'GitHub', url: 'https://github.com/codewithrafsun' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/codewithrafsun' },
  { label: 'X', url: 'https://x.com/codewithrafsun' },
  { label: 'YouTube', url: 'https://youtube.com/@codewithrafsun' },
  { label: 'Facebook', url: 'https://facebook.com/codewithrafsun' },
  { label: 'Instagram', url: 'https://instagram.com/codewithrafsun' },
  { label: 'TikTok', url: 'https://tiktok.com/@codewithrafsun' },
];

export type Project = {
  name: string;
  tag: string;
  desc: string;
  stack: string[];
  url?: string;
  status: 'live' | 'active' | 'concept';
  featured?: boolean;
};

export const liveProjects: Project[] = [
  { name: 'CodeSun', tag: 'Ecosystem', desc: 'The home of the CodeSun ecosystem — products, tools, education and open-source work under one roof. "Excellence in Every Line."', stack: ['React', 'TypeScript', 'Vite', 'Vercel'], url: 'https://codesunorg.vercel.app', status: 'live', featured: true },
  { name: 'Termux Simplified', tag: 'Education', desc: 'A clear, practical guide to Termux and Linux-on-Android workflows for developers on mobile.', stack: ['React', 'TypeScript', 'Vercel'], url: 'https://termuxsimplified.vercel.app', status: 'live', featured: true },
  { name: 'CodeSunGrab', tag: 'Tooling', desc: 'Web front for the CodeSunGrab downloader — the project that evolved into SunGrad.', stack: ['React', 'Python', 'yt-dlp'], url: 'https://codesungrab.vercel.app', status: 'live' },
  { name: 'MR Triple R (Unofficial)', tag: 'Web', desc: 'A fan-built web experience designed and shipped end-to-end.', stack: ['React', 'TypeScript', 'Vercel'], url: 'https://mrtriplerunofficial.vercel.app', status: 'live' },
];

export const labProjects: Project[] = [
  { name: 'SunGrad', tag: 'CLI', desc: 'Terminal-first video downloading workflow, evolved from CodeSunGrab.', stack: ['Python', 'yt-dlp', 'Node.js'], status: 'active' },
  { name: 'DevIDE', tag: 'AI · TUI', desc: 'AI-oriented CLI/TUI development environment built around OpenRouter.', stack: ['Node.js', 'OpenRouter', 'TUI'], status: 'active' },
  { name: 'SUNT', tag: 'Tooling', desc: 'CodeSun tool combining Dash, SMTP and AI/API integrations.', stack: ['Python', 'Dash', 'Node.js', 'SMTP'], status: 'active' },
  { name: 'Sundifi', tag: 'Network', desc: 'Python Wi-Fi utility distributed with an npm wrapper.', stack: ['Python', 'npm'], status: 'active' },
  { name: 'CodeSun Medkit', tag: 'Web', desc: 'Backend-less medical info app on structured JSON with fuzzy search.', stack: ['React', 'Fuse.js', 'React Router'], status: 'active' },
  { name: 'CodeSun Renamer', tag: 'Utility', desc: 'Zero-dependency Python file-renaming utility.', stack: ['Python'], status: 'active' },
  { name: 'SunBot', tag: 'Bot', desc: 'Telegram-based downloader bot.', stack: ['Telegram API', 'Python'], status: 'active' },
  { name: 'SunNote', tag: 'Security', desc: 'Encrypted vault for private data storage.', stack: ['Crypto', 'Local-first'], status: 'concept' },
  { name: 'SunSurf', tag: 'TUI', desc: 'Terminal-based web browser concept.', stack: ['CLI', 'TUI'], status: 'concept' },
  { name: 'SunBeam', tag: 'Transfer', desc: 'Simple file-sharing and transfer workflows.', stack: ['Networking'], status: 'concept' },
  { name: 'SunDit', tag: 'Editor', desc: 'Editor-oriented project for focused writing and code.', stack: ['Editor'], status: 'concept' },
  { name: 'DevSun', tag: 'Builder', desc: 'Website builder for portfolio, SaaS, agency, restaurant and hotel sites.', stack: ['React', 'Templates'], status: 'concept' },
];

export const stack = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Bash', 'HTML & CSS'] },
  { group: 'Web', items: ['React', 'Node.js', 'Vite', 'TanStack Start', 'React Router', 'Appwrite', 'Vercel'] },
  { group: 'AI', items: ['Generative AI', 'Prompt Engineering', 'AI Automation', 'AI Agents', 'OpenRouter', 'Machine Learning'] },
  { group: 'Systems', items: ['Linux', 'Termux', 'proot Ubuntu', 'ADB', 'Git & GitHub', 'CLI & TUI'] },
  { group: 'Security', items: ['Linux Security', 'Networking', 'Android Tooling', 'Security Awareness'] },
  { group: 'Craft', items: ['UI/UX Design', 'npm Packages', 'API Integration', 'Software Architecture', 'Technical Branding'] },
];

export const principles = [
  'Learning by building', 'Solving real problems', 'Continuous improvement', 'Open-source thinking',
  'Secure development', 'Practical automation', 'Clean, maintainable code', 'Strong user experience',
  'Responsible use of AI', 'Experimenting with emerging tech', 'Shipping products, not just ideas',
];
