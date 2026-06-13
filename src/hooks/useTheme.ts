import { useEffect, useState, useCallback } from 'react';

// Returns whether it is "night" in US Eastern time.
// Night = 18:00 — 06:00 ET → dark mode.
// Day  = 06:00 — 18:00 ET → light mode.
function isNightInUSEastern(): boolean {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
    return hour < 6 || hour >= 18;
  } catch {
    const h = new Date().getHours();
    return h < 6 || h >= 18;
  }
}

const STORAGE_KEY = 'theme-mode'; // 'auto' | 'dark' | 'light'
type Mode = 'auto' | 'dark' | 'light';

export function useTheme() {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window === 'undefined') return 'auto';
    return (localStorage.getItem(STORAGE_KEY) as Mode) || 'auto';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const stored = (localStorage.getItem(STORAGE_KEY) as Mode) || 'auto';
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return isNightInUSEastern();
  });

  // Apply class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Auto-evaluate when in auto mode, every minute
  useEffect(() => {
    if (mode !== 'auto') return;
    const evaluate = () => setIsDark(isNightInUSEastern());
    evaluate();
    const id = window.setInterval(evaluate, 60_000);
    return () => window.clearInterval(id);
  }, [mode]);

  const toggle = useCallback(() => {
    // Manual click overrides auto. Toggles between light/dark.
    setIsDark((prev) => {
      const next = !prev;
      const newMode: Mode = next ? 'dark' : 'light';
      setMode(newMode);
      localStorage.setItem(STORAGE_KEY, newMode);
      return next;
    });
  }, []);

  const setAuto = useCallback(() => {
    setMode('auto');
    localStorage.setItem(STORAGE_KEY, 'auto');
    setIsDark(isNightInUSEastern());
  }, []);

  return { isDark, mode, toggle, setAuto };
}
