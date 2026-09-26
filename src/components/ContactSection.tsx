import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { SectionHeader } from './SectionHeader';
import { contact } from '@/data/profile';

const rows = [
  { k: 'business', v: contact.business, href: `mailto:${contact.business}` },
  { k: 'personal', v: contact.personal, href: `mailto:${contact.personal}` },
  { k: 'call', v: contact.phone, href: `tel:${contact.phone}` },
  { k: 'whatsapp', v: contact.phone, href: contact.whatsapp },
  { k: 'ecosystem', v: 'codesunorg.vercel.app', href: contact.ecosystem },
  { k: 'location', v: contact.location },
];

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
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <SectionHeader number="07" kicker="Contact" title={<>Let's build something <span className="italic text-gradient-primary">useful.</span></>}
          description="Open to collaboration, freelance work and opportunities. I usually reply within 24–48 hours." />

        <div className="grid lg:grid-cols-12 gap-6">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-6 panel overflow-hidden">
            <div className="panel-head"><span>contact.env</span></div>
            <ul className="font-mono text-sm">
              {rows.map((r) => (
                <li key={r.k} className="grid grid-cols-12 gap-3 px-5 py-3.5 border-b border-border/60 last:border-0">
                  <span className="col-span-4 text-primary">{r.k.toUpperCase()}</span>
                  {r.href ? (
                    <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="col-span-8 text-foreground hover:text-primary transition break-all inline-flex items-center gap-1">
                      {r.v} <ArrowUpRight size={12} className="opacity-50 shrink-0" />
                    </a>
                  ) : <span className="col-span-8 text-muted-foreground">{r.v}</span>}
                </li>
              ))}
            </ul>
            <div className="px-5 py-4 text-xs text-muted-foreground border-t border-border">Social: <span className="text-foreground font-mono">@codewithrafsun</span> on every platform.</div>
          </motion.div>

          <motion.form onSubmit={submit} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="lg:col-span-6 panel p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required maxLength={100} placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="hire-input" />
              <input required type="email" maxLength={255} placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="hire-input" />
            </div>
            <textarea required maxLength={2000} rows={7} placeholder="Tell me about your idea…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="hire-input resize-none" />
            <button disabled={busy} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 disabled:opacity-60 transition">
              {busy ? <Loader2 size={15} className="animate-spin" /> : done ? <CheckCircle size={15} /> : null}
              {done ? 'Message sent — thank you' : 'Send message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
