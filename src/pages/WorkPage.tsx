import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProtectedImage } from '../components/ProtectedImage';
import { PROJECTS, ProjectItem } from '../data/siteData';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES = ['All', 'Fine Line', 'Micro-Realism', 'Blackwork', 'Ornamental'] as const;

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleProjectClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(`/gallery/${id}`);
  };

  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] transition-colors duration-200">
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="container mx-auto">
          <h1 className="font-serif font-extrabold text-[10vw] md:text-[7vw] leading-[0.95] uppercase tracking-[-0.04em] text-[var(--theme-ink)]">
            Signed
            <br />
            <span>Pieces</span>
          </h1>
          <p className="font-mono text-[var(--theme-ink)]/80 mt-8 max-w-xl text-sm md:text-base leading-relaxed">
            A curated archive of one-of-one works inked inside our private San Diego studio. Every tattoo is custom-drawn for your anatomy and never repeated.
          </p>

          <div
            role="tablist"
            aria-label="Filter gallery by style"
            className="flex flex-wrap items-center gap-2 mt-10"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 font-mono text-xs uppercase border-2 border-[#0A0A0A] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0A0A0A] text-[var(--theme-accent)] font-bold'
                      : 'bg-transparent text-[var(--theme-ink)] hover:bg-[#0A0A0A] hover:text-[var(--theme-on-dark)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-testid="work-grid">
            {visibleProjects.map((project) => (
              <a
                key={project.id}
                href={`/gallery/${project.id}`}
                onClick={(e) => handleProjectClick(e, project.id)}
                className="group relative overflow-hidden border-2 border-[#0A0A0A] bg-[var(--theme-canvas)] block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0A0A0A] relative">
                  {failedImages[project.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#0A0A0A] text-[var(--theme-accent)] p-8 text-center">
                      <span className="font-mono text-xs uppercase tracking-widest mb-2">
                        {project.category} · {project.year}
                      </span>
                      <span className="font-serif text-3xl uppercase text-[var(--theme-on-dark)]">
                        {project.title}
                      </span>
                    </div>
                  ) : (
                    <ProtectedImage
                      src={project.image}
                      alt={project.title}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      containerClassName="relative w-full h-full"
                      className={`w-full h-full object-cover ${project.objectPosition ?? 'object-[center_20%]'} transition-transform duration-500 group-hover:scale-105`}
                    />
                  )}

                  <div className="absolute inset-0 z-[3] bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/75 transition-colors duration-300 flex items-end pointer-events-none">
                    <div className="p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="font-mono text-xs text-[var(--theme-accent)] uppercase">
                        {project.category} · {project.placement} · {project.year}
                      </span>
                      <h2 className="font-serif text-3xl text-[var(--theme-on-dark)] uppercase tracking-tight mt-2">
                        {project.title}
                      </h2>
                    </div>

                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 rounded-full bg-[var(--theme-accent)] flex items-center justify-center">
                        <ArrowUpRight className="w-6 h-6 text-[#0A0A0A]" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[var(--theme-canvas)] border-t-2 border-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-[var(--theme-on-dark)] transition-colors duration-200">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm uppercase font-bold tabular-nums">
                      {project.number}
                    </span>
                    <span className="font-mono text-sm uppercase font-bold truncate">
                      {project.title}
                    </span>
                    <span className="font-mono text-xs uppercase opacity-75 hidden sm:inline whitespace-nowrap">
                      {project.artist}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

interface WorkDetailPageProps {
  projectId: string;
  onNavigate: (path: string) => void;
}

export const WorkDetailPage: React.FC<WorkDetailPageProps> = ({ projectId, onNavigate }) => {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project: ProjectItem = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index >= 0 ? index + 1 : 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] transition-colors duration-200">
      <section className="pt-32 pb-12 px-4 md:px-8">
        <div className="container mx-auto">
          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase font-bold border-2 border-[#0A0A0A] px-4 py-2 hover:bg-[#0A0A0A] hover:text-[var(--theme-on-dark)] transition-colors cursor-pointer mb-10"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Gallery</span>
          </button>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase font-bold mb-4 text-[var(--theme-ink)]/80">
            <span>{project.number}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-serif font-extrabold text-[10vw] md:text-[6.5vw] leading-[0.95] uppercase tracking-[-0.04em] text-[var(--theme-ink)]">
            {project.title}
          </h1>

          <p className="font-mono text-[var(--theme-ink)]/85 mt-8 max-w-2xl text-sm md:text-base leading-relaxed">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-16">
        <div className="container mx-auto">
          <div className="border-2 border-[#0A0A0A] overflow-hidden bg-[#0A0A0A] aspect-[16/9]">
            <ProtectedImage
              src={project.image}
              alt={project.title}
              containerClassName="relative w-full h-full"
              className="w-full h-full object-cover object-[center_22%]"
            />
          </div>

          {project.galleryImages && project.galleryImages.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {project.galleryImages.map((imgSrc, angleIdx) => (
                <div
                  key={imgSrc}
                  className="border-2 border-[#0A0A0A] overflow-hidden bg-[#0A0A0A] aspect-[4/5]"
                >
                  <ProtectedImage
                    src={imgSrc}
                    alt={`${project.title} — detail view ${angleIdx + 2}`}
                    containerClassName="relative w-full h-full"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 border-2 border-[#0A0A0A] mt-4 bg-[var(--theme-canvas)]">
            <div className="p-6 border-b-2 sm:border-b-0 sm:border-r-2 border-[#0A0A0A]">
              <div className="font-mono text-xs uppercase text-[var(--theme-ink)]/65">Resident Artist</div>
              <div className="font-serif text-2xl uppercase mt-2">{project.artist}</div>
            </div>
            <div className="p-6 border-b-2 sm:border-b-0 sm:border-r-2 border-[#0A0A0A]">
              <div className="font-mono text-xs uppercase text-[var(--theme-ink)]/65">Placement</div>
              <div className="font-serif text-2xl uppercase mt-2">{project.placement}</div>
            </div>
            <div className="p-6">
              <div className="font-mono text-xs uppercase text-[var(--theme-ink)]/65">Session Time</div>
              <div className="font-mono text-sm font-bold mt-2 leading-snug">{project.duration}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-tight mb-4">
                Artistic Vision
              </h2>
              <p className="font-mono text-sm md:text-base text-[var(--theme-ink)]/85 leading-relaxed">
                {project.concept}
              </p>
            </div>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-tight mb-4">
                Technique &amp; Needles
              </h2>
              <p className="font-mono text-sm md:text-base text-[var(--theme-ink)]/85 leading-relaxed">
                {project.technique}
              </p>
            </div>
            <div className="border-t-2 border-[#0A0A0A] pt-6">
              <h3 className="font-mono text-xs uppercase font-bold mb-2">Healing Guide</h3>
              <p className="font-mono text-sm text-[var(--theme-ink)]/80 leading-relaxed">
                {project.aftercareNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#0A0A0A] text-[var(--theme-on-dark)] p-8 border-2 border-[#0A0A0A]">
              <h2 className="font-serif text-2xl uppercase text-[var(--theme-accent)] mb-6">
                What&apos;s Included
              </h2>
              <ul className="space-y-3">
                {project.details.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-sm border-b border-white/15 pb-3 last:border-b-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate(`/book?project=${encodeURIComponent(project.title)}`)}
                className="mt-8 w-full flex items-center justify-center gap-3 px-6 py-4 bg-[var(--theme-accent)] text-[#0A0A0A] font-mono text-sm font-bold uppercase hover:bg-[var(--theme-on-dark)] transition-colors cursor-pointer"
              >
                <span>Request a Similar Piece</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="container mx-auto border-t-2 border-[#0A0A0A] pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase text-[var(--theme-ink)]/70">Next Piece</span>
            <h3 className="font-serif text-3xl md:text-5xl uppercase tracking-tight mt-1">
              {nextProject.number} — {nextProject.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(`/gallery/${nextProject.id}`)}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#0A0A0A] text-[var(--theme-on-dark)] font-mono text-sm uppercase hover:bg-[var(--theme-accent)] hover:text-[#0A0A0A] border-2 border-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>View Piece</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
};
