'use client';

import { useState } from 'react';
import { AgencySignature } from '@/components/AgencySignature';
import { HeroElevationSchematic } from '@/components/BlueprintDrawings';
import { EstimateForm, EstimateModal } from '@/components/EstimateForm';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { SiteHeader } from '@/components/SiteHeader';
import {
  CERTIFICATIONS,
  HERO_STATS,
  PROCESS_PHASES,
  SAFETY_CREDENTIALS,
  SERVICES,
  TESTIMONIALS,
} from '@/data/site-data';
import { AppConfig } from '@/utils/AppConfig';

export function IronwoodApp() {
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [estimateDefaultType, setEstimateDefaultType] = useState<string>('Commercial Build');

  const openEstimateWithType = (type = 'Commercial Build') => {
    setEstimateDefaultType(type);
    setEstimateOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F4F3F0] text-[#15181B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#15181B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F4F3F0]"
      >
        Skip to main content
      </a>

      <SiteHeader onOpenEstimate={() => openEstimateWithType('Commercial Build')} />

      <main id="main-content">
        {/* HERO — Architectural Concrete & Steel Grid */}
        <section className="relative overflow-hidden border-b border-[#2B3036] bg-[#15181B] text-[#F4F3F0]">
          {/* Subtle architectural axis lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mx-auto max-w-[1320px] border-x border-[#23282E]"
          />

          <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6A44C]">
                <span className="h-2 w-2 bg-[#C77D20]" aria-hidden="true" />
                <span>Denver, Colorado · Est. 2004</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(3.15rem,6vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.015em] text-[#F4F3F0]">
                Engineered Structures Built to Endure Decades.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#AEB5BD] sm:text-[1.0625rem]">
                Ironwood Builders delivers architectural commercial contracting, ground-up custom
                homes, and historic seismic retrofits across Colorado&apos;s Front Range with
                open-book estimating and uncompromising field discipline.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openEstimateWithType('Commercial Build')}
                  className="inline-flex h-12 items-center justify-center rounded-[2px] bg-[#C77D20] px-7 text-sm font-semibold text-[#15181B] transition-colors hover:bg-[#D88C2C]"
                >
                  Request a Bid
                </button>
                <a
                  href="#projects"
                  className="inline-flex h-12 items-center justify-center rounded-[2px] border border-[#3E454D] px-6 text-sm font-semibold text-[#F4F3F0] transition-colors hover:border-[#F4F3F0]"
                >
                  Explore Built Work
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-5 border-t border-[#2B3036] pt-7 sm:gap-8">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#9AA2AB] sm:text-xs">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 tabular-nums font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-none text-[#F4F3F0]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <HeroElevationSchematic />
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS — Interactive Filter + Spec Dossier Modal */}
        <ProjectShowcase onRequestSimilar={(type) => openEstimateWithType(type)} />

        {/* CORE SERVICES */}
        <section id="services" className="border-b border-[#D5D2CA] bg-[#ECEAE4] py-20 md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#D5D2CA] pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
                  Capabilities &amp; Delivery
                </p>
                <h2 className="mt-2 font-display text-[clamp(2.2rem,3.8vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.01em] text-[#15181B]">
                  Four Core Contracting Disciplines
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#4A5056]">
                Self-performed concrete, structural timber, and finish carpentry paired with
                transparent GMP and cost-plus reporting.
              </p>
            </div>

            <div className="mt-10 grid gap-px border border-[#D5D2CA] bg-[#D5D2CA] md:grid-cols-2">
              {SERVICES.map((service) => (
                <article
                  key={service.code}
                  className="flex flex-col justify-between bg-[#F4F3F0] p-7 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="tabular-nums text-xs font-semibold uppercase tracking-[0.12em] text-[#8F540D]">
                        {service.code}
                      </span>
                      <span className="h-px flex-1 bg-[#D5D2CA]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-[1.9rem] font-bold leading-tight text-[#15181B]">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#4A5056]">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#D5D2CA] pt-5 text-sm text-[#15181B]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 bg-[#C77D20]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-PHASE BUILD PROCESS */}
        <section id="process" className="border-b border-[#D5D2CA] bg-[#F4F3F0] py-20 md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
                Execution Sequence
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,3.8vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.01em] text-[#15181B]">
                From Soil Report to Certificate of Occupancy
              </h2>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_PHASES.map((phase, idx) => (
                <li
                  key={phase.step}
                  className="relative flex flex-col border border-[#D5D2CA] bg-[#FFFFFF] p-6"
                >
                  <div className="flex items-baseline justify-between border-b border-[#ECEAE4] pb-4">
                    <span className="tabular-nums font-display text-4xl font-bold leading-none text-[#15181B]">
                      {phase.step}
                    </span>
                    <span className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8F540D]">
                      {phase.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[1.5rem] font-bold leading-tight text-[#15181B]">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5056]">
                    {phase.description}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-[#ECEAE4] pt-4 text-xs text-[#4A5056]">
                    {phase.outputs.map((output) => (
                      <li key={output} className="flex items-center gap-2">
                        <span className="h-1 w-1 bg-[#15181B]" aria-hidden="true" />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>

                  {idx < PROCESS_PHASES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block lg:absolute lg:top-10 lg:-right-[18px] lg:z-10 lg:h-px lg:w-3 lg:bg-[#C77D20]"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SAFETY & LICENSING DARK STEEL BAND */}
        <section id="safety" className="border-b border-[#2B3036] bg-[#15181B] py-20 text-[#F4F3F0] md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E6A44C]">
                  Safety, Surety &amp; Licensing
                </p>
                <h2 className="mt-2 font-display text-[clamp(2.2rem,3.8vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.01em] text-[#F4F3F0]">
                  Zero Shortcuts on Active Jobsites.
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#AEB5BD]">
                  Every superintendent carries OSHA 30 certification and conducts daily pre-task
                  hazard analyses before crews mobilize on steel, excavation, or rigging operations.
                </p>

                <ul className="mt-7 space-y-2.5 border-t border-[#2B3036] pt-6 text-sm text-[#E4E7EA]">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert} className="flex items-start gap-3">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#E6A44C"
                        strokeWidth="2.2"
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-px border border-[#2B3036] bg-[#2B3036] sm:grid-cols-2 lg:col-span-7">
                {SAFETY_CREDENTIALS.map((item) => (
                  <div key={item.label} className="bg-[#1E2328] p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9AA2AB]">
                      {item.label}
                    </p>
                    <p className="mt-3 tabular-nums font-display text-4xl font-bold leading-none text-[#F4F3F0] sm:text-5xl">
                      {item.value}
                    </p>
                    <p className="mt-3 text-sm text-[#AEB5BD]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CLIENT & ARCHITECT TESTIMONIALS */}
        <section className="border-b border-[#D5D2CA] bg-[#ECEAE4] py-20 md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
                Architect &amp; Owner References
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.02] text-[#15181B]">
                Verified Project Accountability
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between border border-[#D5D2CA] bg-[#F4F3F0] p-7"
                >
                  <blockquote className="text-[15px] leading-relaxed text-[#15181B]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#D5D2CA] pt-4">
                    <p className="font-semibold text-[#15181B]">{item.author}</p>
                    <p className="mt-0.5 text-xs text-[#4A5056]">{item.role}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8F540D]">
                      {item.project}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* DENVER HQ & INTERACTIVE ESTIMATE FORM */}
        <section id="contact" className="bg-[#F4F3F0] py-20 md:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
                Denver Headquarters
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,3.8vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.01em] text-[#15181B]">
                Request a Project Estimate
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5056]">
                Send preliminary drawings, site parameters, or a conceptual program. Our
                pre-construction desk responds within one business day with initial next steps.
              </p>

              <dl className="mt-8 space-y-5 border-t border-[#D5D2CA] pt-7 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F666E]">
                    Office Address
                  </dt>
                  <dd className="mt-1 font-medium text-[#15181B]">{AppConfig.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F666E]">
                    Estimating Line
                  </dt>
                  <dd className="mt-1 tabular-nums font-medium text-[#15181B]">
                    {AppConfig.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F666E]">
                    Bid Desk Email
                  </dt>
                  <dd className="mt-1 font-medium text-[#15181B]">{AppConfig.email}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F666E]">
                    Hours &amp; License
                  </dt>
                  <dd className="mt-1 text-[#4A5056]">{AppConfig.hours}</dd>
                  <dd className="mt-0.5 tabular-nums text-xs font-medium text-[#5F666E]">
                    {AppConfig.license}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-[#D5D2CA] bg-[#ECEAE4] p-6 sm:p-8 lg:col-span-7">
              <EstimateForm />
            </div>
          </div>
        </section>
      </main>

      {/* DARK STEEL FOOTER */}
      <footer className="border-t border-[#2B3036] bg-[#15181B] pb-16 pt-14 text-[#AEB5BD] md:pb-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-[#2B3036] pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 text-[#F4F3F0]">
                <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect width="32" height="32" fill="#1E2328" />
                  <path d="M7 8H25V11H18V21H25V24H7V21H14V11H7V8Z" fill="#F4F3F0" />
                  <rect x="7" y="14.5" width="4" height="3" fill="#C77D20" />
                  <rect x="21" y="14.5" width="4" height="3" fill="#C77D20" />
                </svg>
                <span className="font-display text-2xl font-bold tracking-[0.02em]">
                  IRONWOOD BUILDERS
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9AA2AB]">
                Architectural construction, custom residences, and commercial contracting across
                Denver, Boulder, and Colorado&apos;s Front Range.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F3F0]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#projects" className="transition-colors hover:text-[#F4F3F0]">
                    Featured Projects
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#F4F3F0]">
                    Core Services
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-[#F4F3F0]">
                    Build Process
                  </a>
                </li>
                <li>
                  <a href="#safety" className="transition-colors hover:text-[#F4F3F0]">
                    Safety &amp; Licensing
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F3F0]">
                Denver Office
              </h3>
              <p className="mt-4 text-sm text-[#AEB5BD]">{AppConfig.address}</p>
              <p className="mt-1 tabular-nums text-sm text-[#AEB5BD]">{AppConfig.phone}</p>
              <p className="mt-1 text-sm text-[#AEB5BD]">{AppConfig.email}</p>
              <p className="mt-3 tabular-nums text-xs text-[#8B939C]">{AppConfig.license}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-[#9AA2AB] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Ironwood Builders. All rights reserved.</p>
            <p className="text-[#AEB5BD]">
              Concept &amp; Build by {AppConfig.agencyName} · Customizable Template
            </p>
          </div>
        </div>
      </footer>

      <AgencySignature />

      <EstimateModal
        open={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultProjectType={estimateDefaultType}
      />
    </div>
  );
}
