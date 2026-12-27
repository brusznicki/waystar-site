import { useState } from "react";
import { Link, useLocation } from "wouter";
import { WSMonogram } from "./WSMonogram";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [, navigate] = useLocation();

  const handleAnchor = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    // The sections live on the home page; App scrolls to the hash on arrival.
    else navigate(`/#${id}`);
  };

  return (
    <header className="sticky top-0 z-50 h-[72px] bg-[var(--ws-bg-white)] border-b border-[var(--ws-border)] w-full" data-testid="header">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4" data-testid="header-logo-link">
          <WSMonogram size={32} color="var(--ws-navy-dark)" />
          <span className="font-[family-name:var(--ws-font-display)] font-medium text-[14px] uppercase tracking-[0.08em] text-[var(--ws-navy-dark)]">
            Waystar Services
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/about" className="text-[14px] font-medium text-[var(--ws-text-primary)] hover:text-[var(--ws-accent)] transition-colors" data-testid="nav-about">
            About
          </Link>
          <button
            onClick={() => handleAnchor("contact")}
            className="text-[14px] font-medium text-[var(--ws-text-primary)] hover:text-[var(--ws-accent)] transition-colors cursor-pointer bg-transparent border-none p-0"
            data-testid="nav-contact"
          >
            Contact
          </button>
        </nav>

        <button
          className="md:hidden p-2 text-[var(--ws-navy-dark)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-white z-40 flex flex-col p-8 gap-8" data-testid="mobile-menu">
          <Link href="/about" onClick={() => setMobileOpen(false)} className="text-[18px] font-medium text-[var(--ws-text-primary)] hover:text-[var(--ws-accent)] transition-colors" data-testid="mobile-nav-about">
            About
          </Link>
          <button
            onClick={() => handleAnchor("contact")}
            className="text-[18px] font-medium text-[var(--ws-text-primary)] hover:text-[var(--ws-accent)] transition-colors text-left cursor-pointer bg-transparent border-none p-0"
            data-testid="mobile-nav-contact"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
