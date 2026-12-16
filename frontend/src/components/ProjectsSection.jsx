import { useState } from "react";
import { FiArrowUpRight, FiGithub, FiLayers, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { FaGooglePlay } from "react-icons/fa";
import { projects } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

const ProjectsSection = () => {
  const [skybloomArchOpen, setSkybloomArchOpen] = useState(true);
  const [activeShot, setActiveShot] = useState(0);

  return (
    <section id="projects" className="scroll-mt-24 py-14 sm:py-16 border-t border-[var(--border-hairline)]">
      {/* Section Header */}
      <div className="mb-8 sm:mb-10">
        <span className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
          02 / Selected Systems
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Featured Projects & Platforms
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Production backend infrastructure and full-stack applications designed for reliability, real-time performance, and clean maintainability.
        </p>
      </div>

      <div className="space-y-8">
        {projects.map((project) => (
          <article key={project.id} className="surface-card rounded-2xl p-5 sm:p-7">
            {/* Top Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] p-1.5 ${
                    project.logoBg || "bg-white"
                  }`}
                >
                  <img
                    src={project.logo}
                    alt={`${project.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                      {project.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {project.subtitle} · <span className="font-mono text-xs text-[var(--text-muted)]">{project.role}</span>
                  </p>
                </div>
              </div>

              {/* Project Links / Architecture Toggle */}
              <div className="flex flex-wrap items-center gap-2">
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
                  >
                    <FaGooglePlay size={12} aria-hidden="true" />
                    <span>View App</span>
                    <FiArrowUpRight size={14} />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
                  >
                    <span>Visit Live</span>
                    <FiArrowUpRight size={14} />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <FiGithub size={14} />
                    <span>Source</span>
                  </a>
                )}

                {project.architectureId && (
                  <button
                    type="button"
                    onClick={() => setSkybloomArchOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                  >
                    <FiLayers size={13} />
                    <span>{skybloomArchOpen ? "Hide Topology" : "View Topology"}</span>
                    {skybloomArchOpen ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
                  </button>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div
              className={`mt-5 grid grid-cols-1 gap-6 ${
                project.screenshots ? "lg:grid-cols-12 items-start" : ""
              }`}
            >
              <div className={project.screenshots ? "lg:col-span-7" : ""}>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {project.highlightsMetric && (
                  <div className="mt-4 inline-flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]">
                    {project.highlightsMetric}
                  </div>
                )}

                <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean Browser Preview Frame (when screenshots exist) */}
              {project.screenshots && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                    {/* Browser Chrome */}
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                      </div>
                      <div className="flex items-center gap-1">
                        {project.screenshots.map((shot, idx) => (
                          <button
                            key={shot.label}
                            type="button"
                            onClick={() => setActiveShot(idx)}
                            className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                              activeShot === idx
                                ? "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {shot.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Screenshot Viewport */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f3f3f3]">
                      <img
                        src={project.screenshots[activeShot].src}
                        alt={`${project.name} — ${project.screenshots[activeShot].label}`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Interactive System Topology for Skybloom */}
            {project.architectureId && skybloomArchOpen && (
              <div className="mt-5">
                <ArchitectureDiagram blueprintId={project.architectureId} />
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
