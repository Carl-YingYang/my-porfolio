import { ExternalLink, Video } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { contentCreation } from '../data/portfolio';

export default function ContentCreation() {
  return (
    <section
      id="content"
      aria-labelledby="content-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="content-heading">
          <SectionHeading index="05" title="Content Creation">
            A secondary activity: short-form educational videos about technology careers and AI
            learning.
          </SectionHeading>
        </div>

        <div className="nb-card grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-line bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-medium text-brand-deep">
                {contentCreation.platform}
              </span>
              <span className="border border-line/50 bg-cream px-2.5 py-1 font-mono text-[11px] text-subtle">
                Edited with {contentCreation.tool}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink sm:text-[15px]">
              {contentCreation.description}
            </p>

            <a
              href={contentCreation.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-nb-sm transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              <Video size={16} className="text-brand" aria-hidden="true" />
              {contentCreation.handle}
              <ExternalLink size={14} className="text-subtle" aria-hidden="true" />
            </a>
          </div>

          {/* Native-aspect video player, no autoplay, lazy-loaded */}
          <div className="border border-line bg-cream-deep/40">
            <video
              src={contentCreation.video.src}
              controls
              playsInline
              preload="none"
              className="aspect-video w-full bg-black object-contain"
              aria-label={contentCreation.video.alt}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
