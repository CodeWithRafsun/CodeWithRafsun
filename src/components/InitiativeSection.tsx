import { motion } from 'framer-motion';
import { Lightbulb, Code, Shield, Sparkles, GraduationCap, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const focusAreas = [
  { icon: Sparkles, label: 'AI Tooling', description: 'Practical exploration & teaching' },
  { icon: Code, label: 'Dev Practice', description: 'Tips, tricks & real workflows' },
  { icon: Shield, label: 'Security Awareness', description: 'Fundamentals for builders' },
  { icon: Lightbulb, label: 'Hands-on Learning', description: 'Build to understand' },
];

export const InitiativeSection = () => {
  return (
    <section id="organization" className="section-padding relative overflow-hidden">
      <motion.div
        className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-20"
        style={{ background: 'hsl(var(--accent) / 0.4)' }}
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="section-container relative">
        <SectionHeader
          number="05"
          kicker="Initiative"
          title={<><span className="italic font-light text-gradient-primary">LWMHR</span> — Learn With Mahedi Hasan Rafsun.</>}
          description="An educational and motivational initiative dedicated to sharing what I learn — in public, with intent."
        />

        <div className="grid lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="lg:col-span-5 editorial-card p-8 flex flex-col"
          >
            <div className="p-3 rounded-2xl bg-gradient-primary w-fit mb-6">
              <GraduationCap size={22} className="text-primary-foreground" />
            </div>
            <h3 className="font-display text-3xl text-foreground mb-4">Our mission</h3>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Provide practical, accessible education in AI tools, development best practices and cybersecurity awareness.
              Learn by doing — share openly.
            </p>
            <a href="#contact" className="mt-auto inline-flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest hover:gap-3 transition-all">
              Collaborate <ArrowUpRight size={14} />
            </a>
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {focusAreas.map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group editorial-card p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <a.icon size={18} className="text-primary" />
                  <span className="font-mono text-[10px] text-muted-foreground tracking-widest">0{i + 1}</span>
                </div>
                <h4 className="font-display text-xl text-foreground mb-2 group-hover:text-gradient-primary transition-all">{a.label}</h4>
                <p className="text-sm text-muted-foreground">{a.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
