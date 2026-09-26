import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ParticleField } from './ParticleField';
import { contact } from '@/data/profile';

const lines = [
  { p: '$', t: 'whoami', c: 'text-foreground' },
  { p: '>', t: 'Mahedi Hasan Rafsun — founder @ CodeSun', c: 'text-muted-foreground' },
  { p: '$', t: 'cat focus.txt', c: 'text-foreground' },
  { p: '>', t: 'software · ai · cybersecurity · automation', c: 'text-muted-foreground' },
  { p: '$', t: 'ls ~/codesun/products', c: 'text-foreground' },
  { p: '>', t: 'SunGrad  DevIDE  SUNT  Sundifi  Medkit  SunNote …', c: 'text-primary' },
  { p: '$', t: 'echo $MOTTO', c: 'text-foreground' },
  { p: '>', t: '"Excellence in Every Line."', c: 'text-secondary' },
];

const Terminal = () => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= lines.length) return;
    const id = setTimeout(() => setN((x) => x + 1), n === 0 ? 700 : 420);
    return () => clearTimeout(id);
  }, [n]);
  return (
    <div className="panel shadow-[0_40px_80px_-40px_hsl(var(--primary)/0.35)] overflow-hidden">
      <div className="panel-head">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="ml-3">rafsun@codesun: ~</span>
        <span className="ml-auto">zsh</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-7 min-h-[260px]">
        {lines.slice(0, n).map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className={l.p === '$' ? 'text-primary' : 'text-muted-foreground/50'}>{l.p}</span>
            <span className={l.c}>{l.t}</span>
          </div>
        ))}
        <div className="flex gap-3">
          <span className="text-primary">$</span>
          <span className="w-2 h-5 mt-1 bg-foreground/80 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export const HeroSection = () => (
  <section className="relative min-h-screen w-full overflow-hidden flex items-center">
    <ParticleField />
    <div className="absolute inset-0 -z-10 bg-grid opacity-40 pointer-events-none" />

    <div className="section-container relative w-full pt-32 pb-20">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="chip">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
              </span>
              open to collaboration
            </span>
            <span className="chip">{contact.location}</span>
          </div>

          <h1 className="font-display display-xl text-[clamp(2.75rem,7vw,6rem)] text-foreground mb-6">
            I build software,<br />
            <span className="font-serif-accent italic text-gradient-primary">AI systems</span> & tools.
          </h1>

          <p className="max-w-xl text-lg text-muted-foreground leading-relaxed mb-10 text-pretty">
            I'm <span className="text-foreground font-medium">Mahedi Hasan Rafsun</span> — a Bangladesh-based developer and
            founder of <span className="text-foreground font-medium">CodeSun</span>. I learn by building: developer tools, AI
            systems, secure web apps and automation that turn ideas into practical products.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-foreground text-background font-medium text-sm hover:opacity-90 transition">
              View work <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <button
              onClick={() => window.dispatchEvent(new Event('open-hire-modal'))}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border bg-card/50 text-foreground font-medium text-sm hover:border-primary/50 transition"
            >
              Hire me <ArrowUpRight size={15} />
            </button>
            <a href={contact.ecosystem} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-muted-foreground hover:text-primary transition px-2">
              codesunorg.vercel.app ↗
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 max-w-lg border-t border-border pt-6">
            {[['2025', 'CodeSun founded'], ['15+', 'Projects & tools'], ['4', 'Core domains']].map(([k, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl text-foreground">{k}</dt>
                <dd className="font-mono text-[11px] text-muted-foreground mt-1">{l}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <Terminal />
        </motion.div>
      </div>
    </div>
  </section>
);
