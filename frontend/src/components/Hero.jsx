import { useState } from "react";
import { Link } from "react-router";
import {
  FiArrowRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { profile, telemetryMetrics } from "../data/portfolioData";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="pt-10 pb-14 sm:pt-14 sm:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Dossier Column */}
        <div className="lg:col-span-8 flex flex-col">
          {/* Technical Credential Tag */}
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]">
              AWS CLF-C02 CERTIFIED · {profile.experienceYears.toUpperCase()} EXPERIENCE
            </span>
          </div>

          {/* Primary Name & Title */}
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1]">
            {profile.name}
          </h1>

          <p className="mt-3 font-mono text-xs sm:text-sm text-[var(--accent)] font-medium">
            {profile.role} · {profile.stackLine}
          </p>

          {/* Engineering Summary */}
          <p className="mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {profile.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumePdf}
              download="Muhammad_Ayaan_Shaikh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--text-primary)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
            >
              <FiDownload size={15} />
              <span>Download Resume</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <span>Get in Touch</span>
              <FiArrowRight size={14} />
            </Link>
          </div>

          {/* Direct Links & Email Copy */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3 pt-6 border-t border-[var(--border-hairline)]">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <FiGithub size={14} />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <FiLinkedin size={14} />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              title="Copy email address"
            >
              {copied ? (
                <>
                  <FiCheck size={13} className="text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <FiMail size={13} />
                  <span>{profile.email}</span>
                  <FiCopy size={11} className="opacity-60" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Portrait & System Profile Card */}
        <div className="lg:col-span-4">
          <div className="mx-auto max-w-[340px] lg:max-w-none overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--bg-subtle)]">
              <img
                src={profile.portrait}
                alt="Muhammad Ayaan Shaikh"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="border-t border-[var(--border-hairline)] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Current Role
                </span>
                <span className="font-medium text-[var(--text-primary)] text-right">
                  Assistant Manager · Godrej Infotech
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Core Focus
                </span>
                <span className="font-medium text-[var(--text-primary)] text-right">
                  Serverless AWS & Node.js APIs
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]">
                  <FiMapPin size={12} className="text-[var(--text-muted)]" />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Cell Engineering Telemetry Strip */}
      <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--border-hairline)]">
        {telemetryMetrics.map((metric) => (
          <div key={metric.label} className="bg-[var(--bg-surface)] p-4 sm:p-5">
            <p className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              {metric.value}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">{metric.label}</p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
