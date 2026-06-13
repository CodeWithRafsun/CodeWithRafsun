import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { ParticleField } from './ParticleField';
import { useEffect, useState } from 'react';

const roles = ['Web Developer', 'AI Tool Builder', 'Prompt Engineer', 'Cybersecurity Enthusiast'];

export const HeroSection = () => {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center noise">
      {/* 3D particle background */}
      <ParticleField />

      {/* Gradient backdrop */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-background via-background to-background/95" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-30 pointer-events-none" />

      {/* Ambient glows */}
      <motion.div
        className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full blur-[160px] -z-10"
        style={{ background: 'hsl(var(--primary) / 0.25)' }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] rounded-full blur-[180px] -z-10"
        style={{ background: 'hsl(var(--secondary) / 0.22)' }}
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-container relative w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: editorial type */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="magnetic-pill">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Available for collaboration
              </span>
              <span className="kicker hidden md:inline">— Bangladesh / Remote</span>
            </motion.div>

            <h1 className="font-display display-xl text-[clamp(3rem,9vw,8.5rem)] text-foreground mb-6">
              <span className="block">Mahedi</span>
              <span className="block italic font-light text-gradient-primary">Hasan Rafsun</span>
              <span className="sr-only"> — AI Tool Builder & Web Developer</span>
            </h1>


            <div className="flex flex-wrap items-center gap-3 mb-10 text-lg md:text-xl">
              <span className="text-muted-foreground">A</span>
              <div className="relative h-8 overflow-hidden inline-flex items-center">
                {roles.map((r, i) => (
                  <motion.span
                    key={r}
                    className="absolute font-mono text-foreground"
                    initial={{ y: 30, opacity: 0 }}
                    animate={i === roleIdx ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    {r}
                  </motion.span>
                ))}
                <span className="invisible font-mono">Cybersecurity Enthusiast</span>
              </div>
              <span className="text-muted-foreground">building the future, one commit at a time.</span>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="max-w-2xl text-base md:text-lg text-muted-foreground/90 leading-relaxed mb-10 text-pretty"
            >
              I design and ship AI-powered tools, automation systems, and modern web apps —
              focused on craft, performance, and a long view toward Machine Learning mastery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium text-sm transition-all hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.6)]"
              >
                <Sparkles size={16} />
                View Selected Work
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <button
                onClick={() => window.dispatchEvent(new Event('open-hire-modal'))}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border bg-card/40 backdrop-blur-md text-foreground font-medium text-sm hover:border-primary/40 hover:text-primary transition-all"
              >
                Hire Me
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Right: editorial meta column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="editorial-card p-6">
              <div className="kicker mb-3">Issue 01 — 2026</div>
              <p className="font-display text-2xl leading-snug text-foreground mb-3">
                "Discipline. Consistency. <em className="text-gradient-primary">Skill-first.</em>"
              </p>
              <p className="text-sm text-muted-foreground">A working manifesto for serious craft.</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { k: '6+', l: 'Projects' },
                { k: '13+', l: 'Platforms' },
                { k: '∞', l: 'Curiosity' },
              ].map((s) => (
                <div key={s.l} className="editorial-card p-4 text-center">
                  <div className="font-display text-3xl text-gradient-primary">{s.k}</div>
                  <div className="kicker mt-1 text-[10px]">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
              <div className="h-px flex-1 shimmer-line" />
              <span>SCROLL</span>
              <ArrowDown size={12} className="animate-bounce" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
