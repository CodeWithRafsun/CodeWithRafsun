import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

interface Project {
  no: string;
  title: string;
  description: string;
  url: string;
  isGithub: boolean;
  tags: string[];
  year: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    no: '01',
    title: 'Termux Tutorial',
    description: 'Educational platform focused on Termux and developer learning with comprehensive guides.',
    url: 'https://termux-tutorial-by-mahedi-hasan-raf.vercel.app',
    isGithub: false,
    tags: ['Education', 'Web App', 'React'],
    year: '2025',
    featured: true,
  },
  {
    no: '02',
    title: 'Tools-Com',
    description: 'Web-based utility and developer tools platform for everyday productivity.',
    url: 'https://tools-com.vercel.app',
    isGithub: false,
    tags: ['Utilities', 'Developer Tools'],
    year: '2025',
    featured: true,
  },
  {
    no: '03',
    title: 'AI Powered Project',
    description: 'AI-powered web application built using modern AI tools and automation pipelines.',
    url: 'https://codewithrafsun.lovable.app',
    isGithub: false,
    tags: ['AI', 'Lovable', 'Automation'],
    year: '2025',
    featured: true,
  },
  {
    no: '04',
    title: 'LWMHR ChatBot CLI',
    description: 'CLI-based chatbot for interactive learning and command-line automation.',
    url: 'https://github.com/CodeWithRafsun/lwmhrChatBot-cli',
    isGithub: true,
    tags: ['CLI', 'Chatbot', 'Node.js'],
    year: '2025',
  },
  {
    no: '05',
    title: 'TermPassX',
    description: 'CLI-based security and password utility for terminal enthusiasts.',
    url: 'https://github.com/CodeWithRafsun/TermPassX',
    isGithub: true,
    tags: ['Security', 'CLI Tool', 'Bash'],
    year: '2025',
  },
  {
    no: '06',
    title: 'mahedihasanrafsun.info',
    description: 'Personal web-based information project and portfolio archive.',
    url: 'https://github.com/CodeWithRafsun/mahedihasanrafsun.info.git',
    isGithub: true,
    tags: ['Portfolio', 'Web', 'React'],
    year: '2024',
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="section-container relative">
        <SectionHeader
          number="03"
          kicker="Selected Work"
          title={<>Projects, tools, <span className="italic font-light text-gradient-primary">artifacts.</span></>}
          description="A working portfolio of platforms, CLI utilities, and AI experiments — built to learn, ship, and prove."
        />

        {/* Editorial list */}
        <div className="border-t border-border">
          {projects.map((p, i) => (
            <motion.a
              key={p.no}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative grid grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-border hover:bg-muted/20 transition-colors"
            >
              {/* hover gradient bar */}
              <span className="absolute left-0 top-0 h-full w-[2px] bg-gradient-primary scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />

              <div className="col-span-2 md:col-span-1">
                <span className="font-mono text-xs text-muted-foreground">{p.no}</span>
              </div>

              <div className="col-span-10 md:col-span-5">
                <h3 className="font-display text-2xl md:text-4xl text-foreground group-hover:text-gradient-primary transition-all leading-tight">
                  {p.title}
                </h3>
                {p.featured && (
                  <span className="inline-block mt-2 font-mono text-[10px] tracking-[0.2em] text-primary uppercase">★ featured</span>
                )}
              </div>

              <div className="col-span-12 md:col-span-4">
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[10px] tracking-wider uppercase px-2 py-1 rounded-full border border-border text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>

              <div className="col-span-12 md:col-span-2 flex md:flex-col md:items-end justify-between md:justify-center gap-3">
                <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                <div className="p-2.5 rounded-full border border-border group-hover:bg-gradient-primary group-hover:border-transparent transition-all">
                  {p.isGithub ? (
                    <Github size={14} className="text-foreground group-hover:text-primary-foreground transition-colors" />
                  ) : (
                    <ArrowUpRight size={14} className="text-foreground group-hover:text-primary-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
