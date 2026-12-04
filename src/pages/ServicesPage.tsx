import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AGENCY_SERVICES } from '../data/siteData';

interface ServicesPageProps {
  highlightService?: string;
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ highlightService, onNavigate }) => {
  const [expandedNumber, setExpandedNumber] = useState<string | null>(highlightService ?? null);

  useEffect(() => {
    if (highlightService) {
      setExpandedNumber(highlightService);
    }
  }, [highlightService]);

  const toggleService = (num: string) => {
    setExpandedNumber((prev) => (prev === num ? null : num));
  };

  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] transition-colors duration-200">
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="container mx-auto">
          <h1 className="font-serif font-extrabold text-[10vw] md:text-[7vw] leading-[0.95] uppercase tracking-[-0.04em] text-[var(--theme-ink)]">
            Our
            <br />
            <span>Styles</span>
          </h1>
          <p className="font-mono text-[var(--theme-ink)]/80 mt-8 max-w-xl text-sm md:text-base leading-relaxed">
            Every tattoo is conceived as an original work, drawn exclusively for your anatomy and inked in the quiet calm of our private San Diego studio.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto border-t-2 border-[#0A0A0A]">
          {AGENCY_SERVICES.map((service) => {
            const isExpanded = expandedNumber === service.number;
            return (
              <div
                key={service.number}
                className={`group border-b-2 border-[#0A0A0A] transition-colors duration-200 ${
                  isExpanded
                    ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)]'
                    : 'hover:bg-[#0A0A0A] hover:text-[var(--theme-on-dark)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleService(service.number)}
                  aria-expanded={isExpanded}
                  className="w-full text-left py-10 md:py-12 px-2 md:px-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
                    <span
                      className={`font-mono text-sm font-bold tabular-nums transition-colors ${
                        isExpanded
                          ? 'text-[var(--theme-accent)]'
                          : 'text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)]'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4">
                        <h2 className="font-serif text-4xl md:text-6xl uppercase tracking-tight">
                          {service.title}
                        </h2>
                        <span className="hidden md:inline-flex items-center justify-center shrink-0">
                          {isExpanded ? (
                            <ChevronDown className="w-8 h-8 text-[var(--theme-accent)] rotate-180 transition-transform" aria-hidden="true" />
                          ) : (
                            <ArrowRight
                              className="w-8 h-8 transform group-hover:translate-x-2 transition-transform"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </div>

                      <p
                        className={`font-mono text-sm mt-6 max-w-2xl leading-relaxed ${
                          isExpanded
                            ? 'text-[var(--theme-on-dark)]/80'
                            : 'text-[var(--theme-ink)]/80 group-hover:text-[var(--theme-on-dark)]/80'
                        }`}
                      >
                        {service.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-6 font-mono text-xs uppercase opacity-80">
                        {service.capabilities.map((cap, idx) => (
                          <React.Fragment key={cap}>
                            <span>{cap}</span>
                            {idx < service.capabilities.length - 1 && (
                              <span
                                aria-hidden="true"
                                className={
                                  isExpanded
                                    ? 'text-[var(--theme-accent)]'
                                    : 'text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)]'
                                }
                              >
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 md:px-16 pb-10 pt-2 border-t border-white/15">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 items-end">
                      <div className="md:col-span-8">
                        <h3 className="font-mono text-xs uppercase text-[var(--theme-accent)] tracking-wider mb-4">
                          Process &amp; Rates · {service.typicalRate}
                        </h3>
                        <ul className="space-y-2.5">
                          {service.process.map((step, i) => (
                            <li key={step} className="font-mono text-sm text-[var(--theme-on-dark)]/90 flex items-start gap-3">
                              <span className="text-[var(--theme-accent)] font-bold tabular-nums">0{i + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="md:col-span-4 flex md:justify-end">
                        <a
                          href={`/book?project=${encodeURIComponent(service.title)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/book?project=${encodeURIComponent(service.title)}`);
                          }}
                          className="inline-flex items-center gap-3 px-6 py-3 bg-[var(--theme-accent)] text-[#0A0A0A] font-mono text-xs font-bold uppercase hover:bg-[var(--theme-on-dark)] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Book This Style</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24" data-nav-theme="dark">
        <div className="container mx-auto">
          <div className="bg-[#0A0A0A] text-[var(--theme-on-dark)] p-8 md:p-16 border-2 border-[#0A0A0A]">
            <h2 className="font-serif text-4xl md:text-6xl uppercase tracking-tight text-[var(--theme-on-dark)]">
              Ready for your piece?
            </h2>
            <p className="font-mono text-[var(--theme-on-dark)]/75 mt-4 max-w-xl text-sm md:text-base">
              Share your idea, preferred placement, and visual references. We will arrange a private consultation at the studio.
            </p>
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="inline-block mt-8 px-8 py-4 bg-[var(--theme-accent)] text-[#0A0A0A] font-mono font-bold uppercase hover:bg-[var(--theme-on-dark)] transition-colors border-2 border-[var(--theme-accent)] whitespace-nowrap"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
