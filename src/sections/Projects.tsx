import { ExternalLink, FileWarning, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="projects-heading">
          <SectionHeading index="03" title="Featured Projects">
            Two projects that best represent how I work: applied AI for document understanding, and
            systems for real organizational workflows.
          </SectionHeading>
        </div>

        <div className="space-y-10">
          {projects.map((project) => (
            <article key={project.id} className="nb-card overflow-hidden shadow-nb">
              {/* Card header — repository-style */}
              <div className="flex flex-col gap-3 border-b border-line bg-cream-deep/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-mono text-base font-semibold tracking-tight sm:text-lg">
                    {project.name}
                  </h3>
                  <span className="border border-line bg-brand-soft px-2 py-0.5 font-mono text-[11px] font-medium text-brand-deep">
                    {project.category}
                  </span>
                  {project.status && (
                    <span className="border border-line bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                      {project.status}
                    </span>
                  )}
                </div>
                <p className="text-xs text-subtle">Role: {project.role}</p>
              </div>

              <div className="grid gap-7 px-5 py-6 sm:px-7 lg:grid-cols-2">
                {/* Text content */}
                <div className="flex flex-col">
                  <p className="text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="mt-5">
                    <p className="meta-label mb-2">Problem being addressed</p>
                    <p className="text-sm leading-relaxed text-subtle">{project.problem}</p>
                  </div>

                  <div className="mt-5">
                    <p className="meta-label mb-2">What I built</p>
                    <ul className="space-y-2">
                      {project.keyPoints.map((point) => (
                        <li key={point.slice(0, 32)} className="flex items-start gap-2.5 text-sm text-subtle">
                          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-brand" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <p className="meta-label mb-2.5">Technologies</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="border border-line/50 bg-cream px-2 py-0.5 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 border border-line bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                    >
                      View on GitHub <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                      >
                        Live website <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Media */}
                <div className="flex flex-col gap-3">
                  {project.media && (
                    <div className="border border-line bg-cream-deep/40">
                      {project.media.type === 'video' ? (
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
                      ) : (
                        <img
                          src={project.media.src}
                          alt={project.media.alt}
                          loading="lazy"
                          width={1200}
                          height={750}
                          className="h-auto w-full object-cover"
                        />
                      )}
                    </div>
                  )}
                  {project.media?.type === 'video' && (
                    <p className="text-xs text-subtle">
                      Demonstration video — press play to watch. No autoplay.
                    </p>
                  )}
                  {project.note && (
                    <p className="flex items-start gap-2 border border-line/40 bg-brand-soft/60 px-3 py-2.5 text-xs leading-relaxed text-ink">
                      <Info size={14} className="mt-0.5 shrink-0 text-brand-deep" aria-hidden="true" />
                      {project.note}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Legal positioning footnote for the thesis project */}
        <p className="mt-6 flex items-start gap-2 text-xs text-subtle">
          <FileWarning size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Lex-Simple is labeled as a thesis project. Clause analysis highlights potentially risky,
          complex, or unusual provisions for review — it does not classify clauses as illegal or
          unenforceable.
        </p>
      </div>
    </section>
  );
}
