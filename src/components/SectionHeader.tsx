import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  number: string;
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader = ({ number, kicker, title, description, align = 'left' }: Props) => {
  return (
    <div className={`mb-16 md:mb-20 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className={`flex items-center gap-4 mb-6 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="font-mono text-xs text-primary">{number}</span>
        <span className="font-mono text-xs text-muted-foreground">~/{kicker.toLowerCase().replace(/\s+/g, '-')}</span>
        <span className="h-px flex-1 max-w-[120px] bg-border" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="font-display text-[clamp(2rem,4.8vw,4rem)] leading-[1] text-foreground text-balance"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-lg text-muted-foreground max-w-2xl text-pretty"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};
