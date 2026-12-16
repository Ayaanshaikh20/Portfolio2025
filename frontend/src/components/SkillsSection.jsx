import { skillDomains } from "../data/portfolioData";

const SkillsSection = () => {
  return (
    <section id="stack" className="scroll-mt-24 py-14 sm:py-16 border-t border-[var(--border-hairline)]">
      {/* Section Header */}
      <div className="mb-8 sm:mb-10">
        <span className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
          03 / Technical Stack
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Core Engineering Capabilities
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Production technologies used across serverless AWS architectures, relational data modeling, real-time backends, and modern React frontends.
        </p>
      </div>

      {/* Swiss 1px Hairline Bento Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--border-hairline)]">
        {skillDomains.map((domain) => (
          <div key={domain.index} className="bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {domain.category}
                </h3>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {domain.index}
                </span>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {domain.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
