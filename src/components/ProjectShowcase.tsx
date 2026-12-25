'use client';

import { useEffect, useState } from 'react';
import { ProjectBlueprintPlate } from '@/components/BlueprintDrawings';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/site-data';

export function ProjectShowcase({
  onRequestSimilar,
}: {
  onRequestSimilar: (categoryLabel: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-[#D5D2CA] bg-[#F4F3F0] py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D5D2CA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
              Selected Portfolio · Front Range
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,3.8vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.01em] text-[#15181B]">
              Built Structures &amp; Technical Dossiers
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-10 rounded-[2px] border px-4 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'border-[#15181B] bg-[#15181B] text-[#F4F3F0]'
                      : 'border-[#CFCBC2] bg-[#FFFFFF] text-[#15181B] hover:border-[#15181B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col border border-[#D5D2CA] bg-[#FFFFFF] transition-colors hover:border-[#15181B]"
            >
              <ProjectBlueprintPlate variant={project.variant} code={project.code} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.08em]">
                  <span className="text-[#8F540D]">{project.category}</span>
                  <span className="tabular-nums text-[#5F666E]">{project.year}</span>
                </div>

                <h3 className="mt-2 font-display text-[1.6rem] font-bold leading-[1.08] text-[#15181B]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A5056]">{project.location}</p>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#ECEAE4] pt-4 text-xs">
                  <div>
                    <dt className="uppercase tracking-[0.06em] text-[#5F666E]">Area</dt>
                    <dd className="mt-0.5 tabular-nums font-semibold text-[#15181B]">
                      {project.sqFt}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.06em] text-[#5F666E]">Timeline</dt>
                    <dd className="mt-0.5 tabular-nums font-semibold text-[#15181B]">
                      {project.timeline}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="uppercase tracking-[0.06em] text-[#5F666E]">
                      Structural System
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#15181B]">
                      {project.structuralSystem}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex h-10 w-full items-center justify-between rounded-[2px] border border-[#15181B] bg-transparent px-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#15181B] transition-colors group-hover:bg-[#15181B] group-hover:text-[#F4F3F0]"
                  >
                    <span>Inspect Specs</span>
                    <span aria-hidden="true">+</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#15181B]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dossier-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#2B3036] bg-[#FFFFFF]">
            <ProjectBlueprintPlate
              variant={selectedProject.variant}
              code={selectedProject.code}
              dark
            />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#ECEAE4] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F540D]">
                    {selectedProject.category} · {selectedProject.location}
                  </p>
                  <h3
                    id="project-dossier-title"
                    className="mt-1 font-display text-3xl font-bold leading-tight text-[#15181B] sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project specifications"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D5D2CA] text-[#15181B] transition-colors hover:border-[#15181B]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#4A5056]">
                {selectedProject.summary}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-px border border-[#D5D2CA] bg-[#D5D2CA] sm:grid-cols-3">
                {[
                  { label: 'Gross Area', value: selectedProject.sqFt },
                  { label: 'Duration', value: selectedProject.timeline },
                  { label: 'Budget Range', value: selectedProject.budgetRange },
                  { label: 'Delivery Method', value: selectedProject.deliveryMethod },
                  { label: 'Architect', value: selectedProject.architect },
                  { label: 'Completed', value: selectedProject.year },
                ].map((spec) => (
                  <div key={spec.label} className="bg-[#F4F3F0] p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5F666E]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 tabular-nums text-sm font-semibold text-[#15181B]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border border-[#ECEAE4] bg-[#FAF9F7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#15181B]">
                  Structural System
                </p>
                <p className="mt-1 text-sm text-[#4A5056]">{selectedProject.structuralSystem}</p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#15181B]">
                  Execution Highlights
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#4A5056]">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C77D20]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-11 items-center justify-center rounded-[2px] border border-[#CFCBC2] px-5 text-sm font-semibold text-[#15181B] transition-colors hover:border-[#15181B]"
                >
                  Close Dossier
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const mappedType =
                      selectedProject.category === 'Custom Homes'
                        ? 'Custom Residence'
                        : selectedProject.category === 'Adaptive Reuse'
                          ? 'Adaptive Reuse'
                          : 'Commercial Build';
                    setSelectedProject(null);
                    onRequestSimilar(mappedType);
                  }}
                  className="inline-flex h-11 items-center justify-center rounded-[2px] bg-[#C77D20] px-6 text-sm font-semibold text-[#15181B] transition-colors hover:bg-[#D88C2C]"
                >
                  Estimate a Similar Build
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
