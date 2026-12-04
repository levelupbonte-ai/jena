import React from 'react';
import {
  ABOUT_STATS,
  AGENCY_VALUES,
  EDITORIAL_LOOKBOOK,
  STUDIO_BOOTH_PHOTOS,
  TEAM_MEMBERS,
} from '../data/siteData';
import { ProtectedImage } from '../components/ProtectedImage';
import { TeamPortrait } from '../components/TeamPortrait';

export const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] transition-colors duration-200">
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="container mx-auto">
          <h1 className="font-serif font-extrabold text-[10vw] md:text-[7vw] leading-[0.95] uppercase tracking-[-0.04em] text-[var(--theme-ink)]">
            The Private
            <br />
            <span>Studio</span>
          </h1>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <p className="font-serif text-2xl md:text-4xl leading-tight text-[var(--theme-ink)]">
              We are an independent artist collective built around sharp linework, natural body flow, and custom one-of-one ink.
            </p>
          </div>
          <div className="space-y-6">
            <p className="font-mono text-[var(--theme-ink)]/80 text-sm md:text-base leading-relaxed">
              Born inside Quiet Giant in San Diego, tattoosbyjenna trades loud walk-in chaos for a sunlit, appointment-only creative space where every session moves at your pace.
            </p>
            <p className="font-mono text-[var(--theme-ink)]/80 text-sm md:text-base leading-relaxed">
              Every piece blends bespoke drawing, pure vegan black ink, and spotless studio craft—styled to feel like a permanent signature on your skin.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDIO_BOOTH_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className="group relative aspect-[4/3] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A]"
            >
              <ProtectedImage
                src={photo.image}
                alt={`${photo.title} — ${photo.subtitle}`}
                containerClassName="relative w-full h-full"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 z-[3] p-5 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/30 to-transparent pointer-events-none">
                <span className="font-serif text-xl sm:text-2xl uppercase font-bold text-white block">
                  {photo.title}
                </span>
                <span className="font-mono text-xs text-white/75 block mt-1">
                  {photo.subtitle}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-2 border-[#0A0A0A] p-6 md:p-8 bg-[var(--theme-canvas)] hover:bg-[#0A0A0A] hover:text-[var(--theme-accent)] transition-colors duration-200 group"
            >
              <span className="font-serif text-4xl md:text-6xl font-bold tabular-nums block text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)]">
                {stat.value}
              </span>
              <p className="font-mono text-xs uppercase mt-2 text-[var(--theme-ink)]/75 group-hover:text-[var(--theme-on-dark)]/80 font-bold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto">
          <h2 className="font-serif text-4xl md:text-6xl uppercase tracking-tight mb-12 text-[var(--theme-ink)]">
            The Artists
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="group">
                <div className="aspect-square overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A]">
                  {member.photo ? (
                    <ProtectedImage
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      containerClassName="relative w-full h-full"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <TeamPortrait member={member} />
                  )}
                </div>
                <div className="mt-4">
                  <h3 className="font-serif text-xl uppercase font-bold text-[var(--theme-ink)]">
                    {member.name}
                  </h3>
                  <p className="font-mono text-xs text-[var(--theme-ink)]/75 uppercase font-bold mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto">
          <h2 className="font-serif text-4xl md:text-6xl uppercase tracking-tight mb-12 text-[var(--theme-ink)]">
            Studio Lookbook
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EDITORIAL_LOOKBOOK.map((item) => (
              <figure
                key={item.id}
                className="group relative aspect-[4/5] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A]"
              >
                <ProtectedImage
                  src={item.image}
                  alt={`${item.title} — ${item.subtitle}`}
                  containerClassName="relative w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24" data-nav-theme="dark">
        <div className="container mx-auto">
          <div className="bg-[#0A0A0A] text-[var(--theme-on-dark)] p-8 md:p-16 border-2 border-[#0A0A0A]">
            <h2 className="font-serif text-4xl md:text-6xl uppercase tracking-tight text-[var(--theme-on-dark)]">
              Our Standards
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {AGENCY_VALUES.map((item) => (
                <div key={item.title} className="border-t border-white/20 pt-6">
                  <h3 className="font-serif text-2xl text-[var(--theme-accent)] uppercase font-bold">
                    {item.title}
                  </h3>
                  <p className="font-mono text-sm mt-4 text-[var(--theme-on-dark)]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
