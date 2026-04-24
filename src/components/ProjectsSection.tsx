import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Package, Terminal, MonitorCheck, BookOpen, Globe2 } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

interface Project {
  no: string;
  title: string;
  description: string;
  liveUrl?: string;
  repoUrl: string;
  install?: string;
  tags: string[];
  category: string;
  status: string;
  metric: string;
  icon: typeof Globe2;
}

const projects: Project[] = [
  {
    no: '01',
    title: 'Termux Simplified',
    description: 'A focused learning platform that simplifies Termux workflows, Linux commands, and mobile development concepts.',
    liveUrl: 'https://termuxsimplified.vercel.app',
    repoUrl: 'https://github.com/CodeWithRafsun/termuxsimplified.git',
    tags: ['React', 'Vue', 'TypeScript'],
    category: 'Education Platform',
    status: 'Live',
    metric: 'Learning OS',
    icon: Terminal,
  },
  {
    no: '02',
    title: 'Code With Rafsun',
    description: 'Personal portfolio and professional identity hub for web development, AI workflows, and cybersecurity learning.',
    liveUrl: 'https://codewithrafsun.vercel.app',
    repoUrl: 'https://github.com/CodeWithRafsun/CodeWithRafsun.git',
    tags: ['React', 'Vue', 'TypeScript'],
    category: 'Portfolio System',
    status: 'Current Site',
    metric: 'Brand Core',
    icon: Globe2,
  },
  {
    no: '03',
    title: 'CWRWSC',
    description: 'A web screenshot capturer that turns public URLs into fast, shareable website captures using Site-shot API workflows.',
    liveUrl: 'https://cwrwsc.vercel.app',
    repoUrl: 'https://github.com/CodeWithRafsun/cwrwsc.git',
    tags: ['React', 'Vue', 'TypeScript', 'Site-shot API'],
    category: 'Automation Tool',
    status: 'Live Utility',
    metric: 'Capture Engine',
    icon: MonitorCheck,
  },
  {
    no: '04',
    title: 'Code With Rafsun Blog',
    description: 'A content platform for publishing technical notes, tutorials, and development insights with backend-powered content.',
    liveUrl: 'https://codewithrafsun-blog.vercel.app',
    repoUrl: 'https://github.com/CodeWithRafsun/codewithrafsun-blog.git',
    tags: ['React', 'Vue', 'TypeScript', 'Supabase'],
    category: 'Publishing Platform',
    status: 'Live Blog',
    metric: 'Knowledge Base',
    icon: BookOpen,
  },
  {
    no: '05',
    title: 'CodeSun-Cli',
    description: 'An AI assistant for command-line workflows, built for terminal productivity, automation, and developer assistance.',
    repoUrl: 'https://github.com/CodeWithRafsun/CodeSun-cli.git',
    install: 'npm i CodeSun-cli',
    tags: ['JavaScript', 'TypeScript', 'Bash'],
    category: 'CLI AI Assistant',
    status: 'Installable',
    metric: 'Terminal AI',
    icon: Package,
  },
  {
    no: '06',
    title: 'TermPassX',
    description: 'A CLI-based security and password utility designed for terminal users who want simple, local-first tooling.',
    repoUrl: 'https://github.com/CodeWithRafsun/TermPassX',
    tags: ['Security', 'CLI Tool', 'Bash'],
    category: 'Security Utility',
    status: 'Repository',
    metric: 'Password Ops',
    icon: Terminal,
  },
];

export const ProjectsSection = () => {
  const featuredProject = projects[0];
  const FeaturedIcon = featuredProject.icon;

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="section-container relative">
        <SectionHeader
          number="03"
          kicker="Build Portfolio"
          title={<>Project intelligence, <span className="italic font-light text-gradient-primary">shipped systems.</span></>}
          description="A professional project board covering education platforms, automation tools, publishing systems, CLI assistants, and security utilities."
        />

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-2xl border border-border bg-card/70 p-5 shadow-lg backdrop-blur md:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-primary" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted-foreground">Featured Index</p>
                <h3 className="mt-3 font-display text-3xl leading-tight text-foreground md:text-5xl">{featuredProject.title}</h3>
              </div>
              <div className="rounded-full border border-border bg-background/70 p-3">
                <FeaturedIcon size={22} className="text-primary" />
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{featuredProject.description}</p>

            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-border py-4">
              {[
                ['Mode', featuredProject.category],
                ['State', featuredProject.status],
                ['Signal', featuredProject.metric],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="mt-1 text-xs font-medium text-foreground md:text-sm">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {featuredProject.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {featuredProject.liveUrl && (
                <a href={featuredProject.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
                  Live Site <ArrowUpRight size={15} />
                </a>
              )}
              <a href={featuredProject.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5">
                Repository <Github size={15} />
              </a>
            </div>
          </motion.div>

          <div className="grid gap-3">
            {projects.map((project, i) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.no}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card/55 p-4 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-card/80 hover:shadow-lg md:p-5"
                >
                  <span className="absolute left-0 top-0 h-full w-1 bg-gradient-primary opacity-0 transition-opacity group-hover:opacity-100" />

                  <div className="grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-start">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">{project.no}</span>
                      <span className="rounded-full border border-border bg-background/70 p-2">
                        <Icon size={16} className="text-primary" />
                      </span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-2xl leading-tight text-foreground transition-colors group-hover:text-primary">{project.title}</h3>
                        <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{project.status}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                      {project.install && (
                        <code className="mt-3 inline-flex rounded-md border border-border bg-background/70 px-3 py-1.5 font-mono text-xs text-primary">{project.install}</code>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">#{tag}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 md:justify-end">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`} className="rounded-full border border-border bg-background/70 p-2.5 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} repository`} className="rounded-full border border-border bg-background/70 p-2.5 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                        <Github size={15} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-5 grid gap-3 border-y border-border py-5 sm:grid-cols-3"
        >
          {[
            ['06', 'Tracked Projects'],
            ['04', 'Live Deployments'],
            ['03', 'CLI / Automation Builds'],
          ].map(([value, label]) => (
            <div key={label} className="flex items-end justify-between gap-4">
              <span className="font-display text-4xl text-foreground">{value}</span>
              <span className="max-w-28 text-right font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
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
