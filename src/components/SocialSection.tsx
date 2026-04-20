import { motion } from 'framer-motion';
import { Github, Linkedin, Facebook, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const socials = [
  { name: 'Facebook', url: 'https://facebook.com/codewithrafsun', icon: Facebook },
  { name: 'YouTube', url: 'https://youtube.com/@codewithrafsun', icon: Youtube },
  { name: 'GitHub', url: 'https://github.com/CodeWithRafsun', icon: Github },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/codewithrafsun', icon: Linkedin },
  { name: 'Instagram', url: 'https://instagram.com/codewithrafsun', icon: Instagram },
];

export const SocialSection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="section-container">
        <SectionHeader
          number="08"
          kicker="The Network"
          title={<>Find me everywhere as <span className="italic font-light text-gradient-primary">@codewithrafsun.</span></>}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {socials.map((s, i) => (
            <motion.a
              key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group editorial-card p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <s.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                <div>
                  <div className="font-display text-base text-foreground">{s.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">@codewithrafsun</div>
                </div>
              </div>
              <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
