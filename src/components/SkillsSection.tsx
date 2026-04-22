import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

type Skill = {
  ticker: string;
  name: string;
  level: number;
  change: number; // pseudo daily change for stock feel
  category: 'ENG' | 'AI' | 'SEC';
  note?: string;
};

const skills: Skill[] = [
  { ticker: 'WEB', name: 'Web Development', level: 65, change: +2.4, category: 'ENG', note: 'HTML, CSS, JS, React, TS, Vue' },
  { ticker: 'API', name: 'API Design', level: 40, change: +1.1, category: 'ENG' },
  { ticker: 'PY',  name: 'Python', level: 30, change: +0.8, category: 'ENG' },
  { ticker: 'SBF', name: 'Supabase / Firebase', level: 70, change: +3.2, category: 'ENG' },
  { ticker: 'GIT', name: 'Git & Version Control', level: 90, change: +0.5, category: 'ENG' },
  { ticker: 'PRMT', name: 'Prompt Engineering', level: 90, change: +4.1, category: 'AI' },
  { ticker: 'AINT', name: 'AI Tools Integration', level: 80, change: +3.6, category: 'AI' },
  { ticker: 'AUTO', name: 'Automation Systems', level: 70, change: +2.2, category: 'AI' },
  { ticker: 'LLM', name: 'Lovable & LLM Workflows', level: 100, change: +5.8, category: 'AI' },
  { ticker: 'CYBR', name: 'Cybersecurity Fundamentals', level: 70, change: +1.7, category: 'SEC' },
  { ticker: 'LNX', name: 'Linux (Kali / Ubuntu)', level: 60, change: -0.4, category: 'SEC' },
  { ticker: 'CLI', name: 'CLI Tooling', level: 80, change: +1.3, category: 'SEC' },
  { ticker: 'BASH', name: 'Bash / Shell Scripting', level: 50, change: -0.6, category: 'SEC' },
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

const SkillRow = ({ s, idx }: { s: Skill; idx: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const { path } = buildSparkline(idx * 3 + 1, s.level);
  const up = s.change >= 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: idx * 0.04 }}
      className="group grid grid-cols-12 items-center gap-3 px-4 md:px-6 py-4 border-t border-border/50 hover:bg-primary/[0.03] transition-colors"
    >
      {/* Ticker + name */}
      <div className="col-span-5 md:col-span-4 flex items-center gap-3 min-w-0">
        <span className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-md bg-muted/60 text-primary border border-primary/20">
          {s.ticker}
        </span>
        <div className="min-w-0">
          <div className="font-display text-base md:text-lg text-foreground truncate">{s.name}</div>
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
    </motion.div>
  );
};

export const SkillsSection = () => {
  const [filter, setFilter] = useState<'ALL' | Skill['category']>('ALL');
  const [marketTime, setMarketTime] = useState('');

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
              <SkillRow key={s.ticker} s={s} idx={i} />
            ))}
          </div>

          {/* Footer disclaimer */}
          <div className="px-4 md:px-6 py-3 border-t border-border/60 bg-card/40 font-mono text-[10px] tracking-wider text-muted-foreground flex flex-wrap items-center justify-between gap-2">
            <span>* Self-assessed proficiency. Updated continuously as I ship.</span>
            <span className="text-primary">RFSN.IDX · Powered by Rafsun</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
