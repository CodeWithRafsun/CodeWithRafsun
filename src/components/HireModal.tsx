import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';

interface HireModalProps {
  open: boolean;
  onClose: () => void;
}

const projectTypes = ['Web Development', 'Cyber Security', 'AI Tools', 'Other'];
const budgets = ['< $250', '$250 — $750', '$750 — $2,000', '$2,000 — $5,000', '$5,000+', "Let's discuss"];
const timelines = ['ASAP', '< 2 weeks', '2 — 4 weeks', '1 — 3 months', 'Flexible'];
const contactMethods = ['Email', 'WhatsApp', 'Telegram'] as const;

const hireSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email').max(255),
  projectType: z.string().min(1, 'Select a project type'),
  budget: z.string().min(1, 'Select a budget'),
  timeline: z.string().min(1, 'Select a timeline'),
  details: z.string().trim().min(10, 'Tell me a bit more (min 10 chars)').max(2000),
  contactMethod: z.enum(['Email', 'WhatsApp', 'Telegram']),
});

const initial = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  timeline: '',
  details: '',
  contactMethod: 'Email' as (typeof contactMethods)[number],
};

export const HireModal = ({ open, onClose }: HireModalProps) => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  // Reset when closed
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm(initial);
        setErrors({});
        setDone(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k as string]: '' }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = hireSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        if (i.path[0]) errs[String(i.path[0])] = i.message;
      });
      setErrors(errs);
      return;
    }
    setBusy(true);
    const composed = `[Hire Request]
Project Type: ${form.projectType}
Budget: ${form.budget}
Timeline: ${form.timeline}
Preferred Contact: ${form.contactMethod}

${form.details}`;
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: composed,
    });
    setBusy(false);
    if (!error) setDone(true);
    else setErrors({ submit: 'Could not send. Please try again.' });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-labelledby="hire-title"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop with blur */}
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-xl"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto editorial-card border border-border bg-card/95 backdrop-blur-2xl rounded-3xl shadow-[0_30px_120px_-20px_hsl(var(--primary)/0.4)]"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close hire form"
              className="absolute top-4 right-4 z-10 p-2 rounded-full border border-border bg-background/60 backdrop-blur-md hover:border-primary/50 hover:text-primary transition-all"
            >
              <X size={16} />
            </button>

            {/* Glow accent */}
            <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[100px] opacity-40 pointer-events-none"
              style={{ background: 'hsl(var(--primary) / 0.5)' }} />

            <div className="relative p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {!done ? (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* Header */}
                    <div className="space-y-2 pr-10">
                      <div className="kicker flex items-center gap-2">
                        <Sparkles size={12} /> Hire me
                      </div>
                      <h2 id="hire-title" className="font-display text-3xl sm:text-4xl text-foreground leading-tight">
                        Let's start a <span className="italic font-light text-gradient-primary">project</span>.
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Share a few details. I'll respond within 24-48 hours.
                      </p>
                    </div>

                    {/* Grid fields */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Full name" error={errors.name}>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          placeholder="Ada Lovelace"
                          maxLength={100}
                          className="hire-input"
                          required
                        />
                      </Field>
                      <Field label="Email" error={errors.email}>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          placeholder="ada@analytics.engine"
                          maxLength={255}
                          className="hire-input"
                          required
                        />
                      </Field>
                      <Field label="Project type" error={errors.projectType}>
                        <select
                          value={form.projectType}
                          onChange={(e) => update('projectType', e.target.value)}
                          className="hire-input"
                          required
                        >
                          <option value="">Select…</option>
                          {projectTypes.map((p) => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </Field>
                      <Field label="Budget range" error={errors.budget}>
                        <select
                          value={form.budget}
                          onChange={(e) => update('budget', e.target.value)}
                          className="hire-input"
                          required
                        >
                          <option value="">Select…</option>
                          {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                        </select>
                      </Field>
                      <Field label="Timeline" error={errors.timeline} className="sm:col-span-2">
                        <select
                          value={form.timeline}
                          onChange={(e) => update('timeline', e.target.value)}
                          className="hire-input"
                          required
                        >
                          <option value="">Select…</option>
                          {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </Field>
                    </div>

                    <Field label="Project details" error={errors.details}>
                      <textarea
                        rows={4}
                        value={form.details}
                        onChange={(e) => update('details', e.target.value)}
                        placeholder="Goals, scope, references, anything that helps me understand the project…"
                        maxLength={2000}
                        className="hire-input resize-none"
                        required
                      />
                    </Field>

                    {/* Contact method radio pills */}
                    <div>
                      <div className="kicker mb-2">Preferred contact</div>
                      <div className="flex flex-wrap gap-2">
                        {contactMethods.map((m) => {
                          const active = form.contactMethod === m;
                          return (
                            <button
                              key={m}
                              type="button"
                              onClick={() => update('contactMethod', m)}
                              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                                active
                                  ? 'bg-gradient-primary text-primary-foreground border-transparent shadow-[0_8px_30px_-10px_hsl(var(--primary)/0.6)]'
                                  : 'border-border bg-background/40 text-muted-foreground hover:text-foreground hover:border-primary/40'
                              }`}
                              aria-pressed={active}
                            >
                              {m}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {errors.submit && (
                      <p className="text-sm text-destructive">{errors.submit}</p>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-3 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                      >
                        Close
                      </button>
                      <motion.button
                        type="submit"
                        disabled={busy}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium text-sm transition-all hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.6)] disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {busy ? (
                          <><Loader2 size={16} className="animate-spin" /> Sending</>
                        ) : (
                          <>Send Request <ArrowUpRight size={16} /></>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center text-center py-10 sm:py-14"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                      className="relative mb-6"
                    >
                      <div className="absolute inset-0 rounded-full bg-gradient-primary blur-2xl opacity-50" />
                      <div className="relative w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center">
                        <CheckCircle2 size={40} className="text-primary-foreground" strokeWidth={2.2} />
                      </div>
                    </motion.div>
                    <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
                      Thank you for choosing to <span className="italic font-light text-gradient-primary">work with me</span>.
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base max-w-md leading-relaxed mb-8">
                      Your project details have been received successfully. I'll carefully review everything and
                      get back to you with the next steps soon.
                    </p>
                    <button
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-background/40 text-foreground hover:border-primary/50 transition-all text-sm font-medium"
                    >
                      Back to Website
                      <ArrowUpRight size={16} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

const Field = ({ label, error, children, className = '' }: FieldProps) => (
  <label className={`block ${className}`}>
    <span className="kicker block mb-1.5">{label}</span>
    {children}
    {error && <span className="block mt-1 text-xs text-destructive font-mono">{error}</span>}
  </label>
);
