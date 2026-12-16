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
} from "react-icons/fi";
import { profile } from "../data/portfolioData";

const FooterContact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] pt-14 pb-10">
      <div className="surface-card rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              05 / Connect
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Let’s discuss engineering & architecture.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Reach out directly by email or through the contact form for backend systems, full-stack architecture, or technical collaborations.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-secondary)]">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
              >
                {copied ? (
                  <>
                    <FiCheck size={13} className="text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied Email</span>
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

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 py-2.5 text-xs sm:text-sm font-medium text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
            >
              <span>Open Contact Form</span>
              <FiArrowRight size={14} />
            </Link>

            <a
              href={profile.resumePdf}
              download="Muhammad_Ayaan_Shaikh_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <FiDownload size={14} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Links Strip */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
          >
            <FiGithub size={14} />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
          >
            <FiLinkedin size={14} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterContact;
