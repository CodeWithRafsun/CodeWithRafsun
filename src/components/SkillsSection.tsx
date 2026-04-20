import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeader } from './SectionHeader';

const groups = [
  {
    label: 'Engineering',
    items: [
      { name: 'Web Development', level: 85 },
      { name: 'TypeScript / React', level: 88 },
      { name: 'API Design', level: 78 },
      { name: 'Supabase / Firebase', level: 80 },
      { name: 'Git & Version Control', level: 88 },
    ],
  },
  {
    label: 'AI & Automation',
    items: [
      { name: 'Prompt Engineering', level: 92 },
      { name: 'AI Tool Integration', level: 82 },
      { name: 'Automation Systems', level: 78 },
      { name: 'Lovable / LLM Workflows', level: 80 },
    ],
  },
  {
    label: 'Security & Systems',
    items: [
      { name: 'Cybersecurity Fundamentals', level: 72 },
      { name: 'Linux (Kali, Ubuntu)', level: 75 },
      { name: 'CLI Tooling', level: 80 },
      { name: 'Bash / Shell Scripting', level: 70 },
    ],
  },
];

const SkillRow = ({ name, level, idx, parent }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <div ref={ref} className="group py-4 border-t border-border/60 first:border-t-0">
      <div className="flex items-baseline justify-between gap-4 mb-2">
        <span className="font-display text-lg text-foreground group-hover:text-gradient-primary transition-all">{name}</span>
        <span className="font-mono text-xs text-muted-foreground">{level}</span>
      </div>
      <div className="h-[2px] w-full bg-border/60 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-primary"
        />
      </div>
    </div>
  );
};

export const SkillsSection = () => {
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
          kicker="Capabilities"
          title={<>An <span className="italic font-light text-gradient-primary">honest</span> map of the toolkit.</>}
          description="Levels are self-assessed and updated as I ship. No vanity, no inflation."
        />

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {groups.map((g, gi) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="editorial-card p-7"
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-display text-2xl text-foreground">{g.label}</h3>
                <span className="font-mono text-[10px] tracking-[0.2em] text-primary">0{gi + 1}</span>
              </div>
              <div>
                {g.items.map((s, i) => (
                  <SkillRow key={s.name} {...s} idx={i} parent={gi} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
