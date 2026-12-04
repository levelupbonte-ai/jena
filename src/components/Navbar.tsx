import React, { useEffect, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { Instagram, Menu, Moon, Sun, X } from 'lucide-react';
import { AppRoute, isNavActive, shouldExpandNavPill } from '../utils/navigation';
import { SiteTheme, getThemeLogoSrc, toggleTheme } from '../utils/theme';

interface NavbarProps {
  route: AppRoute;
  theme: SiteTheme;
  onThemeChange: (theme: SiteTheme) => void;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS: Array<{ key: 'work' | 'services' | 'about' | 'contact'; label: string; href: string }> = [
  { key: 'work', label: 'Gallery', href: '/gallery' },
  { key: 'services', label: 'Styles', href: '/styles' },
  { key: 'about', label: 'Studio', href: '/studio' },
  { key: 'contact', label: 'Contact', href: '/book' },
];

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 32,
  mass: 0.85,
};

export const Navbar: React.FC<NavbarProps> = ({ route, theme, onThemeChange, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overDarkSection, setOverDarkSection] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    const syncScrollState = () => {
      setIsScrolled(shouldExpandNavPill(window.scrollY));

      const darkSections = document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]');
      const navY = 36;
      let isDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navY && rect.bottom >= navY) {
          isDark = true;
        }
      });
      setOverDarkSection(isDark);
    };

    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
    };
  }, [route]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const handleThemeToggle = () => {
    onThemeChange(toggleTheme(theme));
  };

  const isOrange = theme === 'orange';
  const surfaceInkClass = overDarkSection ? 'text-[var(--theme-on-dark)]' : 'text-[var(--theme-ink)]';

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Invisible Progressive Scroll Veil — Softly Conceals Rising Content Beneath Header */}
      <div
        aria-hidden="true"
        data-testid="nav-scroll-veil"
        className={`pointer-events-none fixed top-0 left-0 right-0 h-28 md:h-32 z-0 transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 nav-scroll-blur" />
        <div
          className={`absolute inset-0 transition-opacity duration-300 nav-scroll-fade-light ${
            overDarkSection ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-300 nav-scroll-fade-dark ${
            overDarkSection ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <LayoutGroup id="navbar-morph">
        <nav
          aria-label="Primary navigation"
          data-scrolled={isScrolled ? 'true' : 'false'}
          className="relative z-10 flex items-center justify-between px-4 py-4 md:px-8"
        >
          {/* Independent Quiet Giant Circular Seal Logo — Never Swallowed */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="tattoosbyjenna — Home"
            className="group relative z-20 inline-flex items-center shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            <span className="block w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden bg-white border border-[#0A0A0A]/25 shadow-md transition-transform duration-300 group-hover:scale-105">
              <img
                src={getThemeLogoSrc(theme)}
                alt="Quiet Giant — Tattoos by Jenna"
                className={`w-full h-full object-cover ${theme === 'noir' ? 'scale-[1.04]' : 'scale-[1.01]'}`}
              />
            </span>
          </a>

          {/* Center Floating Pill (Desktop) — Smoothly Expands on Scroll to Swallow Theme + Book */}
          <div className="hidden md:flex flex-1 items-center justify-center px-4 pointer-events-none">
            <motion.div
              layout
              transition={SPRING_TRANSITION}
              data-testid="nav-center-pill"
              className={`pointer-events-auto flex items-center bg-[#0A0A0A]/94 rounded-full backdrop-blur-md border border-[var(--theme-accent)]/30 shadow-lg ${
                isScrolled ? 'gap-2 px-3 py-2' : 'gap-2 lg:gap-3 p-2'
              }`}
            >
              <motion.div layout transition={SPRING_TRANSITION} className="flex items-center gap-1.5 lg:gap-2">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(route, item.key);
                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      aria-current={active ? 'page' : undefined}
                      className={`px-4 lg:px-5 py-2 rounded-full font-mono text-sm transition-colors duration-200 uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] ${
                        active
                          ? 'bg-[var(--theme-on-dark)] text-[#0A0A0A] font-semibold'
                          : 'bg-transparent text-[var(--theme-on-dark)] hover:bg-[var(--theme-on-dark)] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </motion.div>

              {isScrolled && (
                <>
                  <motion.span
                    initial={{ opacity: 0, scaleY: 0.4 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    transition={{ duration: 0.2 }}
                    aria-hidden="true"
                    className="w-px h-5 bg-white/20 mx-1 shrink-0"
                  />

                  {/* Swallowed Bare Sun/Moon Icon (Zero Bubble) */}
                  <motion.button
                    layoutId="desktop-theme-toggle"
                    transition={SPRING_TRANSITION}
                    type="button"
                    onClick={handleThemeToggle}
                    aria-label={isOrange ? 'Switch to dark theme' : 'Switch to orange theme'}
                    aria-pressed={isOrange}
                    title={isOrange ? 'Dark mode' : 'Orange mode'}
                    className="p-2 text-[var(--theme-accent)] hover:text-[var(--theme-on-dark)] transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                  >
                    {isOrange ? (
                      <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
                    ) : (
                      <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
                    )}
                  </motion.button>

                  {/* Swallowed Book CTA */}
                  <motion.a
                    layoutId="desktop-book-cta"
                    transition={SPRING_TRANSITION}
                    href="/book"
                    onClick={(e) => handleLinkClick(e, '/book')}
                    className="inline-flex items-center justify-center px-5 py-2 bg-[var(--theme-accent)] text-[#0A0A0A] rounded-full font-mono text-xs font-bold uppercase tracking-wider hover:bg-[var(--theme-on-dark)] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                  >
                    Book
                  </motion.a>
                </>
              )}
            </motion.div>
          </div>

          {/* Right Slot (Desktop Top-of-Page Controls Before Scroll Swallow) */}
          <div className="hidden md:flex items-center justify-end gap-4 shrink-0 min-w-[126px]">
            {!isScrolled && (
              <>
                <motion.button
                  layoutId="desktop-theme-toggle"
                  transition={SPRING_TRANSITION}
                  type="button"
                  onClick={handleThemeToggle}
                  aria-label={isOrange ? 'Switch to dark theme' : 'Switch to orange theme'}
                  aria-pressed={isOrange}
                  title={isOrange ? 'Dark mode' : 'Orange mode'}
                  className={`p-1.5 transition-transform duration-200 hover:scale-110 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] ${surfaceInkClass}`}
                >
                  {isOrange ? (
                    <Moon className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Sun className="w-5 h-5" aria-hidden="true" />
                  )}
                </motion.button>

                <motion.a
                  layoutId="desktop-book-cta"
                  transition={SPRING_TRANSITION}
                  href="/book"
                  onClick={(e) => handleLinkClick(e, '/book')}
                  className="inline-flex items-center justify-center px-6 py-2.5 bg-[#0A0A0A] text-[var(--theme-on-dark)] rounded-full font-mono text-xs md:text-sm font-bold uppercase tracking-wider hover:bg-[var(--theme-on-dark)] hover:text-[#0A0A0A] transition-colors duration-200 border border-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  Book
                </motion.a>
              </>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={isOrange ? 'Switch to dark theme' : 'Switch to orange theme'}
              aria-pressed={isOrange}
              className={`p-1.5 transition-colors duration-200 cursor-pointer ${surfaceInkClass}`}
            >
              {isOrange ? (
                <Moon className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Sun className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <a
              href="/book"
              onClick={(e) => handleLinkClick(e, '/book')}
              className="inline-flex items-center justify-center px-4 py-2 bg-[#0A0A0A] text-[var(--theme-on-dark)] rounded-full font-mono text-xs font-bold uppercase tracking-wider border border-[#0A0A0A] whitespace-nowrap shrink-0"
            >
              Book
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="p-2 bg-[#0A0A0A] text-[var(--theme-on-dark)] rounded-full border border-[var(--theme-accent)]/30 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </LayoutGroup>

      {mobileOpen && (
        <div
          role="dialog"
          aria-label="Mobile menu"
          className="md:hidden mx-4 mt-1 bg-[#0A0A0A] text-[var(--theme-on-dark)] border border-[var(--theme-accent)]/30 rounded-3xl p-6 shadow-2xl"
        >
          <div className="flex flex-col gap-3">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`px-5 py-3 rounded-full font-mono text-base uppercase transition-colors ${
                route.page === 'home'
                  ? 'bg-[var(--theme-accent)] text-[#0A0A0A] font-bold'
                  : 'text-[var(--theme-on-dark)] hover:bg-white/10'
              }`}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(route, item.key);
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`px-5 py-3 rounded-full font-mono text-base uppercase transition-colors ${
                    active
                      ? 'bg-[var(--theme-on-dark)] text-[#0A0A0A] font-bold'
                      : 'text-[var(--theme-on-dark)] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-[var(--theme-accent)]">Quiet Giant · San Diego</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 bg-white/10 text-[var(--theme-on-dark)] rounded-full hover:bg-[var(--theme-accent)] hover:text-[#0A0A0A] transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
