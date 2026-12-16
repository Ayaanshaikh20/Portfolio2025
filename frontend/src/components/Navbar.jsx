import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import { useTheme } from "../context/useTheme";

const navLinks = [
  { id: "experience", num: "01", label: "Experience" },
  { id: "projects", num: "02", label: "Projects" },
  { id: "stack", num: "03", label: "Stack" },
  { id: "credentials", num: "04", label: "Credentials" },
];

const Navbar = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={() => {
            if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:border-[var(--border-strong)] transition-colors">
            {profile.monogram}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)] leading-none">
              {profile.shortName}
            </span>
            <span className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)] leading-none hidden sm:inline">
              {profile.location}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/60"
                }`}
              >
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{item.num}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
          <Link
            to="/contact"
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors flex items-center gap-1.5 ${
              location.pathname === "/contact"
                ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/60"
            }`}
          >
            <span className="font-mono text-[10px] text-[var(--text-muted)]">05</span>
            <span>Contact</span>
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            {theme === "light" ? <FiMoon size={15} /> : <FiSun size={15} />}
          </button>

          <a
            href={profile.resumePdf}
            download="Muhammad_Ayaan_Shaikh_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            <FiDownload size={13} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[var(--text-muted)]">{item.num}</span>
              </a>
            ))}
            <Link
              to="/contact"
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <span>Contact</span>
              <span className="font-mono text-xs text-[var(--text-muted)]">05</span>
            </Link>
            <div className="pt-2 border-t border-[var(--border-hairline)]">
              <a
                href={profile.resumePdf}
                download="Muhammad_Ayaan_Shaikh_Resume.pdf"
                className="flex items-center justify-center gap-2 rounded-lg bg-[var(--text-primary)] px-4 py-2.5 text-xs font-medium text-[var(--bg-canvas)]"
              >
                <FiDownload size={14} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
