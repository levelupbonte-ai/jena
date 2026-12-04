import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProtectedImage } from '../components/ProtectedImage';
import { AGENCY_SERVICES, EDITORIAL_LOOKBOOK, PROJECTS, ProjectItem } from '../data/siteData';
import { getThemeHeroImageSrc, SiteTheme } from '../utils/theme';

interface HomePageProps {
  theme: SiteTheme;
  onNavigate: (path: string) => void;
}

const STUDIO_VIDEO_SRC =
  '/assets/aistudio/savefromins.com_Happy_International_Women_s_Day._Girlhood_is_the_best._Much_of_my_carrier_I_have_been_the_only_girl_in_the_shop__but_that_didn_t_make_me_quit__ever._I_m_still_growing__still_pushing._Thankful_for_al_e8458eb5.mp4';

const STYLE_FILTERS = ['All', 'Fine Line', 'Micro-Realism', 'Blackwork', 'Ornamental'] as const;

const FLASH_STICKERS = [
  {
    id: 'serpent-rose',
    src: '/src/assets/images/flash_serpent_rose_1796382225410.jpg',
    alt: 'Coiled serpent and rose fine-line tattoo flash',
  },
  {
    id: 'dagger-botanical',
    src: '/src/assets/images/flash_dagger_botanical_1796382226271.jpg',
    alt: 'Ornate botanical dagger tattoo flash',
  },
  {
    id: 'lunar-moth',
    src: '/src/assets/images/flash_lunar_moth_1796382226177.jpg',
    alt: 'Symmetrical lunar moth dotwork tattoo flash',
  },
  {
    id: 'swallow-branch',
    src: '/src/assets/images/flash_swallow_branch_1796382226883.jpg',
    alt: 'Flying swallow with olive branch tattoo flash',
  },
  {
    id: 'panther-head',
    src: '/src/assets/images/flash_panther_head_1796382227718.jpg',
    alt: 'Neo-traditional panther head tattoo flash',
  },
  {
    id: 'celestial-sun',
    src: '/src/assets/images/flash_celestial_sun_1796382231187.jpg',
    alt: 'Engraved sun and crescent moon tattoo flash',
  },
] as const;

const STYLE_PREVIEW_IMAGE: Record<string, string> = {
  '01': '/assets/aistudio/image_c8c14063.png',
  '02': '/assets/aistudio/image_dee79c42.png',
  '03': '/assets/aistudio/image_c9eca289.png',
  '04': '/assets/aistudio/image_9cb9a9f0.png',
};

export const HomePage: React.FC<HomePageProps> = ({ theme, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeStyleNumber, setActiveStyleNumber] = useState<string>('01');
  const [lightboxPiece, setLightboxPiece] = useState<ProjectItem | null>(null);
  const [activeLightboxImage, setActiveLightboxImage] = useState<string>('');

  const heroImageSrc = getThemeHeroImageSrc(theme);

  const visiblePieces = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS.slice(0, 6);
    }
    return PROJECTS.filter((piece) => piece.category === activeCategory);
  }, [activeCategory]);

  const signatureStyles = useMemo(() => AGENCY_SERVICES.slice(0, 4), []);
  const selectedStyle =
    signatureStyles.find((s) => s.number === activeStyleNumber) ?? signatureStyles[0];
  const selectedStyleImage = STYLE_PREVIEW_IMAGE[selectedStyle.number] ?? PROJECTS[0].image;

  useEffect(() => {
    if (!lightboxPiece) return;
    setActiveLightboxImage(lightboxPiece.image);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPiece(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPiece]);

  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] overflow-x-clip transition-colors duration-200">
      {/* 1. Editorial Hero — Theme-Matched Portrait + Scrolling Tattoo Flash Stickers */}
      <section className="relative pt-24 md:pt-28 pb-16 md:pb-24 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left: Theme-Matched High-Res Editorial Portrait */}
            <motion.div
              data-testid="hero-image-slot"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative group rounded-[28px] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A] min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] shadow-[0_30px_70px_rgba(10,10,10,0.22)]"
            >
              <ProtectedImage
                key={heroImageSrc}
                src={heroImageSrc}
                alt="Jenna — Quiet Giant Tattoo Studio in San Diego"
                containerClassName="absolute inset-0 w-full h-full"
                className="w-full h-full object-cover object-[center_24%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-[3] bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/15 to-transparent pointer-events-none"
              />

              <div className="absolute inset-x-0 bottom-0 z-[4] p-6 md:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--theme-accent)] font-bold">
                    Quiet Giant · San Diego
                  </p>
                  <p className="font-serif text-xl sm:text-2xl text-white font-bold uppercase tracking-tight mt-1">
                    Custom Ink by Jenna
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/gallery')}
                  aria-label="Explore portfolio gallery"
                  className="w-11 h-11 rounded-full bg-[var(--theme-on-dark)] text-[#0A0A0A] flex items-center justify-center shrink-0 hover:bg-[var(--theme-accent)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Right: Bold Display Title, Artist Voice, Actions & Scrolling Flash Stickers */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4 min-w-0">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-[10.5vw] sm:text-[8.5vw] lg:text-[5.8vw] xl:text-[5.4vw] leading-[0.9] font-extrabold uppercase tracking-[-0.04em] text-[var(--theme-ink)]"
                >
                  <span className="block">Tattoos</span>
                  <span className="block">By Jenna</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="font-mono text-sm md:text-base text-[var(--theme-ink)]/85 leading-relaxed max-w-lg mt-7"
                >
                  Fine-line florals, sharp micro-realism, and bold blackwork crafted one-of-one in San Diego. Every piece is drawn from scratch to move naturally with your body.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <a
                    href="/book"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/book');
                    }}
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#0A0A0A] text-[var(--theme-on-dark)] rounded-full font-mono text-xs md:text-sm font-bold uppercase tracking-wider border-2 border-[#0A0A0A] hover:bg-[var(--theme-on-dark)] hover:text-[#0A0A0A] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </a>

                  <a
                    href="/styles"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/styles');
                    }}
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent text-[var(--theme-ink)] rounded-full font-mono text-xs md:text-sm font-bold uppercase tracking-wider border-2 border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[var(--theme-on-dark)] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>View Styles</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  </a>
                </motion.div>
              </div>

              {/* Seamless 1-by-1 Scrolling Tattoo Flash Sticker Strip Under Gentle Edge Fade */}
              <div className="mt-10 pt-6 border-t border-[#0A0A0A]/25">
                <div
                  data-testid="hero-sticker-reel"
                  aria-label="Scrolling tattoo flash motifs"
                  className="sticker-reel relative overflow-hidden py-2 bg-[var(--theme-canvas)] transition-colors duration-200"
                >
                  <div className="flex w-max items-center animate-sticker-scroll mix-blend-multiply">
                    {[0, 1].map((loopIndex) => (
                      <div
                        key={loopIndex}
                        aria-hidden={loopIndex === 1 || undefined}
                        className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10 shrink-0"
                      >
                        {FLASH_STICKERS.map((sticker) => (
                          <div
                            key={`${loopIndex}-${sticker.id}`}
                            className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center select-none transition-transform duration-300 hover:scale-110"
                          >
                            <img
                              src={sticker.src}
                              alt={loopIndex === 0 ? sticker.alt : ''}
                              draggable={false}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain contrast-[1.24] brightness-[1.08] pointer-events-none select-none"
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 z-10 bg-gradient-to-r from-[var(--theme-canvas)] via-[var(--theme-canvas)]/70 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 z-10 bg-gradient-to-l from-[var(--theme-canvas)] via-[var(--theme-canvas)]/70 to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Selected Works Editorial Gallery */}
      <section className="py-16 md:py-24 px-4 md:px-8 border-t-2 border-[#0A0A0A]">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] font-bold text-[var(--theme-ink)]/70 mb-3">
                Fresh Off the Needle
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[-0.04em] text-[var(--theme-ink)] leading-none">
                Selected Works
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter recent works by style">
              {STYLE_FILTERS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full font-mono text-xs uppercase font-bold border-2 border-[#0A0A0A] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)]'
                        : 'bg-transparent text-[var(--theme-ink)] hover:bg-[#0A0A0A] hover:text-[var(--theme-on-dark)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="home-works-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[300px] gap-6"
          >
            {visiblePieces.map((piece, idx) => {
              const isLeadFeature = activeCategory === 'All' && idx === 0;
              return (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => setLightboxPiece(piece)}
                  aria-label={`Inspect ${piece.title} — ${piece.category}`}
                  className={`group relative text-left rounded-[24px] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] ${
                    isLeadFeature
                      ? 'md:col-span-2 lg:row-span-2 min-h-[380px] lg:min-h-0 h-full'
                      : 'aspect-[4/3] lg:aspect-auto h-full'
                  }`}
                >
                  <ProtectedImage
                    src={piece.image}
                    alt={`${piece.title} — ${piece.category} tattoo on ${piece.placement}`}
                    containerClassName="absolute inset-0 w-full h-full"
                    className={`w-full h-full object-cover ${piece.objectPosition ?? 'object-[center_22%]'} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[3] bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none"
                  />

                  <div className="absolute top-4 right-4 z-[4] w-10 h-10 rounded-full bg-[var(--theme-on-dark)] text-[#0A0A0A] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-[4] p-5 md:p-6">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--theme-accent)] font-bold">
                      {piece.number} · {piece.category} · {piece.placement}
                    </div>
                    <h3
                      className={`font-serif text-white uppercase font-bold tracking-tight mt-1 ${
                        isLeadFeature ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {piece.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex justify-end">
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/gallery');
              }}
              className="group inline-flex items-center gap-3 font-mono text-xs md:text-sm font-bold uppercase tracking-wider text-[var(--theme-ink)] hover:underline decoration-2 underline-offset-8 whitespace-nowrap"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Studio Film / Artist Reel Section (Video Placed Lower Down) */}
      <section
        id="studio-film"
        className="py-16 md:py-24 px-4 md:px-8 border-t-2 border-[#0A0A0A]"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] font-bold text-[var(--theme-ink)]/70">
                Behind the Work · Quiet Giant
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-[var(--theme-ink)]">
                Built to Wear
                <br />
                For Life
              </h2>
              <p className="font-mono text-sm md:text-base text-[var(--theme-ink)]/85 leading-relaxed max-w-lg">
                No rushed flash-wall energy, no loud walk-in crowd. Quiet Giant is a sunlit, music-on private studio in San Diego where every session is slow, focused, and completely tailored to your vibe.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/book');
                  }}
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#0A0A0A] text-[var(--theme-on-dark)] font-mono text-xs md:text-sm font-bold uppercase tracking-wider border-2 border-[#0A0A0A] hover:bg-[var(--theme-on-dark)] hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
                >
                  <span>Lock In Your Slot</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href="/studio"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/studio');
                  }}
                  className="inline-flex items-center gap-2 font-mono text-xs md:text-sm font-bold uppercase tracking-wider text-[var(--theme-ink)] hover:underline decoration-2 underline-offset-8 whitespace-nowrap"
                >
                  <span>Meet the Studio</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div
                data-testid="studio-video-card"
                data-protected-media="true"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="relative w-full max-w-[440px] aspect-[9/14] max-h-[600px] rounded-[28px] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A] shadow-[0_28px_70px_rgba(10,10,10,0.22)] select-none"
              >
                <video
                  src={STUDIO_VIDEO_SRC}
                  poster={heroImageSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  controlsList="nodownload noplaybackrate"
                  preload="metadata"
                  aria-label="Jenna — Quiet Giant San Diego studio reel"
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
                />
                <div
                  aria-hidden="true"
                  data-media-shield="true"
                  onContextMenu={(e) => e.preventDefault()}
                  className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 z-[3] p-5 flex items-center justify-between gap-4 pointer-events-none">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/90 font-bold">
                    Jenna · San Diego Reel
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Artist Editorial Lookbook — Real San Diego Photography */}
      <section className="py-16 md:py-24 px-4 md:px-8 border-t-2 border-[#0A0A0A]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] font-bold text-[var(--theme-ink)]/70 mb-3">
                The Artist · Editorial Lookbook
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[-0.04em] text-[var(--theme-ink)] leading-none">
                Life In Ink
              </h2>
            </div>
            <p className="font-mono text-xs sm:text-sm text-[var(--theme-ink)]/80 max-w-md leading-relaxed">
              Sunlit portraits, canyon light, and lived-in ink across San Diego. Protected studio photography—strictly copyright Quiet Giant.
            </p>
          </div>

          <div
            data-testid="editorial-lookbook-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5"
          >
            {EDITORIAL_LOOKBOOK.map((item, idx) => (
              <figure
                key={item.id}
                className={`group relative rounded-[24px] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A] ${
                  idx < 2 ? 'lg:col-span-3 aspect-[4/5]' : 'lg:col-span-2 aspect-[4/5]'
                }`}
              >
                <ProtectedImage
                  src={item.image}
                  alt={`${item.title} — ${item.subtitle}`}
                  containerClassName="relative w-full h-full"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 z-[3] p-5 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/30 to-transparent pointer-events-none">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--theme-accent)] font-bold block">
                    {item.number} · {item.location}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl font-extrabold uppercase text-white tracking-tight block mt-1">
                    {item.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Signature Styles Preview */}
      <section id="signature-styles" className="scroll-mt-24 py-16 md:py-24 px-4 md:px-8 border-t-2 border-[#0A0A0A]">
        <div className="container mx-auto">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.22em] font-bold text-[var(--theme-ink)]/70 mb-3">
              Signature Craft · Four Disciplines
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[-0.04em] text-[var(--theme-ink)] leading-none">
              Find Your Style
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 border-t-2 border-[#0A0A0A]">
              {signatureStyles.map((style) => {
                const active = selectedStyle.number === style.number;
                return (
                  <button
                    key={style.number}
                    type="button"
                    onMouseEnter={() => setActiveStyleNumber(style.number)}
                    onFocus={() => setActiveStyleNumber(style.number)}
                    onClick={() => setActiveStyleNumber(style.number)}
                    aria-pressed={active}
                    className={`group w-full text-left py-6 md:py-7 px-4 border-b-2 border-[#0A0A0A] transition-colors duration-200 cursor-pointer flex items-start justify-between gap-6 ${
                      active
                        ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)]'
                        : 'bg-transparent text-[var(--theme-ink)] hover:bg-[#0A0A0A]/5'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold tabular-nums pt-1 shrink-0 ${
                          active ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-ink)]/65'
                        }`}
                      >
                        {style.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
                          {style.title}
                        </h3>
                        <p
                          className={`font-mono text-xs sm:text-sm mt-2 leading-relaxed ${
                            active ? 'text-[var(--theme-on-dark)]/80' : 'text-[var(--theme-ink)]/75'
                          }`}
                        >
                          {style.capabilities.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-6 h-6 shrink-0 mt-1 transition-transform duration-200 ${
                        active
                          ? 'text-[var(--theme-accent)] translate-x-0.5 -translate-y-0.5'
                          : 'text-[var(--theme-ink)]/50'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[var(--theme-on-dark)]">
                <div className="aspect-[4/3] overflow-hidden bg-[#0A0A0A] relative">
                  <ProtectedImage
                    src={selectedStyleImage}
                    alt={`${selectedStyle.title} example piece`}
                    containerClassName="relative w-full h-full"
                    className="w-full h-full object-cover object-[center_22%] transition-all duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[3] bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-5 z-[4] font-mono text-xs uppercase font-bold text-[var(--theme-accent)]">
                    {selectedStyle.typicalRate}
                  </div>
                </div>

                <div className="p-6 md:p-7 space-y-5">
                  <p className="font-mono text-xs sm:text-sm text-[var(--theme-on-dark)]/85 leading-relaxed">
                    {selectedStyle.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={`/book?project=${encodeURIComponent(selectedStyle.title)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/book?project=${encodeURIComponent(selectedStyle.title)}`);
                      }}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[var(--theme-accent)] text-[#0A0A0A] font-mono text-xs font-bold uppercase hover:bg-[var(--theme-on-dark)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Book This Style</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`/styles?style=${selectedStyle.number}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/styles?style=${selectedStyle.number}`);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-[var(--theme-on-dark)] font-mono text-xs font-bold uppercase hover:bg-white hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Details &amp; Rates</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Editorial Lightbox Modal */}
      <AnimatePresence>
        {lightboxPiece && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-piece-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxPiece(null)}
            className="fixed inset-0 z-[100] bg-[#0A0A0A]/88 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[24px] overflow-hidden border-2 border-white/15 bg-[#0A0A0A] text-[var(--theme-on-dark)] grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPiece(null)}
                aria-label="Close artwork preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#0A0A0A]/85 text-white border border-white/20 flex items-center justify-center hover:bg-[var(--theme-accent)] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="md:col-span-7 bg-black flex flex-col">
                <div className="flex-1 min-h-[300px] sm:min-h-[420px] relative">
                  <ProtectedImage
                    src={activeLightboxImage || lightboxPiece.image}
                    alt={lightboxPiece.title}
                    containerClassName="absolute inset-0 w-full h-full"
                    className="w-full h-full object-cover object-[center_22%]"
                  />
                </div>
                {lightboxPiece.galleryImages && lightboxPiece.galleryImages.length > 0 && (
                  <div className="p-3 bg-[#0A0A0A] border-t border-white/15 flex items-center gap-2.5 overflow-x-auto">
                    {[lightboxPiece.image, ...lightboxPiece.galleryImages].map((imgSrc, imgIdx) => {
                      const currentSrc = activeLightboxImage || lightboxPiece.image;
                      const isCurrent = currentSrc === imgSrc;
                      return (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setActiveLightboxImage(imgSrc)}
                          aria-label={`View angle ${imgIdx + 1} of ${lightboxPiece.title}`}
                          aria-pressed={isCurrent}
                          className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                            isCurrent
                              ? 'border-[var(--theme-accent)] opacity-100'
                              : 'border-white/20 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <ProtectedImage
                            src={imgSrc}
                            alt={`${lightboxPiece.title} angle ${imgIdx + 1}`}
                            containerClassName="relative w-full h-full"
                            className="w-full h-full object-cover object-center"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--theme-accent)] font-bold">
                    {lightboxPiece.number} · {lightboxPiece.category} · {lightboxPiece.year}
                  </p>
                  <h3
                    id="lightbox-piece-title"
                    className="font-serif text-3xl uppercase font-extrabold tracking-tight text-white mt-2"
                  >
                    {lightboxPiece.title}
                  </h3>
                  <p className="font-mono text-xs text-white/65 uppercase mt-2">
                    {lightboxPiece.artist} · {lightboxPiece.placement} · {lightboxPiece.duration}
                  </p>
                  <p className="font-mono text-sm text-white/85 leading-relaxed mt-5">
                    {lightboxPiece.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = lightboxPiece.title;
                      setLightboxPiece(null);
                      onNavigate(`/book?project=${encodeURIComponent(title)}`);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[var(--theme-accent)] text-[#0A0A0A] font-mono text-xs font-bold uppercase hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book a Similar Piece</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const id = lightboxPiece.id;
                      setLightboxPiece(null);
                      onNavigate(`/gallery/${id}`);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/25 text-white font-mono text-xs font-bold uppercase hover:bg-white hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Full Piece Details</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
