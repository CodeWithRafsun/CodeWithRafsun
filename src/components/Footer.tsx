import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border overflow-hidden">
      <div className="section-container py-16">
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="grid md:grid-cols-12 gap-8 items-end"
        >
          <div className="md:col-span-7">
            <div className="kicker mb-4">— Colophon</div>
            <h3 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] text-foreground">
              <span className="italic text-gradient-primary">Build</span>
              <br /> what you want to learn.
            </h3>
          </div>

          <div className="md:col-span-5 space-y-6 md:text-right">
            <div className="space-y-1">
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Mahedi Hasan Rafsun</div>
              <a href="mailto:codewithrafsun@gmail.com" className="font-mono text-sm text-foreground hover:text-primary transition-colors">codewithrafsun@gmail.com</a>
            </div>

            <a href="#" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border hover:border-primary/40 transition-colors group">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground group-hover:text-foreground">Back to top</span>
              <ArrowUp size={14} className="text-primary group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>

        <div className="mt-16 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-mono text-muted-foreground uppercase tracking-widest">
          <span>© {year} · @codewithrafsun</span>
          <span>Bangladesh · Designed & engineered with intent</span>
        </div>
      </div>
    </footer>
  );
};
