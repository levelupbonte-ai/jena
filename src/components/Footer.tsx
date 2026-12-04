import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/siteData';
import { getThemeLogoSrc, SiteTheme } from '../utils/theme';
import { LevelUpBuiltBy } from './LevelUpBuiltBy';

interface FooterProps {
  theme: SiteTheme;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText('booking@tattoosbyjenna.com');
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNavigate('/book');
    }
  };

  return (
    <footer className="bg-[var(--theme-canvas)] pt-20 pb-10 text-[var(--theme-ink)] border-t-2 border-[#0A0A0A] transition-colors duration-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-white border-2 border-[#0A0A0A] shadow-md mb-8">
            <img
              src={getThemeLogoSrc(theme)}
              alt="Quiet Giant — Tattoos by Jenna · San Diego"
              className={`w-full h-full object-cover ${theme === 'noir' ? 'scale-[1.04]' : 'scale-[1.01]'}`}
            />
          </div>

          <h2 className="font-serif text-[10vw] md:text-[8.5vw] leading-none font-extrabold uppercase tracking-[-0.04em] mb-8 text-[var(--theme-ink)]">
            Book Now
          </h2>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address booking@tattoosbyjenna.com"
            className="inline-flex items-center justify-center gap-3 px-8 md:px-12 py-4 bg-[#0A0A0A] text-[var(--theme-on-dark)] rounded-full font-mono text-base md:text-xl uppercase hover:scale-105 transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 text-[var(--theme-accent)]" aria-hidden="true" />
                <span>Email copied</span>
              </>
            ) : (
              <span>booking@tattoosbyjenna.com</span>
            )}
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mt-20 border-t-2 border-[#0A0A0A] pt-8 gap-6">
          <div className="font-mono font-bold uppercase text-sm text-[var(--theme-ink)]">
            © 2026 Quiet Giant · Tattoos by Jenna · San Diego. By Appointment Only.
          </div>
          <div className="flex flex-wrap items-center justify-end gap-6 md:gap-8 self-end md:self-auto">
            {SOCIAL_LINKS.map((link) => {
              const isInternal = link.href.startsWith('/');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isInternal ? undefined : '_blank'}
                  rel={isInternal ? undefined : 'noreferrer'}
                  onClick={
                    isInternal
                      ? (e) => {
                          e.preventDefault();
                          onNavigate(link.href);
                        }
                      : undefined
                  }
                  className="font-mono font-bold uppercase text-sm hover:underline decoration-2 underline-offset-4 text-[var(--theme-ink)] whitespace-nowrap"
                >
                  {link.label}
                </a>
              );
            })}
            <span className="font-mono text-sm text-[var(--theme-ink)]">
              <LevelUpBuiltBy source="jenna.levelstudio.page" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
