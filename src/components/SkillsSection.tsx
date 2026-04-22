import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, X, Wrench, Rocket, Sparkles, ChevronRight } from 'lucide-react';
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

// Build a smooth pseudo-sparkline path
const buildSparkline = (seed: number, level: number) => {
  const points = 24;
  const values: number[] = [];
  let v = level * 0.6;
  for (let i = 0; i < points; i++) {
    const noise = Math.sin((i + seed) * 0.9) * 6 + Math.cos((i + seed) * 0.4) * 4;
    v = Math.max(5, Math.min(100, v + noise * 0.4 + (level - v) * 0.08));
    values.push(v);
  }
  const w = 120;
  const h = 32;
  const step = w / (points - 1);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const path = values
    .map((val, i) => {
      const x = i * step;
      const y = h - ((val - min) / range) * h;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return { path, last: values[values.length - 1], first: values[0] };
};

const TickerTape = () => {
  const items = [...skills, ...skills];
  return (
    <div className="relative overflow-hidden border-y border-border/60 bg-card/40 backdrop-blur-sm">
      <div className="flex gap-10 py-3 animate-marquee-rtl whitespace-nowrap">
        {items.map((s, i) => {
          const up = s.change >= 0;
          return (
            <div key={i} className="flex items-center gap-2 font-mono text-xs">
              <span className="text-muted-foreground">{s.ticker}</span>
              <span className="text-foreground">{s.level}%</span>
              <span className={up ? 'text-emerald-400' : 'text-rose-400'}>
                {up ? '▲' : '▼'} {Math.abs(s.change).toFixed(2)}
              </span>
              <span className="text-border">|</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SkillRow = ({ s, idx, onOpen }: { s: Skill; idx: number; onOpen: (s: Skill) => void }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const { path } = buildSparkline(idx * 3 + 1, s.level);
  const up = s.change >= 0;

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onOpen(s)}
      aria-label={`Open details for ${s.name}`}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: idx * 0.04 }}
      className="group w-full text-left grid grid-cols-12 items-center gap-3 px-4 md:px-6 py-4 border-t border-border/50 hover:bg-primary/[0.05] focus:bg-primary/[0.05] focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 transition-colors cursor-pointer"
    >
      {/* Ticker + name */}
      <div className="col-span-5 md:col-span-4 flex items-center gap-3 min-w-0">
        <span className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-md bg-muted/60 text-primary border border-primary/20">
          {s.ticker}
        </span>
        <div className="min-w-0">
          <div className="font-display text-base md:text-lg text-foreground truncate flex items-center gap-1.5">
            {s.name}
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
          </div>
          {s.note && <div className="font-mono text-[10px] text-muted-foreground truncate hidden md:block">{s.note}</div>}
        </div>
      </div>

      {/* Sparkline */}
      <div className="col-span-3 md:col-span-3 hidden sm:block">
        <svg viewBox="0 0 120 32" className="w-full h-8 overflow-visible">
          <defs>
            <linearGradient id={`spark-${idx}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={up ? 'hsl(var(--primary))' : 'hsl(var(--destructive))'} stopOpacity="0.2" />
              <stop offset="100%" stopColor={up ? 'hsl(var(--secondary))' : 'hsl(var(--destructive))'} stopOpacity="1" />
            </linearGradient>
          </defs>
          <motion.path
            d={path}
            fill="none"
            stroke={`url(#spark-${idx})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      {/* Level bar */}
      <div className="col-span-4 md:col-span-3">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-[3px] bg-border/60 overflow-hidden rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${s.level}%` } : {}}
              transition={{ duration: 1.1, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-primary"
            />
          </div>
          <span className="font-mono text-xs text-foreground tabular-nums w-10 text-right">{s.level}%</span>
        </div>
      </div>

      {/* Change */}
      <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-1 font-mono text-xs">
        {up ? (
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
        )}
        <span className={up ? 'text-emerald-400' : 'text-rose-400'}>
          {up ? '+' : ''}{s.change.toFixed(2)}%
        </span>
      </div>
    </motion.button>
  );
};

const SkillDrawer = ({ skill, onClose }: { skill: Skill | null; onClose: () => void }) => {
  // ESC to close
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
            className="fixed inset-0 z-[100] bg-background/70 backdrop-blur-md"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${skill.name} details`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="fixed right-0 top-0 z-[101] h-full w-full sm:w-[460px] md:w-[520px] bg-card border-l border-border shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 p-5 md:p-6 border-b border-border/60 bg-gradient-to-r from-card to-card/40">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-md bg-muted/60 text-primary border border-primary/20">
                    {skill.ticker}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                    {categoryLabel[skill.category]}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-foreground leading-tight">
                  {skill.name}
                </h3>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="font-mono text-3xl text-foreground tabular-nums">{skill.level}<span className="text-base text-muted-foreground">%</span></span>
                  <span className={`font-mono text-xs ${skill.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {skill.change >= 0 ? '▲' : '▼'} {Math.abs(skill.change).toFixed(2)}%
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close details"
                className="shrink-0 p-2 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-colors"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-8">
              {/* Tools */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-primary" />
                  <h4 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">Tools & Stack</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.detail.tools.map((t) => (
                    <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-md bg-muted/40 border border-border text-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Rocket className="w-4 h-4 text-primary" />
                  <h4 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">Project Examples</h4>
                </div>
                <div className="space-y-3">
                  {skill.detail.projects.map((p) => (
                    <div key={p.name} className="p-3 rounded-lg border border-border bg-background/40">
                      <div className="font-display text-base text-foreground">{p.name}</div>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{p.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Improving */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h4 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">Improving Next</h4>
                </div>
                <ul className="space-y-2">
                  {skill.detail.improving.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                      <span className="mt-1.5 inline-block w-1 h-1 rounded-full bg-primary shrink-0" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Footer */}
            <div className="p-4 md:p-5 border-t border-border/60 bg-card/40 font-mono text-[10px] tracking-wider text-muted-foreground flex items-center justify-between">
              <span>RFSN.IDX · {skill.ticker}</span>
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
  const [marketTime, setMarketTime] = useState('');
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setMarketTime(
        d.toLocaleTimeString('en-US', { hour12: false }) + ' UTC' +
        (d.getTimezoneOffset() <= 0 ? '+' : '-') + Math.abs(d.getTimezoneOffset() / 60)
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const filtered = filter === 'ALL' ? skills : skills.filter((s) => s.category === filter);

  // Aggregate index value
  const indexValue = (skills.reduce((a, b) => a + b.level, 0) / skills.length).toFixed(2);
  const indexChange = (skills.reduce((a, b) => a + b.change, 0) / skills.length).toFixed(2);
  const indexUp = parseFloat(indexChange) >= 0;

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <motion.div
        className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-20"
        style={{ background: 'hsl(var(--secondary) / 0.4)' }}
        animate={{ x: [0, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-container relative">
        <SectionHeader
          number="02"
          kicker="Capabilities Index"
          title={<>The <span className="italic font-light text-gradient-primary">Rafsun</span> skill exchange.</>}
          description="Live, self-assessed proficiency tracked like a market index. Honest readings, no inflation."
        />

        {/* Market header card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="editorial-card overflow-hidden"
        >
          {/* Top stats bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 md:p-6 border-b border-border/60 bg-gradient-to-r from-card to-card/40">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-emerald-400">Market Open</span>
              </div>
              <div className="hidden md:block w-px h-6 bg-border" />
              <div>
                <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">RFSN · Capabilities Index</div>
                <div className="flex items-baseline gap-3 mt-0.5">
                  <span className="font-display text-3xl md:text-4xl text-foreground tabular-nums">{indexValue}</span>
                  <span className={`font-mono text-sm ${indexUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {indexUp ? '▲' : '▼'} {indexChange}%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">Tickers</div>
                <div className="font-mono text-sm text-foreground tabular-nums">{skills.length}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">Session</div>
                <div className="font-mono text-sm text-foreground tabular-nums">{marketTime}</div>
              </div>
              <Activity className="w-5 h-5 text-primary hidden md:block" />
            </div>
          </div>

          {/* Ticker tape */}
          <TickerTape />

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center gap-2 p-4 md:p-5 border-b border-border/60">
            {(['ALL', 'ENG', 'AI', 'SEC'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`font-mono text-[11px] tracking-widest uppercase px-3 py-1.5 rounded-full border transition-all ${
                  filter === k
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-transparent text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {k === 'ALL' ? 'All Sectors' : categoryLabel[k]}
              </button>
            ))}
            <div className="ml-auto hidden md:flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
              <span>Vol</span>
              <span className="text-foreground">{filtered.length} listings</span>
            </div>
          </div>

          {/* Column headers */}
          <div className="hidden sm:grid grid-cols-12 gap-3 px-4 md:px-6 py-3 bg-muted/30 font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
            <div className="col-span-5 md:col-span-4">Symbol / Asset</div>
            <div className="col-span-3 md:col-span-3">24H Trend</div>
            <div className="col-span-4 md:col-span-3">Proficiency</div>
            <div className="col-span-3 md:col-span-2 text-right">Δ Change</div>
          </div>

          {/* Rows */}
          <div>
            {filtered.map((s, i) => (
              <SkillRow key={s.ticker} s={s} idx={i} onOpen={setActiveSkill} />
            ))}
          </div>

          {/* Footer disclaimer */}
          <div className="px-4 md:px-6 py-3 border-t border-border/60 bg-card/40 font-mono text-[10px] tracking-wider text-muted-foreground flex flex-wrap items-center justify-between gap-2">
            <span>* Self-assessed proficiency. Updated continuously as I ship.</span>
            <span className="text-primary">RFSN.IDX · Powered by Rafsun</span>
          </div>
        </motion.div>
      </div>

      <SkillDrawer skill={activeSkill} onClose={() => setActiveSkill(null)} />
    </section>
  );
};
