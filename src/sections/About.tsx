import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { aboutCopy, education } from '../data/portfolio';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="about-heading">
          <SectionHeading index="01" title="About" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
          {/* Bio — two short paragraphs, readable line length */}
          <div className="nb-card p-6 sm:p-8">
            {aboutCopy.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className={`max-w-[65ch] text-[15px] leading-[1.7] text-subtle sm:text-base ${
                  i > 0 ? 'mt-4' : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Education card */}
          <div className="nb-card p-6 sm:p-7">
            <p className="meta-label mb-4 flex items-center gap-2">
              <GraduationCap size={14} aria-hidden="true" /> Education
            </p>
            <p className="text-[15px] font-semibold leading-snug">{education.institution}</p>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-subtle">
              {education.degree}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="border border-line/60 bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-medium text-brand-deep">
                {education.graduation}
              </span>
              <span className="border border-line/60 bg-surface px-2.5 py-1 font-mono text-[11px] text-subtle">
                Santa Maria, Bulacan
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
