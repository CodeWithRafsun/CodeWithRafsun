import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { SectionHeader } from './SectionHeader';
import { contact, principles, socials } from '@/data/profile';

const fade = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.6 } };

export const AboutSection = () => {
  const [img, setImg] = useState('/20260213_015016.png');
  useEffect(() => {
    supabase.from('site_settings').select('profile_image_url').eq('id', 'default').maybeSingle()
      .then(({ data }) => data?.profile_image_url && setImg(data.profile_image_url));
  }, []);

  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionHeader number="01" kicker="About" title={<>Curious by nature. <span className="italic text-gradient-primary">Builder</span> by practice.</>} />

        <div className="grid lg:grid-cols-12 gap-10">
          <motion.aside {...fade} className="lg:col-span-4">
            <div className="panel overflow-hidden lg:sticky lg:top-28">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={img} alt="Mahedi Hasan Rafsun" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-5 space-y-3">
                <div>
                  <div className="font-display text-xl text-foreground">Mahedi Hasan Rafsun</div>
                  <div className="font-mono text-xs text-muted-foreground">@codewithrafsun · founder, CodeSun</div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={13} className="text-primary" /> {contact.location}</div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="chip hover:text-primary hover:border-primary/40 transition">{s.label}</a>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          <div className="lg:col-span-8 space-y-10">
            <motion.p {...fade} className="font-display text-2xl md:text-3xl leading-snug text-foreground text-balance">
              I moved from learning programming to building real projects — developer tools, websites, AI-powered systems and
              digital products. I prefer <span className="italic text-gradient-primary">practical experimentation</span> over theory.
            </motion.p>

            <motion.div {...fade} className="grid md:grid-cols-2 gap-6 text-muted-foreground leading-relaxed">
              <p>I enjoy exploring how technologies fit together — Python, TypeScript, React, Node.js, Linux, Bash, AI and security —
                and I work heavily in Termux and Linux, building tools that run well in resource-constrained environments.</p>
              <p>Good software shouldn't only work. It should be maintainable, useful, secure, accessible and thoughtfully designed.
                My loop: learn → experiment → prototype → solve what breaks → turn it into a usable product.</p>
            </motion.div>

            <motion.div {...fade} className="panel">
              <div className="panel-head"><span>principles.md</span></div>
              <ol className="grid sm:grid-cols-2 gap-x-8 p-5">
                {principles.map((p, i) => (
                  <li key={p} className="flex gap-4 py-2.5 border-b border-border/60 text-sm">
                    <span className="font-mono text-xs text-primary w-5">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-foreground">{p}</span>
                  </li>
                ))}
              </ol>
            </motion.div>

            <motion.blockquote {...fade} className="border-l-2 border-primary pl-5 text-muted-foreground">
              CodeWithRafsun is my personal developer presence. CodeSun is the larger ecosystem I'm building. The goal isn't more code —
              it's turning knowledge and experimentation into reliable software and genuinely useful technology.
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};
