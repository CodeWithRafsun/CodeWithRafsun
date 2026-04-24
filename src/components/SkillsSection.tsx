import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, ChevronRight, Gauge, Layers3, Radar, Rocket, Sparkles, Wrench, X, Zap } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

 type SkillDetail = {
  tools: string[];
  projects: { name: string; description: string }[];
  improving: string[];
};

type Skill = {
  ticker: string;
  name: string;
  level: number;
  change: number;
  category: 'ENG' | 'AI' | 'SEC';
  note?: string;
  detail: SkillDetail;
};

const skills: Skill[] = [
  { ticker: 'WEB', name: 'Web Development', level: 65, change: +2.4, category: 'ENG', note: 'HTML, CSS, JS, React, TS, Vue', detail: {
    tools: ['React', 'TypeScript', 'Vue.js', 'Tailwind CSS', 'Vite', 'HTML5', 'JavaScript ES2024'],
    projects: [
      { name: 'Personal Portfolio', description: 'Editorial dark-tech portfolio with animated sections, built in React + Tailwind.' },
      { name: 'Client Landing Pages', description: 'Responsive marketing pages with motion-driven hero sections.' },
    ],
    improving: ['Advanced React patterns (Suspense, Server Components)', 'Vue 3 composition API depth', 'Performance budgeting & Core Web Vitals'],
  }},
  { ticker: 'API', name: 'API Design', level: 40, change: +1.1, category: 'ENG', detail: {
    tools: ['REST', 'Supabase Edge Functions', 'Postman', 'Zod validation'],
    projects: [{ name: 'Contact Form Backend', description: 'Validated REST endpoint persisting messages with RLS-secured database.' }],
    improving: ['OpenAPI specifications', 'Rate limiting & auth flows', 'GraphQL fundamentals'],
  }},
  { ticker: 'PY', name: 'Python', level: 30, change: +0.8, category: 'ENG', detail: {
    tools: ['Python 3.12', 'Requests', 'BeautifulSoup', 'pandas (basics)'],
    projects: [{ name: 'Automation Scripts', description: 'Small CLI tools for file batching and API data pulls.' }],
    improving: ['FastAPI for backend services', 'Async programming', 'Data processing with pandas'],
  }},
  { ticker: 'SBF', name: 'Supabase / Firebase', level: 70, change: +3.2, category: 'ENG', detail: {
    tools: ['Supabase Auth', 'Postgres + RLS', 'Edge Functions', 'Storage Buckets'],
    projects: [{ name: 'Portfolio Backend', description: 'Contact messages + dynamic site assets with Row Level Security.' }],
    improving: ['Realtime subscriptions', 'Database functions & triggers', 'Vector embeddings for AI search'],
  }},
  { ticker: 'GIT', name: 'Git & Version Control', level: 90, change: +0.5, category: 'ENG', detail: {
    tools: ['Git CLI', 'GitHub', 'Conventional commits', 'Branching strategies'],
    projects: [{ name: 'Open Source Contributions', description: 'PR workflows, code reviews, and issue triaging.' }],
    improving: ['Advanced rebase workflows', 'Monorepo tooling', 'GitHub Actions CI/CD'],
  }},
  { ticker: 'PRMT', name: 'Prompt Engineering', level: 90, change: +4.1, category: 'AI', detail: {
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Structured output schemas', 'Few-shot patterns'],
    projects: [
      { name: 'AI Workflow Templates', description: 'Reusable prompt libraries for content, code, and research.' },
      { name: 'LLM Persona Tuning', description: 'System prompts for assistants with consistent tone and behavior.' },
    ],
    improving: ['Chain-of-thought optimization', 'Multi-agent orchestration', 'Evaluation frameworks'],
  }},
  { ticker: 'AINT', name: 'AI Tools Integration', level: 80, change: +3.6, category: 'AI', detail: {
    tools: ['OpenAI API', 'Lovable AI Gateway', 'Gemini API', 'Streaming responses'],
    projects: [{ name: 'Embedded Chat Assistants', description: 'Integrated LLM chat into web products with context handling.' }],
    improving: ['RAG pipelines', 'Function calling at scale', 'Cost optimization strategies'],
  }},
  { ticker: 'AUTO', name: 'Automation Systems', level: 70, change: +2.2, category: 'AI', detail: {
    tools: ['Zapier', 'Make.com', 'n8n', 'Webhooks', 'Cron jobs'],
    projects: [{ name: 'Content Pipelines', description: 'End-to-end content scheduling and publishing automations.' }],
    improving: ['Self-hosted n8n workflows', 'Error handling & retries', 'AI-driven decision nodes'],
  }},
  { ticker: 'LLM', name: 'Lovable & LLM Workflows', level: 100, change: +5.8, category: 'AI', detail: {
    tools: ['Lovable.dev', 'Claude / GPT / Gemini', 'Prompt chaining', 'Spec-driven prototyping'],
    projects: [
      { name: 'This Portfolio', description: 'Built end-to-end with Lovable using iterative LLM-driven design.' },
      { name: 'Client MVPs', description: 'Rapid prototypes shipped in days, not weeks.' },
    ],
    improving: ['Multi-LLM routing strategies', 'Voice-to-app workflows', 'Teaching LLM-first development'],
  }},
  { ticker: 'CYBR', name: 'Cybersecurity Fundamentals', level: 70, change: +1.7, category: 'SEC', detail: {
    tools: ['OWASP Top 10', 'Burp Suite (basics)', 'Nmap', 'Wireshark'],
    projects: [{ name: 'CTF Challenges', description: 'Web exploitation and recon practice on TryHackMe / HackTheBox.' }],
    improving: ['Active Directory attacks', 'Cloud security (AWS/GCP)', 'Secure code review'],
  }},
  { ticker: 'LNX', name: 'Linux (Kali / Ubuntu)', level: 60, change: -0.4, category: 'SEC', detail: {
    tools: ['Kali Linux', 'Ubuntu', 'systemd', 'apt / dpkg', 'SSH'],
    projects: [{ name: 'Home Lab Setup', description: 'Multi-VM lab for pentest practice and self-hosted services.' }],
    improving: ['Server hardening', 'Network namespaces', 'Container fundamentals'],
  }},
  { ticker: 'CLI', name: 'CLI Tooling', level: 80, change: +1.3, category: 'SEC', detail: {
    tools: ['zsh', 'tmux', 'fzf', 'ripgrep', 'jq', 'curl'],
    projects: [{ name: 'Personal dotfiles', description: 'Curated terminal environment optimized for speed and ergonomics.' }],
    improving: ['Custom CLI tools in Go/Rust', 'Advanced scripting patterns', 'Terminal multiplexing'],
  }},
  { ticker: 'BASH', name: 'Bash / Shell Scripting', level: 50, change: -0.6, category: 'SEC', detail: {
    tools: ['Bash', 'POSIX sh', 'awk', 'sed', 'cron'],
    projects: [{ name: 'Backup & Deploy Scripts', description: 'Automated routines for backups, syncs, and deploys.' }],
    improving: ['Robust error handling (set -euo pipefail)', 'Unit testing scripts with bats', 'Portable POSIX patterns'],
  }},
];

const categoryLabel: Record<Skill['category'], string> = {
  ENG: 'Engineering',
  AI: 'AI / Automation',
  SEC: 'Security / Systems',
};

const buildSparkline = (seed: number, level: number) => {
  const points = 22;
  const values: number[] = [];
  let v = level * 0.7;
  for (let i = 0; i < points; i++) {
    const noise = Math.sin((i + seed) * 0.8) * 5 + Math.cos((i + seed) * 0.35) * 4;
    v = Math.max(5, Math.min(100, v + noise * 0.35 + (level - v) * 0.1));
    values.push(v);
  }
  const w = 140;
  const h = 42;
  const step = w / (points - 1);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values
    .map((val, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)},${(h - ((val - min) / range) * h).toFixed(1)}`)
    .join(' ');
};

const maturityLabel = (level: number) => {
  if (level >= 90) return 'Elite';
  if (level >= 75) return 'Advanced';
  if (level >= 60) return 'Strong';
  if (level >= 40) return 'Growing';
  return 'Foundation';
};

const SignalBars = ({ level }: { level: number }) => (
  <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
    {[28, 46, 64, 82, 100].map((mark, i) => (
      <motion.span
        key={mark}
        initial={{ height: 6, opacity: 0.35 }}
        whileInView={{ height: level >= mark ? 10 + i * 6 : 6 + i * 2, opacity: level >= mark ? 1 : 0.28 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: i * 0.06 }}
        className="w-1.5 rounded-full bg-primary"
      />
    ))}
  </div>
);

const RadialScore = ({ value }: { value: number }) => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative grid h-20 w-20 place-items-center shrink-0">
      <svg viewBox="0 0 72 72" className="h-20 w-20 -rotate-90">
        <circle cx="36" cy="36" r={radius} fill="none" stroke="hsl(var(--border) / 0.7)" strokeWidth="5" />
        <motion.circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute font-mono text-sm text-foreground tabular-nums">{value}%</span>
    </div>
  );
};

const SkillCard = ({ skill, idx, onOpen }: { skill: Skill; idx: number; onOpen: (skill: Skill) => void }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const path = buildSparkline(idx * 4 + 3, skill.level);
  const up = skill.change >= 0;

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onOpen(skill)}
      aria-label={`Open details for ${skill.name}`}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: idx * 0.045 }}
      className="group relative min-h-[240px] overflow-hidden rounded-2xl border border-border bg-card/80 p-5 text-left shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-primary opacity-60" />
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-80" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 font-mono text-[10px] tracking-widest text-primary">{skill.ticker}</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{categoryLabel[skill.category]}</span>
          </div>
          <h3 className="mt-4 font-display text-xl leading-tight text-foreground md:text-2xl">{skill.name}</h3>
          <p className="mt-2 min-h-[36px] text-sm leading-relaxed text-muted-foreground">{skill.note ?? `${maturityLabel(skill.level)} capability with practical project experience.`}</p>
        </div>
        <RadialScore value={skill.level} />
      </div>

      <div className="relative mt-5 grid grid-cols-[1fr_auto] items-end gap-4">
        <div>
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Execution signal</span>
            <span className={up ? 'text-primary' : 'text-destructive'}>{up ? '+' : ''}{skill.change.toFixed(2)}%</span>
          </div>
          <svg viewBox="0 0 140 42" className="h-11 w-full overflow-visible">
            <defs>
              <linearGradient id={`skill-line-${skill.ticker}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="hsl(var(--primary) / 0.2)" />
                <stop offset="100%" stopColor={up ? 'hsl(var(--secondary))' : 'hsl(var(--destructive))'} />
              </linearGradient>
            </defs>
            <motion.path
              d={path}
              fill="none"
              stroke={`url(#skill-line-${skill.ticker})`}
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.2, delay: idx * 0.04 }}
            />
          </svg>
        </div>
        <SignalBars level={skill.level} />
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-border/60 pt-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{maturityLabel(skill.level)} readiness</span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-primary">
          Inspect <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </motion.button>
  );
};

const SkillDrawer = ({ skill, onClose }: { skill: Skill | null; onClose: () => void }) => {
  useEffect(() => {
    if (!skill) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [skill, onClose]);

  return (
    <AnimatePresence>
      {skill && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-background/75 backdrop-blur-md"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${skill.name} details`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="fixed right-0 top-0 z-[101] flex h-full w-full flex-col border-l border-border bg-card shadow-2xl sm:w-[460px] md:w-[520px]"
          >
            <div className="border-b border-border/60 p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 font-mono text-[10px] tracking-widest text-primary">{skill.ticker}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{categoryLabel[skill.category]}</span>
                  </div>
                  <h3 className="font-display text-3xl leading-tight text-foreground">{skill.name}</h3>
                  <div className="mt-4 flex items-center gap-4">
                    <RadialScore value={skill.level} />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Capability state</div>
                      <div className="mt-1 font-display text-2xl text-foreground">{maturityLabel(skill.level)}</div>
                      <div className={`mt-1 inline-flex items-center gap-1 font-mono text-xs ${skill.change >= 0 ? 'text-primary' : 'text-destructive'}`}>
                        {skill.change >= 0 ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                        {skill.change >= 0 ? '+' : ''}{skill.change.toFixed(2)} signal
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close details"
                  className="shrink-0 rounded-lg border border-border p-2 transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  <X className="h-4 w-4 text-foreground" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto p-5 md:p-6">
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-primary" />
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Tools & Stack</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.detail.tools.map((tool) => (
                    <span key={tool} className="rounded-md border border-border bg-background/40 px-2.5 py-1 font-mono text-xs text-foreground">{tool}</span>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Rocket className="h-4 w-4 text-primary" />
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Project Examples</h4>
                </div>
                <div className="space-y-3">
                  {skill.detail.projects.map((project) => (
                    <div key={project.name} className="rounded-lg border border-border bg-background/40 p-3">
                      <div className="font-display text-base text-foreground">{project.name}</div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Improving Next</h4>
                </div>
                <ul className="space-y-2">
                  {skill.detail.improving.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground/90">
                      <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="flex items-center justify-between border-t border-border/60 bg-card/40 p-4 font-mono text-[10px] tracking-wider text-muted-foreground md:p-5">
              <span>RFSN.LAB · {skill.ticker}</span>
              <span>Press ESC to close</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export const SkillsSection = () => {
  const [filter, setFilter] = useState<'ALL' | Skill['category']>('ALL');
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  const filtered = filter === 'ALL' ? skills : skills.filter((skill) => skill.category === filter);
  const indexValue = Math.round(skills.reduce((total, skill) => total + skill.level, 0) / skills.length);
  const topSkill = skills.reduce((top, skill) => (skill.level > top.level ? skill : top), skills[0]);
  const focusSkill = skills.reduce((low, skill) => (skill.level < low.level ? skill : low), skills[0]);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <motion.div
        className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full opacity-20 blur-[180px]"
        style={{ background: 'hsl(var(--primary) / 0.45)' }}
        animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-container relative">
        <SectionHeader
          number="02"
          kicker="Capability Intelligence"
          title={<>A professional <span className="italic font-light text-gradient-primary">skill command center.</span></>}
          description="A cleaner executive dashboard for my current technical strengths, growth signals, and hands-on readiness."
        />

        <div className="mb-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-2xl border border-border bg-card/80 p-6 md:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-primary" />
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                  <Radar className="h-3.5 w-3.5" /> Live Capability Map
                </div>
                <div className="font-display text-5xl leading-none text-foreground md:text-7xl">{indexValue}<span className="text-2xl text-muted-foreground">/100</span></div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">Balanced across frontend engineering, AI automation, backend tools, and security fundamentals.</p>
              </div>
              <div className="grid min-w-[220px] gap-3">
                <div className="rounded-xl border border-border bg-background/35 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Strongest Signal</div>
                  <div className="mt-1 flex items-center justify-between gap-3 font-display text-lg text-foreground"><span>{topSkill.name}</span><span className="font-mono text-sm text-primary">{topSkill.level}%</span></div>
                </div>
                <div className="rounded-xl border border-border bg-background/35 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Next Focus</div>
                  <div className="mt-1 flex items-center justify-between gap-3 font-display text-lg text-foreground"><span>{focusSkill.name}</span><span className="font-mono text-sm text-secondary">{focusSkill.level}%</span></div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl border border-border bg-card/70 p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Sector Allocation</div>
              <Layers3 className="h-4 w-4 text-primary" />
            </div>
            <div className="space-y-4">
              {(['ENG', 'AI', 'SEC'] as const).map((category) => {
                const sectorSkills = skills.filter((skill) => skill.category === category);
                const avg = Math.round(sectorSkills.reduce((total, skill) => total + skill.level, 0) / sectorSkills.length);
                return (
                  <div key={category}>
                    <div className="mb-2 flex items-center justify-between font-mono text-xs">
                      <span className="text-foreground">{categoryLabel[category]}</span>
                      <span className="text-muted-foreground">{avg}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-border/60">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${avg}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-primary"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-2">
          {(['ALL', 'ENG', 'AI', 'SEC'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-all ${
                filter === category
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {category === 'ALL' ? 'All Capabilities' : categoryLabel[category]}
            </button>
          ))}
          <div className="ml-auto hidden items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:flex">
            <Activity className="h-4 w-4 text-primary" />
            <span>{filtered.length} active signals</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((skill, index) => (
            <SkillCard key={skill.ticker} skill={skill} idx={index} onOpen={setActiveSkill} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/50 px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
        >
          <span>Click any capability card for stack, projects, and next improvement track.</span>
          <span className="inline-flex items-center gap-2 text-primary"><Zap className="h-3.5 w-3.5" /> RFSN Skill OS</span>
        </motion.div>
      </div>

      <SkillDrawer skill={activeSkill} onClose={() => setActiveSkill(null)} />
    </section>
  );
};
