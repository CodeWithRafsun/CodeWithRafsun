import { socials } from '@/data/profile';

export const Footer = () => (
  <footer className="border-t border-border">
    <div className="section-container py-12 grid md:grid-cols-12 gap-8">
      <div className="md:col-span-6">
        <div className="font-display text-2xl text-foreground">Mahedi Hasan Rafsun</div>
        <p className="text-sm text-muted-foreground mt-2 max-w-sm">Learn deeply, build consistently, solve meaningful problems. Founder of CodeSun.</p>
      </div>
      <div className="md:col-span-6 flex flex-wrap md:justify-end gap-x-5 gap-y-2 font-mono text-xs">
        {socials.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">{s.label}</a>
        ))}
      </div>
    </div>
    <div className="section-container py-5 border-t border-border/60 flex flex-col sm:flex-row justify-between gap-2 font-mono text-[11px] text-muted-foreground">
      <span>© {new Date().getFullYear()} CodeWithRafsun · CodeSun</span>
      <span>Excellence in Every Line.</span>
    </div>
  </footer>
);
