import SectionHeading from '../components/SectionHeading';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-t border-line/15 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div id="skills-heading">
          <SectionHeading index="04" title="Technical Skills">
            Organized by category. These reflect technologies I have used in coursework, projects,
            and internship work.
          </SectionHeading>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="nb-card p-5 sm:p-6">
              <h3 className="text-sm font-semibold tracking-tight">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-line/50 bg-cream px-2 py-1 font-mono text-[11px] text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Orientation note fills the grid gracefully */}
          <div className="nb-card bg-brand-soft p-5 sm:p-6">
            <h3 className="text-sm font-semibold tracking-tight">How I work</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              I prefer to understand the workflow first, then choose the simplest stack that solves
              it — whether that is an internal management system, an AI-assisted document pipeline,
              or a customer-facing booking tool.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
