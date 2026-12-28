import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import profileImg from '../assets/pfp/Profile.webp';
import { education, profile } from '../data/portfolio';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' as const, delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative w-full overflow-hidden">
      {/* Subtle documentation grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37, 50, 71, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 50, 71, 0.04) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative mx-auto grid max-w-content items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
        {/* Left: identity + CTAs */}
        <motion.div {...fadeUp(0)} className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink shadow-nb-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            {profile.name}
          </h1>

          <p className="mt-3 text-base font-semibold text-brand-deep sm:text-lg">{profile.role}</p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-subtle sm:text-[15px]">
            {profile.intro}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Focus areas">
            {profile.heroLabels.map((label) => (
              <span
                key={label}
                className="border border-line/60 bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-medium text-brand-deep"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-line bg-brand px-5 py-3 text-sm font-semibold text-white shadow-nb transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-nb-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            >
              View Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-nb transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-nb-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            >
              <Mail size={16} aria-hidden="true" /> Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right: compact profile card */}
        <motion.div {...fadeUp(0.15)} className="mx-auto w-full max-w-sm lg:justify-self-end">
          <div className="nb-card overflow-hidden shadow-nb">
            <div className="border-b border-line bg-brand-soft px-5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-deep">
                Profile
              </p>
            </div>
            <div className="flex flex-col items-center px-6 pb-6 pt-7">
              <div className="w-44 border border-line bg-cream-deep sm:w-48">
                <img
                  src={profileImg}
                  alt={`Portrait of ${profile.name}`}
                  width={192}
                  height={240}
                  className="h-auto w-full object-cover"
                  loading="eager"
                />
              </div>
              <p className="mt-5 text-center text-sm font-semibold">{profile.displayName}</p>
              <p className="mt-1 text-center text-xs text-subtle">{profile.role}</p>
              <dl className="mt-5 w-full space-y-2 border-t border-cream-deep pt-4 text-xs">
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Location</dt>
                    <dd className="text-subtle">{profile.location}</dd>
                  </div>
                </div>
                <div>
                  <dt className="sr-only">Education</dt>
                  <dd className="text-subtle">
                    <span className="font-medium text-ink">{education.degree}</span>
                    <br />
                    {education.graduation}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
