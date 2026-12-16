import { FiAward, FiBookOpen, FiCheckCircle } from "react-icons/fi";
import { certification, education } from "../data/portfolioData";

const CredentialsSection = () => {
  return (
    <section id="credentials" className="scroll-mt-24 py-14 sm:py-16 border-t border-[var(--border-hairline)]">
      {/* Section Header */}
      <div className="mb-8 sm:mb-10">
        <span className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
          04 / Credentials
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Certification & Education
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AWS Certification Card */}
        <article className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent)]">
                  <FiAward size={18} />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {certification.issuer} · {certification.code}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                    {certification.name}
                  </h3>
                </div>
              </div>

              <span className="shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)]">
                {certification.score}
              </span>
            </div>

            <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4">
              {certification.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                >
                  <FiCheckCircle size={14} className="text-emerald-500 shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 font-mono text-xs text-[var(--text-muted)]">
            <span>Status: Active</span>
            <span>{certification.validity}</span>
          </div>
        </article>

        {/* Education Card */}
        <article className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
            <div className="h-36 sm:h-auto sm:w-36 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
              <img
                src={education.image}
                alt={education.institution}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <FiBookOpen size={14} className="text-[var(--accent)] shrink-0" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Undergraduate Degree
                  </span>
                </div>

                <h3 className="mt-1.5 text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {education.institution}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {education.location}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 font-mono text-xs text-[var(--text-muted)]">
            <span>{education.period}</span>
            <span className="font-semibold text-[var(--text-primary)]">{education.grade}</span>
          </div>
        </article>
      </div>
    </section>
  );
};

export default CredentialsSection;
