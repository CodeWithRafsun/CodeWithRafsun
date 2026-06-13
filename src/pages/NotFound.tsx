import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);

    // Per-route SEO for the 404 page (avoids duplicating homepage metadata)
    const prevTitle = document.title;
    document.title = "Page not found — Mahedi Hasan Rafsun";

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
      if (el) {
        const prev = el.getAttribute(attr);
        el.setAttribute(attr, value);
        return () => { if (prev !== null) el.setAttribute(attr, prev); };
      }
      return () => {};
    };

    // Self-referencing URL for the missing route
    const currentUrl = `${window.location.origin}${location.pathname}`;
    const restorers = [
      setMeta('meta[name="description"]', 'content', "The page you're looking for doesn't exist. Return to the Mahedi Hasan Rafsun portfolio home."),
      setMeta('meta[property="og:title"]', 'content', "Page not found — Mahedi Hasan Rafsun"),
      setMeta('meta[property="og:description"]', 'content', "The page you're looking for doesn't exist."),
      setMeta('meta[property="og:url"]', 'content', currentUrl),
      setMeta('meta[name="twitter:title"]', 'content', "Page not found — Mahedi Hasan Rafsun"),
      setMeta('meta[name="twitter:description"]', 'content', "The page you're looking for doesn't exist."),
      setMeta('link[rel="canonical"]', 'href', currentUrl),
      setMeta('meta[name="robots"]', 'content', 'noindex, follow'),
    ];

    return () => {
      document.title = prevTitle;
      restorers.forEach((r) => r());
    };
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404 — Page not found</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! That route doesn't exist.</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
