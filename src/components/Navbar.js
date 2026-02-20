"use client";

import { useEffect, useState } from "react";

const links = ["Home", "Projects", "About", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(6,13,24,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(52,211,153,0.08)" : "1px solid transparent",
        }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex h-16 md:h-20 items-center justify-between">

            {/* Logo */}
            <a
              href="#home"
              className="text-xl font-bold transition-colors duration-200"
              style={{
                color: "#34d399",
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontStyle: "italic",
                letterSpacing: "-0.02em",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Athira V Jacob.
            </a>

            {/* Desktop nav */}
            <ul className="hidden md:flex items-center gap-10">
              {links.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-xs tracking-[0.15em] uppercase transition-colors duration-200"
                    style={{
                      color: "rgba(180,210,200,0.5)",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#e2f4ee")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(180,210,200,0.5)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile burger */}
            <button
              className="md:hidden transition-colors duration-200"
              style={{ color: "rgba(180,210,200,0.6)" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              onMouseEnter={(e) => (e.currentTarget.style.color = "#34d399")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(180,210,200,0.6)")}
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="3" y1="7" x2="21" y2="7" />
                  <line x1="3" y1="17" x2="21" y2="17" />
                </svg>
              )}
            </button>

          </div>
        </div>

        {/* Mobile menu */}
        <div
          className="md:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: menuOpen ? "200px" : "0",
            borderTop: menuOpen ? "1px solid rgba(52,211,153,0.08)" : "1px solid transparent",
            background: "rgba(6,13,24,0.97)",
          }}
        >
          <ul className="flex flex-col px-6 py-4 gap-5">
            {links.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-xs tracking-[0.15em] uppercase transition-colors duration-200"
                  style={{
                    color: "rgba(180,210,200,0.5)",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#e2f4ee")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(180,210,200,0.5)")}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </nav>
    </>
  );
}