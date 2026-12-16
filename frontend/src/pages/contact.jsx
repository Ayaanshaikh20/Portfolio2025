import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  FiArrowLeft,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSend,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import { profile } from "../data/portfolioData";

const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY;

const Contact = () => {
  const form = useRef(null);
  const navigate = useNavigate();
  const [status, setStatus] = useState({ type: null, message: "" });
  const [submitting, setSubmitting] = useState(false);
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

  const sendEmail = async (e) => {
    e.preventDefault();
    if (!form.current) return;

    const formData = new FormData(form.current);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!web3formsKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: "success",
        message: "Opened your default email client with a pre-filled message.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      formData.append("access_key", web3formsKey);
      formData.append("subject", `Portfolio Inquiry from ${name}`);
      formData.append("from_name", `${name} (Portfolio)`);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }

      form.current.reset();
      setStatus({
        type: "success",
        message: "Message sent successfully. I will get back to you shortly.",
      });
    } catch {
      setStatus({
        type: "error",
        message: `Could not send automatically. You can email me directly at ${profile.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar activeSection="" />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        >
          <FiArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </button>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                05 / Contact
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Get in touch
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Have a backend architecture challenge, product build, or engineering opportunity in mind? Send a message directly or reach out through any channel below.
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                  <FiMail className="text-[var(--accent)] shrink-0" size={15} />
                  <span className="font-mono break-all">{profile.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <FiCheck size={12} /> Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <FiCopy size={11} /> Copy
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                <FiMapPin className="text-[var(--accent)] shrink-0" size={15} />
                <span>{profile.location}</span>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <FiGithub size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <FiLinkedin size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              ref={form}
              onSubmit={sendEmail}
              className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
            >
              {/* Web3Forms honeypot spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="block mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about the system, role, or project..."
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                    status.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 py-2.5 text-xs sm:text-sm font-medium text-[var(--bg-canvas)] hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                  <FiSend size={14} />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
};

export default Contact;
