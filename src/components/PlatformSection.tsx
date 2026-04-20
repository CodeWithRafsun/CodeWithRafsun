import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

interface Platform { name: string; logo: string; url: string; }

const platforms: Platform[] = [
  { name: 'Fiverr', logo: 'https://cdn.simpleicons.org/fiverr/1DBF73', url: 'https://fiverr.com' },
  { name: 'Upwork', logo: 'https://cdn.simpleicons.org/upwork/6FDA44', url: 'https://upwork.com' },
  { name: 'Amazon', logo: 'https://cdn.simpleicons.org/amazon/FF9900', url: 'https://amazon.com' },
  { name: 'AliExpress', logo: 'https://cdn.simpleicons.org/aliexpress/FF4747', url: 'https://aliexpress.com' },
  { name: 'Binance', logo: 'https://cdn.simpleicons.org/binance/F0B90B', url: 'https://binance.com' },
  { name: 'Bybit', logo: 'https://cdn.simpleicons.org/bybit/F7A600', url: 'https://bybit.com' },
  { name: 'GitHub', logo: 'https://cdn.simpleicons.org/github/white', url: 'https://github.com/CodeWithRafsun' },
  { name: 'GitLab', logo: 'https://cdn.simpleicons.org/gitlab/FC6D26', url: 'https://gitlab.com' },
  { name: 'Bitbucket', logo: 'https://cdn.simpleicons.org/bitbucket/0052CC', url: 'https://bitbucket.org' },
  { name: 'Lovable', logo: 'https://lovable.dev/favicon.ico', url: 'https://lovable.dev' },
  { name: 'Colab', logo: 'https://cdn.simpleicons.org/googlecolab/F9AB00', url: 'https://colab.research.google.com' },
  { name: 'Kali', logo: 'https://cdn.simpleicons.org/kalilinux/557C94', url: 'https://kali.org' },
  { name: 'Ubuntu', logo: 'https://cdn.simpleicons.org/ubuntu/E95420', url: 'https://ubuntu.com' },
];

const items = [...platforms, ...platforms];

const Pill = ({ p }: { p: Platform }) => (
  <a href={p.url} target="_blank" rel="noopener noreferrer"
    className="group flex-shrink-0 flex items-center gap-3 px-6 py-3 rounded-full border border-border bg-card/40 backdrop-blur-md hover:border-primary/40 hover:bg-card transition-all">
    <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
      onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
    <span className="font-mono text-sm text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap uppercase tracking-wider">{p.name}</span>
  </a>
);

export const PlatformSection = () => {
  return (
    <section id="platforms" className="section-padding relative overflow-hidden">
      <div className="section-container">
        <SectionHeader
          number="04"
          kicker="The Stack"
          title={<>Platforms & tools <span className="italic font-light text-gradient-primary">in active rotation.</span></>}
          description="The shops, services, and surfaces I work across — from freelance markets to ML notebooks."
          align="center"
        />
      </div>

      {/* Marquee */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="space-y-5"
        >
          <div className="flex gap-4 animate-marquee-rtl hover:[animation-play-state:paused] py-2">
            {items.map((p, i) => <Pill key={`r1-${p.name}-${i}`} p={p} />)}
          </div>
          <div className="flex gap-4 animate-marquee-ltr hover:[animation-play-state:paused] py-2">
            {[...items].reverse().map((p, i) => <Pill key={`r2-${p.name}-${i}`} p={p} />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
