import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, MapPin, ArrowUpRight, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { SectionHeader } from './SectionHeader';

export const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(), email: form.email.trim(), message: form.message.trim(),
    });
    setBusy(false);
    if (!error) {
      setDone(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setDone(false), 5000);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[180px] opacity-20"
        style={{ background: 'linear-gradient(135deg, hsl(var(--primary) / 0.4), hsl(var(--secondary) / 0.4))' }}
        animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-container relative">
        <SectionHeader
          number="09"
          kicker="Contact"
          title={<>Let's build something <span className="italic font-light text-gradient-primary">intelligent</span> together.</>}
          description="Open to learning, collaboration, and serious work. Drop a line — I respond within 24-48 hours."
        />

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left: details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="editorial-card p-6 group">
              <div className="kicker mb-3">Email</div>
              <a href="mailto:codewithrafsun@gmail.com" className="font-display text-2xl md:text-3xl text-foreground group-hover:text-gradient-primary transition-all flex items-center gap-2">
                codewithrafsun@gmail.com
                <ArrowUpRight size={20} className="opacity-60" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="editorial-card p-5">
                <Mail size={16} className="text-primary mb-3" />
                <div className="kicker text-[10px] mb-1">Inbox</div>
                <div className="font-mono text-xs text-foreground">Active daily</div>
              </div>
              <div className="editorial-card p-5">
                <MapPin size={16} className="text-secondary mb-3" />
                <div className="kicker text-[10px] mb-1">Location</div>
                <div className="font-mono text-xs text-foreground">Bangladesh · GMT+6</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-gradient-glow">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Whether it's a freelance brief, a research idea, or just a thoughtful hello —
                <span className="text-foreground"> I read every message.</span>
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={submit}
            className="lg:col-span-7 editorial-card p-8 md:p-10"
          >
            {done ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h3 className="font-display text-2xl text-foreground mb-2">Message received.</h3>
                <p className="text-muted-foreground text-sm">Thank you. I'll be in touch shortly.</p>
              </motion.div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="kicker block mb-2">Your name</label>
                  <input id="name" type="text" required maxLength={100}
                    value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-border focus:border-primary text-xl md:text-2xl font-display py-3 outline-none transition-colors placeholder:text-muted-foreground/40"
                    placeholder="e.g. Ada Lovelace" />
                </div>
                <div>
                  <label htmlFor="email" className="kicker block mb-2">Email</label>
                  <input id="email" type="email" required maxLength={255}
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-border focus:border-primary text-xl md:text-2xl font-display py-3 outline-none transition-colors placeholder:text-muted-foreground/40"
                    placeholder="ada@analytics.engine" />
                </div>
                <div>
                  <label htmlFor="message" className="kicker block mb-2">Message</label>
                  <textarea id="message" required rows={4} maxLength={1000}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-border focus:border-primary text-lg font-sans py-3 outline-none transition-colors resize-none placeholder:text-muted-foreground/40"
                    placeholder="Tell me what you're building…" />
                </div>

                <motion.button type="submit" disabled={busy}
                  whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-primary text-primary-foreground font-medium transition-all hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.6)] disabled:opacity-60">
                  {busy ? (<><Loader2 size={16} className="animate-spin" /> Sending</>) : (<>Send message <ArrowUpRight size={16} /></>)}
                </motion.button>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};
