import SectionHeading from '../components/SectionHeading';
import { skills } from '../data/portfolio';

/**
 * Documentation-style skills list: category label on the left,
 * technologies as a readable monospace line on the right — no pill walls.
 */
export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="skills-heading">
          <SectionHeading index="04" title="Skills">
            Technologies I have used across coursework, projects, and internship work —
            grouped by where they fit in a stack.
          </SectionHeading>
        </div>

        <div className="nb-card shadow-nb">
          <dl className="divide-y divide-cream-deep">
            {skills.map((group) => (
              <div
                key={group.category}
                className="grid gap-1.5 px-5 py-5 sm:px-7 lg:grid-cols-[240px_1fr] lg:gap-6 lg:px-8"
              >
                <dt className="text-sm font-semibold tracking-tight">{group.category}</dt>
                <dd className="font-mono text-[13px] leading-[1.8] text-subtle">
                  {group.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
