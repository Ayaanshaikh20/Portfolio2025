import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiLayers, FiMapPin } from "react-icons/fi";
import { experiences } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

const ExperienceSection = () => {
  const [expandedArch, setExpandedArch] = useState({ onboarding: true });

  const toggleArch = (archId) => {
    setExpandedArch((prev) => ({
      ...prev,
      [archId]: !prev[archId],
    }));
  };

  return (
    <section id="experience" className="scroll-mt-24 py-14 sm:py-16 border-t border-[var(--border-hairline)]">
      {/* Section Header */}
      <div className="mb-8 sm:mb-10">
        <span className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
          01 / Experience
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Production Engineering History
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Enterprise serverless architectures, government-grade messaging pipelines, and role-based web platforms shipped across three engineering teams.
        </p>
      </div>

      {/* Role Cards */}
      <div className="space-y-6">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="surface-card rounded-2xl p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              {/* Role Metadata Rail */}
              <div className="lg:col-span-4 lg:border-r lg:border-[var(--border-hairline)] lg:pr-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[var(--text-muted)]">{exp.period}</span>
                  {exp.badge && (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                      {exp.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                  {exp.company}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <FiMapPin size={12} />
                  <span>{exp.location}</span>
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.coreStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables Column */}
              <div className="lg:col-span-8 space-y-5">
                {exp.initiatives.map((item, idx) => {
                  const isArchOpen = item.architectureId ? !!expandedArch[item.architectureId] : false;

                  return (
                    <div
                      key={item.name}
                      className={
                        idx !== 0
                          ? "pt-5 border-t border-[var(--border-hairline)]"
                          : ""
                      }
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                            {item.name}
                          </h4>
                          <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            {item.tag}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                            {item.impact}
                          </span>

                          {item.architectureId && (
                            <button
                              type="button"
                              onClick={() => toggleArch(item.architectureId)}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                            >
                              <FiLayers size={12} />
                              <span>{isArchOpen ? "Hide Flow" : "Architecture"}</span>
                              {isArchOpen ? <FiChevronUp size={12} /> : <FiChevronDown size={12} />}
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>

                      {item.architectureId && isArchOpen && (
                        <ArchitectureDiagram blueprintId={item.architectureId} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
