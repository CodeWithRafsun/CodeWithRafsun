import { motion } from 'framer-motion';
import { Target, Rocket, TrendingUp, Brain } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const values = [
  { label: 'Discipline', icon: Target },
  { label: 'Consistency', icon: TrendingUp },
  { label: 'Skill-first', icon: Brain },
];

export const VisionSection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[200px] opacity-15"
        style={{ background: 'linear-gradient(135deg, hsl(var(--secondary) / 0.4), hsl(var(--primary) / 0.4))' }}
        animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      />

      <div className="section-container relative">
        <SectionHeader
          number="07"
          kicker="Long View"
          title={<>The <span className="italic font-light text-gradient-primary">far horizon</span> & how I'm walking toward it.</>}
        />

        {/* Editorial pull-quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}
          className="max-w-4xl font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.1] text-foreground text-balance mb-16"
        >
          To become a professional <span className="text-gradient-primary italic">Machine Learning developer</span> and AI automation specialist —
          building intelligent systems that compound value over decades.
        </motion.blockquote>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="editorial-card p-8"
          >
            <Target size={20} className="text-primary mb-4" />
            <h3 className="font-display text-2xl text-foreground mb-5">Today's focus</h3>
            <ul className="space-y-3 text-muted-foreground">
              {['AI-powered tools development', 'Automation systems & pipelines', 'Machine Learning foundations'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="w-1 h-1 rounded-full bg-primary" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: 0.1 }}
            className="editorial-card p-8 relative overflow-hidden"
          >
            <motion.div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl"
              style={{ background: 'hsl(var(--secondary) / 0.3)' }}
              animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 6, repeat: Infinity }}
            />
            <Rocket size={20} className="text-secondary mb-4 relative" />
            <h3 className="font-display text-2xl text-foreground mb-5 relative">Trajectory</h3>
            <p className="text-muted-foreground leading-relaxed text-sm relative">
              From student developer to ML engineer to systems builder. Every project is a deliberate step,
              compounding skill over <span className="text-foreground">years, not weeks</span>.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {values.map((v) => (
            <div key={v.label} className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card/40 backdrop-blur">
              <v.icon size={14} className="text-primary" />
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{v.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
