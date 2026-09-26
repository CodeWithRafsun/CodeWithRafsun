import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { labProjects, liveProjects, Project } from '@/data/profile';

const statusStyle: Record<Project['status'], string> = {
  live: 'text-primary',
  active: 'text-secondary',
  concept: 'text-muted-foreground',
};

const LiveCard = ({ p, i }: { p: Project; i: number }) => (
  <motion.a
    href={p.url} target="_blank" rel="noopener noreferrer"
    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
    className={`group panel p-6 flex flex-col hover:border-primary/40 transition-colors ${p.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
  >
    <div className="flex items-center justify-between mb-8">
      <span className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')} / {p.tag}</span>
      <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
    </div>
    <h3 className="font-display text-2xl text-foreground mb-3">{p.name}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{p.desc}</p>
    <div className="flex flex-wrap gap-1.5 mb-4">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
    <div className="font-mono text-xs text-primary/90 truncate">{p.url?.replace('https://', '')}</div>
  </motion.a>
);

export const ProjectsSection = () => {
  const [filter, setFilter] = useState<'all' | Project['status']>('all');
  const rows = labProjects.filter((p) => filter === 'all' || p.status === filter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">
        <SectionHeader number="03" kicker="Work" title={<>Shipped products & <span className="italic text-gradient-primary">the lab.</span></>}
          description="Live sites first, then the tools and experiments being built inside the CodeSun ecosystem." />

        <div className="grid md:grid-cols-2 gap-4">
          {liveProjects.map((p, i) => <LiveCard key={p.name} p={p} i={i} />)}
        </div>

        <div className="mt-16 panel overflow-hidden">
          <div className="panel-head flex-wrap h-auto py-2">
            <span>~/codesun/lab</span>
            <div className="ml-auto flex gap-1">
              {(['all', 'active', 'concept'] as const).map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded-md transition ${filter === f ? 'bg-foreground text-background' : 'hover:text-foreground'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <ul>
            {rows.map((p) => (
              <li key={p.name} className="grid grid-cols-12 gap-4 items-center px-5 py-4 border-b border-border/60 last:border-0 hover:bg-muted/30 transition-colors">
                <div className="col-span-12 md:col-span-3">
                  <div className="font-display text-foreground">{p.name}</div>
                  <div className="font-mono text-[11px] text-muted-foreground">{p.tag}</div>
                </div>
                <p className="col-span-12 md:col-span-5 text-sm text-muted-foreground">{p.desc}</p>
                <div className="col-span-9 md:col-span-3 flex flex-wrap gap-1">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                <div className={`col-span-3 md:col-span-1 text-right font-mono text-[11px] ${statusStyle[p.status]}`}>● {p.status}</div>
              </li>
            ))}
          </ul>
        </div>

        <a href="https://github.com/codewithrafsun" target="_blank" rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition">
          <Github size={16} /> More on github.com/codewithrafsun ↗
        </a>
      </div>
    </section>
  );
};
