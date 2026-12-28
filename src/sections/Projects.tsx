import { ExternalLink, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/portfolio';

/**
 * Featured projects — the visual centerpiece of the page.
 * The two cards alternate their media side to keep the layout varied,
 * and each leads with what the project is for, not how it is built.
 */
export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="projects-heading">
          <SectionHeading index="03" title="Selected Projects">
            The two projects that best represent my work: an AI-assisted legal literacy app,
            and a practicum management platform for real organizational workflows.
          </SectionHeading>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <article key={project.id} className="nb-card overflow-hidden shadow-nb">
              {/* Repository-style header */}
              <div className="flex flex-col gap-3 border-b border-line bg-cream-deep/50 px-5 py-4 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-mono text-lg font-semibold tracking-tight">
                    {project.name}
                  </h3>
                  <span className="border border-line bg-brand-soft px-2 py-0.5 font-mono text-[11px] font-medium text-brand-deep">
                    {project.category}
                  </span>
                  {project.status && (
                    <span className="inline-flex items-center gap-1.5 border border-line bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      {project.status}
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-subtle">
                  {project.period} · {project.role}
                </p>
              </div>

              <div className="grid gap-8 px-5 py-6 sm:px-7 lg:grid-cols-2 lg:gap-10 lg:py-8">
                {/* Text content — first in DOM for readability */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <p className="max-w-[60ch] text-[15px] leading-[1.7] text-ink sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-5">
                    <p className="meta-label mb-2">Why it exists</p>
                    <p className="max-w-[60ch] text-[15px] leading-[1.7] text-subtle">
                      {project.problem}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="meta-label mb-2.5">What I built</p>
                    <ul className="space-y-2.5">
                      {project.keyPoints.map((point) => (
                        <li
                          key={point.slice(0, 32)}
                          className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-subtle"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-brand"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 border-t border-cream-deep pt-4 font-mono text-xs leading-relaxed text-subtle">
                    <span className="font-semibold text-ink">Stack: </span>
                    {project.tech.join(' · ')}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-line bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                    >
                      View on GitHub <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                      >
                        Live website <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                    {project.portfolio && (
                      <a
                        href={project.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                      >
                        Project portfolio <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Media — alternates sides on desktop */}
                <div className={`flex flex-col gap-3 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {project.media.type === 'video' ? (
                    <div className="border border-line bg-cream-deep/40">
                      <video
                        src={project.media.src}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full bg-black object-contain"
                        aria-label={project.media.alt}
                      >
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  ) : (
                    <div className="border border-line bg-cream-deep/40">
                      <img
                        src={project.media.src}
                        alt={project.media.alt}
                        loading="lazy"
                        width={1200}
                        height={750}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  )}
                  {project.mediaCaption && (
                    <p className="text-xs leading-relaxed text-subtle">{project.mediaCaption}</p>
                  )}
                  {project.note && (
                    <p className="mt-auto flex items-start gap-2 border border-line/40 bg-brand-soft/60 px-3.5 py-3 text-[13px] leading-relaxed text-ink">
                      <Info size={15} className="mt-0.5 shrink-0 text-brand-deep" aria-hidden="true" />
                      {project.note}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
