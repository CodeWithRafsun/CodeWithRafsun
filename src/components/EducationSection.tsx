import { motion } from 'framer-motion';
import { Sparkles, Code, Brain, Shield } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const timeline = [
  { year: '2019', title: 'PSC', sub: 'Bormi Union Government Primary School — Primary School Certificate', status: 'Completed', current: false },
  { year: '2023 — 2025', title: 'SSC', sub: 'Bormi Union High School — Science Department', status: 'Completed', current: false },
  { year: '2025 — 2027', title: 'HSC', sub: 'Sreepur Government College — Science Department', status: 'In progress', current: true },
];

const selfTaught = [
  { icon: Code,  label: 'Web Development', description: 'Frontend & Backend' },
  { icon: Brain, label: 'AI & Automation', description: 'Tools & Integration' },
  { icon: Shield,label: 'Cybersecurity', description: 'Fundamentals & Awareness' },
];

export const EducationSection = () => {
  return (
    <section id="education" className="section-padding relative overflow-hidden">
      <div className="section-container">
        <SectionHeader
          number="06"
          kicker="The Path"
          title={<>Academic <span className="italic font-light text-gradient-primary">journey</span> & self-taught discipline.</>}
          description="Formal credentials matter. Self-driven learning matters more. Both run in parallel."
        />

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
          {timeline.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative grid md:grid-cols-2 gap-6 mb-10 ${i % 2 === 1 ? 'md:[&>div:first-child]:order-2' : ''}`}
            >
              <div className="md:text-right md:pr-12 pl-12 md:pl-0">
                <div className="kicker mb-2">{t.year}</div>
                <h3 className="font-display text-2xl text-foreground">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.sub}</p>
              </div>
              {/* dot */}
              <div className="absolute left-3 md:left-1/2 top-2 -translate-x-1/2">
                <div className={`w-3 h-3 rounded-full ${t.current ? 'bg-gradient-primary ring-4 ring-primary/20' : 'bg-foreground/40'}`}>
                  {t.current && <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />}
                </div>
              </div>
              <div className="md:pl-12 pl-12">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest ${t.current ? 'bg-gradient-primary text-primary-foreground' : 'border border-border text-muted-foreground'}`}>
                  {t.current && <Sparkles size={10} />}
                  {t.status}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Self-taught */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-4"
        >
          {selfTaught.map((s, i) => (
            <div key={s.label} className="group editorial-card p-6">
              <s.icon size={18} className="text-primary mb-4" />
              <h4 className="font-display text-xl text-foreground group-hover:text-gradient-primary transition-all">{s.label}</h4>
              <p className="text-xs font-mono text-muted-foreground mt-1">{s.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
