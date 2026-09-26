import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const items = [
  { n: 'DARKIME', k: 'Anime · Media', d: 'An anime-focused digital entertainment brand — content, news, updates and merchandise with a distinct dark visual identity.' },
  { n: 'SUNODY', k: 'AI · Music', d: 'Original sounds and stories through AI-assisted music generation.' },
  { n: 'LWMHR', k: 'Education', d: 'Learn With Mahedi Hasan Rafsun — AI tools, programming, dev workflows, cybersecurity awareness and practical tutorials.' },
];

export const CreativeSection = () => (
  <section id="creative" className="section-padding relative border-y border-border/60 bg-card/20">
    <div className="section-container">
      <SectionHeader number="05" kicker="Creative" title={<>Where tech meets <span className="italic text-gradient-primary">media.</span></>}
        description="Side brands that explore the intersection of technology, entertainment, AI and knowledge sharing." />
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div key={it.n} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="panel p-7 hover:border-primary/40 transition-colors">
            <div className="font-mono text-[11px] text-muted-foreground mb-10">{it.k}</div>
            <h3 className="font-display text-3xl tracking-tight text-foreground mb-3">{it.n}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
