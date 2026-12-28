import { GraduationCap, MapPin, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { aboutCopy, education, profile } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="w-full border-t border-line/15 py-16 lg:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="about-heading">
          <SectionHeading index="01" title="About Me" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Bio */}
          <div className="nb-card p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              Practical software for real-world workflows
            </h3>
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-subtle sm:text-[15px]">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 border-t border-cream-deep pt-5">
              <p className="meta-label mb-3 flex items-center gap-2">
                <Target size={14} aria-hidden="true" /> Professional direction
              </p>
              <ul className="grid gap-2 text-sm text-ink sm:grid-cols-2">
                {aboutCopy.interests.map((interest) => (
                  <li key={interest} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-brand" />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education card */}
          <div className="flex flex-col gap-6">
            <div className="nb-card p-6">
              <p className="meta-label mb-4 flex items-center gap-2">
                <GraduationCap size={14} aria-hidden="true" /> Education
              </p>
              <p className="text-sm font-semibold leading-snug">{education.institution}</p>
              <p className="mt-2 text-sm text-subtle">{education.degree}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="border border-line/60 bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-medium text-brand-deep">
                  {education.graduation}
                </span>
                <span className="inline-flex items-center gap-1 border border-line/60 bg-surface px-2.5 py-1 font-mono text-[11px] text-subtle">
                  <MapPin size={12} aria-hidden="true" />
                  Santa Maria, Bulacan
                </span>
              </div>
            </div>

            <div className="nb-card bg-brand-soft p-6">
              <p className="text-sm font-medium leading-relaxed text-ink">{profile.tagline}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
