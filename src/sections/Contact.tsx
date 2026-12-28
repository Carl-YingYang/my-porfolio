import { ArrowUpRight, Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import SectionHeading from '../components/SectionHeading';
import { profile, socials } from '../data/portfolio';

type SocialLink = {
  name: string;
  handle: string;
  href: string;
  icon: ReactNode;
};

const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    handle: 'Carl Micky Nieva',
    href: socials.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    handle: '@Carl-YingYang',
    href: socials.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    handle: '@carlmickynieva',
    href: socials.tiktok,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91.04.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.12-3.44-3.37-3.4-5.74.06-2.06 1.12-4.04 2.82-5.16 1.73-1.14 3.96-1.39 5.92-.76.11.04.22.08.33.13v4.13c-.66-.23-1.36-.31-2.06-.23-.81.08-1.57.49-2.08 1.12-.55.72-.73 1.73-.41 2.59.34.87 1.18 1.54 2.11 1.72 1.25.21 2.6-.2 3.32-1.25.4-.56.62-1.24.64-1.92.05-3.8.02-7.61.04-11.41.01-2.07-.02-4.14.02-6.21z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeading index="06" title="Contact">
            The fastest way to reach me is email — for collaborations, opportunities, or
            questions about my work.
          </SectionHeading>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Primary email card */}
          <div className="nb-card flex flex-col justify-between p-6 shadow-nb sm:p-8">
            <div>
              <p className="meta-label mb-3 flex items-center gap-2">
                <Mail size={14} aria-hidden="true" /> Email
              </p>
              <p className="break-all text-lg font-semibold tracking-tight sm:text-xl">
                {profile.email}
              </p>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-subtle">
                I read email regularly and reply as soon as I can.
              </p>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 border border-line bg-brand px-5 py-3 text-sm font-semibold text-white shadow-nb transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-nb-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            >
              Send an Email <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Secondary profiles */}
          <div className="nb-card p-6 sm:p-8">
            <p className="meta-label mb-4">Elsewhere</p>
            <ul className="divide-y divide-cream-deep">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group -mx-2 flex items-center justify-between gap-3 rounded px-2 py-3 transition-colors hover:bg-cream-deep/40"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center border border-line bg-cream text-ink">
                        {social.icon}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{social.name}</span>
                        <span className="block font-mono text-[11px] text-subtle">
                          {social.handle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-deep"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
