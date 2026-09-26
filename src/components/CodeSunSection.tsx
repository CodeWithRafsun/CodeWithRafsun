import { motion } from 'framer-motion';
import { ArrowUpRight, Boxes, Brain, GraduationCap, Shield, Terminal, Workflow } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { contact } from '@/data/profile';

const pillars = [
  { icon: Terminal, t: 'Developer tools', d: 'CLI/TUI apps, npm packages and utilities that simplify complicated workflows.' },
  { icon: Brain, t: 'AI systems', d: 'Lightweight, practical AI — agents, OpenRouter-based tools and automation.' },
  { icon: Shield, t: 'Cybersecurity', d: 'Security as part of engineering, plus AI-powered security learning.' },
  { icon: Workflow, t: 'Automation', d: 'Removing unnecessary barriers through scripts, bots and pipelines.' },
  { icon: GraduationCap, t: 'Education', d: 'LWMHR — Learn With Mahedi Hasan Rafsun: tutorials and practical guides.' },
  { icon: Boxes, t: 'Products & SaaS', d: 'Digital products, platforms and experiments shipped under one roof.' },
];

export const CodeSunSection = () => (
  <section id="codesun" className="section-padding relative border-y border-border/60 bg-card/20">
    <div className="section-container">
      <SectionHeader
        number="02"
        kicker="CodeSun"
        title={<>An ecosystem, <span className="italic text-gradient-primary">not an agency.</span></>}
        description="Founded in 2025, CodeSun brings software, AI, cybersecurity, automation, education and open source together — a long-term home for products, tools and experiments."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border">
        {pillars.map((p, i) => (
          <motion.div
            key={p.t}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="group bg-background p-7 hover:bg-card transition-colors"
          >
            <p.icon size={18} className="text-primary mb-5" />
            <h3 className="font-display text-lg text-foreground mb-2">{p.t}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{p.d}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="font-display text-3xl md:text-4xl text-foreground">
          <span className="italic text-gradient-primary">"Excellence in Every Line."</span>
        </p>
        <a href={contact.ecosystem} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 transition w-fit">
          Explore CodeSun <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  </section>
);
