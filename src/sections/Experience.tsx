import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/portfolio';

/**
 * Editorial experience list. The left rail makes the engagement type
 * (practicum internship vs. client project) obvious at a glance.
 */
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
            Two engagements: a 250-hour practicum internship at a law firm, and a short
            client project for a tailoring business.
          </SectionHeading>
        </div>

        <div className="space-y-8">
          {experience.map((entry) => (
            <article key={entry.id} className="nb-card overflow-hidden shadow-nb">
              <div className="grid lg:grid-cols-[240px_1fr]">
                {/* Meta rail */}
                <aside className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-cream-deep/40 px-5 py-4 sm:px-7 lg:flex-col lg:items-start lg:justify-start lg:gap-3 lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
                  <div>
                    <span
                      className={`inline-block border border-line px-2.5 py-1 font-mono text-[11px] font-semibold shadow-nb-sm ${
                        entry.id === 'de-leon-law-office'
                          ? 'bg-brand-soft text-brand-deep'
                          : 'bg-amber-100 text-ink'
                      }`}
                    >
                      {entry.type}
                    </span>
                    <p className="mt-2 font-mono text-[11px] text-subtle">{entry.typeNote}</p>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-subtle lg:mt-2">
                    <Calendar size={13} aria-hidden="true" />
                    <span className="font-mono">{entry.period}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-subtle">
                    <MapPin size={13} aria-hidden="true" />
                    {entry.location}
                  </p>
                </aside>

                {/* Content */}
                <div className="px-5 py-6 sm:px-7 lg:py-7">
                  <h3 className="text-lg font-semibold tracking-tight">{entry.organization}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-deep">{entry.role}</p>

                  <div
                    className={`mt-4 grid gap-6 ${
                      entry.preview ? 'lg:grid-cols-[1fr_300px]' : ''
                    }`}
                  >
                    <div>
                      <p className="max-w-[68ch] text-[15px] leading-[1.7] text-ink">
                        {entry.summary}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {entry.highlights.map((highlight) => (
                          <li
                            key={highlight.slice(0, 32)}
                            className="flex max-w-[68ch] items-start gap-2.5 text-[15px] leading-[1.65] text-subtle"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-brand"
                            />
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
                              className="inline-flex min-h-[44px] items-center gap-1.5 border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                            >
                              {link.label} <ExternalLink size={13} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}

                      <p className="mt-5 border-t border-cream-deep pt-4 font-mono text-xs leading-relaxed text-subtle">
                        <span className="font-semibold text-ink">Stack: </span>
                        {entry.tech.join(' · ')}
                      </p>
                    </div>

                    {entry.preview && (
                      <figure className="lg:pt-1">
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
                        <figcaption className="mt-2 text-xs text-subtle">
                          {entry.preview.alt}
                        </figcaption>
                      </figure>
                    )}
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
