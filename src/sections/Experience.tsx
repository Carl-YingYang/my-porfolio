import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="experience-heading">
          <SectionHeading index="02" title="Professional Experience">
            Real development work for a law firm&apos;s internal systems and a client&apos;s
            tailoring business.
          </SectionHeading>
        </div>

        <div className="space-y-8">
          {experience.map((entry) => (
            <article key={entry.id} className="nb-card overflow-hidden shadow-nb">
              {/* Header */}
              <div className="flex flex-col gap-3 border-b border-line bg-cream-deep/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                    {entry.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-subtle">{entry.organization}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink shadow-nb-sm">
                    {entry.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                    <Calendar size={13} aria-hidden="true" />
                    <span className="font-mono">{entry.period}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                    <MapPin size={13} aria-hidden="true" />
                    {entry.location}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="grid gap-6 px-5 py-6 sm:px-7 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  <p className="text-sm leading-relaxed text-ink">{entry.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight.slice(0, 32)} className="flex items-start gap-2.5 text-sm text-subtle">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-brand" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {entry.links && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {entry.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                        >
                          {link.label} <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Optional live preview + tech labels */}
                <div className="flex flex-col gap-4">
                  {entry.preview && (
                    <div className="border border-line bg-cream-deep/40">
                      <img
                        src={entry.preview.src}
                        alt={entry.preview.alt}
                        loading="lazy"
                        width={800}
                        height={450}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="meta-label mb-2.5">Technologies used</p>
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tech.map((tech) => (
                        <span
                          key={tech}
                          className="border border-line/50 bg-cream px-2 py-0.5 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
