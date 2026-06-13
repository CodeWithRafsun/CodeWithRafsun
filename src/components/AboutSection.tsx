import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { MapPin, Download, ArrowUpRight, X, Code, Brain, Shield, Target, Heart, Camera, Github, Linkedin, Youtube } from 'lucide-react';
import profileImage from '@/assets/profile.jpg';
import { supabase } from '@/integrations/supabase/client';
import { SectionHeader } from './SectionHeader';

const socialLinks = [
  { icon: Github, url: 'https://github.com/CodeWithRafsun', label: 'GitHub' },
  { icon: Linkedin, url: 'https://linkedin.com/in/CodeWithRafsun', label: 'LinkedIn' },
  { icon: Youtube, url: 'https://youtube.com/@CodeWithRafsun', label: 'YouTube' },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileImg, setProfileImg] = useState(profileImage);
  const [bannerImg, setBannerImg] = useState('Navy Blue Geometric Technology LinkedIn Banner_20260107_141301_0000.png');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('site_settings')
        .select('profile_image_url, banner_image_url')
        .eq('id', 'default')
        .single();
      if (data?.profile_image_url) setProfileImg(data.profile_image_url);
      if (data?.banner_image_url) setBannerImg(data.banner_image_url);
    };
    load();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'profile' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const ext = file.name.split('.').pop();
    const fileName = `${type}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('profile-images').upload(fileName, file, { upsert: true });
    if (error) { setIsUploading(false); return; }
    const { data: { publicUrl } } = supabase.storage.from('profile-images').getPublicUrl(fileName);
    const field = type === 'profile' ? 'profile_image_url' : 'banner_image_url';
    await supabase.from('site_settings').update({ [field]: publicUrl, updated_at: new Date().toISOString() }).eq('id', 'default');
    type === 'profile' ? setProfileImg(publicUrl) : setBannerImg(publicUrl);
    setIsUploading(false);
  };

  return (
    <>
      <section id="about" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

        <div className="section-container relative" ref={ref}>
          <SectionHeader
            number="01"
            kicker="The Maker"
            title={<>Profile<span className="italic font-light text-gradient-primary"> dossier.</span></>}
            description="A snapshot of the person behind the keyboard — values, vision, and the work that follows."
          />

          {/* Editorial split layout */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left: portrait card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 editorial-card"
            >
              <div className="relative h-44 group">
                <img src={bannerImg} alt="Technology themed profile banner" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <label aria-label="Upload new banner image" className="absolute top-4 right-4 p-2 rounded-full bg-background/70 backdrop-blur cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={14} />
                  <span className="sr-only">Upload banner image</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload(e, 'banner')} disabled={isUploading} />
                </label>
              </div>


              <div className="px-6 pb-7 -mt-16 relative">
                <div className="relative w-28 h-28 group/avatar">
                  <div className="w-28 h-28 rounded-2xl border-4 border-card overflow-hidden shadow-2xl">
                    <img src={profileImg} alt="Mahedi Hasan Rafsun" className="w-full h-full object-cover" />
                  </div>
                  <label aria-label="Upload new profile photo" className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-gradient-primary cursor-pointer opacity-0 group-hover/avatar:opacity-100 transition-opacity shadow-lg">
                    <Camera size={12} className="text-primary-foreground" />
                    <span className="sr-only">Upload profile photo</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload(e, 'profile')} disabled={isUploading} />
                  </label>

                  <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-card" />
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-3xl text-foreground leading-tight">Mahedi Hasan Rafsun</h3>
                  <p className="font-mono text-xs text-muted-foreground mt-1">@codewithrafsun · est. 2024</p>
                </div>

                <div className="mt-5 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><MapPin size={13} className="text-primary" /> Gazipur, Dhaka — Bangladesh</div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {socialLinks.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center justify-center py-3 rounded-xl border border-border bg-muted/30 hover:border-primary/40 hover:bg-primary/5 transition-all">
                      <s.icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={() => setIsModalOpen(true)}
                    className="group flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium">
                    View full bio
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>

                  <a href="/resume.pdf" download
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-border text-sm font-medium hover:border-primary/40 transition-colors">
                    <Download size={14} /> CV
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: editorial article */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-7 space-y-8"
            >
              <div className="kicker">Statement</div>

              <p className="font-display text-3xl md:text-4xl leading-[1.15] text-foreground text-balance">
                I'm a student developer building <span className="italic text-gradient-primary">AI-powered tools</span>,
                automation systems and meticulous web experiences — driven by craft and a long view toward Machine Learning mastery.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 text-sm leading-relaxed text-muted-foreground">
                <p className="text-pretty">
                  My approach is <span className="text-foreground">deliberate</span>: choose problems worth solving,
                  ship real artifacts, and let the work speak louder than slogans.
                </p>
                <p className="text-pretty">
                  Today I'm focused on <span className="text-foreground">prompt engineering</span>, secure systems,
                  and developer tooling — building the foundation for serious AI engineering tomorrow.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-border">
                {[
                  { k: 'Focus', v: 'AI · Automation' },
                  { k: 'Stack', v: 'TS · React · Node' },
                  { k: 'Mode', v: 'Remote · Async' },
                  { k: 'Status', v: 'Open to work' },
                ].map((m) => (
                  <div key={m.k}>
                    <div className="kicker text-[10px] mb-1.5">{m.k}</div>
                    <div className="font-mono text-sm text-foreground">{m.v}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md"
          onClick={() => setIsModalOpen(false)}>
          <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-card rounded-3xl border border-border shadow-2xl p-8"
            onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-muted hover:bg-primary/20 transition-colors">
              <X size={18} />
            </button>
            <div className="space-y-8">
              <div>
                <div className="kicker mb-2">Long form</div>
                <h3 className="font-display text-3xl md:text-4xl text-gradient-primary">The full story.</h3>
              </div>
              <div className="space-y-5">
                {[
                  { icon: Target, title: 'Origin', text: "From Gazipur, Bangladesh — what began as curiosity for code grew into a disciplined pursuit of web development, AI integration and cybersecurity." },
                  { icon: Code, title: 'Method', text: 'Self-driven, project-based learning. I master tools by building with them and share what I learn along the way.' },
                  { icon: Brain, title: 'Vision', text: 'To become a professional Machine Learning developer and AI automation specialist creating systems that compound value.' },
                  { icon: Heart, title: 'Values', text: 'Discipline, consistency, and a skill-first mindset. Substance over style. Real artifacts over rhetoric.' },
                ].map((it) => (
                  <div key={it.title} className="p-5 rounded-2xl bg-muted/40 border border-border">
                    <div className="flex items-center gap-3 mb-2">
                      <it.icon size={16} className="text-primary" />
                      <h4 className="font-semibold text-foreground">{it.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{it.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};
