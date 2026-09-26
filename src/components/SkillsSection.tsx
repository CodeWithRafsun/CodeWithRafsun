import { motion } from 'framer-motion';
import { Brain, Globe, Shield, Smartphone } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { stack } from '@/data/profile';

const focus = [
  { icon: Brain, t: 'AI & Automation', d: 'Generative AI, agents, prompt engineering and OpenRouter-based systems — lightweight AI that solves specific real problems on limited resources.' },
  { icon: Shield, t: 'Cybersecurity', d: 'Linux security, networking, Android tooling and security awareness — security as an essential part of software, not an isolated field.' },
  { icon: Smartphone, t: 'Linux, Termux & Mobile', d: 'Developing from Android: Termux, proot Ubuntu, ADB, platform tools, APK workflows and ARM-based development.' },
  { icon: Globe, t: 'Web Development', d: 'React, TypeScript, Node.js, Vite, TanStack Start, Appwrite and Vercel — reliable engineering with clear, modern interfaces.' },
];

export const SkillsSection = () => (
  <section id="skills" className="section-padding relative">
    <div className="section-container">
      <SectionHeader number="04" kicker="Stack" title={<>Tools I reach for, <span className="italic text-gradient-primary">daily.</span></>} />

      <div className="grid md:grid-cols-2 gap-4 mb-16">
        {focus.map((f, i) => (
          <motion.div key={f.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            className="panel p-6 flex gap-5 hover:border-primary/40 transition-colors">
            <div className="w-10 h-10 shrink-0 rounded-lg border border-border bg-muted/40 flex items-center justify-center">
              <f.icon size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg text-foreground mb-1.5">{f.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="panel overflow-hidden">
        <div className="panel-head"><span>stack.json</span></div>
        <div className="divide-y divide-border/60">
          {stack.map((g) => (
            <div key={g.group} className="grid md:grid-cols-12 gap-3 px-5 py-4">
              <div className="md:col-span-2 font-mono text-xs text-primary pt-1">"{g.group.toLowerCase()}"</div>
              <div className="md:col-span-10 flex flex-wrap gap-1.5">
                {g.items.map((s) => <span key={s} className="chip text-foreground/80">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
