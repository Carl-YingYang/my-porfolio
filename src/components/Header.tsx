import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

/**
 * Compact GitHub-style header with monogram, name, and section navigation.
 * Active section is highlighted with an underline while scrolling.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  // Track which section is in view for the underline highlight
  useEffect(() => {
    const ids = navLinks.map((link) => link.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const initials = 'CN';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-content items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — back to top`}
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-line bg-brand-soft font-mono text-xs font-semibold text-brand-deep shadow-nb-sm transition-transform group-hover:-translate-y-px"
          >
            {initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">{profile.displayName}</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-subtle sm:block">
              Developer Portfolio
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3 py-2 text-sm transition-colors hover:text-ink ${
                  isActive
                    ? 'font-semibold text-ink underline decoration-2 underline-offset-8 decoration-brand'
                    : 'text-subtle'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center border border-line bg-surface text-ink shadow-nb-sm transition-transform active:translate-y-px md:hidden"
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-cream md:hidden"
        >
          <ul className="mx-auto max-w-content px-4 py-2 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-cream-deep last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-2 py-3 text-sm text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
