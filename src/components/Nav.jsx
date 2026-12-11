import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { site } from '../content/site';
import { links } from '../content/links';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './Button';

export function Nav({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-4 z-30 mx-auto w-full max-w-6xl px-6 md:px-10">
      <nav
        aria-label="Primary"
        className="nav-glass flex items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-5"
      >
        <Link
          to="/"
          className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-ink sm:text-sm"
        >
          {site.name}
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {site.navLinks.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className="text-xs font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
          {links.resumePdf ? (
            <li>
              <a
                href={links.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
              >
                Resume
              </a>
            </li>
          ) : null}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <Button
            variant="primary"
            to={site.connectButton.href}
            className="px-4 py-2 text-xs sm:px-5 sm:text-sm"
          >
            {site.connectButton.label}
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-default bg-surface text-ink md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          className="nav-glass mt-2 rounded-3xl p-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {site.navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:bg-raised/60 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {links.resumePdf ? (
              <li>
                <a
                  href={links.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:bg-raised/60 hover:text-ink"
                >
                  Resume
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
